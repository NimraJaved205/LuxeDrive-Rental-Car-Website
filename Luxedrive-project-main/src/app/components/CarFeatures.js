"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function FeaturedVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        // Next.js API se data fetch karein
        const response = await fetch('/api/cars');
        if (!response.ok) {
          throw new Error("Failed to fetch vehicles");
        }
        const data = await response.json();
        setVehicles(data);
      } catch (err) {
        console.error("Error loading vehicles:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchVehicles();
  }, []);

  return (
    <section className="w-full bg-[#0b0f19] px-6 md:px-24 py-16 font-[Outfit]">
      <div className="max-w-[1280px] mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
          Featured Vehicles
        </h2>
        <p className="text-[rgba(180,200,240,0.6)] text-sm md:text-base">
          Discover our most popular luxury and exotic cars
        </p>
      </div>

      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {loading ? (
          [...Array(3)].map((_, index) => (
            <div
              key={`skeleton-${index}`} // Unique key for skeleton
              className="h-[380px] bg-[#131b2e] rounded-2xl animate-pulse border border-[rgba(255,255,255,0.02)]"
            />
          ))
        ) : error ? (
          <div className="col-span-3 text-center py-12 text-red-500 text-sm">
            Failed to load vehicles: {error}
          </div>
        ) : vehicles.length > 0 ? (
          // MongoDB use kar rahe hain to item._id use karein
          vehicles.slice(0, 3).map((item) => (
            <div
              key={item._id} // MongoDB key fix
              className="bg-[#131b2e] rounded-2xl border border-[rgba(255,255,255,0.03)] overflow-hidden group hover:border-blue-500/30 transition-all duration-500 flex flex-col justify-between text-left h-[380px]"
            >
              <div className="w-full h-[200px] bg-[#0b0f19] relative overflow-hidden">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 bg-[#1e293b] text-blue-400 text-xs font-semibold px-3 py-1 rounded-md uppercase">
                  {item.category}
                </span>
                <span className="absolute top-4 right-4 text-white text-xs flex items-center gap-1">
                  ★ {item.rating}
                </span>
              </div>

              <div className="p-6 flex flex-col justify-between h-[180px]">
                <div>
                  <h3 className="text-white text-lg font-bold leading-tight mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[rgba(180,200,240,0.5)] mt-0.5">
                    {item.brand} - {item.year}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-[rgba(255,255,255,0.05)] pt-4">
                  <div>
                    <span className="text-blue-500 font-bold text-lg">${item.price?.toLocaleString()}</span>
                    <span className="text-[rgba(180,200,240,0.5)] text-xs">/day</span>
                  </div>
                  <Link
                    href={`/cars/${item._id}`} // Link fix
                    className="text-blue-400 text-xs font-medium hover:text-white transition-colors"
                  >
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-3 text-center py-12 text-slate-400 text-sm">
            No vehicle data found.
          </div>
        )}
      </div>

      <div className="flex justify-center mt-12">
        <Link href="/cars">
          <button className="bg-[#2563eb] text-white text-sm font-semibold py-3 px-8 rounded-xl shadow-lg hover:bg-blue-600 transition-all duration-300">
            View All Vehicles
          </button>
        </Link>
      </div>
    </section>
  );
}