# @your-company/ai-chatbot-react

AI chatbot React component with built-in OpenAI integration and external backend support. Exact replica of ExamX AIChat with future-proof architecture.

## Features

✅ **Built-in OpenAI Integration** - Use with your OpenAI API key  
✅ **External Backend Support** - Connect to your existing backend  
✅ **Voice Messages** - Record and transcribe voice with Whisper API  
✅ **Typing Animation** - Smooth typing effect like ExamX  
✅ **Draggable Modal** - Fully interactive draggable chat window  
✅ **ExamX Design** - Exact styling, colors, fonts, and behavior  
✅ **TypeScript Support** - Full type safety included  
✅ **Customizable** - Colors, themes, positioning, and more  

## Installation

```bash
npm install @your-company/ai-chatbot-react
```

## Quick Start

```jsx
import React, { useState } from 'react';
import { AIChat } from '@your-company/ai-chatbot-react';
import '@your-company/ai-chatbot-react/dist/styles.css';

function App() {
  const [showChat, setShowChat] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChat(true)}>Open Chat</button>
      
      {showChat && (
        <AIChat 
          onClose={() => setShowChat(false)}
          openaiApiKey={process.env.REACT_APP_OPENAI_KEY}
        />
      )}
    </div>
  );
}
```

## Usage Options

### 1. Built-in OpenAI (No backend needed)

```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-openai-api-key"
  chatContext="general"
/>
```

### 2. External Backend (Your deployed backend)

```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  apiEndpoint="https://your-backend.com/api/chat_bot_v3"
  chatContext="support"
/>
```

### 3. ExamX-style Live Exam Context

```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-key"
  chatContext="liveexam"
  chatContextContent={JSON.stringify({
    examId: 'exam_123',
    subject: 'Mathematics',
    timeRemaining: 3600
  })}
  title="Exam Assistant"
/>
```

### 4. Advanced Configuration

```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  aiProvider={{
    type: 'openai',
    apiKey: 'sk-your-key',
    model: 'gpt-4'
  }}
  primaryColor="#ff6b6b"
  title="Custom Bot"
  position="bottom-left"
  theme="dark"
  enableVoice={true}
  onMessageSent={(msg) => console.log('Sent:', msg)}
  onMessageReceived={(msg) => console.log('Received:', msg)}
/>
```

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onClose` | `() => void` | **Required** | Close callback |
| `openaiApiKey` | `string` | `undefined` | OpenAI API key for built-in integration |
| `apiEndpoint` | `string` | `undefined` | External backend endpoint |
| `chatContext` | `'general' \| 'liveexam' \| 'support'` | `'general'` | Chat context type |
| `chatContextContent` | `string` | `''` | Additional context data |
| `title` | `string` | `'Greatify AI'` | Chat window title |
| `subtitle` | `string` | `'Online • Ready to help'` | Chat window subtitle |
| `primaryColor` | `string` | `'#00773F'` | Primary theme color |
| `position` | `'bottom-right' \| 'bottom-left'` | `'bottom-right'` | Initial position |
| `theme` | `'light' \| 'dark'` | `'light'` | UI theme |
| `enableVoice` | `boolean` | `true` | Enable voice recording |
| `enableDragging` | `boolean` | `true` | Enable dragging |
| `showNewChatButton` | `boolean` | `true` | Show new chat button |

## Environment Setup

For built-in OpenAI integration:

```bash
# .env
REACT_APP_OPENAI_KEY=sk-your-openai-api-key-here
```

## TypeScript Support

```tsx
import { AIChatProps, Message, AIProvider } from '@your-company/ai-chatbot-react';

const chatConfig: AIChatProps = {
  onClose: () => setShowChat(false),
  openaiApiKey: process.env.REACT_APP_OPENAI_KEY,
  chatContext: 'general',
  enableVoice: true
};
```

## Chat Contexts

### General Context
- Standard conversational AI
- Suitable for customer support, general assistance

### Live Exam Context  
- Socratic method responses
- Never gives direct answers
- Guides learning with questions and hints
- Perfect for educational platforms

### Support Context
- Customer support focused responses
- Professional and helpful tone

## Backend Integration

If you need the backend component:

1. **Deploy the Node.js backend** (from packages/backend)
2. **Use with apiEndpoint prop**:

```jsx
<AIChat 
  apiEndpoint="https://your-deployed-backend.com/api/chat_bot_v3"
  onClose={() => setShowChat(false)}
/>
```

## Styling

The component includes ExamX's exact styles with Yellix font. Import the CSS:

```jsx
import '@your-company/ai-chatbot-react/dist/styles.css';
```

## License

MIT License - Internal use only.