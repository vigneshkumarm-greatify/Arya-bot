import { Request, Response, NextFunction } from 'express';
import SupabaseService from '../services/SupabaseService.js';

interface AuthRequest extends Request {
  user?: {
    id: string;
    email: string;
    organization_id: string;
  };
}

export async function requireAuth(req: AuthRequest, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'No token provided'
      });
    }

    const token = authHeader.substring(7);
    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();

    // Verify the token with Supabase using service role
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      console.error('Token verification failed:', error);
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid token'
      });
    }

    console.log('✅ Token verified for user:', user.id, user.email);

    // Use SECURITY DEFINER function to bypass RLS
    const { data: portalUsers, error: userError } = await supabase
      .rpc('get_portal_user_for_auth', { user_auth_id: user.id });

    console.log('🔍 Portal user query result:', { portalUsers, userError });

    if (userError) {
      console.error('Error fetching portal user:', userError);
      // If it's still the RLS recursion error, we need to fix the RLS policies
      if (userError.message.includes('infinite recursion')) {
        return res.status(500).json({
          error: 'Configuration Error',
          message: 'Database RLS policies need to be fixed. Please check portal_users table policies.'
        });
      }
      return res.status(401).json({
        error: 'Unauthorized',
        message: `User not found in portal: ${userError.message}`
      });
    }

    const userData = Array.isArray(portalUsers) ? portalUsers[0] : portalUsers;
    
    if (!userData) {
      console.log('No portal user found for auth_user_id:', user.id);
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'User not found in portal_users table'
      });
    }

    // Attach user info to request
    req.user = {
      id: user.id,
      email: user.email!,
      organization_id: userData.organization_id
    };

    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Authentication failed'
    });
  }
}

// Middleware for API key authentication (for widget)
export async function requireApiKey(req: Request, res: Response, next: NextFunction) {
  try {
    const apiKey = req.headers['x-api-key'] as string;
    
    if (!apiKey) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'API key required'
      });
    }

    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();

    // Verify API key
    const { data: apiKeyData, error } = await supabase
      .from('api_keys')
      .select('organization_id, is_active')
      .eq('key_hash', apiKey)
      .single();

    if (error || !apiKeyData || !apiKeyData.is_active) {
      return res.status(401).json({
        error: 'Unauthorized',
        message: 'Invalid API key'
      });
    }

    // Update last used timestamp
    await supabase
      .from('api_keys')
      .update({ last_used_at: new Date().toISOString() })
      .eq('key_hash', apiKey);

    // Attach organization info to request
    (req as any).organization_id = apiKeyData.organization_id;

    next();
  } catch (error) {
    console.error('API key auth error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Authentication failed'
    });
  }
}

// Alias for portal authentication (uses same logic as requireAuth)
export const authenticatePortalUser = requireAuth;