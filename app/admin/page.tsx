// app/admin/page.tsx
'use client';

import ProtectedRoute from '../components/auth/ProtectedRoute';

export default function AdminPage() {
  return (
    <ProtectedRoute adminOnly>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>
        <p className="mb-8 text-gray-600">
          This is the admin panel for managing the entire platform. Only super administrators can access this.
        </p>
        
        {/* Admin panel content here */}
      </div>
    </ProtectedRoute>
  );
}