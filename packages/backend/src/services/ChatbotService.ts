import OpenAI from 'openai/index.mjs';
// import { ContextService } from './ContextService.js';
import { VoiceService } from './VoiceService.js';
import { LocationService } from './LocationService.js';
import { MetricsService } from './MetricsService.js';
import * as cheerio from 'cheerio';
import axios from 'axios';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface SourceItem {
  type: 'pdf' | 'website' | 'document' | 'api' | 'database';
  content: string;
  metadata?: {
    title?: string;
    url?: string;
    filename?: string;
    page?: number;
    source?: string;
  };
}

export interface ChatbotResponse {
  success: boolean;
  message?: any;
  error?: string;
}

export class ChatbotService {
  private openai: OpenAI;
  // private contextService: ContextService;
  private voiceService: VoiceService;
  private locationService: LocationService;
  private metricsService: MetricsService;

  // Constants matching Python version
  private readonly COLORS = ["#FB68B7", "#D5FB68", "#6BFB68", "#6888FB", "#68FBD8", "#FBDB68", "#FB6868", "#B168FB"];
  // private readonly MAX_MESSAGE_LENGTH = 300;
  private readonly MAX_HISTORY_LENGTH = 5;

  constructor() {
    console.log('🔐 Checking OpenAI API Key...');
    console.log('Environment OPENAI_API_KEY exists:', !!process.env.OPENAI_API_KEY);
    console.log('API Key starts with sk-:', process.env.OPENAI_API_KEY?.startsWith('sk-'));
    console.log('API Key length:', process.env.OPENAI_API_KEY?.length);
    
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || ""
    });
    // this.contextService = new ContextService();
    this.voiceService = new VoiceService();
    this.locationService = new LocationService();
    this.metricsService = new MetricsService();
  }

  // Store previous context to detect changes
  private previousContext: { [key: string]: any } = {};

  async generateResponse(
    message: string,
    history: any[],
    chatContext: 'limited' | 'general' | 'liveexam',
    chatContextContent: string,
    ipAddress: string = 'null',
    sources?: SourceItem[],
    organizationId?: string,
    projectId?: string,
    noReply?: boolean
  ): Promise<ChatbotResponse> {
    const startTime = Date.now();
    
    console.log('🔍 [ChatbotService] generateResponse called with:', {
      message: message.substring(0, 100) + (message.length > 100 ? '...' : ''),
      chatContext,
      hasContextContent: !!chatContextContent,
      contextContentLength: chatContextContent?.length || 0,
      historyLength: history?.length || 0,
      noReply
    });
    
    try {
      // Get location data
      const locationData = await this.locationService.getLocationData(ipAddress);
      
      // Generate session key for context tracking
      const sessionKey = `${organizationId}_${projectId}_${ipAddress}`;
      
      // Handle special exam context analysis message
      if (message === '__ANALYZE_EXAM_CONTEXT__' && chatContext === 'liveexam' && chatContextContent) {
        console.log('🎯 [ChatbotService] Processing __ANALYZE_EXAM_CONTEXT__ message');
        try {
          // Use AI to intelligently analyze the context and generate appropriate greeting
          const contextAnalysisPrompt = `You are analyzing exam context data to generate a simple initial greeting.
          
Given this exam context JSON:
${chatContextContent}

Your task:
1. Find the question text from any field
2. Generate a very simple greeting that acknowledges the question 
3. Ask what they're thinking or what they know

RULES:
- Keep it extremely simple
- Don't analyze the subject or add context
- Just acknowledge the question and ask what they think
- One simple sentence

Examples:
- Question: "What is the capital of France?" → "I see you're working on this question. What's your thinking so far?"
- Question: "Calculate 2+2" → "I notice you have this calculation. What do you think the answer might be?"
- Question: "Explain photosynthesis" → "I see you need to explain this topic. What do you already know about it?"

Generate only the greeting text, nothing else.`;

          if (!this.openai) {
            // Fallback for demo mode
            return {
              success: true,
              message: {
                id: this._generateMessageId(),
                type: 'assistant',
                content: [{
                  type: 'text',
                  content: "I'm here to help guide you through this question. What's your initial understanding of what's being asked?"
                }],
                isComplete: true,
                timestamp: Date.now(),
                chatContext: 'liveexam',
                chatContextContent: chatContextContent
              }
            };
          }

          const greetingResponse = await this.openai.chat.completions.create({
            model: 'gpt-4',
            messages: [
              {
                role: 'system',
                content: contextAnalysisPrompt
              }
            ],
            max_tokens: 150,
            temperature: 0.7, // Higher temperature for more variety
            stream: false
          });

          const contextGreeting = greetingResponse.choices[0]?.message?.content || 
            "I see you're working on an exam question. Let me help guide your thinking - what's your initial understanding of what's being asked?";
          
          return {
            success: true,
            message: {
              id: this._generateMessageId(),
              type: 'assistant',
              content: [{
                type: 'text',
                content: contextGreeting
              }],
              isComplete: true,
              timestamp: Date.now(),
              chatContext: 'liveexam',
              chatContextContent: chatContextContent
            }
          };
        } catch (e) {
          // Fallback if AI analysis fails
          console.error('Failed to analyze exam context:', e);
          return {
            success: true,
            message: {
              id: this._generateMessageId(),
              type: 'assistant',
              content: [{
                type: 'text',
                content: "I'm here to help guide you through your exam question. What part would you like to explore first?"
              }],
              isComplete: true,
              timestamp: Date.now(),
              chatContext: 'liveexam',
              chatContextContent: chatContextContent
            }
          };
        }
      }

      // Remove this redundant check - context changes are only handled during initialization with noReply=true
      
      // Handle live exam context (uses only chatContextContent, no sources)
      if (chatContext === 'liveexam' && chatContextContent) {
        console.log('📚 [ChatbotService] Routing to live exam response generation');
        return await this._generateLiveExamResponse(message, history, chatContextContent, locationData);
      }
      
      console.log('🔄 [ChatbotService] Processing as regular response (not live exam)');
      console.log('🔄 [ChatbotService] Chat context:', chatContext);
      
      // Process and combine sources with chatContextContent
      const combinedContext = await this._combineContextSources(chatContext, chatContextContent, sources, message);
      
      // Regular response generation
      // const contexts = await this.contextService.getRelevantContexts(message);
      
      let responseContent: string;

      if (!this.openai) {
        // Demo mode - return a mock response
        responseContent = this._getDemoResponse(message, chatContext);
      } else {
        const messages: ChatMessage[] = [
          {
            role: 'system',
            content: this._buildSystemMessage(chatContext, combinedContext, locationData)
          },
          ...this._formatMessageHistory(history),
          {
            role: 'user',
            content: message
          }
        ];

        const response = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages,
          max_tokens: 500,
          temperature: 0.7,
          stream: false
        });

        responseContent = response.choices[0]?.message?.content || 'I apologize, but I cannot provide a response at this time.';
      }
      
      const endTime = Date.now();
      
      // Capture metrics
      try {
        await this.metricsService.captureMetrics(
          {
            message,
            chatContext,
            chatContextContent,
            sources,
            messageHistory: history,
            organizationId,
            projectId
          },
          {
            content: responseContent,
            model: 'gpt-4',
            usage: { completion_tokens: Math.ceil(responseContent.length / 4) }
          },
          {
            startTime,
            endTime
          }
        );
      } catch (metricsError) {
        console.warn('Failed to capture metrics:', metricsError);
      }
      
      // Log the combined context for debugging
      console.log('📝 Combined context length:', combinedContext.length);
      console.log('📝 Combined context preview:', combinedContext.substring(0, 200) + '...');
      
      return {
        success: true,
        message: {
          id: this._generateMessageId(),
          type: 'assistant',
          content: [{
            type: 'text',
            content: responseContent
          }],
          isComplete: true,
          timestamp: Date.now(),
          chatContext,
          chatContextContent,
          sources: sources || []
        }
      };

    } catch (error) {
      console.error('Error generating response:', error);
      console.error('Error details:', error instanceof Error ? error.message : String(error));
      return {
        success: false,
        error: `Failed to generate response: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  private async _generateLiveExamResponse(
    message: string,
    history: any[],
    examContext: string,
    locationData: any
  ): Promise<ChatbotResponse> {
    console.log('🎓 [_generateLiveExamResponse] Starting live exam response generation');
    console.log('🎓 [_generateLiveExamResponse] Message:', message.substring(0, 100) + (message.length > 100 ? '...' : ''));
    console.log('🎓 [_generateLiveExamResponse] Exam context length:', examContext?.length || 0);
    console.log('🎓 [_generateLiveExamResponse] History length:', history?.length || 0);
    
    try {
      // Parse exam context with better error handling
      let examData: any = {};
      try {
        examData = JSON.parse(examContext);
        console.log('🎓 [_generateLiveExamResponse] Parsed exam data:', {
          subject: examData.subject,
          examId: examData.examId,
          difficulty: examData.difficulty,
          hasQuestionText: !!examData.questionText
        });
      } catch (parseError) {
        console.warn('🚨 [_generateLiveExamResponse] Failed to parse exam context:', parseError);
        examData = { subject: 'unknown', examId: 'unknown' };
      }
      
      // Enhanced Socratic tutoring instructions
      const subject = examData.subject || 'the exam subject';
      const difficulty = examData.difficulty || 'standard';
      
      const baseInstructions = `You are a Socratic tutor. You MUST follow these rules STRICTLY.

🚨 ABSOLUTE RULES - NEVER BREAK THESE 🚨
1. NEVER GIVE DIRECT ANSWERS - NOT EVEN ONCE
2. NEVER STATE FACTS - NOT EVEN SIMPLE ONES
3. NEVER SAY "The answer is..." or "It is..." or similar
4. ONLY ASK GUIDING QUESTIONS
5. STAY ON TOPIC - Only discuss the original question
6. If unsure, ask questions instead of stating anything

FORBIDDEN RESPONSES - YOU MUST NEVER SAY:
❌ "The capital of France is Paris"
❌ "Paris is the capital"
❌ "London is actually the capital of UK"
❌ "Good guess, but [correct answer]"
❌ "Let me tell you about..."
❌ "What is the capital of India?" (changing topics)
❌ Any factual statements whatsoever
❌ Going off-topic to other countries/subjects

REQUIRED RESPONSE PATTERN:
✅ Always respond with questions like:
- "What do you think the answer might be?"
- "What comes to mind when you think about this?"
- "How would you approach this?"
- "What's your first instinct?"

STAY ON TOPIC RULES - STRICTLY ENFORCE:
- The ORIGINAL QUESTION from context is the ONLY topic allowed
- If the original question is about programming (spiral patterns, arrays, etc.) - ONLY discuss that specific programming problem
- If student asks unrelated questions (like "what is 2+2" when working on spiral patterns), IMMEDIATELY redirect
- NEVER answer off-topic questions, even simple ones
- ALWAYS redirect back to the original question

REDIRECT TEMPLATE FOR OFF-TOPIC:
Student: [Any off-topic question]
You: "I see you're asking about [topic], but let's continue with what we were just discussing. You mentioned [last relevant point from conversation]. [Continue with follow-up question based on their last relevant response]"

EXAMPLES:
Original Question: "Spiral pattern output in programming"
Previous discussion: Student was thinking about moving right, down, left, up
Student: "what is 2+2?"
You: "I see you're asking about basic math, but let's continue with the spiral pattern. You just mentioned moving right, down, left, and up - how would you determine when to change direction in your code?"

Original Question: "What is the capital of France?"
Previous discussion: Student guessed "London"
Student: "what is 2+2?"
You: "That's a different question. Let's continue with France - you guessed London earlier. What makes you think of London, and what do you know specifically about cities in France?"

CRITICAL REDIRECT RULES:
1. Always acknowledge the off-topic question briefly
2. Reference what they JUST discussed before going off-topic
3. Build your follow-up question on their last relevant response
4. Make the transition smooth and contextual

CRITICAL: 
- Track the original question from the exam context
- NEVER deviate from it unless explicitly completing that question first
- Every response must help solve the ORIGINAL question

CRITICAL: 
1. If you ever feel tempted to state a fact or give an answer, STOP and ask a question instead
2. Always keep questions focused on the original topic only

Your ONLY job is to ask questions that help them discover the answer to the ORIGINAL question.

EXAM CONTEXT:
Current Question: ${examData.questionText || examData.question || 'Please refer to the exam context'}
Question Type: ${examData.questionType || examData.type || 'standard'}

REMEMBER: Every response must relate to helping solve the above question ONLY.`;

      console.log('🤖 [_generateLiveExamResponse] System prompt preview:', baseInstructions.substring(0, 200) + '...');
      console.log('🤖 [_generateLiveExamResponse] Subject:', subject);
      console.log('🤖 [_generateLiveExamResponse] Difficulty:', difficulty);
      console.log('🤖 [_generateLiveExamResponse] FULL SYSTEM PROMPT:');
      console.log('=====================================');
      console.log(baseInstructions);
      console.log('=====================================');
      
      const messages: ChatMessage[] = [
        {
          role: 'system',
          content: baseInstructions
        },
        ...this._formatMessageHistory(history),
        {
          role: 'user',
          content: message
        }
      ];
      
      console.log('📝 [_generateLiveExamResponse] Total messages for OpenAI:', messages.length);
      console.log('📝 [_generateLiveExamResponse] User message:', message);

      let responseContent: string;

      if (!this.openai) {
        console.log('🔧 [_generateLiveExamResponse] Using demo mode (no OpenAI)');
        // Demo mode for live exam
        responseContent = this._getDemoResponse(message, 'liveexam');
      } else {
        console.log('🚀 [_generateLiveExamResponse] Calling OpenAI with settings:', {
          model: 'gpt-4',
          max_tokens: 200,
          temperature: 0.2,
          messageCount: messages.length
        });
        
        const response = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages,
          max_tokens: 100, // Much shorter responses to force conciseness
          temperature: 0.1, // Very low temperature for maximum rule adherence
          stream: false
        });

        responseContent = response.choices[0]?.message?.content || "I'm here to help guide your learning. What specific concept would you like me to explain?";
        
        console.log('✅ [_generateLiveExamResponse] OpenAI response received:', responseContent.substring(0, 100) + (responseContent.length > 100 ? '...' : ''));
        console.log('📊 [_generateLiveExamResponse] Response usage:', response.usage);
      }
      
      console.log('🎯 [_generateLiveExamResponse] Returning successful response');
      
      return {
        success: true,
        message: {
          id: this._generateMessageId(),
          type: 'assistant',
          content: [{
            type: 'text',
            content: responseContent
          }],
          isComplete: true,
          timestamp: Date.now(),
          chatContext: 'liveexam',
          chatContextContent: examContext
        }
      };

    } catch (error) {
      console.error('🚨 [_generateLiveExamResponse] Error generating live exam response:', error);
      console.error('🚨 [_generateLiveExamResponse] Error details:', error instanceof Error ? error.message : String(error));
      return {
        success: false,
        error: `Failed to generate exam response: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  async processVoiceMessage(
    audioBuffer: Buffer,
    chatContext: 'limited' | 'general' | 'liveexam',
    chatContextContent: string,
    history: any[],
    ipAddress: string = 'null',
    sources?: SourceItem[]
  ): Promise<ChatbotResponse> {
    try {
      // Process voice with Whisper API
      const voiceResult = await this.voiceService.processVoiceMessage(audioBuffer);
      
      if (!voiceResult.success || !voiceResult.transcription) {
        return {
          success: false,
          error: 'Voice transcription failed'
        };
      }

      // Generate response based on transcribed text
      return await this.generateResponse(
        voiceResult.transcription,
        history,
        chatContext,
        chatContextContent,
        ipAddress,
        sources
      );

    } catch (error) {
      console.error('Error processing voice message:', error);
      return {
        success: false,
        error: 'Failed to process voice message'
      };
    }
  }

  private _formatMessageHistory(history: any[]): ChatMessage[] {
    return history
      .slice(-this.MAX_HISTORY_LENGTH)
      .map(msg => ({
        role: (msg.type === 'assistant' ? 'assistant' : 'user') as 'system' | 'user' | 'assistant',
        content: Array.isArray(msg.content) 
          ? msg.content.map((item: any) => item.content).join(' ')
          : msg.content || ''
      }))
      .filter(msg => msg.content.length > 0);
  }

  private _generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  getRandomColor(): string {
    return this.COLORS[Math.floor(Math.random() * this.COLORS.length)];
  }

  async generateStreamingResponse(
    message: string,
    history: any[],
    chatContext: 'limited' | 'general' | 'liveexam',
    chatContextContent: string,
    ipAddress: string = 'null',
    onChunk?: (chunk: string, isComplete: boolean) => void,
    sources?: SourceItem[]
  ): Promise<ChatbotResponse> {
    try {
      // Get location data
      const locationData = await this.locationService.getLocationData(ipAddress);
      
      // Handle live exam context (uses only chatContextContent, no sources)
      if (chatContext === 'liveexam' && chatContextContent) {
        return await this._generateLiveExamResponse(message, history, chatContextContent, locationData);
      }
      
      // Process and combine sources with chatContextContent
      const combinedContext = await this._combineContextSources(chatContext, chatContextContent, sources, message);
      
      let responseContent: string = '';

      if (!this.openai) {
        // Demo mode - simulate streaming
        const demoResponse = this._getDemoResponse(message, chatContext);
        const words = demoResponse.split(' ');
        
        for (let i = 0; i < words.length; i++) {
          const chunk = words.slice(0, i + 1).join(' ');
          const isComplete = i === words.length - 1;
          
          if (onChunk) {
            await onChunk(chunk, isComplete);
          }
          
          // Simulate realistic typing delay (slower)
          await new Promise(resolve => setTimeout(resolve, 300));
        }
        
        responseContent = demoResponse;
      } else {
        const messages: ChatMessage[] = [
          {
            role: 'system',
            content: this._buildSystemMessage(chatContext, combinedContext, locationData)
          },
          ...this._formatMessageHistory(history),
          {
            role: 'user',
            content: message
          }
        ];

        // Use streaming with OpenAI
        const stream = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages,
          max_tokens: 500,
          temperature: 0.7,
          stream: true
        });

        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || '';
          if (content) {
            responseContent += content;
            
            if (onChunk) {
              const isComplete = chunk.choices[0]?.finish_reason !== null;
              await onChunk(responseContent, isComplete);
            }
          }
        }
      }
      
      return {
        success: true,
        message: {
          id: this._generateMessageId(),
          type: 'assistant',
          content: [{
            type: 'text',
            content: responseContent
          }],
          isComplete: true,
          timestamp: Date.now(),
          chatContext,
          chatContextContent,
          sources: sources || []
        }
      };

    } catch (error) {
      console.error('Error generating streaming response:', error);
      console.error('Error details:', error instanceof Error ? error.message : String(error));
      return {
        success: false,
        error: `Failed to generate response: ${error instanceof Error ? error.message : 'Unknown error'}`
      };
    }
  }

  private _getDemoResponse(message: string, chatContext: string): string {
    const messageLower = message.toLowerCase();
    
    if (chatContext === 'liveexam') {
      if (messageLower.includes('no') || messageLower.includes('nope')) {
        return "Alright, let me know if you need help later!";
      }
      return "I'm here to help guide your learning! Instead of giving you the direct answer, let me ask: what approach do you think might work for this problem? What concepts have you learned that might be relevant?";
    }
    
    // Demo responses for different types of messages
    if (messageLower.includes('hello') || messageLower.includes('hi')) {
      return "Hello! I'm your AI assistant running in demo mode. How can I help you today?";
    }
    
    if (messageLower.includes('code') || messageLower.includes('program')) {
      return "I'd be happy to help with coding! What programming language are you working with, and what specific challenge are you facing?";
    }
    
    if (messageLower.includes('design') || messageLower.includes('website')) {
      return "Great question about design! Here are some modern website design trends:\n\n1. Minimalist design with clean layouts\n2. Bold typography and vibrant colors\n3. Interactive elements and micro-animations\n4. Mobile-first responsive design\n\nWhat type of website are you designing?";
    }
    
    return `Thanks for your message: "${message}". I'm currently running in demo mode without OpenAI API. To get full AI responses, please add your OpenAI API key to the .env file.`;
  }

  private async _findRelevantPages(baseUrl: string, keywords: string[] = []): Promise<string[]> {
    try {
      console.log('🔍 Finding relevant pages for:', keywords);
      
      // First, scrape the homepage to find relevant links
      const response = await axios.get(baseUrl, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });
      
      const $ = cheerio.load(response.data);
      const foundUrls: string[] = [baseUrl];
      
      // Find links that might contain relevant content
      $('a[href]').each((_, element) => {
        const href = $(element).attr('href');
        const linkText = $(element).text().toLowerCase();
        
        if (!href) return;
        
        // Convert relative URLs to absolute
        let fullUrl = href;
        if (href.startsWith('/')) {
          fullUrl = baseUrl.replace(/\/$/, '') + href;
        } else if (!href.startsWith('http')) {
          return; // Skip invalid URLs
        }
        
        // Check if link is relevant based on keywords or common patterns
        const isRelevant = keywords.length === 0 || 
          keywords.some(keyword => 
            linkText.includes(keyword.toLowerCase()) ||
            href.toLowerCase().includes(keyword.toLowerCase())
          ) ||
          // Common product/feature page patterns
          /\/(products?|features?|solutions?|services?)/.test(href.toLowerCase()) ||
          linkText.includes('learn more') ||
          linkText.includes('read more') ||
          linkText.includes('view details');
        
        if (isRelevant && !foundUrls.includes(fullUrl) && foundUrls.length < 8) {
          console.log(`📄 Found relevant page: ${fullUrl} (link text: "${linkText}")`);
          foundUrls.push(fullUrl);
        }
      });
      
      // Fallback to sitemap if no relevant pages found
      if (foundUrls.length === 1) {
        return await this._getSitemapUrls(baseUrl);
      }
      
      return foundUrls;
    } catch (error) {
      console.warn('Failed to find relevant pages, falling back to sitemap:', error);
      return await this._getSitemapUrls(baseUrl);
    }
  }

  private async _getSitemapUrls(baseUrl: string): Promise<string[]> {
    try {
      const sitemapUrls = [
        `${baseUrl}/sitemap.xml`,
        `${baseUrl}/sitemap_index.xml`,
        `${baseUrl}/robots.txt`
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
              return $('url > loc').map((_, el) => $(el).text()).get().slice(0, 10); // Limit to 10 pages
            }
          } else {
            const $ = cheerio.load(response.data, { xmlMode: true });
            const urls = $('url > loc').map((_, el) => $(el).text()).get();
            if (urls.length > 0) {
              return urls.slice(0, 10); // Limit to 10 pages
            }
          }
        } catch (e) {
          continue; // Try next sitemap URL
        }
      }
      
      return [baseUrl]; // Fallback to just the base URL
    } catch (error) {
      console.warn('Failed to fetch sitemap, using base URL only:', error);
      return [baseUrl];
    }
  }

  private async _scrapeMultiplePages(baseUrl: string, query?: string): Promise<string> {
    try {
      console.log('🌐 Getting relevant pages for:', baseUrl);
      
      // Extract keywords from user query to find relevant pages
      const keywords = query ? 
        query.toLowerCase().match(/\b\w+\b/g)?.filter(word => 
          word.length > 3 && !['what', 'tell', 'about', 'more', 'information'].includes(word)
        ) || [] : [];
      
      const urls = await this._findRelevantPages(baseUrl, keywords);
      console.log('📄 Found pages to scrape:', urls.length);
      
      const scrapePromises = urls.map(async (url, index) => {
        if (index >= 3) return null; // Limit to first 3 pages for token limits
        
        try {
          const content = await this._scrapeWebsite(url);
          return `\n--- Page: ${url} ---\n${content}`;
        } catch (error) {
          console.warn(`Failed to scrape ${url}:`, error);
          return null;
        }
      });
      
      const results = await Promise.all(scrapePromises);
      const validResults = results.filter(result => result !== null);
      const combinedContent = validResults.join('\n\n');
      
      // Final token limit check - roughly 4 chars per token
      if (combinedContent.length > 12000) {
        return combinedContent.substring(0, 12000) + '\n\n... [Content truncated to fit token limits]';
      }
      
      return combinedContent;
    } catch (error) {
      console.error('Failed to scrape multiple pages:', error);
      return await this._scrapeWebsite(baseUrl); // Fallback to single page
    }
  }

  private async _scrapeWebsite(url: string): Promise<string> {
    try {
      console.log('🌐 Scraping website:', url);
      
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      const $ = cheerio.load(response.data);
      
      // Remove script and style elements
      $('script, style, nav, footer, header').remove();
      
      // Extract main content
      let content = '';
      
      // Try common content selectors
      const contentSelectors = [
        'main', 
        '[role="main"]', 
        '.content', 
        '.main-content', 
        'article', 
        '.post-content',
        '.entry-content',
        '.page-content'
      ];
      
      for (const selector of contentSelectors) {
        const element = $(selector);
        if (element.length > 0 && element.text().trim().length > 100) {
          content = element.text().trim();
          break;
        }
      }
      
      // Fallback to body if no main content found
      if (!content) {
        content = $('body').text().trim();
      }
      
      // Clean up the text and convert to better markdown format
      content = content
        .replace(/\s+/g, ' ') // Multiple spaces to single space
        .replace(/\s*•\s*/g, '\n\n• **') // Convert bullet points to markdown bold
        .replace(/:\s*([A-Z])/g, '**: $1') // Close bold after colons
        .replace(/\s*\n\s*/g, '\n') // Clean up line breaks
        .replace(/\n{3,}/g, '\n\n') // Max 2 consecutive line breaks
        .replace(/(For [^:]+):/g, '\n\n**$1:**') // Make section headers bold
        .replace(/([^:]+):\s*([A-Z][^•\n]*)/g, '• **$1**: $2') // Convert features to bullet format
        .trim();
      
      // Limit content length (to avoid token limits)
      if (content.length > 3000) {
        content = content.substring(0, 3000) + '...';
      }
      
      console.log('✅ Successfully scraped website, content length:', content.length);
      return content;
      
    } catch (error) {
      console.error('❌ Failed to scrape website:', url, error);
      return `Failed to fetch content from ${url}. Error: ${error instanceof Error ? error.message : 'Unknown error'}`;
    }
  }

  private async _combineContextSources(
    chatContext: 'limited' | 'general' | 'liveexam',
    chatContextContent: string,
    sources?: SourceItem[],
    userMessage?: string
  ): Promise<string> {
    const contextParts: string[] = [];
    
    // Always include chatContextContent if provided
    if (chatContextContent && chatContextContent.trim()) {
      contextParts.push(`Context Information:\n${chatContextContent}`);
    }
    
    // Add sources only for limited and general modes (not liveexam)
    if (sources && sources.length > 0 && chatContext !== 'liveexam') {
      const sourcePromises = sources.map(async (source, index) => {
        let sourceText = `Source ${index + 1} (${source.type}):`;
        if (source.metadata?.title) sourceText += ` ${source.metadata.title}`;
        if (source.metadata?.url) sourceText += ` (${source.metadata.url})`;
        if (source.metadata?.filename) sourceText += ` [${source.metadata.filename}]`;
        
        let content = source.content;
        
        // If it's a website source with URL but no content, scrape it
        if (source.type === 'website' && source.metadata?.url && (!content || content.trim().length < 50)) {
          console.log('🌐 Website source needs scraping:', source.metadata.url);
          
          // Check if user wants multi-page scraping (indicated by domain-only URL)
          const url = source.metadata.url;
          const isRootDomain = url.match(/^https?:\/\/[^\/]+\/?$/);
          
          if (isRootDomain) {
            console.log('🔄 Multi-page scraping for domain:', url);
            // Pass the current message to help find relevant pages
            content = await this._scrapeMultiplePages(url, userMessage);
          } else {
            console.log('📄 Single page scraping for:', url);
            content = await this._scrapeWebsite(url);
          }
        }
        
        sourceText += `\n${content}`;
        return sourceText;
      });
      
      const sourceContent = (await Promise.all(sourcePromises)).join('\n\n');
      contextParts.push(`Additional Sources:\n${sourceContent}`);
    }
    
    return contextParts.join('\n\n---\n\n');
  }

  private _buildSystemMessage(
    chatContext: 'limited' | 'general' | 'liveexam',
    combinedContext: string,
    locationData: any
  ): string {
    const baseInfo = `Current time: ${new Date().toISOString()}. User location: ${locationData.city}, ${locationData.country}.`;
    
    if (chatContext === 'limited') {
      return `You are a helpful AI assistant with access to specific context information. ${baseInfo}

CRITICAL INSTRUCTIONS FOR LIMITED MODE:
- You can ONLY use information from the provided context sources
- DO NOT use your general knowledge or training data
- If a question cannot be answered using the provided context, respond with: "I don't have that information in my available sources. Please ask about topics related to the provided context."
- DO NOT mention source details, URLs, or filenames in your response
- DO NOT say "Source 1", "Source 2", etc. Just provide the information naturally

FORMATTING REQUIREMENTS:
- Use **bold** for important terms and emphasis
- Use bullet points (•) for lists
- Use SINGLE line breaks between paragraphs (not multiple)
- Keep formatting simple and clean
- Avoid excessive spacing

${combinedContext ? `\n---\nProvided Context:\n${combinedContext}\n---\n` : ''}`;
    } else if (chatContext === 'general') {
      return `You are a helpful AI assistant with access to both general knowledge and specific context information. ${baseInfo}

You can use your general knowledge along with any provided context information to give comprehensive and helpful answers.

FORMATTING REQUIREMENTS:
- ALWAYS use Markdown formatting in your responses
- Use **bold** for key concepts and important information
- Use *italics* for examples or additional context
- Use bullet points (•) or numbered lists for structured information
- Use \`code blocks\` for code, commands, or technical syntax
- Use > blockquotes for tips, warnings, or important notes
- Use ### headers for section organization in longer responses
- Use tables when comparing multiple items
- Add line breaks for better visual separation

${combinedContext ? `\n---\nAdditional Context:\n${combinedContext}\n---\n` : ''}`;
    }
    
    // Default fallback
    return `You are a helpful AI assistant. ${baseInfo}

FORMATTING REQUIREMENTS:
- ALWAYS use Markdown formatting in your responses
- Use **bold** for emphasis
- Use *italics* for secondary information
- Use bullet points or numbered lists for multiple items
- Use \`code blocks\` for technical content
- Use > blockquotes for important notes
- Add line breaks for readability`;
  }

  private async _checkContextChanges(
    sessionKey: string,
    chatContext: 'limited' | 'general' | 'liveexam',
    chatContextContent: string,
    message: string,
    history: any[],
    noReply?: boolean
  ): Promise<ChatbotResponse | null> {
    try {
      // Only process context changes for live exam mode with noReply=true
      if (chatContext !== 'liveexam' || !chatContextContent || !noReply) {
        return null;
      }

      // If conversation already started (more than 1 message), don't send initial messages
      if (history && history.length > 1) {
        console.log('Conversation already started, skipping context message');
        return null;
      }

      // Parse current context
      let currentContext: any = {};
      try {
        currentContext = JSON.parse(chatContextContent);
      } catch (e) {
        console.warn('Failed to parse chat context content:', e);
        return null;
      }

      // Get previous context for this session
      const prevContext = this.previousContext[sessionKey];

      // Check if context content changed
      const isContextChange = this._isSignificantContextChange(prevContext, currentContext);

      if (isContextChange) {
        // Store new context
        this.previousContext[sessionKey] = { ...currentContext, timestamp: Date.now() };

        // Generate contextual greeting message for the new question
        const contextualGreeting = this._generateContextualGreeting(currentContext, prevContext);
        
        if (contextualGreeting) {
          return {
            success: true,
            message: {
              id: this._generateMessageId(),
              type: 'assistant',
              content: [{
                type: 'text',
                content: contextualGreeting
              }],
              isComplete: true,
              timestamp: Date.now(),
              chatContext: 'liveexam',
              chatContextContent: chatContextContent
            }
          };
        }
      }

      return null;
    } catch (error) {
      console.error('Error checking context changes:', error);
      return null;
    }
  }

  private _isSignificantContextChange(prevContext: any, currentContext: any): boolean {
    if (!prevContext) {
      // First time - always significant
      return true;
    }

    // Check for question number change
    if (prevContext.questionNumber !== currentContext.questionNumber && currentContext.questionNumber) {
      return true;
    }

    // Check for question ID change
    if (prevContext.questionId !== currentContext.questionId && currentContext.questionId) {
      return true;
    }

    // Check for exam ID change (different exam)
    if (prevContext.examId !== currentContext.examId && currentContext.examId) {
      return true;
    }

    // Check for subject change
    if (prevContext.subject !== currentContext.subject && currentContext.subject) {
      return true;
    }

    // REMOVED: Time-based triggers - only content changes matter

    return false;
  }

  private _generateContextualGreeting(currentContext: any, prevContext: any): string {
    const messages = [];

    // Question-specific greetings
    if (currentContext.questionNumber) {
      if (!prevContext || prevContext.questionNumber !== currentContext.questionNumber) {
        messages.push(`I notice you're working on **Question ${currentContext.questionNumber}**`);
        
        if (currentContext.questionType) {
          messages.push(`This appears to be a **${currentContext.questionType}** question`);
        }
        
        if (currentContext.difficulty) {
          messages.push(`The difficulty level is **${currentContext.difficulty}**`);
        }
      }
    }

    // Subject-specific context
    if (currentContext.subject && (!prevContext || prevContext.subject !== currentContext.subject)) {
      messages.push(`We're working in **${currentContext.subject}**`);
    }

    // Exam context
    if (currentContext.examTitle && (!prevContext || prevContext.examTitle !== currentContext.examTitle)) {
      messages.push(`This is part of the **${currentContext.examTitle}**`);
    }

    // Time awareness
    if (currentContext.timeRemaining && currentContext.timeRemaining < 600) { // Less than 10 minutes
      const minutes = Math.floor(currentContext.timeRemaining / 60);
      messages.push(`⏰ You have **${minutes} minutes** remaining`);
    }

    // Build the complete message
    if (messages.length === 0) {
      return '';
    }

    let greeting = messages.join('. ') + '.';
    
    // Add helpful guidance
    greeting += '\n\n';
    greeting += "I'm here to guide your learning process. ";
    greeting += "Instead of giving direct answers, I'll help you **think through the problem step by step**.";
    
    if (currentContext.questionText) {
      greeting += '\n\n';
      greeting += "What's your **initial approach** to this problem? What **concepts** do you think might be relevant?";
    } else {
      greeting += '\n\n';
      greeting += "Feel free to **share your question** or ask for hints about the **approach** you should take.";
    }

    return greeting;
  }

}