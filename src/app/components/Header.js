"use client";
import React, { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LoginModal from "@/app/cars/components/LoginModal"; 
import {
  Car,
  CalendarDays,
  Info,
  Compass,
  Menu,
  X,
  LogIn,
} from "lucide-react";

export default function Header() {
  const { data: session, status } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [modalMode, setModalMode] = useState("login");
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  const handleLoginSuccess = () => {
    setShowLogin(false);
    window.location.reload(); 
  };

  return (
    <header className="fixed top-0 left-0 w-full px-6 md:px-12 py-3 md:py-4 flex items-center justify-between bg-transparent z-50">
      
      {/* LEFT: Logo */}
      <Link href="/" className="flex items-center space-x-3 z-50">
        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/20">
          <Car className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-white tracking-wider">
          LUXEDRIVE
        </span>
      </Link>

      {/* CENTER: Desktop Nav (Hidden on Mobile) */}
      <nav className="hidden lg:flex items-center space-x-3 absolute left-1/2 transform -translate-x-1/2">
        <Link href="/"
          className={`px-4 py-2 rounded-full flex items-center space-x-1.5 text-sm font-medium transition-all ${
            isActive("/") ? "bg-blue-600/20 text-blue-400" : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}>
          <Compass className="w-4 h-4" />
          <span>Home</span>
        </Link>
        <Link href="/cars"
          className={`px-4 py-2 rounded-full flex items-center space-x-1.5 text-sm font-medium transition-all ${
            isActive("/cars") ? "bg-blue-600/20 text-blue-400" : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}>
          <Car className="w-4 h-4" />
          <span>Cars</span>
        </Link>
        <Link href="/Bookings"
          className={`px-4 py-2 rounded-full flex items-center space-x-1.5 text-sm font-medium transition-all ${
            isActive("/bookings") ? "bg-blue-600/20 text-blue-400" : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}>
          <CalendarDays className="w-4 h-4" />
          <span>My Bookings</span>
        </Link>
        <Link href="/about"
          className={`px-4 py-2 rounded-full flex items-center space-x-1.5 text-sm font-medium transition-all ${
            isActive("/about") ? "bg-blue-600/20 text-blue-400" : "text-gray-400 hover:text-white hover:bg-white/5"
          }`}>
          <Info className="w-4 h-4" />
          <span>About</span>
        </Link>
      </nav>

      {/* RIGHT SIDE: Auth + Mobile Burger */}
      <div className="flex items-center space-x-4">
        
        {/* Desktop Auth Logic (Hidden on Mobile < 768px) */}
        <div className="hidden md:flex items-center space-x-3">
          {status === "authenticated" ? (
            <div className="flex items-center space-x-4">
              <div className="flex flex-col items-end">
                <span className="text-white text-xs font-bold uppercase tracking-widest">
                  {session.user.name || session.user.email.split("@")[0]}
                </span>
                {session?.user?.role === "admin" ? (
                  <Link href="/admin" className="group">
                    <span className="text-[10px] text-blue-400 font-black flex items-center gap-1 group-hover:text-blue-300 transition-all cursor-pointer">
                      ADMIN <Compass className="w-2.5 h-2.5 animate-pulse" />
                    </span>
                  </Link>
                ) : (
                  <span className="text-[10px] text-gray-500 font-medium tracking-widest uppercase">
                    Member
                  </span>
                )}
              </div>
              <button 
                onClick={() => signOut()}
                className="px-6 py-2.5 bg-red-500/10 text-red-500 border border-red-500/20 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/5"
              >
                Logout
              </button>
            </div>
          ) : (
            <>
              <button 
                onClick={() => { setModalMode("login"); setShowLogin(true); }}
                className="px-7 py-3 border border-white/30 text-white font-bold text-xs uppercase tracking-widest rounded-2xl bg-transparent hover:bg-white/5 transition-all"
              >
                Log in
              </button>
              <button 
                onClick={() => { setModalMode("register"); setShowLogin(true); }}
                className="px-7 py-3 bg-white text-black font-bold text-xs uppercase tracking-widest rounded-2xl hover:bg-gray-200 transition-all shadow-lg"
              >
                Sign up
              </button>
            </>
          )}
        </div>

        {/* --- FIXED: MOBILE BURGER BUTTON --- */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-all z-50"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* MOBILE MENU OVERLAY */}
      {isOpen && (
        <div className="fixed inset-0 top-0 left-0 w-full h-screen bg-[#090a0f]/98 backdrop-blur-2xl lg:hidden flex flex-col items-start px-8 py-24 space-y-4 shadow-2xl z-40">
          <Link href="/" onClick={() => setIsOpen(false)}
            className={`w-full px-5 py-4 rounded-2xl flex items-center space-x-4 text-lg font-medium transition-all ${
              isActive("/") ? "bg-blue-600/10 text-blue-400" : "text-gray-400"
            }`}>
            <Compass className="w-5 h-5" />
            <span>Home</span>
          </Link>
          <Link href="/cars" onClick={() => setIsOpen(false)}
            className={`w-full px-5 py-4 rounded-2xl flex items-center space-x-4 text-lg font-medium transition-all ${
              isActive("/cars") ? "bg-blue-600/10 text-blue-400" : "text-gray-400"
            }`}>
            <Car className="w-5 h-5" />
            <span>Cars</span>
          </Link>
          <Link href="/bookings" onClick={() => setIsOpen(false)}
            className={`w-full px-5 py-4 rounded-2xl flex items-center space-x-4 text-lg font-medium transition-all ${
              isActive("/bookings") ? "bg-blue-600/10 text-blue-400" : "text-gray-400"
            }`}>
            <CalendarDays className="w-5 h-5" />
            <span>My Bookings</span>
          </Link>
          <Link href="/about" onClick={() => setIsOpen(false)}
            className={`w-full px-5 py-4 rounded-2xl flex items-center space-x-4 text-lg font-medium transition-all ${
              isActive("/about") ? "bg-blue-600/10 text-blue-400" : "text-gray-400"
            }`}>
            <Info className="w-5 h-5" />
            <span>About</span>
          </Link>

          <div className="w-full pt-6 border-t border-white/5 mt-4">
            {status === "authenticated" ? (
               <div className="space-y-4">
                  <div className="px-5">
                    <p className="text-gray-500 text-xs uppercase tracking-widest mb-1">Signed in as</p>
                    <p className="text-white font-bold">{session.user.name || session.user.email}</p>
                  </div>
                  <button
                    onClick={() => { setIsOpen(false); signOut(); }}
                    className="w-full py-4 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl font-bold flex items-center justify-center space-x-2"
                  >
                    <LogIn className="w-5 h-5 rotate-180" />
                    <span>Logout</span>
                  </button>
               </div>
            ) : (
              <div className="flex flex-col space-y-3">
                <button
                  onClick={() => { setIsOpen(false); setModalMode("login"); setShowLogin(true); }}
                  className="w-full py-4 border border-white/20 rounded-2xl text-white font-bold flex items-center justify-center space-x-2"
                >
                  <LogIn className="w-5 h-5" />
                  <span>Log in</span>
                </button>
                <button
                  onClick={() => { setIsOpen(false); setModalMode("register"); setShowLogin(true); }}
                  className="w-full py-4 bg-white text-black rounded-2xl font-bold"
                >
                  Sign up
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLogin && (
        <LoginModal 
          onClose={() => setShowLogin(false)} 
          onSuccess={handleLoginSuccess}
          initialMode={modalMode} 
        />
      )}
    </header>
  );
}