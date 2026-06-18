"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSession } from "next-auth/react";

const Icon = ({ d, size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

export default function MyBookingsPage() {
  const { data: session, status } = useSession(); 
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    if (!session?.user?.email) return;
    try {
      const res = await fetch(`/api/user-bookings?email=${session.user.email}`);
      const data = await res.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching bookings", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      if (session?.user?.role === "admin") {
        setLoading(false);
        return;
      }
      fetchBookings();
    } else if (status === "unauthenticated") {
      setLoading(false);
      setBookings([]);
    }
  }, [status, session]);

  const handleCancel = async (id) => {
    if (!confirm("Are you sure you want to delete this booking permanently?")) return;
    try {
      const res = await fetch('/api/user-bookings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId: id }),
      });
      if (res.ok) {
        setBookings(prev => prev.filter(b => b._id !== id));
      } else {
        alert("Could not delete from database.");
      }
    } catch (error) {
      alert("Failed to connect to server");
    }
  };

  // 1. Loading State
  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-[#060913] flex items-center justify-center text-white font-[Outfit]">
        <p className="text-xl animate-pulse text-blue-400">Loading your bookings...</p>
      </div>
    );
  }

  // 2. ADMIN CHECK (Yahan change kiya hai - isay return se pehle rakha hai)
  if (session?.user?.role === "admin") {
    return (
      <div className="min-h-screen text-white bg-[#060913] pt-32 px-6 flex flex-col items-center justify-center text-center">
        <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mb-6 border border-blue-500/20">
          <Icon d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" size={40} className="text-blue-500" />
        </div>
        <h1 className="text-3xl font-black mb-4 uppercase tracking-tighter">Admin Access Only</h1>
        <p className="text-white/50 max-w-md mb-8">
          Admins cannot make or view personal bookings. Please use the Admin Dashboard to manage all system reservations.
        </p>
        <Link href="/admin" className="px-8 py-4 bg-blue-600 rounded-2xl font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
          Go to Admin Dashboard
        </Link>
      </div>
    );
  }

  // 3. MAIN USER RETURN
  return (
    <div className="min-h-screen text-white bg-[#060913] pt-24 px-6 md:px-12">
      <style>{`
        .bg-card { background: linear-gradient(145deg,#111122,#151533); }
        .badge-confirmed { background: rgba(16,185,129,0.15); color: #10b981; border: 1px solid rgba(16,185,129,0.3); }
      `}</style>

      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black mb-2 uppercase tracking-tighter">My Bookings</h1>
        
        {session && (
          <p className="text-white/40 text-sm mb-10">{bookings.length} total bookings for {session.user.email}</p>
        )}

        {bookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <h2 className="text-xl font-bold mb-1 text-white/60">No active bookings found</h2>
            <Link href="/cars" className="mt-4 px-6 py-3 rounded-xl bg-blue-600 font-bold hover:bg-blue-700 transition-all">
              Browse Cars
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map((booking) => (
              <div key={booking._id} className="rounded-2xl border border-white/10 p-6 bg-card flex flex-col justify-between min-h-[300px] hover:border-white/20 transition-all">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-black truncate max-w-[150px]">{booking.carName}</h3>
                    <span className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider badge-confirmed">
                      {booking.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs bg-white/5 p-4 rounded-xl border border-white/5">
                    <div>
                      <p className="text-white/30 uppercase text-[9px]">Pickup</p>
                      <p className="text-white font-bold">{booking.pickupDate}</p>
                    </div>
                    <div>
                      <p className="text-white/30 uppercase text-[9px]">Return</p>
                      <p className="text-white font-bold">{booking.returnDate}</p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-6 mt-4 border-t border-white/5">
                  <div>
                    <p className="text-white/30 text-[10px] uppercase">Paid Amount</p>
                    <span className="text-2xl font-black text-blue-400">${booking.totalPrice}</span>
                  </div>
                  <button 
                    onClick={() => handleCancel(booking._id)}
                    className="px-4 py-2 text-xs font-bold text-red-500 rounded-lg bg-red-500/10 border border-red-500/20 hover:bg-red-500/20 transition-all"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}