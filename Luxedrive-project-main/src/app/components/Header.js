"use client";
import React, { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LoginModal from "@/app/cars/components/LoginModal";
import { Car, CalendarDays, Info, Compass, Menu, X, LogIn } from "lucide-react";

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
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent px-4 sm:px-6 md:px-12 py-3 md:py-4">
      
      <div className="flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="flex items-center space-x-2 sm:space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl">
            <Car className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg sm:text-xl font-bold text-white tracking-wider">
            LUXEDRIVE
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden lg:flex items-center space-x-2 absolute left-1/2 -translate-x-1/2">
          {[
            { name: "Home", path: "/", icon: Compass },
            { name: "Cars", path: "/cars", icon: Car },
            { name: "Bookings", path: "/Bookings", icon: CalendarDays },
            { name: "About", path: "/about", icon: Info },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.path}
              className={`px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-all ${
                isActive(item.path)
                  ? "bg-blue-600/20 text-blue-400"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="flex items-center space-x-3">

          {/* AUTH (DESKTOP) */}
<div className="hidden md:flex items-center space-x-3">
  {status === "authenticated" ? (
    <>
      <span className="text-white text-xs font-bold">
        {session.user.name || session.user.email.split("@")[0]}
      </span>

      <button
        onClick={() => signOut()}
        className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/20 text-xs rounded-xl transition-all duration-300 hover:bg-red-500 hover:text-white hover:shadow-[0_0_15px_rgba(239,68,68,0.4)]"
      >
        Logout
      </button>
    </>
  ) : (
    <>
      <button
        onClick={() => { setModalMode("login"); setShowLogin(true); }}
        className="px-4 py-2 text-white border border-white/20 rounded-xl text-xs transition-all duration-300 hover:bg-white/10 hover:border-white/40 hover:scale-105 active:scale-95"
      >
        Login
      </button>

      <button
        onClick={() => { setModalMode("register"); setShowLogin(true); }}
        className="px-4 py-2 bg-white text-black rounded-xl text-xs font-bold transition-all duration-300 hover:bg-blue-500 hover:text-white hover:scale-105 hover:shadow-[0_0_20px_rgba(59,130,246,0.5)] active:scale-95"
      >
        Sign up
      </button>
    </>
  )}
</div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            {isOpen ? <X /> : <Menu />}
          </button>

        </div>
      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-[#090a0f]/95 backdrop-blur-xl flex flex-col px-6 py-6 space-y-4">

          {[
            { name: "Home", path: "/" },
            { name: "Cars", path: "/cars" },
            { name: "Bookings", path: "/Bookings" },
            { name: "About", path: "/about" },
          ].map((item, i) => (
            <Link
              key={i}
              href={item.path}
              onClick={() => setIsOpen(false)}
              className="text-gray-300 py-2"
            >
              {item.name}
            </Link>
          ))}

          {/* MOBILE AUTH */}
          {status === "authenticated" ? (
            <button
              onClick={() => { setIsOpen(false); signOut(); }}
              className="w-full py-3 bg-red-500/10 text-red-400 rounded-xl"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => { setIsOpen(false); setShowLogin(true); }}
              className="w-full py-3 bg-blue-600 text-white rounded-xl"
            >
              Login
            </button>
          )}

        </div>
      )}

      {/* LOGIN MODAL */}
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