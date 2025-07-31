import OpenAI from 'openai';
import { v4 as uuidv4 } from 'uuid';
import { Message, ContentItem, ChatResponse } from '../types';

export class OpenAIService {
  private openai: OpenAI;
  
  constructor(apiKey: string) {
    this.openai = new OpenAI({
      apiKey: apiKey,
      dangerouslyAllowBrowser: true // Allow client-side usage
    });
  }

  async generateResponse(
    message: string,
    history: Message[],
    chatContext: string,
    chatContextContent: string,
    onError?: (error: string) => void
  ): Promise<ChatResponse> {
    try {
      // Format message history for OpenAI
      const messages = this.formatMessageHistory(history, chatContext, chatContextContent);
      
      // Add current user message
      messages.push({
        role: 'user',
        content: message
      });

      const response = await this.openai.chat.completions.create({
        model: 'gpt-4',
        messages,
        max_tokens: 500,
        temperature: chatContext === 'liveexam' ? 0.3 : 0.7,
        stream: false
      });

      const responseContent = response.choices[0]?.message?.content || 'I apologize, but I cannot provide a response at this time.';
      
      return {
        success: true,
        message: {
          id: this.generateMessageId(),
          type: 'assistant',
          content: [{
            type: 'text',
            content: responseContent
          }],
          isComplete: true,
          timestamp: Date.now(),
          chatContext,
          chatContextContent
        }
      };

    } catch (error) {
      console.error('Error generating response:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      if (onError) {
        onError(errorMessage);
      }
      
      return {
        success: false,
        error: `Failed to generate response: ${errorMessage}`
      };
    }
  }

  async processVoiceMessage(
    audioBlob: Blob,
    chatContext: string,
    chatContextContent: string,
    history: Message[],
    onError?: (error: string) => void
  ): Promise<ChatResponse> {
    try {
      // First, transcribe the audio using Whisper
      const transcriptionResponse = await this.openai.audio.transcriptions.create({
        file: new File([audioBlob], 'audio.webm', { type: 'audio/webm' }),
        model: 'whisper-1'
      });

      const transcription = transcriptionResponse.text;
      
      if (!transcription) {
        return {
          success: false,
          error: 'Voice transcription failed'
        };
      }

      // Generate response based on transcribed text
      return await this.generateResponse(
        transcription,
        history,
        chatContext,
        chatContextContent,
        onError
      );

    } catch (error) {
      console.error('Error processing voice message:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      if (onError) {
        onError(errorMessage);
      }
      
      return {
        success: false,
        error: 'Failed to process voice message'
      };
    }
  }

  private formatMessageHistory(history: Message[], chatContext: string, chatContextContent: string) {
    const systemPrompt = this.getSystemPrompt(chatContext, chatContextContent);
    
    const messages = [
      {
        role: 'system' as const,
        content: systemPrompt
      }
    ];

    // Add last 5 messages for context
    const recentHistory = history.slice(-5);
    
    for (const msg of recentHistory) {
      const role = msg.type === 'assistant' ? 'assistant' : 'user';
      const content = msg.content
        .filter(item => item.type === 'text')
        .map(item => item.content)
        .join(' ');
      
      if (content) {
        messages.push({
          role: role as 'user' | 'assistant',
          content: content
        });
      }
    }

    return messages;
  }

  private getSystemPrompt(chatContext: string, chatContextContent: string): string {
    const currentTime = new Date().toISOString();
    
    if (chatContext === 'liveexam' && chatContextContent) {
      try {
        const examData = JSON.parse(chatContextContent);
        return `You are an AI tutor helping with exam question.
        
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
- Current time: ${currentTime}

Remember: Your goal is to guide learning, not provide answers. Help them discover the solution through questions and hints.`;
      } catch (e) {
        // If JSON parsing fails, fall back to general exam context
        return `You are an AI tutor helping with exam questions. Guide the student's learning without giving direct answers. Current time: ${currentTime}.`;
      }
    }
    
    if (chatContext === 'support') {
      return `You are a helpful customer support assistant. Be friendly, professional, and helpful. Current time: ${currentTime}.`;
    }
    
    // Default general context
    return `You are a helpful AI assistant. Be friendly, informative, and helpful. Current time: ${currentTime}.`;
  }

  private generateMessageId(): string {
    return `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Utility method to check if API key is valid format
  static isValidApiKey(apiKey: string): boolean {
    return apiKey && apiKey.startsWith('sk-') && apiKey.length > 20;
  }
}