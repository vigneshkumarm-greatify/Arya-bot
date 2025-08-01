# @vigneshkumarm-greatify/arya-chatbot

AI chatbot React component with built-in OpenAI integration, voice messages, and modern UI design. Perfect for internal projects requiring sophisticated chat functionality.

## ✨ Features

- 🤖 **Built-in OpenAI Integration** - Direct API integration with GPT-4
- 🎤 **Voice Messages** - Record, preview, and send voice messages with Whisper transcription
- 🎨 **Fully Customizable** - Colors, gradients, icons, sizing, and branding
- 📱 **Responsive UI** - Works on desktop and mobile devices
- 🚀 **TypeScript Support** - Full type safety and IntelliSense
- 🔄 **Real-time Chat** - Smooth typing animations and loading states
- 🎯 **Context-Aware** - Support for exam, support, and general contexts
- 🎛️ **Feature Toggles** - Enable/disable voice, dragging, minimize, etc.
- 🏗️ **Custom Components** - Replace header, footer, messages, and input areas
- 🎪 **Multiple Themes** - Light, dark, and auto theme support
- 📍 **Flexible Positioning** - Draggable with position callbacks
- ⌨️ **Keyboard Shortcuts** - ESC to close, Enter to send
- 🏷️ **White Label Ready** - Custom branding and logo support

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

#### Core Props
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `onClose` | `() => void` | ✅ | - | Callback when chat is closed |
| `openaiApiKey` | `string` | ✅ | - | OpenAI API key for GPT integration |
| `title` | `string` | ❌ | "Arya AI Assistant" | Chat window title |
| `subtitle` | `string` | ❌ | "Online • Ready to help" | Chat window subtitle |
| `chatContext` | `"general" \| "liveexam" \| "support"` | ❌ | "general" | Chat context for behavior |
| `placeholder` | `string` | ❌ | "Type a message..." | Input placeholder text |

#### Visual Customization
| Prop | Type | Description |
|------|------|-------------|
| `colors` | `ChatColors` | Custom color scheme (primary, secondary, etc.) |
| `gradients` | `ChatGradients` | Custom gradients (header, buttons, messages) |
| `icons` | `ChatIcons` | Custom icons (close, send, microphone, etc.) |
| `sizing` | `ChatSizing` | Custom dimensions (width, height, borderRadius) |
| `branding` | `ChatBranding` | Logo, brand name, footer text |
| `position` | `ChatPosition` | Initial position and placement |

#### Feature Controls
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `enableVoice` | `boolean` | `true` | Enable voice recording |
| `enableDragging` | `boolean` | `true` | Allow window dragging |
| `enableMinimize` | `boolean` | `false` | Show minimize button |
| `showNewChatButton` | `boolean` | `true` | Show new chat button |
| `showTimestamps` | `boolean` | `false` | Show message timestamps |
| `showTypingIndicator` | `boolean` | `true` | Show typing animation |
| `showBranding` | `boolean` | `true` | Show footer branding |

#### Behavior Controls
| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `autoFocus` | `boolean` | `true` | Auto-focus input on open |
| `closeOnEscape` | `boolean` | `true` | Close on ESC key |
| `savePosition` | `boolean` | `false` | Remember window position |
| `maxMessages` | `number` | `100` | Maximum message history |
| `typingSpeed` | `number` | `50` | Typing animation speed (ms) |

#### Custom Components
| Prop | Type | Description |
|------|------|-------------|
| `customHeader` | `React.ReactElement` | Replace entire header |
| `customFooter` | `React.ReactElement` | Custom footer content |
| `customMessageBubble` | `(message: Message) => React.ReactElement` | Custom message renderer |
| `customInputArea` | `React.ReactElement` | Replace input area |

#### Styling Classes
| Prop | Type | Description |
|------|------|-------------|
| `className` | `string` | Main container class |
| `headerClassName` | `string` | Header container class |
| `bodyClassName` | `string` | Message area class |
| `inputClassName` | `string` | Input form class |
| `buttonClassName` | `string` | Button elements class |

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

### Full Customization Example
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-api-key"
  title="Custom AI Assistant"
  subtitle="Powered by Your Company"
  placeholder="Ask me anything..."
  
  // Custom colors
  colors={{
    primary: '#007bff',
    secondary: '#6c757d',
    accent: '#ffc107',
    background: '#f8f9fa',
    text: '#212529'
  }}
  
  // Custom gradients
  gradients={{
    header: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
    button: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)'
  }}
  
  // Custom sizing
  sizing={{
    width: 400,
    height: '80vh',
    borderRadius: '16px',
    fontSize: '16px'
  }}
  
  // Custom branding
  branding={{
    logo: '/your-logo.png',
    brandName: 'Your Company AI',
    footerText: 'Powered by Your Company © 2025'
  }}
  
  // Feature controls
  enableVoice={true}
  enableDragging={true}
  showNewChatButton={true}
  showBranding={true}
  
  // Behavior
  autoFocus={true}
  closeOnEscape={true}
  maxMessages={50}
  
  // Callbacks
  onPositionChange={(pos) => console.log('New position:', pos)}
  onError={(error) => console.error('Chat error:', error)}
/>
```

### Icon Customization
```jsx
import { 
  XMarkIcon, 
  PaperAirplaneIcon, 
  MicrophoneIcon 
} from '@heroicons/react/24/outline';

<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-api-key"
  icons={{
    close: <XMarkIcon className="h-5 w-5" />,
    send: <PaperAirplaneIcon className="h-4 w-4" />,
    microphone: <MicrophoneIcon className="h-4 w-4" />,
    // Or use image URLs
    assistant: '/custom-assistant-icon.svg'
  }}
/>
```

### Custom Components
```jsx
const CustomHeader = () => (
  <div className="flex items-center justify-between p-4 bg-blue-600 text-white">
    <h3>My Custom Chat</h3>
    <button onClick={() => setShowChat(false)}>×</button>
  </div>
);

const CustomFooter = () => (
  <div className="text-center p-2 text-xs text-gray-500">
    © 2025 Your Company - AI Assistant
  </div>
);

<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-api-key"
  customHeader={<CustomHeader />}
  customFooter={<CustomFooter />}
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