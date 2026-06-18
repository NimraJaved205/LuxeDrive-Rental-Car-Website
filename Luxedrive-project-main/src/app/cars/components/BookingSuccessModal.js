"use client";
import React from 'react';
import Link from 'next/link';

// Local Icon helper
const Icon = ({ d, size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

export default function BookingSuccessModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl">
      <div className="w-full max-w-md rounded-2xl border border-white/10 overflow-hidden relative"
        style={{ background: "linear-gradient(145deg,#0d0d1a,#111128)", boxShadow: "0 25px 80px rgba(16,185,129,0.2)" }}>
        
        {/* Top Green Bar */}
        <div className="h-1 w-full" style={{ background: "linear-gradient(90deg,#10b981,#3b82f6)" }} />
        
        <div className="p-8 text-center">
          {/* Success Animated Ring */}
          <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 relative">
            <div className="absolute inset-0 rounded-full bg-green-500/20 animate-ping" />
            <div className="w-16 h-16 rounded-full flex items-center justify-center relative z-10"
              style={{ background: "linear-gradient(135deg,#10b981,#059669)" }}>
              <Icon d="M20 6L9 17l-5-5" size={28} className="text-white" />
            </div>
          </div>

          <h2 className="text-2xl font-black text-white mb-2">Booking Confirmed!</h2>
          <p className="text-white/40 text-sm mb-8 px-4">Your premium ride has been reserved and is ready for your arrival.</p>
          
          {/* Booking Summary Table */}
          <div className="bg-white/5 rounded-2xl p-5 border border-white/5 text-left space-y-4 mb-8">
            {[
              ["Pickup Date", booking.pickup],
              ["Return Date", booking.returnDate],
              ["Insurance Plan", booking.insurance ? "Premium Protection" : "Standard"],
              ["Service Type", booking.chauffeur ? "Chauffeur Driven" : "Self Drive"],
              ["Payment Status", "Paid via " + (booking.paymentMethod || "Card")],
              ["Total Paid", `$${booking.total}`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0 last:pb-0">
                <span className="text-white/30 text-[11px] font-bold uppercase tracking-wider">{k}</span>
                <span className="text-white font-medium text-sm">{v}</span>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <Link href="/bookings" 
              className="block w-full py-4 rounded-xl font-black text-white text-xs uppercase tracking-widest transition-all hover:opacity-90 active:scale-95 shadow-lg shadow-blue-500/20"
              style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
              View My Bookings
            </Link>
            <button onClick={onClose} className="text-white/30 text-xs font-bold uppercase tracking-widest hover:text-white transition-colors">
              Close Window
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}