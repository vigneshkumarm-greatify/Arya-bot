-- Create function for similarity search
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
  WHERE dc.organization_id = organization_id
    AND dc.embedding IS NOT NULL
  ORDER BY dc.embedding <=> query_embedding
  LIMIT match_count;
END;
$$;

-- Create function to get context for a query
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
  -- This is a placeholder - in real implementation, 
  -- we'd generate embedding for query_text first
  -- For now, return concatenated recent chunks
  
  FOR chunk_record IN
    SELECT 
      dc.content,
      s.name AS source_name
    FROM document_chunks dc
    JOIN sources s ON dc.source_id = s.id
    WHERE dc.organization_id = organization_id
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