# RAG Setup Guide

## 1. Install Dependencies

```bash
# From packages/backend directory
npm install
```

This will install the new `pdf-parse` dependency for PDF text extraction.

## 2. Setup Database (Supabase)

1. Open your Supabase project dashboard
2. Go to SQL Editor
3. Copy and paste the contents of `setup-database.sql`
4. Run the script

This will:
- ✅ Enable pgvector extension
- ✅ Create `document_chunks` table
- ✅ Create vector similarity search functions
- ✅ Set up RLS policies

## 3. Environment Variables

Make sure your `.env` file has:
```
OPENAI_API_KEY=sk-your-key-here
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

## 4. Test the System

1. Start the backend: `npm run dev`
2. Upload a document through the portal
3. Check the console for processing logs:
   ```
   📊 Extracting content... (10%)
   📄 PDF parsed: 5 pages (30%)
   📝 Created 12 chunks from content (70%)
   🔄 Generating embeddings 1-12/12... (85%)
   ✅ Successfully processed document
   ```

## Processing Flow

### Real Implementation:
- ✅ **PDF Extraction**: Uses pdf-parse library
- ✅ **Website Crawling**: Sitemap + smart discovery
- ✅ **Text Chunking**: Overlapping chunks algorithm
- ✅ **Embedding Generation**: OpenAI API calls
- ✅ **Progress Tracking**: Real database updates

### What Users See:
1. **10%**: "Extracting content..."
2. **15%**: "Downloading PDF..." / "Analyzing website..."
3. **30%**: "PDF parsed: X pages" / "Website crawled"
4. **50%**: "Breaking into chunks..."
5. **70%**: "Created X chunks"
6. **85%**: "Generating embeddings X/Y..."
7. **100%**: "Successfully processed and embedded"

## Troubleshooting

### PDF Issues:
- Large PDFs (>10MB) may timeout
- Scanned PDFs with no text will fail
- Password-protected PDFs not supported

### Website Issues:
- Some sites block scraping
- JavaScript-heavy sites only return static content
- Rate limiting may slow crawling

### Database Issues:
- Make sure pgvector extension is enabled
- Check SERVICE_ROLE_KEY permissions
- Verify table creation was successful