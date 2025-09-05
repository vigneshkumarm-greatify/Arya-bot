import express from 'express';
import multer from 'multer';
import { requireAuth } from '../middleware/auth.js';
import SupabaseService from '../services/SupabaseService.js';
import DocumentProcessor from '../services/DocumentProcessor.js';
import { validateRequest } from '../utils/validation.js';
import { z } from 'zod';

const router = express.Router();

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      // Documents
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'text/plain',
      'text/markdown',
      'text/csv',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      // Images
      'image/jpeg',
      'image/png',
      'image/gif',
      'image/webp',
      'image/svg+xml',
      // Code files
      'text/javascript',
      'application/json',
      'text/html',
      'text/css',
      // Rich text
      'application/rtf'
    ];
    
    const allowedExtensions = ['pdf', 'doc', 'docx', 'txt', 'md', 'csv', 'xls', 'xlsx',
      'jpg', 'jpeg', 'png', 'gif', 'webp', 'svg', 'js', 'json', 'html', 'css', 'rtf'];
    const fileExt = file.originalname.split('.').pop()?.toLowerCase();
    
    if (allowedTypes.includes(file.mimetype) || (fileExt && allowedExtensions.includes(fileExt))) {
      cb(null, true);
    } else {
      cb(new Error(`File type .${fileExt} is not supported. Supported formats: PDF, DOC, DOCX, TXT, MD, CSV, XLS, XLSX, Images (JPG, PNG, GIF, etc.), and more.`));
    }
  }
});

// Validation schemas
const documentIdSchema = z.object({
  id: z.string().uuid('Invalid document ID')
});

const updateDocumentSchema = z.object({
  name: z.string().min(1).optional(),
  status: z.enum(['processing', 'completed', 'failed']).optional()
});

const addWebsiteSchema = z.object({
  url: z.string().url('Invalid URL'),
  name: z.string().optional(),
  crawl_depth: z.number().min(0).max(3).optional().default(1)
});

const addSourceSchema = z.object({
  type: z.enum(['file', 'website', 'text', 'api']),
  name: z.string().min(1, 'Name is required'),
  // Optional fields based on type
  url: z.string().url().optional(),
  crawl_depth: z.number().min(0).max(3).optional(),
  content: z.string().optional(),
  endpoint: z.string().url().optional(),
  api_key: z.string().optional()
});

// Upload document
router.post('/upload', requireAuth, upload.single('file'), async (req: any, res: any) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: 'No file uploaded'
      });
    }

    const { file } = req;
    const { organization_id } = req.user;
    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();

    // Upload file to Supabase Storage
    const fileName = `${organization_id}/${Date.now()}-${file.originalname}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('documents')
      .upload(fileName, file.buffer, {
        contentType: file.mimetype,
        upsert: false
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return res.status(500).json({
        error: 'Failed to upload file',
        message: uploadError.message
      });
    }

    // Get file URL
    const { data: { publicUrl } } = supabase.storage
      .from('documents')
      .getPublicUrl(fileName);

    // Create document record in database
    const document = await supabaseService.uploadDocument({
      organization_id,
      name: file.originalname,
      content: '', // Will be filled by processing service
      file_size: file.size,
      file_type: file.originalname.split('.').pop()?.toLowerCase() || 'unknown',
      file_path: fileName,
      storage_url: publicUrl,
      status: 'processing'
    });

    // TODO: Trigger document processing job
    // processDocument(document.id);

    res.status(201).json({
      message: 'Document uploaded successfully',
      document: {
        id: document.id,
        name: document.name,
        size: document.file_size,
        type: document.file_type,
        status: document.status,
        created_at: document.created_at
      }
    });
  } catch (error) {
    console.error('Document upload error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to upload document'
    });
  }
});

// Add website as source
router.post('/add-website', requireAuth, validateRequest(addWebsiteSchema), async (req: any, res: any) => {
  try {
    const { url, name, crawl_depth } = req.validatedData;
    const { organization_id } = req.user;
    const supabaseService = SupabaseService.getInstance();

    // Extract domain name if no name provided
    const sourceName = name || new URL(url).hostname;

    // Create source record for website
    const document = await supabaseService.uploadDocument({
      organization_id,
      name: sourceName,
      content: '', // Will be filled by crawler
      file_size: 0, // Will be updated after crawling
      file_type: 'website',
      storage_url: url,
      status: 'processing',
      metadata: {
        url,
        crawl_depth,
        source_type: 'website'
      }
    });

    // TODO: Trigger website crawling job
    // crawlWebsite(document.id, url, crawl_depth);

    res.status(201).json({
      message: 'Website added successfully',
      document: {
        id: document.id,
        name: document.name,
        type: 'website',
        url: url,
        status: document.status,
        created_at: document.created_at
      }
    });
  } catch (error) {
    console.error('Add website error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to add website'
    });
  }
});

// Add source (unified endpoint for all types)
router.post('/add-source', requireAuth, upload.single('file'), async (req: any, res: any) => {
  try {
    const { organization_id } = req.user;
    
    const supabaseService = SupabaseService.getInstance();
    
    // Parse form data
    const { type, name, url, crawl_depth, content, endpoint, api_key } = req.body;
    
    let document;
    
    switch (type) {
      case 'file':
        if (!req.file) {
          return res.status(400).json({ error: 'File is required for file type' });
        }
        
        const { file } = req;
        const supabase = supabaseService.getClient();

        // Upload file to Supabase Storage
        const fileName = `${organization_id}/${Date.now()}-${file.originalname}`;
        console.log('📤 Uploading file to storage:', { fileName, organization_id, fileSize: file.size });
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('documents')
          .upload(fileName, file.buffer, {
            contentType: file.mimetype,
            upsert: false
          });

        if (uploadError) {
          console.error('❌ Storage upload failed:', uploadError);
          throw uploadError;
        }
        
        console.log('✅ File uploaded successfully:', uploadData);

        // For private buckets, we'll store the file path and generate signed URLs when needed
        const storageUrl = `${process.env.SUPABASE_URL}/storage/v1/object/documents/${fileName}`;
        
        console.log('💾 Creating document record in database...');
        try {
          document = await supabaseService.uploadDocument({
            organization_id,
            name: name || file.originalname,
            content: '',
            file_size: file.size,
            file_type: file.originalname.split('.').pop()?.toLowerCase() || 'unknown',
            file_path: fileName,
            storage_url: storageUrl,
            status: 'processing'
          });
          console.log('✅ Document record created:', document.id);
        } catch (dbError) {
          console.error('❌ Database insert failed:', dbError);
          throw dbError;
        }
        break;

      case 'website':
        if (!url) {
          return res.status(400).json({ error: 'URL is required for website type' });
        }
        
        document = await supabaseService.uploadDocument({
          organization_id,
          name: name || new URL(url).hostname,
          content: '',
          file_size: 0,
          file_type: 'website',
          storage_url: url,
          status: 'processing',
          metadata: {
            url,
            crawl_depth: crawl_depth || 1,
            source_type: 'website'
          }
        });
        break;

      case 'text':
        if (!content) {
          return res.status(400).json({ error: 'Content is required for text type' });
        }
        
        document = await supabaseService.uploadDocument({
          organization_id,
          name,
          content,
          file_size: Buffer.byteLength(content, 'utf8'),
          file_type: 'text',
          status: 'completed',
          metadata: {
            source_type: 'text'
          }
        });
        break;

      case 'api':
        if (!endpoint) {
          return res.status(400).json({ error: 'Endpoint is required for API type' });
        }
        
        document = await supabaseService.uploadDocument({
          organization_id,
          name,
          content: '',
          file_size: 0,
          file_type: 'api',
          storage_url: endpoint,
          status: 'processing',
          metadata: {
            endpoint,
            api_key,
            source_type: 'api'
          }
        });
        break;

      default:
        return res.status(400).json({ error: 'Invalid source type' });
    }

    // Trigger document processing asynchronously (don't wait for completion)
    const documentProcessor = new DocumentProcessor();
    documentProcessor.processSource(document.id).catch(error => {
      console.error(`Background processing failed for source ${document.id}:`, error);
    });

    res.status(201).json({
      message: 'Source added successfully',
      document: {
        id: document.id,
        name: document.name,
        type: document.file_type,
        status: document.status,
        created_at: document.created_at
      }
    });
  } catch (error) {
    console.error('Add source error:', error);
    
    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Failed to add source',
      details: process.env.NODE_ENV === 'development' ? error : undefined
    });
  }
});


// Get all documents for organization
router.get('/', requireAuth, async (req: any, res: any) => {
  try {
    
    if (!req.user) {
      return res.status(401).json({
        error: 'Authentication failed',
        message: 'No user information found in request'
      });
    }
    
    const { organization_id } = req.user;
    
    const supabaseService = SupabaseService.getInstance();
    
    const documents = await supabaseService.getDocuments(organization_id);
    
    const mappedDocuments = documents.map(doc => ({
      id: doc.id,
      name: doc.name,
      size: doc.file_size,
      type: doc.file_type,
      status: doc.status,
      created_at: doc.created_at,
      page_count: doc.page_count
    }));
    
    res.json({
      documents: mappedDocuments
    });
  } catch (error) {
    console.error('Get documents error:', error);
    
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to retrieve documents',
      details: error instanceof Error ? error.message : 'Unknown error'
    });
  }
});

// Get single document
router.get('/:id', requireAuth, validateRequest(documentIdSchema, 'params'), async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { organization_id } = req.user;
    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();
    
    const { data: document, error } = await supabase
      .from('sources')
      .select('*')
      .eq('id', id)
      .eq('organization_id', organization_id)
      .single();
    
    if (error || !document) {
      return res.status(404).json({
        error: 'Document not found'
      });
    }
    
    res.json({
      document: {
        id: document.id,
        name: document.name,
        size: document.file_size,
        type: document.file_type,
        status: document.status,
        content: document.content,
        created_at: document.created_at,
        page_count: document.page_count
      }
    });
  } catch (error) {
    console.error('Get document error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to retrieve document'
    });
  }
});

// Update document
router.patch('/:id', requireAuth, validateRequest(documentIdSchema, 'params'), validateRequest(updateDocumentSchema), async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { organization_id } = req.user;
    const updates = req.validatedData;
    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();
    
    const { data: document, error } = await supabase
      .from('sources')
      .update(updates)
      .eq('id', id)
      .eq('organization_id', organization_id)
      .select()
      .single();
    
    if (error || !document) {
      return res.status(404).json({
        error: 'Document not found'
      });
    }
    
    res.json({
      message: 'Document updated successfully',
      document: {
        id: document.id,
        name: document.name,
        status: document.status
      }
    });
  } catch (error) {
    console.error('Update document error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to update document'
    });
  }
});

// Delete document
router.delete('/:id', requireAuth, validateRequest(documentIdSchema, 'params'), async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { organization_id } = req.user;
    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();
    
    // Get document to find storage path
    const { data: document } = await supabase
      .from('sources')
      .select('file_path')
      .eq('id', id)
      .eq('organization_id', organization_id)
      .single();
    
    if (!document) {
      return res.status(404).json({
        error: 'Document not found'
      });
    }
    
    // Delete from storage if path exists
    if (document.file_path) {
      await supabase.storage
        .from('documents')
        .remove([document.file_path]);
    }
    
    // Delete from database
    const { error } = await supabase
      .from('sources')
      .delete()
      .eq('id', id)
      .eq('organization_id', organization_id);
    
    if (error) {
      throw error;
    }
    
    res.json({
      message: 'Document deleted successfully'
    });
  } catch (error) {
    console.error('Delete document error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to delete document'
    });
  }
});

// Retry processing failed document
router.post('/:id/retry', requireAuth, validateRequest(documentIdSchema, 'params'), async (req: any, res: any) => {
  try {
    const { id } = req.params;
    const { organization_id } = req.user;
    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();
    
    // Get document to verify it exists and is failed
    const { data: document, error } = await supabase
      .from('sources')
      .select('*')
      .eq('id', id)
      .eq('organization_id', organization_id)
      .single();
    
    if (error || !document) {
      return res.status(404).json({
        error: 'Document not found'
      });
    }
    
    if (document.status !== 'failed') {
      return res.status(400).json({
        error: 'Document is not in failed state',
        message: 'Only failed documents can be retried'
      });
    }
    
    // Reset document status to processing
    const { error: updateError } = await supabase
      .from('sources')
      .update({ 
        status: 'processing',
        updated_at: new Date().toISOString()
      })
      .eq('id', id);
    
    if (updateError) {
      throw updateError;
    }
    
    // Trigger document processing asynchronously
    const DocumentProcessor = (await import('../services/DocumentProcessor.js')).DocumentProcessor;
    const documentProcessor = new DocumentProcessor();
    documentProcessor.processSource(id).catch(error => {
      console.error(`Retry processing failed for source ${id}:`, error);
    });
    
    res.json({
      message: 'Document processing retry initiated',
      document: {
        id: document.id,
        name: document.name,
        status: 'processing'
      }
    });
  } catch (error) {
    console.error('Retry processing error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to retry document processing'
    });
  }
});

// Bulk delete documents
router.post('/bulk-delete', requireAuth, async (req: any, res: any) => {
  try {
    const { ids } = req.body;
    const { organization_id } = req.user;
    
    if (!Array.isArray(ids) || ids.length === 0) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Please provide an array of document IDs'
      });
    }
    
    const supabaseService = SupabaseService.getInstance();
    const supabase = supabaseService.getClient();
    
    // Get documents to find storage paths
    const { data: documents } = await supabase
      .from('sources')
      .select('id, file_path')
      .in('id', ids)
      .eq('organization_id', organization_id);
    
    if (documents && documents.length > 0) {
      // Delete from storage
      const filePaths = documents
        .filter(doc => doc.file_path)
        .map(doc => doc.file_path);
      
      if (filePaths.length > 0) {
        await supabase.storage
          .from('documents')
          .remove(filePaths);
      }
      
      // Delete from database
      const { error } = await supabase
        .from('sources')
        .delete()
        .in('id', ids)
        .eq('organization_id', organization_id);
      
      if (error) {
        throw error;
      }
    }
    
    res.json({
      message: `${documents?.length || 0} documents deleted successfully`
    });
  } catch (error) {
    console.error('Bulk delete error:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to delete documents'
    });
  }
});

/**
 * Get chunks for a specific document
 */
router.get('/:documentId/chunks', requireAuth, async (req: express.Request, res: express.Response) => {
  try {
    const { documentId } = req.params;
    const organizationId = req.user?.organization_id;

    if (!organizationId) {
      return res.status(400).json({ error: 'Organization ID required' });
    }

    const supabaseService = SupabaseService.getInstance();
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

/**
 * Get download URL for a document
 */
router.get('/:documentId/download', requireAuth, async (req: express.Request, res: express.Response) => {
  try {
    const { documentId } = req.params;
    const organizationId = req.user?.organization_id;

    console.log('📁 Download request:', { documentId, organizationId });

    if (!organizationId) {
      return res.status(400).json({ error: 'Organization ID required' });
    }

    const supabaseService = SupabaseService.getInstance();
    const supabaseClient = supabaseService.getClient();

    // First, let's see what documents exist for this organization
    const { data: allDocs, error: listError } = await supabaseClient
      .from('sources')
      .select('id, name, organization_id')
      .eq('organization_id', organizationId);

    console.log('🗂️ Available documents for org:', allDocs?.map(d => ({ id: d.id, name: d.name })));

    // Verify the document belongs to this organization
    const { data: document, error: docError } = await supabaseClient
      .from('sources')
      .select('*')
      .eq('id', documentId)
      .eq('organization_id', organizationId)
      .single();

    console.log('📄 Document lookup result:', { document, docError });

    if (docError || !document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    console.log('📋 Document details:', document);

    // Check for different possible URL/path columns
    const sourceUrl = document.source_url || document.content_url || document.url;
    const filePath = document.file_path || document.path || document.storage_path;

    // If it's a URL source, return the original URL
    if (sourceUrl) {
      return res.json({
        success: true,
        url: sourceUrl,
        name: document.name,
        type: 'external'
      });
    }

    // If it's a file upload, get signed URL from Supabase storage
    if (filePath) {
      const { data, error } = await supabaseClient.storage
        .from('documents')
        .createSignedUrl(filePath, 3600); // 1 hour expiry

      if (error) {
        console.error('Error creating signed URL:', error);
        return res.status(500).json({ error: 'Failed to generate download URL' });
      }

      return res.json({
        success: true,
        url: data.signedUrl,
        name: document.name,
        type: 'file'
      });
    }

    console.log('❌ No URL or file path found in document:', Object.keys(document));
    return res.status(400).json({ 
      error: 'No file or URL available for this document',
      availableFields: Object.keys(document)
    });

  } catch (error) {
    console.error('Error getting download URL:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to get download URL'
    });
  }
});

export default router;