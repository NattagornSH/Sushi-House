import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, ShoppingBag, Send, AlertCircle, Sparkles } from 'lucide-react';
import { CartItem, MenuItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onProceedToPayment: (details: {
    name: string;
    address: string;
    total: number;
    itemsCount: number;
    etaMinutes: number;
  }) => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToPayment,
}: CartDrawerProps) {
  const [deliveryName, setDeliveryName] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryPhone, setDeliveryPhone] = useState('');
  const [showError, setShowError] = useState(false);

  // Compute values
  const subtotal = cartItems.reduce((acc, item) => acc + item.menuItem.price * item.quantity, 0);
  const vat = Math.round(subtotal * 0.07);
  const serviceCharge = Math.round(subtotal * 0.1);
  const grandTotal = subtotal > 0 ? subtotal + vat + serviceCharge : 0;
  const itemsCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!deliveryName.trim() || !deliveryAddress.trim() || !deliveryPhone.trim()) {
      setShowError(true);
      return;
    }

    setShowError(false);

    // Build the success payload
    onProceedToPayment({
      name: deliveryName,
      address: deliveryAddress,
      total: grandTotal,
      itemsCount,
      etaMinutes: 35 + Math.floor(Math.random() * 15), // Random delivery estimate
    });

    // Reset customer values
    setDeliveryName('');
    setDeliveryAddress('');
    setDeliveryPhone('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Blur elegant backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black cursor-pointer"
          />

          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
            {/* Slideout Frame */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="w-screen max-w-md bg-luxe-charcoal border-l border-white/10 flex flex-col justify-between shadow-2xl relative"
            >
              {/* Header */}
              <div className="p-6 border-b border-white/10 flex justify-between items-center bg-luxe-black">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-primary-red" />
                  <span className="font-sans font-extrabold text-white uppercase tracking-wider">
                    Your Order <span className="text-primary-red">({itemsCount})</span>
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 px-2.5 text-gray-400 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 cursor-pointer"
                  aria-label="Close drawer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Central Scroll Column */}
              <div className="flex-grow overflow-y-auto p-6 space-y-8 custom-scrollbar">
                {cartItems.length === 0 ? (
                  /* --- EMPTY STATE --- */
                  <div className="h-[250px] flex flex-col items-center justify-center text-center space-y-4">
                    <div className="p-4 bg-white/5 border border-white/10 text-gray-500">
                      <ShoppingBag className="w-10 h-10 stroke-[1.5px]" />
                    </div>
                    <div>
                      <p className="font-sans text-sm text-gray-300 font-semibold uppercase tracking-widest">
                        Your plate is empty
                      </p>
                      <p className="text-xs text-gray-500 font-light mt-1">
                        Return to the menu map to add premium selections.
                      </p>
                    </div>
                  </div>
                ) : (
                  /* --- LIST OF CART ITEMS --- */
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.menuItem.id}
                        className="flex items-center gap-4 p-4 border border-white/5 bg-luxe-black/30"
                      >
                        {/* Thumbnail */}
                        <div className="w-16 h-16 bg-black border border-white/10 overflow-hidden flex-shrink-0">
                          <img
                            alt={item.menuItem.name}
                            className="w-full h-full object-cover"
                            src={item.menuItem.image}
                          />
                        </div>

                        {/* Title and price params */}
                        <div className="flex-grow space-y-1 min-w-0">
                          <h4 className="font-sans font-bold text-sm text-white tracking-tight truncate leading-none">
                            {item.menuItem.name}
                          </h4>
                          <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">
                            THB {item.menuItem.price} / item
                          </span>
                        </div>

                        {/* Quantity Counter triggers */}
                        <div className="flex items-center gap-2 border border-white/10 px-1 bg-luxe-black">
                          <button
                            onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity - 1)}
                            className="p-1.5 hover:text-primary-red transition-colors text-white hover:bg-white/5 cursor-pointer"
                            aria-label="Decrement quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="font-mono text-xs w-5 text-center text-white font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.menuItem.id, item.quantity + 1)}
                            className="p-1.5 hover:text-primary-red transition-colors text-white hover:bg-white/5 cursor-pointer"
                            aria-label="Increment quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Trash delete icon */}
                        <button
                          onClick={() => onRemoveItem(item.menuItem.id)}
                          className="p-2 text-gray-500 hover:text-primary-red transition-colors hover:bg-white/5 cursor-pointer"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* --- CUSTOMER DELIVERY INPUT FORM --- */}
                {cartItems.length > 0 && (
                  <form onSubmit={handleCheckoutSubmit} className="space-y-6 pt-6 border-t border-white/10">
                    <h4 className="font-sans text-xs font-bold text-white uppercase tracking-[0.2em] border-l-2 border-primary-red pl-2 mb-4">
                      Delivery Details
                    </h4>

                    {showError && (
                      <div className="bg-red-950/40 border border-red-500/30 p-3 flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-primary-red mt-0.5 flex-shrink-0" />
                        <span className="font-sans text-xs text-red-300">
                          Please fulfill your Name, Address and Phone to complete checkout.
                        </span>
                      </div>
                    )}

                    <div className="space-y-4">
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-medium" htmlFor="delivery-name">
                          Receiver Full Name
                        </label>
                        <input
                          id="delivery-name"
                          type="text"
                          required
                          placeholder="Your Name"
                          value={deliveryName}
                          onChange={(e) => setDeliveryName(e.target.value)}
                          className="premium-input w-full text-xs"
                        />
                      </div>

                      {/* Dropoff address input */}
                      <div className="space-y-1">
                        <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-medium" htmlFor="delivery-address">
                          Delivery Address &amp; Suite / Room
                        </label>
                        <input
                          id="delivery-address"
                          type="text"
                          required
                          placeholder="128 Sakura Street Suite 4B..."
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          className="premium-input w-full text-xs"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1">
                        <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-medium" htmlFor="delivery-phone">
                          Contact Phone
                        </label>
                        <input
                          id="delivery-phone"
                          type="tel"
                          required
                          placeholder="+1 (555) 123-4567"
                          value={deliveryPhone}
                          onChange={(e) => setDeliveryPhone(e.target.value)}
                          className="premium-input w-full text-xs"
                        />
                      </div>
                    </div>

                    {/* Submit layout wrapper inside form to let enter click trigger it */}
                    <button type="submit" className="hidden" aria-hidden="true" />
                  </form>
                )}
              </div>

              {/* Footer Total Bill Breakdowns and CTA button */}
              {cartItems.length > 0 && (
                <div className="p-6 bg-luxe-black border-t border-white/10 space-y-6">
                  {/* Detailed pricing lines */}
                  <div className="space-y-2 text-xs font-mono">
                    <div className="flex justify-between text-gray-400">
                      <span>Subtotal</span>
                      <span>THB {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>VAT (7%)</span>
                      <span>THB {vat.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-gray-400">
                      <span>Service Charge (10%)</span>
                      <span>THB {serviceCharge.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-white font-bold text-sm pt-2 border-t border-white/10">
                      <span className="uppercase font-sans tracking-wide">Grand Total</span>
                      <span className="text-primary-red">THB {grandTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Submission Trigger CTA */}
                  <button
                    onClick={handleCheckoutSubmit}
                    className="w-full bg-primary-red hover:bg-red-700 text-white font-sans text-xs font-bold uppercase tracking-[0.2em] py-4.5 flex justify-center items-center gap-2 group transition-all duration-300 hover:shadow-[0_0_20px_rgba(230,46,45,0.4)] cursor-pointer"
                  >
                    <span>PROCEED TO PAYMENT</span>
                    <Send className="w-4 h-4 text-white group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
