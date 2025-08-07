import { SourceItem } from './ChatbotService.js';

export interface TokenMetrics {
  requestId: string;
  timestamp: Date;
  organizationId?: string;
  projectId?: string;
  
  // Token breakdown
  inputTokens: {
    systemPrompt: number;
    contextContent: number;
    sources: {
      total: number;
      byType: Record<string, number>;
      bySource: Array<{
        type: string;
        title: string;
        tokens: number;
      }>;
    };
    messageHistory: number;
    userMessage: number;
  };
  outputTokens: {
    response: number;
  };
  
  // Totals
  totalInputTokens: number;
  totalOutputTokens: number;
  totalTokens: number;
  
  // Costs (GPT-4 pricing: $0.03/1K input, $0.06/1K output)
  estimatedCost: {
    input: number;
    output: number;
    total: number;
  };
  
  // Performance
  latency: {
    total: number;
    firstToken?: number;
  };
  
  // Source utilization
  sourceUtilization: {
    sourcesProvided: number;
    sourcesReferencedInResponse: number;
    utilizationRate: number;
  };
}

export interface UsageMetrics {
  messageType: 'greeting' | 'simple_question' | 'complex_question' | 'followup';
  messageLength: number;
  hasQuestionWords: boolean;
  estimatedComplexity: 'low' | 'medium' | 'high';
  sourcesProvided: number;
  sourceTypes: string[];
}

export class MetricsService {
  private readonly PRICING = {
    'gpt-4': { input: 0.03, output: 0.06 }, // per 1K tokens
    'gpt-3.5-turbo': { input: 0.001, output: 0.002 }
  };

  async captureMetrics(
    request: {
      message: string;
      chatContext: string;
      chatContextContent?: string;
      sources?: SourceItem[];
      messageHistory?: any[];
      organizationId?: string;
      projectId?: string;
    },
    response: {
      content: string;
      model: string;
      usage?: any;
    },
    timing: {
      startTime: number;
      firstTokenTime?: number;
      endTime: number;
    }
  ): Promise<TokenMetrics> {
    
    const metrics: TokenMetrics = {
      requestId: this.generateRequestId(),
      timestamp: new Date(),
      organizationId: request.organizationId,
      projectId: request.projectId,
      
      inputTokens: {
        systemPrompt: this.estimateTokens(this.buildSystemPrompt()),
        contextContent: this.estimateTokens(request.chatContextContent || ''),
        sources: this.calculateSourceTokens(request.sources || []),
        messageHistory: this.estimateTokens(this.formatHistory(request.messageHistory || [])),
        userMessage: this.estimateTokens(request.message)
      },
      
      outputTokens: {
        response: response.usage?.completion_tokens || this.estimateTokens(response.content)
      },
      
      totalInputTokens: 0,
      totalOutputTokens: 0,
      totalTokens: 0,
      
      estimatedCost: {
        input: 0,
        output: 0,
        total: 0
      },
      
      latency: {
        total: timing.endTime - timing.startTime,
        firstToken: timing.firstTokenTime ? timing.firstTokenTime - timing.startTime : undefined
      },
      
      sourceUtilization: this.analyzeSourceUtilization(
        request.sources || [],
        response.content
      )
    };
    
    // Calculate totals
    metrics.totalInputTokens = this.sumInputTokens(metrics.inputTokens);
    metrics.totalOutputTokens = metrics.outputTokens.response;
    metrics.totalTokens = metrics.totalInputTokens + metrics.totalOutputTokens;
    
    // Calculate costs
    const pricing = this.PRICING[response.model as keyof typeof this.PRICING] || this.PRICING['gpt-4'];
    metrics.estimatedCost = {
      input: (metrics.totalInputTokens / 1000) * pricing.input,
      output: (metrics.totalOutputTokens / 1000) * pricing.output,
      total: 0
    };
    metrics.estimatedCost.total = metrics.estimatedCost.input + metrics.estimatedCost.output;
    
    // Log metrics for now (in production, save to database)
    console.log('📊 Request Metrics:', {
      requestId: metrics.requestId,
      totalCost: `$${metrics.estimatedCost.total.toFixed(4)}`,
      totalTokens: metrics.totalTokens,
      latency: `${metrics.latency.total}ms`,
      utilizationRate: `${(metrics.sourceUtilization.utilizationRate * 100).toFixed(1)}%`
    });
    
    return metrics;
  }

  analyzeUsagePatterns(message: string, sources: SourceItem[]): UsageMetrics {
    return {
      messageType: this.classifyMessageType(message),
      messageLength: message.length,
      hasQuestionWords: /\b(what|how|why|when|where|which|who)\b/i.test(message),
      estimatedComplexity: this.estimateComplexity(message),
      sourcesProvided: sources.length,
      sourceTypes: [...new Set(sources.map(s => s.type))]
    };
  }

  private estimateTokens(text: string): number {
    if (!text) return 0;
    // Rough estimation: 1 token ≈ 4 characters for English text
    return Math.ceil(text.length / 4);
  }

  private calculateSourceTokens(sources: SourceItem[]): any {
    const byType: Record<string, number> = {};
    const bySource: any[] = [];
    let total = 0;
    
    for (const source of sources) {
      const tokens = this.estimateTokens(source.content || '');
      total += tokens;
      
      byType[source.type] = (byType[source.type] || 0) + tokens;
      
      bySource.push({
        type: source.type,
        title: source.metadata?.title || 'Untitled',
        tokens
      });
    }
    
    return { total, byType, bySource };
  }

  private analyzeSourceUtilization(sources: SourceItem[], response: string): any {
    const sourcesProvided = sources.length;
    let sourcesReferenced = 0;
    
    // Simple heuristic: check if source titles/content snippets appear in response
    for (const source of sources) {
      const title = source.metadata?.title || '';
      const snippet = source.content?.substring(0, 50) || '';
      
      // Check if response references this source
      if ((title && response.toLowerCase().includes(title.toLowerCase())) ||
          (snippet && response.toLowerCase().includes(snippet.toLowerCase()))) {
        sourcesReferenced++;
      }
    }
    
    return {
      sourcesProvided,
      sourcesReferencedInResponse: sourcesReferenced,
      utilizationRate: sourcesProvided > 0 ? sourcesReferenced / sourcesProvided : 0
    };
  }

  private sumInputTokens(input: any): number {
    return input.systemPrompt + 
           input.contextContent + 
           input.sources.total + 
           input.messageHistory + 
           input.userMessage;
  }

  private classifyMessageType(message: string): 'greeting' | 'simple_question' | 'complex_question' | 'followup' {
    const msg = message.toLowerCase().trim();
    
    // Greetings
    if (/^(hi|hello|hey|good morning|good afternoon|good evening)$/i.test(msg)) {
      return 'greeting';
    }
    
    // Simple questions
    if (message.length < 30 && !message.includes('?')) {
      return 'simple_question';
    }
    
    // Complex questions
    if (message.includes('?') && message.length > 50) {
      return 'complex_question';
    }
    
    return 'simple_question';
  }

  private estimateComplexity(message: string): 'low' | 'medium' | 'high' {
    if (message.length < 20) return 'low';
    if (message.length < 100) return 'medium';
    return 'high';
  }

  private generateRequestId(): string {
    return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private buildSystemPrompt(): string {
    return 'System prompt placeholder'; // This would be the actual system prompt
  }

  private formatHistory(history: any[]): string {
    return history.map(msg => `${msg.type}: ${msg.content}`).join('\n');
  }

  // Utility method to get daily cost summary
  getDailyCostSummary(metrics: TokenMetrics[]): any {
    const today = new Date().toDateString();
    const todayMetrics = metrics.filter(m => m.timestamp.toDateString() === today);
    
    return {
      date: today,
      totalRequests: todayMetrics.length,
      totalCost: todayMetrics.reduce((sum, m) => sum + m.estimatedCost.total, 0),
      totalTokens: todayMetrics.reduce((sum, m) => sum + m.totalTokens, 0),
      avgCostPerRequest: todayMetrics.length > 0 
        ? todayMetrics.reduce((sum, m) => sum + m.estimatedCost.total, 0) / todayMetrics.length 
        : 0,
      avgTokensPerRequest: todayMetrics.length > 0
        ? todayMetrics.reduce((sum, m) => sum + m.totalTokens, 0) / todayMetrics.length
        : 0
    };
  }
}