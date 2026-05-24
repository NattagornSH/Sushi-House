import React from 'react';
import { Compass, Landmark, HeartHandshake, ShieldAlert, Instagram, Youtube, Award } from 'lucide-react';
import { ActiveTab } from '../types';

interface FooterProps {
  onTabChange: (tab: ActiveTab) => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  return (
    <footer className="bg-luxe-black text-white py-16 border-t border-white/20 mt-auto">
      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12">
        
        {/* Brand overview column */}
        <div className="md:col-span-5 space-y-5">
          <h3 className="font-sans text-xl md:text-2xl font-extrabold tracking-widest uppercase">
            SAKURA <span className="text-primary-red">SUSHI HOUSE</span>
          </h3>
          <p className="font-sans text-xs md:text-sm text-gray-400 font-light leading-relaxed max-w-sm">
            A high-end contemporary sake, sashimi, and sushi sanctuary preserving classical Japanese culinary disciplines and white-charcoal Robata mastery.
          </p>
          <div className="flex gap-4 pt-2">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-primary-red hover:bg-white/10 transition-colors" aria-label="Instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-primary-red hover:bg-white/10 transition-colors" aria-label="Youtube">
              <Youtube className="w-4 h-4" />
            </a>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 font-mono text-[9px] text-[#bf0616] tracking-wider uppercase font-extrabold">
              <Award className="w-3.5 h-3.5" /> LUXE Michelin Recommended
            </div>
          </div>
        </div>

        {/* Quick jump navigation column */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-[10px] text-primary-red uppercase tracking-[0.2em] font-extrabold">
            Quick Navigation
          </h4>
          <ul className="space-y-2.5 font-sans text-xs text-gray-400 text-left">
            <li>
              <button onClick={() => onTabChange('home')} className="hover:text-white transition-colors cursor-pointer block">
                Home Sanctuary
              </button>
            </li>
            <li>
              <button onClick={() => onTabChange('menu')} className="hover:text-white transition-colors cursor-pointer block">
                Our Gastronomy Map
              </button>
            </li>
            <li>
              <button onClick={() => onTabChange('locations')} className="hover:text-white transition-colors cursor-pointer block">
                Boutique Locations
              </button>
            </li>
            <li>
              <button onClick={() => onTabChange('book')} className="hover:text-white transition-colors cursor-pointer block">
                Table Reservations
              </button>
            </li>
          </ul>
        </div>

        {/* Authentic details contact column */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="text-[10px] text-primary-red uppercase tracking-[0.2em] font-extrabold">
            Headquarter Registry
          </h4>
          <p className="font-sans text-xs text-gray-300 font-light">
            128 Sakura Street, Downtown, Vancouver BC V6B 2W2
          </p>
          <div className="space-y-1 text-xs text-gray-500 font-mono">
            <p>Reception: +1 (604) 555-1287</p>
            <p>Inquiries: concierge@sakurasushihouse.jp</p>
          </div>
        </div>

      </div>

      {/* Edge border and copyright section with zero round border corners */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-sans text-[10px] text-gray-50 tracking-wider font-light">
          &copy; {new Date().getFullYear()} Sakura Sushi House. All rights reserved.
        </p>
        <p className="font-sans text-[9px] text-gray-500 tracking-widest uppercase font-bold flex items-center gap-1">
          <Compass className="w-3.5 h-3.5 text-primary-red" />
          Omotenashi Hospitality Certified
        </p>
      </div>
    </footer>
  );
}
