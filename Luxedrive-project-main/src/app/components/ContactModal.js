"use client";
import React, { useState } from 'react';
import { X, Send, Loader2, CheckCircle2 } from 'lucide-react';

export default function ContactModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => {
          setStatus('idle');
          onClose();
        }, 3000);
      } else {
        throw new Error("Failed to send");
      }
    } catch (error) {
      alert("Error: Message not sent. Check console.");
      setStatus('idle');
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#060913]/80 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Box */}
      <div className="relative w-full max-w-lg bg-[#0d111c] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl">
        
        {/* --- Close Button --- */}
        <button 
          onClick={onClose}
          className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        {status === 'success' ? (
          <div className="text-center py-10">
            <CheckCircle2 size={40} className="text-green-500 mx-auto mb-4" />
            <h2 className="text-white font-bold text-xl">Email Sent!</h2>
            <p className="text-white/40 mt-2 text-sm italic">Closing soon...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <h2 className="text-white text-2xl font-black italic uppercase mb-2">Get In Touch</h2>
            
            <div className="space-y-4">
              <input 
                required
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:outline-none focus:border-blue-600/50 transition-colors"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
              <input 
                required
                type="email"
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white focus:outline-none focus:border-blue-600/50 transition-colors"
                placeholder="Email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
              <textarea 
                required
                className="w-full bg-white/5 border border-white/10 p-4 rounded-xl text-white h-32 focus:outline-none focus:border-blue-600/50 transition-colors resize-none"
                placeholder="Message"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              />
            </div>

            <button 
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100 rounded-xl text-white font-bold flex justify-center items-center gap-2 transition-all"
            >
              {status === 'loading' ? (
                <>Sending <Loader2 className="animate-spin" size={18} /></>
              ) : (
                <>Send Message <Send size={18} /></>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}