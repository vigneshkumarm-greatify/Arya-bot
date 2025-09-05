-- Simple storage bucket setup (run this in Supabase SQL Editor)

-- Create or update the documents bucket
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'documents',
    'documents', 
    false, -- Private bucket
    52428800, -- 50MB limit
    ARRAY[
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain',
        'text/markdown',
        'text/csv',
        'application/vnd.ms-excel',
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'image/jpeg',
        'image/png',
        'image/gif',
        'image/webp',
        'image/svg+xml',
        'application/json',
        'text/html',
        'text/css',
        'application/rtf'
    ]
) 
ON CONFLICT (id) DO UPDATE 
SET 
    public = false,
    file_size_limit = 52428800,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Create helper function for organization access
CREATE OR REPLACE FUNCTION get_user_organization_id_from_auth()
RETURNS UUID
LANGUAGE sql
SECURITY DEFINER
AS $$
    SELECT organization_id 
    FROM public.portal_users 
    WHERE auth_user_id = auth.uid()
    LIMIT 1;
$$;

SELECT 'Documents bucket created/updated. You need to configure RLS policies in the Supabase Storage UI.' as message;