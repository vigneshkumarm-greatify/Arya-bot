-- Setup script for RAG database with pgvector
-- Run this in your Supabase SQL Editor

-- 1. Enable pgvector extension
CREATE EXTENSION IF NOT EXISTS vector;

-- 2. Create document_chunks table for storing text chunks with embeddings
CREATE TABLE IF NOT EXISTS document_chunks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source_id UUID NOT NULL REFERENCES sources(id) ON DELETE CASCADE,
  organization_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  chunk_index INTEGER NOT NULL,
  content TEXT NOT NULL,
  embedding vector(1536), -- OpenAI embeddings are 1536 dimensions
  metadata JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_document_chunks_source_id ON document_chunks(source_id);
CREATE INDEX IF NOT EXISTS idx_document_chunks_organization_id ON document_chunks(organization_id);

-- 4. Create index for vector similarity search
CREATE INDEX IF NOT EXISTS idx_document_chunks_embedding ON document_chunks 
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- 5. Enable RLS
ALTER TABLE document_chunks ENABLE ROW LEVEL SECURITY;

-- 6. RLS Policies
-- Users can only see chunks from their organization
CREATE POLICY "Users can view their organization's chunks" ON document_chunks
  FOR SELECT
  USING (
    organization_id IN (
      SELECT organization_id FROM portal_users 
      WHERE auth_user_id = auth.uid()
    )
  );

-- Service role can manage all chunks (for processing)
CREATE POLICY "Service role can manage all chunks" ON document_chunks
  FOR ALL
  USING (auth.jwt() ->> 'role' = 'service_role');

-- 7. Create function for similarity search
CREATE OR REPLACE FUNCTION search_similar_chunks(
  query_embedding vector(1536),
  organization_id UUID,
  match_count INT DEFAULT 5
)
RETURNS TABLE (
  id UUID,
  source_id UUID,
  content TEXT,
  similarity FLOAT,
  metadata JSONB,
  source_name TEXT,
  source_type TEXT
)
LANGUAGE plpgsql
AS $$
BEGIN
  RETURN QUERY
  SELECT 
    dc.id,
    dc.source_id,
    dc.content,
    1 - (dc.embedding <=> query_embedding) AS similarity,
    dc.metadata,
    s.name AS source_name,
    s.file_type AS source_type
  FROM document_chunks dc
  JOIN sources s ON dc.source_id = s.id
  WHERE dc.organization_id = search_similar_chunks.organization_id
    AND dc.embedding IS NOT NULL
  ORDER BY dc.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;

-- 8. Create function to get RAG context for a query
CREATE OR REPLACE FUNCTION get_rag_context(
  query_text TEXT,
  organization_id UUID,
  match_count INT DEFAULT 5
)
RETURNS TEXT
LANGUAGE plpgsql
AS $$
DECLARE
  context_text TEXT := '';
  chunk_record RECORD;
BEGIN
  -- This returns recent chunks as fallback
  -- In the actual implementation, we'll generate embeddings for query_text
  
  FOR chunk_record IN
    SELECT 
      dc.content,
      s.name AS source_name
    FROM document_chunks dc
    JOIN sources s ON dc.source_id = s.id
    WHERE dc.organization_id = get_rag_context.organization_id
    ORDER BY dc.created_at DESC
    LIMIT match_count
  LOOP
    context_text := context_text || 
      E'\n\nFrom ' || chunk_record.source_name || ':\n' || 
      chunk_record.content;
  END LOOP;
  
  RETURN context_text;
END;
$$;

-- Success message
SELECT 'Database setup complete! pgvector enabled, tables created, and functions ready.' as status;