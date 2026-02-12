# ResumePro - Modern UI Redesign

## 🎨 Overview

This is a complete modern UI redesign of your Resume Screener application built with:
- **React 18** with TypeScript
- **React Router v7** for routing
- **Tailwind CSS v4** for styling
- **Radix UI** components for accessibility
- **Recharts** for data visualization
- **Lucide React** for icons

## 🚀 Features

### Pages Included
1. **Landing Page** (`/`) - Marketing homepage with features and CTA
2. **Login** (`/loginNew`) - Authentication with email/password and Azure AD
3. **Register** (`/register`) - User registration
4. **Pricing** (`/pricing`) - Subscription plans
5. **Dashboard** (`/dashboard`) - Analytics and activity overview
6. **Upload** (`/upload`) - Resume upload and screening interface
7. **Sessions** (`/sessions`) - View all screening sessions
8. **Session Detail** (`/sessions/:id`) - Detailed candidate rankings
9. **Billing** (`/billing`) - Subscription and invoice management
10. **Wallet** (`/wallet`) - Credit balance and transaction history
11. **Profile** (`/profile`) - User settings and preferences
12. **Admin Dashboard** (`/admin`) - System administration

### Design Features
- **Dark Theme** - Premium gradient-based dark UI
- **Responsive** - Mobile-first design
- **Animations** - Smooth transitions and hover effects
- **Modern Components** - Radix UI for accessibility
- **Data Visualization** - Charts for analytics
- **Collapsible Sidebar** - Space-efficient navigation

## 🔧 Integration Guide

### 1. Maintain API Compatibility

The UI is designed to work with your existing FastAPI backend. Here's how to integrate:

#### Update API Service (`services/api.js`)
```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

// Add interceptors for auth
api.interceptors.request.use((config) => {
  // Add your Azure AD token or session handling
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

#### Upload Page Integration
```typescript
// In /src/app/pages/Upload.tsx
const handleSubmit = async () => {
  const formData = new FormData();
  files.forEach(file => formData.append('resume', file));
  
  try {
    // Upload resumes
    await api.post('/upload', formData);
    
    // Rank resumes
    const response = await api.post('/rank', {
      job_description: jobDescription,
      fit_threshold: fitThreshold[0],
    });
    
    navigate('/sessions');
  } catch (error) {
    toast.error('Failed to process resumes');
  }
};
```

### 2. Authentication Integration

#### AuthContext Setup
Create `/src/app/contexts/AuthContext.tsx`:
```typescript
import { createContext, useContext, useState, useEffect } from 'react';

interface AuthContextType {
  user: any;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check auth status on mount
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await api.get('/auth/status');
      setUser(response.data.user);
    } catch (error) {
      setUser(null);
    }
  };

  const login = async (email: string, password: string) => {
    const response = await api.post('/auth/login', { email, password });
    setUser(response.data.user);
  };

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

#### Wrap App with AuthProvider
```typescript
// In /src/app/App.tsx
import { AuthProvider } from './contexts/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <RouterProvider router={router} />
      <Toaster position="top-right" richColors />
    </AuthProvider>
  );
}
```

### 3. Protected Routes

Create `/src/app/components/ProtectedRoute.tsx`:
```typescript
import { Navigate, Outlet } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <Navigate to="/loginNew" replace />;
  }
  
  return <Outlet />;
}
```

Update routes to protect authenticated pages:
```typescript
// In /src/app/routes.tsx
{
  path: "/",
  Component: Root,
  children: [
    { index: true, Component: Landing },
    { path: "loginNew", Component: LoginNew },
    { path: "register", Component: Register },
    { path: "pricing", Component: Pricing },
    {
      element: <ProtectedRoute />,
      children: [
        { path: "dashboard", Component: Dashboard },
        { path: "upload", Component: Upload },
        // ... other protected routes
      ],
    },
  ],
}
```

### 4. Real Data Integration

#### Dashboard
```typescript
// Fetch real data in useEffect
useEffect(() => {
  const fetchDashboardData = async () => {
    const response = await api.get('/dashboard/stats');
    setStats(response.data);
  };
  fetchDashboardData();
}, []);
```

#### Sessions
```typescript
useEffect(() => {
  const fetchSessions = async () => {
    const response = await api.get('/sessions');
    setSessions(response.data);
  };
  fetchSessions();
}, []);
```

## 🎯 Key Routes to Maintain

These routes match your existing backend:
- `GET /api/auth/status`
- `POST /api/auth/login`
- `POST /api/upload`
- `POST /api/rank`
- `GET /api/rank/results`
- `GET /api/sessions`
- `GET /api/sessions/:id`

## 🎨 Customization

### Colors
The app uses a violet/fuchsia gradient theme. To customize:
- Edit gradient classes: `from-violet-500 to-fuchsia-500`
- Update in components: Landing, Dashboard, Upload, etc.

### Logo
Replace the sparkle emoji (✨) with your logo:
```tsx
<img src="/your-logo.png" alt="ResumePro" className="w-8 h-8" />
```

## 📱 Responsive Breakpoints
- Mobile: `<640px`
- Tablet: `640px - 1024px`
- Desktop: `>1024px`

## 🔐 Environment Variables

Create `.env` file:
```
VITE_API_URL=http://localhost:8000
VITE_AZURE_CLIENT_ID=your-client-id
VITE_AZURE_TENANT_ID=your-tenant-id
```

## 🚨 Notes for Integration

1. **Mock Data**: All pages currently use mock data. Replace with API calls.
2. **Authentication**: Implement your Azure AD + session auth logic.
3. **File Upload**: The upload component is ready but needs API integration.
4. **Toasts**: Using Sonner for notifications - already set up.
5. **User Data**: Update sidebar and navbar with real user data from context.

## 📦 Project Structure

```
/src/app
├── components/
│   ├── Root.tsx           # Main layout with sidebar
│   └── ui/                # Reusable UI components
├── pages/
│   ├── Landing.tsx
│   ├── LoginNew.tsx
│   ├── Register.tsx
│   ├── Dashboard.tsx
│   ├── Upload.tsx
│   ├── Sessions.tsx
│   ├── SessionDetail.tsx
│   ├── Billing.tsx
│   ├── Wallet.tsx
│   ├── Profile.tsx
│   └── AdminDashboard.tsx
├── routes.tsx             # Route configuration
└── App.tsx               # Main app component
```

## 🎉 What's Preserved

✅ All existing routes  
✅ API endpoint structure  
✅ Authentication flow (Azure AD + Email)  
✅ Resume upload/ranking workflow  
✅ Session management  
✅ Billing & credits system  
✅ Admin functionality  

## 🚀 Next Steps

1. Create API service layer
2. Implement AuthContext
3. Add protected routes
4. Connect real data to components
5. Test with your backend
6. Deploy!

---

**Need Help?** The design is ready to plug into your existing backend with minimal changes!
