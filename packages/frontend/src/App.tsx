import { useState } from "react";
import AIchat from "./views/AIChat/AIchat";
import {
  ChatBubbleLeftIcon,
  DocumentIcon,
  GlobeAltIcon,
  ServerIcon,
  ClockIcon,
  ShieldCheckIcon,
  MicrophoneIcon,
  ArrowsPointingOutIcon,
  BoltIcon,
  CheckCircleIcon,
  CogIcon,
  InformationCircleIcon,
} from "@heroicons/react/24/outline";
import { SourceItem } from "./views/AIChat/types";
import DynamicContent from "./views/AIChat/components/DynamicContent";

function App() {
  const [showChat, setShowChat] = useState(false);
  const [chatContext, setChatContext] = useState<
    "limited" | "general" | "liveexam"
  >("general");
  // Demo sources for limited and general contexts
  const demoSources: SourceItem[] = [
    {
      type: "website",
      content: "",
      metadata: {
        title: "Greatify",
        url: "https://www.greatify.ai/",
      },
    },
    {
      type: "pdf",
      content:
        "Arya Chatbot is an advanced AI assistant developed by Greatify. It supports voice messages, real-time communication, and context-aware responses. The chatbot can operate in different modes including general assistance, limited context mode, and specialized exam guidance.",
      metadata: {
        title: "Arya Chatbot Documentation",
        filename: "arya-docs.pdf",
        page: 1,
      },
    },

    // {
    //   type: "api",
    //   content:
    //     "Current system status: All services operational. Last updated: 2024-01-15 10:30 UTC. Active users: 1,247. Response time: 120ms average.",
    //   metadata: {
    //     source: "System Status API",
    //     title: "Real-time Status",
    //   },
    // },
  ];

  const [sources] = useState<SourceItem[]>(demoSources);

  // Demo exam data - centralized question content
  const demoExam = {
    examId: "demo-exam",
    questionId: "demo-question", 
    title: "Python Challenge — Spiral Matrix",
    subject: "Computer Science",
    timeRemaining: 3600,
    duration: "60 minutes",
    question: "$editorvalue <div> <h1>Python Challenge — Spiral Matrix</h1><br><strong>Question:</strong><br> Write a function <code>spiral_matrix(n)</code> that returns an <code>n x n</code> matrix filled with the numbers from <code>1</code> to <code>n^2</code> in spiral order (clockwise).<br><br> <strong>Example Input:</strong><br><code>n = 3</code><br><br><strong>Example Output:</strong><br><code>[<br>&nbsp;&nbsp;[1, 2, 3],<br>&nbsp;&nbsp;[8, 9, 4],<br>&nbsp;&nbsp;[7, 6, 5]<br>]</code><br><br><strong>Requirements:</strong><br>1. No external libraries allowed.<br>2. The function should work for any <code>n &gt;= 1</code>.<br>3. Your solution should aim for <code>O(n^2)</code> time complexity.<br> </div>",
  };



  return (
    <div className="min-h-screen bg-GreatifyNeutral-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white border-b border-GreatifyNeutral-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-GreatifyGreen-600 rounded-lg flex items-center justify-center">
                <ChatBubbleLeftIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-GreatifyNeutral-900">
                  Arya Chatbot
                </h1>
                <p className="text-sm text-GreatifyNeutral-500 flex items-center gap-2">
                  <BoltIcon className="w-4 h-4" />
                  Enterprise AI Assistant Platform
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <div className="text-right">
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircleIcon className="w-4 h-4 text-green-500" />
                  <span className="text-sm font-medium text-GreatifyNeutral-900">
                    Production Ready
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-GreatifyGreen-100 text-GreatifyGreen-800">
                    v1.2.0
                  </span>
                  <span className="text-xs text-GreatifyNeutral-500">
                    Demo Environment
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="py-6">
          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Configuration */}
            <div className="lg:col-span-3 space-y-6">
              {/* Mode Selection */}
              <div className="bg-white border border-GreatifyNeutral-200 rounded-lg">
                <div className="px-4 py-4 sm:p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="text-lg font-medium text-GreatifyNeutral-900">
                      Select Assistant Mode
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {/* Limited Context Card */}
                    <div
                      className={`relative border rounded-lg p-4 cursor-pointer transition-all hover:shadow-sm ${
                        chatContext === "limited"
                          ? "border-GreatifyGreen-500 bg-GreatifyGreen-50 ring-1 ring-GreatifyGreen-500"
                          : "border-GreatifyNeutral-200 hover:border-GreatifyGreen-300"
                      }`}
                      onClick={() => setChatContext("limited")}
                    >
                      <div className="flex w-full h-full justify-center flex-col items-center text-center">
                        <h3 className="text-base font-medium text-GreatifyNeutral-900 mb-1">
                          Limited Context
                        </h3>
                        <p className="text-sm text-GreatifyNeutral-500">
                          Source-only responses
                        </p>
                      </div>
                    </div>

                    {/* General Assistant Card */}
                    <div
                      className={`relative border rounded-lg p-4 cursor-pointer transition-all hover:shadow-sm ${
                        chatContext === "general"
                          ? "border-GreatifyGreen-500 bg-GreatifyGreen-50 ring-1 ring-GreatifyGreen-500"
                          : "border-GreatifyNeutral-200 hover:border-GreatifyGreen-300"
                      }`}
                      onClick={() => setChatContext("general")}
                    >
                      <div className="flex h-full w-full flex-col items-center text-center justify-center">
                        <h3 className="text-base font-medium text-GreatifyNeutral-900 mb-1">
                          General Assistant
                        </h3>
                        <p className="text-sm text-GreatifyNeutral-500">
                          Full AI + Sources
                        </p>
                      </div>
                    </div>

                    {/* Live Exam Card */}
                    <div
                      className={`relative border rounded-lg p-4 cursor-pointer transition-all hover:shadow-sm ${
                        chatContext === "liveexam"
                          ? "border-GreatifyGreen-500 bg-GreatifyGreen-50 ring-1 ring-GreatifyGreen-500"
                          : "border-GreatifyNeutral-200 hover:border-GreatifyGreen-300"
                      }`}
                      onClick={() => setChatContext("liveexam")}
                    >
                      <div className="flex w-full h-full justify-center flex-col items-center text-center">
                        <h3 className="text-base font-medium text-GreatifyNeutral-900 mb-1">
                          Live Exam
                        </h3>
                        <p className="text-sm text-GreatifyNeutral-500">
                          Educational guidance
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Capabilities Cards */}
              <div className="bg-white border border-GreatifyNeutral-200 rounded-lg p-6">
                {/* Mode Overview */}

                <div className="mb-6">
                  {chatContext === "limited" && (
                    <div>
                      <h3 className="text-lg font-semibold text-GreatifyNeutral-900">
                        Limited Context Mode
                      </h3>
                      <p className="text-sm text-GreatifyNeutral-600">
                        Uses only provided sources and documents for responses
                      </p>
                    </div>
                  )}

                  {chatContext === "general" && (
                    <div>
                      <h3 className="text-lg font-semibold text-GreatifyNeutral-900">
                        General Assistant Mode
                      </h3>
                      <p className="text-sm text-GreatifyNeutral-600">
                        Combines AI knowledge with provided context sources
                      </p>
                    </div>
                  )}

                  {chatContext === "liveexam" && (
                    <div>
                      <h3 className="text-lg font-semibold text-GreatifyNeutral-900">
                        Live Exam Mode
                      </h3>
                      <p className="text-sm text-GreatifyNeutral-600">
                        Educational guidance with hints and academic integrity
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {chatContext === "limited" && (
                    <>
                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          PDF Analysis
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Extracts and analyzes content from uploaded PDF
                          documents for context-aware responses.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Web Scraping
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Automatically extracts content from websites you
                          provide to use as knowledge sources.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Controlled Scope
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Ensures responses stay within provided sources for
                          compliance and control.
                        </p>
                      </div>
                    </>
                  )}

                  {chatContext === "general" && (
                    <>
                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Full AI Knowledge
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Access to complete AI training data for comprehensive
                          answers on any topic.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Smart Web Scraping
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Intelligently crawls websites, finds relevant pages,
                          and extracts structured content.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Multi-Source Integration
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Combines data from multiple APIs, documents, and
                          websites into unified responses.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Comprehensive Analysis
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Provides detailed, well-researched responses using
                          both AI knowledge and your data.
                        </p>
                      </div>
                    </>
                  )}

                  {chatContext === "liveexam" && (
                    <>
                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Socratic Method
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Guides learning through questions and hints rather
                          than providing direct answers.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Academic Integrity
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Maintains educational standards by never providing
                          direct answers to exam questions.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Time-Aware Guidance
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Adjusts assistance level based on exam time remaining
                          and difficulty of questions.
                        </p>
                      </div>

                      <div className="border border-GreatifyNeutral-200 rounded-lg p-4 hover:border-GreatifyNeutral-300 transition-colors">
                        <h4 className="font-medium text-GreatifyNeutral-900 mb-2">
                          Learning Focus
                        </h4>
                        <p className="text-sm text-GreatifyNeutral-600">
                          Promotes understanding and critical thinking rather
                          than just finding correct answers.
                        </p>
                      </div>
                    </>
                  )}
                </div>
                {/* Exam Question Preview - Only for Live Exam Mode */}
                {chatContext === "liveexam" && (
                  <div className="mt-6">
                    <h3 className="text-base font-semibold text-GreatifyNeutral-900 mb-3">
                      Current Question
                    </h3>
                    <div className="border border-GreatifyGreen-200 bg-GreatifyGreen-50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <p className="text-sm text-GreatifyNeutral-600">
                               <DynamicContent content={demoExam.question} convert={true} />
                              </p>
                        </div>
                     
                      </div>

                    </div>
                  </div>
                )}

                {/* Sources Preview - Only for Limited and General modes */}
                {(chatContext === 'limited' || chatContext === 'general') && (
                  <div className="mt-6">
                    <h3 className="text-base font-semibold text-GreatifyNeutral-900 mb-3">
                      Available Sources
                    </h3>
                    <div className="space-y-3">
                      {sources.map((source:any, index:any) => (
                        <div key={index} className="border border-GreatifyGreen-200 bg-GreatifyGreen-50 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              {source.type === 'pdf' && (
                                <div className="w-6 h-6 bg-GreatifyGreen-100 rounded flex items-center justify-center">
                                  <DocumentIcon className="w-4 h-4 text-GreatifyGreen-600" />
                                </div>
                              )}
                              {source.type === 'website' && (
                                <div className="w-6 h-6 bg-GreatifyGreen-100 rounded flex items-center justify-center">
                                  <GlobeAltIcon className="w-4 h-4 text-GreatifyGreen-600" />
                                </div>
                              )}
                              {source.type === 'api' && (
                                <div className="w-6 h-6 bg-GreatifyGreen-100 rounded flex items-center justify-center">
                                  <ServerIcon className="w-4 h-4 text-GreatifyGreen-600" />
                                </div>
                              )}
                              <h4 className="font-medium text-GreatifyNeutral-900">
                                {source.metadata.title}
                              </h4>
                            </div>
                            <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-GreatifyGreen-100 text-GreatifyGreen-700 capitalize">
                              {source.type}
                            </span>
                          </div>
                          
                          <div className="text-sm text-GreatifyNeutral-600 mb-3">
                            {source.type === 'pdf' && source.metadata.filename && (
                              <div className="flex items-center gap-4">
                                <span>File: {source.metadata.filename}</span>
                                {source.metadata.page && <span>Page: {source.metadata.page}</span>}
                              </div>
                            )}
                            {source.type === 'website' && source.metadata.url && (
                              <div>URL: {source.metadata.url}</div>
                            )}
                            {source.type === 'api' && source.metadata.source && (
                              <div>Source: {source.metadata.source}</div>
                            )}
                          </div>
                          
                          <div className="bg-GreatifyNeutral-50 rounded p-3">
                            <p className="text-sm text-GreatifyNeutral-700 leading-relaxed">
                              {source.content ? (
                                source.content.length > 200 
                                  ? `${source.content.substring(0, 200)}...`
                                  : source.content
                              ) : (
                                <span className="italic text-GreatifyNeutral-500">
                                  Content will be loaded when chat starts
                                </span>
                              )}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Launch Button */}
              <div className="mt-6 ">
                <div className="flex justify-center">
                  <button
                    onClick={() => setShowChat(true)}
                    className="inline-flex items-center greenGradient px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white"
                  >
                    <ChatBubbleLeftIcon className="w-5 h-5 mr-3" />
                    Launch Assistant
                  </button>
                </div>
              </div>
            </div>

            {/* Status Panel */}
            <div className="space-y-6">
              <div className="bg-white border border-GreatifyNeutral-200 rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <CheckCircleIcon className="w-5 h-5 text-green-500" />
                    <h3 className="text-base font-medium text-GreatifyNeutral-900">
                      System Status
                    </h3>
                  </div>

                  <dl className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <dt className="flex items-center gap-2 text-GreatifyNeutral-500">
                        <CogIcon className="w-4 h-4" />
                        Active Mode
                      </dt>
                      <dd className="text-GreatifyNeutral-900 font-medium">
                        {chatContext === "limited" && "Limited Context"}
                        {chatContext === "general" && "General Assistant"}
                        {chatContext === "liveexam" && "Live Exam"}
                      </dd>
                    </div>

                    {(chatContext === "limited" ||
                      chatContext === "general") && (
                      <>
                        <div className="flex justify-between items-center text-sm">
                          <dt className="flex items-center gap-2 text-GreatifyNeutral-500">
                            <DocumentIcon className="w-4 h-4" />
                            PDF Sources
                          </dt>
                          <dd className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-GreatifyNeutral-900 font-medium">
                              1 Active
                            </span>
                          </dd>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <dt className="flex items-center gap-2 text-GreatifyNeutral-500">
                            <GlobeAltIcon className="w-4 h-4" />
                            Web Sources
                          </dt>
                          <dd className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-GreatifyNeutral-900 font-medium">
                              1 Active
                            </span>
                          </dd>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <dt className="flex items-center gap-2 text-GreatifyNeutral-500">
                            <ServerIcon className="w-4 h-4" />
                            API Sources
                          </dt>
                          <dd className="flex items-center gap-1">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span className="text-GreatifyNeutral-900 font-medium">
                              1 Active
                            </span>
                          </dd>
                        </div>
                      </>
                    )}

                    {chatContext === "liveexam" && (
                      <>
                       
                 
                        <div className="flex justify-between items-center text-sm">
                          <dt className="flex items-center gap-2 text-GreatifyNeutral-500">
                            <InformationCircleIcon className="w-4 h-4" />
                            Method
                          </dt>
                          <dd className="text-GreatifyNeutral-900 font-medium">
                            Socratic
                          </dd>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <dt className="flex items-center gap-2 text-GreatifyNeutral-500">
                            <ShieldCheckIcon className="w-4 h-4" />
                            Integrity
                          </dt>
                          <dd className="text-GreatifyNeutral-900 font-medium">
                            Enforced
                          </dd>
                        </div>
                      </>
                    )}

                    <div className="pt-3 border-t border-GreatifyNeutral-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-GreatifyGreen-400 rounded-full"></div>
                          <span className="text-sm font-medium text-GreatifyGreen-700">
                            All Systems Operational
                          </span>
                        </div>
                      
                      </div>
                    </div>
                  </dl>
                </div>
              </div>

              <div className="bg-white border border-GreatifyNeutral-200 rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BoltIcon className="w-5 h-5 text-blue-500" />
                    <h3 className="text-base font-medium text-GreatifyNeutral-900">
                      Platform Features
                    </h3>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-blue-50 border border-blue-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MicrophoneIcon className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-GreatifyNeutral-900">
                          Voice Processing
                        </h4>
                        <p className="text-xs text-GreatifyNeutral-500 mt-1">
                          Real-time transcription with OpenAI Whisper
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-green-50 border border-green-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <GlobeAltIcon className="w-4 h-4 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-GreatifyNeutral-900">
                          Smart Web Scraping
                        </h4>
                        <p className="text-xs text-GreatifyNeutral-500 mt-1">
                          Intelligent content extraction and processing
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-purple-50 border border-purple-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ChatBubbleLeftIcon className="w-4 h-4 text-purple-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-GreatifyNeutral-900">
                          Real-time Chat
                        </h4>
                        <p className="text-xs text-GreatifyNeutral-500 mt-1">
                          Socket.io powered instant messaging
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 bg-orange-50 border border-orange-200 rounded-lg flex items-center justify-center flex-shrink-0">
                        <ArrowsPointingOutIcon className="w-4 h-4 text-orange-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-GreatifyNeutral-900">
                          Flexible Interface
                        </h4>
                        <p className="text-xs text-GreatifyNeutral-500 mt-1">
                          Draggable and responsive chat window
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-GreatifyNeutral-100">
                    <div className="text-center">
                      <p className="text-xs text-GreatifyNeutral-500">
                        Powered by Greatify
                      </p>
                      <p className="text-xs text-GreatifyNeutral-400 mt-1">
                        Enterprise-grade security & compliance
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showChat && (
        <AIchat
          onClose={() => setShowChat(false)}
          chatContext={chatContext}
          chatContextContent={
            chatContext === "liveexam"
              ? JSON.stringify(demoExam)
              : "This is demo context content that would be provided by the parent application."
          }
          sources={chatContext !== "liveexam" ? sources : undefined}
        />
      )}
    </div>
  );
}

export default App;
