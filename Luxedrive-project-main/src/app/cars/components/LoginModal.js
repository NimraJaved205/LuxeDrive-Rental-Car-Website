"use client";
import React, { useState } from 'react';
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation"; // Agar redirect karna ho

// ─── ICON COMPONENT (Exact same as your Header) ───
const Icon = ({ d, size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={1.8} strokeLinecap="round"
    strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

const Icons = {
  car: "M5 17H3a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v5m-9 9a2 2 0 104 0 2 2 0 00-4 0m-7 0a2 2 0 104 0 2 2 0 00-4 0",
  close: "M18 6L6 18 M6 6l12 12",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6",
  lock: "M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2z M7 11V7a5 5 0 0110 0v4",
  eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 9a3 3 0 100 6 3 3 0 000-6z",
  eyeOff: "M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24 M1 1l22 22",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 7a4 4 0 110-8 4 4 0 010 8z",
};

// ─── LOGIN MODAL (Exact Copy from Header) ───
export default function LoginModal({ onClose, onSuccess, initialMode = "login" }) {
  const [mode, setMode] = useState(initialMode);
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

const submit = async (e) => {
  e.preventDefault();
  setError("");
  
  if (!form.email || !form.password) { setError("All fields are required."); return; }
  if (mode === "register" && !form.name) { setError("Name is required."); return; }
  
  setLoading(true);

  try {
    if (mode === "register") {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Registration ke baad direct login
        const loginRes = await signIn("credentials", {
          email: form.email,
          password: form.password,
          redirect: false,
        });

        if (loginRes?.error) {
          // Agar login fail ho jaye registration ke baad
          setMode("login"); // User ko login mode par le jayein
          setError("Account created! Please login manually.");
        } else {
          onSuccess(); 
          window.location.reload(); // Session update karne ke liye refresh lazmi hai
        }
      } else {
        setError(data.message || "Registration failed");
      }
    } else {
      // LOGIN LOGIC
      const res = await signIn("credentials", {
        email: form.email,
        password: form.password,
        redirect: false,
      });

      if (res?.error) {
        setError("Invalid email or password");
      } else {
        onSuccess();
        window.location.reload(); // Navbar mein "Admin/Member" dikhane ke liye
      }
    }
  } catch (err) {
    console.error("Login Error:", err);
    setError("Connection error. Please check your internet.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(12px)" }}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      
      <div className="w-full max-w-md rounded-2xl border border-white/10 overflow-hidden relative"
        style={{ background: "linear-gradient(145deg,#0d0d1a,#111128)", boxShadow: "0 25px 80px rgba(59,130,246,0.2)" }}>
        
        <div className="h-1 w-full" style={{ background: "linear-gradient(90deg,#3b82f6,#6366f1,#8b5cf6)" }} />
        
        <div className="p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
                  <Icon d={Icons.car} size={14} className="text-white" />
                </div>
                <span className="text-white font-black text-sm">
                  <span style={{ color: "#3b82f6" }}>LUXE</span>DRIVE
                </span>
              </div>
              <h2 className="text-2xl font-black text-white">
                {mode === "login" ? "Welcome back" : "Create account"}
              </h2>
              <p className="text-white/40 text-sm mt-0.5">
                {mode === "login" ? "Sign in to continue your booking" : "Join to unlock exclusive rentals"}
              </p>
            </div>
            <button onClick={onClose}
              className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/5 hover:bg-white/10 text-white/40 hover:text-white transition-all">
              <Icon d={Icons.close} size={16} />
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-2 block">Full Name</label>
                <div className="relative">
                  <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
                    <Icon d={Icons.user} size={16} />
                  </div>
                  <input name="name" value={form.name} onChange={handle} placeholder="John Doe"
                    className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-blue-500/60 transition-all" />
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-2 block">Email Address</label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
                  <Icon d={Icons.mail} size={16} />
                </div>
                <input name="email" type="email" value={form.email} onChange={handle} placeholder="you@email.com"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-blue-500/60 transition-all" />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-2 block">Password</label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/30">
                  <Icon d={Icons.lock} size={16} />
                </div>
                <input name="password" type={showPw ? "text" : "password"} value={form.password} onChange={handle} placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-blue-500/60 transition-all" />
                <button type="button" onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors">
                  <Icon d={showPw ? Icons.eyeOff : Icons.eye} size={16} />
                </button>
              </div>
            </div>

            {error && (
              <div className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3 py-2">{error}</div>
            )}

            <button type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-bold text-white text-sm relative overflow-hidden transition-all hover:opacity-90 active:scale-98 disabled:opacity-60"
              style={{ background: "linear-gradient(135deg,#3b82f6,#6366f1)" }}>
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {mode === "login" ? "Signing in..." : "Creating account..."}
                </span>
              ) : mode === "login" ? "Sign In & Continue" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-white/40 mt-6">
            {mode === "login" ? "Don't have an account? " : "Already have an account? "}
            <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setError(""); }}
              className="font-semibold hover:opacity-80 transition-opacity" style={{ color: "#3b82f6" }}>
              {mode === "login" ? "Sign Up" : "Sign In"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}