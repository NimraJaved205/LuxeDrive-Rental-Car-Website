"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [status, setStatus] = useState("loading"); // loading, success, error

  useEffect(() => {
    if (sessionId) {
      // Backend ko batana ke payment confirm kare aur DB mein save kare
      confirmPayment();
    }
  }, [sessionId]);

  const confirmPayment = async () => {
    try {
      const res = await fetch("/api/confirm", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (err) {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen bg-[#070714] flex flex-col items-center justify-center text-white p-4">
      {status === "loading" && (
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <h1 className="text-2xl font-bold">Verifying Payment...</h1>
        </div>
      )}

      {status === "success" && (
        <div className="text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-4xl font-black mb-2">PAYMENT SUCCESSFUL!</h1>
          <p className="text-white/60 mb-8">Your luxury ride is booked. Check your email for details.</p>
          <Link href="/" className="bg-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all">
            Back to Home
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <h1 className="text-4xl font-black mb-2">SOMETHING WENT WRONG</h1>
          <p className="text-white/60 mb-8">Payment was successful but we couldn't update your booking. Please contact support.</p>
          <Link href="/" className="text-blue-500 font-bold">Return Home</Link>
        </div>
      )}
    </div>
  );
}