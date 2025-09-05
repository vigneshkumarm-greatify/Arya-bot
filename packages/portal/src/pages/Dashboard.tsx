import { useEffect, useState } from 'react';
import { BarChart, FileText, Database, TrendingUp, CheckCircle } from 'lucide-react';

interface User {
  id: string;
  email: string;
  full_name?: string;
}

interface Organization {
  id: string;
  name: string;
}

export function DashboardPage() {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    // Get user data from localStorage
    const userData = localStorage.getItem('user');
    const orgData = localStorage.getItem('organization');
    const apiKeyData = localStorage.getItem('api_key');
    
    if (userData) {
      setUser(JSON.parse(userData));
    }
    if (orgData) {
      setOrganization(JSON.parse(orgData));
    }
    if (apiKeyData) {
      setApiKey(apiKeyData);
      setShowWelcome(true); // Show welcome if user just registered
    }
  }, []);

  const firstName = user?.full_name?.split(' ')[0] || user?.email?.split('@')[0] || 'User';

  return (
    <div className="p-8">
      {/* Welcome Message for New Users */}
      {showWelcome && apiKey && (
        <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center">
            <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
            <div>
              <h3 className="text-sm font-medium text-green-800">Account created successfully!</h3>
              <p className="text-sm text-green-700 mt-1">
                Your API key: <code className="bg-white px-2 py-1 rounded text-xs">{apiKey}</code>
              </p>
            </div>
            <button 
              onClick={() => setShowWelcome(false)}
              className="ml-auto text-green-600 hover:text-green-800"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome back, {firstName}!</h1>
        <p className="text-gray-600">
          {organization ? `Managing ${organization.name} chatbot` : "Here's an overview of your chatbot's performance"}
        </p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Total Queries</h3>
            <BarChart className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-500 mt-2">+0% from last month</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Active Sources</h3>
            <Database className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-500 mt-2">0 documents processed</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Documents</h3>
            <FileText className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900">0</p>
          <p className="text-xs text-gray-500 mt-2">0 MB storage used</p>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-600">Avg Response Time</h3>
            <TrendingUp className="h-5 w-5 text-gray-400" />
          </div>
          <p className="text-3xl font-bold text-gray-900">0ms</p>
          <p className="text-xs text-gray-500 mt-2">No data yet</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
        </div>
        <div className="p-6">
          <p className="text-sm text-gray-500 text-center py-8">
            No recent activity. Start by uploading documents or configuring your chatbot.
          </p>
        </div>
      </div>
    </div>
  );
}