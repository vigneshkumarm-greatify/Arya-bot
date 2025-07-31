// Load environment variables FIRST, before any other imports
import dotenv from 'dotenv';
const result = dotenv.config({ path: '.env' });
console.log('📄 Loading .env file...');
console.log('Current working directory:', process.cwd());
console.log('dotenv result:', result.error ? `Error: ${result.error}` : 'Success');
console.log('Environment variables loaded:', {
  OPENAI_API_KEY: process.env.OPENAI_API_KEY ? `${process.env.OPENAI_API_KEY.substring(0, 8)}...` : 'NOT SET',
  PORT: process.env.PORT,
  NODE_ENV: process.env.NODE_ENV
});

// Now import other modules
import express from 'express';
import cors from 'cors';
import chatbotRouter from './views/chatbot_v3.js';

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CORS_ORIGIN || "*",
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Routes
app.use('/api', chatbotRouter);

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🔑 OpenAI API Key: ${process.env.OPENAI_API_KEY ? 'Set' : 'Not set'}`);
});

export default app;