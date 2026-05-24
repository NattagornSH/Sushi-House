import React, { useState } from 'react';
import { Menu, X, ShoppingBag, CalendarRange } from 'lucide-react';
import { ActiveTab } from '../types';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ activeTab, setActiveTab, cartCount, onCartClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: { id: ActiveTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'locations', label: 'Locations' },
    { id: 'book', label: 'Book table' },
  ];

  const handleNavClick = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setIsOpen(false);
  };

  return (
    <nav className="bg-luxe-black w-full top-0 sticky z-50 border-b border-white/20">
      <div className="flex justify-between items-center w-full px-5 md:px-[64px] py-4 max-w-[1280px] mx-auto">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="font-sans text-xl md:text-2xl font-extrabold text-white tracking-widest uppercase text-left hover:opacity-90 transition-opacity"
        >
          SAKURA <span className="text-primary-red">SUSHI HOUSE</span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-sm uppercase tracking-widest px-4 py-2 transition-all duration-300 relative ${
                  isActive
                    ? 'text-primary-red font-bold'
                    : 'text-gray-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-primary-red" />
                )}
              </button>
            );
          })}
        </div>

        {/* Secondary Actions (Cart & CTA) */}
        <div className="flex items-center gap-3">
          {/* Cart Icon Trigger */}
          <button
            onClick={onCartClick}
            className="relative p-2.5 bg-luxe-charcoal hover:bg-white/10 text-white transition-all duration-200 border border-white/10 group cursor-pointer"
            aria-label="Toggle Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-105 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary-red text-white font-sans text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-none border border-black animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* Book Now (Desktop) */}
          <button
            onClick={() => handleNavClick('book')}
            className="hidden md:flex items-center gap-2 bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-widest px-6 py-3.5 transition-all duration-300 hover:shadow-[0_0_20px_rgba(230,46,45,0.4)]"
          >
            <CalendarRange className="w-4 h-4" />
            Book Table
          </button>

          {/* Mobile Hamburguer Hamburger Trigger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden bg-luxe-black border-t border-white/10 px-5 py-6 space-y-3 animate-fade-in">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left font-sans text-sm uppercase tracking-widest py-3 px-3 transition-colors ${
                  isActive
                    ? 'text-primary-red bg-white/5 border-l-4 border-primary-red pl-2'
                    : 'text-gray-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            onClick={() => handleNavClick('book')}
            className="w-full text-center bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-widest py-4 transition-colors"
          >
            Book Table
          </button>
        </div>
      )}
    </nav>
  );
}
