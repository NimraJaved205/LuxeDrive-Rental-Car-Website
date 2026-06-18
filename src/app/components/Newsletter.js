"use client";
import React, { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [message, setMessage] = useState(""); // Dynamic feedback message
  const [focused, setFocused] = useState(false);

  const isValidEmail = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!isValidEmail(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        setEmail(""); // Clear input on success
      } else {
        setStatus("error");
        // Agar email pehle se exist karta hai to wahi error dikhayega
        setMessage(data.error || "Something went wrong.");
      }
    } catch (error) {
      setStatus("error");
      setMessage("Failed to connect to server.");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&display=swap');
        .nl-font { font-family: 'Outfit', sans-serif; }
        .nl-shimmer::after {
          content: '';
          position: absolute;
          top: 0; left: -100%;
          width: 60%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transform: skewX(-20deg);
          animation: nl-shim 2.5s ease-in-out infinite;
        }
        @keyframes nl-shim { 0%,60%{ left:-100% } 100%{ left:160% } }
        .nl-dots span {
          display: inline-block;
          width: 4px; height: 4px;
          border-radius: 50%;
          background: #ffffff;
          margin: 0 2px;
          animation: nl-bounce 1.2s ease-in-out infinite;
        }
        .nl-dots span:nth-child(2) { animation-delay: 0.2s; }
        .nl-dots span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes nl-bounce { 0%,80%,100%{ transform:translateY(0) } 40%{ transform:translateY(-4px) } }
      `}</style>

      <section className="nl-font w-full bg-[#0b0f19] px-6 py-10 md:px-16 lg:px-24">
        <div className="relative overflow-hidden rounded-3xl bg-[#131b2e] border border-[rgba(255,255,255,0.05)] shadow-[0_32px_80px_rgba(0,0,15,0.6),inset_0_1px_0_rgba(255,255,255,0.03)] px-10 py-12 md:px-14 md:py-14">
          
          <div className="pointer-events-none absolute -top-20 -left-20 w-72 h-72 rounded-full bg-blue-500 opacity-[0.05] blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-16 -right-16 w-60 h-60 rounded-full bg-blue-600 opacity-[0.03] blur-[70px]" />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-10 md:gap-0">
            
            <div className="flex-1 md:pr-16">
              <h2 className="text-[28px] md:text-[34px] font-semibold text-white leading-[1.15] tracking-[-0.01em] m-0 mb-4">
                Subscribe our<br />newsletter
              </h2>
              <p className="text-[13.5px] font-light text-[rgba(180,200,240,0.55)] leading-[1.75] tracking-[0.01em] m-0 max-w-[380px]">
                Subscribe to our newsletter and be the first to receive exclusive car rental deals, 
                new arrivals in Faisalabad, and expert driving tips.
              </p>
            </div>

            <div className="hidden md:block w-px self-stretch bg-gradient-to-b from-transparent via-white/[0.07] to-transparent mx-2 flex-shrink-0" />

            <div className="flex-1 md:pl-14">
              <p className="text-[12px] font-medium text-[rgba(140,165,255,0.7)] tracking-[0.1em] uppercase m-0 mb-4">
                Stay up to date
              </p>

              {status === "success" ? (
                <div className="flex items-center gap-3 px-5 py-4 rounded-xl bg-[rgba(45,106,79,0.15)] border border-[rgba(116,198,157,0.2)] text-[#74c69d] text-[13px] tracking-[0.03em] animate-in fade-in zoom-in duration-300">
                  <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  You&apos;re subscribed! Check your inbox soon.
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className={`
                    flex items-center gap-2 p-1.5 rounded-full
                    bg-[#1a233b] border transition-all duration-300
                    ${focused
                      ? "border-blue-500/50 shadow-[0_0_0_3px_rgba(59,130,246,0.1)]"
                      : status === "error"
                        ? "border-[rgba(255,107,107,0.4)] shadow-[0_0_0_3px_rgba(255,107,107,0.06)]"
                        : "border-[rgba(255,255,255,0.05)]"
                    }
                  `}>
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={e => { setEmail(e.target.value); if (status === "error") setStatus("idle"); }}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      className="flex-1 bg-transparent border-none outline-none text-white text-[13.5px] font-light tracking-[0.02em] placeholder-gray-500 px-4 py-1.5 min-w-0"
                    />
                    <button
                      type="submit"
                      disabled={status === "loading"}
                      className="nl-shimmer relative overflow-hidden flex-shrink-0 px-6 py-3 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 text-white text-[13px] font-semibold tracking-[0.04em] border-none cursor-pointer transition-all duration-200 hover:opacity-90 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_2px_15px_rgba(37,99,235,0.2)]"
                    >
                      {status === "loading" ? (
                        <span className="nl-dots inline-flex items-center">
                          <span/><span/><span/>
                        </span>
                      ) : "Subscribe"}
                    </button>
                  </div>

                  {status === "error" && (
                    <p className="text-[rgba(255,107,107,0.65)] text-[11px] tracking-[0.05em] mt-2 m-0 pl-4">
                      {message}
                    </p>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}