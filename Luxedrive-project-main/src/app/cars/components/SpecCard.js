"use client";
import React from 'react';

// Local Icon helper (Works with path 'd' string)
const Icon = ({ d, size = 18, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={2} strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

export default function SpecCard({ icon, label, value, color }) {
  return (
    <div className="group flex items-center gap-4 p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300"
      style={{ background: "rgba(255,255,255,0.02)" }}>
      
      {/* Icon Box */}
      <div className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110 duration-300"
        style={{ background: color || "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}>
        <Icon d={icon} size={20} className="text-white" />
      </div>

      {/* Content */}
      <div className="flex flex-col">
        <p className="text-white/30 text-[10px] font-black uppercase tracking-widest leading-tight">
          {label}
        </p>
        <p className="text-white font-bold text-base mt-0.5">
          {value}
        </p>
      </div>
    </div>
  );
}