# Multi-Source Context System - Simplified Guide

## 🎯 What is Multi-Source Context?

**Multi-Source Context** allows your chatbot to use multiple data sources (PDFs, websites, APIs, databases) to answer questions, instead of just general AI knowledge.

```typescript
// Instead of just general AI knowledge
<AIChatbot />

// Use specific data sources
<AIChatbot
  sources={[
    { type: 'pdf', content: 'Product manual content...' },
    { type: 'api', content: 'Real-time user data...' },
    { type: 'website', content: 'FAQ content...' }
  ]}
/>
```

## 🔧 How It Works - Integration

### Basic Setup (5 minutes)

```typescript
// 1. Define your sources
const sources = [
  {
    type: 'pdf',
    content: await getPDFContent(),
    metadata: { title: 'User Manual', page: 1 }
  },
  {
    type: 'api', 
    content: await getUserData(userId),
    metadata: { source: 'User API' }
  }
];

// 2. Use in chatbot
<AIChatbot
  chatContext="limited"  // Use only provided sources
  sources={sources}
  onClose={() => setShowChat(false)}
/>
```

### Context Modes

| Mode | Behavior | When to Use |
|------|----------|-------------|
| `limited` | Uses ONLY your sources | Customer support, specific knowledge |
| `general` | Combines your sources + general AI | Enhanced assistant |
| `liveexam` | Exam tutoring mode | Educational platforms |

## ⚖️ Two Main Approaches Comparison

### 1. Direct Sources (Recommended ⭐)

**How it works:**
```
User asks question → Send ALL sources to AI → AI responds
```

**Pros:**
- ✅ Setup: 5 minutes
- ✅ Infrastructure: $0
- ✅ Maintenance: None
- ✅ Data freshness: Real-time
- ✅ Perfect for packages

**Cons:**
- ❌ Higher token usage
- ❌ All sources sent every time

### 2. Training-Based (High Volume Only)

**How it works:**
```
Sources → Process & Store in Vector DB → Runtime: Search relevant content → Send to AI
```

**Pros:**
- ✅ Lower per-request tokens
- ✅ Handles massive scale
- ✅ Fast for static content

**Cons:**
- ❌ $40K+ setup cost
- ❌ 3-6 months development
- ❌ $200+/month infrastructure
- ❌ Complex maintenance
- ❌ Content gets stale

## 💰 Cost Comparison (Real Numbers)

### Setup Costs
| Approach | Development | Infrastructure Setup |
|----------|-------------|---------------------|
| **Direct Sources** | $0 | $0 |
| **Training-Based** | $40,000 | $15,000 |

### Monthly Costs (10,000 requests)

**Direct Sources:**
```
Token calculation per request:
- System prompt: 300 tokens
- All sources: 2,000 tokens  
- User message: 50 tokens
- AI response: 400 tokens
Total: 2,750 tokens = $0.083/request

Monthly: $0.083 × 10,000 = $830
```

**Training-Based:**
```
Infrastructure costs:
- Pinecone (vector DB): $70/month
- Redis (queues): $15/month
- MongoDB: $57/month
- Compute: $30/month
Total infrastructure: $172/month

Token calculation per request:
- Query embedding: 50 tokens
- Retrieved content: 600 tokens
- System prompt: 200 tokens  
- User message: 50 tokens
- AI response: 400 tokens
Total: 1,300 tokens = $0.039/request

Monthly tokens: $0.039 × 10,000 = $390
Monthly total: $390 + $172 = $562

BUT: Must amortize $55K setup = $2,292/month over 2 years
Real monthly cost: $562 + $2,292 = $2,854
```

### Break-Even Analysis

| Monthly Requests | Direct Sources | Training-Based | Winner |
|-----------------|----------------|----------------|---------|
| 1,000 | $83 | $2,893 | **Direct** ⭐ |
| 10,000 | $830 | $2,854 | **Direct** ⭐ |
| 50,000 | $4,150 | $3,122 | **Direct** ⭐ |
| 100,000 | $8,300 | $4,072 | Training-Based |
| 500,000 | $41,500 | $10,672 | Training-Based |

**Training-Based only wins at 75,000+ requests/month**

## 🔄 End-to-End Flow & Step-by-Step Costs

### Direct Sources Flow

```mermaid
graph TD
    A[User Question] --> B[Package All Sources]
    B --> C[Send to OpenAI]
    C --> D[AI Response]
    
    B1[Cost: $0] --> B
    C1[Cost: $0.083] --> C
    D1[Cost: $0] --> D
```

**Step-by-step costs:**
1. **User Input**: $0 (no processing needed)
2. **Source Packaging**: $0 (simple array concatenation)
3. **AI Request**: $0.083 (all tokens charged here)
4. **Response Delivery**: $0 (just return text)

**Total per request: $0.083**

### Training-Based Flow

```mermaid
graph TD
    A[Sources] --> B[Process & Chunk]
    B --> C[Generate Embeddings] 
    C --> D[Store in Vector DB]
    
    E[User Question] --> F[Generate Query Embedding]
    F --> G[Search Vector DB]
    G --> H[Retrieve Relevant Content]
    H --> I[Send to OpenAI]
    I --> J[AI Response]
    
    B1[Cost: $10/hour dev] --> B
    C1[Cost: $0.001/doc] --> C
    D1[Cost: $70/month] --> D
    F1[Cost: $0.0001] --> F
    G1[Cost: $0.01/1000 queries] --> G
    I1[Cost: $0.039] --> I
```

**Setup costs (one-time):**
1. **Development**: $40,000 (database design, queue setup, API integration)
2. **Content Processing**: $500 (embedding generation for initial content)
3. **Infrastructure Setup**: $15,000 (DevOps, monitoring, deployment)

**Runtime costs per request:**
1. **Query Embedding**: $0.0001
2. **Vector Search**: $0.00001  
3. **AI Request**: $0.039
4. **Infrastructure**: $0.0172 ($172/month ÷ 10,000 requests)

**Total per request: $0.056 + $0.229 amortized setup = $0.285**

## 📊 Metrics to Capture

### 1. Token Usage Metrics

**What to track:**
```typescript
interface TokenMetrics {
  requestId: string;
  timestamp: Date;
  
  // Token breakdown
  inputTokens: {
    systemPrompt: number;
    sources: number;          // Your content
    userMessage: number;
    messageHistory: number;
  };
  outputTokens: number;       // AI response
  
  // Costs
  totalCost: number;          // USD
  costPerToken: number;
}
```

**How to capture:**
```typescript
// Track each request
async function trackTokens(request, response) {
  const metrics = {
    requestId: generateId(),
    inputTokens: {
      systemPrompt: countTokens(systemPrompt),
      sources: countTokens(formatSources(sources)),
      userMessage: countTokens(request.message)
    },
    outputTokens: response.usage.completion_tokens,
    totalCost: calculateCost(totalTokens)
  };
  
  // Save to database
  await saveMetrics(metrics);
}
```

### 2. Usage Pattern Metrics

**What to track:**
```typescript
interface UsageMetrics {
  messageType: 'greeting' | 'simple' | 'complex';
  messageLength: number;
  sourcesProvided: number;
  sourcesActuallyUsed: number;    // Did AI reference them?
  responseTime: number;
  userSatisfaction?: 'up' | 'down';
}
```

**How to detect simple messages:**
```typescript
function classifyMessage(message) {
  // Greetings - don't need sources
  if (/^(hi|hello|hey|thanks|bye)$/i.test(message.trim())) {
    return 'greeting';
  }
  
  // Simple questions
  if (message.length < 30 && !message.includes('?')) {
    return 'simple';
  }
  
  // Complex questions
  return 'complex';
}
```

### 3. Cost Analysis Metrics

**Daily/Monthly tracking:**
```typescript
interface CostMetrics {
  date: string;
  totalRequests: number;
  totalCost: number;
  avgCostPerRequest: number;
  
  // By message type
  greetingCosts: number;      // Should be $0 if optimized
  simpleCosts: number;
  complexCosts: number;
  
  // Source utilization
  avgSourcesPerRequest: number;
  sourceUtilizationRate: number;  // % of sources actually used
}
```

## 🎯 What You Can Do With These Metrics

### 1. Cost Optimization Decisions

```typescript
// Monthly analysis
function analyzeCosts(monthlyMetrics) {
  const insights = {
    totalSpent: monthlyMetrics.totalCost,
    wastedOnGreetings: monthlyMetrics.greetingCosts,
    averagePerRequest: monthlyMetrics.avgCostPerRequest,
    
    recommendations: []
  };
  
  // If spending too much on greetings
  if (insights.wastedOnGreetings > insights.totalSpent * 0.2) {
    insights.recommendations.push('Add greeting detection to skip sources');
  }
  
  // If low source utilization  
  if (monthlyMetrics.sourceUtilizationRate < 0.3) {
    insights.recommendations.push('Consider source filtering');
  }
  
  return insights;
}
```

### 2. Performance Monitoring

```typescript
// Real-time alerts
function checkPerformance(dailyMetrics) {
  // Cost spike alert
  if (dailyMetrics.avgCostPerRequest > historicalAverage * 1.5) {
    alert('Daily cost increased 50% - investigate');
  }
  
  // Volume spike alert
  if (dailyMetrics.totalRequests > historicalAverage * 2) {
    alert('Request volume doubled - check capacity');
  }
}
```

### 3. Business Intelligence

```typescript
// Usage patterns
function getBusinessInsights(metrics) {
  return {
    peakHours: identifyPeakUsage(metrics),
    commonQuestions: analyzeQuestionTypes(metrics),
    userBehavior: analyzeConversationPatterns(metrics),
    
    // Business impact
    supportTicketsReduced: calculateTicketReduction(metrics),
    userSatisfaction: calculateSatisfactionTrend(metrics),
    costPerResolution: calculateResolutionCost(metrics)
  };
}
```

### 4. Future Planning

**Capacity Planning:**
```typescript
function projectFutureCosts(currentMetrics, growthRate) {
  const projection = {
    nextMonthRequests: currentMetrics.monthlyRequests * (1 + growthRate),
    nextMonthCost: calculateProjectedCost(),
    recommendedApproach: 'direct' // or 'training' if volume is very high
  };
  
  // Switch recommendation at break-even point
  if (projection.nextMonthRequests > 75000) {
    projection.recommendedApproach = 'training';
    projection.migrationCost = 55000;
    projection.breakEvenMonths = 18;
  }
  
  return projection;
}
```

## 🚀 Quick Start

### 1. Start Simple (Week 1)
```typescript
<AIChatbot
  chatContext="limited"
  sources={yourSources}
  // Add basic tracking
  onResponse={(response) => trackBasicMetrics(response)}
/>
```

### 2. Add Metrics (Week 2-4)
```typescript
// Implement token tracking
const metrics = useTokenTracking();

<AIChatbot
  sources={yourSources}
  onRequest={(request) => metrics.startTracking(request)}
  onResponse={(response) => metrics.endTracking(response)}
/>
```

### 3. Analyze & Optimize (Month 2+)
- Review monthly metrics
- Identify optimization opportunities
- Only implement complex solutions if data shows clear ROI

## 📝 Key Takeaways

1. **Start with Direct Sources** - Works for 95% of use cases
2. **Track Everything** - Metrics drive smart decisions
3. **Optimize When Needed** - Only if data shows clear benefit
4. **Training-Based** - Only for 75K+ requests/month
5. **Package Distribution** - Always use Direct Sources

**Most Important**: Don't over-engineer. Simple solutions usually win.