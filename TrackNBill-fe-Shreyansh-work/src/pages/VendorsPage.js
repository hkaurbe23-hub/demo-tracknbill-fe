import React, { useEffect, useMemo, useState } from 'react';
import { Button } from '../components/Button';
import { LoaderIcon } from '../components/Icons';
import AppShell from '../components/AppShell';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL||'http://localhost:4000';

export default function VendorsPage({ user, onLogout }) {
  const [vendors, setVendors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  

  const hasValidEmail = useMemo(() => /.+@.+\..+/.test(email.trim()), [email]);

  const fetchVendors = async () => {
    try {
      setIsLoading(true);
      setError('');
      const res = await fetch(`${API_BASE_URL}/vendors/get-all-vendors`, {
        credentials: 'include',
      });
      if (!res.ok) throw new Error('Failed to fetch vendors');
      const data = await res.json();
      setVendors(Array.isArray(data.vendors) ? data.vendors : []);
    } catch (e) {
      setError('Could not load vendors.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  

  const handleAddVendor = async (e) => {
    e.preventDefault();
    if (!hasValidEmail) return;
    try {
      setIsSubmitting(true);
      setError('');
      const res = await fetch(`${API_BASE_URL}/vendors/add-vendor`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: email.trim(), name: name.trim() || undefined }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Failed to add vendor');
      setEmail('');
      setName('');
    
      setVendors((prev) => [data.vendor, ...prev]);
    } catch (e) {
      setError(e.message || 'Failed to add vendor');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteVendor = async (vendorId) => {
    try {
      const res = await fetch(`${API_BASE_URL}/vendors/delete-vendor/${vendorId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      if (!res.ok) {
        try { const d = await res.json(); setError(d?.error || 'Failed to delete vendor'); } catch {}
        return;
      }
      setVendors((prev) => prev.filter((v) => v._id !== vendorId));
    } catch (e) {
      setError('Failed to delete vendor');
    }
  };

  return (
    <AppShell
      user={user}
      onLogout={onLogout}
      current="vendors"
      navigate={(path) => {
        window.history.pushState({}, '', path);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }}
    >
      <div className="max-w-full mx-auto p-6">
        {/* Page Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Vendors</h1>
          
        </div>
        </div>
      

      <form onSubmit={handleAddVendor} className="mt-6 rounded-xl border bg-white p-4 shadow-sm">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vendor@example.com"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                  required
                />
              </div>
              <div className="md:col-span-1">
                <label className="block text-sm font-medium text-gray-700">Name (optional)</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Vendor name"
                  className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                />
              </div>
              <div className="flex items-end md:col-span-1">
                <Button
                  className="h-10 w-full rounded-lg bg-indigo-600 px-4 text-white hover:bg-indigo-700 disabled:opacity-60"
                  type="submit"
                  disabled={!hasValidEmail || isSubmitting}
                >
                  {isSubmitting ? <LoaderIcon className="h-4 w-4 text-white" /> : 'Add Vendor'}
                </Button>
              </div>
            </div>
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          </form>

          <section className="mt-6">
            <div className="rounded-xl border bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b px-4 py-3">
                    <div className="text-sm font-semibold text-gray-700">Your Vendors ({vendors.length})</div>
                {isLoading && <LoaderIcon className="h-4 w-4 text-gray-500" />}
              </div>
              {vendors.length === 0 && !isLoading ? (
                <div className="px-4 py-6 text-sm text-gray-600">No vendors yet. Add your first vendor above.</div>
              ) : (
                <ul className="divide-y">
                  {vendors.map((v) => (
                    <li key={v._id} className="flex items-center justify-between px-4 py-3">
                      <div>
                        <div className="text-sm font-medium text-gray-900">{v.name || v.email}</div>
                        <div className="text-xs text-gray-600">{v.email}</div>
                      </div>
                      <Button
                        className="h-8 rounded-md bg-white px-3 text-sm text-red-600 ring-1 ring-red-200 hover:bg-red-50"
                        onClick={() => handleDeleteVendor(v._id)}
                      >
                        Delete
                      </Button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
    </AppShell>
  );
}


