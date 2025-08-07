// Core Types
export interface Message {
  id: string;
  type: MessageType;
  content: string;
  timestamp: Date;
  role: 'user' | 'assistant' | 'system';
  context?: ChatContext;
  metadata?: MessageMetadata;
  voiceData?: VoiceData;
  attachments?: Attachment[];
  isComplete?: boolean;
}

export type MessageType = 'text' | 'voice' | 'code' | 'file' | 'system';

export interface MessageMetadata {
  confidence?: number;
  contextUsed?: string[];
  followUpSuggestions?: string[];
  processingTime?: number;
  model?: string;
}

export interface VoiceData {
  duration: number;
  audioUrl: string;
  progress: number;
  status: 'recording' | 'processing' | 'completed' | 'error';
  transcription?: string;
  waveform?: number[];
}

export interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
  thumbnail?: string;
}

// Chat Context Types
export enum ChatContextType {
  GENERAL = 'general',
  SUPPORT = 'support',
  SALES = 'sales',
  TECHNICAL = 'technical',
  EDUCATIONAL = 'educational',
  EXAM = 'exam',
  CODING = 'coding',
  CUSTOM = 'custom'
}

export interface ChatContext {
  type: ChatContextType;
  id: string;
  name: string;
  description?: string;
  metadata?: Record<string, any>;
  rules?: ContextRules;
  prompts?: ContextPrompts;
}

export interface ContextRules {
  allowedMessageTypes?: MessageType[];
  maxMessageLength?: number;
  requireAuthentication?: boolean;
  customValidation?: (message: Message) => boolean;
  features?: FeatureFlags;
}

export interface ContextPrompts {
  systemPrompt?: string;
  welcomeMessage?: string;
  suggestions?: string[];
  examples?: Example[];
}

export interface Example {
  input: string;
  output: string;
  description?: string;
}

// Configuration Types
export interface ChatbotConfig {
  apiEndpoint: string;
  apiKey?: string;
  authToken?: string;
  headers?: Record<string, string>;
  
  // UI Configuration
  theme?: ChatbotTheme;
  position?: 'bottom-right' | 'bottom-left' | 'center' | 'embedded';
  size?: 'small' | 'medium' | 'large' | 'fullscreen';
  draggable?: boolean;
  
  // Context Configuration
  context?: ChatContext;
  contextData?: any;
  multiContext?: boolean;
  
  // Feature Flags
  features?: FeatureFlags;
  
  // Storage Configuration
  storage?: StorageConfig;
  
  // Behavioral Props
  persistMessages?: boolean;
  offlineMode?: boolean;
  autoConnect?: boolean;
  reconnectAttempts?: number;
  maxMessages?: number;
  typingSpeed?: number;
  
  // Event Handlers
  onMessage?: (message: Message) => void;
  onError?: (error: ChatError) => void;
  onContextChange?: (context: ChatContext) => void;
  onConnectionChange?: (connected: boolean) => void;
  
  // Customization
  customComponents?: CustomComponents;
  
  // Localization
  locale?: string;
  translations?: TranslationMap;
}

export interface FeatureFlags {
  voice?: boolean;
  code?: boolean;
  fileUpload?: boolean;
  markdown?: boolean;
  latex?: boolean;
  suggestions?: boolean;
  history?: boolean;
  search?: boolean;
  typing?: boolean;
  readReceipts?: boolean;
}

export interface ChatbotTheme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    error: string;
    success: string;
    warning: string;
  };
  
  typography: {
    fontFamily: string;
    fontSize: {
      small: string;
      medium: string;
      large: string;
    };
    fontWeight: {
      normal: string | number;
      medium: string | number;
      bold: string | number;
    };
  };
  
  spacing: {
    small: string;
    medium: string;
    large: string;
  };
  
  borderRadius: {
    small: string;
    medium: string;
    large: string;
  };
  
  shadows: {
    small: string;
    medium: string;
    large: string;
  };
  
  animation: {
    duration: string;
    easing: string;
  };
}

// Storage Types
export interface StorageConfig {
  type: 'client' | 'redis' | 'database' | 'custom' | 'none';
  
  // Client storage options
  clientStorage?: {
    persistent: boolean;
    maxMessages: number;
    maxSizeBytes: number;
    ttlHours?: number;
  };
  
  // Server storage options
  redis?: {
    url: string;
    ttl?: number;
    prefix?: string;
  };
  
  database?: {
    type: 'postgresql' | 'mongodb' | 'mysql';
    connectionString: string;
  };
  
  // Custom adapter
  adapter?: StorageAdapter;
}

export interface StorageAdapter {
  saveMessage(sessionId: string, message: Message): Promise<void>;
  getHistory(sessionId: string, limit?: number): Promise<Message[]>;
  saveContext(sessionId: string, context: ChatContext): Promise<void>;
  getContext(sessionId: string): Promise<ChatContext | null>;
  clearSession(sessionId: string): Promise<void>;
  cleanup?(): Promise<void>;
}

// Session Types
export interface ChatSession {
  id: string;
  userId?: string;
  context: ChatContext;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  metadata?: Record<string, any>;
}

// Component Types
export interface CustomComponents {
  header?: React.ComponentType<HeaderProps>;
  message?: React.ComponentType<MessageProps>;
  input?: React.ComponentType<InputProps>;
  loader?: React.ComponentType;
  errorBoundary?: React.ComponentType<ErrorBoundaryProps>;
}

export interface HeaderProps {
  title: string;
  subtitle?: string;
  avatar?: string;
  online: boolean;
  onClose?: () => void;
  onMinimize?: () => void;
}

export interface MessageProps {
  message: Message;
  isOwn: boolean;
  showAvatar?: boolean;
  showTimestamp?: boolean;
  onRetry?: (messageId: string) => void;
  onDelete?: (messageId: string) => void;
}

export interface InputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  maxLength?: number;
  features: FeatureFlags;
}

export interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error }>;
  onError?: (error: Error, errorInfo: any) => void;
}

// Error Types
export class ChatError extends Error {
  constructor(
    message: string,
    public code?: string,
    public statusCode?: number,
    public details?: any
  ) {
    super(message);
    this.name = 'ChatError';
  }
}

export interface ErrorInfo {
  message: string;
  code: string;
  timestamp: Date;
  context?: any;
}

// API Types
export interface SendMessageRequest {
  message: string;
  sessionId: string;
  context?: ChatContext;
  messageType?: MessageType;
  attachments?: File[];
}

export interface SendMessageResponse {
  message: Message;
  suggestions?: string[];
  context?: ChatContext;
}

export interface StreamChunk {
  id: string;
  content: string;
  done: boolean;
  metadata?: MessageMetadata;
}

// Utility Types
export interface TranslationMap {
  [key: string]: string;
}

export interface AnalyticsEvent {
  type: string;
  properties: Record<string, any>;
  timestamp: Date;
  sessionId: string;
}

// React Hook Types
export interface UseChatReturn {
  messages: Message[];
  loading: boolean;
  error: ChatError | null;
  connected: boolean;
  
  sendMessage: (content: string, type?: MessageType) => Promise<void>;
  sendVoiceMessage: (audioBlob: Blob, duration: number) => Promise<void>;
  retryMessage: (messageId: string) => Promise<void>;
  deleteMessage: (messageId: string) => void;
  clearMessages: () => void;
  
  context: ChatContext;
  setContext: (context: ChatContext) => void;
  
  connect: () => void;
  disconnect: () => void;
}

export interface UseStorageReturn {
  save: (key: string, data: any) => Promise<void>;
  load: <T>(key: string) => Promise<T | null>;
  remove: (key: string) => Promise<void>;
  clear: () => Promise<void>;
  size: () => Promise<number>;
}

// Event Types
export interface ChatEventMap {
  'message': Message;
  'error': ChatError;
  'connecting': void;
  'connected': void;
  'disconnected': void;
  'typing': { userId: string; typing: boolean };
  'context-change': ChatContext;
}

export type ChatEventListener<T extends keyof ChatEventMap> = (
  data: ChatEventMap[T]
) => void;

// Multi-Source Context Types
export interface SourceItem {
  type: 'pdf' | 'website' | 'document' | 'api' | 'database';
  content: string;
  metadata?: {
    title?: string;
    url?: string;
    filename?: string;
    page?: number;
    source?: string;
    timestamp?: Date;
  };
}

export type MultiSourceContextType = 'limited' | 'general' | 'liveexam';

export interface MultiSourceContext {
  contextType: MultiSourceContextType;
  contextContent?: string;
  sources?: SourceItem[];
}

// Enhanced Message interface for multi-source support
export interface EnhancedMessage extends Message {
  sources?: SourceItem[];
  multiSourceContext?: MultiSourceContext;
}

// Metrics Types
export interface TokenMetrics {
  requestId: string;
  timestamp: Date;
  organizationId?: string;
  projectId?: string;
  
  // Token breakdown
  inputTokens: {
    systemPrompt: number;
    contextContent: number;
    sources: {
      total: number;
      byType: Record<string, number>;
      bySource: Array<{
        type: string;
        title: string;
        tokens: number;
      }>;
    };
    messageHistory: number;
    userMessage: number;
  };
  outputTokens: {
    response: number;
  };
  
  // Totals
  totalInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;
  
  // Costs
  estimatedCost: {
    input: number;
    output: number;
    total: number;
  };
  
  // Performance
  latency: {
    total: number;
    firstToken?: number;
  };
  
  // Source utilization
  sourceUtilization: {
    sourcesProvided: number;
    sourcesReferencedInResponse: number;
    utilizationRate: number;
  };
}

export interface UsageMetrics {
  messageType: 'greeting' | 'simple_question' | 'complex_question' | 'followup';
  messageLength: number;
  hasQuestionWords: boolean;
  estimatedComplexity: 'low' | 'medium' | 'high';
  sourcesProvided: number;
  sourcesActuallyUsed: number;
  sourceTypes: string[];
}

// Enhanced ChatbotConfig for multi-source support
export interface MultiSourceChatbotConfig extends ChatbotConfig {
  // Multi-source specific configuration
  multiSourceContext?: MultiSourceContext;
  sources?: SourceItem[];
  
  // Metrics configuration
  enableMetrics?: boolean;
  onMetrics?: (metrics: TokenMetrics) => void;
  
  // Cost monitoring
  costThreshold?: number; // Alert when daily cost exceeds this
  onCostAlert?: (cost: number) => void;
}

// Export all types
export * from './storage';
export * from './websocket';