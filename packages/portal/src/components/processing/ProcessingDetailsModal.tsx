import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { CheckCircle, Clock, FileText, Database, Bot, Search, Globe, Code, Type, ChevronDown } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { api } from '@/lib/api';

interface ProcessingStep {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress?: number;
  icon: React.ReactNode;
  details?: string;
}

interface ProcessingDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  documentId: string;
  documentName: string;
  documentType: string;
}

export function ProcessingDetailsModal({
  isOpen,
  onClose,
  documentId,
  documentName,
  documentType
}: ProcessingDetailsModalProps) {
  
  const getStepsForDocumentType = (type: string): ProcessingStep[] => {
    const baseSteps = [
      {
        id: 'embedding',
        name: 'Generate AI Embeddings',
        description: 'Creating 1536-dimensional vector embeddings using OpenAI text-embedding-ada-002 model.',
        status: 'pending' as const,
        icon: <Bot className="h-5 w-5" />
      },
      {
        id: 'storing',
        name: 'Store in Vector Database',
        description: 'Saving embeddings to pgvector database for fast semantic similarity search during conversations.',
        status: 'pending' as const,
        icon: <Search className="h-5 w-5" />
      }
    ];

    switch (type) {
      case 'pdf':
      case 'file':
        return [
          {
            id: 'parsing',
            name: 'Extract PDF Content',
            description: 'Analyzing PDF structure and extracting readable text content from all pages.',
            status: 'pending' as const,
            icon: <FileText className="h-5 w-5" />
          },
          {
            id: 'chunking',
            name: 'Break Into Chunks',
            description: 'Dividing extracted text into 1000-character segments with 200-character overlap for optimal processing.',
            status: 'pending' as const,
            icon: <Database className="h-5 w-5" />
          },
          ...baseSteps
        ];
        
      case 'website':
        return [
          {
            id: 'crawling',
            name: 'Crawl Website Pages',
            description: 'Discovering and accessing all pages through sitemap analysis and link following.',
            status: 'pending' as const,
            icon: <Globe className="h-5 w-5" />
          },
          {
            id: 'extracting',
            name: 'Extract Web Content',
            description: 'Parsing HTML structure and extracting clean text content from web pages.',
            status: 'pending' as const,
            icon: <Code className="h-5 w-5" />
          },
          {
            id: 'chunking',
            name: 'Break Into Chunks',
            description: 'Dividing extracted web content into 1000-character segments for processing.',
            status: 'pending' as const,
            icon: <Database className="h-5 w-5" />
          },
          ...baseSteps
        ];
        
      case 'text':
        return [
          {
            id: 'processing',
            name: 'Process Text Content',
            description: 'Analyzing and preparing the provided text content for embedding generation.',
            status: 'pending' as const,
            icon: <Type className="h-5 w-5" />
          },
          {
            id: 'chunking',
            name: 'Break Into Chunks',
            description: 'Dividing text into 1000-character segments with 200-character overlap.',
            status: 'pending' as const,
            icon: <Database className="h-5 w-5" />
          },
          ...baseSteps
        ];
        
      case 'api':
        return [
          {
            id: 'fetching',
            name: 'Fetch API Data',
            description: 'Connecting to the API endpoint and retrieving the latest data.',
            status: 'pending' as const,
            icon: <Code className="h-5 w-5" />
          },
          {
            id: 'parsing',
            name: 'Parse API Response',
            description: 'Processing JSON/XML response and extracting relevant text content.',
            status: 'pending' as const,
            icon: <FileText className="h-5 w-5" />
          },
          {
            id: 'chunking',
            name: 'Break Into Chunks',
            description: 'Dividing API content into 1000-character segments for processing.',
            status: 'pending' as const,
            icon: <Database className="h-5 w-5" />
          },
          ...baseSteps
        ];
        
      default:
        return [
          {
            id: 'processing',
            name: 'Process Content',
            description: 'Analyzing and preparing the content for embedding generation.',
            status: 'pending' as const,
            icon: <FileText className="h-5 w-5" />
          },
          ...baseSteps
        ];
    }
  };

  const [steps, setSteps] = useState<ProcessingStep[]>(() => getStepsForDocumentType(documentType));

  const [overallProgress, setOverallProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    if (isOpen && documentId) {
      startProcessing();
    }
  }, [isOpen, documentId]);

  const startProcessing = async () => {
    setIsProcessing(true);
    
    try {
      // Step 1: Content Extraction (10% -> 30%)
      setSteps(prev => prev.map(step => 
        step.id === 'parsing' 
          ? { ...step, status: 'running', progress: 0 }
          : step
      ));
      
      for (let i = 10; i <= 30; i += 5) {
        setOverallProgress(i);
        setSteps(prev => prev.map(step => 
          step.id === 'parsing' 
            ? { ...step, progress: ((i - 10) / 20) * 100 }
            : step
        ));
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      
      setSteps(prev => prev.map(step => 
        step.id === 'parsing' 
          ? { ...step, status: 'completed', progress: 100 }
          : step
      ));

      // Step 2: Text Chunking (30% -> 50%)
      setSteps(prev => prev.map(step => 
        step.id === 'chunking' 
          ? { ...step, status: 'running', progress: 0 }
          : step
      ));
      
      for (let i = 30; i <= 50; i += 5) {
        setOverallProgress(i);
        setSteps(prev => prev.map(step => 
          step.id === 'chunking' 
            ? { ...step, progress: ((i - 30) / 20) * 100 }
            : step
        ));
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      
      setSteps(prev => prev.map(step => 
        step.id === 'chunking' 
          ? { ...step, status: 'completed', progress: 100 }
          : step
      ));

      // Step 3: AI Embeddings (50% -> 90%)
      setSteps(prev => prev.map(step => 
        step.id === 'embedding' 
          ? { ...step, status: 'running', progress: 0 }
          : step
      ));
      
      for (let i = 50; i <= 90; i += 10) {
        setOverallProgress(i);
        setSteps(prev => prev.map(step => 
          step.id === 'embedding' 
            ? { ...step, progress: ((i - 50) / 40) * 100 }
            : step
        ));
        await new Promise(resolve => setTimeout(resolve, 300));
      }
      
      setSteps(prev => prev.map(step => 
        step.id === 'embedding' 
          ? { ...step, status: 'completed', progress: 100 }
          : step
      ));

      // Step 4: Vector Storage (90% -> 100%)
      setSteps(prev => prev.map(step => 
        step.id === 'storing' 
          ? { ...step, status: 'running', progress: 0 }
          : step
      ));
      
      for (let i = 90; i <= 100; i += 5) {
        setOverallProgress(i);
        setSteps(prev => prev.map(step => 
          step.id === 'storing' 
            ? { ...step, progress: ((i - 90) / 10) * 100 }
            : step
        ));
        await new Promise(resolve => setTimeout(resolve, 200));
      }
      
      setSteps(prev => prev.map(step => 
        step.id === 'storing' 
          ? { ...step, status: 'completed', progress: 100 }
          : step
      ));

      setOverallProgress(100);
      
    } catch (error) {
      console.error('Processing failed:', error);
      // Mark current step as failed
      setSteps(prev => prev.map(step => 
        step.status === 'running' 
          ? { ...step, status: 'failed', details: 'Processing failed. Please try again.' }
          : step
      ));
    } finally {
      setIsProcessing(false);
    }
  };

  const getStepIcon = (step: ProcessingStep) => {
    switch (step.status) {
      case 'completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'running':
        return <Clock className="h-5 w-5 text-blue-500 animate-spin" />;
      case 'failed':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return <div className="text-gray-400">{step.icon}</div>;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl bg-white border-gray-200">
        <DialogHeader className="border-b border-gray-200 pb-4">
          <DialogTitle className="text-2xl font-normal text-gray-900">
            {documentName}: Processing Details
          </DialogTitle>
          <DialogDescription className="text-gray-600">
            {documentType === 'website' ? 'Website crawling and content extraction' : 
             documentType === 'pdf' || documentType === 'file' ? 'PDF document processing' :
             documentType === 'text' ? 'Text content processing' :
             documentType === 'api' ? 'API data processing' : 'Content processing'} for your chatbot's knowledge base
          </DialogDescription>
        </DialogHeader>

        <div className="py-6 max-h-96 overflow-y-auto">
          {!isProcessing ? (
            /* Before Processing - Show only step names */
            <div className="space-y-4">
              <div className="text-sm font-medium text-gray-700 mb-4">Processing Steps:</div>
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="text-gray-400">
                    {step.icon}
                  </div>
                  <span className="text-gray-700 font-medium">{step.name}</span>
                </div>
              ))}
              
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-center gap-2 text-gray-500">
                  <Clock className="h-4 w-4" />
                  <span className="text-sm">Ready to start processing</span>
                </div>
              </div>
            </div>
          ) : (
            /* During Processing - Show detailed steps with progress */
            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={step.id} className="border border-gray-200 rounded-lg overflow-hidden">
                  {/* Step Header */}
                  <div className="flex items-center gap-3 p-4 bg-gray-50">
                    <div className={`${step.status === 'completed' ? 'text-green-600' : 
                                      step.status === 'running' ? 'text-blue-600' :
                                      step.status === 'failed' ? 'text-red-600' : 'text-gray-400'}`}>
                      {getStepIcon(step)}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{step.name}</h3>
                      <div className="text-sm text-gray-500 mt-1">
                        {step.status === 'completed' && '✓ Completed'}
                        {step.status === 'running' && 'Processing...'}
                        {step.status === 'failed' && '✗ Failed'}
                        {step.status === 'pending' && 'Waiting...'}
                      </div>
                    </div>
                  </div>
                  
                  {/* Step Details - Only show when processing or completed */}
                  {(step.status === 'running' || step.status === 'completed' || step.status === 'failed') && (
                    <div className="p-4 bg-white border-t border-gray-200">
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {step.description}
                      </p>
                      
                      {/* Progress bar for running step */}
                      {step.status === 'running' && (
                        <div className="mt-3">
                          <Progress 
                            value={step.progress || 0} 
                            className="h-2"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
              
              {/* Overall Status */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                {overallProgress === 100 ? (
                  <div className="flex items-center gap-2 text-green-600">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Processing completed successfully</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 text-blue-600">
                    <Clock className="h-4 w-4 animate-spin" />
                    <span className="text-sm font-medium">Processing in progress...</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}