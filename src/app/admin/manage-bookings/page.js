"use client";
import React, { useEffect, useState } from 'react';

export default function ManageBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await fetch('/api/admin/bookings');
      const data = await res.json();
      if (Array.isArray(data)) setBookings(data);
    } catch (error) {
      console.error("Error fetching bookings");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await fetch('/api/admin/bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId: id, newStatus })
      });
      if (res.ok) {
        // UI ko foran update karein
        setBookings(prev => prev.map(b => b._id === id ? { ...b, status: newStatus } : b));
      }
    } catch (error) {
      alert("Status update failed");
    }
  };

  // Status Badge ke liye helper function
  const getStatusStyle = (status) => {
    switch (status) {
      case 'Confirmed':
      case 'Paid':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'Pending':
        return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
      case 'Completed':
        return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'Cancelled':
        return 'bg-red-500/10 text-red-500 border-red-500/20';
      default:
        return 'bg-white/10 text-white border-white/20';
    }
  };

  if (loading) return <div className="text-blue-500 font-bold p-10 uppercase tracking-widest">Loading Bookings...</div>;

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase italic">Manage <span className="text-blue-500">Bookings</span></h1>
        <p className="text-white/40 text-sm">Track all customer bookings, approve or cancel requests.</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-white/30 text-[10px] uppercase tracking-widest border-b border-white/5">
              <th className="p-6">Car</th>
              <th className="p-6">Date Range</th>
              <th className="p-6">Total</th>
              <th className="p-6">Status</th>
              <th className="p-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {bookings.length > 0 ? bookings.map((b) => (
              <tr key={b._id} className="hover:bg-white/[0.02] transition-colors">
                <td className="p-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center text-lg">🚗</div>
                    <div>
                      <p className="font-bold text-sm text-white/90">{b.carName}</p>
                      <p className="text-[10px] text-white/30 uppercase font-mono">{b.userEmail}</p>
                    </div>
                  </div>
                </td>
                <td className="p-6 text-xs text-white/60">
                  {b.pickupDate} <span className="mx-1 text-white/20">To</span> {b.returnDate}
                </td>
                <td className="p-6 text-sm font-bold text-emerald-400">
                  ${b.totalPrice || b.amount}
                </td>
                <td className="p-6">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border ${getStatusStyle(b.status)}`}>
                    {b.status || 'Pending'}
                  </span>
                </td>
                <td className="p-6 text-right">
                  <select 
                    onChange={(e) => updateStatus(b._id, e.target.value)}
                    value={b.status || "Pending"}
                    className="bg-[#0f0f2d] border border-white/10 rounded-lg px-2 py-1 text-[10px] font-bold text-white outline-none cursor-pointer focus:border-blue-500 transition-all"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Paid">Paid</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="5" className="p-20 text-center text-white/20 italic">No bookings found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}