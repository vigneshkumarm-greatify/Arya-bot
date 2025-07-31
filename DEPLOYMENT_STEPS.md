# Complete Deployment Guide: Frontend NPM + Backend Service

## 🎯 Overview

You'll deploy **TWO mandatory components**:
1. **Frontend NPM Package** - For teams to install (`@your-company/ai-chatbot-react`)
2. **Backend API Service** - Centralized AI service (Node.js with Docker)

---

## 📦 PART 1: Frontend NPM Package

### Step 1: Publish NPM Package

```bash
cd npm-package

# Update package name and registry
npm config set registry https://npm.yourcompany.com

# Login to private registry
npm login --registry https://npm.yourcompany.com

# Publish package
npm publish
```

### Step 2: Teams Install Package

```bash
# Teams install the package
npm install @your-company/ai-chatbot-react

# Install peer dependencies
npm install react react-dom
```

### Step 3: Teams Use Component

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
          apiEndpoint="https://your-deployed-backend.com/api/chat_bot_v3"
          chatContext="support"
        />
      )}
    </div>
  );
}
```

---

## 🚀 PART 2: Backend Deployment

### Step 1: Build Backend

```bash
cd packages/backend

# Build for production
npm run build

# Verify build output
ls -la dist/
```

### Step 2: Configure Environment

```bash
# Update .env.production with your values
cat > .env.production << 'EOF'
NODE_ENV=production
PORT=3001
OPENAI_API_KEY=sk-your-actual-production-key
CORS_ORIGIN=https://team1.com,https://team2.com,https://team3.com
LOG_LEVEL=info
EOF
```

### Step 3: Docker Deployment (Recommended)

```bash
# Build Docker image
docker build -t your-company/ai-chatbot-backend:1.0.0 .

# Test locally
docker run -p 3001:3001 --env-file .env.production your-company/ai-chatbot-backend:1.0.0

# Test health check
curl http://localhost:3001/api/health
```

### Step 4: Deploy to Production

#### Option A: AWS ECS/Fargate

```bash
# Push to ECR
aws ecr get-login-password --region us-west-2 | docker login --username AWS --password-stdin 123456789012.dkr.ecr.us-west-2.amazonaws.com
docker tag your-company/ai-chatbot-backend:1.0.0 123456789012.dkr.ecr.us-west-2.amazonaws.com/ai-chatbot-backend:1.0.0
docker push 123456789012.dkr.ecr.us-west-2.amazonaws.com/ai-chatbot-backend:1.0.0

# Create ECS service with:
# - CPU: 256 units
# - Memory: 512 MB
# - Port mapping: 3001:3001
# - Environment variables from .env.production
```

#### Option B: Google Cloud Run

```bash
# Push to GCR
docker tag your-company/ai-chatbot-backend:1.0.0 gcr.io/your-project/ai-chatbot-backend:1.0.0
docker push gcr.io/your-project/ai-chatbot-backend:1.0.0

# Deploy to Cloud Run
gcloud run deploy ai-chatbot-backend \
  --image gcr.io/your-project/ai-chatbot-backend:1.0.0 \
  --platform managed \
  --region us-central1 \
  --port 3001 \
  --set-env-vars "OPENAI_API_KEY=sk-your-key,NODE_ENV=production"
```

#### Option C: Traditional Server (Ubuntu/CentOS)

```bash
# On your server
git clone https://github.com/your-company/standalone-chatbot.git
cd standalone-chatbot/packages/backend

# Install dependencies
npm ci --production

# Install PM2
npm install -g pm2

# Create PM2 ecosystem
cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'ai-chatbot-backend',
    script: 'dist/server.js',
    instances: 2,
    exec_mode: 'cluster',
    env_file: '.env.production'
  }]
};
EOF

# Start with PM2
pm2 start ecosystem.config.js
pm2 save
pm2 startup
```

### Step 5: Set Up Load Balancer & SSL

```bash
# Nginx configuration
sudo tee /etc/nginx/sites-available/ai-chatbot-backend << 'EOF'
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
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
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

---

## 🎯 PART 3: After Deployment

### Your teams get:

**✅ NPM Package Installation:**
```bash
npm install @your-company/ai-chatbot-react
```

**✅ Backend Endpoint:**
```
https://api-chatbot.yourcompany.com/api/chat_bot_v3
```

**✅ Three Usage Options:**

1. **Use Deployed Backend (Recommended)**
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  apiEndpoint="https://api-chatbot.yourcompany.com/api/chat_bot_v3"
  chatContext="support"
/>
```

2. **Use Built-in OpenAI (Team has own key)**
```jsx
<AIChat 
  onClose={() => setShowChat(false)}
  openaiApiKey="sk-team-specific-key"
  chatContext="liveexam"
/>
```

3. **Hybrid Approach (Prod backend, Dev OpenAI)**
```jsx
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
/>
```

---

## 🔄 Monitoring & Maintenance

### Health Monitoring

```bash
# Check backend health
curl https://api-chatbot.yourcompany.com/api/health

# Monitor with PM2 (if using traditional deployment)
pm2 monit

# Check Docker logs
docker logs ai-chatbot-backend
```

### Updates

**Frontend Updates:**
```bash
cd npm-package
npm version patch
npm run build
npm publish
```

**Backend Updates:**
```bash
cd packages/backend
npm run build
docker build -t your-company/ai-chatbot-backend:1.0.1 .
docker push your-registry.com/ai-chatbot-backend:1.0.1
# Deploy new version
```

---

## 📊 Summary

**What you deployed:**
- ✅ **Frontend NPM Package**: `@your-company/ai-chatbot-react`
- ✅ **Backend API Service**: `https://api-chatbot.yourcompany.com`

**What teams get:**
- ✅ Zero-config installation: `npm install @your-company/ai-chatbot-react`
- ✅ Flexible usage: Built-in OpenAI OR deployed backend
- ✅ Exact ExamX experience with future-proof architecture

**Cost efficiency:**
- Teams can use **centralized backend** (shared OpenAI costs)
- Or teams can use **individual OpenAI keys** (distributed costs)
- Maximum flexibility for different team needs

This deployment gives you both **mandatory** components while keeping maximum flexibility for teams! 🚀