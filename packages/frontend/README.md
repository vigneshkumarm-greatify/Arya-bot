# @vigneshkumarm-greatify/arya-chatbot

AI chatbot React component with built-in OpenAI integration, voice messages, and modern UI design. Perfect for internal projects requiring sophisticated chat functionality.

## ✨ Features

- 🤖 **Built-in OpenAI Integration** - Direct API integration with GPT-4
- 🎤 **Voice Messages** - Record, preview, and send voice messages with Whisper transcription
- 🎨 **Modern Design System** - Complete color palette and styling consistency
- 📱 **Responsive UI** - Works on desktop and mobile devices
- 🚀 **TypeScript Support** - Full type safety and IntelliSense
- 🔄 **Real-time Chat** - Smooth typing animations and loading states
- 🎯 **Context-Aware** - Support for exam, support, and general contexts

## 📦 Installation

### Prerequisites
- Node.js 16+ 
- React 16.8+ (hooks support)
- Tailwind CSS configured in your project

### ⚠️ Important: Registry Configuration Required
This package is hosted on GitHub Packages, not npm registry. You **must** create a `.npmrc` file to install it.

### Install from GitHub Packages

1. **Create `.npmrc` file** in your project root:
```bash
# Create .npmrc file in your project directory
touch .npmrc

# Add these lines to .npmrc
echo "@vigneshkumarm-greatify:registry=https://npm.pkg.github.com" >> .npmrc
echo "registry=https://registry.npmjs.org/" >> .npmrc
```

Or manually create `.npmrc` file with this content:
```
@vigneshkumarm-greatify:registry=https://npm.pkg.github.com
registry=https://registry.npmjs.org/
```

2. **Install the package**:
```bash
npm install @vigneshkumarm-greatify/arya-chatbot
```

3. **Import styles** in your main CSS/JS file:
```css
@import '@vigneshkumarm-greatify/arya-chatbot/dist/style.css';
```

## 🚀 Quick Start

```jsx
import React, { useState } from 'react';
import { AIChat } from '@vigneshkumarm-greatify/arya-chatbot';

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

## 📖 API Reference

### Props

| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `onClose` | `() => void` | ✅ | - | Callback when chat is closed |
| `openaiApiKey` | `string` | ✅ | - | OpenAI API key for GPT integration |
| `title` | `string` | ❌ | "AI Assistant" | Chat window title |
| `chatContext` | `"general" \| "liveexam" \| "support"` | ❌ | "general" | Chat context for different behaviors |
| `chatContextContent` | `string` | ❌ | - | JSON string with context-specific data |
| `position` | `{ x: number, y: number }` | ❌ | `{ x: 50, y: 50 }` | Initial position of chat window |
| `onError` | `(error: string) => void` | ❌ | - | Error callback function |

### Types

```typescript
import type { 
  AIChatProps, 
  Message, 
  ContentItem, 
  ChatResponse 
} from '@vigneshkumarm-greatify/arya-chatbot';
```

## 💡 Usage Examples

### Basic Chat
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-api-key"
  title="Customer Support"
/>
```

### Live Exam Assistant
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-api-key"
  chatContext="liveexam"
  chatContextContent={JSON.stringify({
    examId: 'exam_123',
    subject: 'Mathematics',
    timeRemaining: 3600,
    studentId: 'student_456'
  })}
  title="Exam Helper"
/>
```

### Support Chat
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-api-key"
  chatContext="support"
  title="Help Center"
  onError={(error) => console.error('Chat error:', error)}
/>
```

### Custom Positioning
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-api-key"
  position={{ x: 100, y: 100 }}
  title="Custom Chat"
/>
```

## 🎤 Voice Messages

The component includes a sophisticated voice recording system:

- **Record**: Click microphone to start recording
- **Preview**: Review recording with waveform visualization  
- **Send**: Send voice message for transcription
- **Auto-transcription**: Uses OpenAI Whisper API

### Voice Features
- Real-time waveform visualization
- Audio preview with play/pause
- Recording duration limits (5 minutes max)
- Automatic noise suppression
- Cross-browser compatibility

## 🎨 Styling & Theming

The component uses a modern design system with Tailwind CSS:

### Color Palette
- **GreatifyGreen**: Primary actions, success states
- **GreatifyPurple**: Secondary actions, voice features  
- **GreatifyOrange**: Warning states, highlights
- **GreatifyNeutral**: Text, backgrounds, borders

### Customization
```css
/* Override default styles */
.ai-chat-container {
  --primary-color: #your-color;
}
```

## 📱 Responsive Design

- **Desktop**: Full-featured draggable modal
- **Mobile**: Optimized touch interactions
- **Tablet**: Adaptive layout for medium screens

## 🔄 Updating the Package

### Check Current Version
```bash
# See installed version
npm list @vigneshkumarm-greatify/arya-chatbot

# Check for available updates
npm outdated @vigneshkumarm-greatify/arya-chatbot
```

### Update to Latest Version
```bash
# Update to latest version
npm update @vigneshkumarm-greatify/arya-chatbot

# Or install specific version
npm install @vigneshkumarm-greatify/arya-chatbot@1.2.0
```

### Version Management
```json
{
  "dependencies": {
    // Get bug fixes only (1.2.0 → 1.2.x)
    "@vigneshkumarm-greatify/arya-chatbot": "~1.2.0",
    
    // Get compatible features (1.2.0 → 1.x.x)
    "@vigneshkumarm-greatify/arya-chatbot": "^1.2.0",
    
    // Pin to exact version (recommended for stability)
    "@vigneshkumarm-greatify/arya-chatbot": "1.2.0"
  }
}
```

### Update Script for Multiple Projects
Create `update-arya-chat.sh`:
```bash
#!/bin/bash
echo "🔄 Updating arya-chatbot..."
npm update @vigneshkumarm-greatify/arya-chatbot
echo "✅ Updated to version:"
npm list @vigneshkumarm-greatify/arya-chatbot
```

### After Updating
1. **Test the integration** in your development environment
2. **Check for breaking changes** in the changelog
3. **Update your code** if necessary for new features
4. **Deploy to production** after thorough testing

## 🔧 Development & Building

### For Package Maintainers

```bash
# Install dependencies
npm install

# Development mode
npm run dev

# Build library
npm run build-lib

# Type checking
npm run type-check

# Linting
npm run lint
```

### Publishing Updates
```bash
# Increment version
npm version patch  # or minor/major

# Build and publish
npm run build-lib
npm publish
```

## 🐛 Troubleshooting

### Common Issues

**"OpenAI API key not provided"**
- Ensure your API key is valid and starts with `sk-`
- Check environment variables are loaded correctly

**"Microphone access denied"**  
- Grant microphone permissions in browser
- Use HTTPS in production for mic access

**"Package not found"**
- Verify `.npmrc` configuration
- Ensure you have access to GitHub Packages

**Styling conflicts**
- Import the component's CSS after your base styles
- Ensure Tailwind CSS is configured properly

## 📄 License

MIT License - Internal use only.

## 🤝 Support

For issues and feature requests, please contact the development team or create an issue in the repository.

---

Built with ❤️ by Greatify team.