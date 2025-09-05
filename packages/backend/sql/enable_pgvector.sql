-- Enable pgvector extension for vector similarity search
CREATE EXTENSION IF NOT EXISTS vector;

-- Create document_chunks table for storing text chunks with embeddings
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

-- Create indexes for better performance
CREATE INDEX idx_document_chunks_source_id ON document_chunks(source_id);
CREATE INDEX idx_document_chunks_organization_id ON document_chunks(organization_id);

-- Create index for vector similarity search
CREATE INDEX idx_document_chunks_embedding ON document_chunks 
USING ivfflat (embedding vector_cosine_ops)
WITH (lists = 100);

-- Enable RLS
ALTER TABLE document_chunks ENABLE ROW LEVEL SECURITY;

-- RLS Policies - inherit from sources table permissions
CREATE POLICY "Users can view their organization's chunks" ON document_chunks
  FOR SELECT
  USING (
    organization_id IN (
      SELECT organization_id FROM portal_users 
      WHERE auth_user_id = auth.uid()
    )
  );

CREATE POLICY "Service role can manage all chunks" ON document_chunks
  FOR ALL
  USING (auth.jwt() ->> 'role' = 'service_role');