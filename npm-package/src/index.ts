// Main component export
export { default as AIChat } from './AIchat';
export { default } from './AIchat';

// Type exports
export type {
  AIChatProps,
  Message,
  ContentItem,
  VoiceData,
  AIProvider,
  ChatResponse
} from './types';

// Service exports
export { OpenAIService } from './services/OpenAIService';