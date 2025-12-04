import React, { useState, useEffect, useCallback, useRef } from 'react';
import { createPortal } from 'react-dom';
import io from 'socket.io-client';
import AppShell from '../components/AppShell';
import { LoaderIcon, FilterIcon } from '../components/Icons';
import { Button } from '../components/Button';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL||'http://localhost:4000';

export default function OrdersPage({ user, onLogout, navigate }) {
  // ==================== STATE MANAGEMENT ====================
  const [vendors, setVendors] = useState([]);
  const [bills, setBills] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [hasNewBills, setHasNewBills] = useState(false);
  const socketRef = useRef();
  const [selectedVendors, setSelectedVendors] = useState(() => {
    try {
      const raw = localStorage.getItem('selectedVendors');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingVendors, setIsLoadingVendors] = useState(true);
  const [error, setError] = useState('');
  const [showVendorDropdown, setShowVendorDropdown] = useState(false);
  const filtersBtnRef = useRef(null);
  const [dropdownPos, setDropdownPos] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [displayName, setDisplayName] = useState('');
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');
  const [statusDropdownOpen, setStatusDropdownOpen] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(null);
  const statusDropdownRef = useRef(null);
  const [readBillIds, setReadBillIds] = useState(new Set());
  const [implementationTime] = useState(new Date()); // Track when highlighting was implemented

  // ==================== FETCH FUNCTIONS ====================

  
  useEffect(() => {
    fetchVendors();

    socketRef.current = io(API_BASE_URL, { withCredentials: true });
    socketRef.current.on('new-emails', (newBills) => {
      if (page === 1) {
        setBills(prev => [...newBills, ...prev]);
      } else {
        setHasNewBills(true);
      }
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, [page]);

  const fetchVendors = async () => {
    try {
      setIsLoadingVendors(true);
      const res = await fetch(`${API_BASE_URL}/vendors/get-all-vendors`, {
        credentials: 'include',
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      }
      const data = await res.json();
      setVendors(data.vendors || []);
      setError('');
    } catch (e) {
      setError(`Could not load vendors: ${e.message}`);
    } finally {
      setIsLoadingVendors(false);
    }
  };

  const fetchBills = useCallback(async () => {
    setIsLoading(true);
    setError('');

    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
      });

      const url = `${API_BASE_URL}/bills?${params}`;

      const res = await fetch(url, { credentials: 'include' });
      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP ${res.status}: ${res.statusText}`);
      }

      const data = await res.json();
      setBills(Array.isArray(data?.results) ? data.results : []);
      setTotalPages(Number(data?.totalPages || 1));
    } catch (e) {
      setError(`Failed to fetch orders: ${e.message}`);
      setBills([]);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit]);

  useEffect(() => {
    if (!isLoadingVendors && vendors.length === 0) {
      setSelectedVendors([]);
    }
  }, [isLoadingVendors, vendors.length]);

  useEffect(() => {
    fetchBills();
  }, [fetchBills]);

  useEffect(() => {
    if (selectedDate) {
      setIsLoading(true);
      setError('');
      fetch(`${API_BASE_URL}/bills?page=1&limit=10000`, { credentials: 'include' })
        .then(res => res.json())
        .then(data => {
          setBills(Array.isArray(data?.results) ? data.results : []);
        })
        .catch(e => console.error('Failed to fetch filtered data:', e))
        .finally(() => setIsLoading(false));
    }
  }, [selectedDate]);

  useEffect(() => {
    const stored = localStorage.getItem('tnbDisplayName');
    const initial = stored && stored.trim() ? stored : (user?.name || '');
    setDisplayName(initial);
    setNameInput(initial);
  }, [user]);

  const handleStatusChange = async (billId, newStatus) => {
    try {
      setUpdatingStatus(billId);
      setStatusDropdownOpen(null);

      const res = await fetch(`${API_BASE_URL}/bills/${billId}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          status: newStatus,
          comments: `Status manually changed to ${newStatus}`,
        }),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to update status');
      }

      await res.json();

      setBills((prevBills) =>
        prevBills.map((bill) =>
          bill._id === billId ? { ...bill, status: newStatus } : bill
        )
      );
    } catch (e) {
      console.error('Error updating status:', e);
      setError(`Failed to update status: ${e.message}`);
    } finally {
      setUpdatingStatus(null);
    }
  };

  // Mark as read and update highlighting
  const handleRowClick = (billId) => {
    setReadBillIds(prev => new Set([...prev, billId]));
  };

  const StatusDropdown = ({ order }) => {
    const isOpen = statusDropdownOpen === order._id;
    const isUpdating = updatingStatus === order._id;

    const statusConfig = {
      pending: {
        label: 'Pending',
        bgColor: 'bg-yellow-100',
        textColor: 'text-yellow-800',
        borderColor: 'border-yellow-300'
      },
      confirmed: {
        label: 'Confirmed',
        bgColor: 'bg-green-100',
        textColor: 'text-green-800',
        borderColor: 'border-green-300'
      },
      rejected: {
        label: 'Rejected',
        bgColor: 'bg-red-100',
        textColor: 'text-red-800',
        borderColor: 'border-red-300'
      },
    };

    const currentStatus = (order.status || 'pending').toLowerCase();
    const config = statusConfig[currentStatus] || statusConfig.pending;

    return (
      <div className="relative inline-block w-full">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setStatusDropdownOpen(isOpen ? null : order._id);
          }}
          disabled={isUpdating}
          className={`w-full px-3 py-2 rounded-lg border-2 font-medium text-sm transition-all ${config.bgColor} ${config.textColor} ${config.borderColor} ${isUpdating ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:shadow-md'}`}
        >
          {isUpdating ? (
            <div className="flex items-center justify-center gap-2">
              <LoaderIcon className="w-4 h-4" />
              <span>Updating...</span>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <span>{config.label}</span>
              <svg
                className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          )}
        </button>
        {isOpen && !isUpdating && (
          <div
            ref={statusDropdownRef}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-xl z-50 overflow-hidden"
          >
            {Object.entries(statusConfig).map(([statusValue, statusData]) => (
              <button
                key={statusValue}
                onClick={() => handleStatusChange(order._id, statusValue)}
                className={`w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b last:border-b-0 ${
                  currentStatus === statusValue ? 'bg-gray-100 font-semibold' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  {currentStatus === statusValue && (
                    <svg
                      className="w-5 h-5 text-green-600 flex-shrink-0"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusData.bgColor} ${statusData.textColor}`}
                  >
                    {statusData.label}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    );
  };

  
  const handleVendorToggle = (vendorId) => {
    setSelectedVendors((prev) =>
      prev.includes(vendorId)
        ? prev.filter((id) => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  useEffect(() => {
    try {
      const arr = (selectedVendors || []).map(String);
      localStorage.setItem('selectedVendors', JSON.stringify(arr));
      localStorage.setItem('selectedVendors_count', String(arr.length));

      try {
        window.dispatchEvent(
          new CustomEvent('selectedVendorsUpdated', {
            detail: { count: arr.length, ids: arr },
          })
        );
      } catch {}
    } catch {}
  }, [selectedVendors]);

  useEffect(() => {
    if (!showVendorDropdown) return;

    const onKey = (e) => {
      if (e.key === 'Escape') setShowVendorDropdown(false);
    };

    const onClick = (e) => {
      try {
        if (!filtersBtnRef.current) return;

        const btn = filtersBtnRef.current;
        if (btn.contains(e.target)) return;

        const portal = document.querySelector('div[style*="z-index: 9999"]');
        if (portal && portal.contains(e.target)) return;

        setShowVendorDropdown(false);
      } catch {}
    };

    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);

    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [showVendorDropdown]);

  useEffect(() => {
    if (!statusDropdownOpen) return;

    const handleClickOutside = (e) => {
      if (statusDropdownRef.current && !statusDropdownRef.current.contains(e.target)) {
        const buttons = document.querySelectorAll('button');
        let isOnButton = false;

        for (const btn of buttons) {
          if (btn.contains(e.target)) {
            isOnButton = true;
            break;
          }
        }

        if (!isOnButton) {
          setStatusDropdownOpen(null);
        }
      }
    };

    const handleEscape = (e) => {
      if (e.key === 'Escape') setStatusDropdownOpen(null);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [statusDropdownOpen]);

  useEffect(() => {
    if (showVendorDropdown && filtersBtnRef.current) {
      const rect = filtersBtnRef.current.getBoundingClientRect();
      setDropdownPos({
        top: rect.bottom + window.scrollY + 8,
        left: rect.left + window.scrollX,
      });
    }
  }, [showVendorDropdown]);

  const getFilteredBills = () => {
    let filtered = [...bills];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();

      filtered = filtered.filter(
        (order) =>
          (order.orderId || '').toLowerCase().includes(query) ||
          (order.customerName || '').toLowerCase().includes(query) ||
          (order.trainNumber || '').toLowerCase().includes(query) ||
          (order.vendorId?.name || order.vendor || '').toLowerCase().includes(query)
      );
    }

    if (selectedDate) {
      filtered = filtered.filter((order) => {
        const orderDate = new Date(order.orderDate || order.receivedAt || 0);
        const filterDate = new Date(selectedDate);
        return orderDate.toDateString() === filterDate.toDateString();
      });
    }

    if (selectedVendors.length > 0) {
      filtered = filtered.filter((order) =>
        selectedVendors.includes(order.vendorId?._id || order.vendorId)
      );
    }

    return filtered;
  };

  const visibleBills = getFilteredBills();

  const formatDate = (dateStr) => {
    if (!dateStr) return '-';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return '-';
    }
  };

  const formatTime = (dateStr) => {
    if (!dateStr) return '-';
    try {
      const date = new Date(dateStr);
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      return '-';
    }
  };

  // ✅ ONLY CHANGE: Just display deliveryDate as-is from backend, no formatting
  const getDeliveryTime = (order) => {
    return formatOnlyTime(order.deliveryDate) || '-';
  };

  const handlePrint = (order) => {
    setSelectedOrder(order);
    setShowPrintModal(true);
  };

  const printKOT = () => {
    const printWindow = window.open('', '_blank');
    const order = selectedOrder;
    const deliveryTime = getDeliveryTime(order);

    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <title>Print Bill - ${order.orderId}</title>
  <style>
    @page { margin: 0; size: 80mm auto; }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { 
      font-family: 'Courier New', monospace; 
      width: 80mm;
      margin: 0 auto; 
      padding: 8mm;
      font-size: 16px; 
      line-height: 1.6;
      color: #000;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .center { text-align: center; }
    .bold { font-weight: 900; }
    .header { margin-bottom: 4mm; }
    .header h1 { 
      font-size: 18px; 
      margin-bottom: 3mm; 
      font-weight: 900;
      letter-spacing: 0.5px;
    }
    .header-line { 
      font-weight: 800; 
      font-size: 16px;
      margin: 1.5mm 0;
    }
    .divider { 
      border-bottom: 3px solid #000; 
      margin: 3mm 0; 
    }
    .label { 
      font-weight: 900; 
      font-size: 15px;
      margin: 1.5mm 0;
    }
    .value { 
      font-weight: 800; 
      font-size: 15px;
      margin-bottom: 2mm;
    }
    .items-table { 
      width: 100%; 
      margin: 3mm 0; 
      border-collapse: collapse;
    }
    .items-table th { 
      text-align: left; 
      padding: 2mm;
      font-weight: 900;
      font-size: 15px;
      border-bottom: 2px solid #000;
    }
    .items-table td { 
      text-align: left; 
      padding: 2.5mm;
      font-weight: 800;
      font-size: 15px;
      border-bottom: 1px solid #000;
    }
    .items-table .qty { text-align: center; }
    .items-table .price { text-align: right; }
    .total-section {
      margin-top: 3mm;
      border-top: 3px solid #000;
      border-bottom: 3px solid #000;
      padding: 2mm 0;
    }
    .total-row { 
      display: flex; 
      justify-content: space-between; 
      margin: 2mm 0; 
      font-weight: 900;
      font-size: 16px;
    }
    .grand-total { 
      font-size: 18px; 
      font-weight: 900;
      margin: 2mm 0;
    }
    .payment-info {
      font-weight: 800;
      font-size: 15px;
      margin: 2mm 0;
    }
    .footer { 
      margin-top: 4mm; 
      font-size: 14px;
      font-weight: 700;
      text-align: center;
    }
    @media print { 
      body { padding: 5mm; } 
      button { display: none; }
    }
  </style>
</head>
<body>
  <div class="header center">
    <h1 class="bold">${displayName || 'Restaurant'}</h1>
    <div class="header-line">POWERED BY TrackNBill</div>
    <div class="header-line">Order #${order.orderId || '-'}</div>
    <div class="header-line">${formatDate(order.orderDate || order.receivedAt)}</div>
    <div class="header-line">${formatTime(order.orderDate || order.receivedAt)}</div>
  </div>

  <div class="divider"></div>

  <div class="label">Customer:</div>
  <div class="value">${order.customerName || '-'}</div>

  <div class="label">Phone:</div>
  <div class="value">${order.customerPhone || '-'}</div>

  <div class="label">Train:</div>
  <div class="value">${order.trainNumber} ${order.trainName || ''}</div>

  

  <div class="label">Coach:</div>
  <div class="value">${order.coachBerth || '-'}</div>

  <div class="label">Delivery:</div>
  <div class="value">${deliveryTime}</div>

  <div class="divider"></div>

  ${order.items && order.items.length > 0 ? `
    <table class="items-table">
      <thead>
        <tr>
          <th style="font-weight: 900;">Item</th>
          <th class="qty" style="font-weight: 900;">Qty</th>
          <th class="price" style="font-weight: 900;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${order.items.map(item => `
          <tr>
            <td style="font-weight: 800;">${item.name || '-'}</td>
            <td class="qty" style="font-weight: 800;">${item.quantity || '-'}</td>
            <td class="price" style="font-weight: 800;">₹${item.totalPrice || '-'}</td>
          </tr>
        `).join('')}
      </tbody>
    </table>
  ` : '<p style="text-align: center; color: #000; font-weight: 800; font-size: 15px;">No items available</p>'}

  <div class="total-section">
    <div class="total-row">
      <span>TOTAL:</span>
      <span>₹${order.grandTotal ?? order.totalAmount ?? '-'}</span>
    </div>
    <div class="payment-info">Payment: ${order.paymentType || '-'}</div>
  </div>

  <div class="divider"></div>

  <div class="footer">
    <p style="font-weight: 800; font-size: 15px;">www.tracknbill.in</p>
    <p style="font-weight: 700; font-size: 14px; margin-top: 2mm;">Thank you for your order!</p>
  </div>

  <div style="text-align: center; margin-top: 30px;">
    <button onclick="window.print()" style="padding: 12px 24px; font-size: 15px; cursor: pointer; font-weight: bold; background: #000; color: white; border: none; border-radius: 4px; margin-right: 10px;">Print</button>
    <button onclick="window.close()" style="padding: 12px 24px; font-size: 15px; cursor: pointer; font-weight: bold; background: #ccc; color: black; border: none; border-radius: 4px;">Close</button>
  </div>
</body>
</html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
  };
  
  return (
    <AppShell user={user} onLogout={onLogout} current="orders" navigate={navigate}>
      <div className="max-w-full mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Manage Orders</h1>
          <p className="text-gray-600">All orders from the last 90 days</p>
        </div>

        {/* ================== FILTERS + SEARCH ================== */}
        <div className="mb-6 space-y-4">
          {/* ROW 1: SEARCH BAR */}
          <div className="w-full">
            <input
              type="text"
              placeholder="Search for an order..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* ROW 2: FILTERS */}
          <div className="flex flex-wrap items-center gap-4">
            {/* BILLED BY */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Billed by:</span>

              {isEditingName ? (
                <div className="flex items-center gap-2">
                  <input
                    className="h-9 rounded-md border border-gray-300 px-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                  />
                  <button
                    className="h-9 rounded-md bg-indigo-600 px-3 text-white text-xs font-medium hover:bg-indigo-700"
                    onClick={() => {
                      const v = nameInput.trim();
                      if (v) {
                        localStorage.setItem('tnbDisplayName', v);
                        setDisplayName(v);
                      }
                      setIsEditingName(false);
                    }}
                  >
                    Save
                  </button>
                  <button
                    className="h-9 rounded-md bg-white px-3 text-xs font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50"
                    onClick={() => {
                      setNameInput(displayName);
                      setIsEditingName(false);
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <span
                    className="text-sm font-semibold text-gray-900 truncate max-w-[200px]"
                    title={displayName}
                  >
                    {displayName || '—'}
                  </span>

                  <button
                    className="h-9 rounded-md bg-white px-3 text-xs font-medium text-gray-700 ring-1 ring-gray-300 hover:bg-gray-50"
                    onClick={() => setIsEditingName(true)}
                  >
                    Edit
                  </button>
                </div>
              )}
            </div>

            {/* VENDOR FILTER */}
            <div className="relative">
              <button
                ref={filtersBtnRef}
                onClick={() => setShowVendorDropdown((v) => !v)}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 font-medium text-gray-700"
              >
                <FilterIcon className="w-5 h-5" />
                <span>All Vendors</span>

                {selectedVendors.length > 0 && (
                  <span className="ml-1 px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full text-xs font-semibold">
                    {selectedVendors.length}
                  </span>
                )}
              </button>

              {showVendorDropdown && dropdownPos &&
                createPortal(
                  <div
                    style={{
                      position: 'absolute',
                      top: `${dropdownPos.top}px`,
                      left: `${dropdownPos.left}px`,
                      zIndex: 9999,
                    }}
                    className="bg-white border border-gray-200 rounded-lg shadow-xl w-80 max-h-96 overflow-hidden"
                  >
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 mb-3">Filter by Vendor</h3>

                      {isLoadingVendors ? (
                        <div className="flex items-center justify-center py-4">
                          <LoaderIcon className="w-5 h-5 text-indigo-600" />
                          <span className="ml-2 text-sm text-gray-600">Loading vendors...</span>
                        </div>
                      ) : vendors.length === 0 ? (
                        <p className="text-sm text-gray-500 py-4">No vendors available</p>
                      ) : (
                        <div className="space-y-2 max-h-64 overflow-y-auto">
                          {vendors.map((vendor) => (
                            <label
                              key={vendor._id}
                              className="flex items-center gap-2 p-2 hover:bg-gray-50 rounded cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={selectedVendors.includes(vendor._id)}
                                onChange={() => handleVendorToggle(vendor._id)}
                                className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
                              />
                              <div className="flex-1">
                                <div className="text-sm font-medium text-gray-900">
                                  {vendor.name || vendor.email}
                                </div>
                                {vendor.name && (
                                  <div className="text-xs text-gray-500">{vendor.email}</div>
                                )}
                              </div>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t">
                      <button
                        onClick={() => setSelectedVendors([])}
                        className="text-sm text-indigo-600 hover:text-indigo-800 font-medium"
                      >
                        Clear All
                      </button>
                      <Button
                        onClick={() => setShowVendorDropdown(false)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-1.5 rounded text-sm"
                      >
                        Apply
                      </Button>
                    </div>
                  </div>,
                  document.body
                )}
            </div>

            {/* DATE FILTER */}
            <div>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 bg-white"
              />
            </div>

            {/* REFRESH */}
            <button
              onClick={fetchBills}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-white hover:bg-gray-50 font-medium text-gray-700"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              <span>Refresh</span>
            </button>

            {/* MANAGE VENDORS */}
            <button
              onClick={() => navigate('/vendors')}
              className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg font-medium ml-auto"
            >
              Manage Vendors
            </button>
          </div>
        </div>

        {/* ================== ERROR HANDLER ================== */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <div className="flex items-center">
              <div className="text-red-400 mr-2">⚠</div>
              <div>
                <p className="text-red-800 font-medium">Error</p>
                <p className="text-red-700 text-sm">{error}</p>
                <button
                  onClick={() => setError('')}
                  className="text-red-600 hover:text-red-800 text-xs mt-1 underline"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================== LOADING ================== */}
        {isLoading && (
          <div className="bg-white rounded-xl shadow-sm border p-8 text-center">
            <div className="flex items-center justify-center">
              <LoaderIcon className="w-8 h-8 text-indigo-600" />
              <span className="ml-3 text-gray-700">Loading orders...</span>
            </div>
          </div>
        )}

        {/* ================== ORDERS TABLE ================== */}
        {!isLoading && visibleBills.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <div className="px-6 py-3 bg-gray-50 border-b">
              <span className="text-sm font-medium text-gray-700">
                {visibleBills.length} item{visibleBills.length !== 1 ? 's' : ''}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                      Order ID
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40">
                      Vendor
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-36">
                      Customer
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                      Train/Station
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-28">
                      Payment
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-24">
                      Amount
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                      Booking
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-32">
                      Delivery
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-40">
                      Status
                    </th>
                    <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider w-20">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {hasNewBills && page !== 1 && (
                    <tr>
                      <td colSpan="10" className="text-center py-2 bg-blue-50">
                        <button
                          onClick={() => {
                            setPage(1);
                            setHasNewBills(false);
                          }}
                          className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                        >
                          New orders available! Click to view
                        </button>
                      </td>
                    </tr>
                  )}

                  {visibleBills.map((order) => {
                    const isUnread = !readBillIds.has(order._id);
                    // Only highlight if email is AFTER implementation time
                    // Check for multiple possible date fields: receivedAt, createdAt, date, orderDate
                    const orderDate = new Date(
                      order.receivedAt || 
                      order.createdAt || 
                      order.date || 
                      order.orderDate || 
                      0
                    );
                    const isNewEmail = orderDate > implementationTime;
                    const shouldHighlight = isUnread && isNewEmail;

                    return (
                      <tr
                        key={order._id || order.messageId}
                        onClick={() => handleRowClick(order._id)}
                        className={`cursor-pointer transition-colors ${
                          shouldHighlight
                            ? 'bg-blue-50 hover:bg-blue-100 border-l-4 border-blue-600'
                            : 'hover:bg-gray-50'
                        }`}
                      >
                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">
                            {order.orderId || '-'}
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <div className="text-sm">
                            <div
                              className="font-medium text-gray-900 cursor-help truncate"
                              title={order.vendorId?.email || order.email || 'No email available'}
                            >
                              {order.vendorId?.name ||
                                order.vendor ||
                                order.vendorId?.email ||
                                '-'}
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <div className="text-sm">
                            <div className="font-medium text-gray-900 truncate">
                              {order.customerName || '-'}
                            </div>
                            {order.customerPhone && (
                              <div className="text-gray-500 text-xs truncate">
                                {order.customerPhone}
                              </div>
                            )}
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <div className="text-sm text-gray-900">
                            <div className="font-medium truncate">{order.trainNumber || '-'}</div>

                            {order.trainName && (
                              <div className="text-gray-500 text-xs truncate">
                                {order.trainName}
                              </div>
                            )}

                            {order.coachBerth && (
                              <div className="text-gray-500 text-xs truncate">
                                {order.coachBerth}
                              </div>
                            )}

                            {order.pnr && (
                              <div className="text-gray-500 text-xs truncate">
                                PNR: {order.pnr}
                              </div>
                            )}
                          </div>
                        </td>

                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex px-2 py-0.5 rounded-full text-xs font-semibold uppercase ${
                              order.paymentType === 'COD' || order.paymentType === 'cod'
                                ? 'bg-yellow-100 text-yellow-800'
                                : order.paymentType?.toUpperCase() === 'PREPAID'
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {order.paymentType || '-'}
                          </span>
                        </td>

                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm font-semibold text-gray-900">
                            ₹{order.grandTotal ?? order.totalAmount ?? '-'}
                          </div>
                        </td>

                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            <div className="text-xs">
                              {formatDate(order.orderDate || order.receivedAt)}
                            </div>
                            <div className="text-gray-500 text-xs">
                              {formatTime(order.orderDate || order.receivedAt)}
                            </div>
                          </div>
                        </td>

                        <td className="px-4 py-3 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {getDeliveryTime(order)}
                          </div>
                        </td>

                        <td className="px-4 py-3">
                          <StatusDropdown order={order} />
                        </td>

                        <td className="px-4 py-3 whitespace-nowrap text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handlePrint(order);
                            }}
                            className="inline-flex items-center justify-center p-2 text-gray-600 hover:text-indigo-600 hover:bg-indigo-50 rounded transition-colors"
                            title="Print KOT"
                          >
                            <svg
                              className="w-5 h-5"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                              />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="px-6 py-4 flex items-center justify-between border-t bg-gray-50">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="p-2 rounded hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <div className="flex items-center gap-1">
                  {(() => {
                    const windowSize = 5;
                    let start = Math.max(1, page - Math.floor(windowSize / 2));
                    let end = start + windowSize - 1;

                    if (end > totalPages) {
                      end = totalPages;
                      start = Math.max(1, end - windowSize + 1);
                    }

                    const buttons = [];

                    if (start > 1) {
                      buttons.push(
                        <button
                          key={1}
                          onClick={() => {
                            setPage(1);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-8 h-8 rounded ${page === 1 ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                          1
                        </button>
                      );

                      if (start > 2)
                        buttons.push(
                          <span key="start-ellipsis" className="px-2 text-gray-500">
                            ...
                          </span>
                        );
                    }

                    for (let p = start; p <= end; p++) {
                      buttons.push(
                        <button
                          key={p}
                          onClick={() => {
                            setPage(p);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-8 h-8 rounded ${page === p ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                          {p}
                        </button>
                      );
                    }

                    if (end < totalPages) {
                      if (end < totalPages - 1)
                        buttons.push(
                          <span key="end-ellipsis" className="px-2 text-gray-500">
                            ...
                          </span>
                        );

                      buttons.push(
                        <button
                          key={totalPages}
                          onClick={() => {
                            setPage(totalPages);
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }}
                          className={`w-8 h-8 rounded ${page === totalPages ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                        >
                          {totalPages}
                        </button>
                      );
                    }

                    return buttons;
                  })()}
                </div>

                <button
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="p-2 rounded hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-600">Per page:</span>
                <select
                  value={limit}
                  onChange={(e) => {
                    setPage(1);
                    setLimit(parseInt(e.target.value, 10));
                  }}
                  className="border border-gray-300 rounded px-3 py-1 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                >
                  <option value="10">10</option>
                  <option value="20">20</option>
                  <option value="50">50</option>
                  <option value="100">100</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* ================== NO RESULTS ================== */}
        {!isLoading && visibleBills.length === 0 && !error && (
          <div className="bg-gray-50 rounded-lg p-12 text-center">
            <div className="text-gray-400 text-6xl mb-4">📦</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Orders Found</h3>
            <p className="text-gray-600">
              {searchQuery || selectedDate || selectedVendors.length > 0
                ? 'Try adjusting your filters or search query.'
                : 'There are no orders in the last 90 days.'}
            </p>

            {(searchQuery || selectedDate || selectedVendors.length > 0) && (
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDate('');
                  setSelectedVendors([]);
                }}
                className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                Clear Filters
              </button>
            )}
          </div>
        )}

        {/* ================== PRINT MODAL ================== */}
        {showPrintModal && selectedOrder &&
          createPortal(
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">
                      Print KOT
                    </h2>
                    <button
                      onClick={() => setShowPrintModal(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="text-center border-b pb-4">
                      <h3 className="font-bold text-lg">{displayName || 'Restaurant'}</h3>
                      <p className="text-sm text-gray-600">POWERED BY TrackNBill</p>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="font-semibold">Order ID:</span>
                        <span>{selectedOrder.orderId || '-'}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="font-semibold">Customer:</span>
                        <span>{selectedOrder.customerName || '-'}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="font-semibold">Phone:</span>
                        <span>{selectedOrder.customerPhone || '-'}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="font-semibold">Train:</span>
                        <span>{selectedOrder.trainNumber || '-'}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="font-semibold">Coach/Seat:</span>
                        <span>{selectedOrder.coachBerth || '-'}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="font-semibold">Delivery:</span>
                        <span>{getDeliveryTime(selectedOrder)}</span>
                      </div>

                      <div className="flex justify-between">
                        <span className="font-semibold">Payment:</span>
                        <span>{selectedOrder.paymentType || '-'}</span>
                      </div>          
            
                      {selectedOrder.items && selectedOrder.items.length > 0 && (
  <div className="border-t pt-2 mt-2">
    <div className="font-semibold text-gray-900 mb-2">Items:</div>
    <table className="w-full text-xs">
      <thead>
        <tr className="border-b">
          <th className="text-left font-semibold pb-1">Item Name</th>
          <th className="text-center font-semibold pb-1">Qty</th>
          <th className="text-right font-semibold pb-1">Unit Price</th>
          <th className="text-right font-semibold pb-1">Total</th>
        </tr>
      </thead>
      <tbody>
        {selectedOrder.items.map((item, idx) => (
          <tr key={idx} className="border-b">
            <td className="py-1">{item.name || '-'}</td>
            <td className="text-center py-1">{item.quantity || '-'}</td>
            <td className="text-right py-1">₹{item.unitPrice || '-'}</td>
            <td className="text-right py-1 font-semibold">₹{item.totalPrice || '-'}</td>
          </tr>
        ))}
        
      </tbody>

    </table>
  </div>
)}

        <div className="flex justify-between">
                        <span className="font-semibold">GST:</span>
                        <span>{selectedOrder.gst || '-'}</span>
                      </div>


<div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
  <span>Total:</span>
  <span>₹{selectedOrder.grandTotal ?? selectedOrder.totalAmount ?? '-'}</span>
</div>

                    </div>
                  </div>

                  <div className="flex gap-2 pt-4">
                    <button
                      onClick={printKOT}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium"
                    >
                      Print
                    </button>

                    <button
                      onClick={() => setShowPrintModal(false)}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-medium"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>
            </div>,
            document.body
          )}
      </div>
    </AppShell>
  );
}

function formatOnlyTime(isoString) {
  if (!isoString) return "-";
  const d = new Date(isoString);
  if (isNaN(d.getTime())) return isoString;
  // Get hour/minute in UTC
  let hrs = d.getUTCHours();
  const mins = d.getUTCMinutes().toString().padStart(2, '0');
  const ampm = hrs >= 12 ? 'PM' : 'AM';
  hrs = hrs % 12;
  if (hrs === 0) hrs = 12;
  return `${hrs}:${mins} ${ampm}`;
}