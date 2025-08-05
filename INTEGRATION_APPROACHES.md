# Arya Chatbot Integration Approaches

A comprehensive guide to integrating the Arya AI Chatbot across different frameworks and technologies.

## Table of Contents

1. [Overview](#overview)
2. [Integration Methods Comparison](#integration-methods-comparison)
3. [React Component Integration](#react-component-integration)
4. [Web Component Universal Integration](#web-component-universal-integration)
5. [Framework-Specific Integrations](#framework-specific-integrations)
6. [Server-Side Integrations](#server-side-integrations)
7. [CDN Widget Approach](#cdn-widget-approach)
8. [Hybrid Implementation Strategy](#hybrid-implementation-strategy)
9. [Pros & Cons Analysis](#pros--cons-analysis)
10. [Recommendations by Use Case](#recommendations-by-use-case)
11. [Migration Guide](#migration-guide)
12. [Troubleshooting](#troubleshooting)

---

## Overview

The Arya Chatbot can be integrated into any web application using multiple approaches. Each method is designed for different use cases and developer preferences:

### Available Integration Methods

1. **React Component** - Native React component for React applications
2. **Web Component** - Universal custom element that works in any framework
3. **Framework Wrappers** - Enhanced developer experience for specific frameworks
4. **CDN Widget** - Simple script inclusion for any website
5. **Server-Side** - Backend integration for PHP, Python, Ruby, etc.

### Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    Core Chat Logic                          │
│         (AI Integration, Voice, UI Components)             │
└─────────────────────────────────────────────────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
┌───────▼─────┐       ┌────────▼────────┐    ┌───────▼──────┐
│   React     │       │ Web Component   │    │   CDN        │
│ Component   │       │ (Universal)     │    │ Widget       │
│             │       │                 │    │              │
└─────────────┘       └─────────────────┘    └──────────────┘
        │                      │                      │
        ▼                      ▼                      ▼
┌─────────────┐       ┌─────────────────┐    ┌──────────────┐
│React Apps   │       │Any Framework    │    │Any Website   │
│             │       │Vue, Angular,    │    │PHP, Python,  │
│             │       │Svelte, etc.     │    │Static HTML   │
└─────────────┘       └─────────────────┘    └──────────────┘
```

---

## Integration Methods Comparison

| Method | Compatibility | Developer Experience | Bundle Size | TypeScript | Maintenance |
|--------|---------------|---------------------|-------------|------------|-------------|
| **React Component** | React Only | 🟢 Excellent | 🟢 Optimized | 🟢 Full | 🟢 Easy |
| **Web Component** | Universal | 🟡 Good | 🟡 Larger | 🟡 Limited | 🟡 Medium |
| **Framework Wrappers** | Per Framework | 🟢 Excellent | 🟡 Medium | 🟢 Good | 🟡 Medium |
| **CDN Widget** | Universal | 🟡 Good | 🟡 Full Bundle | ❌ None | 🟢 Easy |
| **Server-Side** | Universal | 🟡 Basic | 🟢 Minimal | ❌ None | 🟢 Easy |

**Legend:** 🟢 Excellent | 🟡 Good | ❌ Limited

---

## React Component Integration

### Installation

```bash
# Install from GitHub Packages
npm install @greatify/arya-chatbot

# Ensure .npmrc is configured
echo "@vigneshkumarm-greatify:registry=https://npm.pkg.github.com" >> .npmrc
```

### Basic Usage

```jsx
import React, { useState } from 'react';
import { AIChat } from '@greatify/arya-chatbot';

function App() {
  const [showChat, setShowChat] = useState(false);
  
  return (
    <div>
      <button onClick={() => setShowChat(true)}>
        Open AI Chat
      </button>
      
      {showChat && (
        <AIChat 
          onClose={() => setShowChat(false)}
          openaiApiKey="your-openai-key"
          title="AI Assistant"
        />
      )}
    </div>
  );
}

export default App;
```

### Advanced Configuration

```jsx
import React, { useState } from 'react';
import { AIChat } from '@greatify/arya-chatbot';

function AdvancedChatExample() {
  const [showChat, setShowChat] = useState(false);
  const [chatPosition, setChatPosition] = useState({ x: 100, y: 100 });
  
  return (
    <div>
      <button onClick={() => setShowChat(true)}>
        Open Advanced Chat
      </button>
      
      {showChat && (
        <AIChat 
          // Core Configuration
          onClose={() => setShowChat(false)}
          openaiApiKey="your-openai-key"
          title="Advanced AI Assistant"
          subtitle="Powered by GPT-4"
          
          // Context Configuration
          chatContext="support"
          chatContextContent={JSON.stringify({
            userId: '12345',
            department: 'technical-support',
            priority: 'high'
          })}
          
          // Visual Customization
          colors={{
            primary: '#007bff',
            secondary: '#6c757d',
            accent: '#28a745',
            background: '#f8f9fa',
            surface: '#ffffff'
          }}
          
          gradients={{
            header: 'linear-gradient(135deg, #007bff 0%, #0056b3 100%)',
            button: 'linear-gradient(135deg, #28a745 0%, #20c997 100%)'
          }}
          
          sizing={{
            width: 450,
            height: '80vh',
            maxWidth: '95vw',
            maxHeight: '90vh',
            borderRadius: '16px'
          }}
          
          // Branding
          branding={{
            logo: '/your-logo.png',
            brandName: 'Your Company',
            footerText: '© 2024 Your Company. All rights reserved.'
          }}
          
          // Position
          position={chatPosition}
          onPositionChange={setChatPosition}
          
          // Feature Controls
          enableVoice={true}
          enableDragging={true}
          enableMinimize={true}
          showNewChatButton={true}
          showTimestamps={true}
          showBranding={true}
          
          // Behavior
          autoFocus={true}
          closeOnEscape={true}
          maxMessages={50}
          typingSpeed={30}
          
          // Event Handlers
          onMessage={(message) => {
            console.log('New message:', message);
            // Send to analytics, etc.
          }}
          
          onError={(error) => {
            console.error('Chat error:', error);
            // Handle errors
          }}
          
          onMinimize={() => {
            console.log('Chat minimized');
          }}
          
          // Custom Components
          customHeader={
            <div className="flex items-center justify-between p-4 bg-blue-600 text-white">
              <h3>Custom Support Chat</h3>
              <button onClick={() => setShowChat(false)}>×</button>
            </div>
          }
          
          customFooter={
            <div className="text-center p-2 text-xs text-gray-500">
              Need help? Contact support@yourcompany.com
            </div>
          }
          
          // Styling
          className="custom-chat-wrapper"
          headerClassName="custom-header"
          bodyClassName="custom-body"
          inputClassName="custom-input"
        />
      )}
    </div>
  );
}
```

### TypeScript Support

```typescript
import React, { useState } from 'react';
import { AIChat, AIChatProps, Message, ChatResponse } from '@greatify/arya-chatbot';

interface ChatWrapperProps {
  userId: string;
  department: string;
}

const ChatWrapper: React.FC<ChatWrapperProps> = ({ userId, department }) => {
  const [showChat, setShowChat] = useState(false);
  
  const handleMessage = (message: Message) => {
    console.log('Received message:', message);
  };
  
  const handleError = (error: Error) => {
    console.error('Chat error:', error);
  };
  
  const chatProps: AIChatProps = {
    onClose: () => setShowChat(false),
    openaiApiKey: process.env.REACT_APP_OPENAI_KEY!,
    title: 'Support Chat',
    chatContext: 'support',
    chatContextContent: JSON.stringify({ userId, department }),
    onMessage: handleMessage,
    onError: handleError,
    enableVoice: true,
    enableDragging: true
  };
  
  return (
    <div>
      <button onClick={() => setShowChat(true)}>
        Open Support Chat
      </button>
      
      {showChat && <AIChat {...chatProps} />}
    </div>
  );
};
```

---

## Web Component Universal Integration

### What is a Web Component?

Web Components are a set of web platform APIs that allow you to create new custom, reusable, encapsulated HTML tags to use in web pages and web apps.

### Basic Implementation

```html
<!DOCTYPE html>
<html>
<head>
    <title>Universal Chat Integration</title>
    <!-- Include the Web Component -->
    <script src="https://cdn.yoursite.com/arya-chatbot-wc.js"></script>
</head>
<body>
    <h1>My Website</h1>
    
    <!-- Use like any HTML element -->
    <arya-chatbot 
        api-key="your-openai-key"
        title="AI Assistant"
        position='{"x": 100, "y": 100}'
        colors='{"primary": "#007bff", "secondary": "#6c757d"}'
        enable-voice="true"
        enable-dragging="true">
    </arya-chatbot>
    
    <!-- JavaScript API -->
    <script>
        const chat = document.querySelector('arya-chatbot');
        
        // Event listeners
        chat.addEventListener('arya-message', (e) => {
            console.log('New message:', e.detail);
        });
        
        chat.addEventListener('arya-close', (e) => {
            console.log('Chat closed');
        });
        
        chat.addEventListener('arya-error', (e) => {
            console.error('Chat error:', e.detail);
        });
        
        // Programmatic control
        function openChat() {
            chat.open();
        }
        
        function sendMessage(text) {
            chat.sendMessage(text);
        }
        
        function updateConfig(newConfig) {
            chat.updateConfig(newConfig);
        }
    </script>
    
    <button onclick="openChat()">Open Chat</button>
    <button onclick="sendMessage('Hello!')">Send Hello</button>
</body>
</html>
```

### Dynamic Creation

```javascript
// Create chat element programmatically
function createChat(config) {
    const chat = document.createElement('arya-chatbot');
    
    // Set attributes
    Object.entries(config).forEach(([key, value]) => {
        if (typeof value === 'object') {
            chat.setAttribute(key, JSON.stringify(value));
        } else {
            chat.setAttribute(key, value.toString());
        }
    });
    
    // Add event listeners
    chat.addEventListener('arya-message', (e) => {
        console.log('Message:', e.detail);
    });
    
    chat.addEventListener('arya-close', () => {
        document.body.removeChild(chat);
    });
    
    // Add to page
    document.body.appendChild(chat);
    
    return chat;
}

// Usage
const chatConfig = {
    'api-key': 'your-key',
    title: 'Support Chat',
    colors: { primary: '#007bff' },
    'enable-voice': true
};

const chat = createChat(chatConfig);
```

---

## Framework-Specific Integrations

### Vue.js Integration

```vue
<template>
  <div>
    <h1>My Vue App</h1>
    <button @click="toggleChat">
      {{ showChat ? 'Close Chat' : 'Open Chat' }}
    </button>
    
    <!-- Web Component works excellently in Vue -->
    <arya-chatbot 
      v-if="showChat"
      :api-key="apiKey"
      :title="chatTitle"
      :colors="colorsJson"
      :position="positionJson"
      :enable-voice="enableVoice"
      :enable-dragging="enableDragging"
      @arya-message="handleMessage"
      @arya-close="handleClose"
      @arya-error="handleError"
      @arya-position-change="handlePositionChange"
    />
  </div>
</template>

<script>
export default {
  name: 'ChatApp',
  data() {
    return {
      showChat: false,
      apiKey: 'your-openai-key',
      chatTitle: 'Vue AI Assistant',
      colors: {
        primary: '#42b883',
        secondary: '#35495e'
      },
      position: { x: 100, y: 100 },
      enableVoice: true,
      enableDragging: true
    };
  },
  computed: {
    colorsJson() {
      return JSON.stringify(this.colors);
    },
    positionJson() {
      return JSON.stringify(this.position);
    }
  },
  methods: {
    toggleChat() {
      this.showChat = !this.showChat;
    },
    
    handleMessage(event) {
      console.log('New message:', event.detail);
      // Handle message in your Vue app
    },
    
    handleClose() {
      this.showChat = false;
    },
    
    handleError(event) {
      console.error('Chat error:', event.detail);
      this.$toast.error('Chat error occurred');
    },
    
    handlePositionChange(event) {
      this.position = event.detail;
      // Save position to localStorage, etc.
      localStorage.setItem('chatPosition', JSON.stringify(this.position));
    }
  },
  
  mounted() {
    // Load saved position
    const savedPosition = localStorage.getItem('chatPosition');
    if (savedPosition) {
      this.position = JSON.parse(savedPosition);
    }
  }
};
</script>

<style scoped>
/* Your Vue component styles */
</style>
```

### Angular Integration

```typescript
// app.module.ts
import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { ChatComponent } from './chat.component';

@NgModule({
  declarations: [AppComponent, ChatComponent],
  imports: [BrowserModule],
  providers: [],
  bootstrap: [AppComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA] // Enable custom elements
})
export class AppModule { }

// chat.component.ts
import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';

interface ChatConfig {
  apiKey: string;
  title: string;
  colors: any;
  position: any;
  enableVoice: boolean;
  enableDragging: boolean;
}

@Component({
  selector: 'app-chat',
  template: `
    <div>
      <h1>My Angular App</h1>
      <button (click)="toggleChat()">
        {{ showChat ? 'Close Chat' : 'Open Chat' }}
      </button>
      
      <arya-chatbot 
        #chatElement
        *ngIf="showChat"
        [attr.api-key]="config.apiKey"
        [attr.title]="config.title"
        [attr.colors]="config.colors | json"
        [attr.position]="config.position | json"
        [attr.enable-voice]="config.enableVoice"
        [attr.enable-dragging]="config.enableDragging">
      </arya-chatbot>
    </div>
  `
})
export class ChatComponent implements AfterViewInit, OnDestroy {
  @ViewChild('chatElement') chatElement!: ElementRef;
  
  showChat = false;
  
  config: ChatConfig = {
    apiKey: 'your-openai-key',
    title: 'Angular AI Assistant',
    colors: {
      primary: '#dd0031',
      secondary: '#c3002f'
    },
    position: { x: 100, y: 100 },
    enableVoice: true,
    enableDragging: true
  };
  
  private eventListeners: Array<[string, EventListener]> = [];
  
  ngAfterViewInit() {
    if (this.chatElement?.nativeElement) {
      this.setupEventListeners();
    }
  }
  
  ngOnDestroy() {
    this.removeEventListeners();
  }
  
  toggleChat() {
    this.showChat = !this.showChat;
    
    if (this.showChat) {
      // Setup listeners after the element is created
      setTimeout(() => {
        if (this.chatElement?.nativeElement) {
          this.setupEventListeners();
        }
      }, 0);
    }
  }
  
  private setupEventListeners() {
    const element = this.chatElement.nativeElement;
    
    const messageHandler = (e: any) => {
      console.log('New message:', e.detail);
    };
    
    const closeHandler = () => {
      this.showChat = false;
    };
    
    const errorHandler = (e: any) => {
      console.error('Chat error:', e.detail);
    };
    
    const positionHandler = (e: any) => {
      this.config.position = e.detail;
      localStorage.setItem('chatPosition', JSON.stringify(this.config.position));
    };
    
    // Add event listeners
    element.addEventListener('arya-message', messageHandler);
    element.addEventListener('arya-close', closeHandler);
    element.addEventListener('arya-error', errorHandler);
    element.addEventListener('arya-position-change', positionHandler);
    
    // Store for cleanup
    this.eventListeners = [
      ['arya-message', messageHandler],
      ['arya-close', closeHandler],
      ['arya-error', errorHandler],
      ['arya-position-change', positionHandler]
    ];
  }
  
  private removeEventListeners() {
    if (this.chatElement?.nativeElement) {
      const element = this.chatElement.nativeElement;
      this.eventListeners.forEach(([event, handler]) => {
        element.removeEventListener(event, handler);
      });
    }
  }
}
```

### Svelte Integration

```svelte
<!-- Chat.svelte -->
<script>
  import { onMount, onDestroy } from 'svelte';
  
  // Props
  export let apiKey = 'your-openai-key';
  export let title = 'Svelte AI Assistant';
  export let colors = { primary: '#ff3e00', secondary: '#40b3ff' };
  export let position = { x: 100, y: 100 };
  export let enableVoice = true;
  export let enableDragging = true;
  
  // State
  let showChat = false;
  let chatElement;
  let eventListeners = [];
  
  // Reactive statements
  $: colorsJson = JSON.stringify(colors);
  $: positionJson = JSON.stringify(position);
  
  // Functions
  function toggleChat() {
    showChat = !showChat;
    
    if (showChat) {
      // Setup listeners after element is created
      setTimeout(setupEventListeners, 0);
    }
  }
  
  function setupEventListeners() {
    if (!chatElement) return;
    
    const messageHandler = (e) => {
      console.log('New message:', e.detail);
      // Dispatch custom Svelte event
      dispatch('message', e.detail);
    };
    
    const closeHandler = () => {
      showChat = false;
      dispatch('close');
    };
    
    const errorHandler = (e) => {
      console.error('Chat error:', e.detail);
      dispatch('error', e.detail);
    };
    
    const positionHandler = (e) => {
      position = e.detail;
      localStorage.setItem('chatPosition', JSON.stringify(position));
      dispatch('positionChange', e.detail);
    };
    
    // Add event listeners
    chatElement.addEventListener('arya-message', messageHandler);
    chatElement.addEventListener('arya-close', closeHandler);
    chatElement.addEventListener('arya-error', errorHandler);
    chatElement.addEventListener('arya-position-change', positionHandler);
    
    // Store for cleanup
    eventListeners = [
      ['arya-message', messageHandler],
      ['arya-close', closeHandler],
      ['arya-error', errorHandler],
      ['arya-position-change', positionHandler]
    ];
  }
  
  function removeEventListeners() {
    if (chatElement) {
      eventListeners.forEach(([event, handler]) => {
        chatElement.removeEventListener(event, handler);
      });
    }
  }
  
  onMount(() => {
    // Load saved position
    const savedPosition = localStorage.getItem('chatPosition');
    if (savedPosition) {
      position = JSON.parse(savedPosition);
    }
  });
  
  onDestroy(() => {
    removeEventListeners();
  });
  
  // Event dispatcher for parent component
  import { createEventDispatcher } from 'svelte';
  const dispatch = createEventDispatcher();
</script>

<div>
  <h1>My Svelte App</h1>
  <button on:click={toggleChat}>
    {showChat ? 'Close Chat' : 'Open Chat'}
  </button>
  
  {#if showChat}
    <arya-chatbot 
      bind:this={chatElement}
      api-key={apiKey}
      {title}
      colors={colorsJson}
      position={positionJson}
      enable-voice={enableVoice}
      enable-dragging={enableDragging}
    />
  {/if}
</div>

<!-- Usage in parent component -->
<script>
  import Chat from './Chat.svelte';
  
  function handleMessage(event) {
    console.log('Chat message:', event.detail);
  }
  
  function handleError(event) {
    console.error('Chat error:', event.detail);
  }
</script>

<Chat 
  apiKey="your-key"
  title="My Custom Chat"
  on:message={handleMessage}
  on:error={handleError}
  on:close={() => console.log('Chat closed')}
/>
```

---

## Server-Side Integrations

### PHP Integration

#### Basic PHP Helper Class

```php
<?php
// AryaChatbot.php
class AryaChatbot {
    private $defaultConfig = [
        'title' => 'AI Assistant',
        'enable-voice' => 'true',
        'enable-dragging' => 'true',
        'colors' => '{"primary": "#007bff", "secondary": "#6c757d"}',
        'position' => '{"x": 100, "y": 100}'
    ];
    
    public static function render($config = []) {
        $instance = new self();
        return $instance->generateHtml($config);
    }
    
    public static function script($cdnUrl = '/assets/arya-chatbot-wc.js') {
        return "<script src=\"{$cdnUrl}\"></script>";
    }
    
    private function generateHtml($config) {
        $finalConfig = array_merge($this->defaultConfig, $config);
        
        // Ensure API key is set
        if (!isset($finalConfig['api-key'])) {
            throw new Exception('API key is required for Arya Chatbot');
        }
        
        $attributes = [];
        foreach ($finalConfig as $key => $value) {
            if (is_array($value) || is_object($value)) {
                $value = json_encode($value);
            }
            $attributes[] = htmlspecialchars($key) . '="' . htmlspecialchars($value) . '"';
        }
        
        return '<arya-chatbot ' . implode(' ', $attributes) . '></arya-chatbot>';
    }
    
    public static function widget($config = []) {
        $script = self::script();
        $chatbot = self::render($config);
        
        return $script . "\n" . $chatbot;
    }
}
?>
```

#### Laravel Integration

```php
<?php
// Laravel Service Provider - app/Providers/AryaChatbotServiceProvider.php
namespace App\Providers;

use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Facades\Blade;

class AryaChatbotServiceProvider extends ServiceProvider {
    public function boot() {
        // Register Blade directive
        Blade::directive('aryachat', function ($expression) {
            return "<?php echo app('arya-chatbot')->render($expression); ?>";
        });
        
        // Register Blade component
        Blade::component('arya-chatbot', \App\View\Components\AryaChatbot::class);
    }
    
    public function register() {
        $this->app->singleton('arya-chatbot', function ($app) {
            return new \App\Services\AryaChatbotService();
        });
    }
}

// Laravel Service - app/Services/AryaChatbotService.php
namespace App\Services;

class AryaChatbotService {
    public function render($config = []) {
        $defaultConfig = [
            'api-key' => config('services.arya.api_key'),
            'title' => config('app.name') . ' Assistant',
            'user-id' => auth()->id(),
            'colors' => json_encode([
                'primary' => config('theme.primary_color', '#007bff')
            ])
        ];
        
        $finalConfig = array_merge($defaultConfig, $config);
        
        $attributes = collect($finalConfig)->map(function ($value, $key) {
            if (is_array($value) || is_object($value)) {
                $value = json_encode($value);
            }
            return htmlspecialchars($key) . '="' . htmlspecialchars($value) . '"';
        })->implode(' ');
        
        return '<arya-chatbot ' . $attributes . '></arya-chatbot>';
    }
}

// Laravel Blade Component - app/View/Components/AryaChatbot.php
namespace App\View\Components;

use Illuminate\View\Component;

class AryaChatbot extends Component {
    public $apiKey;
    public $title;
    public $userId;
    public $context;
    public $colors;
    
    public function __construct(
        $apiKey = null,
        $title = null,
        $userId = null,
        $context = 'general',
        $colors = null
    ) {
        $this->apiKey = $apiKey ?? config('services.arya.api_key');
        $this->title = $title ?? config('app.name') . ' Assistant';
        $this->userId = $userId ?? auth()->id();
        $this->context = $context;
        $this->colors = $colors ?? ['primary' => '#007bff'];
    }
    
    public function render() {
        return view('components.arya-chatbot');
    }
}
```

#### Laravel Usage

```php
<?php
// In your Laravel controller
class HomeController extends Controller {
    public function index() {
        return view('home', [
            'chatConfig' => [
                'title' => 'Support Chat',
                'context' => 'support',
                'user-id' => auth()->id(),
                'colors' => json_encode([
                    'primary' => '#28a745',
                    'secondary' => '#17a2b8'
                ])
            ]
        ]);
    }
}
?>
```

```html
<!-- resources/views/home.blade.php -->
@extends('layouts.app')

@section('content')
<div class="container">
    <h1>Welcome to {{ config('app.name') }}</h1>
    
    <!-- Method 1: Using service -->
    {!! app('arya-chatbot')->render($chatConfig) !!}
    
    <!-- Method 2: Using directive -->
    @aryachat($chatConfig)
    
    <!-- Method 3: Using component -->
    <x-arya-chatbot 
        :title="'Custom Support Chat'"
        :context="'support'"
        :colors="['primary' => '#28a745']"
    />
</div>
@endsection

@push('scripts')
<script src="{{ asset('js/arya-chatbot-wc.js') }}"></script>
@endpush

<!-- resources/views/components/arya-chatbot.blade.php -->
<arya-chatbot 
    api-key="{{ $apiKey }}"
    title="{{ $title }}"
    user-id="{{ $userId }}"
    context="{{ $context }}"
    colors="{{ json_encode($colors) }}">
</arya-chatbot>
```

### Python/Django Integration

```python
# Django Template Tag - templatetags/arya_chat.py
from django import template
from django.conf import settings
from django.utils.safestring import mark_safe
import json

register = template.Library()

@register.simple_tag(takes_context=True)
def arya_chatbot(context, **kwargs):
    """
    Render Arya Chatbot with configuration
    Usage: {% arya_chatbot title="Support" context="support" %}
    """
    request = context['request']
    
    default_config = {
        'api-key': getattr(settings, 'ARYA_API_KEY', ''),
        'title': f"{settings.SITE_NAME} Assistant",
        'user-id': str(request.user.id) if request.user.is_authenticated else '',
        'colors': json.dumps({
            'primary': getattr(settings, 'THEME_PRIMARY_COLOR', '#007bff')
        })
    }
    
    # Merge with provided kwargs
    config = {**default_config, **kwargs}
    
    # Convert complex objects to JSON strings
    for key, value in config.items():
        if isinstance(value, (dict, list)):
            config[key] = json.dumps(value)
    
    # Generate attributes
    attributes = []
    for key, value in config.items():
        if value:  # Only add non-empty values
            attributes.append(f'{key}="{value}"')
    
    html = f'<arya-chatbot {" ".join(attributes)}></arya-chatbot>'
    return mark_safe(html)

@register.inclusion_tag('arya_chat/widget.html', takes_context=True)
def arya_chat_widget(context, **kwargs):
    """
    Include both script and chatbot element
    Usage: {% arya_chat_widget title="Support" %}
    """
    return {
        'config': kwargs,
        'ARYA_CDN_URL': getattr(settings, 'ARYA_CDN_URL', '/static/js/arya-chatbot-wc.js')
    }

# Django View Integration
from django.shortcuts import render
from django.contrib.auth.decorators import login_required

@login_required
def dashboard(request):
    chat_config = {
        'title': 'Dashboard Assistant',
        'context': 'dashboard',
        'context-content': json.dumps({
            'user_role': request.user.groups.first().name if request.user.groups.exists() else 'user',
            'last_login': request.user.last_login.isoformat() if request.user.last_login else None
        }),
        'colors': {
            'primary': '#28a745',
            'secondary': '#17a2b8'
        }
    }
    
    return render(request, 'dashboard.html', {
        'chat_config': chat_config
    })
```

```html
<!-- templates/arya_chat/widget.html -->
<script src="{{ ARYA_CDN_URL }}"></script>
{% load arya_chat %}
{% arya_chatbot config %}

<!-- templates/dashboard.html -->
{% extends 'base.html' %}
{% load arya_chat %}

{% block content %}
<div class="dashboard">
    <h1>Dashboard</h1>
    
    <!-- Using template tag -->
    {% arya_chatbot title="Dashboard Assistant" context="dashboard" %}
    
    <!-- Using inclusion tag -->
    {% arya_chat_widget title="Support Chat" enable-voice="true" %}
</div>
{% endblock %}

<!-- settings.py -->
ARYA_API_KEY = 'your-openai-key'
ARYA_CDN_URL = 'https://cdn.yoursite.com/arya-chatbot-wc.js'
SITE_NAME = 'Your Site'
THEME_PRIMARY_COLOR = '#007bff'
```

### Ruby on Rails Integration

```ruby
# app/helpers/arya_chatbot_helper.rb
module AryaChatbotHelper
  def arya_chatbot(options = {})
    default_options = {
      'api-key' => Rails.application.credentials.arya_api_key,
      'title' => "#{Rails.application.class.module_parent_name} Assistant",
      'user-id' => current_user&.id,
      'colors' => { primary: '#007bff' }.to_json
    }
    
    final_options = default_options.merge(options.stringify_keys)
    
    # Convert complex objects to JSON
    final_options.each do |key, value|
      if value.is_a?(Hash) || value.is_a?(Array)
        final_options[key] = value.to_json
      end
    end
    
    attributes = final_options.map do |key, value|
      next if value.blank?
      "#{key}=\"#{html_escape(value)}\""
    end.compact.join(' ')
    
    content_tag('arya-chatbot', '', attributes.html_safe, escape: false)
  end
  
  def arya_chatbot_script(cdn_url = asset_path('arya-chatbot-wc.js'))
    javascript_include_tag(cdn_url)
  end
  
  def arya_chat_widget(options = {})
    arya_chatbot_script + arya_chatbot(options)
  end
end

# app/controllers/application_controller.rb
class ApplicationController < ActionController::Base
  before_action :set_chat_config
  
  private
  
  def set_chat_config
    @chat_config = {
      'user-id' => current_user&.id,
      'colors' => {
        primary: current_user&.theme_color || '#007bff'
      }
    }
  end
end

# app/controllers/dashboard_controller.rb
class DashboardController < ApplicationController
  def index
    @chat_config.merge!({
      'title' => 'Dashboard Assistant',
      'context' => 'dashboard',
      'context-content' => {
        user_role: current_user.role,
        department: current_user.department
      }.to_json
    })
  end
end
```

```erb
<!-- app/views/layouts/application.html.erb -->
<!DOCTYPE html>
<html>
  <head>
    <title>Your App</title>
    <%= csrf_meta_tags %>
    <%= csp_meta_tag %>
    
    <%= arya_chatbot_script %>
  </head>

  <body>
    <%= yield %>
    
    <!-- Global chat widget -->
    <% if user_signed_in? %>
      <%= arya_chatbot(@chat_config) %>
    <% end %>
  </body>
</html>

<!-- app/views/dashboard/index.html.erb -->
<div class="dashboard">
  <h1>Dashboard</h1>
  
  <!-- Page-specific chat -->
  <%= arya_chatbot(
    title: 'Dashboard Help',
    context: 'dashboard',
    colors: { primary: '#28a745' }.to_json
  ) %>
</div>
```

---

## CDN Widget Approach

### Simple Integration

The CDN widget approach provides the easiest integration method, similar to popular chat services like Intercom or Crisp.

```html
<!DOCTYPE html>
<html>
<head>
    <title>My Website</title>
</head>
<body>
    <h1>Welcome to My Website</h1>
    
    <!-- One-line integration -->
    <script>
        window.AryaChatConfig = {
            apiKey: 'your-openai-key',
            title: 'AI Assistant',
            position: 'bottom-right',
            colors: {
                primary: '#007bff',
                secondary: '#6c757d'
            },
            enableVoice: true,
            autoOpen: false
        };
    </script>
    <script async src="https://cdn.yoursite.com/arya-widget.js"></script>
</body>
</html>
```

### Advanced CDN Configuration

```html
<script>
(function(w, d, s, c) {
    // Configuration
    w.AryaChatConfig = {
        // Core settings
        apiKey: 'your-openai-key',
        title: 'Support Assistant',
        subtitle: 'We\'re here to help',
        
        // Appearance
        position: 'bottom-right',
        colors: {
            primary: '#007bff',
            secondary: '#6c757d',
            accent: '#28a745'
        },
        
        // Features
        enableVoice: true,
        enableDragging: true,
        showBranding: false,
        
        // Behavior
        autoOpen: false,
        closeOnEscape: true,
        savePosition: true,
        
        // Context
        context: 'support',
        userId: getUserId(), // Your function
        
        // Events
        onReady: function() {
            console.log('Arya Chat is ready');
        },
        
        onMessage: function(message) {
            // Send to analytics
            gtag('event', 'chat_message', {
                'message_type': message.type,
                'user_id': getUserId()
            });
        },
        
        onClose: function() {
            console.log('Chat closed');
        }
    };
    
    // Dynamic loading
    var script = d.createElement(s);
    script.async = true;
    script.src = 'https://cdn.yoursite.com/arya-widget.js';
    script.onload = function() {
        if (w.AryaChat) {
            w.AryaChat.init(w.AryaChatConfig);
        }
    };
    
    var firstScript = d.getElementsByTagName(s)[0];
    firstScript.parentNode.insertBefore(script, firstScript);
    
    // Helper functions
    function getUserId() {
        // Get user ID from your app
        return window.currentUserId || localStorage.getItem('userId') || '';
    }
    
})(window, document, 'script');
</script>
```

### CDN Widget API

```javascript
// Global API available after widget loads
window.AryaChat = {
    // Initialize with config
    init: function(config) { /* ... */ },
    
    // Control methods
    open: function() { /* ... */ },
    close: function() { /* ... */ },
    toggle: function() { /* ... */ },
    minimize: function() { /* ... */ },
    
    // Messaging
    sendMessage: function(text) { /* ... */ },
    clearHistory: function() { /* ... */ },
    
    // Configuration
    updateConfig: function(newConfig) { /* ... */ },
    getConfig: function() { /* ... */ },
    
    // Events
    on: function(event, callback) { /* ... */ },
    off: function(event, callback) { /* ... */ },
    
    // State
    isOpen: function() { /* ... */ },
    isMinimized: function() { /* ... */ }
};

// Usage examples
window.AryaChat.on('ready', function() {
    console.log('Chat widget is ready');
});

window.AryaChat.on('message', function(data) {
    console.log('New message:', data);
});

// Programmatic control
document.getElementById('open-chat').onclick = function() {
    window.AryaChat.open();
};

document.getElementById('send-hello').onclick = function() {
    window.AryaChat.sendMessage('Hello from the website!');
};
```

---

## Hybrid Implementation Strategy

### The Complete Solution Architecture

The hybrid approach provides the best of all worlds by offering multiple integration methods from a single codebase:

```
┌─────────────────────────────────────────────────────────────┐
│                    Core Chat Engine                         │
│              (React Components + Logic)                     │
└─────────────────────────────────────────────────────────────┘
                               │
        ┌──────────────────────┼──────────────────────┐
        │                      │                      │
┌───────▼─────┐       ┌────────▼────────┐    ┌───────▼──────┐
│   React     │       │ Web Component   │    │   CDN        │
│   Package   │       │   (Stencil/Lit) │    │   Widget     │
│             │       │                 │    │              │
└─────────────┘       └─────────────────┘    └──────────────┘
        │                      │                      │
        ▼                      ▼                      ▼
┌─────────────┐       ┌─────────────────┐    ┌──────────────┐
│React Apps   │       │Vue, Angular,    │    │Any Website   │
│Next.js      │       │Svelte, Vanilla  │    │PHP, Python   │
│Gatsby       │       │Plain HTML       │    │Static Sites  │
└─────────────┘       └─────────────────┘    └──────────────┘
        │                      │                      │
        └──────────────────────┼──────────────────────┘
                               │
                    ┌──────────▼──────────┐
                    │  Framework Wrappers │
                    │   (Optional DX)     │
                    │  Vue, Angular,      │
                    │  Svelte Components  │
                    └─────────────────────┘
```

### Build Configuration

```javascript
// vite.config.js - Multi-output build
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        // React component build
        'react': resolve(__dirname, 'src/index.tsx'),
        // Web component build
        'web-component': resolve(__dirname, 'src/web-component.tsx'),
        // CDN widget build
        'widget': resolve(__dirname, 'src/widget.tsx')
      },
      output: [
        // ES modules for modern bundlers
        {
          format: 'es',
          entryFileNames: '[name].esm.js',
          dir: 'dist/esm'
        },
        // CommonJS for Node.js
        {
          format: 'cjs',
          entryFileNames: '[name].cjs.js',
          dir: 'dist/cjs'
        },
        // UMD for CDN/browser
        {
          format: 'umd',
          name: 'AryaChatbot',
          entryFileNames: '[name].umd.js',
          dir: 'dist/umd'
        }
      ]
    }
  }
});
```

### Package.json Distribution

```json
{
  "name": "@yourorg/arya-chatbot",
  "version": "2.0.0",
  "description": "Universal AI Chatbot for any framework",
  "main": "dist/cjs/react.cjs.js",
  "module": "dist/esm/react.esm.js",
  "types": "dist/types/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/esm/react.esm.js",
      "require": "./dist/cjs/react.cjs.js",
      "types": "./dist/types/index.d.ts"
    },
    "./web-component": {
      "import": "./dist/esm/web-component.esm.js",
      "require": "./dist/cjs/web-component.cjs.js"
    },
    "./widget": {
      "import": "./dist/esm/widget.esm.js",
      "require": "./dist/cjs/widget.cjs.js"
    },
    "./vue": {
      "import": "./dist/wrappers/vue.esm.js"
    },
    "./angular": {
      "import": "./dist/wrappers/angular.esm.js"
    },
    "./svelte": {
      "import": "./dist/wrappers/svelte.esm.js"
    }
  },
  "files": [
    "dist",
    "src",
    "README.md",
    "LICENSE"
  ],
  "scripts": {
    "build": "npm run build:react && npm run build:web-component && npm run build:widget && npm run build:wrappers",
    "build:react": "vite build --config vite.react.config.js",
    "build:web-component": "vite build --config vite.web-component.config.js",
    "build:widget": "vite build --config vite.widget.config.js",
    "build:wrappers": "npm run build:vue && npm run build:angular && npm run build:svelte"
  }
}
```

### Framework Wrapper Generation

```typescript
// src/wrappers/vue.ts
import { defineComponent, ref, onMounted, onUnmounted } from 'vue';

export default defineComponent({
  name: 'AryaChatbot',
  props: {
    apiKey: String,
    title: String,
    colors: Object,
    position: Object,
    enableVoice: Boolean,
    enableDragging: Boolean
  },
  emits: ['message', 'close', 'error', 'positionChange'],
  setup(props, { emit }) {
    const chatElement = ref(null);
    const eventListeners = ref([]);
    
    const setupEventListeners = () => {
      if (!chatElement.value) return;
      
      const listeners = [
        ['arya-message', (e) => emit('message', e.detail)],
        ['arya-close', () => emit('close')],
        ['arya-error', (e) => emit('error', e.detail)],
        ['arya-position-change', (e) => emit('positionChange', e.detail)]
      ];
      
      listeners.forEach(([event, handler]) => {
        chatElement.value.addEventListener(event, handler);
      });
      
      eventListeners.value = listeners;
    };
    
    const removeEventListeners = () => {
      if (chatElement.value && eventListeners.value.length) {
        eventListeners.value.forEach(([event, handler]) => {
          chatElement.value.removeEventListener(event, handler);
        });
      }
    };
    
    onMounted(setupEventListeners);
    onUnmounted(removeEventListeners);
    
    return {
      chatElement
    };
  },
  template: `
    <arya-chatbot 
      ref="chatElement"
      :api-key="apiKey"
      :title="title"
      :colors="JSON.stringify(colors)"
      :position="JSON.stringify(position)"
      :enable-voice="enableVoice"
      :enable-dragging="enableDragging"
    />
  `
});
```

---

## Pros & Cons Analysis

### React Component Approach

#### ✅ Advantages
- **Native React Experience**: Full TypeScript support, React patterns, hooks
- **Optimal Performance**: Tree shaking, code splitting, React optimizations
- **Developer Experience**: IntelliSense, React DevTools, familiar patterns
- **Bundle Efficiency**: Only includes what you use
- **Ecosystem Integration**: Works with React libraries and tools

#### ❌ Disadvantages
- **Limited Compatibility**: Only works in React applications
- **Framework Lock-in**: Can't be used in other frontend frameworks
- **Maintenance Overhead**: Separate implementations needed for other frameworks

### Web Component Approach

#### ✅ Advantages
- **Universal Compatibility**: Works in any framework or vanilla JavaScript
- **Web Standards**: Built on native browser APIs
- **Encapsulation**: Shadow DOM provides style and script isolation
- **Future Proof**: Web Components are web standards
- **Framework Agnostic**: Same component works everywhere

#### ❌ Disadvantages
- **Limited React Integration**: Doesn't feel native in React
- **Bundle Size**: Includes entire framework even if not needed
- **Complex Props**: Object props need JSON serialization
- **Event Handling**: Requires manual event listener management
- **Browser Support**: Older browsers need polyfills

### CDN Widget Approach

#### ✅ Advantages
- **Easiest Integration**: One script tag works anywhere
- **Auto Updates**: Can be updated without user action
- **Zero Configuration**: Works out of the box
- **Global Availability**: Accessible from any page
- **Analytics Friendly**: Easy to track usage across sites

#### ❌ Disadvantages
- **External Dependency**: Requires external CDN availability
- **Limited Customization**: Less control over styling and behavior
- **Bundle Size**: Always loads full component
- **Network Dependency**: Requires internet connection
- **Caching Issues**: Updates might be delayed

### Framework Wrappers

#### ✅ Advantages
- **Best of Both Worlds**: Native framework experience with universal core
- **Optimal DX**: Framework-specific patterns and conventions
- **Type Safety**: Full TypeScript support where available
- **Event Handling**: Native framework event systems
- **Performance**: Framework-specific optimizations

#### ❌ Disadvantages
- **Maintenance Overhead**: Multiple wrappers to maintain
- **Complexity**: More complex build and distribution process
- **Size Overhead**: Wrapper code adds to bundle size
- **Synchronization**: Need to keep wrappers in sync with core

---

## Recommendations by Use Case

### React-Only Projects
**Recommendation: React Component**
```jsx
import { AIChat } from '@yourorg/arya-chatbot';
// Best TypeScript support, React patterns, optimal performance
```

### Multi-Framework Organization
**Recommendation: Web Component + Framework Wrappers**
```html
<!-- Core Web Component for universal compatibility -->
<arya-chatbot api-key="key"></arya-chatbot>
```
```jsx
// React wrapper for better DX
import { AryaChatbot } from '@yourorg/arya-chatbot/react';
```

### Static Sites / Simple Integration
**Recommendation: CDN Widget**
```html
<script>window.AryaChatConfig = {apiKey: 'key'};</script>
<script src="https://cdn.yoursite.com/arya-widget.js"></script>
```

### Backend-Heavy Applications (PHP, Python, etc.)
**Recommendation: Web Component**
```php
echo AryaChatbot::render(['api-key' => $key]);
```

### Enterprise / Large Scale
**Recommendation: Hybrid Approach**
- React components for React teams
- Web components for other frameworks
- CDN widget for marketing sites
- Server-side helpers for backend teams

### Performance-Critical Applications
**Recommendation: Framework-Specific Components**
- Use native React component in React apps
- Use native Vue component in Vue apps
- Avoid universal solutions for maximum performance

### Rapid Prototyping / MVP
**Recommendation: CDN Widget**
- Fastest to implement
- No build process needed
- Works everywhere immediately

---

## Migration Guide

### From React Component to Web Component

```jsx
// Before: React Component
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="key"
  colors={{ primary: '#007bff' }}
  onMessage={(msg) => console.log(msg)}
/>

// After: Web Component
<arya-chatbot 
  api-key="key"
  colors='{"primary": "#007bff"}'
  ref={(el) => {
    el?.addEventListener('arya-close', () => setShowChat(false));
    el?.addEventListener('arya-message', (e) => console.log(e.detail));
  }}
/>
```

### From CDN Widget to React Component

```html
<!-- Before: CDN Widget -->
<script>
  window.AryaChatConfig = {
    apiKey: 'key',
    title: 'Support',
    onMessage: (msg) => console.log(msg)
  };
</script>
<script src="https://cdn.yoursite.com/arya-widget.js"></script>
```

```jsx
// After: React Component
import { AIChat } from '@yourorg/arya-chatbot';

<AIChat 
  openaiApiKey="key"
  title="Support"
  onMessage={(msg) => console.log(msg)}
/>
```

### From Web Component to Framework Wrapper

```html
<!-- Before: Plain Web Component -->
<arya-chatbot 
  api-key="key"
  title="Support"
  colors='{"primary": "#007bff"}'
></arya-chatbot>
```

```vue
<!-- After: Vue Wrapper -->
<AryaChatbot 
  api-key="key"
  title="Support"
  :colors="{primary: '#007bff'}"
  @message="handleMessage"
/>
```

### Migration Strategy

1. **Assessment Phase**
   - Identify current integration method
   - Evaluate requirements (frameworks, features, performance)
   - Plan migration timeline

2. **Preparation Phase**
   - Install new package versions
   - Update build configurations
   - Prepare fallback plans

3. **Implementation Phase**
   - Migrate one component/page at a time
   - Test thoroughly in staging
   - Monitor for issues

4. **Validation Phase**
   - Verify all features work correctly
   - Check performance metrics
   - Gather user feedback

5. **Cleanup Phase**
   - Remove old integration code
   - Update documentation
   - Clean up dependencies

---

## Troubleshooting

### Common Issues and Solutions

#### React Component Issues

**Issue: TypeScript errors with props**
```typescript
// Problem
<AIChat colors="string" /> // Type error

// Solution
<AIChat colors={{ primary: '#007bff' }} /> // Correct typing
```

**Issue: Component not rendering**
```jsx
// Problem: Missing required props
<AIChat />

// Solution: Provide required props
<AIChat 
  onClose={() => {}}
  openaiApiKey="your-key"
/>
```

#### Web Component Issues

**Issue: Custom events not firing**
```javascript
// Problem: Event listener added before element exists
document.querySelector('arya-chatbot').addEventListener('arya-message', handler);

// Solution: Wait for element to be ready
document.addEventListener('DOMContentLoaded', () => {
  const chat = document.querySelector('arya-chatbot');
  if (chat) {
    chat.addEventListener('arya-message', handler);
  }
});
```

**Issue: Complex props not working**
```html
<!-- Problem: Object passed as string -->
<arya-chatbot colors="{primary: '#007bff'}"></arya-chatbot>

<!-- Solution: Proper JSON string -->
<arya-chatbot colors='{"primary": "#007bff"}'></arya-chatbot>
```

#### Framework Integration Issues

**Angular: Custom elements not recognized**
```typescript
// Problem: Missing CUSTOM_ELEMENTS_SCHEMA
@NgModule({
  // Missing schema
})

// Solution: Add schema
@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
```

**Vue: Props not reactive**
```vue
<!-- Problem: Static JSON string -->
<arya-chatbot colors='{"primary": "#007bff"}'></arya-chatbot>

<!-- Solution: Reactive binding -->
<arya-chatbot :colors="JSON.stringify(colors)"></arya-chatbot>
```

#### CDN Widget Issues

**Issue: Widget not loading**
```javascript
// Problem: Script loaded before config
<script src="widget.js"></script>
<script>window.AryaChatConfig = {...};</script>

// Solution: Config before script
<script>window.AryaChatConfig = {...};</script>
<script src="widget.js"></script>
```

**Issue: Multiple instances**
```javascript
// Problem: Multiple script tags
<script src="widget.js"></script>
<script src="widget.js"></script> // Duplicate

// Solution: Load once, configure multiple
<script>
  window.AryaChatConfig = {...};
  if (!window.AryaChatLoaded) {
    // Load script only once
    window.AryaChatLoaded = true;
    // Load script...
  }
</script>
```

### Performance Issues

**Large Bundle Size**
- Use React component for React apps (tree shaking)
- Use dynamic imports for conditional loading
- Consider CDN for caching benefits

**Slow Initial Load**
- Implement lazy loading
- Use service worker for caching
- Optimize asset compression

**Memory Leaks**
- Remove event listeners on cleanup
- Properly dispose of audio elements
- Clear intervals and timeouts

### Browser Compatibility

**Internet Explorer Support**
- Web Components need polyfills
- Use React component for better IE support
- Consider CDN widget with polyfills

**Safari Issues**
- Test audio recording features
- Verify Web Component support
- Check CSS custom properties

### Debug Mode

Enable debug mode for troubleshooting:

```javascript
// React Component
<AIChat debug={true} onError={console.error} />

// Web Component
<arya-chatbot debug="true"></arya-chatbot>

// CDN Widget
window.AryaChatConfig = {
  debug: true,
  onError: console.error
};
```

---

## Conclusion

The Arya Chatbot's multi-approach integration strategy provides maximum flexibility while maintaining excellent developer experience across all platforms. Choose the approach that best fits your project's requirements:

- **React Component** for React-only projects requiring optimal performance
- **Web Component** for universal compatibility across any framework  
- **CDN Widget** for the simplest possible integration
- **Framework Wrappers** for enhanced developer experience in specific frameworks
- **Hybrid Approach** for organizations using multiple technologies

Each approach is built from the same core logic, ensuring consistent functionality while optimizing for different use cases and developer preferences.

For most projects, we recommend starting with the **Web Component approach** as it provides the best balance of compatibility, functionality, and ease of use. You can always add framework-specific wrappers later for enhanced developer experience without changing the core integration.

---

*This documentation covers all major integration approaches for the Arya Chatbot. For specific implementation questions or additional framework support, please refer to the individual framework documentation or contact the development team.*