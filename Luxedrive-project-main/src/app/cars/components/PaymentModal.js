"use client";
import React, { useState } from "react";

// ─── PAYMENT MODAL (Header-Style UI) ───
export default function PaymentModal({ total, onPay, onCancel }) {
  const [loading, setLoading] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState("card");

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      // Success response for the booking system
      onPay({
        method: selectedMethod,
        status: "success",
      });
    }, 2000);
  };

  const methods = [
    { id: "card", name: "Credit / Debit Card", icon: "💳" },
    { id: "jazzcash", name: "JazzCash / EasyPaisa", icon: "📱" },
    { id: "bank", name: "Direct Bank Transfer", icon: "🏦" }
  ];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(12px)" }}
      onClick={(e) => e.target === e.currentTarget && onCancel()}>
      
      <div className="w-full max-w-md rounded-2xl border border-white/10 overflow-hidden relative"
        style={{ 
          background: "linear-gradient(145deg,#0d0d1a,#111128)", 
          boxShadow: "0 25px 80px rgba(59,130,246,0.2)" 
        }}>
        
        {/* Top Gradient Bar (Blue to Green for Payment) */}
        <div className="h-1 w-full" style={{ background: "linear-gradient(90deg,#3b82f6,#10b981)" }} />
        
        <div className="p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-black text-white">Confirm Payment</h2>
            <p className="text-white/40 text-sm mt-1">Select a payment method and reserve the vehicle.</p>
          </div>
          
          {/* Method Selection */}
          <div className="space-y-3 mb-8">
            {methods.map((method) => (
              <div
                key={method.id}
                onClick={() => setSelectedMethod(method.id)}
                className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                  selectedMethod === method.id
                  ? "border-blue-500 bg-blue-500/10 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                  : "border-white/5 bg-white/5 hover:bg-white/10"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span className="text-xl">{method.icon}</span>
                  <span className={`text-sm font-bold transition-colors ${selectedMethod === method.id ? "text-white" : "text-white/60"}`}>
                    {method.name}
                  </span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                  selectedMethod === method.id 
                  ? "border-blue-400 bg-blue-400" 
                  : "border-white/20"
                }`}>
                  {selectedMethod === method.id && (
                    <div className="w-2 h-2 bg-gray-900 rounded-full" />
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Amount Display */}
          <div className="bg-white/5 rounded-2xl p-5 border border-white/10 mb-8 flex justify-between items-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-blue-500" />
            <span className="text-white/40 text-xs font-bold uppercase tracking-widest">Amount to pay:</span>
            <span className="text-3xl font-black text-blue-400">${total}</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button onClick={onCancel}
              className="w-1/3 py-4 rounded-xl font-bold text-white/40 text-xs uppercase tracking-widest border border-white/10 hover:bg-white/5 hover:text-white transition-all">
              Cancel
            </button>
            <button onClick={handlePayment} disabled={loading}
              className="w-2/3 py-4 rounded-xl font-black text-white text-xs uppercase tracking-widest relative overflow-hidden transition-all hover:opacity-90 active:scale-95 disabled:opacity-60 shadow-lg shadow-blue-500/20"
              style={{ background: "linear-gradient(135deg,#3b82f6,#10b981)" }}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Processing...
                </span>
              ) : "Pay & Confirm"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}