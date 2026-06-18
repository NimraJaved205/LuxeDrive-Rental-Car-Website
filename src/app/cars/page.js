"use client";

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import SearchFilterSidebar from './components/SearchFilterSidebar'; // Adjust path if needed
import { useSearchParams } from 'next/navigation';

function AllCarsPageContent() {
  const [cars, setCars] = useState([]);
  const [sortedCars, setSortedCars] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // States for filters
  const [keyword, setKeyword] = useState('');
  const [selectedConditions, setSelectedConditions] = useState([]);
  const [selectedMake, setSelectedMake] = useState([]);
  const [selectedType, setSelectedType] = useState('');
  const [selectedFuel, setSelectedFuel] = useState('');
  const [selectedYears, setSelectedYears] = useState([]);
  const [selectedRatings, setSelectedRatings] = useState([]); // Rating State

  // Items per page logic depending on the view mode
  const ITEMS_PER_PAGE = viewMode === 'list' ? 6 : 9;

  const searchParams = useSearchParams();
  const pickupDate = searchParams.get('pickup');
  const dropDate = searchParams.get('drop');

  // Availability Logic (Checks if dates overlap with existing bookings)
  const checkAvailability = (existingBookings) => {
  if (!pickupDate || !dropDate || !existingBookings || existingBookings.length === 0) return true;

  // User ki selected dates ko standardize karein
  const uStart = new Date(pickupDate).setHours(0,0,0,0);
  const uEnd = new Date(dropDate).setHours(0,0,0,0);

  const isOverlapping = existingBookings.some(b => {
    // Database ki dates ko standardize karein
    const bStart = new Date(b.pickupDate).setHours(0,0,0,0);
    const bEnd = new Date(b.returnDate).setHours(0,0,0,0);

    // Agar date invalid hai to skip karein
    if (isNaN(bStart) || isNaN(bEnd)) return false;

    // Overlap Formula
    return (uStart < bEnd && uEnd > bStart);
  });

  return !isOverlapping;
};

  // Fetch data
  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await fetch('/api/cars');
        const data = await res.json();
        setCars(data);
        setSortedCars(data);
      } catch (error) {
        console.error("Backend error:", error);
      }
    };
    fetchCars();
  }, []);

  // Filter function
  const handleApplyFilters = () => {
    let filtered = [...cars];

    // Filter by Keyword
    if (keyword.trim() !== '') {
      const lowerKeyword = keyword.toLowerCase();
      filtered = filtered.filter(item =>
        item.title?.toLowerCase().includes(lowerKeyword) ||
        item.brand?.toLowerCase().includes(lowerKeyword) ||
        item.model?.toLowerCase().includes(lowerKeyword)
      );
    }

    // Filter by Condition
    if (selectedConditions.length > 0) {
      filtered = filtered.filter(item =>
        selectedConditions.some(cond =>
          item.condition?.toLowerCase() === cond.toLowerCase()
        )
      );
    }

    // Filter by Make
    if (selectedMake.length > 0) {
      filtered = filtered.filter(item =>
        selectedMake.includes(item.brand)
      );
    }

    // Filter by Type
    if (selectedType !== '') {
      filtered = filtered.filter(item =>
        item.category?.toLowerCase() === selectedType ||
        item.type?.toLowerCase() === selectedType
      );
    }

    // Filter by Fuel
    if (selectedFuel !== '') {
      filtered = filtered.filter(item =>
        item.fuelType?.toLowerCase() === selectedFuel
      );
    }

    // Filter by Year
    if (selectedYears.length > 0) {
      filtered = filtered.filter(item => 
        selectedYears.includes(item.year)
      );
    }

    // Filter by Rating
    if (selectedRatings.length > 0) {
      filtered = filtered.filter(item => 
        selectedRatings.some(r => Math.floor(item.rating) === r || item.rating >= r)
      );
    }

    setSortedCars(filtered);
    setCurrentPage(1); // Reset to page 1
  };

  // Function to Clear All Filters
  const clearFilters = () => {
    setKeyword('');
    setSelectedConditions([]);
    setSelectedMake([]);
    setSelectedType('');
    setSelectedFuel('');
    setSelectedYears([]);
    setSelectedRatings([]);
    
    setSortedCars(cars);
    setCurrentPage(1);
  };

  // Sorting
  const handleSort = (type) => {
    let sorted = [...sortedCars];
    if (type === "low") sorted.sort((a, b) => a.price - b.price);
    if (type === "high") sorted.sort((a, b) => b.price - a.price);
    setSortedCars(sorted);
    setCurrentPage(1);
  };

  // Pagination Logic
  const totalPages = Math.ceil(sortedCars.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentCars = sortedCars.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleViewChange = (mode) => {
    setViewMode(mode);
    setCurrentPage(1);
  };

  return (
<div className="min-h-screen bg-[#060913] text-white pt-20 sm:pt-24 pb-10 sm:pb-12 px-3 sm:px-6 lg:px-16 font-[Outfit] overflow-x-hidden">
<div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-10 sm:py-16 mb-6 sm:mb-10 text-center overflow-hidden">
        <div 
          className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat blur-sm scale-110"
          style={{ backgroundImage: "url('/car.jpg.jpeg')" }}
        />
        <div className="absolute inset-0 z-10 bg-black/60" />
        <div className="relative z-20">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-2 tracking-tight">Car Listings</h2>
          <p className="text-sm text-slate-400">
            Home <span className="mx-2 text-slate-600">/</span> <span className="text-red-500 font-medium">Listings</span>
          </p>
        </div>
      </div>

<div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row gap-6 lg:gap-10">
          <SearchFilterSidebar
          keyword={keyword} setKeyword={setKeyword}
          selectedConditions={selectedConditions} setSelectedConditions={setSelectedConditions}
          selectedMake={selectedMake} setSelectedMake={setSelectedMake}
          selectedType={selectedType} setSelectedType={setSelectedType}
          selectedFuel={selectedFuel} setSelectedFuel={setSelectedFuel}
          selectedYears={selectedYears} setSelectedYears={setSelectedYears}
          selectedRatings={selectedRatings} setSelectedRatings={setSelectedRatings}
          ApplyFilters={handleApplyFilters}
          clearFilters={clearFilters}
        />

<div className="flex-1 w-full">
<div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 sm:mb-10 gap-4">
              <div>
<h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-1">
                  Showing {sortedCars.length > 0 ? startIndex + 1 : 0}–
                {Math.min(startIndex + ITEMS_PER_PAGE, sortedCars.length)} of {sortedCars.length} Results
              </h1>
              <p className="text-xs text-slate-400">Browse our complete collection</p>
            </div>

<div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">              <div className="relative inline-block group">
                <select
                  onChange={(e) => handleSort(e.target.value)}
                  className="appearance-none bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/15 hover:border-purple-500/50 text-xs font-medium pl-4 pr-12 py-3 rounded-xl cursor-pointer outline-none min-w-[160px]"
                >
                  <option value="" className="bg-[#1a2035]">Sort By</option>
                  <option value="low" className="bg-[#1a2035]">Price: Low To High</option>
                  <option value="high" className="bg-[#1a2035]">Price: High To Low</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none flex flex-col gap-[4px] items-end">
                  <span className="block w-[8px] h-[1.5px] bg-slate-400/60 rounded-full" />
                  <span className="block w-[14px] h-[1.5px] bg-slate-400/60 rounded-full" />
                  <span className="block w-[10px] h-[1.5px] bg-slate-400/60 rounded-full" />
                </div>
              </div>

              <div className="flex items-center bg-[#0d1527] border border-white/10 p-1 rounded-xl">
                <button onClick={() => handleViewChange('grid')} className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-purple-600/20 text-purple-400' : 'text-slate-500 hover:text-slate-300'}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                </button>
                <button onClick={() => handleViewChange('list')} className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-purple-600/20 text-purple-400' : 'text-slate-500 hover:text-slate-300'}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                    <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" /><rect x="3" y="5" width="2" height="2" fill="currentColor" /><rect x="3" y="11" width="2" height="2" fill="currentColor" /><rect x="3" y="17" width="2" height="2" fill="currentColor" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

<div className={`${viewMode === 'list' ? 'grid grid-cols-1 gap-4 sm:gap-6' : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6'} mb-10 sm:mb-12`}>
              {currentCars.map((item) => {
              const isAvailable = checkAvailability(item.existingBookings);
              const isMaintenance = item.status === "Not Available";
              const showUnavailable = !isAvailable || isMaintenance;

              return (
  viewMode === 'list' ? (
    <div key={item._id || item.id} className={`group bg-[#0d1527] rounded-[20px] border border-white/[0.06] flex overflow-hidden h-[220px] transition-all duration-300 relative ${showUnavailable ? 'opacity-60 grayscale' : 'hover:border-purple-500/35 hover:-translate-y-[2px]'}`}>
      {showUnavailable && (
        <div className="absolute top-4 left-4 z-30 bg-red-600 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
          {isMaintenance ? "Maintenance" : "Already Booked"}
        </div>
      )}
      
      {/* Image Section - Shadow Lightened */}
<div className="relative w-full sm:w-[320px] min-w-0 sm:min-w-[320px] h-[200px] sm:h-full overflow-hidden">
          <img 
          src={item.imageUrl} 
          alt={item.title} 
          className="w-full h-full object-cover transition duration-500 group-hover:scale-105" 
          onError={(e) => { e.target.src = "https://via.placeholder.com/400x300?text=No+Image"; }} 
        />
        {/* Gradient opacity reduced to 30% for light shadow */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0d1527]/30" />
      </div>

      {/* Content Section */}
<div className="flex-1 px-4 sm:px-6 py-4 sm:py-5 flex flex-col justify-between gap-3 sm:gap-0">
          <div>
          <div className="flex items-start justify-between">
            <div className="flex-1 mr-4 overflow-hidden">
              <h3 className="text-base sm:text-[20px] font-bold text-white line-clamp-2 sm:truncate"></h3>
              <p className="text-[12px] text-slate-500 mt-0.5">{item.brand} • {item.model} • {item.year}</p>
              
              {/* Added Description */}
<p className="text-[10px] sm:text-[11px] text-slate-400 mt-2 line-clamp-2 leading-relaxed italic">
                  {item.description || "Experience premium luxury and performance with our carefully maintained fleet."}
              </p>

              {/* Added Specs Badges */}
              <div className="flex flex-wrap gap-2 mt-3">
                {item.specs?.engine && (
                  <span className="text-[9px] bg-white/5 px-2 py-1 rounded border border-white/10 text-slate-300">⚙️ {item.specs.engine}</span>
                )}
                {item.specs?.power && (
                  <span className="text-[9px] bg-white/5 px-2 py-1 rounded border border-white/10 text-slate-300">⚡ {item.specs.power}</span>
                )}
                {item.specs?.seats && (
                  <span className="text-[9px] bg-white/5 px-2 py-1 rounded border border-white/10 text-slate-300">👤 {item.specs.seats} Seats</span>
                )}
              </div>
            </div>

            <span className={`text-[10px] font-semibold px-2 py-1 rounded-full border whitespace-nowrap ${item.condition === 'new' ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20' : 'bg-amber-500/10 text-amber-300 border-amber-500/20'}`}>
              {item.condition || 'N/A'}
            </span>
          </div>
        </div>

        {/* Price and Action Section */}
<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/[0.06] pt-4 mt-auto">
          <div className="flex flex-col">
            <span className="text-lg sm:text-[22px] font-extrabold text-red-400 leading-none"></span>
            <span className="text-[9px] text-slate-500 mt-1 uppercase tracking-tighter">Per day</span>
          </div>
          
          {showUnavailable ? (
            <button disabled className="bg-gray-800 text-gray-500 px-4 py-2 rounded-lg text-[10px] font-bold uppercase cursor-not-allowed">Unavailable</button>
          ) : (
            <Link 
              href={`/cars/${item._id || item.id}?pickup=${pickupDate || ''}&drop=${dropDate || ''}`} 
              className="bg-purple-500/12 border border-purple-500/30 text-purple-300 hover:bg-purple-500/25 px-4 sm:px-5 py-2.5 rounded-lg text-[10px] font-bold uppercase transition-all w-full sm:w-auto text-center"
            >
              View Details
            </Link>
          )}
        </div>
      </div>
    </div>
  ) : (
    /* Grid View Section */
<div key={item._id || item.id} className={`bg-[#0d1527] rounded-2xl overflow-hidden flex flex-col group border border-white/[0.06] relative transition-all ${showUnavailable ? 'opacity-60 grayscale' : 'hover:border-purple-500/35 hover:-translate-y-[2px]'}`}>
  
  {/* TOP LEFT: Maintenance/Booked Badge */}
  {showUnavailable && (
    <div className="absolute top-3 left-3 z-30 bg-red-600 text-white text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">
      {isMaintenance ? "Maintenance" : "Already Booked"}
    </div>
  )}

  <div className="h-[190px] relative overflow-hidden">
    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover transition group-hover:scale-105" />
    
    {/* TOP RIGHT: Rating Badge */}
    <span className="absolute top-3 right-3 bg-black/60 text-[10px] px-2 py-1 rounded text-white backdrop-blur-sm border border-white/10 z-20">
      ★ {item.rating}
    </span>

    {/* TOP LEFT: Category Badge (Transparent Blue Style) */}
    <span className={`absolute ${showUnavailable ? 'top-10' : 'top-3'} left-3 z-20 bg-blue-200/10 backdrop-blur-sm text-blue-900 text-[9px] px-2.5 py-1 rounded font-black uppercase tracking-wider border border-blue-800/40 shadow-lg`}>
      {item.category || item.type || 'Luxury'}
    </span>
  </div>

  <div className="p-5 flex flex-col justify-between flex-1">
    <div>
      <h3 className="font-bold truncate text-white">{item.title}</h3>
      <p className="text-xs text-slate-500">{item.brand} • {item.year}</p>
    </div>
    <div className="flex justify-between items-center border-t border-white/[0.06] pt-4 mt-4">
      <span className="text-lg font-bold text-red-500">${item.price}</span>
      {showUnavailable ? (
        <button disabled className="bg-gray-800 text-gray-500 px-3 py-1.5 rounded text-[10px] uppercase font-bold cursor-not-allowed">Unavailable</button>
      ) : (
        <Link href={`/cars/${item._id || item.id}?pickup=${pickupDate || ''}&drop=${dropDate || ''}`} className="text-[10px] uppercase font-bold bg-red-600/10 px-3 py-1.5 rounded hover:bg-red-600 hover:text-white transition-all border border-red-600/30 text-red-400">View Details</Link>
      )}
    </div>
  </div>
</div>
  )
);
            })}
          </div>

          {totalPages > 1 && (
<div className="flex flex-wrap justify-center gap-2 mt-6 sm:mt-10">
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(prev => prev - 1)} className="px-3 py-1 bg-[#0d1527] rounded-lg disabled:opacity-40">&lt;</button>
              {[...Array(totalPages)].map((_, i) => (
                <button key={i} onClick={() => setCurrentPage(i + 1)} className={`px-4 py-2 rounded-lg transition-all ${currentPage === i + 1 ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' : 'bg-[#0d1527] hover:bg-white/5'}`}>{i + 1}</button>
              ))}
              <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(prev => prev + 1)} className="px-3 py-1 bg-[#0d1527] rounded-lg disabled:opacity-40">&gt;</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AllCarsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#060913] flex items-center justify-center text-white">Loading Cars...</div>}>
      <AllCarsPageContent />
    </Suspense>
  );
}