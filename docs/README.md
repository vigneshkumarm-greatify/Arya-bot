# Arya Chatbot Documentation

Welcome to the Arya Chatbot documentation. This folder contains all project documentation organized by topic.

## 📚 Documentation Structure

### 🤖 [/rag](./rag/)
RAG (Retrieval-Augmented Generation) related documentation
- `RAG_Simple_Explanation.md` - Simple explanation of RAG for non-technical users
- `RAG_Complete_Guide_Brief.md` - Comprehensive RAG guide with technical details
- `RAG_Implementation_Guide.md` - Detailed RAG implementation strategy

### 🛠️ [/implementation](./implementation/)
Implementation guides and checklists
- `Implementation_Checklist.md` - Complete 9-week implementation checklist
- `Complete_Implementation_Guide.md` - Frontend-first implementation guide with shadcn/ui
- `METRICS_IMPLEMENTATION_GUIDE.md` - Metrics and analytics implementation

### 🔗 [/integration](./integration/)
Integration approaches and database comparisons
- `INTEGRATION_APPROACHES.md` - Different approaches for multi-tenant integration
- `Supabase_Integration_Complete_Guide.md` - Complete Supabase integration guide
- `Neon_vs_Supabase_Complete_Comparison.md` - Database solution comparison

### 🏗️ [/architecture](./architecture/)
System architecture and project structure
- `PROJECT_STRUCTURE.md` - Complete project structure documentation

### 📖 [/guides](./guides/)
User guides and simplified documentation
- `MULTI_SOURCE_SIMPLIFIED_GUIDE.md` - Simplified guide for handling multiple sources

## 🚀 Quick Start

1. **New to the project?** Start with [RAG Simple Explanation](./rag/RAG_Simple_Explanation.md)
2. **Ready to implement?** Check the [Implementation Checklist](./implementation/Implementation_Checklist.md)
3. **Need integration help?** See [Supabase Integration Guide](./integration/Supabase_Integration_Complete_Guide.md)

## 📋 Implementation Timeline

The project follows a 9-week implementation plan:
- **Weeks 1-2**: Frontend portal development
- **Weeks 3-4**: Backend API and chatbot widget
- **Weeks 5-6**: RAG integration and admin features
- **Weeks 7-8**: Package integration and deployment
- **Week 9**: Documentation and launch

For detailed timeline, see [Implementation Checklist](./implementation/Implementation_Checklist.md)

## 🔑 Key Integration Methods

### NPM Package (React)
```tsx
<AryaChatbot 
  apiKey="ak_org_12345_xxxxxxxxxxx"
  apiUrl="https://api.arya-ai.com"
/>
```

### Iframe Embed (Universal)
```html
<iframe 
  src="https://widget.arya-ai.com/chat?apiKey=ak_org_12345_xxxxxxxxxxx"
></iframe>
```

Both methods require API keys for secure tenant isolation.