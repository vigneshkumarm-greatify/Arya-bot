# Multi-Source Context Implementation Example

## ✅ Implementation Complete!

Your Arya Chatbot now supports multi-source context with metrics tracking. Here's how to use it:

## 🚀 Quick Start

### 1. Basic Multi-Source Usage

```tsx
import { AIChatbot } from '@greatify/arya-chatbot';

const sources = [
  {
    type: 'pdf',
    content: 'Product manual content goes here...',
    metadata: {
      title: 'Product Manual',
      filename: 'manual.pdf',
      page: 1
    }
  },
  {
    type: 'api',
    content: JSON.stringify({ userId: '123', status: 'active', plan: 'premium' }),
    metadata: {
      source: 'User API',
      title: 'User Status'
    }
  },
  {
    type: 'website',
    content: 'FAQ content from your website...',
    metadata: {
      title: 'FAQ Page',
      url: 'https://yoursite.com/faq'
    }
  }
];

function MyApp() {
  return (
    <AIChatbot
      // Context configuration
      chatContext="limited"           // Use only provided sources
      chatContextContent="Additional context here"
      sources={sources}
      
      // Metrics tracking (always enabled)
      organizationId="org_123"
      projectId="project_456"
      onMetrics={(metrics) => {
        console.log('📊 Request cost:', `$${metrics.estimatedCost.total.toFixed(4)}`);
        console.log('📊 Total tokens:', metrics.totalTokens);
        console.log('📊 Source utilization:', `${(metrics.sourceUtilization.utilizationRate * 100).toFixed(1)}%`);
      }}
      
      // Basic props
      onClose={() => setShowChat(false)}
      title="Support Assistant"
      subtitle="Here to help with your questions"
    />
  );
}
```

### 2. Context Modes

```tsx
// Limited Context - Uses ONLY your sources
<AIChatbot 
  chatContext="limited"
  sources={sources}
  // AI will say "I don't have that information" if not in sources
/>

// General Context - Combines your sources with general AI knowledge  
<AIChatbot 
  chatContext="general"
  sources={sources}
  // AI uses both your sources AND general knowledge
/>

// LiveExam Context - Exam tutoring mode
<AIChatbot 
  chatContext="liveexam"
  chatContextContent={JSON.stringify({ examId: 'exam-123', subject: 'Math' })}
  // Sources ignored in exam mode - provides hints, not direct answers
/>
```

### 3. Dynamic Sources

```tsx
function CustomerSupportBot({ customerId }) {
  const [sources, setSources] = useState([]);
  
  useEffect(() => {
    // Fetch real-time data for this customer
    const fetchCustomerData = async () => {
      const [tickets, account, orders] = await Promise.all([
        api.getCustomerTickets(customerId),
        api.getCustomerAccount(customerId),  
        api.getRecentOrders(customerId)
      ]);
      
      setSources([
        {
          type: 'api',
          content: JSON.stringify(tickets),
          metadata: { source: 'Support Tickets', title: 'Recent Issues' }
        },
        {
          type: 'database',
          content: JSON.stringify(account),
          metadata: { source: 'Account DB', title: 'Account Info' }
        },
        {
          type: 'api',
          content: JSON.stringify(orders),
          metadata: { source: 'Orders API', title: 'Purchase History' }
        }
      ]);
    };
    
    fetchCustomerData();
  }, [customerId]);
  
  return (
    <AIChatbot
      chatContext="limited"
      sources={sources}
      onClose={() => setShowChat(false)}
    />
  );
}
```

## 📊 Metrics Dashboard

The implementation includes comprehensive metrics tracking:

### Backend Metrics (Automatic)

```typescript
// Automatically logged for each request:
// 📊 Request Metrics: {
//   requestId: 'req_1640995200000_abc123',
//   totalCost: '$0.0845',
//   totalTokens: 2750,
//   latency: '1250ms',
//   utilizationRate: '66.7%'
// }
```

### Frontend Metrics (Always Enabled)

```tsx
<AIChatbot
  onMetrics={(metrics) => {
    // Send to your analytics
    analytics.track('chatbot_request', {
      cost: metrics.estimatedCost.total,
      tokens: metrics.totalTokens,
      sources_used: metrics.sourceUtilization.sourcesReferencedInResponse,
      latency: metrics.latency.total
    });
    
    // Cost alerts
    if (metrics.estimatedCost.total > 0.50) {
      alert(`High cost request: $${metrics.estimatedCost.total.toFixed(4)}`);
    }
  }}
/>
```

## 🔧 Real-World Examples

### 1. E-commerce Support

```tsx
const ecommerceSources = [
  {
    type: 'database',
    content: JSON.stringify({
      orderId: 'ORD-123',
      status: 'shipped',
      trackingNumber: 'TRK-456',
      estimatedDelivery: '2024-01-20'
    }),
    metadata: { source: 'Orders DB', title: 'Current Order' }
  },
  {
    type: 'pdf',
    content: 'Return Policy: Items can be returned within 30 days...',
    metadata: { title: 'Return Policy', filename: 'returns.pdf' }
  }
];

<AIChatbot 
  chatContext="limited"
  sources={ecommerceSources}
  title="Order Support"
/>
```

### 2. Technical Documentation

```tsx
const docSources = [
  {
    type: 'document',
    content: 'API Authentication: Use Bearer token in Authorization header...',
    metadata: { title: 'API Docs', source: 'Documentation' }
  },
  {
    type: 'website',
    content: 'Troubleshooting: If you get 401 error, check your API key...',
    metadata: { title: 'Troubleshooting', url: 'https://docs.example.com/troubleshooting' }
  }
];

<AIChatbot 
  chatContext="general"  // Allow general knowledge + docs
  sources={docSources}
  title="Developer Assistant"
/>
```

### 3. Educational Platform

```tsx
// Exam mode - provides hints, not answers
<AIChatbot
  chatContext="liveexam"
  chatContextContent={JSON.stringify({
    examId: 'MATH-101',
    subject: 'Calculus',
    timeRemaining: 3600,
    allowedResources: ['calculator', 'formula_sheet']
  })}
  title="Exam Tutor"
  subtitle="Hints and guidance only"
/>
```

## 📈 Cost Monitoring

### Example Daily Metrics

```typescript
// Sample metrics you'll see:
const dailyMetrics = {
  date: '2024-01-15',
  totalRequests: 247,
  totalCost: 20.45,  // $20.45 for the day
  avgCostPerRequest: 0.083,
  avgTokensPerRequest: 2750,
  sourceUtilization: 0.72,  // 72% of sources were actually used
  
  byMessageType: {
    greeting: { count: 74, avgCost: 0.012 },      // "Hi", "Hello" 
    simple: { count: 98, avgCost: 0.045 },        // Short questions
    complex: { count: 75, avgCost: 0.156 }        // Long, detailed questions
  }
};
```

### Cost Optimization Insights

Based on your metrics, you'll get automatic recommendations:

```typescript
// Example recommendations based on real usage:
const recommendations = [
  'Simple greetings account for 30% of requests - consider adding greeting detection',
  'PDF source utilization is only 23% - consider if this source is necessary',  
  'Average cost per request is $0.083 - well within normal range for your volume',
  'Current approach is optimal for your 2,500 requests/month usage pattern'
];
```

## 🎯 Migration from Existing Implementation

If you're already using Arya Chatbot, the new version is backward compatible:

```tsx
// This still works exactly the same
<AIChatbot
  chatContext="general"
  chatContextContent="Your existing context"
  onClose={() => setShowChat(false)}
/>

// Add sources to enhance it
<AIChatbot
  chatContext="general" 
  chatContextContent="Your existing context"
  sources={newSources}  // Just add this line
  onClose={() => setShowChat(false)}
/>
```

## ✨ What's Working Now

- ✅ **Multi-source context** - PDF, Website, API, Database, Document sources
- ✅ **Three context modes** - Limited, General, LiveExam
- ✅ **Comprehensive metrics** - Token usage, costs, performance, source utilization
- ✅ **Backward compatibility** - Existing implementations work unchanged
- ✅ **Real-time tracking** - See costs and usage in real-time
- ✅ **Automatic optimization insights** - Get recommendations based on usage

Your chatbot now intelligently uses multiple data sources and tracks everything for optimization!