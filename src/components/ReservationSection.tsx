import React, { useState, useEffect } from 'react';
import { Calendar, Users, Clock, Send, ShieldAlert, Compass } from 'lucide-react';
import { Reservation } from '../types';

interface ReservationSectionProps {
  onSuccess: (details: Reservation) => void;
}

export default function ReservationSection({ onSuccess }: ReservationSectionProps) {
  const [branch, setBranch] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [requests, setRequests] = useState('');

  // Automatically configure the minimum available booking date to be today
  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const dateInput = document.getElementById('date-picker');
    if (dateInput) {
      dateInput.setAttribute('min', today);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!branch || !date || !time || !fullName || !email || !phone) {
      return;
    }

    const payload: Reservation = {
      branch,
      partySize: parseInt(partySize),
      date,
      time,
      fullName,
      email,
      phone,
      requests,
    };

    onSuccess(payload);
  };

  return (
    <section className="min-h-[500px] w-full bg-luxe-black" id="reservation-canvas">
      <div className="flex flex-col lg:flex-row min-h-[90vh]">
        
        {/* LEFT: Atmospheric Visual Context Hero Side Panel */}
        <div className="lg:w-1/2 relative flex flex-col justify-end p-8 md:p-16 lg:p-24 overflow-hidden min-h-[420px] lg:min-h-full">
          <div className="absolute inset-0 z-0 bg-black">
            <img
              alt="Intimate candlelit Japanese sushi bar experience"
              className="w-full h-full object-cover opacity-50 mix-blend-luminosity hover:opacity-75 transition-opacity duration-1000 scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbBkiehkgAwM4kTmFVdo9c0SayGkpDIr17kLpBKI85hf1RUD8PjD0z0ZPG6hZMSMykx6Xhisluk5I61R0tsYT_Izw34kVzgDXILG2KzUojkEfwQnjfXLmJW6wLZFc9alP1YuTR0FgFVy4pkNniYAB2lSCIG4e4CsNjVS12VMSKpGtvAfhcXFaAGxM6YuMdPgKArExRUiEFPae9Io-gRneTOG1qZHKElIiQ9P6tnVs8pkWpuNgKmyjIPqXZsmDpK8GgVHlw7k7I8A0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxe-black via-luxe-black/30 to-transparent" />
          </div>

          <div className="relative z-10 max-w-lg space-y-6">
            <div className="inline-flex items-center gap-4">
              <span className="h-0.5 w-12 bg-primary-red" />
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-primary-red">
                Reserve Your Journey
              </span>
            </div>

            <h2 className="font-sans text-4xl md:text-6xl font-extrabold text-white uppercase tracking-tighter leading-none mb-4">
              An Artful <br />
              <span className="text-primary-red italic font-serif lowercase tracking-normal pr-2">dining</span> Experience
            </h2>

            <p className="font-sans text-sm md:text-base text-gray-300 font-light leading-relaxed">
              Step into our contemporary sanctuary. Let our award-winning master chefs guide your senses through a curated, intimate tasting of the ocean's finest offerings inside a moody, secluded atmosphere.
            </p>

            <div className="pt-4 flex items-center gap-3 text-gray-400">
              <span className="w-2.5 h-2.5 bg-primary-red animate-pulse" />
              <span className="font-sans text-xs tracking-wider uppercase">
                Omakase &amp; Premium A La Carte available.
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Sophisticated Boutique Reservation booking form */}
        <div className="lg:w-1/2 flex items-center justify-center p-6 md:p-12 lg:p-20 bg-luxe-black border-l border-white/5">
          <div className="w-full max-w-xl">
            <form onSubmit={handleSubmit} className="space-y-16">
              
              {/* STEP 1: LOGISTICS DETAILS */}
              <div className="relative pl-8 border-l border-white/20">
                {/* Dot progression helper */}
                <div className="absolute -left-1.5 top-1.5 w-3.5 h-3.5 bg-primary-red border-2 border-luxe-black" />
                
                <h3 className="font-sans text-xl md:text-2xl font-bold text-white tracking-wide uppercase mb-8">
                  The Details
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                  {/* Select Branch input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="branch-select">
                      Select Branch
                    </label>
                    <select
                      id="branch-select"
                      required
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      className="premium-input w-full cursor-pointer"
                    >
                      <option disabled value="">Choose location...</option>
                      <option value="Downtown Vancouver">Downtown (Flagship)</option>
                      <option value="Westside Lounge">Westside (Sake Lounge)</option>
                      <option value="Richmond Centre">Richmond Centre</option>
                      <option value="Metrotown">Metrotown</option>
                    </select>
                  </div>

                  {/* Party Size input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="size-select">
                      Party Size
                    </label>
                    <select
                      id="size-select"
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="premium-input w-full cursor-pointer"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                      <option value="5">5 Guests</option>
                      <option value="6">6 Guests</option>
                      <option value="8">8 Guests (Omakase Room)</option>
                    </select>
                  </div>

                  {/* Date picker */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="date-picker">
                      Date
                    </label>
                    <input
                      id="date-picker"
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="premium-input w-full cursor-pointer"
                    />
                  </div>

                  {/* Time slot selector picker */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="time-picker">
                      Time
                    </label>
                    <select
                      id="time-picker"
                      required
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="premium-input w-full cursor-pointer"
                    >
                      <option disabled value="">Select time slot...</option>
                      <option value="11:30 AM">11:30 AM (Lunch)</option>
                      <option value="12:30 PM">12:30 PM (Lunch)</option>
                      <option value="1:30 PM">1:30 PM (Lunch)</option>
                      <option value="5:30 PM">5:30 PM (Sunset Chef Counter)</option>
                      <option value="6:30 PM">6:30 PM (Dinner Rush)</option>
                      <option value="7:30 PM">7:30 PM (Prime Hour)</option>
                      <option value="8:30 PM">8:30 PM (Late Dinner)</option>
                      <option value="9:30 PM">9:30 PM (Night Lounge)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* STEP 2: PERSONAL INFORMATION */}
              <div className="relative pl-8 border-l border-white/20">
                {/* Dot progression helper */}
                <div className="absolute -left-1.5 top-1.5 w-3.5 h-3.5 bg-gray-400 border-2 border-luxe-black" />

                <h3 className="font-sans text-xl md:text-2xl font-bold text-white tracking-wide uppercase mb-8">
                  Your Information
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
                  {/* Full Name input */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="fullname">
                      Full Name
                    </label>
                    <input
                      id="fullname"
                      type="text"
                      required
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="premium-input w-full"
                    />
                  </div>

                  {/* Email input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="email">
                      Email Address
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="premium-input w-full"
                    />
                  </div>

                  {/* Phone input */}
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="phone">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="premium-input w-full"
                    />
                  </div>

                  {/* Special Requests textarea option */}
                  <div className="space-y-2 md:col-span-2">
                    <label className="block text-[10px] uppercase text-white font-medium tracking-[0.15em]" htmlFor="requests">
                      Special Requests <span className="text-gray-400 lowercase italic">(Optional)</span>
                    </label>
                    <textarea
                      id="requests"
                      rows={1}
                      placeholder="Dietary restrictions, allergies, anniversary notes, etc."
                      value={requests}
                      onChange={(e) => setRequests(e.target.value)}
                      className="premium-input w-full resize-none h-[42px]"
                    />
                  </div>
                </div>
              </div>

              {/* ACTION CALL CONFIRM BUTTON */}
              <div className="pt-4 pl-8 relative">
                <button
                  type="submit"
                  className="w-full bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-[0.2em] py-5 transition-all duration-300 flex items-center justify-center gap-4 group relative overflow-hidden cursor-pointer"
                >
                  <span className="relative z-10 font-bold">Confirm Reservation</span>
                  <Send className="w-4 h-4 text-white relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
                </button>
                <div className="flex items-center justify-center gap-2 mt-4 text-gray-500 font-mono text-[9px] uppercase tracking-wider">
                  <ShieldAlert className="w-3.5 h-3.5 text-primary-red" />
                  <span>By booking, you agree to our 24-hr table cancellation policy.</span>
                </div>
              </div>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
}
