# Arya Chatbot

An AI chatbot implementation with modern design and advanced functionality, built with React + TypeScript frontend and Node.js + Express backend.

## Features

- **Modern Design**: Draggable modal with gradient header, voice recording, and message handling
- **Voice Messages**: Real-time audio recording with Whisper API transcription
- **Context-Aware**: Supports general assistance and live exam modes with Socratic method
- **Real-time Communication**: Socket.io integration for instant messaging
- **Responsive UI**: Beautiful gradient design with animations and progress indicators

## Project Structure

```
arya-chatbot/
├── packages/
│   ├── frontend/          # React TypeScript app
│   │   ├── src/
│   │   │   ├── views/AIChat/
│   │   │   │   ├── AIchat.tsx              # Main modal component
│   │   │   │   ├── components/
│   │   │   │   │   └── ImprovedVoiceRecorder.tsx
│   │   │   │   └── types/
│   │   │   │       └── index.ts            # TypeScript interfaces
│   │   │   └── App.tsx
│   │   └── package.json
│   ├── backend/           # Node.js Express API
│   │   ├── src/
│   │   │   ├── views/
│   │   │   │   └── chatbot_v3.ts          # Main API endpoint
│   │   │   ├── services/
│   │   │   │   ├── ChatbotService.ts      # Core chatbot logic
│   │   │   │   ├── VoiceService.ts        # Voice processing
│   │   │   │   ├── LocationService.ts     # IP location lookup
│   │   │   │   └── ContextService.ts      # Context management
│   │   │   └── server.ts
│   │   └── package.json
│   └── types/             # Shared TypeScript types
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key

## 📦 Using as npm Package

### Install from GitHub Packages

1. **Create `.npmrc` file** in your project root:
```bash
# Create .npmrc file in your project directory
touch .npmrc

# Add these lines to .npmrc
echo "@vigneshkumarm-greatify:registry=https://npm.pkg.github.com" >> .npmrc
echo "registry=https://registry.npmjs.org/" >> .npmrc
```

2. **Install the package**:
```bash
npm install @vigneshkumarm-greatify/arya-chatbot
```

3. **Use in your React project**:
```jsx
import React, { useState } from 'react';
import { AIChat } from '@vigneshkumarm-greatify/arya-chatbot';
import '@vigneshkumarm-greatify/arya-chatbot/dist/style.css';

function App() {
  const [showChat, setShowChat] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChat(true)}>
        Open Chat
      </button>
      
      {showChat && (
        <AIChat 
          onClose={() => setShowChat(false)}
          openaiApiKey={process.env.REACT_APP_OPENAI_KEY}
          title="AI Assistant"
        />
      )}
    </div>
  );
}
```

### Package Props
| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `onClose` | `() => void` | ✅ | Callback when chat is closed |
| `openaiApiKey` | `string` | ✅ | OpenAI API key |
| `title` | `string` | ❌ | Chat window title |
| `chatContext` | `"general" \| "liveexam" \| "support"` | ❌ | Chat context |
| `position` | `{ x: number, y: number }` | ❌ | Initial position |

---

## 🔧 Development Setup (For Contributors)

### 1. Environment Configuration

Create `.env` file in `packages/backend/`:

```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=3001
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 2. Install Dependencies

```bash
# Install frontend dependencies
cd packages/frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

### 3. Run the Application

Start both frontend and backend in separate terminals:

```bash
# Terminal 1: Start backend
cd packages/backend
npm run dev

# Terminal 2: Start frontend
cd packages/frontend
npm run dev
```

The frontend will be available at `http://localhost:3000` and backend at `http://localhost:3001`.

## Usage

1. Open the application in your browser
2. Choose between "General Assistant" or "Live Exam Mode"
3. Click "Open Chat Assistant" to launch the draggable chat modal
4. Type messages or use voice recording (microphone button)
5. The assistant will respond with context-appropriate guidance

### Live Exam Mode

In live exam mode, the assistant uses the Socratic method:
- Provides hints and guidance instead of direct answers
- Asks leading questions to help students think
- Focuses on teaching concepts rather than solving problems
- Maintains educational integrity during assessments

## API Endpoints

### POST `/api/chat_bot_v3/:id`

Main chatbot endpoint supporting both text and voice messages.

**Text Message:**
```json
{
  "message": "Your question here",
  "chat_context": "general|liveexam",
  "chat_context_content": "{}",
  "message_history": []
}
```

**Voice Message:**
- Upload audio file as `multipart/form-data`
- Supported formats: webm, mp3, wav, m4a, ogg, mpeg, mp4
- Maximum file size: 10MB

### GET `/api/health`

Health check endpoint.

## Key Components

### Frontend

- **AIchat.tsx**: Main draggable modal component with modern styling
- **ImprovedVoiceRecorder.tsx**: Voice recording component with real-time visualization
- **Socket.io integration**: Real-time messaging and typing indicators

### Backend

- **ChatbotService**: Core AI logic with OpenAI integration
- **VoiceService**: Whisper API transcription and audio processing
- **LocationService**: IP geolocation with caching
- **ContextService**: Context management and switching logic

## Key Features

### UI/UX
- ✅ Draggable modal (500px × 85vh)
- ✅ Gradient header: `linear-gradient(135deg, #00373A 0%, #00773F 100%)`
- ✅ Voice recording with waveform visualization
- ✅ Message bubbles with timestamps
- ✅ Typing animation with bouncing dots
- ✅ Auto-scroll message container

### Functionality
- ✅ Socket.io real-time messaging
- ✅ Voice message recording and playback
- ✅ Context switching (general/liveexam)
- ✅ Whisper API transcription
- ✅ Message history management
- ✅ Error handling and loading states

### Backend Logic
- ✅ Multipart form data handling
- ✅ Voice file validation and processing
- ✅ Location-based context (IP geolocation)
- ✅ Live exam Socratic method responses
- ✅ Message length validation
- ✅ Real-time response streaming

## Development

### Frontend Development
```bash
cd packages/frontend
npm run dev          # Start development server
npm run build        # Build for production
npm run lint         # Run ESLint
npm run type-check   # TypeScript checking
```

### Backend Development
```bash
cd packages/backend
npm run dev          # Start with hot reload
npm run build        # Build TypeScript
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript checking
```

## Architecture Notes

This implementation provides a comprehensive chatbot solution using:

- **Frontend**: React + TypeScript for type-safe UI development
- **Backend**: Node.js + Express for scalable API services
- **Database**: In-memory storage for quick development and testing
- **AI**: Direct OpenAI API integration for reliable AI responses

The core logic focuses on modern UI design, robust functionality, and excellent user experience.