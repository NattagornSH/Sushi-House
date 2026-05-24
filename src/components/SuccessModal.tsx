import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Calendar, Users, MapPin, Receipt, FlameKindling, CreditCard, Clock } from 'lucide-react';
import { Reservation } from '../types';

interface SuccessModalProps {
  bookingDetails?: Reservation | null;
  orderSummary?: {
    name: string;
    address: string;
    total: number;
    itemsCount: number;
    etaMinutes: number;
  } | null;
  onClose: () => void;
}

export default function SuccessModal({ bookingDetails, orderSummary, onClose }: SuccessModalProps) {
  if (!bookingDetails && !orderSummary) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Soft elegant backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black z-0 cursor-pointer"
        />

        {/* Sharp Premium Content Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="bg-luxe-charcoal border border-white/20 w-full max-w-lg p-8 md:p-10 relative z-10 text-center shadow-[0_0_50px_rgba(230,46,45,0.25)] rounded-none"
        >
          {/* Circular Checkmark Badge with custom rotate animation */}
          <div className="mx-auto w-16 h-16 bg-primary-red flex items-center justify-center mb-6 animate-checkmark">
            <Check className="w-8 h-8 text-white stroke-[3px]" />
          </div>

          {bookingDetails ? (
            /* --- RESERVATION MODE --- */
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-[10px] text-primary-red uppercase tracking-[0.25em] font-bold block">
                  Sakura Sanctuary Reservation
                </span>
                <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-white uppercase tracking-wider">
                  Booking Confirmed
                </h3>
              </div>

              <p className="font-sans text-xs text-gray-400 font-light max-w-md mx-auto">
                Konbanwa, <span className="font-bold text-white">{bookingDetails.fullName}</span>. Your table is prepared. A confirmation email has been dispatched to <span className="text-white font-medium">{bookingDetails.email}</span>.
              </p>

              {/* Booking Specifications table */}
              <div className="border border-white/10 p-5 divide-y divide-white/15 bg-luxe-black/40 text-left space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400 uppercase tracking-widest text-[9px] font-semibold flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-primary-red" /> Location
                  </span>
                  <span className="text-white font-bold">{bookingDetails.branch}</span>
                </div>

                <div className="flex justify-between items-center text-sm pt-4">
                  <span className="text-gray-400 uppercase tracking-widest text-[9px] font-semibold flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-primary-red" /> Accommodations
                  </span>
                  <span className="text-white font-bold">{bookingDetails.partySize} Guests</span>
                </div>

                <div className="flex justify-between items-center text-sm pt-4">
                  <span className="text-gray-400 uppercase tracking-widest text-[9px] font-semibold flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-primary-red" /> Date &amp; Schedule
                  </span>
                  <span className="text-white font-bold">{bookingDetails.date} @ {bookingDetails.time}</span>
                </div>

                {bookingDetails.requests && (
                  <div className="text-xs pt-4">
                    <span className="text-gray-400 uppercase tracking-widest text-[9px] font-semibold block mb-1">
                      Dietary or Special Requests
                    </span>
                    <p className="text-gray-300 italic font-light">"{bookingDetails.requests}"</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* --- ORDER MODE --- */
            orderSummary && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] text-primary-red uppercase tracking-[0.25em] font-bold block">
                    Gourmet Delivery Order
                  </span>
                  <h3 className="font-sans text-2xl md:text-3xl font-extrabold text-white uppercase tracking-wider">
                    Order Submitted
                  </h3>
                </div>

                <p className="font-sans text-xs text-gray-400 font-light max-w-sm mx-auto">
                  Excellent choice, <span className="font-bold text-white">{orderSummary.name}</span>! Our chefs have started preparing your signature rolls. Your driver will deliver directly to your address.
                </p>

                {/* Delivery details wrapper */}
                <div className="border border-white/10 p-5 divide-y divide-white/15 bg-luxe-black/40 text-left space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-400 uppercase tracking-widest text-[9px] font-semibold flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-primary-red" /> Destination
                    </span>
                    <span className="text-white font-medium text-right max-w-[200px] truncate">{orderSummary.address}</span>
                  </div>

                  <div className="flex justify-between items-center text-sm pt-4">
                    <span className="text-gray-400 uppercase tracking-widest text-[9px] font-semibold flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-primary-red" /> Estimated Delivery
                    </span>
                    <span className="text-white font-bold text-primary-red">{orderSummary.etaMinutes} - {orderSummary.etaMinutes + 10} Mins</span>
                  </div>

                  <div className="flex justify-between items-center text-sm pt-4">
                    <span className="text-gray-400 uppercase tracking-widest text-[9px] font-semibold flex items-center gap-2">
                      <Receipt className="w-3.5 h-3.5 text-primary-red" /> Total Amount Paid
                    </span>
                    <span className="text-white font-extrabold font-mono hover:scale-105 transition-transform">THB {orderSummary.total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            )
          )}

          {/* Dismiss button */}
          <div className="pt-8">
            <button
              onClick={onClose}
              className="w-full bg-white hover:bg-white/10 hover:text-white text-black font-sans text-xs font-bold uppercase tracking-[0.2em] py-4 border border-transparent hover:border-white/30 transition-all cursor-pointer"
            >
              Return To Sanctuary
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
