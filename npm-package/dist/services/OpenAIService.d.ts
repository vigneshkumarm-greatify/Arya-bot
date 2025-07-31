import { Message, ChatResponse } from '../types';
export declare class OpenAIService {
    private openai;
    constructor(apiKey: string);
    generateResponse(message: string, history: Message[], chatContext: string, chatContextContent: string, onError?: (error: string) => void): Promise<ChatResponse>;
    processVoiceMessage(audioBlob: Blob, chatContext: string, chatContextContent: string, history: Message[], onError?: (error: string) => void): Promise<ChatResponse>;
    private formatMessageHistory;
    private getSystemPrompt;
    private generateMessageId;
    static isValidApiKey(apiKey: string): boolean;
}
//# sourceMappingURL=OpenAIService.d.ts.map