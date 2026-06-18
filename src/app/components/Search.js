"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CarSearchSection() {
  const router = useRouter();

  // 1. Aaj ki local date nikalne ka sahi tareeka
  const today = new Date().toLocaleDateString('en-CA'); 

  const [pickupDate, setPickupDate] = useState(today);
  const [dropDate, setDropDate] = useState(today);
  const [pickupTime, setPickupTime] = useState("09:00");
  const [dropTime, setDropTime] = useState("18:00");

  // 2. Logic: Agar pickup date change ho aur drop date us se pehle ho jaye, toh drop date ko auto-update karein
  useEffect(() => {
    if (new Date(dropDate) < new Date(pickupDate)) {
      setDropDate(pickupDate);
    }
  }, [pickupDate]);

  const handleSearch = () => {
    const query = `pickup=${pickupDate}&drop=${dropDate}&pTime=${pickupTime}&dTime=${dropTime}`;
    router.push(`/cars?${query}`);
  };

  const formatDate = (val) => {
    if (!val) return "";
    const d = new Date(val);
    return d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="w-full bg-[#0b0f19] px-6 md:px-24 pt-10 md:pt-16 pb-12 font-[Outfit]">
      <div className="max-w-[1200px] mx-auto bg-[#131b2e] border border-[rgba(255,255,255,0.06)] rounded-3xl p-6 md:p-8 backdrop-blur-[20px] shadow-[0_10px_60px_rgba(0,0,0,0.7)] relative">
        
        {/* Heading Section */}
        <div className="mb-6 text-center md:text-left">
          <h2 className="font-['Bebas_Neue'] text-[32px] md:text-[36px] text-white tracking-[0.05em] mb-2">
            Rent Your <span className="text-blue-500">Dream Car</span>
          </h2>
          <p className="text-[13px] text-[rgba(180,200,240,0.5)]">
           Convenient pick-up and return at our Faisalabad Central Hub. Enjoy the freedom to drive anywhere across Pakistan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          {/* Location Display */}
          <div className="flex items-center gap-3 bg-[#1a233b]/50 border border-blue-500/20 rounded-xl px-4 h-[56px] md:col-span-4 col-span-12 cursor-default">
            <svg className="text-blue-500" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
            <div className="flex flex-col">
              <span className="text-[10px] text-blue-400/60 uppercase font-bold tracking-tighter">Pickup & Drop Location</span>
              <span className="text-white text-sm font-medium">Faisalabad (Main Branch)</span>
            </div>
          </div>

          {/* Pickup Schedule */}
          <div className="bg-[#1a233b] border border-[rgba(255,255,255,0.05)] rounded-xl px-3 h-[56px] flex items-center md:col-span-3 col-span-12">
            <div className="flex flex-col w-full">
              <span className="text-[9px] text-[rgba(140,165,255,0.45)] uppercase font-bold">Pickup Schedule</span>
              <div className="flex items-center justify-between">
                <input 
                  type="date" 
                  min={today} // Aaj se purani date lock
                  value={pickupDate} 
                  onChange={(e) => setPickupDate(e.target.value)} 
                  className="bg-transparent text-white text-xs outline-none [color-scheme:dark]" 
                />
                <div className="w-[1px] h-4 bg-white/10" />
                <input type="time" value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="bg-transparent text-white text-xs outline-none [color-scheme:dark]" />
              </div>
            </div>
          </div>

          {/* Return Schedule */}
          <div className="bg-[#1a233b] border border-[rgba(255,255,255,0.05)] rounded-xl px-3 h-[56px] flex items-center md:col-span-3 col-span-12">
            <div className="flex flex-col w-full">
              <span className="text-[9px] text-[rgba(140,165,255,0.45)] uppercase font-bold">Return Schedule</span>
              <div className="flex items-center justify-between">
                <input 
                  type="date" 
                  min={pickupDate} // Pickup se purani date lock
                  value={dropDate} 
                  onChange={(e) => setDropDate(e.target.value)} 
                  className="bg-transparent text-white text-xs outline-none [color-scheme:dark]" 
                />
                <div className="w-[1px] h-4 bg-white/10" />
                <input type="time" value={dropTime} onChange={(e) => setDropTime(e.target.value)} className="bg-transparent text-white text-xs outline-none [color-scheme:dark]" />
              </div>
            </div>
          </div>

          {/* Search Button */}
          <div className="h-[56px] md:col-span-2 col-span-12">
            <button
              onClick={handleSearch}
              className="w-full h-full rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold uppercase text-xs tracking-widest transition-all shadow-lg shadow-blue-600/20"
            >
              Search
            </button>
          </div>
        </div>

        {/* Status Line */}
        <p className="text-[10px] text-white/30 mt-4 italic">
          * Selected duration: {formatDate(pickupDate)} to {formatDate(dropDate)}
        </p>
      </div>
    </section>
  );
}