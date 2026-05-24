import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Phone, ArrowUpRight, Wine, Landmark } from 'lucide-react';
import { LOCATIONS } from '../data';
import { ActiveTab } from '../types';

interface LocationsSectionProps {
  onBookTable: () => void;
  onExploreMenu: () => void;
}

export default function LocationsSection({ onBookTable, onExploreMenu }: LocationsSectionProps) {
  return (
    <section className="bg-luxe-black py-24 pb-32 border-t border-white/10" id="locations-section">
      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px]">
        
        {/* Dynamic Concept Header */}
        <div className="mb-20 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 space-y-4">
            <h2 className="font-sans text-4xl md:text-6xl font-extrabold uppercase text-white leading-tight">
              FIND YOUR <br />
              <span className="text-primary-red">SANCTUARY</span>
            </h2>
            <p className="font-sans text-base md:text-lg text-gray-300 max-w-xl font-light leading-relaxed">
              Experience the art of Japanese culinary perfection across our carefully curated locations. Each unique chamber is designed to immerse you in a modern, dark luxury aesthetic while honoring centuries of traditional hospitality.
            </p>
          </div>
        </div>

        {/* 1. DOWNTOWN FLAGSHIP - ASYMMETRICAL LEFT IMAGERY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-32">
          {/* Cover image side with decorative overlay */}
          <div className="lg:col-span-7 relative h-[380px] md:h-[520px] overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] group">
            <img
              alt={LOCATIONS[0].name}
              className="w-full h-full object-cover object-center transform group-hover:scale-[1.03] transition-transform duration-1000"
              src={LOCATIONS[0].image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          </div>

          {/* Solid premium panel content side overlays overlapping on desktop */}
          <div className="lg:col-span-5 lg:-ml-16 relative z-10">
            <div className="bg-luxe-charcoal border border-white/20 p-8 lg:p-10 shadow-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 border border-white/10 mb-6">
                <span className="w-2.5 h-2.5 rounded-none bg-primary-red animate-pulse" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-white">
                  FLAGSHIP CHAMPION
                </span>
              </div>

              <h3 className="font-sans text-3xl font-bold uppercase text-white mb-6 tracking-wide">
                {LOCATIONS[0].name}
              </h3>

              {/* Precise details aligned with Lucide icons */}
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary-red snap-start mt-0.5" />
                  <div>
                    <p className="font-sans text-sm text-white font-medium">{LOCATIONS[0].address}</p>
                    <p className="font-sans text-xs text-gray-400">{LOCATIONS[0].city}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-primary-red mt-0.5" />
                  <div className="space-y-0.5">
                    {LOCATIONS[0].hours.map((line, i) => (
                      <p key={i} className="font-sans text-sm text-gray-300 font-light">{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-primary-red mt-0.5" />
                  <p className="font-sans text-sm text-white font-medium">{LOCATIONS[0].phone}</p>
                </div>
              </div>

              {/* Action boundaries */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onBookTable}
                  className="bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase py-4.5 px-8 transition-colors cursor-pointer text-center flex-grow"
                >
                  Book Table
                </button>
                <button
                  onClick={onExploreMenu}
                  className="border border-white/35 hover:border-white text-white font-sans text-xs font-bold uppercase py-4 px-8 transition-all cursor-pointer text-center flex-grow"
                >
                  View Menu
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 2. WESTSIDE LOUNGE - ASYMMETRICAL RIGHT IMAGERY */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Details side sits on first hierarchy for desktop to alternate side pattern */}
          <div className="lg:col-span-5 lg:-mr-16 relative z-10 order-2 lg:order-1">
            <div className="bg-luxe-charcoal border border-white/20 p-8 lg:p-10 shadow-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 px-3.5 py-1.5 border border-white/10 mb-6">
                <Wine className="w-4 h-4 text-primary-red" />
                <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-white">
                  VIP LOUNGE &amp; SAKE BAR
                </span>
              </div>

              <h3 className="font-sans text-3xl font-bold uppercase text-white mb-6 tracking-wide">
                {LOCATIONS[1].name}
              </h3>

              {/* Address detail points */}
              <div className="space-y-5 mb-8">
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-primary-red mt-0.5" />
                  <div>
                    <p className="font-sans text-sm text-white font-medium">{LOCATIONS[1].address}</p>
                    <p className="font-sans text-xs text-gray-400">{LOCATIONS[1].city}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-primary-red mt-0.5" />
                  <div className="space-y-0.5">
                    {LOCATIONS[1].hours.map((line, i) => (
                      <p key={i} className="font-sans text-sm text-gray-300 font-light">{line}</p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-primary-red mt-0.5" />
                  <p className="font-sans text-sm text-white font-medium">{LOCATIONS[1].phone}</p>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={onBookTable}
                  className="bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase py-4.5 px-8 transition-colors cursor-pointer text-center flex-grow"
                >
                  Book Table
                </button>
                <button
                  onClick={onExploreMenu}
                  className="border border-white/35 hover:border-white text-white font-sans text-xs font-bold uppercase py-4 px-8 transition-all cursor-pointer text-center flex-grow"
                >
                  View Menu
                </button>
              </div>
            </div>
          </div>

          {/* Cover image side (placed right on desktop) */}
          <div className="lg:col-span-7 relative h-[380px] md:h-[520px] overflow-hidden border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] group order-1 lg:order-2">
            <img
              alt={LOCATIONS[1].name}
              className="w-full h-full object-cover object-center transform group-hover:scale-[1.03] transition-transform duration-1000"
              src={LOCATIONS[1].image}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
          </div>

        </div>

      </div>
    </section>
  );
}
