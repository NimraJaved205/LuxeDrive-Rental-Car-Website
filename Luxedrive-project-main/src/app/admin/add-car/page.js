"use client";
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddCarPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    brand: '',
    model: '',
    year: '',
    price: '',
    category: 'SUV',
    type: 'Luxury',
    condition: 'Used',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    capacity: '5',
    mileage: '0',
    location: '',
    description: '',
    imageUrl: '',
    power: '450 HP', // Specs ke liye dynamic fields
    engine: 'V8'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // --- FULLY DYNAMIC DATA RESTRUCTURING ---
    const finalCarData = {
      title: `${formData.brand} ${formData.model}`, // Dynamic Title
      brand: formData.brand,
      model: formData.model,
      year: Number(formData.year),
      category: formData.category,
      type: formData.type,
      condition: formData.condition,
      fuelType: formData.fuelType,
      transmission: formData.transmission,
      mileage: Number(formData.mileage),
      price: Number(formData.price),
      imageUrl: formData.imageUrl,
      description: formData.description,
      rating: 5.0, // Default for new listings
      status: "Available",
      
      // Database ke 'specs' object ko handle karna
      specs: {
        power: formData.power,
        engine: formData.engine,
        seats: Number(formData.capacity)
      },
      
      // Features ko array format mein convert karna
      features: ["AC", "GPS", "Bluetooth", "ABS"] 
    };

    try {
      const res = await fetch('/api/cars', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(finalCarData), 
      });

      if (res.ok) {
        alert("🚗 Fully Dynamic Car Added!");
        router.push('/admin/manage-cars');
      } else {
        const errorData = await res.json();
        alert("Error: " + errorData.error);
      }
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Database connection failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-black text-white uppercase italic tracking-tighter">
          Add New <span className="text-blue-500">Dynamic Car</span>
        </h1>
        <p className="text-white/40 text-sm">Every field is synchronized with your MongoDB schema.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-[2rem] p-8 backdrop-blur-sm space-y-6 shadow-2xl">
        
        {/* Row 1: Brand, Model & Type */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Field label="Brand" name="brand" type="text" placeholder="Toyota" value={formData.brand} onChange={handleChange} />
          <Field label="Model" name="model" type="text" placeholder="Fortuner" value={formData.model} onChange={handleChange} />
          <Field label="Type" name="type" type="text" placeholder="Off-road SUV" value={formData.type} onChange={handleChange} />
        </div>

        {/* Row 2: Year, Price, Mileage */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Field label="Year" name="year" type="number" placeholder="2020" value={formData.year} onChange={handleChange} />
          <Field label="Daily Price ($)" name="price" type="number" placeholder="75000" value={formData.price} onChange={handleChange} />
          <Field label="Mileage (KM)" name="mileage" type="number" placeholder="25000" value={formData.mileage} onChange={handleChange} />
        </div>

        {/* Row 3: Specs (Engine, Power, Capacity) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Field label="Engine" name="engine" type="text" placeholder="V8 / 2.8L" value={formData.engine} onChange={handleChange} />
          <Field label="Power" name="power" type="text" placeholder="200 HP" value={formData.power} onChange={handleChange} />
          <Field label="Seats" name="capacity" type="number" placeholder="7" value={formData.capacity} onChange={handleChange} />
        </div>

        {/* Row 4: Selects (Transmission, Fuel, Category) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <SelectField label="Transmission" name="transmission" value={formData.transmission} onChange={handleChange} options={["Automatic", "Manual"]} />
          <SelectField label="Fuel Type" name="fuelType" value={formData.fuelType} onChange={handleChange} options={["Diesel", "Petrol", "Electric", "Hybrid"]} />
          <SelectField label="Category" name="category" value={formData.category} onChange={handleChange} options={["SUV", "Sedan", "Luxury", "Sports"]} />
          <SelectField label="Condition" name="condition" value={formData.condition} onChange={handleChange} options={["Used", "New"]} />
        </div>

        {/* Description */}
        <div>
          <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">Description</label>
          <textarea name="description" rows="3" onChange={handleChange} value={formData.description} className="w-full bg-[#0f0f2d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all"></textarea>
        </div>

        {/* Image URL with Preview */}
        <div>
          <Field label="Car Image URL" name="imageUrl" type="text" placeholder="https://..." value={formData.imageUrl} onChange={handleChange} />
          {formData.imageUrl && (
            <div className="mt-4 flex items-center gap-4 bg-white/5 p-2 rounded-2xl border border-white/5">
              <img src={formData.imageUrl} alt="Preview" className="w-24 h-14 object-cover rounded-lg" />
              <span className="text-[10px] text-white/40">Real-time Image Link Detected</span>
            </div>
          )}
        </div>

        <button 
          type="submit" 
          disabled={loading}
          className={`w-full bg-blue-600 hover:bg-blue-700 text-white font-black uppercase tracking-[0.2em] text-xs py-5 rounded-xl transition-all shadow-lg shadow-blue-600/20 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {loading ? "Syncing with Database..." : "Publish to Marketplace"}
        </button>
      </form>
    </div>
  );
}

// Helper Components for Cleaner Code
const Field = ({ label, name, type, placeholder, value, onChange }) => (
  <div>
    <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">{label}</label>
    <input type={type} name={name} placeholder={placeholder} onChange={onChange} value={value} className="w-full bg-[#0f0f2d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all" required />
  </div>
);

const SelectField = ({ label, name, value, onChange, options }) => (
  <div>
    <label className="block text-[10px] uppercase tracking-[0.2em] text-white/40 font-bold mb-2">{label}</label>
    <select name={name} onChange={onChange} value={value} className="w-full bg-[#0f0f2d] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500 outline-none transition-all">
      {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
    </select>
  </div>
);