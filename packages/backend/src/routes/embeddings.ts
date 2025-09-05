import { Router, Request, Response } from 'express';
import SupabaseService from '../services/SupabaseService.js';
import EmbeddingService from '../services/EmbeddingService.js';
import { authenticatePortalUser } from '../middleware/auth.js';

const router = Router();
const supabaseService = SupabaseService.getInstance();
const embeddingService = new EmbeddingService();

/**
 * Get embeddings summary for an organization
 */
router.get('/summary', authenticatePortalUser, async (req: Request, res: Response) => {
  try {
    const organizationId = req.user?.organization_id;
    if (!organizationId) {
      return res.status(400).json({ error: 'Organization ID required' });
    }

    const supabaseClient = supabaseService.getClient();

    // Get summary statistics
    const { data: stats, error: statsError } = await supabaseClient
      .from('document_chunks')
      .select('id, source_id, embedding')
      .eq('organization_id', organizationId);

    if (statsError) throw statsError;

    const totalChunks = stats?.length || 0;
    const chunksWithEmbeddings = stats?.filter(chunk => chunk.embedding !== null).length || 0;

    // Get sources with chunk counts
    const { data: sources, error: sourcesError } = await supabaseClient
      .from('sources')
      .select(`
        id,
        name,
        file_type,
        status,
        created_at,
        document_chunks!inner(id)
      `)
      .eq('organization_id', organizationId)
      .order('created_at', { ascending: false });

    if (sourcesError) throw sourcesError;

    // Format response
    const sourceSummary = sources?.map(source => ({
      id: source.id,
      name: source.name,
      type: source.file_type,
      status: source.status,
      chunkCount: source.document_chunks?.length || 0,
      created: source.created_at
    })) || [];

    res.json({
      success: true,
      summary: {
        totalChunks,
        chunksWithEmbeddings,
        embeddingCoverage: totalChunks > 0 ? `${Math.round(chunksWithEmbeddings / totalChunks * 100)}%` : '0%',
        sources: sourceSummary
      }
    });

  } catch (error) {
    console.error('Error fetching embeddings summary:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch embeddings summary'
    });
  }
});

/**
 * Get sample chunks with embeddings
 */
router.get('/samples', authenticatePortalUser, async (req: Request, res: Response) => {
  try {
    const organizationId = req.user?.organization_id;
    const limit = parseInt(req.query.limit as string) || 10;

    const supabaseClient = supabaseService.getClient();

    const { data: chunks, error } = await supabaseClient
      .from('document_chunks')
      .select(`
        id,
        content,
        chunk_index,
        created_at,
        metadata,
        sources!inner(name, file_type)
      `)
      .eq('organization_id', organizationId)
      .not('embedding', 'is', null)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) throw error;

    const samples = chunks?.map(chunk => ({
      id: chunk.id,
      content: chunk.content.substring(0, 200) + (chunk.content.length > 200 ? '...' : ''),
      fullContentLength: chunk.content.length,
      chunkIndex: chunk.chunk_index,
      sourceName: (chunk.sources as any)?.name,
      sourceType: (chunk.sources as any)?.file_type,
      hasEmbedding: true,
      metadata: chunk.metadata,
      created: chunk.created_at
    })) || [];

    res.json({
      success: true,
      samples
    });

  } catch (error) {
    console.error('Error fetching embedding samples:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch samples'
    });
  }
});

/**
 * Get raw embedding vectors for a chunk
 */
router.get('/vectors/:chunkId', authenticatePortalUser, async (req: Request, res: Response) => {
  try {
    const { chunkId } = req.params;
    const organizationId = req.user?.organization_id;
    if (!organizationId) {
      return res.status(400).json({ error: 'Organization ID required' });
    }

    const supabaseClient = supabaseService.getClient();

    const { data: chunk, error } = await supabaseClient
      .from('document_chunks')
      .select('id, content, embedding, chunk_index, sources!inner(name)')
      .eq('id', chunkId)
      .eq('organization_id', organizationId)
      .single();

    if (error || !chunk) {
      return res.status(404).json({ error: 'Chunk not found' });
    }

    let embeddingVector = null;
    let vectorDimensions = 0;

    if (chunk.embedding) {
      try {
        embeddingVector = JSON.parse(chunk.embedding);
        vectorDimensions = embeddingVector.length;
      } catch (parseError) {
        console.error('Error parsing embedding:', parseError);
      }
    }

    res.json({
      success: true,
      chunk: {
        id: chunk.id,
        content: chunk.content,
        chunkIndex: chunk.chunk_index,
        sourceName: (chunk.sources as any)?.name,
        hasEmbedding: !!chunk.embedding,
        vectorDimensions,
        // Only include first 10 and last 10 dimensions for display
        embeddingPreview: embeddingVector ? {
          first10: embeddingVector.slice(0, 10),
          last10: embeddingVector.slice(-10),
          dimensions: vectorDimensions,
          fullVector: embeddingVector // Include full vector for advanced users
        } : null
      }
    });
  } catch (error) {
    console.error('Error fetching embedding vectors:', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

/**
 * Debug endpoint to check chunk data
 */
router.get('/debug', authenticatePortalUser, async (req: Request, res: Response) => {
  try {
    const organizationId = req.user?.organization_id;
    if (!organizationId) {
      return res.status(400).json({ error: 'Organization ID required' });
    }

    const supabaseClient = supabaseService.getClient();

    // Check chunks for this organization
    const { data: chunks, error } = await supabaseClient
      .from('document_chunks')
      .select(`
        id,
        content,
        chunk_index,
        embedding,
        sources!inner(name, file_type)
      `)
      .eq('organization_id', organizationId);

    if (error) throw error;

    console.log('🔍 Debug - chunks found:', chunks?.length);
    
    const debugInfo = {
      organizationId,
      totalChunks: chunks?.length || 0,
      chunksWithEmbeddings: chunks?.filter(c => c.embedding !== null).length || 0,
      sampleChunk: chunks?.[0] ? {
        id: chunks[0].id,
        contentPreview: chunks[0].content.substring(0, 100),
        hasEmbedding: chunks[0].embedding !== null,
        embeddingLength: chunks[0].embedding ? JSON.parse(chunks[0].embedding).length : 0,
        sourceName: (chunks[0].sources as any)?.name
      } : null
    };

    res.json({ success: true, debug: debugInfo });
  } catch (error) {
    console.error('Debug endpoint error:', error);
    res.status(500).json({ success: false, error: error instanceof Error ? error.message : 'Unknown error' });
  }
});

/**
 * Test similarity search
 */
router.post('/search', authenticatePortalUser, async (req: Request, res: Response) => {
  try {
    const { query } = req.body;
    const organizationId = req.user?.organization_id;

    console.log('🔍 Search request:', { query, organizationId });

    if (!query) {
      return res.status(400).json({ error: 'Query text required' });
    }

    if (!organizationId) {
      return res.status(400).json({ error: 'Organization ID required' });
    }

    try {
      // Use proper vector similarity search
      console.log('📊 Attempting vector similarity search...');
      const results = await embeddingService.searchSimilar(query, organizationId, 5);
      console.log('✅ Vector search results:', results.length);
      
      res.json({
        success: true,
        query,
        resultCount: results.length,
        results,
        note: 'Vector similarity search using embeddings.'
      });
    } catch (vectorError) {
      console.error('Vector search failed, falling back to text search:', vectorError);
      const errorMessage = vectorError instanceof Error 
        ? vectorError.message 
        : typeof vectorError === 'object' 
          ? JSON.stringify(vectorError) 
          : String(vectorError);
      
      // Fallback to text search if vector search fails
      const supabaseClient = supabaseService.getClient();
      console.log('🔤 Attempting text search fallback...');
      
      const { data: matches, error: textError } = await supabaseClient
        .from('document_chunks')
        .select(`
          id,
          content,
          metadata,
          sources!inner(name, file_type)
        `)
        .eq('organization_id', organizationId)
        .ilike('content', `%${query}%`)
        .limit(5);

      console.log('📝 Text search results:', { matchCount: matches?.length, textError });

      if (textError) throw textError;

      const results = matches?.map(match => ({
        chunkId: match.id,
        content: match.content,
        source: {
          name: (match.sources as any)?.name,
          type: (match.sources as any)?.file_type
        },
        metadata: match.metadata
      })) || [];

      res.json({
        success: true,
        query,
        resultCount: results.length,
        results,
        note: results.length === 0 
          ? `No results found. Vector search error: ${errorMessage}. Text search also returned no matches.`
          : `Vector search failed (${errorMessage}). This is a text-based fallback search.`,
        vectorError: errorMessage
      });
    }

  } catch (error) {
    console.error('Error searching embeddings:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Search failed'
    });
  }
});

/**
 * Get chunks and embeddings for a specific document
 */
router.get('/document/:documentId/chunks', authenticatePortalUser, async (req: Request, res: Response) => {
  try {
    const { documentId } = req.params;
    const organizationId = req.user?.organization_id;

    if (!organizationId) {
      return res.status(400).json({ error: 'Organization ID required' });
    }

    const supabaseClient = supabaseService.getClient();

    // First verify the document belongs to this organization
    const { data: document, error: docError } = await supabaseClient
      .from('sources')
      .select('id, name, file_type')
      .eq('id', documentId)
      .eq('organization_id', organizationId)
      .single();

    if (docError || !document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    // Get chunks for this document
    const { data: chunks, error: chunksError } = await supabaseClient
      .from('document_chunks')
      .select('id, content, chunk_index, embedding, metadata, created_at')
      .eq('source_id', documentId)
      .order('chunk_index', { ascending: true });

    if (chunksError) throw chunksError;

    // Calculate stats
    const totalChunks = chunks?.length || 0;
    const chunksWithEmbeddings = chunks?.filter(chunk => chunk.embedding !== null).length || 0;
    const embeddingCoverage = totalChunks > 0 ? `${Math.round(chunksWithEmbeddings / totalChunks * 100)}%` : '0%';

    // Format chunks for response
    const formattedChunks = chunks?.map(chunk => ({
      id: chunk.id,
      content: chunk.content,
      chunkIndex: chunk.chunk_index,
      hasEmbedding: chunk.embedding !== null,
      metadata: chunk.metadata,
      created: chunk.created_at
    })) || [];

    res.json({
      success: true,
      document: {
        id: document.id,
        name: document.name,
        type: document.file_type
      },
      stats: {
        totalChunks,
        chunksWithEmbeddings,
        embeddingCoverage
      },
      chunks: formattedChunks
    });

  } catch (error) {
    console.error('Error fetching document chunks:', error);
    res.status(500).json({
      success: false,
      error: error instanceof Error ? error.message : 'Failed to fetch chunks'
    });
  }
});

export default router;