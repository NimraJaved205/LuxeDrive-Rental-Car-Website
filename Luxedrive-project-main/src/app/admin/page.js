"use client";
import React, { useEffect, useState } from 'react';
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from 'next/link';

const Icons = {
  car: "M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1M21 16V11a5 5 0 00-5-5h-3v11",
  booking: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  pending: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
  completed: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
};

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const [bookings, setBookings] = useState([]);
  const [carsCount, setCarsCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const adminEmail = "rameenfa67@gmail.com";

  useEffect(() => {
    if (status === "unauthenticated" || (status === "authenticated" && session?.user?.email !== adminEmail)) {
      router.push("/");
    } else if (status === "authenticated") {
      fetchInitialData();
    }
  }, [status, session]);

  const fetchInitialData = async () => {
    try {
      const [bookingsRes, carsRes] = await Promise.all([
        fetch('/api/admin/bookings'),
        fetch('/api/cars')
      ]);
      const bookingsData = await bookingsRes.json();
      const carsData = await carsRes.json();
      if (Array.isArray(bookingsData)) setBookings(bookingsData);
      if (Array.isArray(carsData)) setCarsCount(carsData.length);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalRevenue = bookings
    .filter(b => b.status === "Paid" || b.status === "Completed")
    .reduce((sum, b) => sum + Number(b.totalPrice || b.amount || 0), 0);

  if (loading) return <div className="min-h-screen bg-[#070714] flex items-center justify-center text-blue-500 font-bold tracking-widest uppercase">Initializing Dashboard...</div>;

  return (
    <div className="min-h-screen bg-[#070714] text-white p-6 lg:p-10" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-black italic uppercase tracking-tighter">Admin <span className="text-blue-500">Dashboard</span></h1>
          <p className="text-white/40 text-sm mt-1">Platform performance overview and analytics.</p>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatCard label="Total Cars" value={carsCount} icon={Icons.car} color="blue" />
          <StatCard label="Total Bookings" value={bookings.length} icon={Icons.booking} color="indigo" />
          <StatCard label="Pending" value={bookings.filter(b => b.status === "Pending").length} icon={Icons.pending} color="orange" />
          <StatCard label="Completed" value={bookings.filter(b => b.status === "Completed").length} icon={Icons.completed} color="emerald" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Recent Activity List */}
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm shadow-xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-bold text-xl uppercase tracking-tight">Recent Bookings</h3>
              <Link href="/admin/manage-bookings" className="text-[10px] bg-blue-500/10 text-blue-400 px-3 py-1 rounded-full font-black uppercase hover:bg-blue-500/20 transition-all">View All</Link>
            </div>
            
            <div className="space-y-6">
              {bookings.slice(0, 5).map((b) => (
                <div key={b._id} className="flex items-center justify-between border-b border-white/5 pb-4 group">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-blue-500 group-hover:bg-blue-500/10 transition-all">
                      🚗
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-white/90">{b.carName}</h4>
                      <p className="text-[10px] text-white/30 uppercase tracking-widest">{b.userEmail.split('@')[0]}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-sm text-emerald-400">${b.totalPrice || b.amount}</p>
                    <p className={`text-[9px] font-bold uppercase ${getStatusColor(b.status)}`}>{b.status || 'Pending'}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Card */}
         <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-10 flex flex-col justify-center shadow-2xl shadow-blue-900/20 overflow-hidden min-w-0">
  <p className="text-blue-100/60 text-xs font-bold uppercase tracking-widest mb-2">Total Revenue</p>
  <h2 className="text-4xl font-black italic tracking-tighter truncate">
    ${totalRevenue.toLocaleString()}
  </h2>
  <div className="mt-6 pt-6 border-t border-white/10">
    <p className="text-[10px] text-blue-100/40 uppercase font-bold tracking-widest">Calculated from paid bookings</p>
  </div>
</div>

        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }) {
  const colors = {
    blue: "text-blue-500 bg-blue-500/10",
    indigo: "text-indigo-500 bg-indigo-500/10",
    orange: "text-orange-500 bg-orange-500/10",
    emerald: "text-emerald-500 bg-emerald-500/10"
  };

  return (
    <div className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:border-white/20 transition-all relative overflow-hidden group">
      <div className={`absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-5 blur-2xl ${colors[color].split(' ')[1]}`}></div>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">{label}</p>
          <h3 className="text-3xl font-black">{value}</h3>
        </div>
        <div className={`w-12 h-12 rounded-2xl ${colors[color]} flex items-center justify-center transition-transform group-hover:scale-110`}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={icon} />
          </svg>
        </div>
      </div>
    </div>
  );
}

function getStatusColor(status) {
  if (status === 'Paid' || status === 'Completed') return 'text-emerald-400';
  if (status === 'Pending') return 'text-orange-400';
  return 'text-blue-400';
}