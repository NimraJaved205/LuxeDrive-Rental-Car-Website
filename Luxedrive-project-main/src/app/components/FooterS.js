"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { Car, Mail, Phone, Clock, ArrowUpRight } from 'lucide-react';
import ContactModal from './ContactModal';

export default function Footer() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const footerData = {
    brand: {
      name: "LuxeDrive",
      description: "Premium car rental service with the best selection of luxury vehicles.",
      year: new Date().getFullYear()
    },
    sections: [
      {
        title: "Company",
        links: [
          { name: "About Us", href: "/about" },
          { name: "Fleet", href: "/cars" },
          { name: "Locations", href: "/locations" },
        ]
      },
      {
        title: "Support",
        links: [
          { name: "Contact Us", href: "#", isContactTrigger: true },
          { name: "Help Center", href: "/help" },
          { name: "Terms of Service", href: "/terms" },
        ]
      }
    ],
    contact: {
      email: "support@luxedrive.com",
      phone: "+1 (555) 123-4567",
      availability: "24/7 Available"
    }
  };

  return (
    <>
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />

      <footer className="w-full relative overflow-hidden" style={{ background: '#0d1b2e' }}>

        {/* Top glowing divider */}
        <div className="w-full h-[2px]" style={{
          background: 'linear-gradient(90deg, transparent, #3b82f6, #93c5fd, #3b82f6, transparent)'
        }} />

        {/* Main grid */}
        <div className="relative max-w-7xl mx-auto px-8 sm:px-12 md:px-16 pt-16 pb-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-6">

            {/* Brand Column */}
            <div className="md:col-span-4 flex flex-col space-y-5">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl" style={{
                  background: 'rgba(59,130,246,0.2)',
                  border: '1px solid rgba(96,165,250,0.35)'
                }}>
                  <Car className="w-5 h-5 text-blue-400" />
                </div>
                <span className="text-xl font-black tracking-widest uppercase italic text-white" style={{
                  fontFamily: 'Georgia, serif',
                  letterSpacing: '0.2em'
                }}>
                  {footerData.brand.name}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-slate-300" style={{ maxWidth: '255px' }}>
                {footerData.brand.description}
              </p>

              <button
                onClick={() => setIsContactOpen(true)}
                className="mt-1 self-start flex items-center space-x-2 text-xs font-semibold tracking-wider uppercase transition-all duration-200 group hover:bg-blue-500/20"
                style={{
                  color: '#93c5fd',
                  background: 'rgba(59,130,246,0.15)',
                  border: '1px solid rgba(96,165,250,0.4)',
                  padding: '9px 18px',
                  borderRadius: '8px',
                }}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Get In Touch</span>
                <ArrowUpRight className="w-3 h-3 opacity-70 group-hover:opacity-100 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <div className="w-10 h-px" style={{ background: 'linear-gradient(90deg, #3b82f6, transparent)' }} />
            </div>

            {/* Spacer */}
            <div className="hidden md:block md:col-span-1" />

            {/* Nav Sections */}
            {footerData.sections.map((section, idx) => (
              <div key={idx} className="md:col-span-2 flex flex-col space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                  {section.title}
                </h3>
                <ul className="space-y-3">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      {link.isContactTrigger ? (
                        <button
                          onClick={() => setIsContactOpen(true)}
                          className="group flex items-center space-x-1 text-sm text-left w-full text-slate-300 hover:text-blue-400 transition-colors duration-200"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                            {link.name}
                          </span>
                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-blue-400" />
                        </button>
                      ) : (
                        <Link
                          href={link.href}
                          className="group flex items-center space-x-1 text-sm text-slate-300 hover:text-blue-400 transition-colors duration-200"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform duration-200">
                            {link.name}
                          </span>
                          <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-blue-400" />
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact Info Column */}
            <div className="md:col-span-3 flex flex-col space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">
                Contact
              </h3>
              <ul className="space-y-3.5">
                <li>
                  <a href={`mailto:${footerData.contact.email}`} className="group flex items-center space-x-2.5">
                    <div className="p-1.5 rounded-lg flex-shrink-0" style={{
                      background: 'rgba(30,41,59,0.9)',
                      border: '1px solid rgba(71,85,105,0.6)'
                    }}>
                      <Mail className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                    <span className="text-xs text-slate-300 group-hover:text-blue-400 transition-colors duration-200">
                      {footerData.contact.email}
                    </span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${footerData.contact.phone.replace(/\D/g, '')}`} className="group flex items-center space-x-2.5">
                    <div className="p-1.5 rounded-lg flex-shrink-0" style={{
                      background: 'rgba(30,41,59,0.9)',
                      border: '1px solid rgba(71,85,105,0.6)'
                    }}>
                      <Phone className="w-3.5 h-3.5 text-blue-400" />
                    </div>
                    <span className="text-xs text-slate-300 group-hover:text-blue-400 transition-colors duration-200">
                      {footerData.contact.phone}
                    </span>
                  </a>
                </li>
                <li className="flex items-center space-x-2.5">
                  <div className="p-1.5 rounded-lg flex-shrink-0" style={{
                    background: 'rgba(30,41,59,0.9)',
                    border: '1px solid rgba(71,85,105,0.6)'
                  }}>
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <span className="text-xs font-medium text-slate-300">
                    {footerData.contact.availability}
                  </span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        {/* Bottom bar */}
        <div className="relative" style={{ borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(5,12,22,0.9)' }}>
          <div className="max-w-7xl mx-auto px-8 sm:px-12 md:px-16 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-[11px] font-mono tracking-[0.18em] uppercase text-slate-500">
              &copy; {footerData.brand.year} {footerData.brand.name}. All rights reserved.
            </p>
            <div className="flex items-center space-x-1.5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="w-1.5 h-1.5 rounded-full" style={{
                  background: i === 1 ? '#3b82f6' : 'rgba(71,85,105,0.8)'
                }} />
              ))}
            </div>
          </div>
        </div>

      </footer>
    </>
  );
}