// components/Navbar.tsx - UPDATED
'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/context/AuthContext';

export default function Navbar() {
  const { user, isAdmin, logout } = useAuth();

  return (
    <nav className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <Link href="/" className="logo-font text-2xl font-bold text-primary">
            Sardar Property
          </Link>
          <div className="flex gap-6 items-center">
            {/* Public Pages - Always Visible */}
            <Link href="/" className="hover:text-primary font-medium">Home</Link>
            <Link href="/properties" className="hover:text-primary font-medium">Properties</Link>
            <Link href="/about" className="hover:text-primary font-medium">About</Link>
            <Link href="/contact" className="hover:text-primary font-medium">Contact</Link>
            
            {/* Admin Pages - Only for Admins */}
            {isAdmin && (
              <>
                <Link href="/dashboard" className="hover:text-primary font-medium">Dashboard</Link>
                <Link href="/admin" className="hover:text-primary font-medium">Admin</Link>
              </>
            )}
            
            {/* Regular Users only see Profile, not Dashboard/Admin */}
            {user && !isAdmin && (
              <Link href="/profile" className="hover:text-primary font-medium">Profile</Link>
            )}
            
            {/* Auth Section */}
            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-primary font-bold">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="text-gray-600 hidden md:inline">
                    {user.name.split(' ')[0]}
                  </span>
                </div>
                <button 
                  onClick={logout}
                  className="bg-red-600 text-white px-3 py-1.5 rounded hover:bg-red-700 text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <Link 
                href="/auth" 
                className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 font-medium"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}