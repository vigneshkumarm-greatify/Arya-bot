// API utility functions for authenticated requests

const API_BASE_URL = 'http://localhost:8002/api';

interface ApiOptions extends RequestInit {
  token?: string;
}

export async function apiRequest(endpoint: string, options: ApiOptions = {}) {
  const { token, ...fetchOptions } = options;
  
  // Get token from localStorage if not provided
  const authToken = token || localStorage.getItem('token');
  
  const headers: HeadersInit = {
    ...fetchOptions.headers,
  };
  
  // Add Authorization header if token exists
  if (authToken) {
    headers.Authorization = `Bearer ${authToken}`;
  }
  
  // Add Content-Type for JSON if not already set and body is provided
  if (fetchOptions.body && !(fetchOptions.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...fetchOptions,
    headers,
    credentials: 'include', // Include cookies for additional auth if needed
  });
  
  // Check if token expired
  if (response.status === 401) {
    const data = await response.json();
    if (data.message && data.message.includes('expired')) {
      // Clear local storage and redirect to login
      localStorage.clear();
      window.location.href = '/login';
      throw new Error('Session expired. Please login again.');
    }
  }
  
  return response;
}

// Convenience methods
export const api = {
  get: (endpoint: string, options: ApiOptions = {}) =>
    apiRequest(endpoint, { ...options, method: 'GET' }),
    
  post: (endpoint: string, body?: any, options: ApiOptions = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
    
  put: (endpoint: string, body?: any, options: ApiOptions = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: 'PUT',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
    
  patch: (endpoint: string, body?: any, options: ApiOptions = {}) =>
    apiRequest(endpoint, {
      ...options,
      method: 'PATCH',
      body: body instanceof FormData ? body : JSON.stringify(body),
    }),
    
  delete: (endpoint: string, options: ApiOptions = {}) =>
    apiRequest(endpoint, { ...options, method: 'DELETE' }),
};