"use client";
import React from "react";
import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative w-full min-h-screen bg-[#05060a] text-white overflow-hidden flex items-center justify-between px-6 md:px-16 lg:px-24 pt-28 md:pt-0">
      
      {/* Background Section */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/bg1.jpg" 
          alt="LuxeDrive Background"
          className="w-full h-full object-cover object-center saturate-[85%] brightness-[0.85]" 
        />
        {/* Soft fading gradient for better readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#05060a] via-[#05060a]/70 to-transparent" />
      </div>

      {/* Hero Content */}
      <main className="relative z-10 w-full max-w-2xl flex flex-col items-start justify-center py-12">

        {/* Impressive & Bold Headline */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none mb-6 [text-shadow:_0_8px_32px_rgba(0,0,0,0.8)]">
          <span className="block text-white uppercase tracking-tight">
            Reserve Your
          </span>
          <span className="block mt-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 drop-shadow-[0_2px_15px_rgba(59,130,246,0.3)] font-extrabold">
            Dream Ride.
          </span>
        </h1>

        {/* Crisp Subtitle */}
        <p className="text-gray-400 text-lg max-w-lg leading-relaxed mb-10 tracking-wide font-light">
          Experience the ultimate blend of power and elegance. Unlock the key to high-end luxury vehicles with one simple tap.
        </p>

        {/* Action Button Container */}
        <div className="w-full max-w-lg flex items-center gap-4">
          <Link 
            href="/cars"
            className="relative overflow-hidden w-full sm:w-auto flex items-center justify-center gap-3 text-white font-black text-sm uppercase tracking-widest rounded-xl"
            style={{
              padding: "14px 32px",
              background: "linear-gradient(135deg, #1e3a8a 0%, #1d4ed8 50%, #3b82f6 100%)",
              boxShadow: "0 0 0 1px rgba(59,130,246,0.3), 0 4px 24px rgba(29,78,216,0.5), inset 0 1px 0 rgba(255,255,255,0.15)",
              transition: "transform 0.15s, box-shadow 0.15s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 0 0 1px rgba(59,130,246,0.5), 0 8px 32px rgba(29,78,216,0.65), inset 0 1px 0 rgba(255,255,255,0.2)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = "translateY(0px)";
              e.currentTarget.style.boxShadow = "0 0 0 1px rgba(59,130,246,0.3), 0 4px 24px rgba(29,78,216,0.5), inset 0 1px 0 rgba(255,255,255,0.15)";
            }}
            onMouseDown={e => e.currentTarget.style.transform = "translateY(1px)"}
            onMouseUp={e => e.currentTarget.style.transform = "translateY(-2px)"}
          >
            {/* Shimmer sweep layer */}
            <span
              className="pointer-events-none absolute top-0 left-0 h-full"
              style={{
                width: "80%",
                background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), transparent)",
                transform: "skewX(-20deg)",
                animation: "shimmer 2.8s ease-in-out infinite",
              }}
            />
            Book Now
            <ArrowRight className="w-4 h-4 relative z-10" />

            {/* Keyframe */}
            <style>{`
              @keyframes shimmer {
                0%, 60% { left: -120%; }
                100% { left: 160%; }
              }
            `}</style>
          </Link>
        </div>
        
      </main>
    </div>
  );
}