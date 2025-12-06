// app/profile/page.tsx
'use client';

import { useAuth } from '@/lib/context/AuthContext';
import ProtectedRoute from '../components/auth/ProtectedRoute';

export default function ProfilePage() {
  const { user } = useAuth();

  return (
    <ProtectedRoute>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-bold mb-6">My Profile</h1>
        
        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="md:col-span-2 border rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Personal Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-gray-600 mb-1">Name</label>
                <p className="font-medium">{user?.name}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Email</label>
                <p className="font-medium">{user?.email}</p>
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Account Type</label>
                <p className="font-medium capitalize">{user?.role}</p>
              </div>
            </div>
            
            <div className="mt-8">
              <h3 className="text-lg font-bold mb-3">My Saved Properties</h3>
              <p className="text-gray-600">No saved properties yet.</p>
            </div>
          </div>
          
          {/* Quick Actions */}
          <div className="space-y-4">
            <div className="border rounded-lg p-4">
              <h3 className="font-bold mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-2 hover:bg-gray-50 rounded">
                  Update Profile
                </button>
                <button className="w-full text-left p-2 hover:bg-gray-50 rounded">
                  Change Password
                </button>
                <button className="w-full text-left p-2 hover:bg-gray-50 rounded">
                  View Inquiries
                </button>
              </div>
            </div>
            
            <div className="border rounded-lg p-4 bg-light">
              <h3 className="font-bold mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-3">
                Contact our support team for assistance
              </p>
              <button className="w-full bg-primary text-white py-2 rounded text-sm">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}