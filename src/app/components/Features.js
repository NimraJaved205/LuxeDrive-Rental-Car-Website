"use client";
import React from "react";

export default function FeaturesSection() {
  const features = [
    {
      title: "Fully Insured",
      description: "All vehicles come with comprehensive insurance coverage for your peace of mind.",
      icon: (
        <svg className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      delay: "delay-[0ms]"
    },
    {
      title: "24/7 Support",
      description: "Our dedicated team is available around the clock to assist you.",
      icon: (
        <svg className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      delay: "delay-[150ms]"
    },
    {
      title: "Premium Selection",
      description: "Choose from our curated collection of luxury and exotic vehicles.",
      icon: (
        <svg className="w-6 h-6 text-blue-400 group-hover:text-white transition-colors duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.364 1.118l1.518 4.674c.3.921-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.364-1.118L2.98 10.101c-.783-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.52-4.674z" />
        </svg>
      ),
      delay: "delay-[300ms]"
    }
  ];

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
      `}</style>

      <section className="w-full bg-[#0b0f19] px-6 md:px-24 pb-20 font-[Outfit]">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {features.map((item, index) => (
            <div 
              key={index} 
              className={`
                animate-fade-in-up ${item.delay}
                relative flex flex-col items-center text-center p-8 rounded-3xl 
                bg-[#131b2e] border border-[rgba(255,255,255,0.03)] 
                transition-all duration-500 group 
                shadow-[0_16px_40px_rgba(0,0,10,0.4)]
                overflow-hidden
                hover:border-blue-500/30 hover:shadow-[0_20px_50px_rgba(37,99,235,0.1)]
                hover:-translate-y-2
              `}
            >
              {/* Background Glow Effect on Hover */}
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              {/* Icon Wrapper with Pulse/Glow effect */}
              <div className="relative w-16 h-16 mb-6 rounded-2xl flex items-center justify-center bg-[rgba(59,130,246,0.06)] border border-blue-500/10 group-hover:bg-blue-600 group-hover:border-blue-400/30 transition-all duration-500">
                {/* Glow behind icon */}
                <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-20 blur-xl rounded-2xl transition-all duration-500" />
                {item.icon}
              </div>
              
              {/* Title */}
              <h3 className="text-white text-lg font-semibold tracking-wide mb-3 group-hover:text-blue-400 transition-colors duration-500">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-[13px] text-[rgba(180,200,240,0.45)] max-w-[300px] leading-relaxed group-hover:text-[rgba(255,255,255,0.65)] transition-colors duration-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}