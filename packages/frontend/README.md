# @your-company/ai-chatbot-react

AI chatbot React component with built-in OpenAI integration and external backend support. Exact replica of ExamX AIChat with future-proof architecture.

## Features

✅ **Built-in OpenAI Integration** - Use with your OpenAI API key  
✅ **External Backend Support** - Connect to deployed backend  
✅ **Voice Messages** - Record and transcribe voice with Whisper API  
✅ **Typing Animation** - Smooth typing effect like ExamX  
✅ **Draggable Modal** - Fully interactive draggable chat window  
✅ **ExamX Design** - Exact styling, colors, fonts, and behavior  
✅ **TypeScript Support** - Full type safety included  

## Installation

```bash
npm install @your-company/ai-chatbot-react
```

## Quick Start

```jsx
import React, { useState } from 'react';
import { AIChat } from '@your-company/ai-chatbot-react';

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

### Built-in OpenAI (No backend needed)
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-openai-api-key"
  chatContext="general"
/>
```

### Deployed Backend (Auto-connects)
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  // Automatically connects to https://arya-backend-go68.onrender.com
/>
```

### Live Exam Context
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

## Environment Setup

```bash
# .env
REACT_APP_OPENAI_KEY=sk-your-openai-api-key-here
```

## License

MIT License - Internal use only.