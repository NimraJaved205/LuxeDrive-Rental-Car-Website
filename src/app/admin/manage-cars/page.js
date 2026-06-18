"use client";
import React, { useEffect, useState } from 'react';

export default function ManageCars() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCars();
  }, []);

  const fetchCars = async () => {
    try {
      const res = await fetch('/api/cars?admin=true'); 
      const data = await res.json();
      if (res.ok) setCars(data);
    } catch (error) {
      console.error("Error fetching cars:", error);
    } finally {
      setLoading(false);
    }
  };

  // --- NEW: Toggle Function ---
  const toggleStatus = async (carId, currentStatus) => {
    // Agar status "Not Available" hai to "Available" kardo, warna vice versa
    const newStatus = currentStatus === "Not Available" ? "Available" : "Not Available";
    
    try {
      const res = await fetch('/api/admin/cars/status', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ carId, status: newStatus })
      });

      if (res.ok) {
        // UI mein car ka status update karein bina refresh kiye
        setCars(prev => prev.map(c => c._id === carId ? { ...c, status: newStatus } : c));
      }
    } catch (error) {
      alert("Failed to update status");
    }
  };

const deleteCar = async (id) => {
    // 1. Pehle confirmation lein
    if (!confirm("Are you sure? This will remove the car and its unpaid bookings.")) return;

    try {
      // 2. Fetch call (params wala dynamic route use kar rahe hain)
      const res = await fetch(`/api/cars/${id}`, { 
        method: 'DELETE' 
      });
      
      const data = await res.json();

      if (!res.ok) {
        // 3. Agar Paid booking hui to ye alert dikhayega
        alert(data.error); 
      } else {
        // 4. Agar delete ho gayi to UI se remove kardein
        alert("🚗 Car deleted successfully!");
        setCars(cars.filter(car => car._id !== id));
      }
    } catch (error) {
      console.error("Deletion Error:", error);
      alert("Something went wrong. Please check your connection.");
    }
  };

  const getCurrentStatus = (car) => {
    if (car.status === 'Not Available') return { label: 'Maintenance', color: 'bg-red-500/10 text-red-500 border-red-500/20' };

    const today = new Date().setHours(0,0,0,0);
    const isBookedToday = car.existingBookings?.some(b => {
      const start = new Date(b.pickupDate).setHours(0,0,0,0);
      const end = new Date(b.returnDate).setHours(0,0,0,0);
      return today >= start && today <= end;
    });

    if (isBookedToday) return { label: 'Currently Booked', color: 'bg-amber-500/10 text-amber-500 border-amber-500/20' };

    return { label: 'Ready / Available', color: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' };
  };

  if (loading) return <div className="text-blue-500 font-bold p-10 uppercase tracking-widest text-sm">Loading Fleet...</div>;

  return (
    <div className="max-w-6xl mx-auto mt-6">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase italic">Manage <span className="text-blue-500">Cars</span></h1>
        <p className="text-white/40 text-sm">Click on status badges to manually toggle maintenance mode.</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm text-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="text-white/30 text-[10px] uppercase tracking-widest border-b border-white/5">
              <th className="p-6">Car Details</th>
              <th className="p-6">Category</th>
              <th className="p-6">Price</th>
              <th className="p-6">Live Status</th>
              <th className="p-6 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {cars.map((car) => {
              const status = getCurrentStatus(car);
              return (
                <tr key={car._id} className="hover:bg-white/[0.02] transition-colors group">
                  <td className="p-6 flex items-center gap-4">
                    <img src={car.imageUrl || car.image} alt={car.model} className="w-12 h-12 rounded-lg object-cover bg-white/5" />
                    <div>
                      <p className="font-bold text-white/90">{car.brand} {car.model}</p>
                      <p className="text-[10px] text-white/30">{car.year} • {car.transmission}</p>
                    </div>
                  </td>
                  <td className="p-6 text-white/60">{car.category}</td>
                  <td className="p-6 font-bold text-emerald-400">${car.price}/day</td>
                  
                  {/* --- UPDATED: Clickable Status Badge --- */}
                  <td className="p-6">
                    <button 
                      onClick={() => toggleStatus(car._id, car.status)}
                      title={car.status === "Not Available" ? "Set to Available" : "Set to Maintenance"}
                      className={`px-3 py-1 rounded-full text-[10px] font-black uppercase border transition-all hover:brightness-125 active:scale-95 ${status.color}`}
                    >
                      {status.label}
                    </button>
                    {/* Chota sa hint text */}
                    <p className="text-[8px] text-white/10 mt-1 italic pl-1">Toggle manual mode</p>
                  </td>

                  <td className="p-6 text-right space-x-2">
                    <button onClick={() => deleteCar(car._id)} className="p-2 hover:bg-red-500/20 text-red-500 rounded-lg transition-all">
                      🗑️
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}