-- Fix Supabase Storage RLS policies for documents bucket
-- Run this in your Supabase SQL Editor

-- First, let's check if the bucket exists and create it if needed
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
    'documents',
    'documents', 
    false, -- Private bucket
    52428800, -- 50MB limit (increased from 10MB)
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
    file_size_limit = 52428800,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Drop existing storage policies to avoid conflicts
DROP POLICY IF EXISTS "Users can upload documents for their organization" ON storage.objects;
DROP POLICY IF EXISTS "Users can view their organization documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their organization documents" ON storage.objects;
DROP POLICY IF EXISTS "Service role has full access to documents" ON storage.objects;

-- Create a helper function to get organization ID from auth user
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

-- Create storage policies that work with our authentication
CREATE POLICY "Allow authenticated users to upload to their org folder"
ON storage.objects FOR INSERT
WITH CHECK (
    bucket_id = 'documents'
    AND auth.role() = 'authenticated'
    AND (
        -- Allow if the folder path matches user's organization
        (name LIKE get_user_organization_id_from_auth()::text || '/%')
        OR
        -- Allow service role to upload anywhere
        auth.jwt() ->> 'role' = 'service_role'
    )
);

CREATE POLICY "Allow authenticated users to view their org files"
ON storage.objects FOR SELECT
USING (
    bucket_id = 'documents'
    AND auth.role() = 'authenticated'
    AND (
        -- Allow if the folder path matches user's organization
        (name LIKE get_user_organization_id_from_auth()::text || '/%')
        OR
        -- Allow service role to view all
        auth.jwt() ->> 'role' = 'service_role'
    )
);

CREATE POLICY "Allow authenticated users to delete their org files"
ON storage.objects FOR DELETE
USING (
    bucket_id = 'documents'
    AND auth.role() = 'authenticated'
    AND (
        -- Allow if the folder path matches user's organization
        (name LIKE get_user_organization_id_from_auth()::text || '/%')
        OR
        -- Allow service role to delete any
        auth.jwt() ->> 'role' = 'service_role'
    )
);

-- Ensure RLS is enabled on storage.objects
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- Grant necessary permissions
GRANT ALL ON storage.objects TO authenticated;
GRANT ALL ON storage.objects TO service_role;

SELECT 'Storage RLS policies updated successfully!' as status;