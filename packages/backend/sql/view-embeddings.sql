-- View embeddings and their content
-- Run this in Supabase SQL Editor

-- 1. View recent document chunks with embedding status
SELECT 
    dc.id,
    dc.content,
    dc.chunk_index,
    s.name as source_name,
    s.file_type,
    CASE 
        WHEN dc.embedding IS NOT NULL THEN 'Yes' 
        ELSE 'No' 
    END as has_embedding,
    dc.created_at
FROM document_chunks dc
JOIN sources s ON dc.source_id = s.id
ORDER BY dc.created_at DESC
LIMIT 10;

-- 2. Count chunks by source
SELECT 
    s.name as source_name,
    s.status,
    COUNT(dc.id) as chunk_count,
    COUNT(dc.embedding) as chunks_with_embeddings
FROM sources s
LEFT JOIN document_chunks dc ON s.id = dc.source_id
GROUP BY s.id, s.name, s.status
ORDER BY s.created_at DESC;

-- 3. View a sample embedding vector (first 10 dimensions)
SELECT 
    id,
    content,
    embedding[1:10] as first_10_dimensions
FROM document_chunks
WHERE embedding IS NOT NULL
LIMIT 5;

-- 4. Search for similar content (example)
-- Replace 'your search term' with what you want to find
WITH search_embedding AS (
    SELECT embedding 
    FROM document_chunks 
    WHERE content ILIKE '%your search term%' 
    LIMIT 1
)
SELECT 
    dc.content,
    s.name as source,
    1 - (dc.embedding <=> se.embedding) as similarity
FROM document_chunks dc
CROSS JOIN search_embedding se
JOIN sources s ON dc.source_id = s.id
WHERE dc.embedding IS NOT NULL
ORDER BY similarity DESC
LIMIT 5;