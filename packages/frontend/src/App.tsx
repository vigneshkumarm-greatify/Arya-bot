import { useState } from 'react';
import AIchat from './views/AIChat/AIchat';
import { ChatBubbleLeftIcon } from '@heroicons/react/24/outline';

function App() {
  const [showChat, setShowChat] = useState(false);
  const [chatContext, setChatContext] = useState<'general' | 'liveexam'>('general');

  return (
    <div className="min-h-screen bg-gradient-to-br from-GreatifyNeutral-50 to-GreatifyNeutral-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-GreatifyNeutral-900 mb-8 text-center">
          Standalone Chatbot Demo
        </h1>
        
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-GreatifyNeutral-800 mb-6">
            Chat Context
          </h2>
          
          <div className="flex gap-4 mb-8">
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
              <strong>General Assistant:</strong> Regular AI assistant for general questions and tasks.
            </p>
            <p>
              <strong>Live Exam Mode:</strong> Specialized assistant that provides hints and guidance without giving direct answers (Socratic method).
            </p>
          </div>
          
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
            questionId: 'demo-question',
            timeRemaining: 3600,
            subject: 'Computer Science'
          }) : ''}
        />
      )}
    </div>
  );
}

export default App;