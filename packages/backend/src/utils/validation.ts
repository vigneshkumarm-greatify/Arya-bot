import { z } from 'zod';

// Organization schemas
export const createOrganizationSchema = z.object({
  name: z.string().min(2, 'Organization name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  website: z.string().url('Invalid URL').optional()
});

// User schemas
export const createUserSchema = z.object({
  email: z.string().email('Invalid email address'),
  full_name: z.string().min(2, 'Full name must be at least 2 characters'),
  password: z.string().min(6, 'Password must be at least 6 characters')
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required')
});

// Document schemas
export const uploadDocumentSchema = z.object({
  name: z.string().min(1, 'Document name is required'),
  content: z.string().min(1, 'Document content is required'),
  file_type: z.enum(['pdf', 'txt', 'md', 'docx'], {
    errorMap: () => ({ message: 'File type must be pdf, txt, md, or docx' })
  })
});

// API Key schemas
export const createApiKeySchema = z.object({
  name: z.string().min(1, 'API key name is required').max(50, 'Name too long')
});

// Query schemas
export const chatQuerySchema = z.object({
  message: z.string().min(1, 'Message is required'),
  sources: z.array(z.string()).optional().default([]),
  api_key: z.string().regex(/^ak_org_[a-zA-Z0-9_]+$/, 'Invalid API key format')
});

// Validation middleware
export const validateRequest = (schema: z.ZodSchema, source: 'body' | 'params' | 'query' = 'body') => {
  return (req: any, res: any, next: any) => {
    try {
      const dataToValidate = source === 'body' ? req.body : source === 'params' ? req.params : req.query;
      const validatedData = schema.parse(dataToValidate);
      
      if (source === 'body') {
        req.validatedData = validatedData;
      } else if (source === 'params') {
        req.params = validatedData;
      } else {
        req.query = validatedData;
      }
      
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        const errors = error.errors.map(err => ({
          field: err.path.join('.'),
          message: err.message
        }));
        
        return res.status(400).json({
          error: 'Validation failed',
          details: errors
        });
      }
      
      return res.status(400).json({
        error: 'Invalid request data'
      });
    }
  };
};