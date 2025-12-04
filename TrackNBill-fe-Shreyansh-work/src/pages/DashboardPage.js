import React from 'react';
import AppShell from '../components/AppShell';

export default function DashboardPage({ user, onLogout, navigate }) {
  return (
    <AppShell
      user={user}
      onLogout={onLogout}
      current="dashboard"
      navigate={navigate}
    >
      <div className="max-w-full mx-auto p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard/Analytics</h1>
          <p className="text-gray-600">Dashboard placeholder is coming soon...</p>
        </div>
        </div>
    </AppShell>
  );
}

