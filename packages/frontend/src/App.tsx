import { useState } from 'react';
import AIchat from './views/AIChat/AIchat';
import { ChatBubbleLeftIcon } from '@heroicons/react/24/outline';
import { SourceItem } from './views/AIChat/types';

function App() {
  const [showChat, setShowChat] = useState(false);
  const [chatContext, setChatContext] = useState<'limited' | 'general' | 'liveexam'>('general');
  // Demo sources for limited and general contexts
  const demoSources: SourceItem[] = [
    {
      type: 'pdf',
      content: 'Arya Chatbot is an advanced AI assistant developed by Greatify. It supports voice messages, real-time communication, and context-aware responses. The chatbot can operate in different modes including general assistance, limited context mode, and specialized exam guidance.',
      metadata: {
        title: 'Arya Chatbot Documentation',
        filename: 'arya-docs.pdf',
        page: 1
      }
    },
    {
      type: 'website',
      content: '',
      metadata: {
        title: 'Greatify',
        url: 'https://www.greatify.ai/'
      }
    },
    {
      type: 'api',
      content: 'Current system status: All services operational. Last updated: 2024-01-15 10:30 UTC. Active users: 1,247. Response time: 120ms average.',
      metadata: {
        source: 'System Status API',
        title: 'Real-time Status'
      }
    }
  ];
  
  const [sources] = useState<SourceItem[]>(demoSources);

  return (
    <div className="min-h-screen bg-gradient-to-br from-GreatifyNeutral-50 to-GreatifyNeutral-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-GreatifyNeutral-900 mb-8 text-center">
          Arya Chatbot Demo
        </h1>
        
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-GreatifyNeutral-800 mb-6">
            Chat Context
          </h2>
          
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setChatContext('limited')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                chatContext === 'limited'
                  ? 'bg-GreatifyGreen-500 text-white shadow-md'
                  : 'bg-GreatifyNeutral-100 text-GreatifyNeutral-700 hover:bg-GreatifyNeutral-200'
              }`}
            >
              Limited Context
            </button>
            
            <button
              onClick={() => setChatContext('general')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                chatContext === 'general'
                  ? 'bg-GreatifyGreen-500 text-white shadow-md'
                  : 'bg-GreatifyNeutral-100 text-GreatifyNeutral-700 hover:bg-GreatifyNeutral-200'
              }`}
            >
              General Assistant
            </button>
            
            <button
              onClick={() => setChatContext('liveexam')}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                chatContext === 'liveexam'
                  ? 'bg-GreatifyGreen-500 text-white shadow-md'
                  : 'bg-GreatifyNeutral-100 text-GreatifyNeutral-700 hover:bg-GreatifyNeutral-200'
              }`}
            >
              Live Exam Mode
            </button>
          </div>
          
          <div className="text-GreatifyNeutral-600 mb-6">
            <p className="mb-2">
              <strong>Limited Context:</strong> Uses only provided context and sources for responses.
            </p>
            <p className="mb-2">
              <strong>General Assistant:</strong> Combines general knowledge with provided context sources.
            </p>
            <p>
              <strong>Live Exam Mode:</strong> Specialized assistant that provides hints and guidance without giving direct answers (Socratic method).
            </p>
          </div>
          
          {(chatContext === 'limited' || chatContext === 'general') && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-GreatifyNeutral-800 mb-4">
                Demo Sources (these would be provided via props)
              </h3>
              <div className="bg-GreatifyNeutral-50 rounded-lg p-4 text-sm text-GreatifyNeutral-600">
                <p className="mb-2">
                  <strong>PDF Source:</strong> Company documentation about product features and policies
                </p>
                <p className="mb-2">
                  <strong>Website Source:</strong> Knowledge base articles from support site
                </p>
                <p>
                  <strong>API Source:</strong> Real-time data from internal databases
                </p>
              </div>
            </div>
          )}
          
          <button
            onClick={() => setShowChat(true)}
            className="flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-GreatifyGreen-500 to-GreatifyGreen-600 text-white rounded-xl font-semibold hover:opacity-90 transition-all duration-200 shadow-lg"
          >
            <ChatBubbleLeftIcon className="h-6 w-6" />
            Open Chat Assistant
          </button>
        </div>
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-semibold text-GreatifyNeutral-800 mb-6">
            Features
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 bg-GreatifyNeutral-50 rounded-xl">
              <h3 className="font-semibold text-GreatifyNeutral-800 mb-2">Voice Messages</h3>
              <p className="text-GreatifyNeutral-600 text-sm">
                Record and send voice messages with real-time transcription using Whisper API.
              </p>
            </div>
            
            <div className="p-4 bg-GreatifyNeutral-50 rounded-xl">
              <h3 className="font-semibold text-GreatifyNeutral-800 mb-2">Draggable Interface</h3>
              <p className="text-GreatifyNeutral-600 text-sm">
                Drag and reposition the chat window anywhere on screen.
              </p>
            </div>
            
            <div className="p-4 bg-GreatifyNeutral-50 rounded-xl">
              <h3 className="font-semibold text-GreatifyNeutral-800 mb-2">Real-time Communication</h3>
              <p className="text-GreatifyNeutral-600 text-sm">
                Socket.io integration for instant messaging and typing indicators.
              </p>
            </div>
            
            <div className="p-4 bg-GreatifyNeutral-50 rounded-xl">
              <h3 className="font-semibold text-GreatifyNeutral-800 mb-2">Context-Aware</h3>
              <p className="text-GreatifyNeutral-600 text-sm">
                Switch between general assistance and specialized exam guidance modes.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {showChat && (
        <AIchat
          onClose={() => setShowChat(false)}
          chatContext={chatContext}
          chatContextContent={chatContext === 'liveexam' ? JSON.stringify({
            examId: 'demo-exam',
            questionId: "demo-question",
            question: `$editorvalue<div>
            <h1>Python Challenge — Spiral Matrix</h1>
            <br>
            <strong>Question:</strong><br>
            Write a function <code>spiral_matrix(n)</code> that returns an <code>n x n</code> matrix filled with the numbers from <code>1</code> to <code>n^2</code> in spiral order (clockwise).<br>
            <br>
            <strong>Example Input:</strong><br>
            <code>n = 3</code><br>
            <br>
            <strong>Example Output:</strong><br>
            <code>[<br>
            &nbsp;&nbsp;[1, 2, 3],<br>
            &nbsp;&nbsp;[8, 9, 4],<br>
            &nbsp;&nbsp;[7, 6, 5]<br>
            ]</code><br>
            <br>
            <strong>Requirements:</strong><br>
            1. No external libraries allowed.<br>
            2. The function should work for any <code>n &gt;= 1</code>.<br>
            3. Your solution should aim for <code>O(n^2)</code> time complexity.<br>
          </div>`,
            timeRemaining: 3600,
            subject: 'Computer Science'
          }) : 'This is demo context content that would be provided by the parent application.'}
          sources={chatContext !== 'liveexam' ? sources : undefined}
        />
      )}
    </div>
  );
}

export default App;