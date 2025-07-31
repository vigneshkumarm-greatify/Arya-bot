# Complete AI Chatbot Deployment Guide
## Frontend NPM Package + Backend Deployment

## 🎯 Overview
You'll deploy **TWO components**:
1. **Frontend NPM Package** - For teams to install and use
2. **Backend API Service** - Centralized AI service for all teams

## 📦 PART 1: Frontend NPM Package Deployment

### Step 1.1: Create NPM Package Structure

```bash
# Navigate to your project
cd /Users/vigneshkumarm/Documents/examx/standalone-chatbot

# Create NPM package folder
mkdir npm-package
cd npm-package

# Initialize NPM package
npm init -y
```

### Step 1.2: Configure package.json

```bash
cat > package.json << 'EOF'
{
  "name": "@your-company/ai-chatbot-react",
  "version": "1.0.0",
  "description": "AI chatbot React component with built-in OpenAI and external backend support",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "files": ["dist", "README.md"],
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
  "license": "MIT"
}
EOF
```

### Step 1.3: Copy Source Files and Build

```bash
# Create src directory and copy files
mkdir -p src
cp -r ../packages/frontend/src/views/AIChat/* src/
cp -r ../packages/frontend/public/fonts src/
cp ../packages/frontend/src/index.css src/styles.css

# Create build configs (tsconfig.json, rollup.config.js)
# ... (same as previous guide)

# Install dependencies and build
npm install
npm run build
```

### Step 1.4: Publish NPM Package

```bash
# Publish to private registry
npm publish --registry https://npm.yourcompany.com

# OR publish to GitHub packages
npm publish --registry https://npm.pkg.github.com
```

## 🚀 PART 2: Backend Deployment

### Step 2.1: Prepare Backend for Production

```bash
# Navigate to backend
cd ../packages/backend

# Install production dependencies
npm install --production

# Create production build
npm run build
```

### Step 2.2: Environment Configuration

```bash
# Create production environment file
cat > .env.production << 'EOF'
NODE_ENV=production
PORT=3001
OPENAI_API_KEY=sk-your-production-openai-key
CORS_ORIGIN=https://your-frontend-domains.com,https://another-domain.com
LOG_LEVEL=info
EOF
```

### Step 2.3: Dockerize Backend (Recommended)

```bash
# Create Dockerfile
cat > Dockerfile << 'EOF'
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy built application
COPY dist/ ./dist/
COPY .env.production .env

# Expose port
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD curl -f http://localhost:3001/api/health || exit 1

# Run application
CMD ["node", "dist/server.js"]
EOF

# Create .dockerignore
cat > .dockerignore << 'EOF'
node_modules
npm-debug.log
.git
.gitignore
README.md
.env
.nyc_output
coverage
.env.local
.env.development.local
.env.test.local
.env.production.local
EOF
```

### Step 2.4: Build and Deploy Backend

#### Option A: Docker Deployment

```bash
# Build Docker image
docker build -t your-company/ai-chatbot-backend:1.0.0 .

# Run locally for testing
docker run -p 3001:3001 --env-file .env.production your-company/ai-chatbot-backend:1.0.0

# Push to registry
docker tag your-company/ai-chatbot-backend:1.0.0 your-registry.com/ai-chatbot-backend:1.0.0
docker push your-registry.com/ai-chatbot-backend:1.0.0
```

#### Option B: Cloud Deployment

**AWS (ECS/Fargate):**
```bash
# Push to ECR
aws ecr get-login-password --region us-west-2 | docker login --username AWS --password-stdin 123456789012.dkr.ecr.us-west-2.amazonaws.com
docker tag your-company/ai-chatbot-backend:1.0.0 123456789012.dkr.ecr.us-west-2.amazonaws.com/ai-chatbot-backend:1.0.0
docker push 123456789012.dkr.ecr.us-west-2.amazonaws.com/ai-chatbot-backend:1.0.0

# Deploy to ECS (create task definition and service)
```

**Google Cloud (Cloud Run):**
```bash
# Push to GCR
docker tag your-company/ai-chatbot-backend:1.0.0 gcr.io/your-project/ai-chatbot-backend:1.0.0
docker push gcr.io/your-project/ai-chatbot-backend:1.0.0

# Deploy to Cloud Run
gcloud run deploy ai-chatbot-backend \
  --image gcr.io/your-project/ai-chatbot-backend:1.0.0 \
  --platform managed \
  --region us-central1 \
  --port 3001
```

**Azure (Container Instances):**
```bash
# Push to ACR
docker tag your-company/ai-chatbot-backend:1.0.0 yourregistry.azurecr.io/ai-chatbot-backend:1.0.0
docker push yourregistry.azurecr.io/ai-chatbot-backend:1.0.0

# Deploy to ACI
az container create \
  --resource-group myResourceGroup \
  --name ai-chatbot-backend \
  --image yourregistry.azurecr.io/ai-chatbot-backend:1.0.0 \
  --ports 3001
```

#### Option C: Traditional Server Deployment

```bash
# On your server
git clone https://github.com/your-company/standalone-chatbot.git
cd standalone-chatbot/packages/backend

# Install dependencies
npm ci --production

# Build application
npm run build

# Install PM2 for process management
npm install -g pm2

# Create PM2 ecosystem file
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'ai-chatbot-backend',
    script: 'dist/server.js',
    instances: 2,
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      PORT: 3001
    },
    env_file: '.env.production'
  }]
};
EOF

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Step 2.5: Set Up Load Balancer & SSL

```bash
# Nginx configuration example
cat > /etc/nginx/sites-available/ai-chatbot-backend << 'EOF'
server {
    listen 80;
    server_name api-chatbot.yourcompany.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name api-chatbot.yourcompany.com;

    ssl_certificate /path/to/ssl/certificate.crt;
    ssl_certificate_key /path/to/ssl/private.key;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    location /api/health {
        proxy_pass http://localhost:3001/api/health;
        access_log off;
    }
}
EOF

# Enable site
sudo ln -s /etc/nginx/sites-available/ai-chatbot-backend /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 🎯 PART 3: After Deployment - Team Usage

### 3.1: Teams Install NPM Package

```bash
# Teams install the package
npm install @your-company/ai-chatbot-react

# Install peer dependencies
npm install react react-dom
```

### 3.2: Three Usage Options for Teams

#### Option 1: Use Deployed Backend (Centralized)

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
          apiEndpoint="https://api-chatbot.yourcompany.com/api/chat_bot_v3"
          chatContext="support"
          title="Support Assistant"
        />
      )}
    </div>
  );
}
```

#### Option 2: Use Built-in OpenAI (Individual API Keys)

```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey={process.env.REACT_APP_OPENAI_KEY}
  chatContext="liveexam"
  chatContextContent={JSON.stringify(examData)}
  title="Exam Assistant"
/>
```

#### Option 3: Hybrid Approach

```jsx
// Use deployed backend for production, OpenAI for development
<AIChat 
  onClose={() => setShowChat(false)}
  apiEndpoint={process.env.NODE_ENV === 'production' 
    ? "https://api-chatbot.yourcompany.com/api/chat_bot_v3"
    : undefined
  }
  openaiApiKey={process.env.NODE_ENV === 'development' 
    ? process.env.REACT_APP_OPENAI_KEY
    : undefined
  }
  chatContext="general"
/>
```

## 🔄 PART 4: Monitoring & Maintenance

### 4.1: Backend Monitoring

```bash
# Health check endpoint
curl https://api-chatbot.yourcompany.com/api/health

# PM2 monitoring (if using PM2)
pm2 monit

# Docker logs (if using Docker)
docker logs ai-chatbot-backend

# Cloud monitoring (set up alerts for)
# - CPU usage > 80%
# - Memory usage > 80% 
# - Response time > 2s
# - Error rate > 5%
```

### 4.2: Logging Setup

```bash
# Add to backend package.json
npm install winston

# Create logger configuration
cat > src/utils/logger.ts << 'EOF'
import winston from 'winston';

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'logs/error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/combined.log' }),
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple()
      )
    })
  ]
});

export default logger;
EOF
```

### 4.3: Update Process

```bash
# Frontend updates
cd npm-package
npm version patch
npm run build
npm publish

# Backend updates  
cd packages/backend
npm run build
docker build -t your-company/ai-chatbot-backend:1.0.1 .
docker push your-registry.com/ai-chatbot-backend:1.0.1
# Deploy new version to production
```

## 📊 PART 5: Usage Analytics (Optional)

### 5.1: Add Analytics to Backend

```bash
# Install analytics dependencies
npm install @google-analytics/data mixpanel

# Add analytics middleware
cat > src/middleware/analytics.ts << 'EOF'
import { Request, Response, NextFunction } from 'express';

export const trackUsage = (req: Request, res: Response, next: NextFunction) => {
  // Track API usage
  console.log(`Chat API called: ${req.method} ${req.path}`);
  // Send to your analytics service
  next();
};
EOF
```

### 5.2: Dashboard for Usage Monitoring

```bash
# Create simple dashboard endpoint
# GET /api/stats - Returns usage statistics
# - Total requests today
# - Active projects using the API
# - Response times
# - Error rates
```

## 🎯 Summary: What Teams Get

**After Full Deployment:**

✅ **NPM Package**: `npm install @your-company/ai-chatbot-react`  
✅ **Deployed Backend**: `https://api-chatbot.yourcompany.com`  
✅ **Three Options**: Built-in OpenAI, Deployed backend, or Hybrid  
✅ **Zero Config**: Teams choose what works best for them  
✅ **Enterprise Ready**: Monitoring, logging, scaling, SSL  

**Team Integration Examples:**
```jsx
// Centralized backend
<AIChat apiEndpoint="https://api-chatbot.yourcompany.com/api/chat_bot_v3" />

// Individual OpenAI
<AIChat openaiApiKey="sk-team-key" />

// Hybrid approach
<AIChat 
  apiEndpoint={PROD ? "https://api-chatbot.yourcompany.com/api/chat_bot_v3" : undefined}
  openaiApiKey={DEV ? "sk-dev-key" : undefined}
/>
```

This gives you **maximum flexibility** - teams can use your deployed backend for production and their own OpenAI keys for development! 🚀