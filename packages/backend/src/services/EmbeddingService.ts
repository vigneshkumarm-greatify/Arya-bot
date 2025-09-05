import OpenAI from 'openai';
import SupabaseService from './SupabaseService.js';

interface TextChunk {
  content: string;
  metadata: Record<string, any>;
}

export class EmbeddingService {
  private openai: OpenAI;
  private supabaseService: SupabaseService;
  private chunkSize: number = 1000; // characters
  private chunkOverlap: number = 200; // overlap between chunks

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });
    this.supabaseService = SupabaseService.getInstance();
  }

  /**
   * Split text into overlapping chunks
   */
  public splitTextIntoChunks(text: string, metadata: Record<string, any> = {}): TextChunk[] {
    const chunks: TextChunk[] = [];
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    
    let currentChunk = '';
    let currentIndex = 0;

    for (const sentence of sentences) {
      if (currentChunk.length + sentence.length > this.chunkSize && currentChunk.length > 0) {
        // Save current chunk
        chunks.push({
          content: currentChunk.trim(),
          metadata: { ...metadata, chunk_index: currentIndex }
        });
        
        // Start new chunk with overlap
        const words = currentChunk.split(' ');
        const overlapWords = words.slice(-Math.floor(words.length * 0.2)); // 20% overlap
        currentChunk = overlapWords.join(' ') + ' ' + sentence;
        currentIndex++;
      } else {
        currentChunk += ' ' + sentence;
      }
    }

    // Don't forget the last chunk
    if (currentChunk.trim().length > 0) {
      chunks.push({
        content: currentChunk.trim(),
        metadata: { ...metadata, chunk_index: currentIndex }
      });
    }

    return chunks;
  }

  /**
   * Generate embeddings for text chunks
   */
  public async generateEmbeddings(texts: string[]): Promise<number[][]> {
    try {
      const response = await this.openai.embeddings.create({
        model: "text-embedding-ada-002",
        input: texts,
      });

      return response.data.map(item => item.embedding);
    } catch (error) {
      console.error('Error generating embeddings:', error);
      throw new Error('Failed to generate embeddings');
    }
  }

  /**
   * Process and store document chunks with embeddings
   */
  public async processDocument(
    sourceId: string, 
    organizationId: string, 
    content: string,
    metadata: Record<string, any> = {}
  ): Promise<void> {
    const supabase = this.supabaseService.getClient();
    
    try {
      // Update status for chunking
      await this.updateProcessingStatus(sourceId, 'processing', 'Creating text chunks...', 60);
      
      // Split into chunks
      const chunks = this.splitTextIntoChunks(content, metadata);
      
      if (chunks.length === 0) {
        throw new Error('No content to process');
      }

      console.log(`📝 Created ${chunks.length} chunks from content`);
      await this.updateProcessingStatus(sourceId, 'processing', `Created ${chunks.length} chunks`, 70);

      // Generate embeddings in batches (OpenAI has a limit)
      const batchSize = 20;
      let processedChunks = 0;
      
      for (let i = 0; i < chunks.length; i += batchSize) {
        const batch = chunks.slice(i, i + batchSize);
        const texts = batch.map(chunk => chunk.content);
        
        // Update status for embedding generation
        const progress = 70 + Math.floor((processedChunks / chunks.length) * 20); // 70% to 90%
        await this.updateProcessingStatus(
          sourceId, 
          'processing', 
          `Generating embeddings ${processedChunks + 1}-${Math.min(processedChunks + batchSize, chunks.length)}/${chunks.length}...`, 
          progress
        );
        
        const embeddings = await this.generateEmbeddings(texts);

        // Prepare data for insertion
        const records = batch.map((chunk, index) => ({
          source_id: sourceId,
          organization_id: organizationId,
          chunk_index: chunk.metadata.chunk_index,
          content: chunk.content,
          embedding: `[${embeddings[index].join(',')}]`, // Format for pgvector
          metadata: chunk.metadata
        }));

        // Insert into database
        const { error } = await supabase
          .from('document_chunks')
          .insert(records);

        if (error) {
          console.error('Error storing chunks:', error);
          throw error;
        }
        
        processedChunks += batch.length;
      }

      // Update status for completion
      await this.updateProcessingStatus(sourceId, 'processing', 'Finalizing...', 95);

      // Update source status to completed
      await supabase
        .from('sources')
        .update({ 
          status: 'completed',
          metadata: {
            ...metadata,
            processing_message: 'Successfully processed and embedded',
            progress: 100,
            chunks_created: chunks.length,
            completed_at: new Date().toISOString()
          }
        })
        .eq('id', sourceId);

      console.log(`✅ Successfully processed document: ${chunks.length} chunks, ${content.length} characters`);

    } catch (error) {
      console.error('Error processing document:', error);
      
      // Update source status to failed
      await supabase
        .from('sources')
        .update({ 
          status: 'failed',
          metadata: {
            ...metadata,
            processing_message: `Failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
            progress: 0,
            failed_at: new Date().toISOString()
          }
        })
        .eq('id', sourceId);
      
      throw error;
    }
  }

  /**
   * Update processing status
   */
  private async updateProcessingStatus(
    sourceId: string, 
    status: string, 
    message: string, 
    progress: number
  ): Promise<void> {
    try {
      const supabase = this.supabaseService.getClient();
      await supabase
        .from('sources')
        .update({ 
          status,
          metadata: { 
            processing_message: message,
            progress: progress,
            last_updated: new Date().toISOString()
          }
        })
        .eq('id', sourceId);
      
      console.log(`🔄 ${message} (${progress}%)`);
    } catch (error) {
      console.error('Error updating processing status:', error);
    }
  }

  /**
   * Search for similar content using vector similarity
   */
  public async searchSimilar(
    query: string, 
    organizationId: string, 
    limit: number = 5
  ): Promise<any[]> {
    try {
      // Generate embedding for query
      const [queryEmbedding] = await this.generateEmbeddings([query]);
      
      const supabase = this.supabaseService.getClient();
      
      // Perform similarity search using pgvector
      console.log('🔍 Calling search_similar_chunks with:', { 
        organizationId, 
        limit, 
        embeddingLength: queryEmbedding.length 
      });
      
      // First check if the function exists
      const { data, error } = await supabase.rpc('search_similar_chunks', {
        query_embedding: queryEmbedding,
        organization_id: organizationId,
        match_count: limit
      });

      if (error) {
        console.error('❌ Error searching similar chunks:', error);
        console.error('Error code:', error.code);
        console.error('Error details:', JSON.stringify(error, null, 2));
        
        // Check if it's a function not found error
        if (error.code === '42883' || error.message?.includes('function') || error.message?.includes('does not exist')) {
          throw new Error(`Database function 'search_similar_chunks' does not exist. Please run the SQL setup from similarity_search_function.sql`);
        }
        
        throw new Error(`Database search failed: ${error.message || JSON.stringify(error)}`);
      }

      return data || [];
    } catch (error) {
      console.error('Error in similarity search:', error);
      
      // If the function doesn't exist, try a simpler approach
      if (error instanceof Error && error.message.includes('does not exist')) {
        console.log('🔄 Falling back to manual similarity search...');
        return await this.fallbackSimilaritySearch(query, organizationId, limit);
      }
      
      throw error;
    }
  }

  /**
   * Fallback similarity search when database function doesn't exist
   */
  private async fallbackSimilaritySearch(
    query: string,
    organizationId: string,
    limit: number
  ): Promise<any[]> {
    try {
      // Generate embedding for query
      const [queryEmbedding] = await this.generateEmbeddings([query]);
      const supabase = this.supabaseService.getClient();
      
      // Get all chunks with embeddings
      const { data: chunks, error } = await supabase
        .from('document_chunks')
        .select(`
          id,
          content,
          embedding,
          metadata,
          sources!inner(name, file_type)
        `)
        .eq('organization_id', organizationId)
        .not('embedding', 'is', null);

      if (error) throw error;

      // Calculate similarity manually
      const results = chunks?.map(chunk => {
        if (!chunk.embedding) return null;
        
        try {
          const chunkEmbedding = JSON.parse(chunk.embedding);
          // Calculate cosine similarity
          const similarity = this.calculateCosineSimilarity(queryEmbedding, chunkEmbedding);
          
          return {
            id: chunk.id,
            content: chunk.content,
            similarity,
            metadata: chunk.metadata,
            source_name: (chunk.sources as any)?.name,
            source_type: (chunk.sources as any)?.file_type
          };
        } catch (parseError) {
          console.error('Error parsing embedding for chunk:', chunk.id);
          return null;
        }
      }).filter(Boolean) || [];

      // Sort by similarity and return top results
      results.sort((a, b) => (b?.similarity || 0) - (a?.similarity || 0));
      return results.slice(0, limit);
      
    } catch (error) {
      console.error('Fallback similarity search failed:', error);
      throw error;
    }
  }

  /**
   * Calculate cosine similarity between two vectors
   */
  private calculateCosineSimilarity(vecA: number[], vecB: number[]): number {
    if (vecA.length !== vecB.length) return 0;
    
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
      normA += vecA[i] * vecA[i];
      normB += vecB[i] * vecB[i];
    }
    
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
  }
}

export default EmbeddingService;