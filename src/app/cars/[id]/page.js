"use client";
import React, { useEffect, useState } from 'react';
import { useSession } from "next-auth/react";
import Link from 'next/link';
import { useParams } from 'next/navigation';

// Separate Components Import
import SpecCard from '../components/SpecCard';
import LoginModal from '../components/LoginModal';
import BookingSuccessModal from '../components/BookingSuccessModal';

// ─── ICONS DATA ───
const Icons = {
  back: "M15 18l-6-6 6-6",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  bolt: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  gauge: "M12 2a10 10 0 00-10 10 10 10 0 0010 10 10 10 0 0010-10 10 10 0 00-10-10zm0 18a8 8 0 110-16 8 8 0 010 16z M12 6v6l4 2",
  fuel: "M3 22V2h11v20M14 7h7v11h-7M17 10h1M17 13h1",
  seat: "M7 10h10M7 14h10M7 18h10M5 6h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2z",
  check: "M20 6L9 17l-5-5",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  user: "M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2M12 7a4 4 0 110-8 4 4 0 010 8z",
  calendar: "M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2z M16 2v4M8 2v4M3 10h18",
  heart: "M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"
};

const Icon = ({ d, size = 20, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

export default function CarDetailsPage() {
  const { data: session, status } = useSession(); 
  const params = useParams();
  const id = params?.id;
// Local date nikalne ka sahi tareeka
const today = new Date().toLocaleDateString('en-CA'); // 'en-CA' format YYYY-MM-DD deta hai  
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [pickup, setPickup] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [insurance, setInsurance] = useState(false);
  const [chauffeur, setChauffeur] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [bookingData, setBookingData] = useState(null);
  const [pendingBook, setPendingBook] = useState(false);
  const [activeTab, setActiveTab] = useState("specs");
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
const [checkingAvailability, setCheckingAvailability] = useState(false);

  // ADMIN CHECK VIA ROLE
  const isAdmin = session?.user?.role === "admin";

  useEffect(() => { setIsMounted(true); }, []);

  useEffect(() => {
    const fetchCar = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const res = await fetch(`/api/cars/${id}`, { cache: 'no-store' });
        if (!res.ok) throw new Error('Car not found');
        const data = await res.json();
        setCar(data);
      } catch (error) { 
        console.error('Fetch Error:', error); 
      } finally { 
        setLoading(false); 
      }
    };
    fetchCar();
  }, [id]);


  useEffect(() => {
  const checkDateAvailability = async () => {
    if (!pickup || !returnDate || !id) return;
    setCheckingAvailability(true);
    try {
      const res = await fetch(`/api/cars/${id}/check-availability?pickup=${pickup}&return=${returnDate}`);
      const data = await res.json();
      setIsAvailable(data.available);
    } catch (err) {
      console.error("Availability check failed");
    } finally {
      setCheckingAvailability(false);
    }
  };
  checkDateAvailability();
}, [pickup, returnDate, id]);

  const pricePerDay = car?.price || 0; 
  const insuranceCost = 80;
  const chauffeurCost = 150;

const getDays = () => {
  if (!pickup || !returnDate) return 0;
  const start = new Date(pickup);
  const end = new Date(returnDate);
  const diffTime = end - start;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  // Agar same date select ho (0 days), toh usay 1 day tasawar karein
  return diffDays <= 0 ? 1 : diffDays; 
};

  const days = getDays();
  const total = days * pricePerDay + (insurance ? insuranceCost : 0) + (chauffeur ? chauffeurCost : 0);

  const handleBookNow = () => {
    if (isAdmin) {
        alert("Admins cannot make bookings.");
        return;
    }
    if (status !== "authenticated") { 
      setPendingBook(true); 
      setShowLogin(true); 
    } else { 
      handleCheckout(); 
    }
  };

  const handleLoginSuccess = () => {
    setShowLogin(false);
    if (pendingBook) { 
      setPendingBook(false); 
      setTimeout(() => handleCheckout(), 300); 
    }
  };

  const handleCheckout = async () => {
    if (isAdmin) return; // Final safeguard
    if (!pickup || !returnDate) {
      alert("Please select dates first");
      return;
    }

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: total,
          carName: car.title,
          userEmail: session?.user?.email,
          carId: id,
          pickupDate: pickup,
          returnDate: returnDate,
        }),
      });

      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Payment session failed to start.");
      }
    } catch (err) {
      alert("Something went wrong with the server connection.");
    }
  };

  if (!isMounted) return null;
  if (loading) return <div className="min-h-screen bg-[#070714] flex items-center justify-center text-blue-400 font-bold uppercase">Loading Luxury...</div>;
  if (!car) return <div className="min-h-screen bg-[#070714] flex items-center justify-center text-red-500 font-bold">Vehicle Not Found</div>;

  return (
    <div className="min-h-screen text-white mt-16 sm:mt-20 md:mt-24" style={{ background: "#070714", fontFamily: "'DM Sans', sans-serif" }}>
      <style>{`
        input[type="date"]::-webkit-calendar-picker-indicator { filter: invert(0.4); }
        .glow-blue { box-shadow: 0 0 30px rgba(59,130,246,0.3); }
        .img-shimmer { background: linear-gradient(90deg, #1a1a2e 25%, #1f1f3a 50%, #1a1a2e 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        .fade-in { animation: fadeIn 0.6s ease forwards; }
        @keyframes fadeIn { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:none} }
      `}</style>

      <div className="pt-2 max-w-7xl mx-auto px-6">
        <div className="py-5">
            <Link href="/cars" className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors group">
                <span className="group-hover:-translate-x-1 transition-transform">
                    <Icon d={Icons.back} size={16} />
                </span>
                Back to Cars
            </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 fade-in">
          
          {/* --- LEFT SECTION: CAR INFO --- */}
          <div className="space-y-6 mb-10">
  <div className="relative rounded-2xl overflow-hidden border border-white/8"
       style={{ height: "380px", background: "linear-gradient(135deg,#0f0f22,#1a1a35)" }}>
    {!imgLoaded && <div className="absolute inset-0 img-shimmer" />}
    <img
      src={car.imageUrl}
      alt={car.title}
      className={`w-full h-full object-cover transition-opacity duration-700 ${imgLoaded ? "opacity-100" : "opacity-0"}`}
      onLoad={() => setImgLoaded(true)}
    />
    <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(7,7,20,0.8) 0%,transparent 50%)" }} />
    
    {/* --- RATING BADGE (Right Side) --- */}
    <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-black/60 backdrop-blur-md rounded-full px-3 py-1.5 border border-white/10">
      <Icon d={Icons.star} size={13} className="text-yellow-400 fill-yellow-400" />
      <span className="text-sm font-bold text-white">{car.rating || "N/A"}</span>
    </div>

    {/* --- DYNAMIC AVAILABILITY BADGE (Left Side) --- */}
    {/* IsAvailable ki bunyaad par class aur text tabdeel hoga */}
    <div className={`absolute top-4 left-4 backdrop-blur-md text-xs font-bold px-3 py-1.5 rounded-full uppercase transition-all duration-300 border ${
      isAvailable 
        ? "bg-blue-500/20 border-blue-500/40 text-blue-300" 
        : "bg-red-500/20 border-red-500/40 text-red-400"
    }`}>
      {checkingAvailability 
        ? "Checking..." 
        : isAvailable 
          ? "Available Now" 
          : "Booked / Not Available"
      }
    </div>

    <div className="absolute bottom-4 left-4">
      <h1 className="text-3xl font-black text-white leading-tight">{car.title}</h1>
      <p className="text-white/50 text-sm mt-0.5">{car.brand} &bull; {car.year} &bull; {car.fuelType}</p>
    </div>
  </div>

  {/* --- PRICE & TAGS SECTION --- */}
  <div className="flex items-center justify-between px-1">
    <div>
      <span className="text-white/40 text-sm">Price per day</span>
      <div className="flex items-end gap-1">
        <span className="text-4xl font-black" style={{ color: "#3b82f6" }}>${pricePerDay}</span>
        <span className="text-white/30 text-sm mb-1">/day</span>
      </div>
    </div>
    <div className="flex gap-2">
        {[car.category, car.type].filter(Boolean).map(tag => (
         <span key={tag} className="text-xs px-3 py-1.5 rounded-full font-semibold border"
               style={{ background: "rgba(99,102,241,0.1)", borderColor: "rgba(99,102,241,0.3)", color: "#818cf8" }}>
           {tag}
         </span>
        ))}
    </div>
  </div>

  {/* --- TABS NAVIGATION --- */}
  <div className="border-b border-white/10 flex gap-0">
    {['specs', 'features', 'description'].map(tab => (
      <button key={tab} onClick={() => setActiveTab(tab)} 
        className={`px-5 py-3 text-sm font-semibold capitalize border-b-2 transition-all ${activeTab === tab ? "border-blue-500 text-blue-400" : "border-transparent text-white/40 hover:text-white/70"}`}>
        {tab}
      </button>
    ))}
  </div>

  {/* --- TAB CONTENT --- */}
  <div className="min-h-[200px] fade-in">
    {activeTab === 'specs' && (
      <div className="grid grid-cols-2 gap-3">
        <SpecCard icon={Icons.bolt} label="Power" value={car.specs?.power || "N/A"} color="linear-gradient(135deg,#3b82f6,#2563eb)" />
        <SpecCard icon={Icons.gauge} label="Engine" value={car.specs?.engine || "N/A"} color="linear-gradient(135deg,#8b5cf6,#6d28d9)" />
        <SpecCard icon={Icons.fuel} label="Fuel Type" value={car.fuelType || "N/A"} color="linear-gradient(135deg,#10b981,#059669)" />
        <SpecCard icon={Icons.seat} label="Seats" value={car.specs?.seats ? `${car.specs.seats} Seats` : "N/A"} color="linear-gradient(135deg,#f59e0b,#d97706)" />
      </div>
    )}
    {activeTab === 'description' && (
      <p className="text-white/55 text-sm leading-relaxed p-2">
        {car.description || "No description available for this vehicle."}
      </p>
    )}
    {activeTab === 'features' && (
      <div className="grid grid-cols-2 gap-3 p-2">
        {car.features && car.features.length > 0 ? (
          car.features.map(f => (
            <div key={f} className="flex items-center gap-2.5 p-3 rounded-xl border border-white/8 bg-white/2 hover:border-blue-500/30 transition-all">
              <Icon d={Icons.check} size={11} className="text-blue-400" /> 
              <span className="text-white/80 text-sm font-medium">{f}</span>
            </div>
          ))
        ) : (
          <p className="text-white/40 text-sm">No features listed.</p>
        )}
      </div>
    )}
  </div>
</div>

          {/* --- RIGHT SECTION: BOOKING SIDEBAR --- */}
          <div className="lg:sticky lg:top-24 lg:self-start mb-10">
            <div className="rounded-2xl border border-white/10 overflow-hidden"
              style={{ background: "linear-gradient(145deg,#0e0e22,#12122a)", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
              
              <div className="p-6 border-b border-white/8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
                    <Icon d={Icons.calendar} size={18} className="text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-white">Book Now</h2>
                    <p className="text-white/40 text-xs">Reserve your dream drive</p>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-5">
                <div className="grid grid-cols-2 gap-3">
                  <div>
  <label className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-2 block">Pickup Date</label>
  <input 
    type="date" 
    value={pickup} 
    onChange={e => {
      setPickup(e.target.value);
      if (returnDate && e.target.value > returnDate) setReturnDate(""); 
    }} 
    min={today}
    className="w-full px-3 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:outline-none focus:border-blue-500/60 transition-all" 
  />
</div>
                  <div>
  <label className="text-xs font-semibold text-white/50 uppercase tracking-widest mb-2 block">Return Date</label>
  <input 
    type="date" 
    value={returnDate} 
    onChange={e => setReturnDate(e.target.value)} 
    min={pickup || today}
    disabled={!pickup}
    className={`w-full px-3 py-3 rounded-xl border border-white/10 bg-white/5 text-white text-sm focus:outline-none focus:border-blue-500/60 transition-all ${!pickup ? 'opacity-50 cursor-not-allowed' : ''}`} 
  />
</div>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-semibold text-white/50 uppercase tracking-widest">Add-ons</p>
                  <div onClick={() => setInsurance(!insurance)}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${insurance ? "border-blue-500/50 bg-blue-500/8" : "border-white/8 hover:border-white/15 bg-white/2"}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: insurance ? "linear-gradient(135deg,#3b82f6,#6366f1)" : "rgba(255,255,255,0.05)" }}>
                        <Icon d={Icons.shield} size={16} className="text-white" />
                      </div>
                      <div><p className="text-white text-sm font-semibold">Premium Insurance</p></div>
                    </div>
                    <span className="text-sm font-bold text-white/60">+$80</span>
                  </div>

                  <div onClick={() => setChauffeur(!chauffeur)}
                    className={`flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all ${chauffeur ? "border-purple-500/50 bg-purple-500/8" : "border-white/8 hover:border-white/15 bg-white/2"}`}>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: chauffeur ? "linear-gradient(135deg,#8b5cf6,#6d28d9)" : "rgba(255,255,255,0.05)" }}>
                        <Icon d={Icons.user} size={16} className="text-white" />
                      </div>
                      <div><p className="text-white text-sm font-semibold">Private Chauffeur</p></div>
                    </div>
                    <span className="text-sm font-bold text-white/60">+$150</span>
                  </div>
                </div>

{days > 0 ? (
  <div className="rounded-xl border border-white/8 p-4 space-y-2.5" style={{ background: "rgba(255,255,255,0.02)" }}>
    <div className="flex justify-between text-sm">
      <span className="text-white/50">${pricePerDay} &times; {days} {days === 1 ? 'day' : 'days'}</span>
      <span className="text-white">${pricePerDay * days}</span>
    </div>
    {/* Baki insurance wagera ka code... */}
    <div className="border-t border-white/8 pt-2.5 flex justify-between">
      <span className="text-white font-bold">Total</span>
      <span className="text-xl font-black text-blue-500">${total}</span>
    </div>
  </div>
) : (
  <div className="p-4 rounded-xl border border-dashed border-white/10 text-center">
    <p className="text-white/30 text-xs italic">Select dates to calculate total price</p>
  </div>
)}

                {/* --- BOOKING BUTTON LOGIC --- */}
                {isAdmin ? (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-center space-y-2">
                    <p className="text-amber-500 text-xs font-bold uppercase tracking-widest">
                      Admin Access
                    </p>
                    <p className="text-white/40 text-[10px]">
                      Management accounts cannot create bookings.
                    </p>
                    <Link href="/admin" className="block text-[10px] text-blue-400 font-bold hover:underline">
                      GO TO DASHBOARD
                    </Link>
                  </div>
                ) : (
                  <button 
  onClick={handleBookNow} 
  // Humne sirf availability ki conditions add ki hain
  disabled={!pickup || !returnDate || days <= 0 || !isAvailable || checkingAvailability}
  className="w-full py-4 rounded-xl font-black text-white text-base transition-all hover:opacity-90 active:scale-95 disabled:opacity-40 glow-blue"
  style={{ 
    // Agar available nahi hai to button red ho jaye, layout wahi rahe
    background: isAvailable ? "linear-gradient(135deg,#3b82f6,#6366f1)" : "linear-gradient(135deg,#ef4444,#991b1b)" 
  }}
>
  {checkingAvailability ? "Checking..." : !isAvailable ? "Dates Unavailable" : status === "authenticated" ? "Reserve Now" : "Login to Book"}
</button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modals */}
      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} onSuccess={handleLoginSuccess} />
      )}
      {showSuccess && bookingData && <BookingSuccessModal booking={bookingData} onClose={() => setShowSuccess(false)} />}
    </div>
  );
}