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
export interface RecordingState {
    isRecording: boolean;
    recordingTime: number;
    mediaRecorder: MediaRecorder | null;
    audioChunks: Blob[];
}
export interface SocketMessage {
    event: string;
    data: any;
    messageId?: string;
}
export interface AIProvider {
    type: 'openai' | 'external';
    apiKey?: string;
    model?: string;
    customEndpoint?: string;
    headers?: Record<string, string>;
}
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
export interface AIChatProps {
    onClose: () => void;
    openaiApiKey?: string;
    aiProvider?: AIProvider;
    apiEndpoint?: string;
    chatContext?: 'general' | 'liveexam' | 'support';
    chatContextContent?: string;
    title?: string;
    subtitle?: string;
    welcomeMessage?: string;
    theme?: 'light' | 'dark';
    position?: 'bottom-right' | 'bottom-left' | 'center';
    enableVoice?: boolean;
    enableDragging?: boolean;
    showNewChatButton?: boolean;
    primaryColor?: string;
    fontFamily?: string;
    borderRadius?: string;
    onMessageSent?: (message: string) => void;
    onMessageReceived?: (message: any) => void;
    onError?: (error: string) => void;
}
//# sourceMappingURL=index.d.ts.map