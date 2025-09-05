import { Request } from 'express';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
        email: string;
        organization_id: string;
      };
      organizationId?: string;
      validatedData?: any;
      supabaseService?: any;
    }
  }
}