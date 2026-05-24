import React, { useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChefHat, Flame, Award, Plus, ArrowLeft, ArrowRight, PlusCircle, Check } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';

interface MenuSectionProps {
  onAddItem: (item: MenuItem) => void;
  addedItemsMap: Record<string, number>;
}

type MenuCategory = 'rolls' | 'nigiri' | 'hot' | 'desserts';

export default function MenuSection({ onAddItem, addedItemsMap }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = React.useState<MenuCategory>('rolls');
  const scrollRef = useRef<HTMLDivElement>(null);

  const categories: { id: MenuCategory; label: string }[] = [
    { id: 'rolls', label: 'Signature Rolls' },
    { id: 'nigiri', label: 'Nigiri & Sashimi' },
    { id: 'hot', label: 'Hot Plates' },
    { id: 'desserts', label: 'Desserts' },
  ];

  // Filter items based on active category
  const activeItems = MENU_ITEMS.filter((item) => item.category === selectedCategory);

  // Separate the featured/premium spotlight item (if any)
  const spotlightItem = activeItems.find((item) => item.isChefChoice) || activeItems[0];
  const secondaryItems = activeItems.filter((item) => item.id !== spotlightItem?.id);

  const handleScroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 360;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="py-24 bg-luxe-black" id="menu-sections">
      {/* Category filters (Sticky Menu Bar) */}
      <div className="bg-luxe-charcoal/80 backdrop-blur-md border-b border-white/10 sticky top-[72px] z-30">
        <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] flex items-center justify-start md:justify-center gap-6 md:gap-10 py-5 overflow-x-auto hide-scrollbar whitespace-nowrap">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  setSelectedCategory(cat.id);
                  // Reset scrollbar position
                  if (scrollRef.current) {
                    scrollRef.current.scroll({ left: 0 });
                  }
                }}
                className={`font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 relative py-1 px-2 ${
                  isActive
                    ? 'text-primary-red scale-105'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {cat.label}
                {isActive && (
                  <span className="absolute bottom-0 left-2 right-2 h-[2px] bg-primary-red" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] mt-16">
        {/* Header containing the selected category description and pagination arrows */}
        <div className="flex justify-between items-end border-b border-white/10 pb-6 mb-12">
          <div>
            <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-white uppercase tracking-wider mb-3">
              {selectedCategory === 'rolls' && (
                <>Signature <span className="text-primary-red">Rolls</span></>
              )}
              {selectedCategory === 'nigiri' && (
                <>Nigiri <span className="text-primary-red">&amp;</span> Sashimi</>
              )}
              {selectedCategory === 'hot' && (
                <>Hot <span className="text-primary-red">Plates</span></>
              )}
              {selectedCategory === 'desserts' && (
                <>Gourmet <span className="text-primary-red">Desserts</span></>
              )}
            </h2>
            <p className="font-sans text-sm md:text-base text-gray-400 max-w-xl font-light">
              {selectedCategory === 'rolls' && 'Innovative fusions and bold flavors, handcrafted with luxurious ingredients.'}
              {selectedCategory === 'nigiri' && 'Freshly sourced from the famous Toyosu Market, Tokyo. Pure expression of sea essence.'}
              {selectedCategory === 'hot' && 'From our charcoal traditional robata grill, cooked to absolute master precision.'}
              {selectedCategory === 'desserts' && 'Exquisite Japanese-influenced sweet conclusions. Pure minimalist craftsmanship.'}
            </p>
          </div>

          {/* Carousel slide controls (Desktop only) */}
          {secondaryItems.length > 0 && (
            <div className="hidden md:flex gap-3">
              <button
                onClick={() => handleScroll('left')}
                className="w-12 h-12 border border-white/10 hover:border-white text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Scroll left"
              >
                <ArrowLeft className="w-5 h-5 text-gray-300" />
              </button>
              <button
                onClick={() => handleScroll('right')}
                className="w-12 h-12 border border-primary-red/30 bg-white/5 hover:border-primary-red text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Scroll right"
              >
                <ArrowRight className="w-5 h-5 text-gray-300 hover:text-primary-red" />
              </button>
            </div>
          )}
        </div>

        {/* 1. FEATURED SPOTLIGHT GRID PRESENTATION */}
        {spotlightItem && (
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlightItem.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-20 bg-luxe-charcoal p-6 lg:p-10 border border-white/5 relative"
            >
              {/* Image Column */}
              <div className="col-span-1 lg:col-span-6 relative">
                {/* Vintage Circular Badge inside a black border, styled exactly like the original template */}
                <div className="absolute top-4 -right-2 bg-luxe-black border border-white/20 w-20 h-20 flex flex-col justify-center items-center text-center z-13">
                  <ChefHat className="w-5 h-5 text-primary-red mb-0.5" />
                  <span className="text-[9px] font-bold tracking-tighter text-white uppercase leading-none">
                    CHEF'S<br />CHOICE
                  </span>
                </div>

                <div className="aspect-[4/3] w-full overflow-hidden border border-white/10">
                  <img
                    alt={spotlightItem.name}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    src={spotlightItem.image}
                  />
                </div>
              </div>

              {/* Text Column */}
              <div className="col-span-1 lg:col-span-6 space-y-5 lg:pl-4">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5">
                  <Award className="w-3.5 h-3.5 text-primary-red" />
                  <span className="text-[10px] font-bold text-gray-300 uppercase tracking-widest">
                    PREMIUM SELECTION
                  </span>
                </div>

                <h3 className="font-sans text-3xl md:text-5xl font-extrabold text-white leading-tight">
                  {spotlightItem.name}
                </h3>

                <div className="text-2xl md:text-3xl font-extrabold text-primary-red font-mono">
                  THB {spotlightItem.price.toLocaleString()}
                </div>

                <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed font-light">
                  {spotlightItem.description}
                </p>

                {/* Add to Order CTA with Sharp-0 bounds and subtle red glow */}
                <div className="pt-4 flex items-center gap-4">
                  <button
                    onClick={() => onAddItem(spotlightItem)}
                    className="group bg-luxe-black hover:bg-white/5 text-white font-sans text-xs font-bold uppercase tracking-[0.2em] px-8 py-4.5 border border-white/20 hover:border-primary-red flex items-center justify-center gap-3 transition-all duration-300 cursor-pointer shadow-[0_0_15px_rgba(230,46,45,0.15)] hover:shadow-[0_0_25px_rgba(230,46,45,0.3)]"
                  >
                    <PlusCircle className="w-4 h-4 text-primary-red group-hover:rotate-90 transition-transform" />
                    <span>ADD TO ORDER</span>
                    {addedItemsMap[spotlightItem.id] > 0 && (
                      <span className="ml-2 bg-primary-red text-white text-[10px] px-1.5 py-0.5 font-bold">
                        {addedItemsMap[spotlightItem.id]}x
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        )}

        {/* 2. OTHER SELECTIONS CAROUSEL */}
        {secondaryItems.length > 0 && (
          <div>
            <h4 className="text-white/40 font-bold uppercase tracking-[0.2em] text-xs mb-8 border-l-2 border-primary-red pl-3">
              Other Selections
            </h4>

            {/* Scrollable Container with Custom scroll padding */}
            <div
              ref={scrollRef}
              className="category-scroll-container flex gap-6 overflow-x-auto hide-scrollbar pb-8 scroll-smooth"
            >
              {secondaryItems.map((item, idx) => {
                const quantity = addedItemsMap[item.id] || 0;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="min-w-[280px] sm:min-w-[340px] max-w-[350px] bg-luxe-charcoal border border-white/10 group cursor-pointer flex-shrink-0 flex flex-col justify-between"
                  >
                    {/* Card Cover image */}
                    <div className="relative h-[240px] w-full overflow-hidden bg-black">
                      <img
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                        src={item.image}
                        onError={(e) => {
                          // Fallback
                          e.currentTarget.src =
                            'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=600';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                      {/* Hot badge or indicator */}
                      {item.isHot && (
                        <div className="absolute top-4 right-4 bg-primary-red text-white text-[9px] font-extrabold px-2.5 py-1 uppercase tracking-widest">
                          <span className="flex items-center gap-1">
                            <Flame className="w-3 h-3 text-white fill-white" />
                            HOT
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Card Content parameters */}
                    <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
                      <div>
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <h4 className="font-sans font-bold text-lg text-white tracking-tight group-hover:text-primary-red transition-colors">
                            {item.name}
                          </h4>
                          <span className="font-mono font-bold text-primary-red text-sm whitespace-nowrap pt-1">
                            THB {item.price}
                          </span>
                        </div>
                        <p className="font-sans text-xs text-gray-400 line-clamp-2 font-light">
                          {item.description}
                        </p>
                      </div>

                      {/* Trigger Add with active counter */}
                      <div className="pt-2 flex justify-between items-center border-t border-white/5">
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">
                          {selectedCategory} selection
                        </span>
                        
                        <button
                          onClick={() => onAddItem(item)}
                          className="w-9 h-9 bg-white text-black hover:bg-primary-red hover:text-white flex items-center justify-center transition-all duration-300 relative"
                          aria-label={`Add ${item.name} to order`}
                        >
                          {quantity > 0 ? (
                            <span className="text-xs font-bold font-mono">{quantity}x</span>
                          ) : (
                            <Plus className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
