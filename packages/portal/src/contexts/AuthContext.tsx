import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  full_name?: string;
}

interface Organization {
  id: string;
  name: string;
  type?: string;
}

interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  apiKey: string | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (userData: User, orgData?: Organization, apiKey?: string, token?: string) => void;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [apiKey, setApiKey] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing session on app load
    const userData = localStorage.getItem('user');
    const orgData = localStorage.getItem('organization');
    const apiKeyData = localStorage.getItem('api_key');
    const tokenData = localStorage.getItem('token');

    if (userData) {
      setUser(JSON.parse(userData));
    }
    if (orgData) {
      setOrganization(JSON.parse(orgData));
    }
    if (apiKeyData) {
      setApiKey(apiKeyData);
    }
    if (tokenData) {
      setToken(tokenData);
    }

    setIsLoading(false);
  }, []);

  const login = (userData: User, orgData?: Organization, apiKeyData?: string, tokenData?: string) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));

    if (orgData) {
      setOrganization(orgData);
      localStorage.setItem('organization', JSON.stringify(orgData));
    }

    if (apiKeyData) {
      setApiKey(apiKeyData);
      localStorage.setItem('api_key', apiKeyData);
    }

    if (tokenData) {
      setToken(tokenData);
      localStorage.setItem('token', tokenData);
    }
  };

  const logout = async () => {
    try {
      // Call backend logout endpoint
      await fetch('http://localhost:8002/api/auth/logout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear local state and storage regardless of API call result
      setUser(null);
      setOrganization(null);
      setApiKey(null);
      setToken(null);
      localStorage.removeItem('user');
      localStorage.removeItem('organization');
      localStorage.removeItem('api_key');
      localStorage.removeItem('token');
      localStorage.removeItem('session');
      
      // Redirect to login
      window.location.href = '/login';
    }
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider
      value={{
        user,
        organization,
        apiKey,
        token,
        isAuthenticated,
        isLoading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}