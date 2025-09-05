-- Complete fix for Supabase Storage access issues
-- Run this in your Supabase SQL Editor

-- 1. Create or update the documents bucket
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

-- 2. Drop all existing policies to start fresh
DROP POLICY IF EXISTS "Users can upload documents for their organization" ON storage.objects;
DROP POLICY IF EXISTS "Users can view their organization documents" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete their organization documents" ON storage.objects;
DROP POLICY IF EXISTS "Service role has full access to documents" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to upload to their org folder" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to view their org files" ON storage.objects;
DROP POLICY IF EXISTS "Allow authenticated users to delete their org files" ON storage.objects;

-- 3. Create very permissive policies for service role
-- Service role should have unrestricted access
CREATE POLICY "Service role full access"
ON storage.objects FOR ALL
USING (bucket_id = 'documents')
WITH CHECK (bucket_id = 'documents');

-- 4. Allow anon/authenticated to read files (for widget access)
CREATE POLICY "Allow read access to documents"
ON storage.objects FOR SELECT
USING (bucket_id = 'documents');

-- 5. Enable RLS
ALTER TABLE storage.objects ENABLE ROW LEVEL SECURITY;

-- 6. Grant permissions
GRANT ALL ON storage.objects TO authenticated;
GRANT ALL ON storage.objects TO anon;
GRANT ALL ON storage.objects TO service_role;

SELECT 'Storage policies updated for service role access!' as status;