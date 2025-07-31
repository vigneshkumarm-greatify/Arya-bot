import OpenAI from 'openai/index.mjs';

export interface VoiceProcessResult {
  success: boolean;
  transcription?: string;
  audio_base64?: string;
  filename?: string;
  error?: string;
}

export class VoiceService {
  private openai: OpenAI;

  constructor() {
    this.openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || ""
    });
  }

  async processVoiceMessage(audioBuffer: Buffer): Promise<VoiceProcessResult> {
    try {
      const filename = `voice_${Date.now()}.webm`;
      
      if (!this.openai) {
        // Demo mode - return mock transcription
        return {
          success: true,
          transcription: "This is a demo transcription since OpenAI API key is not configured. In real mode, this would be the actual voice transcription.",
          audio_base64: audioBuffer.toString('base64'),
          filename
        };
      }

      // Convert buffer to File-like object for OpenAI API
      const audioFile = new File([audioBuffer], filename, { 
        type: 'audio/webm' 
      });

      // Transcribe using Whisper API
      const response = await this.openai.audio.transcriptions.create({
        file: audioFile,
        model: 'whisper-1',
        language: 'en',
        response_format: 'text'
      });

      return {
        success: true,
        transcription: response,
        audio_base64: audioBuffer.toString('base64'),
        filename
      };

    } catch (error) {
      console.error('Voice transcription error:', error);
      
      // Handle specific OpenAI API errors
      if (error instanceof Error) {
        return {
          success: false,
          error: `Transcription failed: ${error.message}`
        };
      }
      
      return {
        success: false,
        error: 'Voice transcription failed'
      };
    }
  }

  async validateAudioFormat(buffer: Buffer, originalName: string): Promise<boolean> {
    const allowedFormats = ['webm', 'mp3', 'wav', 'm4a', 'ogg', 'mpeg', 'mp4'];
    const ext = originalName.split('.').pop()?.toLowerCase();
    
    if (!ext || !allowedFormats.includes(ext)) {
      return false;
    }

    // Basic buffer validation - check if it's not empty and has reasonable size
    if (!buffer || buffer.length === 0) {
      return false;
    }

    // Check if buffer size is reasonable (not too small, not too large)
    const minSize = 1024; // 1KB
    const maxSize = 10 * 1024 * 1024; // 10MB
    
    return buffer.length >= minSize && buffer.length <= maxSize;
  }

  getAudioDuration(buffer: Buffer): number {
    // This is a simplified duration calculation
    // In a production environment, you might want to use a library like 'node-ffmpeg' 
    // to get accurate audio duration
    
    // Rough estimation: assuming average bitrate and format
    const estimatedDurationSeconds = Math.max(1, Math.floor(buffer.length / 16000)); // ~16KB per second estimate
    return Math.min(estimatedDurationSeconds, 300); // Cap at 5 minutes
  }

  // private createAudioBlob(buffer: Buffer, mimeType: string = 'audio/webm'): Blob {
  //   return new Blob([buffer], { type: mimeType });
  // }
}