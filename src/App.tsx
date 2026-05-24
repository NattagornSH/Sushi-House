import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, CalendarDays, Award, Star, History, Flame, Sparkles } from 'lucide-react';
import { ActiveTab, CartItem, MenuItem, Reservation } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import LocationsSection from './components/LocationsSection';
import ReservationSection from './components/ReservationSection';
import CartDrawer from './components/CartDrawer';
import SuccessModal from './components/SuccessModal';
import PaymentSection from './components/PaymentSection';
import AIConciergeWidget from './components/AIConciergeWidget';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [activeBooking, setActiveBooking] = useState<Reservation | null>(null);
  const [activeOrder, setActiveOrder] = useState<{
    name: string;
    address: string;
    total: number;
    itemsCount: number;
    etaMinutes: number;
  } | null>(null);
  const [pendingOrder, setPendingOrder] = useState<{
    name: string;
    address: string;
    total: number;
    itemsCount: number;
    etaMinutes: number;
  } | null>(null);

  // Quick lookup dictionary for item quantities
  const addedItemsMap = cartItems.reduce((acc, item) => {
    acc[item.menuItem.id] = item.quantity;
    return acc;
  }, {} as Record<string, number>);

  const handleAddItem = (item: MenuItem) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((ci) => ci.menuItem.id === item.id);
      if (existing) {
        return prevItems.map((ci) =>
          ci.menuItem.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prevItems, { menuItem: item, quantity: 1 }];
    });
    // Open cart automatically when an item is added to provide immediate, delightful visual response
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(itemId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((ci) => (ci.menuItem.id === itemId ? { ...ci, quantity } : ci))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCartItems((prevItems) => prevItems.filter((ci) => ci.menuItem.id !== itemId));
  };

  const handleBookingSuccess = (details: Reservation) => {
    setActiveBooking(details);
    setActiveOrder(null); // Clear other modal type if open
  };

  const handleProceedToPayment = (orderSummary: {
    name: string;
    address: string;
    total: number;
    itemsCount: number;
    etaMinutes: number;
  }) => {
    setIsCartOpen(false);
    setPendingOrder(orderSummary);
    setActiveTab('payment');
  };

  const handlePaymentSuccess = () => {
    if (pendingOrder) {
      setCartItems([]); // Flush active order cart on completion
      setActiveOrder(pendingOrder);
      setPendingOrder(null);
      setActiveBooking(null); // Clear other modal type if open
    }
  };

  const handlePaymentCancel = () => {
    setPendingOrder(null);
    setIsCartOpen(true);
    setActiveTab('menu');
  };

  const handleDismissModal = () => {
    setActiveBooking(null);
    setActiveOrder(null);
  };

  return (
    <div className="flex flex-col min-h-screen bg-luxe-black text-white font-sans selection:bg-primary-red selection:text-white">
      
      {/* Top sticky Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onCartClick={() => setIsCartOpen(!isCartOpen)}
      />

      <main className="flex-grow">
        <AnimatePresence mode="wait">
          {/* 1. HOME SCREEN VIEW */}
          {activeTab === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-0"
            >
              <Hero
                onExploreClick={() => setActiveTab('menu')}
                onBookClick={() => setIsCartOpen(true)}
              />

              {/* Decorative culinary prestige highlights */}
              <section className="bg-luxe-charcoal py-24 border-t border-white/10 relative">
                <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left branding call with decorative quote */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="inline-flex items-center gap-1.5 font-mono text-[9px] text-[#bf0616] tracking-widest uppercase font-extrabold border border-primary-red/20 px-3.5 py-1.5">
                      <Star className="w-3 h-3 fill-primary-red text-primary-red animate-spin-slow" />
                      Our Heritage
                    </div>
                    <blockquote className="font-serif italic text-2xl md:text-3.5xl text-white font-medium leading-snug">
                      "To craft sushi is to negotiate with nature, honoring the water, temp, and grain."
                    </blockquote>
                    <p className="font-sans text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                      At Sakura Sushi House, we believe in radical culinary integrity. Our sushi rice is hand-folded in imported cypress wooden hangiri tubs, seasoned with premium seasoned red vinegar, and each raw morsel is served at exact body temperature.
                    </p>
                  </div>

                  {/* Right teaser visual showcase */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Visual box 1 */}
                    <div className="border border-white/10 p-5 bg-luxe-black text-left space-y-3">
                      <Award className="w-7 h-7 text-primary-red" />
                      <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-white">Toyosu Excellence</h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        Seasonal raw cuts and pristine catches are selected at Tokyo dawn and air-expressed to our kitchen within 24 hours.
                      </p>
                    </div>

                    {/* Visual box 2 */}
                    <div className="border border-white/10 p-5 bg-luxe-black text-left space-y-3">
                      <Flame className="w-7 h-7 text-primary-red" />
                      <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-white">Binchotan Coals</h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        Our premium robata skewers are seared exclusively over imported white oak wood coals to preserve earthy smokiness.
                      </p>
                    </div>

                    {/* Visual box 3 */}
                    <div className="border border-white/10 p-5 bg-luxe-black text-left space-y-3">
                      <History className="w-7 h-7 text-primary-red" />
                      <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-white">Traditional Seeding</h4>
                      <p className="text-xs text-gray-500 font-light leading-relaxed">
                        Generations of master secrets blended into modern high-end flavor palettes to host your high-stakes dining events.
                      </p>
                    </div>

                    {/* Visual box 4 - booking hook */}
                    <div className="border border-primary-red/30 p-5 bg-primary-red/5 text-left flex flex-col justify-between">
                      <div className="space-y-2">
                        <Sparkles className="w-7 h-7 text-primary-red" />
                        <h4 className="font-sans font-bold text-sm uppercase tracking-wider text-white">Omakase Experience</h4>
                        <p className="text-xs text-gray-400 font-light leading-relaxed">
                          Secure your front-row counter seat to witness master culinary action with our bespoke reservation workflow.
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveTab('book')}
                        className="text-[10px] text-primary-red font-bold uppercase tracking-widest flex items-center gap-1.5 pt-4 hover:underline cursor-pointer text-left"
                      >
                        Book Counter Seat &rarr;
                      </button>
                    </div>
                  </div>

                </div>
              </section>

              {/* Embedded Locations bento grid preview directly inside Home */}
              <LocationsSection
                onBookTable={() => setActiveTab('book')}
                onExploreMenu={() => setActiveTab('menu')}
              />
            </motion.div>
          )}

          {/* 2. CHOSEN CULINARY MENU SCREEN */}
          {activeTab === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <MenuSection
                onAddItem={handleAddItem}
                addedItemsMap={addedItemsMap}
              />
            </motion.div>
          )}

          {/* 3. LOCATIONS INFO VIEW SCREEN */}
          {activeTab === 'locations' && (
            <motion.div
              key="locations"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <LocationsSection
                onBookTable={() => setActiveTab('book')}
                onExploreMenu={() => setActiveTab('menu')}
              />
            </motion.div>
          )}

          {/* 4. EXECUTIVE RESERVATIONS BOOKING VIEW */}
          {activeTab === 'book' && (
            <motion.div
              key="book"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <ReservationSection onSuccess={handleBookingSuccess} />
            </motion.div>
          )}

          {/* 5. PAYMENT VIEW */}
          {activeTab === 'payment' && (
            <motion.div
              key="payment"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            >
              <PaymentSection 
                orderSummary={pendingOrder} 
                onPaymentSuccess={handlePaymentSuccess} 
                onCancel={handlePaymentCancel} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Floating AI Concierge Chatbox trigger */}
      <AIConciergeWidget />

      {/* Slide drawer shopping order list panel */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onProceedToPayment={handleProceedToPayment}
      />

      {/* Successful transactions overlay panel */}
      <SuccessModal
        bookingDetails={activeBooking}
        orderSummary={activeOrder}
        onClose={handleDismissModal}
      />

      {/* Fine-designed Footer */}
      <Footer onTabChange={setActiveTab} />
    </div>
  );
}
