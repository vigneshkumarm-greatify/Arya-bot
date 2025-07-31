import React, { useState, useEffect, useRef } from 'react';
import Draggable from 'react-draggable';
import { 
  XMarkIcon, 
  PaperAirplaneIcon, 
  ChatBubbleLeftIcon,
  PauseIcon,
  PlayIcon,
  MicrophoneIcon
} from '@heroicons/react/24/outline';
import { v4 as uuidv4 } from 'uuid';
import ImprovedVoiceRecorder from './components/ImprovedVoiceRecorder';
import { OpenAIService } from './services/OpenAIService';
import { Message, ContentItem, VoiceData, AIChatProps } from './types';

const AIchat: React.FC<AIChatProps> = ({ 
  onClose,
  // AI Configuration (future-proof)
  openaiApiKey,
  aiProvider,
  apiEndpoint,
  // Context
  chatContext = 'general',
  chatContextContent = '',
  // Customization
  title = 'Greatify AI',
  subtitle = 'Online • Ready to help',
  welcomeMessage,
  theme = 'light',
  position = 'bottom-right',
  // Features
  enableVoice = true,
  enableDragging = true,
  showNewChatButton = true,
  // Styling
  primaryColor = '#00773F',
  fontFamily = 'Yellix, sans-serif',
  borderRadius = '12px',
  // Callbacks
  onMessageSent,
  onMessageReceived,
  onError
}) => {
  // State management
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [playing, setPlaying] = useState<string | null>(null);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [playProgress, setPlayProgress] = useState<Record<string, number>>({});
  const [dragging, setDragging] = useState(false);
  const [openaiService, setOpenaiService] = useState<OpenAIService | null>(null);
  const [serviceType, setServiceType] = useState<'openai' | 'external' | null>(null);
  const [initError, setInitError] = useState<string | null>(null);
  
  // Refs
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const playbackIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-scroll functionality exactly like ExamX
  const scrollToBottom = (smooth: boolean = true) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: smooth ? 'smooth' : 'auto',
        block: 'end',
      });
    }
  };

  // Check if user is near bottom of scroll area
  const isNearBottom = (): boolean => {
    if (!messagesContainerRef.current) return true;

    const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
    const threshold = 100; // pixels from bottom
    return scrollTop + clientHeight >= scrollHeight - threshold;
  };

  // Auto-scroll when messages change (only if user is near bottom)
  useEffect(() => {
    if (messages.length > 0) {
      const shouldAutoScroll = isNearBottom();
      if (shouldAutoScroll) {
        // Small delay to ensure DOM is updated before scrolling
        setTimeout(() => {
          scrollToBottom(true);
        }, 50);
      }
    }
  }, [messages]);

  // Initialize chat service based on provided configuration
  useEffect(() => {
    try {
      // Validate that only one service type is provided
      const configCount = [openaiApiKey, aiProvider, apiEndpoint].filter(Boolean).length;
      
      if (configCount === 0) {
        // If no AI service is configured, default to external backend (backward compatibility)
        setServiceType('external');
        setInitError(null);
        return;
      }
      
      if (configCount > 1) {
        setInitError('Please provide only one AI configuration: openaiApiKey, aiProvider, or apiEndpoint');
        return;
      }

      // Initialize OpenAI service if OpenAI key is provided
      if (openaiApiKey) {
        if (!OpenAIService.isValidApiKey(openaiApiKey)) {
          setInitError('Invalid OpenAI API key format');
          return;
        }
        setOpenaiService(new OpenAIService(openaiApiKey));
        setServiceType('openai');
        setInitError(null);
      }
      // Initialize based on aiProvider configuration
      else if (aiProvider) {
        if (aiProvider.type === 'openai' && aiProvider.apiKey) {
          if (!OpenAIService.isValidApiKey(aiProvider.apiKey)) {
            setInitError('Invalid OpenAI API key format');
            return;
          }
          setOpenaiService(new OpenAIService(aiProvider.apiKey));
          setServiceType('openai');
          setInitError(null);
        } else if (aiProvider.type === 'external') {
          setServiceType('external');
          setInitError(null);
        } else {
          setInitError('Invalid AI provider configuration');
          return;
        }
      }
      // Use external backend (existing functionality)
      else if (apiEndpoint) {
        setServiceType('external');
        setInitError(null);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to initialize AI service';
      setInitError(errorMessage);
      if (onError) {
        onError(errorMessage);
      }
    }
  }, [openaiApiKey, aiProvider, apiEndpoint, onError]);

  // Initialize with welcome message
  useEffect(() => {
    if (serviceType && !initError) {
      initializeChat();
    }
  }, [serviceType, initError, chatContext, chatContextContent]);

  const initializeChat = () => {
    const getDefaultWelcomeMessage = () => {
      if (chatContext === 'liveexam') {
        return "I'm here to help you with your exam. Feel free to ask for hints or clarifications!";
      } else if (chatContext === 'support') {
        return "Hello! I'm your support assistant. How can I help you today?";
      } else {
        return "Hello! I'm your AI assistant. How can I help you today?";
      }
    };

    const welcomeMsg: Message = {
      id: uuidv4(),
      type: 'assistant',
      content: [{
        type: 'text',
        content: welcomeMessage || getDefaultWelcomeMessage()
      }],
      isComplete: true,
      timestamp: Date.now(),
      chatContext,
      chatContextContent
    };
    
    setMessages([welcomeMsg]);
    
    // Scroll to bottom after initializing chat
    setTimeout(() => {
      scrollToBottom(false); // Instant scroll for initial load
    }, 100);
  };

  // Handle dragging states
  const handleStart = () => {
    setDragging(true);
  };

  const handleStop = () => {
    setDragging(false);
  };

  // Prevent body scroll when hovering over modal
  useEffect(() => {
    const handleMouseEnter = () => {
      document.body.style.overflow = 'hidden';
    };

    const handleMouseLeave = () => {
      document.body.style.overflow = '';
    };

    const modalElement = document.getElementById('ai-chat-modal');
    if (modalElement) {
      modalElement.addEventListener('mouseenter', handleMouseEnter);
      modalElement.addEventListener('mouseleave', handleMouseLeave);
    }

    return () => {
      if (modalElement) {
        modalElement.removeEventListener('mouseenter', handleMouseEnter);
        modalElement.removeEventListener('mouseleave', handleMouseLeave);
      }
      document.body.style.overflow = '';
    };
  }, []);

  const getCurrentTime = (): string => {
    const now = new Date();
    return now.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit', 
      hour12: true 
    });
  };

  // Generate waveform bars for voice messages
  const generateWaveformBars = (count: number, played = 0): Array<{ height: number; isPlayed: boolean }> => {
    const bars = [];
    
    for (let i = 0; i < count; i++) {
      const height = Math.abs(
        Math.sin(i * 0.4) * 0.5 + 
        Math.sin(i * 0.12) * 0.3 + 
        Math.sin(i * 0.88) * 0.2 + 
        Math.random() * 0.3
      ) * 100;
      
      const normalizedHeight = Math.floor(height * 0.16 + 10);
      
      bars.push({
        height: normalizedHeight,
        isPlayed: i < (count * played / 100)
      });
    }
    
    return bars;
  };

  // Typing animation exactly like ExamX
  const simulateTyping = (content: ContentItem[]) => {
    // Calculate total content length for adaptive speed
    const totalLength = content.reduce((sum, item) => {
      return sum + (item.type === 'text' ? item.content.length : 0);
    }, 0);

    // Adaptive speed based on content length
    let baseSpeed: number;
    let charsPerInterval: number;

    if (totalLength < 100) {
      baseSpeed = 50; // Slower for short messages to be readable
      charsPerInterval = 1;
    } else if (totalLength < 300) {
      baseSpeed = 30; // Medium speed
      charsPerInterval = 2;
    } else if (totalLength < 600) {
      baseSpeed = 20; // Faster for long messages
      charsPerInterval = 3;
    } else {
      baseSpeed = 15; // Very fast for very long messages
      charsPerInterval = 4;
    }

    return new Promise<void>((resolve) => {
      let currentItemIndex = 0;
      let currentCharIndex = 0;
      let displayedText = '';

      typingIntervalRef.current = setInterval(() => {
        if (currentItemIndex < content.length) {
          const currentItem = content[currentItemIndex];

          if (currentItem.type === 'text') {
            if (currentCharIndex < currentItem.content.length) {
              // Add characters to displayed text
              const endIndex = Math.min(currentCharIndex + charsPerInterval, currentItem.content.length);
              const newChars = currentItem.content.slice(currentCharIndex, endIndex);
              displayedText += newChars;
              currentCharIndex = endIndex;

              // Update the message with current displayed text
              setMessages((prevMessages) => {
                const newMessages = [...prevMessages];
                const lastMessageIndex = newMessages.length - 1;
                
                if (newMessages[lastMessageIndex]) {
                  newMessages[lastMessageIndex] = {
                    ...newMessages[lastMessageIndex],
                    content: [{
                      type: 'text',
                      content: displayedText
                    }],
                    isComplete: false
                  };
                }

                return newMessages;
              });
            } else {
              // Move to next item
              currentItemIndex++;
              currentCharIndex = 0;
            }
          } else if (currentItem.type === 'button') {
            // Add button items immediately
            setMessages((prevMessages) => {
              const newMessages = [...prevMessages];
              const lastMessageIndex = newMessages.length - 1;
              
              if (newMessages[lastMessageIndex]) {
                const currentContent = [...(newMessages[lastMessageIndex].content || [])];
                currentContent.push(currentItem);
                
                newMessages[lastMessageIndex] = {
                  ...newMessages[lastMessageIndex],
                  content: currentContent,
                  isComplete: false
                };
              }

              return newMessages;
            });
            currentItemIndex++;
          }
        } else {
          // Typing complete
          setMessages((prevMessages) => {
            const newMessages = [...prevMessages];
            const lastMessageIndex = newMessages.length - 1;
            
            if (newMessages[lastMessageIndex]) {
              newMessages[lastMessageIndex] = {
                ...newMessages[lastMessageIndex],
                isComplete: true
              };
            }

            return newMessages;
          });

          clearInterval(typingIntervalRef.current!);
          setLoading(false);
          resolve();
        }
      }, baseSpeed);
    });
  };

  // Cleanup typing animation
  useEffect(() => {
    return () => {
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
        typingIntervalRef.current = null;
      }
    };
  }, []);

  // Send text message
  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    // Clear any ongoing typing simulation
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }

    const userMessage: Message = {
      id: uuidv4(),
      type: 'user',
      content: [{
        type: 'text',
        content: input.trim()
      }],
      isComplete: true,
      timestamp: Date.now(),
      chatContext: currentChatContext,
      chatContextContent: currentChatContextContent
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    // Immediately scroll to bottom when user sends a message
    setTimeout(() => {
      scrollToBottom(true);
    }, 100);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/chat_bot_v3/${uuidv4()}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: input.trim(),
          chat_context: currentChatContext,
          chat_context_content: currentChatContextContent,
          message_history: messages.slice(-5) // Last 5 messages for context
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to send message');
      }

      // Get AI response from REST API like ExamX
      const result = await response.json();
      
      if (result.success && result.message) {
        // Create assistant message placeholder for typing effect
        const assistantMessage: Message = {
          id: result.message.id,
          type: 'assistant',
          content: [], // Start with empty content for typing effect
          isComplete: false,
          timestamp: result.message.timestamp,
          chatContext: currentChatContext,
          chatContextContent: currentChatContextContent
        };

        // Add placeholder message
        setMessages(prev => [...prev, assistantMessage]);

        // Start typing animation with the actual content
        await simulateTyping(result.message.content);
      } else {
        setLoading(false);
        throw new Error(result.error || 'Failed to get response');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      setLoading(false);
      
      // Add error message
      const errorMessage: Message = {
        id: uuidv4(),
        type: 'assistant',
        content: [{
          type: 'text',
          content: 'Sorry, I encountered an error. Please try again.'
        }],
        isComplete: true,
        timestamp: Date.now()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  // Handle voice recording completion
  const handleVoiceRecordingComplete = async (voiceData: VoiceData) => {
    setShowVoiceRecorder(false);
    
    const userMessage: Message = {
      id: uuidv4(),
      type: 'user',
      content: [{
        type: 'text',
        content: voiceData.transcription || 'Voice message'
      }],
      isComplete: true,
      voiceData: {
        ...voiceData,
        status: 'uploading'
      },
      timestamp: Date.now(),
      chatContext: currentChatContext,
      chatContextContent: currentChatContextContent
    };

    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    // Immediately scroll to bottom when user sends a voice message
    setTimeout(() => {
      scrollToBottom(true);
    }, 100);

    try {
      // Convert audio URL to blob
      const response = await fetch(voiceData.audioUrl);
      const audioBlob = await response.blob();
      
      const formData = new FormData();
      formData.append('message', audioBlob, 'voice.webm');
      formData.append('chat_context', currentChatContext);
      formData.append('chat_context_content', currentChatContextContent);
      formData.append('message_history', JSON.stringify(messages.slice(-5)));

      const apiResponse = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:3001'}/api/chat_bot_v3/${uuidv4()}`, {
        method: 'POST',
        body: formData,
      });

      if (!apiResponse.ok) {
        throw new Error('Failed to send voice message');
      }

      const result = await apiResponse.json();

      // Update voice message status
      setMessages(prev => prev.map(msg => 
        msg.id === userMessage.id 
          ? { ...msg, voiceData: { ...msg.voiceData!, status: 'completed' } }
          : msg
      ));

      if (result.success && result.message) {
        // Create assistant message placeholder for typing effect
        const assistantMessage: Message = {
          id: result.message.id,
          type: 'assistant',
          content: [], // Start with empty content for typing effect
          isComplete: false,
          timestamp: result.message.timestamp,
          chatContext: currentChatContext,
          chatContextContent: currentChatContextContent
        };

        // Add placeholder message
        setMessages(prev => [...prev, assistantMessage]);

        // Start typing animation with the actual content
        await simulateTyping(result.message.content);
      }
    } catch (error) {
      console.error('Error sending voice message:', error);
      setLoading(false);
      
      // Update voice message status to failed
      setMessages(prev => prev.map(msg => 
        msg.id === userMessage.id 
          ? { ...msg, voiceData: { ...msg.voiceData!, status: 'failed' } }
          : msg
      ));
    }
  };

  // Toggle voice message playback
  const toggleVoicePlayback = (messageId: string) => {
    const message = messages.find(m => m.id === messageId);
    if (!message?.voiceData) return;

    if (playing === messageId) {
      // Pause
      setPlaying(null);
      if (playbackIntervalRef.current) {
        clearInterval(playbackIntervalRef.current);
      }
    } else {
      // Play
      setPlaying(messageId);
      
      const audio = new Audio(message.voiceData.audioUrl);
      const duration = message.voiceData.duration;
      const startTime = Date.now();
      const startProgress = playProgress[messageId] || 0;
      
      audio.currentTime = (startProgress / 100) * duration;
      audio.play();
      
      playbackIntervalRef.current = setInterval(() => {
        const elapsedTime = (Date.now() - startTime) / 1000;
        const newProgress = Math.min(startProgress + (elapsedTime / duration) * 100, 100);
        
        setPlayProgress(prev => ({ ...prev, [messageId]: newProgress }));
        
        if (newProgress >= 100) {
          setPlaying(null);
          if (playbackIntervalRef.current) {
            clearInterval(playbackIntervalRef.current);
          }
        }
      }, 100);
      
      audio.onended = () => {
        setPlaying(null);
        setPlayProgress(prev => ({ ...prev, [messageId]: 100 }));
        if (playbackIntervalRef.current) {
          clearInterval(playbackIntervalRef.current);
        }
      };
    }
  };

  // Handle input key press
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Handle New Chat
  const handleNewChat = () => {
    // Clear any ongoing typing simulation
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
      typingIntervalRef.current = null;
    }

    // Stop any playing audio
    if (playbackIntervalRef.current) {
      clearInterval(playbackIntervalRef.current);
    }

    // Close voice recorder if open
    setShowVoiceRecorder(false);

    // Clear messages and reset states
    setMessages([]);
    setInput('');
    setLoading(false);
    setPlaying(null);
    setPlayProgress({});

    // Re-initialize with welcome message
    initializeChat();
    
    // Scroll to bottom after clearing messages
    setTimeout(() => {
      scrollToBottom(false);
    }, 100);
  };

  return (
    <Draggable 
      onStart={handleStart}
      onStop={handleStop}
      handle=".draggable-handle"
      cancel=".no-drag"
      bounds="parent" 
      defaultPosition={{ x: 0, y: 0 }}
    >
      <div 
        className={`fixed z-[999999] bottom-14 right-5 ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`} 
        style={{ fontFamily: 'Yellix, sans-serif' }}
        id="ai-chat-modal"
      >
        <div className="w-[500px] min-h-[400px] h-[85vh] relative">
          <div className="h-full w-full flex flex-col rounded-2xl overflow-hidden shadow-2xl border border-GreatifyNeutral-200/50 bg-white">
            {/* Header */}
            <div
              style={{
                background: 'linear-gradient(135deg, #00373A 0%, #00773F 100%)',
                boxShadow: '0 4px 30px rgba(0, 55, 58, 0.1)',
              }}
              className="flex items-center justify-between px-4 py-3 relative z-10 draggable-handle"
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-8 h-8 rounded-lg bg-white/10 backdrop-blur-xl flex items-center justify-center">
                    <ChatBubbleLeftIcon className="h-5 w-5 text-white" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-GreatifyGreen-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="flex flex-col">
                  <span className="text-white/90 text-base font-semibold">
                    Greatify AI
                    {currentChatContext === 'liveexam' && (
                      <span className="text-white/60 text-xs ml-2">• Exam Mode</span>
                    )}
                  </span>
                  <span className="text-white/60 text-[11px]">Online • Ready to help</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {messages.length > 0 && (
                  <button
                    onClick={handleNewChat}
                    className="bg-white/10 backdrop-blur-sm font-medium text-sm text-white py-1 px-3 rounded-md hover:bg-white/20 transition-all duration-200 no-drag"
                  >
                    New Chat
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-white/10 text-GreatifyGreen-500 transition-all duration-200 no-drag"
                >
                  <XMarkIcon className="h-5 w-5 stroke-GreatifyGreen-500 stroke-2" />
                </button>
              </div>
            </div>

            {/* Messages - Exact ExamX layout */}
            <div 
              ref={messagesContainerRef}
              className="flex-1 p-4 overflow-y-auto flex flex-col gap-4 bg-gray-50 min-h-0"
            >
              <div className="">
                {messages.map((message, index) => {
                  const messageId = message.id || `message_${index}_${Date.now()}`;

                  if (message.voiceData) {
                    // Voice message rendering
                    return (
                      <div key={messageId} className={`flex mb-3 mt-4 ${message.type === 'assistant' ? 'justify-start' : 'justify-end'}`}>
                        <div className="bg-white py-3 px-4 rounded-2xl w-56 overflow-hidden shadow-sm border border-GreatifyNeutral-200/50">
                          <div className="flex items-center">
                            <button 
                              className="w-10 h-10 rounded-xl bg-GreatifyGreen-500 flex-shrink-0 flex items-center justify-center mr-3 hover:bg-GreatifyGreen-600 transition-all duration-200"
                              onClick={() => toggleVoicePlayback(messageId)}
                            >
                              {playing === messageId ? (
                                <PauseIcon className="h-4 w-4 text-white" />
                              ) : (
                                <PlayIcon className="h-4 w-4 text-white" />
                              )}
                            </button>
                            <div className="flex-1 h-8 flex items-center overflow-hidden">
                              {generateWaveformBars(24, playProgress[messageId] || 0).map((bar, barIndex) => (
                                <div 
                                  key={barIndex}
                                  className={`w-0.5 mx-0.5 rounded-full ${bar.isPlayed ? 'bg-GreatifyGreen-500' : 'bg-GreatifyNeutral-300'}`}
                                  style={{
                                    height: `${bar.height * 0.8}px`
                                  }}
                                ></div>
                              ))}
                            </div>
                          </div>
                          {message.voiceData.status === 'uploading' && (
                            <div className="mt-2 text-xs text-GreatifyNeutral-500">Uploading...</div>
                          )}
                          {message.voiceData.status === 'failed' && (
                            <div className="mt-2 text-xs text-red-500">Failed to upload</div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  // Text message rendering - Exact ExamX structure
                  return (
                    <div key={messageId} className={`flex mb-3 mt-4 ${message.type === 'assistant' ? 'justify-start' : 'justify-end'}`}>
                      {message.type === 'assistant' ? (
                        <div className="flex gap-2 max-w-[85%]">
                          <div className="w-8 h-8 rounded-full bg-GreatifyGreen-600 flex items-center justify-center flex-shrink-0">
                            <ChatBubbleLeftIcon className="h-4 w-4 text-white stroke-2" />
                          </div>
                          <div>
                            <div className="bg-white text-GreatifyNeutral-900 border border-GreatifyNeutral-200/50 py-2 px-3 rounded-lg text-sm leading-relaxed">
                              {message.content.length === 0 ? (
                                <div className="flex items-center">
                                  <div className="flex gap-1.5">
                                    <div
                                      className="h-2 w-2 bg-GreatifyGreen-600 rounded-full animate-bounce"
                                      style={{ animationDelay: '0ms' }}
                                    ></div>
                                    <div
                                      className="h-2 w-2 bg-GreatifyGreen-600 rounded-full animate-bounce"
                                      style={{ animationDelay: '200ms' }}
                                    ></div>
                                    <div
                                      className="h-2 w-2 bg-GreatifyGreen-600 rounded-full animate-bounce"
                                      style={{ animationDelay: '400ms' }}
                                    ></div>
                                  </div>
                                </div>
                              ) : (
                                <div className="whitespace-pre-line">
                                  {message.content.map((item, itemIndex) => (
                                    <React.Fragment key={itemIndex}>
                                      {item.type === 'text' && (
                                        <span
                                          dangerouslySetInnerHTML={{
                                            __html: item.content,
                                          }}
                                        />
                                      )}
                                      {item.type === 'button' && (
                                        <a
                                          href={item.link}
                                          className="inline-flex items-center px-3 py-2 bg-GreatifyGreen-500 text-white rounded-md hover:bg-GreatifyGreen-600 transition-colors duration-200 mt-4"
                                        >
                                          {item.content}
                                        </a>
                                      )}
                                    </React.Fragment>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div className="text-[10px] text-GreatifyNeutral-500 mt-2 text-right">
                              {getCurrentTime()}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="max-w-[85%]">
                          <div className="bg-GreatifyGreen-600 text-white py-2 px-3 rounded-lg text-sm leading-relaxed">
                            {message.content.length > 0 && message.content[0].content}
                          </div>
                          <div className="text-[10px] text-GreatifyNeutral-400 mt-2 text-right">
                            {getCurrentTime()}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Invisible element to scroll to */}
                <div 
                  ref={messagesEndRef}
                  style={{ height: '1px' }} 
                />
              </div>
            </div>

            {/* Input - Exact ExamX styling */}
            <div className="p-4 border-t border-GreatifyNeutral-200/50 relative bg-white sticky bottom-0">
              <div className="flex items-center bg-gray-100 rounded-lg px-2 py-1 border border-gray-300">
                <textarea
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 bg-transparent border-none py-2 px-2 text-sm resize-none min-h-8 max-h-20 overflow-y-auto focus:outline-none text-GreatifyNeutral-900 placeholder-GreatifyNeutral-400 no-drag"
                  placeholder="Type a message..."
                  rows={1}
                  disabled={loading}
                />
                <div className="flex gap-2 pl-2">
                  <button
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-GreatifyNeutral-500 hover:bg-GreatifyNeutral-200/50 transition-all duration-200"
                    onClick={() => setShowVoiceRecorder(true)}
                    disabled={loading}
                  >
                    <MicrophoneIcon className="h-5 w-5" />
                  </button>
                  <button
                    onClick={sendMessage}
                    disabled={!input.trim() || loading}
                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-GreatifyGreen-600 text-white hover:opacity-90 transition-all duration-200 shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <PaperAirplaneIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Voice Recorder */}
              <ImprovedVoiceRecorder
                isVisible={showVoiceRecorder}
                onRecordingComplete={handleVoiceRecordingComplete}
                onCancel={() => setShowVoiceRecorder(false)}
              />
            </div>
          </div>
        </div>
      </div>
    </Draggable>
  );
};

export default AIchat;