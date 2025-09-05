-- Fix RLS policies for sources table to allow service role operations
-- Run this in Supabase SQL Editor

-- First, let's check the existing policies and drop them to recreate
DROP POLICY IF EXISTS "Users can create sources for their organization" ON sources;
DROP POLICY IF EXISTS "Users can view sources for their organization" ON sources;
DROP POLICY IF EXISTS "Users can update sources for their organization" ON sources;
DROP POLICY IF EXISTS "Users can delete sources for their organization" ON sources;

-- Create new policies that work with both authenticated users and service role

-- Allow service role full access (this bypasses RLS completely for service role)
CREATE POLICY "Service role has full access to sources" ON sources
  FOR ALL
  USING (auth.jwt() ->> 'role' = 'service_role')
  WITH CHECK (auth.jwt() ->> 'role' = 'service_role');

-- Allow authenticated users to view sources for their organization
CREATE POLICY "Users can view sources for their organization" ON sources
    FOR SELECT USING (
        auth.role() = 'authenticated' 
        AND organization_id = get_user_organization_id(auth.uid())
    );

-- Allow authenticated users to create sources for their organization  
CREATE POLICY "Users can create sources for their organization" ON sources
    FOR INSERT WITH CHECK (
        auth.role() = 'authenticated' 
        AND organization_id = get_user_organization_id(auth.uid())
    );

-- Allow authenticated users to update sources for their organization
CREATE POLICY "Users can update sources for their organization" ON sources
    FOR UPDATE USING (
        auth.role() = 'authenticated' 
        AND organization_id = get_user_organization_id(auth.uid())
    );

-- Allow authenticated users to delete sources for their organization
CREATE POLICY "Users can delete sources for their organization" ON sources
    FOR DELETE USING (
        auth.role() = 'authenticated' 
        AND organization_id = get_user_organization_id(auth.uid())
    );

-- Make sure RLS is enabled
ALTER TABLE sources ENABLE ROW LEVEL SECURITY;

SELECT 'Sources table RLS policies updated - service role should now have full access!' as status;