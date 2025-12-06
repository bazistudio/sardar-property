// app/dashboard/page.tsx
'use client';

import ProtectedRoute from '../components/auth/ProtectedRoute';

export default function DashboardPage() {
  return (
    <ProtectedRoute adminOnly>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
        <p className="mb-8 text-gray-600">
          Welcome to the admin dashboard. Only administrators can access this page.
        </p>
        
        {/* Dashboard content here */}
      </div>
    </ProtectedRoute>
  );
}