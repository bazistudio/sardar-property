// lib/context/AuthContext.tsx - COMPLETE FIXED VERSION
'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  phone?: string;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  isAdmin: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Initialize auth from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('sardar_property_user');
    const savedToken = localStorage.getItem('sardar_property_token');
    
    if (savedUser && savedToken) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser({
          id: parsedUser._id || parsedUser.id,
          email: parsedUser.email,
          name: parsedUser.name,
          role: parsedUser.role,
          phone: parsedUser.phone,
          avatar: parsedUser.avatar
        });
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('sardar_property_user');
        localStorage.removeItem('sardar_property_token');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setLoading(true);
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      
      const data = await response.json();
      
      if (!data.success) {
        return { 
          success: false, 
          message: data.message || 'Login failed' 
        };
      }

      // Save user and token
      const userData = data.user;
      const token = data.token;
      
      const userObj: User = {
        id: userData._id,
        email: userData.email,
        name: userData.name,
        role: userData.role,
        phone: userData.phone,
        avatar: userData.avatar,
      };
      
      setUser(userObj);
      localStorage.setItem('sardar_property_user', JSON.stringify(userData));
      localStorage.setItem('sardar_property_token', token);

      return { success: true };
    } catch (error: any) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: error.message || 'Network error' 
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setLoading(false);
    localStorage.removeItem('sardar_property_user');
    localStorage.removeItem('sardar_property_token');
    // Optional: Call logout API
    fetch('/api/auth/logout', { method: 'POST' });
    
    // Redirect to home
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  const isAdmin = user?.role === 'admin';

  return (
    <AuthContext.Provider value={{ user, login, logout, isAdmin, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}