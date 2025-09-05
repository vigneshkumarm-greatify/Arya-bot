-- Migration: Add document storage columns
-- Run this in Supabase SQL Editor after the initial schema

-- Add missing columns to sources table
ALTER TABLE sources 
ADD COLUMN IF NOT EXISTS file_path VARCHAR(500),
ADD COLUMN IF NOT EXISTS storage_url TEXT,
ADD COLUMN IF NOT EXISTS page_count INTEGER,
ADD COLUMN IF NOT EXISTS metadata JSONB;

-- Create storage bucket for documents if it doesn't exist
-- Note: This needs to be done in Supabase Dashboard under Storage
-- 1. Go to Storage in your Supabase project
-- 2. Create a new bucket called "documents"
-- 3. Set it as PUBLIC or PRIVATE based on your needs
-- 4. Configure RLS policies for the bucket