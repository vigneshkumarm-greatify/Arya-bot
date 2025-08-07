import OpenAI from 'openai/index.mjs';
// import { ContextService } from './ContextService.js';
import { VoiceService } from './VoiceService.js';
import { LocationService } from './LocationService.js';
import { MetricsService } from './MetricsService.js';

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

  async generateResponse(
    message: string,
    history: any[],
    chatContext: 'limited' | 'general' | 'liveexam',
    chatContextContent: string,
    ipAddress: string = 'null',
    sources?: SourceItem[],
    organizationId?: string,
    projectId?: string
  ): Promise<ChatbotResponse> {
    const startTime = Date.now();
    
    try {
      // Get location data
      const locationData = await this.locationService.getLocationData(ipAddress);
      
      // Handle live exam context (uses only chatContextContent, no sources)
      if (chatContext === 'liveexam' && chatContextContent) {
        return await this._generateLiveExamResponse(message, history, chatContextContent, locationData);
      }
      
      // Process and combine sources with chatContextContent
      const combinedContext = this._combineContextSources(chatContext, chatContextContent, sources);
      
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
    try {
      // Parse exam context
      const examData = JSON.parse(examContext);
      
      // Base instructions exactly from Python version
      const baseInstructions = `You are an AI tutor helping with exam question.
      
FIRST PRIORITY - ANALYZE USER INTENT:
Before responding, analyze if the user is declining help or saying no to assistance.
Look for patterns like "no", "nope", "noo", "no thanks", "i'm good", "don't need help", etc.
If they're declining help, respond gracefully: "Alright, let me know if you need help later!"

CRITICAL EXAM RULES (if user wants help):
1. NEVER give direct answers to the exam question
2. NEVER provide complete explanations that could be copied
3. DO provide conceptual guidance and partial explanations
4. DO use a mix of questions and guidance
5. DO help students understand the approach, not the answer

RESPONSE STYLE:
- Use encouraging, supportive tone
- Ask guiding questions to help them think
- Provide hints about the approach or methodology
- Reference relevant concepts without solving directly
- Keep responses concise and focused

CONTEXT INFORMATION:
- Exam ID: ${examData.examId || 'unknown'}
- Subject: ${examData.subject || 'unknown'}
- Time remaining: ${examData.timeRemaining || 'unknown'} seconds
- Location: ${locationData.city}, ${locationData.country}

Remember: Your goal is to guide learning, not provide answers. Help them discover the solution through questions and hints.`;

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

      let responseContent: string;

      if (!this.openai) {
        // Demo mode for live exam
        responseContent = this._getDemoResponse(message, 'liveexam');
      } else {
        const response = await this.openai.chat.completions.create({
          model: 'gpt-4',
          messages,
          max_tokens: 300,
          temperature: 0.3, // Lower temperature for more consistent exam guidance
          stream: false
        });

        responseContent = response.choices[0]?.message?.content || "I'm here to help guide your learning. What specific concept would you like me to explain?";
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
          chatContext: 'liveexam',
          chatContextContent: examContext
        }
      };

    } catch (error) {
      console.error('Error generating live exam response:', error);
      console.error('Error details:', error instanceof Error ? error.message : String(error));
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
      const combinedContext = this._combineContextSources(chatContext, chatContextContent, sources);
      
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

  private _combineContextSources(
    chatContext: 'limited' | 'general' | 'liveexam',
    chatContextContent: string,
    sources?: SourceItem[]
  ): string {
    const contextParts: string[] = [];
    
    // Always include chatContextContent if provided
    if (chatContextContent && chatContextContent.trim()) {
      contextParts.push(`Context Information:\n${chatContextContent}`);
    }
    
    // Add sources only for limited and general modes (not liveexam)
    if (sources && sources.length > 0 && chatContext !== 'liveexam') {
      const sourceContent = sources.map((source, index) => {
        let sourceText = `Source ${index + 1} (${source.type}):`;
        if (source.metadata?.title) sourceText += ` ${source.metadata.title}`;
        if (source.metadata?.url) sourceText += ` (${source.metadata.url})`;
        if (source.metadata?.filename) sourceText += ` [${source.metadata.filename}]`;
        sourceText += `\n${source.content}`;
        return sourceText;
      }).join('\n\n');
      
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
- Always cite which source you're using when answering

${combinedContext ? `\n---\nProvided Context:\n${combinedContext}\n---\n` : ''}`;
    } else if (chatContext === 'general') {
      return `You are a helpful AI assistant with access to both general knowledge and specific context information. ${baseInfo}

You can use your general knowledge along with any provided context information to give comprehensive and helpful answers.

${combinedContext ? `\n---\nAdditional Context:\n${combinedContext}\n---\n` : ''}`;
    }
    
    // Default fallback
    return `You are a helpful AI assistant. ${baseInfo}`;
  }
}