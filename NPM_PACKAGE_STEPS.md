# AI Chatbot NPM Package - Complete Deployment Guide

## 🎯 Overview
You'll create **ONE NPM package** (frontend component only). The backend is optional - the component can work with built-in OpenAI or your existing backend.

## 📦 Step 1: Create Package Structure

```bash
# Navigate to your project
cd /Users/vigneshkumarm/Documents/examx/standalone-chatbot

# Create NPM package folder
mkdir npm-package
cd npm-package

# Initialize NPM package
npm init -y
```

## 📝 Step 2: Configure package.json

```bash
# Edit package.json
cat > package.json << 'EOF'
{
  "name": "@your-company/ai-chatbot-react",
  "version": "1.0.0",
  "description": "Future-proof AI chatbot React component with built-in OpenAI integration",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": [
    "dist",
    "README.md"
  ],
  "scripts": {
    "build": "rollup -c",
    "prepublishOnly": "npm run build"
  },
  "peerDependencies": {
    "react": ">=16.8.0",
    "react-dom": ">=16.8.0"
  },
  "dependencies": {
    "openai": "^4.28.0",
    "react-draggable": "^4.4.6",
    "@heroicons/react": "^2.0.18",
    "uuid": "^9.0.1"
  },
  "devDependencies": {
    "@types/react": "^18.2.56",
    "@types/react-dom": "^18.2.19",
    "@types/uuid": "^9.0.8",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "rollup": "^4.12.0",
    "@rollup/plugin-typescript": "^11.1.6",
    "@rollup/plugin-commonjs": "^25.0.7",
    "@rollup/plugin-node-resolve": "^15.2.3",
    "@rollup/plugin-terser": "^0.4.4",
    "rollup-plugin-postcss": "^4.0.2",
    "rollup-plugin-copy": "^3.5.0",
    "typescript": "^5.2.2",
    "tslib": "^2.6.2",
    "postcss": "^8.4.35",
    "autoprefixer": "^10.4.17"
  },
  "repository": {
    "type": "git",
    "url": "https://github.com/your-company/standalone-chatbot.git"
  },
  "keywords": ["react", "chatbot", "ai", "openai", "internal"],
  "author": "Your Company",
  "license": "MIT",
  "publishConfig": {
    "registry": "https://npm.yourcompany.com"
  }
}
EOF
```

## 📂 Step 3: Copy Source Files

```bash
# Create src directory
mkdir -p src

# Copy the enhanced AIChat component
cp -r ../packages/frontend/src/views/AIChat/* src/

# Copy fonts
cp -r ../packages/frontend/public/fonts src/

# Copy and adapt styles
cp ../packages/frontend/src/index.css src/styles.css
```

## 🔧 Step 4: Create Build Configuration

```bash
# Create TypeScript config
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "target": "es5",
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true,
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "noFallthroughCasesInSwitch": true,
    "module": "esnext",
    "moduleResolution": "node",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": false,
    "declaration": true,
    "declarationMap": true,
    "outDir": "dist",
    "jsx": "react-jsx"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist"]
}
EOF

# Create Rollup config
cat > rollup.config.js << 'EOF'
import typescript from '@rollup/plugin-typescript';
import commonjs from '@rollup/plugin-commonjs';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import postcss from 'rollup-plugin-postcss';
import copy from 'rollup-plugin-copy';

export default {
  input: 'src/index.ts',
  output: [
    {
      file: 'dist/index.js',
      format: 'cjs',
      exports: 'named',
      sourcemap: true,
    },
    {
      file: 'dist/index.esm.js',
      format: 'esm',
      exports: 'named',
      sourcemap: true,
    },
  ],
  external: ['react', 'react-dom', 'react-draggable', '@heroicons/react/24/outline', 'openai', 'uuid'],
  plugins: [
    resolve({ browser: true, preferBuiltins: false }),
    commonjs(),
    typescript({ tsconfig: './tsconfig.json' }),
    postcss({ extract: 'styles.css', minimize: true }),
    copy({ targets: [{ src: 'src/fonts', dest: 'dist' }] }),
    terser(),
  ],
};
EOF
```

## 📋 Step 5: Create Package Entry Point

```bash
# Create main index file
cat > src/index.ts << 'EOF'
// Main component export
export { default as AIChat } from './AIchat';
export { default } from './AIchat';

// Type exports
export type {
  AIChatProps,
  Message,
  ContentItem,
  VoiceData,
  AIProvider,
  ChatResponse
} from './types';

// Service exports
export { OpenAIService } from './services/OpenAIService';
EOF
```

## 🏗️ Step 6: Build Package

```bash
# Install dependencies
npm install

# Build the package
npm run build

# Verify build output
ls -la dist/
# Should show: index.js, index.esm.js, index.d.ts, styles.css, fonts/
```

## 📖 Step 7: Create README

```bash
cat > README.md << 'EOF'
# @your-company/ai-chatbot-react

Future-proof AI chatbot React component with built-in OpenAI integration.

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

## Features

✅ Built-in OpenAI integration  
✅ External backend support  
✅ Voice messages  
✅ TypeScript support  
✅ Fully customizable  

## Environment Setup

```bash
# .env
REACT_APP_OPENAI_KEY=sk-your-openai-api-key
```
EOF
```

## 🚀 Step 8: Deployment Options

### Option A: Private NPM Registry (Recommended)

```bash
# Set registry (one-time setup)
npm config set registry https://npm.yourcompany.com

# Login to private registry
npm login --registry https://npm.yourcompany.com

# Publish package
npm publish
```

### Option B: GitHub Packages

```bash
# Login to GitHub
npm login --registry https://npm.pkg.github.com

# Publish to GitHub packages
npm publish --registry https://npm.pkg.github.com
```

### Option C: Git-based Distribution

```bash
# Commit and push to Git
git add .
git commit -m "Add AI chatbot NPM package"
git push origin main

# Teams install directly from Git
# npm install git+https://github.com/yourcompany/standalone-chatbot.git#npm-package
```

## 🎯 Step 9: After Deployment - Team Usage

### Installation in Internal Projects

```bash
# From private registry
npm install @your-company/ai-chatbot-react

# From GitHub packages
npm install @your-company/ai-chatbot-react --registry https://npm.pkg.github.com

# From Git
npm install git+https://github.com/yourcompany/standalone-chatbot.git#npm-package
```

### Usage Examples

```jsx
// 1. Built-in OpenAI (No backend needed)
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-your-key"
/>

// 2. External backend (Your existing backend)
<AIChat 
  onClose={() => setShowChat(false)}
  apiEndpoint="https://your-api.com/chat"
/>

// 3. Advanced configuration
<AIChat 
  onClose={() => setShowChat(false)}
  aiProvider={{
    type: 'openai',
    apiKey: 'sk-key',
    model: 'gpt-4'
  }}
  primaryColor="#ff6b6b"
  title="Custom Bot"
/>
```

## 🔄 Step 10: Updates & Maintenance

### Making Updates

```bash
# 1. Edit source files in packages/frontend/src/views/AIChat/
# 2. Copy to NPM package
cp -r ../packages/frontend/src/views/AIChat/* src/

# 3. Update version
npm version patch  # 1.0.0 -> 1.0.1

# 4. Rebuild and republish
npm run build
npm publish
```

### Teams Update

```bash
# Teams update to latest version
npm update @your-company/ai-chatbot-react
```

## 🚨 Do You Need Backend Deployment?

### NO Backend Needed If:
- ✅ Teams use `openaiApiKey` prop (built-in OpenAI)
- ✅ Teams have their own existing backends

### YES Backend Needed If:
- ✅ Teams want to use the Node.js backend you created
- ✅ You want centralized AI service for all teams

### Backend Deployment (Optional)

```bash
# Deploy the backend separately
cd packages/backend

# Build and deploy to your infrastructure
npm run build
# Deploy to AWS/Google Cloud/Azure/etc.

# Teams use with deployed backend
<AIChat 
  onClose={() => setShowChat(false)}
  apiEndpoint="https://your-deployed-backend.com/api/chat_bot_v3"
/>
```

## 📊 Summary

**What you deploy:**
- ✅ **NPM Package**: Frontend component (always needed)
- ❓ **Backend**: Optional (only if teams want shared backend)

**What teams get:**
- ✅ Install: `npm install @your-company/ai-chatbot-react`
- ✅ Use: Add OpenAI key or backend URL
- ✅ Done: Working chatbot in minutes

**Zero complexity for teams** - just install NPM package and use! 🚀