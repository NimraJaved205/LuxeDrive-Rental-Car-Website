"use client";

import React, { useState } from 'react';

const ChevronIcon = ({ open }) => (
  <svg
    width="12" height="12" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth={2.5} strokeLinecap="round"
    className={`transition-transform duration-300 ${open ? "rotate-180" : "rotate-0"}`}
  >
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

function FilterSection({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-white/[0.05] last:border-b-0 py-4 first:pt-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="text-xs font-semibold text-slate-400">
          {title}
        </span>
        <span className="text-slate-500 group-hover:text-slate-300 transition-colors duration-200">
          <ChevronIcon open={open} />
        </span>
      </button>
      <div
        className="overflow-hidden transition-all duration-300 ease-in-out"
        style={{ maxHeight: open ? "500px" : "0px", opacity: open ? 1 : 0 }}
      >
        <div className="pt-3">{children}</div>
      </div>
    </div>
  );
}

export default function SearchFilterSidebar({
  keyword, setKeyword,
  selectedConditions, setSelectedConditions,
  selectedMake, setSelectedMake,
  selectedType, setSelectedType,
  selectedFuel, setSelectedFuel,
  selectedYears, setSelectedYears,
  selectedRatings, setSelectedRatings,
  ApplyFilters, // AllCarsPage ensures handleApplyFilters is passed as ApplyFilters prop
  clearFilters
}) {
  const conditions = ["New", "Used", "Pre-Owned"];
  const makes = ["Ferrari", "Lamborghini", "Land Rover", "Toyota", "Honda", "Mercedes", "BMW", "Lexus", "Jaecoo"];
  const types = ["Sports", "SUV", "Sedan", "Compact", "Luxury", "Electric"];
  
  // Increased Year List from 2015 to current year (2026) with custom scroll
  const yearsList = ["2015", "2016", "2017", "2018", "2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"];
  
  // Rating structure
  const ratingsList = [5, 4, 3, 2, 1];

  const handleConditionCheckbox = (condition) => {
    if (selectedConditions.includes(condition)) {
      setSelectedConditions(selectedConditions.filter(c => c !== condition));
    } else {
      setSelectedConditions([...selectedConditions, condition]);
    }
  };

  const handleMakeCheckbox = (make) => {
    if (selectedMake.includes(make)) {
      setSelectedMake(selectedMake.filter(m => m !== make));
    } else {
      setSelectedMake([...selectedMake, make]);
    }
  };

  const handleYearCheckbox = (year) => {
    const numYear = parseInt(year);
    if (selectedYears.includes(numYear)) {
      setSelectedYears(selectedYears.filter(y => y !== numYear));
    } else {
      setSelectedYears([...selectedYears, numYear]);
    }
  };

  const handleRatingCheckbox = (rating) => {
    if (selectedRatings.includes(rating)) {
      setSelectedRatings(selectedRatings.filter(r => r !== rating));
    } else {
      setSelectedRatings([...selectedRatings, rating]);
    }
  };

  return (
    <div className="w-full md:w-[280px] bg-[#0d1527] p-6 rounded-2xl border border-[rgba(255,255,255,0.03)] h-fit shrink-0 font-[Outfit]">
      <h2 className="text-lg font-bold mb-6 text-white border-b border-white/10 pb-3 flex justify-between items-center">
        <span>Search Filters</span>
      </h2>

      {/* Keyword Search */}
      <FilterSection title="Keyword" defaultOpen={true}>
        <input
          type="text"
          placeholder="Enter Keyword"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full bg-[#131d31] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600"
        />
      </FilterSection>

      {/* Condition Select (Checkboxes) */}
      <FilterSection title="Condition" defaultOpen={true}>
        <div className="space-y-2 text-sm text-slate-300">
          {conditions.map((condition) => (
            <label key={condition} className="flex items-center gap-2 cursor-pointer py-0.5 select-none">
              <input
                type="checkbox"
                value={condition.toLowerCase()}
                checked={selectedConditions.includes(condition)}
                onChange={() => handleConditionCheckbox(condition)}
                className="accent-blue-500 rounded"
              />
              {condition}
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Select Make (Checkboxes) */}
      <FilterSection title="Select Make" defaultOpen={false}>
        <div 
          className="space-y-2 text-sm text-slate-300 max-h-[180px] overflow-y-auto pr-2"
          style={{
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none', 
          }}
        >
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {makes.map((make) => (
            <label key={make} className="flex items-center gap-2 cursor-pointer py-0.5 select-none">
              <input
                type="checkbox"
                value={make.toLowerCase().replace(/\s+/g, '-')}
                checked={selectedMake.includes(make)}
                onChange={() => handleMakeCheckbox(make)}
                className="accent-blue-500 rounded"
              />
              {make}
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Select Type (Radio Buttons) */}
      <FilterSection title="Select Type" defaultOpen={false}>
        <div className="space-y-2 text-sm text-slate-300">
          {types.map((type) => (
            <label key={type} className="flex items-center gap-2 cursor-pointer py-0.5 select-none">
              <input
                type="radio"
                name="carType"
                value={type.toLowerCase()}
                checked={selectedType === type.toLowerCase()}
                onChange={() => setSelectedType(type.toLowerCase())}
                className="accent-blue-500"
              />
              {type}
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Fuel Type Filter (Radio Buttons) */}
      <FilterSection title="Fuel Types" defaultOpen={true}>
        <div className="space-y-2 text-sm text-slate-300">
          {["Diesel", "Electric", "Hybrid", "Petrol"].map((fuel) => (
            <label key={fuel} className="flex items-center gap-2 cursor-pointer py-0.5 select-none">
              <input 
                type="radio" 
                name="fuel" 
                value={fuel.toLowerCase()} 
                checked={selectedFuel === fuel.toLowerCase()}
                onChange={() => setSelectedFuel(fuel.toLowerCase())}
                className="accent-blue-500" 
              /> 
              {fuel}
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Select Year Filter with scrollbar and increased items */}
      <FilterSection title="Year" defaultOpen={false}>
        <div 
          className="space-y-2 text-sm text-slate-300 max-h-[180px] overflow-y-auto pr-2"
          style={{
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none', 
          }}
        >
          <style jsx>{`
            div::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          {yearsList.map((yearStr) => (
            <label key={yearStr} className="flex items-center gap-2 cursor-pointer py-0.5 select-none">
              <input 
                type="checkbox" 
                value={yearStr} 
                checked={selectedYears.includes(parseInt(yearStr))}
                onChange={() => handleYearCheckbox(yearStr)}
                className="accent-blue-500 rounded" 
              /> 
              {yearStr}
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Star Rating Filter (Checkboxes) */}
      <FilterSection title="Rating" defaultOpen={false}>
        <div className="space-y-2 text-sm text-slate-300 flex flex-col">
          {ratingsList.map((starCount) => (
            <label key={starCount} className="flex items-center gap-2 cursor-pointer py-0.5 select-none">
              <input 
                type="checkbox" 
                value={starCount} 
                checked={selectedRatings.includes(starCount)}
                onChange={() => handleRatingCheckbox(starCount)}
                className="accent-blue-500 rounded" 
              /> 
              <span className="text-amber-400 text-lg flex items-center">
                {'★'.repeat(starCount)}
              </span>
              <span className="ml-1 text-xs text-slate-500 font-medium">({starCount} & above)</span>
            </label>
          ))}
        </div>
      </FilterSection>

      <div className="mt-6 pt-4 border-t border-white/5 space-y-3">
        <button 
          onClick={ApplyFilters}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm py-3 rounded-xl font-semibold transition-all shadow-lg"
        >
          Apply Filters
        </button>
        <button 
          onClick={clearFilters}
          className="w-full bg-transparent border border-white/10 hover:border-red-500/30 text-slate-400 hover:text-red-400 text-sm py-3 rounded-xl font-medium transition-all"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}