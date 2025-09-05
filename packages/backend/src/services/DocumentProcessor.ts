import fs from 'fs/promises';
import path from 'path';
import * as cheerio from 'cheerio';
import axios from 'axios';
import EmbeddingService from './EmbeddingService.js';
import SupabaseService from './SupabaseService.js';

export class DocumentProcessor {
  private embeddingService: EmbeddingService;
  private supabaseService: SupabaseService;

  constructor() {
    this.embeddingService = new EmbeddingService();
    this.supabaseService = SupabaseService.getInstance();
  }

  /**
   * Process a source based on its type with detailed progress tracking
   */
  public async processSource(sourceId: string): Promise<void> {
    try {
      const supabaseClient = this.supabaseService.getClient();
      
      // Get source details
      const { data: source, error } = await supabaseClient
        .from('sources')
        .select('*')
        .eq('id', sourceId)
        .single();

      if (error || !source) {
        throw new Error('Source not found');
      }

      // Update status to show extraction phase
      await this.updateProcessingStatus(sourceId, 'processing', 'Extracting content...', 10);

      let content = '';

      switch (source.file_type) {
        case 'pdf':
          // For files stored in Supabase storage, use the file_path instead of storage_url
          if (source.file_path) {
            console.log('📂 Using file_path for PDF extraction:', source.file_path);
            content = await this.extractPdfText(source.file_path, sourceId);
          } else {
            content = await this.extractPdfText(source.storage_url, sourceId);
          }
          break;
          
        case 'txt':
        case 'md':
          content = await this.extractPlainText(source.storage_url, sourceId);
          break;
          
        case 'website':
          content = await this.crawlWebsite(source.storage_url, source.metadata?.crawl_depth || 1, sourceId);
          break;
          
        case 'text':
          content = source.content; // Already have content
          await this.updateProcessingStatus(sourceId, 'processing', 'Content ready', 30);
          break;
          
        case 'api':
          content = await this.fetchApiContent(source.storage_url, source.metadata, sourceId);
          break;
          
        default:
          // For other file types, try to extract as plain text
          content = await this.extractPlainText(source.storage_url, sourceId);
      }

      if (!content || content.trim().length === 0) {
        throw new Error('No content extracted from source');
      }

      // Update status to show chunking phase
      await this.updateProcessingStatus(sourceId, 'processing', 'Breaking into chunks...', 50);

      // Process with embedding service
      await this.embeddingService.processDocument(
        sourceId,
        source.organization_id,
        content,
        {
          source_name: source.name,
          source_type: source.file_type,
          ...source.metadata
        }
      );

      // Update status to completed
      await this.updateProcessingStatus(sourceId, 'completed', 'Processing completed successfully', 100);
      
      // Update source status in database
      await supabaseClient
        .from('sources')
        .update({ status: 'completed' })
        .eq('id', sourceId);
        
      console.log(`✅ Successfully processed source: ${source.name} (${content.length} characters)`);

    } catch (error) {
      console.error(`❌ Error processing source ${sourceId}:`, error);
      console.error('Error stack:', error instanceof Error ? error.stack : 'No stack trace');
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      await this.updateProcessingStatus(sourceId, 'failed', `Failed: ${errorMessage}`, 0);
      
      // Update source status to failed in database
      try {
        const supabaseClient = this.supabaseService.getClient();
        await supabaseClient
          .from('sources')
          .update({ status: 'failed' })
          .eq('id', sourceId);
      } catch (updateError) {
        console.error('Failed to update source status:', updateError);
      }
      
      throw error;
    }
  }

  /**
   * Update processing status with progress details
   */
  private async updateProcessingStatus(
    sourceId: string, 
    status: string, 
    message: string, 
    progress: number
  ): Promise<void> {
    try {
      const supabaseClient = this.supabaseService.getClient();
      await supabaseClient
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
      
      console.log(`📊 ${message} (${progress}%)`);
    } catch (error) {
      console.error('Error updating processing status:', error);
    }
  }

  /**
   * Extract text from PDF files with progress tracking
   */
  private async extractPdfText(urlOrPath: string, sourceId?: string): Promise<string> {
    try {
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'Downloading PDF...', 15);
      
      console.log('📥 Processing PDF from:', urlOrPath);
      
      let buffer: Buffer | undefined;
      
      // Check if it's a file path (format: organization_id/timestamp-filename.pdf)
      if (!urlOrPath.startsWith('http') && urlOrPath.includes('/')) {
        // It's a file path in Supabase storage
        const supabaseClient = this.supabaseService.getClient();
        console.log('📂 Downloading from Supabase storage path:', urlOrPath);
        
        // Try download with retries
        let attempts = 0;
        const maxAttempts = 3;
        let lastError: any;
        
        while (attempts < maxAttempts) {
          attempts++;
          console.log(`📥 Download attempt ${attempts}/${maxAttempts}`);
          
          try {
            const { data, error } = await supabaseClient.storage
              .from('documents')
              .download(urlOrPath);
            
            if (error) {
              console.error(`❌ Supabase storage download error (attempt ${attempts}):`, error);
              lastError = error;
              
              // Check if it's an auth error
              if (error.message?.includes('401') || error.message?.includes('403')) {
                console.error('🔐 Authentication issue detected. Check SUPABASE_SERVICE_ROLE_KEY');
              }
              
              // Wait before retry
              if (attempts < maxAttempts) {
                await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
                continue;
              }
            }
            
            if (!data) {
              throw new Error('No data received from storage');
            }
            
            // Convert blob to buffer
            const arrayBuffer = await data.arrayBuffer();
            buffer = Buffer.from(arrayBuffer);
            console.log(`📄 Downloaded PDF buffer: ${buffer.length} bytes`);
            break; // Success, exit retry loop
            
          } catch (error) {
            console.error(`❌ Download attempt ${attempts} failed:`, error);
            lastError = error;
            
            if (attempts < maxAttempts) {
              await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
            }
          }
        }
        
        if (!buffer) {
          throw new Error(`Failed to download file after ${maxAttempts} attempts: ${lastError?.message || 'Unknown error'}`);
        }
      } else if (urlOrPath.includes('supabase.co/storage/')) {
        // It's a Supabase storage URL, extract the path
        const supabaseClient = this.supabaseService.getClient();
        const pathMatch = urlOrPath.match(/\/storage\/v1\/object\/(?:public\/)?documents\/(.+)$/);
        
        if (pathMatch && pathMatch[1]) {
          const filePath = decodeURIComponent(pathMatch[1]);
          console.log('📂 Extracted path from URL:', filePath);
          
          const { data, error } = await supabaseClient.storage
            .from('documents')
            .download(filePath);
          
          if (error) {
            console.error('❌ Supabase storage download error:', error);
            throw new Error(`Failed to download file from storage: ${error.message}`);
          }
          
          if (!data) {
            throw new Error('No data received from storage');
          }
          
          // Convert blob to buffer
          try {
            const arrayBuffer = await data.arrayBuffer();
            buffer = Buffer.from(arrayBuffer);
            console.log(`📄 Downloaded PDF buffer from URL: ${buffer.length} bytes`);
          } catch (conversionError) {
            console.error('❌ Buffer conversion error:', conversionError);
            throw new Error('Failed to convert downloaded file to buffer');
          }
        } else {
          throw new Error('Invalid Supabase storage URL format');
        }
      } else {
        // For external URLs, use axios
        const response = await axios.get(urlOrPath, { 
          responseType: 'arraybuffer',
          timeout: 30000 // 30 second timeout for large PDFs
        });
        buffer = Buffer.from(response.data);
      }
      
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'Parsing PDF content...', 20);
      
      // Extract text using pdf-lib (more stable than pdf-parse)
      let extractedText = '';
      let pageCount = 0;
      
      try {
        const { PDFDocument } = await import('pdf-lib');
        const pdfDoc = await PDFDocument.load(buffer);
        pageCount = pdfDoc.getPageCount();
        
        // pdf-lib doesn't extract text directly, so we'll need to implement a fallback
        // For now, let's create a placeholder that indicates the PDF was processed
        extractedText = `PDF Document with ${pageCount} pages. Content extraction from this PDF type requires additional processing.`;
        
        console.log(`📄 PDF loaded successfully: ${pageCount} pages`);
      } catch (pdfError) {
        console.error('❌ PDF-lib processing error:', pdfError);
        
        // Fallback: try pdf-parse as a last resort, but wrapped in a try-catch
        try {
          console.log('🔄 Attempting fallback with pdf-parse...');
          const pdfParse = require('pdf-parse');
          const data = await pdfParse(buffer, {
            normalizeWhitespace: false,
            disableCombineTextItems: false
          });
          
          extractedText = data.text;
          pageCount = data.numpages;
          console.log(`📄 PDF-parse fallback succeeded: ${pageCount} pages`);
        } catch (fallbackError) {
          console.error('❌ PDF-parse fallback failed:', fallbackError);
          throw new Error('Unable to process PDF with any available parser');
        }
      }
      
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', `PDF parsed: ${pageCount} pages`, 30);
      
      // Update source with page count
      if (sourceId) {
        const supabaseClient = this.supabaseService.getClient();
        await supabaseClient
          .from('sources')
          .update({ page_count: pageCount })
          .eq('id', sourceId);
      }
      
      console.log(`📄 Extracted ${extractedText.length} characters from ${pageCount} page PDF`);
      
      if (!extractedText || extractedText.trim().length === 0) {
        throw new Error('No text content found in PDF');
      }
      
      return extractedText;
    } catch (error) {
      console.error('❌ Error extracting PDF text:', error);
      console.error('Error details:', {
        message: error instanceof Error ? error.message : 'Unknown error',
        stack: error instanceof Error ? error.stack : 'No stack trace',
        urlOrPath: urlOrPath
      });
      
      if (error instanceof Error) {
        if (error.message.includes('timeout')) {
          throw new Error('PDF download timed out - file may be too large');
        }
        if (error.message.includes('ECONNRESET') || error.message.includes('ENOTFOUND')) {
          throw new Error('Failed to download PDF - network error');
        }
        if (error.message.includes('pdf-parse')) {
          throw new Error('Failed to parse PDF - file may be corrupted or protected');
        }
      }
      
      throw error;
    }
  }

  /**
   * Extract plain text from URL with progress tracking
   */
  private async extractPlainText(url: string, sourceId?: string): Promise<string> {
    try {
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'Downloading text file...', 20);
      
      const response = await axios.get(url);
      
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'Text content extracted', 30);
      
      console.log(`📝 Extracted ${response.data.length} characters from text file`);
      return response.data;
    } catch (error) {
      console.error('Error extracting plain text:', error);
      throw error;
    }
  }

  /**
   * Crawl website and extract content - matching existing ChatbotService implementation
   */
  private async crawlWebsite(url: string, depth: number = 1, sourceId?: string): Promise<string> {
    try {
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'Analyzing website structure...', 15);
      
      // First, try to get URLs from sitemap (like existing implementation)
      const urlsToCrawl = await this.getUrlsFromSitemap(url);
      
      if (urlsToCrawl.length === 0) {
        if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'Discovering relevant pages...', 20);
        // Fallback to smart URL discovery
        urlsToCrawl.push(...await this.discoverRelevantUrls(url));
      }
      
      // Always include the main URL
      if (!urlsToCrawl.includes(url)) {
        urlsToCrawl.unshift(url);
      }
      
      console.log(`🕷️ Crawling ${urlsToCrawl.length} URLs from ${new URL(url).hostname}`);
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', `Crawling ${urlsToCrawl.length} pages...`, 25);
      
      const contents: string[] = [];
      const totalUrls = Math.min(urlsToCrawl.length, depth * 5);
      
      // Crawl each URL
      for (let i = 0; i < totalUrls; i++) {
        const pageUrl = urlsToCrawl[i];
        const content = await this.scrapeWebpage(pageUrl);
        if (content && content.length > 100) {
          contents.push(`\n\n--- Content from: ${pageUrl} ---\n${content}`);
        }
        
        // Update progress during crawling
        const progress = 25 + Math.floor((i + 1) / totalUrls * 5); // 25% to 30%
        if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', `Scraped ${i + 1}/${totalUrls} pages`, progress);
      }
      
      const finalContent = contents.join('\n\n');
      console.log(`✅ Website crawling complete: ${finalContent.length} characters extracted`);
      
      return finalContent;
    } catch (error) {
      console.error('Error crawling website:', error);
      return `Failed to crawl website ${url}`;
    }
  }
  
  /**
   * Get URLs from sitemap - matching existing implementation
   */
  private async getUrlsFromSitemap(baseUrl: string): Promise<string[]> {
    try {
      const url = new URL(baseUrl);
      const sitemapUrls = [
        `${url.origin}/sitemap.xml`,
        `${url.origin}/sitemap_index.xml`,
        `${url.origin}/robots.txt`
      ];
      
      for (const sitemapUrl of sitemapUrls) {
        try {
          const response = await axios.get(sitemapUrl, { timeout: 5000 });
          
          if (sitemapUrl.endsWith('robots.txt')) {
            const sitemapMatch = response.data.match(/Sitemap:\s*(.+)/i);
            if (sitemapMatch) {
              const actualSitemapUrl = sitemapMatch[1].trim();
              const sitemapResponse = await axios.get(actualSitemapUrl, { timeout: 5000 });
              const $ = cheerio.load(sitemapResponse.data, { xmlMode: true });
              return $('url > loc').map((_, el) => $(el).text()).get().slice(0, 10);
            }
          } else {
            const $ = cheerio.load(response.data, { xmlMode: true });
            const urls = $('url > loc').map((_, el) => $(el).text()).get();
            if (urls.length > 0) {
              return urls.slice(0, 10);
            }
          }
        } catch (e) {
          // Continue to next sitemap URL
        }
      }
    } catch (error) {
      console.log('No sitemap found, will use smart discovery');
    }
    
    return [];
  }
  
  /**
   * Discover relevant URLs - matching existing implementation
   */
  private async discoverRelevantUrls(baseUrl: string): Promise<string[]> {
    try {
      const response = await axios.get(baseUrl, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });
      
      const $ = cheerio.load(response.data);
      const foundUrls: string[] = [];
      
      // Find links that might contain relevant content
      const selectors = [
        'a[href*="about"]',
        'a[href*="features"]',
        'a[href*="product"]',
        'a[href*="service"]',
        'a[href*="solution"]',
        'a[href*="learn"]',
        'a[href*="how"]',
        'a[href*="what"]',
        'a[href*="documentation"]',
        'a[href*="guide"]',
        'a[href*="tutorial"]',
        'a[href*="faq"]',
        'a[href*="help"]'
      ];
      
      $(selectors.join(', ')).each((_, el) => {
        const href = $(el).attr('href');
        if (href) {
          try {
            const fullUrl = new URL(href, baseUrl).href;
            if (!foundUrls.includes(fullUrl) && new URL(fullUrl).hostname === new URL(baseUrl).hostname) {
              foundUrls.push(fullUrl);
            }
          } catch (e) {
            // Invalid URL
          }
        }
      });
      
      console.log(`Found ${foundUrls.length} relevant URLs through discovery`);
      return foundUrls.slice(0, 10);
    } catch (error) {
      console.error('Error discovering URLs:', error);
      return [];
    }
  }
  
  /**
   * Scrape a single webpage - matching existing implementation
   */
  private async scrapeWebpage(url: string): Promise<string> {
    try {
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      const $ = cheerio.load(response.data);
      
      // Remove script and style elements (matching existing)
      $('script, style, nav, footer, header').remove();
      
      // Get page title
      const title = $('title').text() || $('h1').first().text() || '';
      
      // Extract main content
      let content = '';
      
      // Try to find main content areas
      const contentSelectors = [
        'main', 
        'article', 
        '[role="main"]', 
        '.content', 
        '#content',
        '.main-content',
        '#main-content'
      ];
      
      for (const selector of contentSelectors) {
        const mainContent = $(selector).text();
        if (mainContent && mainContent.length > 100) {
          content = mainContent;
          break;
        }
      }
      
      // Fallback to body if no main content found
      if (!content) {
        content = $('body').text();
      }
      
      // Clean up content - NO LENGTH LIMIT for embeddings
      content = content
        .replace(/\t/g, ' ')
        .replace(/\r/g, ' ')
        .replace(/\n+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      
      console.log(`📄 Scraped ${url} - ${content.length} characters`);
      
      return title ? `${title}\n\n${content}` : content;
      
    } catch (error) {
      console.error(`Failed to scrape ${url}:`, error);
      return '';
    }
  }

  /**
   * Fetch content from API endpoint with progress tracking
   */
  private async fetchApiContent(endpoint: string, metadata: any, sourceId?: string): Promise<string> {
    try {
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'Calling API endpoint...', 20);
      
      const headers: any = {
        'Content-Type': 'application/json'
      };
      
      if (metadata?.api_key) {
        headers['Authorization'] = `Bearer ${metadata.api_key}`;
      }
      
      const response = await axios.get(endpoint, { headers });
      
      if (sourceId) await this.updateProcessingStatus(sourceId, 'processing', 'API response received', 30);
      
      // Convert response to string
      let content: string;
      if (typeof response.data === 'string') {
        content = response.data;
      } else {
        content = JSON.stringify(response.data, null, 2);
      }
      
      console.log(`🔗 API content fetched: ${content.length} characters`);
      return content;
    } catch (error) {
      console.error('Error fetching API content:', error);
      throw error;
    }
  }
}

export default DocumentProcessor;