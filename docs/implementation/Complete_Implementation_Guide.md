# Complete Implementation Guide: Frontend-First Approach

## 🎯 Implementation Strategy

**Phase 1**: Frontend Admin Portal (shadcn/ui)  
**Phase 2**: Backend API Integration  
**Phase 3**: Chatbot Widget (Universal Integration)  
**Phase 4**: RAG System Integration

---

## 📦 Project Structure

```
arya-chatbot-saas/
├── packages/
│   ├── portal/                    # 🎨 Admin Portal (React + shadcn/ui)
│   │   ├── src/
│   │   │   ├── components/ui/     # shadcn/ui components
│   │   │   ├── components/auth/   # Login/Register
│   │   │   ├── components/dashboard/ # Dashboard components
│   │   │   ├── pages/            # Main pages
│   │   │   ├── lib/              # Utils, supabase client
│   │   │   └── styles/           # Tailwind + custom CSS
│   │   └── package.json
│   ├── backend/                   # 🔧 API Server (Node.js + Express)
│   │   ├── src/
│   │   │   ├── routes/           # API endpoints
│   │   │   ├── services/         # Business logic
│   │   │   ├── middleware/       # Auth, CORS, etc
│   │   │   └── utils/            # Helpers
│   │   └── package.json
│   ├── widget/                    # 🚀 Universal Chatbot Widget
│   │   ├── src/
│   │   │   ├── components/       # Chat UI components
│   │   │   ├── services/         # API communication
│   │   │   ├── styles/           # Widget-specific styles
│   │   │   └── embed/            # Integration scripts
│   │   ├── dist/                 # Built files for CDN
│   │   └── package.json
│   └── shared/                    # 📋 Shared types and utils
│       ├── types/                # TypeScript definitions
│       └── constants/            # Shared constants
└── README.md
```

---

## 🎨 Phase 1: Frontend Admin Portal with shadcn/ui

### 1.1 Setup Portal Project

```bash
# Create portal project
cd packages/portal
npm create vite@latest . -- --template react-ts
npm install

# Install shadcn/ui and dependencies
npx shadcn-ui@latest init
npm install @supabase/supabase-js @supabase/auth-helpers-react
npm install lucide-react @hookform/resolvers zod react-hook-form
npm install recharts date-fns clsx tailwind-merge
npm install react-router-dom
```

#### shadcn/ui Configuration
```json
// components.json
{
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.js",
    "css": "src/index.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/components",
    "utils": "@/lib/utils"
  }
}
```

#### Install shadcn/ui Components
```bash
npx shadcn-ui@latest add button
npx shadcn-ui@latest add input
npx shadcn-ui@latest add label
npx shadcn-ui@latest add card
npx shadcn-ui@latest add form
npx shadcn-ui@latest add table
npx shadcn-ui@latest add tabs
npx shadcn-ui@latest add dialog
npx shadcn-ui@latest add dropdown-menu
npx shadcn-ui@latest add avatar
npx shadcn-ui@latest add badge
npx shadcn-ui@latest add progress
npx shadcn-ui@latest add toast
npx shadcn-ui@latest add chart
```

### 1.2 Color Scheme & Theme

```css
/* src/index.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    /* Primary Brand Colors */
    --primary: 221 83% 53%;           /* Blue-600 */
    --primary-foreground: 210 40% 98%;
    
    /* Secondary Colors */
    --secondary: 210 40% 96%;         /* Gray-50 */
    --secondary-foreground: 222.2 84% 4.9%;
    
    /* Success Colors */
    --success: 142 76% 36%;           /* Green-600 */
    --success-foreground: 355 100% 100%;
    
    /* Warning Colors */
    --warning: 38 92% 50%;            /* Orange-500 */
    --warning-foreground: 355 100% 100%;
    
    /* Destructive Colors */
    --destructive: 0 84% 60%;         /* Red-500 */
    --destructive-foreground: 210 40% 98%;
    
    /* Background & Surfaces */
    --background: 0 0% 100%;          /* White */
    --foreground: 222.2 84% 4.9%;     /* Gray-950 */
    
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    
    /* Borders & Inputs */
    --border: 214.3 31.8% 91.4%;     /* Gray-200 */
    --input: 214.3 31.8% 91.4%;
    --ring: 221 83% 53%;              /* Primary */
    
    /* Text Colors */
    --muted: 210 40% 96%;             /* Gray-50 */
    --muted-foreground: 215.4 16.3% 46.9%; /* Gray-500 */
    
    --accent: 210 40% 96%;
    --accent-foreground: 222.2 84% 4.9%;
    
    /* Chart Colors */
    --chart-1: 221 83% 53%;           /* Blue */
    --chart-2: 142 76% 36%;           /* Green */
    --chart-3: 38 92% 50%;            /* Orange */
    --chart-4: 280 100% 70%;          /* Purple */
    --chart-5: 340 75% 55%;           /* Pink */
  }

  .dark {
    --background: 222.2 84% 4.9%;     /* Gray-950 */
    --foreground: 210 40% 98%;        /* Gray-50 */
    
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    
    --primary: 221 83% 53%;
    --primary-foreground: 222.2 84% 4.9%;
    
    --secondary: 217.2 32.6% 17.5%;   /* Gray-800 */
    --secondary-foreground: 210 40% 98%;
    
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%; /* Gray-400 */
    
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 221 83% 53%;
  }
}

/* Custom Brand Colors */
.bg-brand-gradient {
  background: linear-gradient(135deg, hsl(var(--primary)) 0%, hsl(221 70% 60%) 100%);
}

.text-brand {
  color: hsl(var(--primary));
}

.border-brand {
  border-color: hsl(var(--primary));
}
```

### 1.3 Authentication Components

#### Login Form
```tsx
// src/components/auth/LoginForm.tsx
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, Mail, Lock, LogIn } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const loginSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginForm() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    setError('');

    try {
      const { data: authData, error } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });

      if (error) throw error;

      // Redirect to dashboard
      window.location.href = '/dashboard';
    } catch (err: any) {
      setError(err.message || 'Failed to sign in');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <Card className="w-full max-w-md shadow-lg border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto w-12 h-12 bg-brand-gradient rounded-xl flex items-center justify-center mb-4">
            <LogIn className="w-6 h-6 text-white" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">
            Welcome back
          </CardTitle>
          <CardDescription className="text-gray-600">
            Sign in to your admin portal
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {error && (
            <Alert variant="destructive" className="bg-red-50 border-red-200">
              <AlertDescription className="text-red-800">{error}</AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  className="pl-10 h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  {...register('email')}
                />
              </div>
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 h-11 border-gray-200 focus:border-blue-500 focus:ring-blue-500"
                  {...register('password')}
                />
              </div>
              {errors.password && (
                <p className="text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 bg-brand-gradient hover:opacity-90 transition-opacity font-medium"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing in...
                </>
              ) : (
                'Sign in'
              )}
            </Button>
          </form>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Don't have an account?{' '}
              <button className="text-blue-600 hover:text-blue-700 font-medium transition-colors">
                Contact support
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
```

### 1.4 Dashboard Layout

#### Main Layout Component
```tsx
// src/components/layout/DashboardLayout.tsx
import { useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  LayoutDashboard,
  FileText,
  BarChart3,
  Settings,
  Users,
  LogOut,
  Menu,
  X,
  Bot,
  Key,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'API Keys', href: '/api-keys', icon: Key },
  { name: 'Settings', href: '/settings', icon: Settings },
];

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-brand-gradient rounded-lg flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Arya AI</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="mt-6 px-3">
          <div className="space-y-1">
            {navigation.map((item) => (
              <Button
                key={item.name}
                variant="ghost"
                className="w-full justify-start h-11 px-3 text-gray-700 hover:text-gray-900 hover:bg-gray-100"
                onClick={() => navigate(item.href)}
              >
                <item.icon className="mr-3 h-5 w-5" />
                {item.name}
              </Button>
            ))}
          </div>
        </nav>

        {/* Organization info */}
        <div className="absolute bottom-6 left-3 right-3">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-900">Acme Corp</p>
                <div className="flex items-center space-x-2 mt-1">
                  <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
                    Pro Plan
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Top navbar */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-6">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>

            <div className="flex items-center space-x-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatar.jpg" alt="User" />
                      <AvatarFallback className="bg-brand-gradient text-white">
                        JD
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end">
                  <div className="flex items-center justify-start gap-2 p-2">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium">John Doe</p>
                      <p className="text-xs text-gray-500">john@acme.com</p>
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>
                    <Users className="mr-2 h-4 w-4" />
                    Team
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Page content */}
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
```

### 1.5 Dashboard Overview Page

```tsx
// src/pages/Dashboard.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  MessageCircle,
  FileText,
  Users,
  TrendingUp,
  Clock,
  Zap,
  DollarSign,
  AlertTriangle,
} from 'lucide-react';

const stats = [
  {
    title: 'Total Queries',
    value: '2,847',
    change: '+12%',
    changeType: 'positive',
    icon: MessageCircle,
    color: 'bg-blue-500',
  },
  {
    title: 'Documents',
    value: '23',
    change: '+3',
    changeType: 'positive',
    icon: FileText,
    color: 'bg-green-500',
  },
  {
    title: 'Active Users',
    value: '127',
    change: '+8%',
    changeType: 'positive',
    icon: Users,
    color: 'bg-purple-500',
  },
  {
    title: 'Avg Response Time',
    value: '2.3s',
    change: '-0.5s',
    changeType: 'positive',
    icon: Clock,
    color: 'bg-orange-500',
  },
];

const usageData = [
  { name: 'Mon', queries: 120, documents: 5 },
  { name: 'Tue', queries: 190, documents: 8 },
  { name: 'Wed', queries: 300, documents: 12 },
  { name: 'Thu', queries: 280, documents: 10 },
  { name: 'Fri', queries: 450, documents: 15 },
  { name: 'Sat', queries: 320, documents: 7 },
  { name: 'Sun', queries: 180, documents: 6 },
];

const sourceData = [
  { name: 'Product Docs', value: 35, color: '#3b82f6' },
  { name: 'Support KB', value: 28, color: '#10b981' },
  { name: 'FAQ', value: 20, color: '#f59e0b' },
  { name: 'Policies', value: 17, color: '#8b5cf6' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Monitor your chatbot performance and usage analytics
          </p>
        </div>
        <Button className="bg-brand-gradient hover:opacity-90">
          <Zap className="mr-2 h-4 w-4" />
          Upgrade Plan
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-md">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    <Badge
                      variant={stat.changeType === 'positive' ? 'default' : 'destructive'}
                      className={`text-xs ${
                        stat.changeType === 'positive'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                    >
                      {stat.change}
                    </Badge>
                    <span className="text-xs text-gray-500 ml-2">vs last week</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-xl flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Usage Trends */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
              <span>Usage Trends</span>
            </CardTitle>
            <CardDescription>Daily queries and document interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} />
                <YAxis stroke="#64748b" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Bar dataKey="queries" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Source Distribution */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileText className="h-5 w-5 text-green-600" />
              <span>Source Distribution</span>
            </CardTitle>
            <CardDescription>Most referenced document sources</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={sourceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {sourceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Usage & Billing */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Usage */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <DollarSign className="h-5 w-5 text-yellow-600" />
              <span>Current Usage</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Queries</span>
                <span className="font-medium">2,847 / 10,000</span>
              </div>
              <Progress value={28.47} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Storage</span>
                <span className="font-medium">1.2GB / 8GB</span>
              </div>
              <Progress value={15} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Documents</span>
                <span className="font-medium">23 / 100</span>
              </div>
              <Progress value={23} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="border-0 shadow-md lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Clock className="h-5 w-5 text-purple-600" />
              <span>Recent Activity</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: 'Document uploaded',
                  details: 'Product Manual v2.1.pdf',
                  time: '2 minutes ago',
                  status: 'success',
                },
                {
                  action: 'High query volume',
                  details: '450 queries in the last hour',
                  time: '1 hour ago',
                  status: 'warning',
                },
                {
                  action: 'Document processed',
                  details: 'FAQ-2024.docx completed',
                  time: '3 hours ago',
                  status: 'success',
                },
                {
                  action: 'User query failed',
                  details: 'Rate limit exceeded',
                  time: '5 hours ago',
                  status: 'error',
                },
              ].map((activity, index) => (
                <div key={index} className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      activity.status === 'success'
                        ? 'bg-green-500'
                        : activity.status === 'warning'
                        ? 'bg-yellow-500'
                        : 'bg-red-500'
                    }`}
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                    <p className="text-xs text-gray-600">{activity.details}</p>
                  </div>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
```

### 1.6 Document Management Page

```tsx
// src/pages/Documents.tsx
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import {
  Upload,
  FileText,
  File,
  Search,
  MoreHorizontal,
  Download,
  Trash2,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Clock,
} from 'lucide-react';

const documents = [
  {
    id: 1,
    name: 'Product Manual v2.1.pdf',
    type: 'PDF',
    size: '2.3 MB',
    status: 'ready',
    uploaded: '2024-01-15',
    chunks: 45,
    queries: 234,
  },
  {
    id: 2,
    name: 'FAQ-2024.docx',
    type: 'DOCX',
    size: '856 KB',
    status: 'processing',
    uploaded: '2024-01-14',
    chunks: 0,
    queries: 0,
  },
  {
    id: 3,
    name: 'Support Guidelines.txt',
    type: 'TXT',
    size: '124 KB',
    status: 'ready',
    uploaded: '2024-01-12',
    chunks: 12,
    queries: 89,
  },
  {
    id: 4,
    name: 'Company Policies.pdf',
    type: 'PDF',
    size: '1.8 MB',
    status: 'failed',
    uploaded: '2024-01-10',
    chunks: 0,
    queries: 0,
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'ready':
      return <CheckCircle className="h-4 w-4 text-green-600" />;
    case 'processing':
      return <Clock className="h-4 w-4 text-yellow-600" />;
    case 'failed':
      return <AlertCircle className="h-4 w-4 text-red-600" />;
    default:
      return <File className="h-4 w-4 text-gray-400" />;
  }
};

const getStatusBadge = (status: string) => {
  const variants = {
    ready: 'bg-green-100 text-green-800',
    processing: 'bg-yellow-100 text-yellow-800',
    failed: 'bg-red-100 text-red-800',
  };

  return (
    <Badge className={`${variants[status as keyof typeof variants]} border-0`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </Badge>
  );
};

export default function Documents() {
  const [searchTerm, setSearchTerm] = useState('');
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const filteredDocuments = documents.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Documents</h1>
          <p className="text-gray-600 mt-1">
            Manage your knowledge base and document sources
          </p>
        </div>

        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-brand-gradient hover:opacity-90">
              <Upload className="mr-2 h-4 w-4" />
              Upload Document
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Upload Document</DialogTitle>
              <DialogDescription>
                Upload PDF, DOCX, or TXT files to enhance your chatbot's knowledge base.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <p className="mt-2 text-sm text-gray-600">
                  Drag and drop files here, or click to browse
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  PDF, DOCX, TXT up to 10MB
                </p>
                <input
                  type="file"
                  className="hidden"
                  accept=".pdf,.doc,.docx,.txt"
                  multiple
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>
                  Cancel
                </Button>
                <Button className="bg-brand-gradient hover:opacity-90">
                  Upload
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Documents', value: '23', icon: FileText, color: 'bg-blue-500' },
          { label: 'Ready', value: '19', icon: CheckCircle, color: 'bg-green-500' },
          { label: 'Processing', value: '3', icon: Clock, color: 'bg-yellow-500' },
          { label: 'Failed', value: '1', icon: AlertCircle, color: 'bg-red-500' },
        ].map((stat) => (
          <Card key={stat.label} className="border-0 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <stat.icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filter */}
      <Card className="border-0 shadow-sm">
        <CardContent className="p-6">
          <div className="flex items-center space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search documents..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <RefreshCw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Documents Table */}
      <Card className="border-0 shadow-sm">
        <CardHeader>
          <CardTitle>Document Library</CardTitle>
          <CardDescription>
            All documents in your knowledge base
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Chunks</TableHead>
                <TableHead>Queries</TableHead>
                <TableHead>Uploaded</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {getStatusIcon(doc.status)}
                      <span className="font-medium">{doc.name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="font-mono text-xs">
                      {doc.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-gray-600">{doc.size}</TableCell>
                  <TableCell>{getStatusBadge(doc.status)}</TableCell>
                  <TableCell className="text-gray-600">{doc.chunks}</TableCell>
                  <TableCell className="text-gray-600">{doc.queries}</TableCell>
                  <TableCell className="text-gray-600">{doc.uploaded}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
```

### 1.7 Router Setup

```tsx
// src/App.tsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import LoginForm from '@/components/auth/LoginForm';
import DashboardLayout from '@/components/layout/DashboardLayout';
import Dashboard from '@/pages/Dashboard';
import Documents from '@/pages/Documents';
import Analytics from '@/pages/Analytics';
import Settings from '@/pages/Settings';
import ApiKeys from '@/pages/ApiKeys';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Get initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={user ? <Navigate to="/dashboard" /> : <LoginForm />}
        />
        <Route
          path="/"
          element={user ? <DashboardLayout /> : <Navigate to="/login" />}
        >
          <Route index element={<Navigate to="/dashboard" />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="documents" element={<Documents />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="api-keys" element={<ApiKeys />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
```

---

## 🔧 Phase 2: Backend API Integration

### 2.1 Backend Setup

```bash
# Create backend project
cd packages/backend
npm init -y
npm install express cors helmet morgan dotenv
npm install @supabase/supabase-js openai
npm install multer sharp pdf-parse
npm install typescript @types/node @types/express ts-node nodemon
```

### 2.2 Core Backend Structure

```typescript
// src/app.ts
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';

import authRoutes from './routes/auth';
import portalRoutes from './routes/portal';
import chatRoutes from './routes/chat';

dotenv.config();

const app = express();

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
app.use(morgan('combined'));
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/portal', portalRoutes);
app.use('/api/chat', chatRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});

export default app;
```

---

## 🚀 Phase 3: Universal Chatbot Widget

### 3.1 Widget Structure for Any Framework

```typescript
// packages/widget/src/main.ts
interface ChatbotConfig {
  apiUrl: string;
  organizationId?: string;
  projectId?: string;
  theme?: 'light' | 'dark' | 'auto';
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
  primaryColor?: string;
  title?: string;
  placeholder?: string;
  height?: string;
  width?: string;
}

class AryaChatbot {
  private config: ChatbotConfig;
  private container: HTMLElement;
  private iframe: HTMLIFrameElement | null = null;

  constructor(config: ChatbotConfig) {
    this.config = {
      theme: 'light',
      position: 'bottom-right',
      primaryColor: '#3b82f6',
      title: 'Chat with us',
      placeholder: 'Type your message...',
      height: '600px',
      width: '400px',
      ...config,
    };
  }

  init(containerId: string) {
    this.container = document.getElementById(containerId);
    if (!this.container) {
      throw new Error(`Container with id "${containerId}" not found`);
    }

    this.createWidget();
    this.setupEventListeners();
  }

  private createWidget() {
    // Create iframe for isolation
    this.iframe = document.createElement('iframe');
    this.iframe.src = `${this.config.apiUrl}/widget?${this.buildQueryParams()}`;
    this.iframe.style.cssText = `
      width: ${this.config.width};
      height: ${this.config.height};
      border: none;
      border-radius: 12px;
      box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      background: white;
    `;

    this.container.appendChild(this.iframe);
  }

  private buildQueryParams(): string {
    const params = new URLSearchParams();
    Object.entries(this.config).forEach(([key, value]) => {
      if (value !== undefined) {
        params.append(key, String(value));
      }
    });
    return params.toString();
  }

  // Public API methods
  public sendMessage(message: string) {
    this.postMessage({ type: 'sendMessage', payload: { message } });
  }

  public clearChat() {
    this.postMessage({ type: 'clearChat' });
  }

  public show() {
    if (this.iframe) {
      this.iframe.style.display = 'block';
    }
  }

  public hide() {
    if (this.iframe) {
      this.iframe.style.display = 'none';
    }
  }

  private postMessage(data: any) {
    if (this.iframe?.contentWindow) {
      this.iframe.contentWindow.postMessage(data, '*');
    }
  }

  private setupEventListeners() {
    window.addEventListener('message', (event) => {
      if (event.source === this.iframe?.contentWindow) {
        this.handleMessage(event.data);
      }
    });
  }

  private handleMessage(data: any) {
    switch (data.type) {
      case 'chatReady':
        this.onReady();
        break;
      case 'messageReceived':
        this.onMessage(data.payload);
        break;
      case 'error':
        this.onError(data.payload);
        break;
    }
  }

  // Event callbacks (can be overridden)
  public onReady() {
    console.log('Arya Chatbot ready');
  }

  public onMessage(message: any) {
    console.log('Message received:', message);
  }

  public onError(error: any) {
    console.error('Chatbot error:', error);
  }
}

// Global API
(window as any).AryaChatbot = AryaChatbot;

// Auto-init if data attributes present
document.addEventListener('DOMContentLoaded', () => {
  const autoInit = document.querySelector('[data-arya-chatbot]');
  if (autoInit) {
    const config = {
      apiUrl: autoInit.getAttribute('data-api-url') || '',
      organizationId: autoInit.getAttribute('data-org-id') || undefined,
      theme: autoInit.getAttribute('data-theme') || 'light',
      position: autoInit.getAttribute('data-position') || 'bottom-right',
    };

    const chatbot = new AryaChatbot(config);
    chatbot.init(autoInit.id);
  }
});

export default AryaChatbot;
```

### 3.2 Integration Examples

#### React Integration
```tsx
// React Component
import { useEffect, useRef } from 'react';

interface ChatbotProps {
  organizationId: string;
  apiUrl: string;
}

export function AryaChatbot({ organizationId, apiUrl }: ChatbotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chatbotRef = useRef<any>(null);

  useEffect(() => {
    if (containerRef.current) {
      const chatbot = new (window as any).AryaChatbot({
        apiUrl,
        organizationId,
        theme: 'light',
      });

      chatbot.init(containerRef.current.id);
      chatbotRef.current = chatbot;
    }

    return () => {
      chatbotRef.current = null;
    };
  }, [apiUrl, organizationId]);

  return <div ref={containerRef} id="arya-chatbot-container" />;
}
```

#### Vanilla HTML Integration
```html
<!-- Simple HTML Integration -->
<!DOCTYPE html>
<html>
<head>
  <title>My Website</title>
</head>
<body>
  <h1>Welcome to my site</h1>
  
  <!-- Chatbot Container -->
  <div id="chatbot" data-arya-chatbot 
       data-api-url="https://api.arya-ai.com"
       data-org-id="org_12345"
       data-theme="light"
       data-position="bottom-right">
  </div>

  <!-- Load widget script -->
  <script src="https://cdn.arya-ai.com/widget/v1/arya-chatbot.js"></script>
</body>
</html>
```

#### Vue Integration
```vue
<template>
  <div id="arya-chatbot" ref="chatbotContainer"></div>
</template>

<script>
export default {
  props: {
    organizationId: String,
    apiUrl: String
  },
  mounted() {
    const chatbot = new window.AryaChatbot({
      apiUrl: this.apiUrl,
      organizationId: this.organizationId,
      theme: 'light'
    });
    
    chatbot.init(this.$refs.chatbotContainer.id);
    this.chatbot = chatbot;
  },
  beforeUnmount() {
    if (this.chatbot) {
      this.chatbot.destroy();
    }
  }
}
</script>
```

#### NPM Package Integration
```bash
npm install @arya-ai/chatbot-widget
```

```typescript
import AryaChatbot from '@arya-ai/chatbot-widget';

const chatbot = new AryaChatbot({
  apiUrl: 'https://api.arya-ai.com',
  organizationId: 'org_12345',
  theme: 'light'
});

chatbot.init('chatbot-container');
```

---

## 📋 Complete Implementation Checklist

### Week 1: Frontend Portal Setup
- [ ] Initialize portal project with Vite + React + TypeScript
- [ ] Install and configure shadcn/ui with proper color scheme
- [ ] Set up routing with React Router
- [ ] Create authentication components (Login, SignUp)
- [ ] Design dashboard layout with sidebar navigation
- [ ] Implement dashboard overview page with charts
- [ ] Create document management page with upload functionality

### Week 2: Backend API Development
- [ ] Set up Express.js backend with TypeScript
- [ ] Configure Supabase client and database schema
- [ ] Implement authentication routes
- [ ] Create portal API endpoints (dashboard, documents, analytics)
- [ ] Set up file upload handling with multer
- [ ] Implement RAG service for document processing
- [ ] Add error handling and validation middleware

### Week 3: Chatbot Widget Development
- [ ] Create universal widget with iframe isolation
- [ ] Implement chat interface components
- [ ] Set up API communication layer
- [ ] Create build system for CDN distribution
- [ ] Test integration with React, Vue, vanilla HTML
- [ ] Create NPM package for easy installation
- [ ] Write integration documentation and examples

### Week 4: RAG Integration & Testing
- [ ] Integrate OpenAI embeddings service
- [ ] Set up vector storage in Supabase (pgvector)
- [ ] Implement document chunking and processing
- [ ] Create background job system for document processing
- [ ] Test end-to-end RAG functionality
- [ ] Performance optimization and caching
- [ ] Deploy to production environment

### Week 5: Polish & Launch
- [ ] Comprehensive testing across all integration methods
- [ ] Performance optimization and monitoring setup
- [ ] Security audit and penetration testing
- [ ] Documentation website with examples
- [ ] Launch beta with initial customers
- [ ] Gather feedback and iterate

This implementation ensures your chatbot can be integrated into **any tech stack** while maintaining a beautiful, consistent admin portal for tenant management.
