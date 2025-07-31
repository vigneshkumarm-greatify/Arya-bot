# AI Chatbot Integration Guide

This guide shows how to integrate the future-proof AI chatbot component into your projects.

## Overview

The `AIchat` component now supports multiple integration methods:
- **Built-in OpenAI** - Self-contained with OpenAI API key
- **External Backend** - Connect to your existing backend
- **Advanced Configuration** - Custom AI providers and settings

## Installation & Setup

### 1. Install Dependencies

```bash
cd packages/frontend
npm install openai
```

### 2. Import Component

```tsx
import AIchat from './views/AIChat/AIchat';
import { AIChatProps } from './views/AIChat/types';
```

## Usage Examples

### 1. Simple Built-in OpenAI (Recommended for new projects)

```tsx
import React, { useState } from 'react';
import AIchat from './views/AIChat/AIchat';

function App() {
  const [showChat, setShowChat] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChat(true)}>
        Open AI Chat
      </button>
      
      {showChat && (
        <AIchat 
          onClose={() => setShowChat(false)}
          openaiApiKey={process.env.REACT_APP_OPENAI_KEY}
        />
      )}
    </div>
  );
}
```

### 2. External Backend (Existing functionality)

```tsx
<AIchat 
  onClose={() => setShowChat(false)}
  apiEndpoint="http://localhost:3001/api/chat_bot_v3"
  chatContext="general"
/>
```

### 3. ExamX-style Integration

```tsx
<AIchat 
  onClose={() => setShowChat(false)}
  openaiApiKey={process.env.REACT_APP_OPENAI_KEY}
  chatContext="liveexam"
  chatContextContent={JSON.stringify({
    examId: 'exam_123',
    subject: 'Mathematics',
    timeRemaining: 3600
  })}
  title="Exam Assistant"
/>
```

### 4. Custom Support Chat

```tsx
<AIchat 
  onClose={() => setShowChat(false)}
  openaiApiKey={process.env.REACT_APP_OPENAI_KEY}
  chatContext="support"
  title="Support Assistant"
  primaryColor="#007bff"
  position="bottom-left"
  welcomeMessage="Hi! How can I help you today?"
/>
```

### 5. Advanced AI Provider Configuration

```tsx
<AIchat 
  onClose={() => setShowChat(false)}
  aiProvider={{
    type: 'openai',
    apiKey: 'sk-your-key-here',
    model: 'gpt-4'
  }}
  theme="dark"
  enableVoice={false}
/>
```

### 6. Future External AI Provider

```tsx
<AIchat 
  onClose={() => setShowChat(false)}
  aiProvider={{
    type: 'external',
    customEndpoint: 'https://your-custom-ai.com/api',
    headers: {
      'Authorization': 'Bearer your-token'
    }
  }}
/>
```

## Configuration Options

### Basic Configuration
- `onClose: () => void` - **Required** callback when chat closes
- `openaiApiKey?: string` - OpenAI API key for built-in AI
- `apiEndpoint?: string` - External backend URL
- `aiProvider?: AIProvider` - Advanced AI provider configuration

### Context & Content
- `chatContext?: 'general' | 'liveexam' | 'support'` - Chat context type
- `chatContextContent?: string` - Additional context data
- `welcomeMessage?: string` - Custom welcome message

### Appearance
- `title?: string` - Header title (default: "Greatify AI")
- `subtitle?: string` - Header subtitle (default: "Online • Ready to help")
- `theme?: 'light' | 'dark'` - UI theme
- `position?: 'bottom-right' | 'bottom-left' | 'center'` - Modal position
- `primaryColor?: string` - Primary brand color (default: "#00773F")
- `fontFamily?: string` - Font family (default: "Yellix, sans-serif")
- `borderRadius?: string` - Border radius (default: "12px")

### Features
- `enableVoice?: boolean` - Enable voice messages (default: true)
- `enableDragging?: boolean` - Enable draggable modal (default: true)
- `showNewChatButton?: boolean` - Show new chat button (default: true)

### Callbacks
- `onMessageSent?: (message: string) => void` - Called when user sends message
- `onMessageReceived?: (message: any) => void` - Called when AI responds
- `onError?: (error: string) => void` - Called on errors

## Environment Setup

### For OpenAI Integration

```bash
# .env file
REACT_APP_OPENAI_KEY=sk-your-openai-api-key-here
```

### For External Backend

No environment setup needed - just provide the `apiEndpoint` prop.

## Migration Guide

### From External Backend to Built-in OpenAI

```tsx
// Before (external backend)
<AIchat 
  onClose={() => setShowChat(false)}
  apiEndpoint="http://localhost:3001/api/chat_bot_v3"
/>

// After (built-in OpenAI)
<AIchat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-openai-key"
/>
```

### Adding Custom Styling

```tsx
<AIchat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-key"
  primaryColor="#ff6b6b"
  title="Custom Bot"
  position="bottom-left"
  theme="dark"
/>
```

## Error Handling

```tsx
<AIchat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-key"
  onError={(error) => {
    console.error('Chat error:', error);
    // Custom error handling
    toast.error('Chat service unavailable');
  }}
/>
```

## TypeScript Support

```tsx
import { AIChatProps, Message, AIProvider } from './views/AIChat/types';

const chatConfig: AIChatProps = {
  onClose: () => setShowChat(false),
  openaiApiKey: process.env.REACT_APP_OPENAI_KEY,
  chatContext: 'general',
  enableVoice: true
};

const aiProvider: AIProvider = {
  type: 'openai',
  apiKey: 'sk-your-key',
  model: 'gpt-4'
};
```

## Distribution

### For Internal Projects

1. **Copy the component folder**:
   ```bash
   cp -r packages/frontend/src/views/AIChat your-project/src/components/
   ```

2. **Install dependencies**:
   ```bash
   npm install openai react-draggable @heroicons/react uuid
   ```

3. **Import and use**:
   ```tsx
   import AIchat from './components/AIChat/AIchat';
   ```

### For NPM Package (Future)

```bash
# When published as NPM package
npm install @your-company/ai-chatbot-react

# Usage
import { AIchat } from '@your-company/ai-chatbot-react';
```

## Backward Compatibility

✅ **Existing integrations continue to work** - All existing `apiEndpoint` usage remains functional
✅ **No breaking changes** - Added new optional props only
✅ **Gradual migration** - Can migrate to OpenAI integration incrementally

This future-proof design allows teams to:
- Start with external backends
- Migrate to built-in OpenAI when ready
- Use advanced configurations for specific needs
- Maintain consistency across all projects