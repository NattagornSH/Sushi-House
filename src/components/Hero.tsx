import React from 'react';
import { Sparkles, ArrowRight, Compass } from 'lucide-react';
import { ActiveTab } from '../types';

interface HeroProps {
  onExploreClick: () => void;
  onBookClick: () => void;
}

export default function Hero({ onExploreClick, onBookClick }: HeroProps) {
  return (
    <section className="relative w-full min-h-[500px] md:min-h-[640px] flex items-center justify-center overflow-hidden py-16">
      {/* Visual background wrapper */}
      <div className="absolute inset-0 z-0 bg-black">
        <img
          alt="Atmospheric fresh sushi arrangement"
          className="w-full h-full object-cover opacity-35 filter contrast-125 brightness-75 scale-105"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuACWDvwb6rl2cPis_ZM1iyRvoXr3M0MUng9B9-cfkHOoBcwvPKeaGG8BH4Oy1o6FGKgsRKAxTBD-8l9xEZ3DJdeGMyoV1-od_wgjksx78nteqh_zLXH3ufDpYABHaAmyEiU8G_ui2mmGWDYQ7Xbu6H0XpRl1YiAFKCggLOfnaAYmnhjkf27E6Q6L8cmvPgEFPWhs21kyBXCIF1ZnV9H9wNsLRpBNPY6J7uPmg_hnif4gaOGs-bEBr5Sl7EqyCk3HQVTyTn4uJj558M"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-transparent" />
      </div>

      {/* Hero content centered */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-5 md:px-[64px] text-center">
        {/* Subtle decorative selection */}
        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 mb-6">
          <Sparkles className="w-3.5 h-3.5 text-primary-red animate-pulse" />
          <span className="text-[10px] uppercase tracking-[0.2em] text-white font-medium">An Immersive Symphony of Senses</span>
        </div>

        {/* Cinematic Header with Asymmetrical Highlight */}
        <h1 className="font-sans text-4xl md:text-7xl font-extrabold text-white mb-6 uppercase tracking-tighter leading-none">
          THE ART OF <span className="text-primary-red italic font-serif lowercase tracking-normal pl-2 pr-2">sushi</span>
        </h1>

        <p className="font-sans text-base md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          A masterclass in precision, seasonal absolute freshness, and the visceral beauty of classical Japanese cuisine.
        </p>

        {/* Asymmetrical button alignment with no-rounded shape (Sharp-0) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onExploreClick}
            className="w-full sm:w-auto bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-[0.2em] px-8 py-4.5 transition-all duration-300 hover:shadow-[0_0_25px_rgba(230,46,45,0.4)] flex items-center justify-center gap-2 cursor-pointer"
          >
            Explore Menu
            <Compass className="w-4 h-4" />
          </button>
          
          <button
            onClick={onBookClick}
            className="w-full sm:w-auto border-2 border-white hover:bg-white hover:text-black text-white font-sans text-xs font-bold uppercase tracking-[0.2em] px-8 py-4 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
          >
            Order Online
            <ArrowRight className="w-4 h-4 text-primary-red" />
          </button>
        </div>
      </div>
    </section>
  );
}
