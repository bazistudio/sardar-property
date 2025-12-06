// app/auth/page.tsx
'use client';

import { useState } from 'react';
import { useAuth } from '@/lib/context/AuthContext';
import { useRouter } from 'next/navigation';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, password);
    router.push('/dashboard');
  };

  return (
    <div className="container mx-auto max-w-md px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 text-center">
        {isLogin ? 'Login' : 'Register'}
      </h1>
      <div className="border rounded-lg p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block mb-2">Full Name</label>
              <input 
                type="text" 
                className="w-full border rounded px-3 py-2"
                placeholder="John Doe"
              />
            </div>
          )}
          
          <div>
            <label className="block mb-2">Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label className="block mb-2">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border rounded px-3 py-2"
              placeholder="••••••••"
              required
            />
          </div>
          
          {/* Admin test credentials */}
          <div className="text-sm text-gray-500 p-3 bg-gray-50 rounded">
            <p className="font-bold">Test Credentials:</p>
            <p>Admin: admin@sardar.com / admin123</p>
            <p>User: user@example.com / password</p>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-primary text-white py-2 rounded font-bold hover:bg-primary/90"
          >
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>
        
        <p className="text-center mt-4 text-gray-600">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-primary font-bold"
          >
            {isLogin ? 'Register' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}