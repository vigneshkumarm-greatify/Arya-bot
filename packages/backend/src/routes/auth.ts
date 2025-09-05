import express from 'express';
import SupabaseService from '../services/SupabaseService.js';
import { validateRequest, createUserSchema, loginSchema } from '../utils/validation.js';

const router = express.Router();

// Middleware to check if Supabase is configured
const requireSupabase = (req: any, res: any, next: any) => {
  const supabaseService = SupabaseService.getInstance();
  if (!supabaseService.isConfigured()) {
    return res.status(503).json({
      error: 'Admin portal not configured',
      message: 'Supabase configuration missing. Please contact administrator.'
    });
  }
  req.supabaseService = supabaseService;
  next();
};

// Register new organization and user
router.post('/register', requireSupabase, validateRequest(createUserSchema), async (req, res) => {
  try {
    const { email, full_name, password } = req.validatedData;
    const supabaseService = req.supabaseService;
    const supabase = supabaseService.getClient();

    // Create user with Supabase Auth - auto-confirmed for development
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      user_metadata: {
        full_name
      },
      email_confirm: true // Auto-confirm email for development
    });

    if (authError) {
      // Let Supabase handle validation - just set appropriate status code
      let statusCode = 400;
      
      if (authError.status === 422) {
        statusCode = 409; // Conflict - user already exists
      }
      
      return res.status(statusCode).json({
        error: 'Registration failed',
        message: authError.message
      });
    }

    // Auto-create personal organization for the user
    const organization = await supabaseService.createOrganization({
      name: `${full_name}'s Workspace`,
      email: email,
      type: 'personal'
    });

    // Create portal user
    if (authData.user) {
      await supabaseService.createPortalUser({
        email,
        full_name,
        organization_id: organization.id,
        auth_user_id: authData.user.id
      });

      // Generate default API key
      const apiKey = await supabaseService.createApiKey(organization.id);

      res.status(201).json({
        message: 'Registration successful',
        user: {
          id: authData.user.id,
          email: authData.user.email,
          full_name
        },
        organization: {
          id: organization.id,
          name: organization.name
        },
        api_key: apiKey.key
      });
    }
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to create account'
    });
  }
});

// Login
router.post('/login', requireSupabase, validateRequest(loginSchema), async (req, res) => {
  try {
    const { email, password } = req.validatedData;
    const supabaseService = req.supabaseService;
    const supabase = supabaseService.getClient();

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      return res.status(401).json({
        error: 'Login failed',
        message: 'Invalid email or password'
      });
    }

    // Get portal user and organization data
    const { data: portalUser } = await supabase
      .from('portal_users')
      .select(`
        *,
        organizations (*)
      `)
      .eq('auth_user_id', data.user.id)
      .single();

    res.json({
      message: 'Login successful',
      user: {
        id: data.user.id,
        email: data.user.email,
        full_name: portalUser?.full_name || data.user.user_metadata?.full_name
      },
      organization: portalUser?.organizations || null,
      session: data.session
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Login failed'
    });
  }
});

// Logout
router.post('/logout', requireSupabase, async (req, res) => {
  try {
    const supabaseService = req.supabaseService;
    const supabase = supabaseService.getClient();
    const { error } = await supabase.auth.signOut();

    if (error) {
      return res.status(400).json({
        error: 'Logout failed',
        message: error.message
      });
    }

    res.json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Logout failed'
    });
  }
});

// Password reset
router.post('/reset-password', requireSupabase, async (req, res) => {
  try {
    const { email } = req.body;
    
    if (!email) {
      return res.status(400).json({
        error: 'Email is required'
      });
    }

    const supabaseService = req.supabaseService;
    const supabase = supabaseService.getClient();
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.FRONTEND_URL}/reset-password`
    });

    if (error) {
      return res.status(400).json({
        error: 'Password reset failed',
        message: error.message
      });
    }

    res.json({
      message: 'Password reset email sent'
    });
  } catch (error) {
    console.error('Password reset error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Password reset failed'
    });
  }
});

export default router;