import express from 'express';
import SupabaseService from '../services/SupabaseService.js';
import { validateRequest, uploadDocumentSchema, createApiKeySchema } from '../utils/validation.js';

const router = express.Router();
const supabaseService = SupabaseService.getInstance();

// Middleware to verify API key or session (simplified for now)
const requireAuth = async (req: any, res: any, next: any) => {
  const apiKey = req.headers['x-api-key'];
  const authHeader = req.headers['authorization'];

  if (!apiKey && !authHeader) {
    return res.status(401).json({
      error: 'Authentication required',
      message: 'Please provide API key or authorization token'
    });
  }

  // TODO: Implement proper API key validation
  // For now, assume authentication is valid
  req.organizationId = 'temp-org-id'; // This should come from API key lookup
  next();
};

// Dashboard stats
router.get('/dashboard', requireAuth, async (req, res) => {
  try {
    const organizationId = req.organizationId;
    if (!organizationId) {
      return res.status(401).json({ error: 'Organization ID required' });
    }

    // Get usage stats
    const usageStats = await supabaseService.getUsageStats(organizationId);
    const documents = await supabaseService.getDocuments(organizationId);

    const stats = {
      total_queries: usageStats.length,
      active_sources: documents.length,
      documents_count: documents.length,
      avg_response_time: usageStats.length > 0 
        ? usageStats.reduce((acc, log) => acc + (log.response_time || 0), 0) / usageStats.length 
        : 0
    };

    res.json({
      stats,
      recent_activity: usageStats.slice(0, 10) // Last 10 activities
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({
      error: 'Failed to fetch dashboard data'
    });
  }
});

// Document management
router.get('/documents', requireAuth, async (req, res) => {
  try {
    const organizationId = req.organizationId;
    if (!organizationId) {
      return res.status(401).json({ error: 'Organization ID required' });
    }
    const documents = await supabaseService.getDocuments(organizationId);

    res.json({
      documents: documents.map(doc => ({
        id: doc.id,
        name: doc.name,
        file_type: doc.file_type,
        file_size: doc.file_size,
        status: doc.status || 'processed',
        created_at: doc.created_at,
        updated_at: doc.updated_at
      }))
    });
  } catch (error) {
    console.error('Documents fetch error:', error);
    res.status(500).json({
      error: 'Failed to fetch documents'
    });
  }
});

router.post('/documents', requireAuth, validateRequest(uploadDocumentSchema), async (req, res) => {
  try {
    const organizationId = req.organizationId;
    const { name, content, file_type } = req.validatedData;
    if (!organizationId) {
      return res.status(401).json({ error: 'Organization ID required' });
    }

    const document = await supabaseService.uploadDocument({
      organization_id: organizationId,
      name,
      content,
      file_size: Buffer.byteLength(content, 'utf8'),
      file_type
    });

    res.status(201).json({
      message: 'Document uploaded successfully',
      document: {
        id: document.id,
        name: document.name,
        file_type: document.file_type,
        status: 'processing'
      }
    });
  } catch (error) {
    console.error('Document upload error:', error);
    res.status(500).json({
      error: 'Failed to upload document'
    });
  }
});

// API Key management
router.get('/api-keys', requireAuth, async (req, res) => {
  try {
    const organizationId = req.organizationId;
    if (!organizationId) {
      return res.status(401).json({ error: 'Organization ID required' });
    }
    const supabase = supabaseService.getClient();

    const { data: apiKeys, error } = await supabase
      .from('api_keys')
      .select('id, name, created_at, last_used_at, is_active')
      .eq('organization_id', organizationId);

    if (error) throw error;

    res.json({
      api_keys: apiKeys
    });
  } catch (error) {
    console.error('API keys fetch error:', error);
    res.status(500).json({
      error: 'Failed to fetch API keys'
    });
  }
});

router.post('/api-keys', requireAuth, validateRequest(createApiKeySchema), async (req, res) => {
  try {
    const organizationId = req.organizationId;
    const { name } = req.validatedData;
    if (!organizationId) {
      return res.status(401).json({ error: 'Organization ID required' });
    }

    // Generate new API key
    const apiKey = await supabaseService.createApiKey(organizationId);

    res.status(201).json({
      message: 'API key created successfully',
      api_key: {
        id: apiKey.id,
        name: name,
        key: apiKey.key, // Only show once
        created_at: apiKey.created_at
      }
    });
  } catch (error) {
    console.error('API key creation error:', error);
    res.status(500).json({
      error: 'Failed to create API key'
    });
  }
});

// Analytics
router.get('/analytics', requireAuth, async (req, res) => {
  try {
    const organizationId = req.organizationId;
    if (!organizationId) {
      return res.status(401).json({ error: 'Organization ID required' });
    }
    const days = parseInt(req.query.days as string) || 30;

    const usageStats = await supabaseService.getUsageStats(organizationId, days);

    // Group by date for chart data
    const dailyStats = usageStats.reduce((acc: any, log: any) => {
      const date = new Date(log.created_at).toISOString().split('T')[0];
      if (!acc[date]) {
        acc[date] = { date, queries: 0, tokens: 0 };
      }
      acc[date].queries++;
      acc[date].tokens += log.tokens_used || 0;
      return acc;
    }, {});

    res.json({
      total_queries: usageStats.length,
      total_tokens: usageStats.reduce((acc, log) => acc + (log.tokens_used || 0), 0),
      daily_stats: Object.values(dailyStats),
      top_queries: usageStats
        .slice(0, 10)
        .map((log: any) => ({
          query: log.query,
          timestamp: log.created_at
        }))
    });
  } catch (error) {
    console.error('Analytics error:', error);
    res.status(500).json({
      error: 'Failed to fetch analytics'
    });
  }
});

export default router;