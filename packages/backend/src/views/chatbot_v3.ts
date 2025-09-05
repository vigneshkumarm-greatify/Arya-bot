import express, { Request, Response } from 'express';
import multer from 'multer';
import { ChatbotService } from '../services/ChatbotService.js';
import { VoiceService } from '../services/VoiceService.js';

const router = express.Router();

// Constants matching Python version
const COLORS = ["#FB68B7", "#D5FB68", "#6BFB68", "#6888FB", "#68FBD8", "#FBDB68", "#FB6868", "#B168FB"];
const MAX_MESSAGE_LENGTH = 300;
// const MAX_HISTORY_LENGTH = 5;

// Multer configuration for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  limits: { 
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 1
  },
  fileFilter: (_req, file, cb) => {
    const allowedFormats = ['webm', 'mp3', 'wav', 'm4a', 'ogg', 'mpeg', 'mp4'];
    const ext = file.originalname.split('.').pop()?.toLowerCase();
    
    if (ext && allowedFormats.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid audio format') as any, false);
    }
  }
});

// Services will be initialized lazily
let chatbotService: ChatbotService;
let voiceService: VoiceService;

// Initialize services lazily to ensure environment variables are loaded
function initializeServices() {
  if (!chatbotService) {
    chatbotService = new ChatbotService();
    voiceService = new VoiceService();
  }
}

// Helper function to get client IP
function getClientIP(req: Request): string {
  return (req.headers['x-forwarded-for'] as string)?.split(',')[0] ||
         req.connection.remoteAddress ||
         req.socket.remoteAddress ||
         'null';
}

// Simple REST API - no streaming needed

// Main endpoint - exact match to Python functionality
router.post('/chat_bot_v3/:id', upload.single('message'), async (req: Request, res: Response) => {
  try {
    // Initialize services if not already done
    initializeServices();
    // const sessionId = req.params.id;
    const clientIP = getClientIP(req);
    
    // Get request data
    let message: string = '';
    let chatContext: 'limited' | 'general' | 'liveexam' = (req.body.chat_context as 'limited' | 'general' | 'liveexam') || 'general';
    let chatContextContent: string = req.body.chat_context_content || '';
    let messageHistory: any[] = [];
    let sources: any[] = [];
    let organizationId: string = req.body.organization_id || '';
    let projectId: string = req.body.project_id || '';
    let noReply: boolean = req.body.no_reply || false;
    
    // Parse message history if provided
    if (req.body.message_history) {
      try {
        messageHistory = typeof req.body.message_history === 'string' 
          ? JSON.parse(req.body.message_history)
          : req.body.message_history;
      } catch (e) {
        console.warn('Failed to parse message history:', e);
        messageHistory = [];
      }
    }

    // Parse sources if provided
    if (req.body.sources) {
      try {
        sources = typeof req.body.sources === 'string' 
          ? JSON.parse(req.body.sources)
          : req.body.sources;
      } catch (e) {
        console.warn('Failed to parse sources:', e);
        sources = [];
      }
    }

    // Handle voice message (multipart/form-data)
    if (req.file) {
      console.log(`Processing voice message: ${req.file.originalname}, Size: ${req.file.size} bytes`);
      
      // Validate audio format
      const isValidFormat = await voiceService.validateAudioFormat(req.file.buffer, req.file.originalname);
      if (!isValidFormat) {
        return res.status(400).json({
          success: false,
          error: 'Invalid audio format or file'
        });
      }

      // Process voice message - simple REST like ExamX
      const result = await chatbotService.processVoiceMessage(
        req.file.buffer,
        chatContext,
        chatContextContent,
        messageHistory,
        clientIP,
        sources
      );

      if (result.success && result.message) {
        return res.json({
          success: true,
          message: result.message
        });
      } else {
        return res.status(500).json(result);
      }
    }
    
    // Handle text message
    else if (req.body.message) {
      message = req.body.message.trim();
      
      // Validate message length
      if (message.length > MAX_MESSAGE_LENGTH) {
        return res.status(400).json({
          success: false,
          error: `Message too long. Maximum length is ${MAX_MESSAGE_LENGTH} characters.`
        });
      }

      if (!message) {
        return res.status(400).json({
          success: false,
          error: 'Message cannot be empty'
        });
      }

      console.log(`Processing text message: "${message.substring(0, 50)}..." Context: ${chatContext}`);
      
      // Generate response - simple REST like ExamX
      const result = await chatbotService.generateResponse(
        message,
        messageHistory,
        chatContext,
        chatContextContent,
        clientIP,
        sources,
        organizationId,
        projectId,
        noReply
      );

      if (result.success && result.message) {
        return res.json({
          success: true,
          message: result.message
        });
      } else {
        return res.status(500).json(result);
      }
    }
    
    // No message provided
    else {
      return res.status(400).json({
        success: false,
        error: 'No message or file provided'
      });
    }

  } catch (error) {
    console.error('Error in chat_bot_v3 endpoint:', error);
    
    return res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Health check endpoint
router.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    service: 'chatbot_v3',
    version: '1.0.0'
  });
});

// Get random color (utility endpoint)
router.get('/random-color', (_req: Request, res: Response) => {
  const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  res.json({ color: randomColor });
});

// Error handling middleware
router.use((error: any, _req: Request, res: Response, _next: any) => {
  console.error('Router error:', error);
  
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({
        success: false,
        error: 'File too large. Maximum size is 10MB.'
      });
    }
    if (error.code === 'LIMIT_FILE_COUNT') {
      return res.status(400).json({
        success: false,
        error: 'Too many files. Only one file allowed.'
      });
    }
  }
  
  if (error.message === 'Invalid audio format') {
    return res.status(400).json({
      success: false,
      error: 'Invalid file format. Supported formats: webm, mp3, wav, m4a, ogg, mpeg, mp4'
    });
  }
  
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

export default router;