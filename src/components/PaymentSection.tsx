import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CreditCard, Lock, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface PaymentSectionProps {
  orderSummary: {
    total: number;
    itemsCount: number;
  } | null;
  onPaymentSuccess: () => void;
  onCancel: () => void;
}

export default function PaymentSection({ orderSummary, onPaymentSuccess, onCancel }: PaymentSectionProps) {
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Mock processing delay
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess();
    }, 1500);
  };

  // Format card number with spaces
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
    setCardNumber(formatted);
  };

  // Format expiry MM/YY
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    if (value.length > 2) {
      value = `${value.slice(0, 2)}/${value.slice(2)}`;
    }
    setExpiry(value);
  };

  return (
    <div className="py-24 px-5 md:px-[64px] max-w-[800px] mx-auto min-h-[70vh] flex flex-col justify-center">
      <div className="mb-12 text-center space-y-4">
        <h2 className="font-serif italic text-4xl text-white">Secure Checkout</h2>
        <div className="w-12 h-[1px] bg-primary-red mx-auto"></div>
        <p className="font-sans text-xs uppercase tracking-widest text-gray-400">
          Complete your payment to finalize the order
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Order Summary Summary Panel */}
        <div className="md:col-span-1 border border-white/10 bg-luxe-charcoal p-6 h-fit space-y-6 order-2 md:order-1">
          <div>
            <h3 className="font-sans font-bold text-sm uppercase tracking-widest text-white border-b border-white/10 pb-3 mb-4">
              Order Details
            </h3>
            <div className="space-y-3 text-xs font-mono text-gray-400">
              <div className="flex justify-between">
                <span>Items</span>
                <span>{orderSummary?.itemsCount || 0}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-sm pt-3 border-t border-white/10">
                <span className="font-sans uppercase tracking-wide">Total to Pay</span>
                <span className="text-primary-red">THB {orderSummary?.total?.toLocaleString() || 0}</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-[10px] text-gray-500 bg-white/5 p-3">
            <Lock className="w-3.5 h-3.5 text-primary-red" />
            <span>Payments are encrypted & secure.</span>
          </div>
        </div>

        {/* Payment Form Panel */}
        <div className="md:col-span-2 border border-primary-red/20 bg-luxe-charcoal p-8 relative order-1 md:order-2">
          {isProcessing ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 z-10 bg-luxe-charcoal/90 backdrop-blur-sm flex flex-col items-center justify-center space-y-4"
            >
              <div className="w-8 h-8 border-2 border-primary-red border-t-transparent rounded-full animate-spin"></div>
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-white animate-pulse">
                Processing Payment...
              </p>
            </motion.div>
          ) : null}

          <form onSubmit={handlePayment} className="space-y-6">
            {/* Cardholder Name */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold" htmlFor="card-name">
                Cardholder Name
              </label>
              <input
                id="card-name"
                type="text"
                required
                placeholder="Name on card"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-luxe-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-primary-red transition-colors placeholder:text-gray-600 font-sans"
              />
            </div>

            {/* Card Number */}
            <div className="space-y-1">
              <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold" htmlFor="card-number">
                Card Number
              </label>
              <div className="relative">
                <input
                  id="card-number"
                  type="text"
                  required
                  placeholder="0000 0000 0000 0000"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  className="w-full bg-luxe-black border border-white/20 text-white px-4 py-3 pl-11 text-sm focus:outline-none focus:border-primary-red transition-colors placeholder:text-gray-600 font-mono tracking-widest"
                />
                <CreditCard className="w-5 h-5 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Expiry & CVC */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold" htmlFor="card-expiry">
                  Expiry Date
                </label>
                <input
                  id="card-expiry"
                  type="text"
                  required
                  placeholder="MM/YY"
                  value={expiry}
                  onChange={handleExpiryChange}
                  className="w-full bg-luxe-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-primary-red transition-colors placeholder:text-gray-600 font-mono tracking-widest"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-[10px] uppercase tracking-wider text-gray-400 font-bold" htmlFor="card-cvc">
                  CVC
                </label>
                <input
                  id="card-cvc"
                  type="text"
                  required
                  maxLength={4}
                  placeholder="123"
                  value={cvc}
                  onChange={(e) => setCvc(e.target.value.replace(/\D/g, ''))}
                  className="w-full bg-luxe-black border border-white/20 text-white px-4 py-3 text-sm focus:outline-none focus:border-primary-red transition-colors placeholder:text-gray-600 font-mono tracking-widest"
                />
              </div>
            </div>

            {/* Submit & Cancel Actions */}
            <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-white/10">
              <button
                type="button"
                onClick={onCancel}
                className="text-xs text-gray-400 hover:text-white uppercase tracking-widest font-bold transition-colors w-full sm:w-auto py-3"
              >
                Cancel & Return
              </button>
              
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full sm:w-auto bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-[0.2em] px-8 py-4 flex justify-center items-center gap-2 group transition-all duration-300 hover:shadow-[0_0_20px_rgba(230,46,45,0.4)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShieldCheck className="w-4 h-4 text-white" />
                <span>Pay THB {orderSummary?.total?.toLocaleString() || 0}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
