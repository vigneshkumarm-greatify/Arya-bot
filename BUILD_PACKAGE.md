# AI Chatbot Internal Distribution Guide

## 📦 Component Location
```
packages/frontend/src/views/AIChat/
├── AIchat.tsx                    # Enhanced component (OpenAI + External support)
├── components/
│   └── ImprovedVoiceRecorder.tsx # Voice recording component  
├── services/
│   └── OpenAIService.ts          # Built-in OpenAI integration
├── types/
│   └── index.ts                  # TypeScript definitions (AIChatProps, etc.)
└── fonts/                        # Yellix font files
```

## 🚀 Distribution Methods

### Method 1: Direct Copy (Recommended - Simplest)
```bash
# In any internal project
cp -r /path/to/standalone-chatbot/packages/frontend/src/views/AIChat your-project/src/components/

# Install required dependencies
npm install openai react-draggable @heroicons/react uuid

# Copy fonts and styles
cp -r /path/to/standalone-chatbot/packages/frontend/public/fonts your-project/public/
cp /path/to/standalone-chatbot/packages/frontend/src/index.css your-project/src/ai-chat-styles.css
```

### Method 2: Git Submodule (For Multiple Projects)
```bash
# Add as git submodule
git submodule add https://github.com/yourcompany/standalone-chatbot.git external/chatbot

# In your project, create a symlink or import directly
import AIchat from '../external/chatbot/packages/frontend/src/views/AIChat/AIchat';
```

### Method 3: NPM Package (Advanced - If Needed Later)
```bash
# Create package.json in AIChat folder when ready
cd packages/frontend/src/views/AIChat/
npm init -y

# Teams can install directly from Git
npm install git+https://github.com/yourcompany/standalone-chatbot.git#packages/frontend/src/views/AIChat
```

## 🎯 Usage in Internal Projects

### 1. Basic Setup
```jsx
import React, { useState } from 'react';
import AIchat from './components/AIChat/AIchat';
import './ai-chat-styles.css'; // Include the styles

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

### 2. Three Integration Options (All in One Component)

#### Option A: Built-in OpenAI (New - No backend needed)
```jsx
<AIchat 
  onClose={() => setShowChat(false)}
  openaiApiKey={process.env.REACT_APP_OPENAI_KEY}
  chatContext="support"
  title="Support Assistant"
/>
```

#### Option B: External Backend (Existing - Unchanged)
```jsx
<AIchat 
  onClose={() => setShowChat(false)}
  apiEndpoint="https://your-backend.company.com/api/chat_bot_v3"
  chatContext="general"
/>
```

#### Option C: Advanced Configuration (New)
```jsx
<AIchat 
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
/>
```

## 🔧 Development Workflow

### Making Updates
1. **Edit source**: Make changes in `packages/frontend/src/views/AIChat/`
2. **Test locally**: Test in the standalone-chatbot project
3. **Distribute**: Teams copy updated files or pull latest Git version
4. **No build step needed** - Direct TypeScript/React files

### Keeping Projects Updated
```bash
# Method 1: Manual copy (when updates are made)
cp -r /path/to/standalone-chatbot/packages/frontend/src/views/AIChat/* your-project/src/components/AIChat/

# Method 2: Git submodule update
git submodule update --remote

# Method 3: NPM reinstall (if using git+https method)
npm update @your-company/ai-chatbot
```

## 📋 Integration Examples

### ExamX-style Integration
```jsx
<AIchat 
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

### Customer Support
```jsx
<AIchat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-key"
  chatContext="support"
  title="Support Chat"
  primaryColor="#007bff"
  welcomeMessage="How can I help you today?"
  onMessageSent={(msg) => analytics.track('support_chat', {msg})}
/>
```

### Multiple Instances
```jsx
// Support chat
<AIchat 
  onClose={() => setSupportChat(false)}
  openaiApiKey="sk-key"
  chatContext="support"
  position="bottom-right"
  title="Support"
/>

// General assistant
<AIchat 
  onClose={() => setGeneralChat(false)}
  openaiApiKey="sk-key"
  chatContext="general"
  position="bottom-left"
  title="Assistant"
/>
```

## 🚨 Troubleshooting

### Missing Dependencies
```bash
# Install all required dependencies
npm install openai react-draggable @heroicons/react uuid
```

### Font Issues
```bash
# Ensure fonts are copied
cp -r /path/to/standalone-chatbot/packages/frontend/public/fonts your-project/public/

# Or update CSS paths in your project
```

### TypeScript Errors
```bash
# Install type definitions
npm install @types/react @types/react-dom @types/uuid
```

## 📈 Benefits

✅ **No Build Process** - Direct TypeScript/React files
✅ **Backward Compatible** - Existing external backend usage unchanged
✅ **Future Proof** - Multiple AI provider support built-in
✅ **Type Safety** - Full TypeScript support included
✅ **Flexible Distribution** - Copy files, Git submodules, or NPM
✅ **Zero Breaking Changes** - All existing integrations work as-is

## 🎯 Environment Setup

### For OpenAI Integration
```bash
# .env file in your project
REACT_APP_OPENAI_KEY=sk-your-openai-api-key-here
```

### For External Backend
No environment setup needed - just provide the `apiEndpoint` prop.

## 📚 TypeScript Support

```tsx
import { AIChatProps, Message, AIProvider } from './components/AIChat/types';

const chatConfig: AIChatProps = {
  onClose: () => setShowChat(false),
  openaiApiKey: process.env.REACT_APP_OPENAI_KEY,
  chatContext: 'general',
  enableVoice: true
};
```

This approach gives you maximum flexibility - teams can copy files directly, use Git submodules, or even create NPM packages when needed. The component is already future-proof and ready for internal distribution! 🚀