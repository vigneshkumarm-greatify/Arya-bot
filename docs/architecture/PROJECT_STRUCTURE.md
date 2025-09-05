# Arya Chatbot RAG - Project Structure Documentation

## Overview

This document outlines the complete project structure for the Arya Chatbot RAG (Retrieval-Augmented Generation) system. The project is organized as a monorepo with 3 main packages: Backend API, Admin Portal, and Embeddable Widget.

---

## Root Project Structure

```
arya-chatbot-rag/
├── README.md
├── package.json                # Root workspace config
├── .gitignore
├── .env.example
├── docker-compose.yml         # For local development
└── packages/
    ├── backend/               # Node.js API with RAG
    ├── portal/                # Admin login portal (React)
    └── frontend/              # Chatbot widget (React)
```

---

## Package Details

### 1. Backend (`packages/backend/`)
**Purpose**: Node.js API with RAG functionality, tenant management, and authentication

```
packages/backend/
├── package.json
├── tsconfig.json
├── .env.example
├── src/
│   ├── server.ts             # Express app entry point
│   ├── config/
│   │   ├── database.ts       # PostgreSQL connection
│   │   ├── pinecone.ts       # Pinecone configuration
│   │   └── environment.ts    # Environment variables
│   ├── middleware/
│   │   ├── auth.ts           # JWT authentication (for portal)
│   │   ├── apiKey.ts         # API key validation (for widget)
│   │   ├── rateLimiting.ts   # Rate limiting per tenant
│   │   └── cors.ts           # CORS configuration
│   ├── services/
│   │   ├── ChatbotService.ts # Enhanced with RAG
│   │   ├── RAGService.ts     # Document processing & search
│   │   ├── TenantService.ts  # Tenant management
│   │   ├── AuthService.ts    # Portal authentication
│   │   ├── SourceService.ts  # Source upload & management
│   │   └── EmbeddingService.ts # OpenAI embeddings
│   ├── routes/
│   │   ├── chat.ts           # /api/chat_bot_v3/* (for widget)
│   │   ├── portal.ts         # /api/portal/* (for admin portal)
│   │   ├── auth.ts           # /api/auth/* (portal login)
│   │   └── public.ts         # /api/public/* (widget endpoints)
│   ├── models/
│   │   ├── Tenant.ts         # Tenant data model
│   │   ├── User.ts           # Portal user model
│   │   ├── Source.ts         # Document source model
│   │   └── ApiKey.ts         # API key model
│   └── utils/
│       ├── documentParser.ts # PDF/document parsing
│       ├── textChunking.ts   # Text chunking
│       ├── encryption.ts     # API key encryption
│       └── validation.ts     # Input validation
└── dist/                     # Compiled JavaScript
```

#### Key Backend Dependencies
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "openai": "^4.28.0",
    "@pinecone-database/pinecone": "^1.1.0",
    "langchain": "^0.0.200",
    "pdf-parse": "^1.1.1",
    "pg": "^8.11.3",
    "jsonwebtoken": "^9.0.2",
    "bcrypt": "^5.1.1",
    "multer": "^1.4.5",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  }
}
```

### 2. Portal (`packages/portal/`)
**Purpose**: Admin login portal for tenant management, source upload, analytics

```
packages/portal/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── src/
│   ├── main.tsx             # React app entry point
│   ├── App.tsx              # Main portal app
│   ├── pages/
│   │   ├── Login.tsx        # Admin login page
│   │   ├── Dashboard.tsx    # Main dashboard
│   │   ├── Sources.tsx      # Source management
│   │   ├── Analytics.tsx    # Usage analytics
│   │   ├── Settings.tsx     # Tenant settings
│   │   └── Profile.tsx      # User profile
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Layout.tsx   # Portal layout
│   │   │   ├── Sidebar.tsx  # Navigation
│   │   │   └── Header.tsx   # Top bar
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   ├── SignupForm.tsx
│   │   │   └── ForgotPassword.tsx
│   │   ├── sources/
│   │   │   ├── SourceUpload.tsx
│   │   │   ├── SourceList.tsx
│   │   │   ├── SourceCard.tsx
│   │   │   └── ProcessingStatus.tsx
│   │   ├── dashboard/
│   │   │   ├── StatsCards.tsx
│   │   │   ├── UsageChart.tsx
│   │   │   ├── RecentActivity.tsx
│   │   │   └── QuickActions.tsx
│   │   └── common/
│   │       ├── LoadingSpinner.tsx
│   │       ├── ErrorBoundary.tsx
│   │       ├── Modal.tsx
│   │       └── Button.tsx
│   ├── hooks/
│   │   ├── useAuth.tsx      # Portal authentication
│   │   ├── useSources.tsx   # Source management
│   │   ├── useAnalytics.tsx # Analytics data
│   │   └── useApi.tsx       # API client
│   ├── services/
│   │   ├── api.ts           # API client
│   │   ├── auth.ts          # Authentication service
│   │   └── storage.ts       # Local storage
│   ├── context/
│   │   ├── AuthContext.tsx  # Auth state
│   │   └── TenantContext.tsx # Tenant state
│   ├── utils/
│   │   ├── constants.ts     # App constants
│   │   ├── helpers.ts       # Utility functions
│   │   └── validators.ts    # Form validation
│   ├── styles/
│   │   ├── globals.css      # Global styles
│   │   └── components.css   # Component styles
│   └── types/
│       ├── auth.ts
│       ├── tenant.ts
│       ├── source.ts
│       └── api.ts
└── dist/                    # Built portal app
```

#### Key Portal Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "axios": "^1.6.0",
    "@tanstack/react-query": "^5.0.0",
    "react-hook-form": "^7.47.0",
    "recharts": "^2.8.0",
    "lucide-react": "^0.292.0",
    "tailwindcss": "^3.3.0"
  }
}
```

### 3. Frontend (`packages/frontend/`)
**Purpose**: Embeddable chatbot widget for client websites/apps

```
packages/frontend/
├── package.json             # Minimal dependencies for small bundle
├── tsconfig.json
├── vite.config.ts           # Optimized for widget embedding
├── index.html
├── src/
│   ├── main.tsx            # Widget entry point
│   ├── Widget.tsx          # Main widget component
│   ├── components/
│   │   ├── ChatInterface.tsx # Main chat UI
│   │   ├── MessageList.tsx  # Message display
│   │   ├── MessageBubble.tsx # Individual message
│   │   ├── MessageInput.tsx # Input field + send
│   │   ├── VoiceRecorder.tsx # Voice recording
│   │   ├── TypingIndicator.tsx
│   │   ├── ErrorMessage.tsx
│   │   └── SourceReference.tsx # Show source attribution
│   ├── hooks/
│   │   ├── useChat.tsx      # Chat state management
│   │   ├── useVoice.tsx     # Voice recording
│   │   └── useWidget.tsx    # Widget configuration
│   ├── services/
│   │   ├── ChatService.ts   # API communication
│   │   └── StorageService.ts # Local storage helpers
│   ├── utils/
│   │   ├── api.ts          # API client
│   │   ├── constants.ts    # Widget constants
│   │   └── helpers.ts      # Utility functions
│   ├── styles/
│   │   ├── widget.css      # Widget styles (minimal)
│   │   └── themes/         # Different themes
│   │       ├── default.css
│   │       ├── dark.css
│   │       └── minimal.css
│   └── types/
│       ├── widget.ts       # Widget config types
│       ├── message.ts      # Message types
│       └── api.ts          # API types
├── dist/
│   ├── widget.js          # <50KB minified bundle
│   ├── widget.css         # <10KB styles
│   └── widget.d.ts        # TypeScript definitions
└── examples/
    ├── basic.html
    ├── advanced.html
    └── react-integration.tsx
```

#### Key Frontend Dependencies (Minimal)
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.0.3",
    "vite": "^4.4.5",
    "typescript": "^5.0.2"
  }
}
```

---

## Architecture Flow

### 1. **Tenant Admin Workflow**
```
Admin → Portal Login → Upload Sources → Manage Settings
        (packages/portal)        ↓
                          Backend API processes
                        (packages/backend + Pinecone)
```

### 2. **End User Workflow**
```
Client Website → Embed Widget → Chat with Bot
                (packages/frontend)    ↓
                                Backend API + RAG
                              (packages/backend + Pinecone)
```

### 3. **Data Flow**
```
Portal uploads docs → Backend processes → Pinecone stores embeddings
                                              ↓
Widget asks question → Backend searches Pinecone → Returns relevant chunks → GPT generates answer
```

---

## Configuration Files

### Root `package.json`
```json
{
  "name": "arya-chatbot-rag",
  "version": "1.0.0",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "dev": "concurrently \"npm run dev:backend\" \"npm run dev:portal\" \"npm run dev:frontend\"",
    "dev:backend": "cd packages/backend && npm run dev",
    "dev:portal": "cd packages/portal && npm run dev", 
    "dev:frontend": "cd packages/frontend && npm run dev",
    "build": "npm run build:backend && npm run build:portal && npm run build:frontend",
    "build:backend": "cd packages/backend && npm run build",
    "build:portal": "cd packages/portal && npm run build",
    "build:frontend": "cd packages/frontend && npm run build",
    "test": "npm run test:backend && npm run test:portal && npm run test:frontend",
    "clean": "rm -rf packages/*/node_modules packages/*/dist node_modules",
    "install:all": "npm install && npm run install:packages",
    "install:packages": "cd packages/backend && npm install && cd ../portal && npm install && cd ../frontend && npm install"
  },
  "devDependencies": {
    "concurrently": "^8.2.2",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0"
  }
}
```

### Environment Configuration (`.env.example`)
```env
# Backend Configuration
NODE_ENV=development
PORT=8000

# Database
DATABASE_URL=postgresql://user:password@localhost:5432/arya_chatbot
REDIS_URL=redis://localhost:6379

# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-key-here

# Pinecone Configuration
PINECONE_API_KEY=your-pinecone-api-key
PINECONE_ENVIRONMENT=your-pinecone-environment
PINECONE_INDEX_NAME=arya-chatbot

# JWT for Portal Authentication
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRATION=24h

# File Upload Configuration
MAX_FILE_SIZE=10485760
UPLOAD_DIR=./uploads
ALLOWED_FILE_TYPES=pdf,doc,docx,txt

# CORS Configuration
CORS_ORIGINS=http://localhost:3000,http://localhost:5173

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100

# Logging
LOG_LEVEL=info
LOG_FORMAT=json

# AWS (Optional - for S3 file storage)
AWS_ACCESS_KEY_ID=your-aws-access-key
AWS_SECRET_ACCESS_KEY=your-aws-secret-key
AWS_REGION=us-east-1
AWS_S3_BUCKET=arya-chatbot-documents
```

---

## URL Structure

### Development Environment
- **Backend API**: `http://localhost:8000`
- **Admin Portal**: `http://localhost:3000`
- **Widget Demo**: `http://localhost:5173`

### Production Environment
- **Backend API**: `https://api.yourapp.com`
- **Admin Portal**: `https://portal.yourapp.com` or `https://yourapp.com/portal`
- **Widget CDN**: `https://widget.yourapp.com/v1/widget.js`

---

## API Endpoints Structure

### Portal Endpoints (JWT Authentication Required)
```
# Authentication
POST /api/auth/login              # Portal login
POST /api/auth/register           # Tenant registration
POST /api/auth/logout             # Logout
POST /api/auth/refresh            # Refresh JWT token

# Dashboard
GET  /api/portal/dashboard        # Dashboard data
GET  /api/portal/stats            # Usage statistics

# Source Management
POST /api/portal/sources/upload   # Upload documents
GET  /api/portal/sources          # List tenant sources
GET  /api/portal/sources/:id      # Get source details
DELETE /api/portal/sources/:id    # Delete source
PUT  /api/portal/sources/:id/refresh  # Re-process source

# Analytics
GET  /api/portal/analytics        # Usage analytics
GET  /api/portal/analytics/queries   # Query analytics
GET  /api/portal/analytics/export    # Export data

# Tenant Management
GET  /api/portal/tenant           # Get tenant info
PUT  /api/portal/tenant           # Update tenant info
GET  /api/portal/tenant/api-keys  # List API keys
POST /api/portal/tenant/api-keys  # Generate new API key
DELETE /api/portal/tenant/api-keys/:id  # Revoke API key
```

### Widget Endpoints (API Key Authentication Required)
```
# Main Chat
POST /api/chat_bot_v3/:sessionId  # Main chat endpoint

# Utility Endpoints
GET  /api/public/health           # Health check
GET  /api/public/random-color     # Get random color
GET  /api/public/status           # System status
```

---

## Database Schema

### Core Tables
```sql
-- Tenants (organizations using the service)
CREATE TABLE tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  organization_id VARCHAR(100) UNIQUE NOT NULL,  -- "acme-corp-x7k9"
  company_name VARCHAR(255) NOT NULL,            -- "Acme Corp"
  api_key VARCHAR(255) UNIQUE NOT NULL,          -- Plain API key for display
  api_key_hash VARCHAR(255) NOT NULL,            -- Hashed version for security
  plan VARCHAR(50) DEFAULT 'starter',            -- 'starter', 'pro', 'enterprise'
  status VARCHAR(50) DEFAULT 'active',           -- 'active', 'suspended', 'cancelled'
  
  -- Limits based on plan
  max_documents INTEGER DEFAULT 100,
  max_queries_per_month INTEGER DEFAULT 10000,
  max_file_size_mb INTEGER DEFAULT 10,
  
  -- Usage tracking
  documents_count INTEGER DEFAULT 0,
  queries_count INTEGER DEFAULT 0,
  queries_this_month INTEGER DEFAULT 0,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_active_at TIMESTAMP
);

-- Portal users (admins who manage tenants)
CREATE TABLE portal_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  role VARCHAR(50) DEFAULT 'admin',              -- 'admin', 'editor', 'viewer'
  is_active BOOLEAN DEFAULT true,
  last_login_at TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sources (documents uploaded by tenants)
CREATE TABLE sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  filename VARCHAR(255) NOT NULL,
  original_filename VARCHAR(255) NOT NULL,
  file_type VARCHAR(50) NOT NULL,               -- 'pdf', 'docx', 'txt', 'website'
  file_size INTEGER NOT NULL,                   -- Size in bytes
  file_path VARCHAR(500),                       -- Storage path
  url VARCHAR(500),                             -- If it's a website source
  
  -- Processing status
  status VARCHAR(50) DEFAULT 'processing',      -- 'processing', 'ready', 'failed'
  processing_started_at TIMESTAMP,
  processing_completed_at TIMESTAMP,
  processing_error TEXT,
  
  -- Chunking info
  chunks_count INTEGER DEFAULT 0,
  total_tokens INTEGER DEFAULT 0,
  
  -- Metadata
  metadata JSONB,                               -- Additional source metadata
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Usage tracking (for billing and analytics)
CREATE TABLE usage_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_id UUID NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
  action VARCHAR(50) NOT NULL,                  -- 'chat_query', 'document_upload', 'source_delete'
  count INTEGER DEFAULT 1,
  
  -- Additional data
  metadata JSONB,                               -- Query details, file info, etc.
  ip_address INET,
  user_agent TEXT,
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_tenants_organization_id ON tenants(organization_id);
CREATE INDEX idx_tenants_api_key_hash ON tenants(api_key_hash);
CREATE INDEX idx_portal_users_email ON portal_users(email);
CREATE INDEX idx_portal_users_tenant_id ON portal_users(tenant_id);
CREATE INDEX idx_sources_tenant_id ON sources(tenant_id);
CREATE INDEX idx_sources_status ON sources(status);
CREATE INDEX idx_usage_logs_tenant_id ON usage_logs(tenant_id);
CREATE INDEX idx_usage_logs_created_at ON usage_logs(created_at);
```

---

## Integration Examples

### Portal Admin Usage
```typescript
// 1. Admin registers tenant
POST /api/auth/register
{
  "companyName": "Acme Corp",
  "email": "admin@acme.com",
  "password": "secure123"
}

// Response includes organization_id and API key
{
  "tenant": {
    "organizationId": "acme-corp-x7k9",
    "apiKey": "ak_acme-corp-x7k9_AbC123XyZ..."
  }
}

// 2. Admin logs into portal
POST /api/auth/login
{
  "email": "admin@acme.com",
  "password": "secure123"
}

// 3. Admin uploads documents
POST /api/portal/sources/upload
Content-Type: multipart/form-data
Authorization: Bearer <jwt-token>

// 4. View analytics
GET /api/portal/analytics
Authorization: Bearer <jwt-token>
```

### Widget Integration
```javascript
// Client embeds widget on their website
<div id="arya-chatbot"></div>
<script src="https://widget.yourapp.com/v1/widget.js"></script>
<script>
  AryaChatbot.init({
    containerId: 'arya-chatbot',
    organizationId: 'acme-corp-x7k9',  // Links to portal-uploaded docs
    apiUrl: 'https://api.yourapp.com',
    theme: 'default',
    position: 'bottom-right'
  });
</script>

// Widget makes API calls
POST /api/chat_bot_v3/session123
{
  "message": "What's your refund policy?",
  "organization_id": "acme-corp-x7k9",
  "project_id": "website-chat"
}
```

### React Integration
```tsx
import { AryaChatbot } from '@arya/chatbot-widget';

function App() {
  return (
    <div>
      <h1>My Website</h1>
      <AryaChatbot
        organizationId="acme-corp-x7k9"
        apiUrl="https://api.yourapp.com"
        theme="dark"
        position="bottom-left"
      />
    </div>
  );
}
```

---

## Development Workflow

### Setup Development Environment
```bash
# Clone repository
git clone <repository-url>
cd arya-chatbot-rag

# Install dependencies
npm run install:all

# Copy environment files
cp .env.example .env
cp packages/backend/.env.example packages/backend/.env

# Start all services
npm run dev
```

### Development Commands
```bash
# Start all services
npm run dev

# Start individual services
npm run dev:backend   # Starts on port 8000
npm run dev:portal    # Starts on port 3000
npm run dev:frontend  # Starts on port 5173

# Build all packages
npm run build

# Run tests
npm run test

# Clean all dependencies and build artifacts
npm run clean
```

### Development URLs
- **Backend API**: http://localhost:8000
- **Portal**: http://localhost:3000
- **Widget Demo**: http://localhost:5173

---

## Deployment Strategy

### Production Build
```bash
# Build all packages
npm run build

# Packages are built to:
# packages/backend/dist/
# packages/portal/dist/
# packages/frontend/dist/
```

### Deployment Targets

#### Backend API
- **Platform**: AWS ECS, Google Cloud Run, or DigitalOcean App Platform
- **Database**: Managed PostgreSQL (AWS RDS, Google Cloud SQL)
- **Cache**: Redis (AWS ElastiCache, Google Memorystore)
- **File Storage**: AWS S3 or Google Cloud Storage

#### Portal
- **Platform**: Vercel, Netlify, or AWS S3 + CloudFront
- **Build**: Static React app
- **Domain**: portal.yourapp.com

#### Widget
- **Platform**: AWS CloudFront + S3 (CDN distribution)
- **Build**: Optimized JavaScript bundle
- **Domain**: widget.yourapp.com

---

## Key Features & Benefits

### Multi-Tenancy
- **Complete data isolation** using organization IDs and Pinecone namespaces
- **Tenant-specific API keys** for secure access
- **Usage tracking and billing** per tenant
- **Configurable limits** based on pricing plans

### Performance
- **Lightweight widget** (<50KB) for fast embedding
- **RAG optimization** reduces response time from 30s to 3-5s
- **Cost reduction** of 90% per query through focused retrieval
- **Pinecone free tier** allows $0 startup cost

### Security
- **JWT authentication** for portal access
- **API key authentication** for widget access
- **Rate limiting** per tenant
- **Input validation** and sanitization
- **CORS configuration** for secure cross-origin requests

### Developer Experience
- **Clear separation of concerns** across 3 packages
- **TypeScript throughout** for type safety
- **Shared workspace** for easy development
- **Hot reload** in development
- **Easy integration** examples and documentation

This architecture provides a solid foundation for a scalable, multi-tenant RAG-enabled chatbot system that can grow from a few tenants to thousands while maintaining performance and security.