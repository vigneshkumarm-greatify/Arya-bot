# Arya Chatbot

An AI chatbot implementation with modern design and advanced functionality, built with React + TypeScript frontend and Node.js + Express backend.

## Features

- 🤖 **Built-in OpenAI Integration** - Direct API integration with GPT-4
- 🎤 **Voice Messages** - Record, preview, and send voice messages with Whisper transcription
- 🎨 **Fully Customizable** - Colors, gradients, icons, sizing, and branding
- 📱 **Responsive UI** - Works on desktop and mobile devices
- 🚀 **TypeScript Support** - Full type safety and IntelliSense
- 🔄 **Real-time Chat** - Smooth typing animations and loading states
- 🎯 **Context-Aware** - Support for exam, support, and general contexts
- 📊 **Multi-Source Context** - PDF, Website, API, Database, Document sources with props-based approach
- 📈 **Built-in Metrics** - Automatic cost tracking, token usage, and performance monitoring
- 🎛️ **Feature Toggles** - Enable/disable voice, dragging, minimize, etc.
- 🏗️ **Custom Components** - Replace header, footer, messages, and input areas
- 🎪 **Multiple Themes** - Light, dark, and auto theme support
- 📍 **Flexible Positioning** - Draggable with position callbacks
- ⌨️ **Keyboard Shortcuts** - ESC to close, Enter to send
- 🏷️ **White Label Ready** - Custom branding and logo support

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
echo "@greatify:registry=https://npm.pkg.github.com" >> .npmrc
echo "registry=https://registry.npmjs.org/" >> .npmrc
```

2. **Install the package**:
```bash
npm install @greatify/arya-chatbot
```

3. **Use in your React project**:
```jsx
import React, { useState } from 'react';
import { AIChat } from '@greatify/arya-chatbot';
import '@greatify/arya-chatbot/dist/style.css';

function App() {
  const [showChat, setShowChat] = useState(false);
  
  // Multi-source context example
  const sources = [
    {
      type: 'pdf',
      content: 'Product documentation content...',
      metadata: {
        title: 'User Manual',
        filename: 'manual.pdf'
      }
    },
    {
      type: 'api',
      content: JSON.stringify({ status: 'active', plan: 'premium' }),
      metadata: {
        source: 'User API',
        title: 'Account Status'
      }
    }
  ];
  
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
          
          // Multi-source context (Props-Based Approach)
          chatContext="limited"  // Only use provided sources
          sources={sources}
          
          // Metrics tracking (always enabled)
          organizationId="org_123"
          projectId="project_456"
          onMetrics={(metrics) => {
            console.log('Cost:', metrics.estimatedCost.total);
            console.log('Tokens:', metrics.totalTokens);
          }}
        />
      )}
    </div>
  );
}
```

## 📊 Multi-Source Context System

### Props-Based Approach (Recommended)

The chatbot now supports **multi-source context** using a simple props-based approach that's **90-95% more cost-effective** than training-based alternatives.

#### Context Modes

| Mode | Description | Use Case |
|------|-------------|----------|
| `limited` | **Only uses provided sources** - No general AI knowledge | Customer support with specific docs |
| `general` | **Sources + general knowledge** - Best of both worlds | Enhanced assistance with context |
| `liveexam` | **Exam tutoring mode** - Provides hints, not answers | Educational platforms |

#### Source Types Supported

```jsx
const sources = [
  {
    type: 'pdf',
    content: 'Document content from PDF...',
    metadata: {
      title: 'User Manual',
      filename: 'manual.pdf',
      page: 1
    }
  },
  {
    type: 'website',
    content: 'FAQ content from website...',
    metadata: {
      title: 'FAQ Page',
      url: 'https://example.com/faq'
    }
  },
  {
    type: 'api',
    content: JSON.stringify({ userId: '123', status: 'active' }),
    metadata: {
      source: 'User API',
      title: 'Account Status'
    }
  },
  {
    type: 'database',
    content: 'Database query results...',
    metadata: {
      source: 'Customer DB',
      title: 'Order History'
    }
  },
  {
    type: 'document',
    content: 'Internal documentation...',
    metadata: {
      title: 'Internal Docs',
      source: 'Knowledge Base'
    }
  }
];
```

#### Cost Comparison

| Approach | Monthly Cost (2,500 requests) | Pros | Cons |
|----------|-------------------------------|------|------|
| **Props-Based** ✅ | **$39-787** | Simple, flexible, cost-effective | Manual source management |
| Training-Based ❌ | $3,501+ | Automated | Expensive, complex setup |
| AI-Optimization ❌ | 31% more than Props | Dynamic | Pays twice for same sources |

### Real-World Implementation Examples

#### E-commerce Customer Support
```jsx
// Dynamic source loading based on customer
const [sources, setSources] = useState([]);

useEffect(() => {
  const loadCustomerContext = async () => {
    const [orders, account, support] = await Promise.all([
      api.getCustomerOrders(customerId),
      api.getCustomerAccount(customerId),
      api.getSupportTickets(customerId)
    ]);
    
    setSources([
      {
        type: 'api',
        content: JSON.stringify(orders),
        metadata: { source: 'Orders API', title: 'Purchase History' }
      },
      {
        type: 'database',
        content: JSON.stringify(account),
        metadata: { source: 'Account DB', title: 'Account Info' }
      },
      {
        type: 'api',
        content: JSON.stringify(support),
        metadata: { source: 'Support API', title: 'Support History' }
      }
    ]);
  };
  
  loadCustomerContext();
}, [customerId]);

return (
  <AIChat
    onClose={() => setShowChat(false)}
    chatContext="limited"  // Only use customer-specific sources
    sources={sources}
    title="Customer Support"
    organizationId="ecommerce_inc"
    projectId="customer_support"
  />
);
```

#### Technical Documentation Assistant
```jsx
const docSources = [
  {
    type: 'document',
    content: 'API Authentication: Use Bearer tokens...',
    metadata: { title: 'API Docs', source: 'Developer Portal' }
  },
  {
    type: 'website',
    content: 'Troubleshooting common integration issues...',
    metadata: { title: 'Troubleshooting', url: 'https://docs.example.com' }
  },
  {
    type: 'pdf',
    content: 'Advanced configuration settings...',
    metadata: { title: 'Advanced Guide', filename: 'advanced.pdf' }
  }
];

<AIChat
  onClose={() => setShowChat(false)}
  chatContext="general"  // Allow general knowledge + docs
  sources={docSources}
  title="Developer Assistant"
  onMetrics={(metrics) => {
    // Track API documentation usage
    analytics.track('docs_ai_usage', {
      cost: metrics.estimatedCost.total,
      sources_used: metrics.sourceUtilization.sourcesReferencedInResponse
    });
  }}
/>
```

### Built-in Metrics Tracking

Metrics are **always enabled** and provide comprehensive insights:

```jsx
<AIChat
  onMetrics={(metrics) => {
    console.log('📊 Request Metrics:', {
      cost: metrics.estimatedCost.total,           // Total cost: $0.0845
      tokens: metrics.totalTokens,                 // Total tokens: 2750
      latency: metrics.latency.total,              // Response time: 1250ms
      utilization: metrics.sourceUtilization.utilizationRate  // 66.7% of sources used
    });
    
    // Cost alerts
    if (metrics.estimatedCost.total > 0.50) {
      alert(`High cost request: $${metrics.estimatedCost.total.toFixed(4)}`);
    }
    
    // Send to your analytics
    analytics.track('chatbot_request', metrics);
  }}
/>
```

## 💡 Customization Examples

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

### Package Props

#### Core Props
| Prop | Type | Required | Default | Description |
|------|------|----------|---------|-------------|
| `onClose` | `() => void` | ✅ | - | Callback when chat is closed |
| `openaiApiKey` | `string` | ✅ | - | OpenAI API key for GPT integration |
| `title` | `string` | ❌ | "Arya AI Assistant" | Chat window title |
| `subtitle` | `string` | ❌ | "Online • Ready to help" | Chat window subtitle |
| `chatContext` | `"general" \| "limited" \| "liveexam"` | ❌ | "general" | Chat context mode |
| `placeholder` | `string` | ❌ | "Type a message..." | Input placeholder text |
| `sources` | `SourceItem[]` | ❌ | `[]` | Multi-source context data |
| `organizationId` | `string` | ❌ | - | Organization ID for metrics |
| `projectId` | `string` | ❌ | - | Project ID for metrics |
| `onMetrics` | `(metrics) => void` | ❌ | - | Metrics callback (always enabled) |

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

**Text Message with Multi-Source Context:**
```json
{
  "message": "Your question here",
  "chat_context": "limited|general|liveexam",
  "chat_context_content": "Additional context info",
  "message_history": [],
  "sources": [
    {
      "type": "pdf",
      "content": "Document content...",
      "metadata": {
        "title": "User Manual",
        "filename": "manual.pdf"
      }
    }
  ],
  "organization_id": "org_123",
  "project_id": "project_456"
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