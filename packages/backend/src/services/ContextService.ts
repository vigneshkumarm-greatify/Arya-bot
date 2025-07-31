export interface ContextData {
  id: string;
  type: string;
  content: string;
  relevanceScore: number;
}

export class ContextService {
  private contexts: Map<string, ContextData>;

  constructor() {
    this.contexts = new Map();
    this.initializeDefaultContexts();
  }

  private initializeDefaultContexts(): void {
    // Initialize with some default contexts for demonstration
    const defaultContexts: ContextData[] = [
      {
        id: 'general_help',
        type: 'general',
        content: 'I can help with general questions, explanations, and assistance.',
        relevanceScore: 0.5
      },
      {
        id: 'exam_guidance',
        type: 'educational',
        content: 'I provide educational guidance using the Socratic method, helping students learn through questions and hints rather than direct answers.',
        relevanceScore: 0.8
      },
      {
        id: 'programming_help',
        type: 'technical',
        content: 'I can help with programming concepts, debugging approaches, and coding best practices.',
        relevanceScore: 0.7
      },
      {
        id: 'math_concepts',
        type: 'educational',
        content: 'I can explain mathematical concepts, problem-solving strategies, and mathematical reasoning.',
        relevanceScore: 0.7
      }
    ];

    defaultContexts.forEach(context => {
      this.contexts.set(context.id, context);
    });
  }

  async getRelevantContexts(message: string, limit: number = 3): Promise<ContextData[]> {
    const messageLower = message.toLowerCase();
    const contexts = Array.from(this.contexts.values());
    
    // Calculate relevance scores based on keyword matching
    const scoredContexts = contexts.map(context => {
      let score = context.relevanceScore;
      
      // Boost score based on content relevance
      const contextWords = context.content.toLowerCase().split(' ');
      const messageWords = messageLower.split(' ');
      
      // Simple keyword matching
      const commonWords = contextWords.filter(word => 
        word.length > 3 && messageWords.some(msgWord => 
          msgWord.includes(word) || word.includes(msgWord)
        )
      );
      
      score += commonWords.length * 0.1;
      
      // Specific keyword boosts
      if (messageLower.includes('exam') || messageLower.includes('test') || messageLower.includes('quiz')) {
        if (context.type === 'educational') score += 0.5;
      }
      
      if (messageLower.includes('code') || messageLower.includes('program') || messageLower.includes('debug')) {
        if (context.type === 'technical') score += 0.5;
      }
      
      if (messageLower.includes('math') || messageLower.includes('calculate') || messageLower.includes('equation')) {
        if (context.id === 'math_concepts') score += 0.5;
      }
      
      return { ...context, relevanceScore: score };
    });
    
    // Sort by relevance score and return top contexts
    return scoredContexts
      .sort((a, b) => b.relevanceScore - a.relevanceScore)
      .slice(0, limit);
  }

  addContext(context: ContextData): void {
    this.contexts.set(context.id, context);
  }

  removeContext(contextId: string): boolean {
    return this.contexts.delete(contextId);
  }

  getContext(contextId: string): ContextData | undefined {
    return this.contexts.get(contextId);
  }

  getAllContexts(): ContextData[] {
    return Array.from(this.contexts.values());
  }

  updateContextRelevance(contextId: string, newScore: number): boolean {
    const context = this.contexts.get(contextId);
    if (context) {
      context.relevanceScore = newScore;
      this.contexts.set(contextId, context);
      return true;
    }
    return false;
  }

  // Method to analyze context switching needs
  shouldSwitchContext(currentContext: string, message: string): { shouldSwitch: boolean; suggestedContext?: string } {
    const messageLower = message.toLowerCase();
    
    // Detect context switch indicators
    if (currentContext !== 'liveexam' && (
      messageLower.includes('exam') || 
      messageLower.includes('test') || 
      messageLower.includes('quiz') ||
      messageLower.includes('homework')
    )) {
      return { shouldSwitch: true, suggestedContext: 'liveexam' };
    }
    
    if (currentContext === 'liveexam' && (
      messageLower.includes('general') ||
      messageLower.includes('normal') ||
      messageLower.includes('regular chat')
    )) {
      return { shouldSwitch: true, suggestedContext: 'general' };
    }
    
    return { shouldSwitch: false };
  }

  // Get context-appropriate system prompt
  getSystemPrompt(contextType: string): string {
    switch (contextType) {
      case 'liveexam':
        return "You are an educational AI assistant using the Socratic method. Guide students through learning with questions and hints, never providing direct answers.";
      
      case 'technical':
        return "You are a technical AI assistant specializing in programming and development. Provide clear explanations and best practices.";
      
      case 'general':
      default:
        return "You are a helpful AI assistant. Provide clear, accurate, and helpful responses to user questions.";
    }
  }
}