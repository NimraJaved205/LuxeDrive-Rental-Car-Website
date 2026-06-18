"use client";
import React, { useState } from 'react'; // useState add karein
import ContactModal from '../components/ContactModal';
import Link from 'next/link';
import { Car, Shield, Clock, Award, Users, MapPin } from 'lucide-react';

const StatCard = ({ label, value }) => (
  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-500/50 transition-all group">
    <p className="text-3xl font-black text-white group-hover:text-blue-400 transition-colors">{value}</p>
    <p className="text-white/40 text-xs uppercase tracking-widest mt-1">{label}</p>
  </div>
);

const Feature = ({ icon: Icon, title, desc }) => (
  <div className="flex gap-4 p-6 rounded-3xl bg-gradient-to-br from-white/5 to-transparent border border-white/5">
    <div className="w-12 h-12 rounded-2xl bg-blue-600/20 flex items-center justify-center shrink-0">
      <Icon className="w-6 h-6 text-blue-400" />
    </div>
    <div>
      <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
      <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

export default function AboutPage() {
const [isContactOpen, setIsContactOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#060913] text-white pt-32 pb-20 px-6 md:px-12">
        <ContactModal 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
      />
      <div className="max-w-7xl mx-auto">
        
        {/* --- HERO SECTION --- */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-32">
          <div>
            <span className="text-blue-500 font-bold tracking-[0.2em] uppercase text-xs mb-4 block">
              Premium Experience
            </span>
            <h1 className="text-5xl md:text-7xl font-black mb-8 leading-[1.1] tracking-tighter">
              DRIVE THE <span className="text-blue-500">FUTURE</span> OF LUXURY.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed mb-8 max-w-xl">
              At LuxeDrive, we don't just rent cars. We provide the key to a lifestyle. 
              From the roar of a V8 engine to the silent elegance of an electric cruiser, 
              our fleet is curated for those who demand excellence.
            </p>
            <div className="grid grid-cols-3 gap-4">
              <StatCard label="Premium Cars" value="50+" />
              <StatCard label="Happy Clients" value="1.2k" />
              <StatCard label="Cities" value="12" />
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-blue-500/20 blur-3xl rounded-full"></div>
            <img 
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800" 
              alt="Luxury Car" 
              className="relative rounded-3xl border border-white/10 shadow-2xl object-cover w-full h-[500px]"
            />
          </div>
        </div>

        {/* --- WHY CHOOSE US --- */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black mb-4 uppercase italic tracking-tighter">Why LuxeDrive?</h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Feature 
              icon={Shield} 
              title="Full Insurance" 
              desc="Every ride is covered. Drive with peace of mind knowing you're fully protected by premium insurance."
            />
            <Feature 
              icon={Clock} 
              title="24/7 Delivery" 
              desc="Wherever you are, we'll bring the car to you. Midnight or midday, we are always ready."
            />
            <Feature 
              icon={Award} 
              title="Elite Fleet" 
              desc="We only stock the latest models. No car in our fleet is older than 2 years."
            />
            <Feature 
              icon={Users} 
              title="Personal Chauffeur" 
              desc="Prefer to be driven? Our professional drivers provide a five-star experience."
            />
            <Feature 
              icon={MapPin} 
              title="Unlimited Miles" 
              desc="The road is yours. Explore without boundaries with our zero-limit mileage policy."
            />
            <Feature 
              icon={Car} 
              title="Technical Support" 
              desc="Roadside assistance and real-time support for any query during your rental period."
            />
          </div>
        </div>

        {/* --- CTA SECTION --- */}
        <div className="rounded-[3rem] bg-gradient-to-r from-blue-600 to-indigo-700 p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
            <Car size={300} />
          </div>
          <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10 tracking-tighter">
            READY TO START <br/> YOUR JOURNEY?
          </h2>
          <div className="flex flex-col md:flex-row gap-4 justify-center relative z-10">
            <Link href="/cars">
  <button className="px-10 py-4 bg-white text-black font-bold rounded-2xl hover:scale-105 transition-transform">
    Browse Our Fleet
  </button>
</Link>
          <button 
          onClick={() => setIsContactOpen(true)} // Modal kholne ke liye
          className="px-10 py-4 bg-black/20 border border-white/20 backdrop-blur-md text-white font-bold rounded-2xl">
          Contact Us
        </button>
          </div>
        </div>

      </div>
    </div>
  );
}