import React, { useState } from 'react';
import { Button } from './Button';

import Brand from './Brand';

export default function AppShell({
  user,
  onLogout,
  current,
  navigate,
  children,
  isLoading = false
}) {
  const [isUserPanelOpen, setIsUserPanelOpen] = useState(false);

  const getCreatedDisplay = () => {
    if (!user) return '—';
    const raw =
      user.createdAt ??
      user.created ??
      user.created_at ??
      user.createdOn ??
      user.created_on ??
      user.created_at_ms ??
      user.metadata?.createdAt ??
      user.metadata?.created;
    if (!raw) return '—';
    try {
      let dateObj = null;
      if (typeof raw === 'number') {
        dateObj = new Date(raw > 1e12 ? raw : raw * 1000);
      } else if (typeof raw === 'string') {
        const asNum = Number(raw);
        if (!Number.isNaN(asNum) && raw.trim() !== '') {
          dateObj = new Date(asNum > 1e12 ? asNum : asNum * 1000);
        } else {
          dateObj = new Date(raw);
        }
      }
      if (!dateObj || isNaN(dateObj.getTime())) return '—';
      return dateObj.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch (e) {
      return '—';
    }
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Vendors', path: '/vendors' },
    { label: 'Orders', path: '/orders' }
  ];

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col overflow-y-auto">
        <div className="p-6 border-b border-gray-200 flex-shrink-0">
          <Brand />
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                window.location.pathname === item.path
                  ? 'bg-blue-50 text-blue-600 font-medium'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
        <div className="border-t border-gray-200 p-4 space-y-3 flex-shrink-0">
          {user && (
            <>
              <div>
                <p className="text-sm font-medium text-gray-900 truncate">{user.email}</p>
                <p className="text-xs text-gray-500 mt-1">Joined {getCreatedDisplay()}</p>
              </div>
              <Button
                onClick={() => {
                  onLogout();
                  setIsUserPanelOpen(false);
                }}
                className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                Logout
              </Button>
            </>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col w-full overflow-hidden">
        <main className="flex-1 overflow-auto w-full relative">
          {user && (
            <div className="absolute right-6 top-6 z-40">
              <button 
                onClick={() => setIsUserPanelOpen(true)} 
                className="flex items-center gap-2 group bg-white rounded-full shadow-md px-3 py-2 hover:shadow-lg transition-all"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white text-lg font-bold overflow-hidden ring-2 ring-white">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-full" />
                  ) : (
                    user?.name?.charAt(0)?.toUpperCase() || 'U'
                  )}
                </div>
                <span className="font-medium text-gray-800 hidden sm:block pr-2">{user.name}</span>
              </button>
            </div>
          )}
          
          {children}
        </main>
        
        {/* FOOTER — FIXED TO CENTER */}
        <footer className="bg-gray-100 border-t border-gray-200 px-6 py-4 flex-shrink-0 w-full">
          <div className="flex items-center justify-center text-sm text-gray-600 w-full">
            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => navigate('/privacy')}
                className="text-blue-600 hover:text-blue-800 underline cursor-pointer transition-colors whitespace-nowrap"
              >
                Privacy Policy
              </button>
              <span>•</span>
              <span className="whitespace-nowrap">
                © 2025 TrackNBill. All rights reserved.
              </span>
            </div>
          </div>
        </footer>
      </div>

      {/* User Panel Modal */}
      {isUserPanelOpen && user && (
        <div
          className="fixed inset-0 flex items-start justify-end z-50 bg-black bg-opacity-20"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsUserPanelOpen(false);
          }}
        >
          <div className="mt-20 mr-6 bg-white rounded-xl shadow-2xl max-w-xs w-full p-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover rounded-full" />
                ) : (
                  user?.name?.charAt(0)?.toUpperCase() || 'U'
                )}
              </div>
            </div>
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-900">{user.name || 'User'}</h2>
              <p className="text-sm text-gray-600 mt-1">{user.email || 'No email'}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 mb-6 text-center">
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</div>
              <div className="text-sm text-gray-900 mt-1">{getCreatedDisplay()}</div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsUserPanelOpen(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setIsUserPanelOpen(false);
                  onLogout?.();
                }}
                className="flex-1 px-4 py-2 bg-indigo-600 text:white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
