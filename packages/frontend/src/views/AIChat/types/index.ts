// Exact interfaces from ExamX
export interface Message {
  id: string;
  type: 'assistant' | 'user';
  content: ContentItem[];
  isComplete: boolean;
  voiceData?: VoiceData;
  timestamp: number;
  chatContext?: string;
  chatContextContent?: string;
}

export interface VoiceData {
  duration: number;
  audioUrl: string;
  progress: number;
  transcription?: string;
  status: 'uploading' | 'completed' | 'failed';
}

export interface ContentItem {
  type: 'text' | 'button';
  content: string;
  link?: string;
}

// Additional types for voice recording
export interface RecordingState {
  isRecording: boolean;
  recordingTime: number;
  mediaRecorder: MediaRecorder | null;
  audioChunks: Blob[];
}

// Socket event types
export interface SocketMessage {
  event: string;
  data: any;
  messageId?: string;
}

// AI Provider interface for future-proofing
export interface AIProvider {
  type: 'openai' | 'external';
  apiKey?: string;
  model?: string;
  customEndpoint?: string;
  headers?: Record<string, string>;
}

// API response types
export interface ChatResponse {
  success: boolean;
  message?: Message;
  error?: string;
}

export interface VoiceResponse {
  success: boolean;
  transcription?: string;
  audio_base64?: string;
  filename?: string;
  error?: string;
}

// Enhanced props for future-proof usage
export interface AIChatProps {
  // Required
  onClose: () => void;
  
  // AI Configuration (choose one method - future-proof)
  openaiApiKey?: string;                    // Simple built-in OpenAI integration
  aiProvider?: AIProvider;                  // Advanced provider config
  apiEndpoint?: string;                     // External backend endpoint (existing)
  
  // Context
  chatContext?: 'general' | 'liveexam' | 'support';
  chatContextContent?: string;
  
  // Customization
  title?: string;
  subtitle?: string;
  welcomeMessage?: string;
  theme?: 'light' | 'dark';
  position?: 'bottom-right' | 'bottom-left' | 'center';
  
  // Features
  enableVoice?: boolean;
  enableDragging?: boolean;
  showNewChatButton?: boolean;
  
  // Styling
  primaryColor?: string;
  fontFamily?: string;
  borderRadius?: string;
  
  // Callbacks
  onMessageSent?: (message: string) => void;
  onMessageReceived?: (message: any) => void;
  onError?: (error: string) => void;
}