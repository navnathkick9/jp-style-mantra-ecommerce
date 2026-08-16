import React from 'react';
import { Watch, Glasses, ArrowRight, Sparkles } from 'lucide-react';
import { CategoryType } from '../types';

interface CategoryCardsProps {
  onSelectCategory: (category: CategoryType, subCategory?: string) => void;
}

export const CategoryCards: React.FC<CategoryCardsProps> = ({ onSelectCategory }) => {
  const handleSelect = (category: CategoryType, sub?: string) => {
    onSelectCategory(category, sub);
    const catalogEl = document.getElementById('collection');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="categories" className="py-14 sm:py-20 bg-[#0c0c0f] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181e] border border-white/10 text-xs text-[#d4af37] font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3 h-3" />
            Curated Collections
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-serif">
            Shop By Category
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-400">
            Choose your accessory focus and discover handpicked designs curated for everyday sophistication.
          </p>
        </div>

        {/* 2 Large Visual Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          
          {/* Card 1: Watches */}
          <div className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#18181d] to-[#101014] border border-white/10 hover:border-[#d4af37]/50 transition-all duration-500 shadow-xl flex flex-col justify-between min-h-[420px] sm:min-h-[480px]">
            {/* Background Image with Zoom & Dark Gradient */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=1000&q=80" 
                alt="J P Style Mantra Watches Collection"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
            </div>

            {/* Top Category Tag */}
            <div className="relative z-10 p-6 sm:p-8 flex justify-between items-start">
              <div className="w-12 h-12 rounded-xl bg-black/60 backdrop-blur-md border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] shadow-lg">
                <Watch className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold text-zinc-300 border border-white/10 uppercase tracking-wider">
                Men & Women
              </span>
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 p-6 sm:p-8 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-1">
                  Classic to Contemporary
                </p>
                <h3 className="text-3xl sm:text-4xl font-bold text-white font-serif">
                  WATCHES
                </h3>
                <p className="text-sm text-zinc-300 mt-2 line-clamp-2">
                  From bold steel chronographs to minimalist mesh dress watches. Perfect for daily office, casual weekends, and festive occasions.
                </p>
              </div>

              {/* Sub-chips for quick subcategory navigation */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['Chronograph', 'Stainless Steel', 'Minimal Mesh', 'Men', 'Women'].map((sub) => (
                  <button
                    key={sub}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect('watches', sub);
                    }}
                    className="text-xs px-2.5 py-1 rounded-lg bg-black/50 hover:bg-[#d4af37]/20 border border-white/10 hover:border-[#d4af37]/40 text-zinc-300 hover:text-white transition-colors"
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={() => handleSelect('watches')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-sm tracking-wide transition-all shadow-lg group/btn"
                  id="category-explore-watches-btn"
                >
                  <span>Explore Watches</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Card 2: Sunglasses */}
          <div className="group relative rounded-2xl overflow-hidden bg-gradient-to-b from-[#18181d] to-[#101014] border border-white/10 hover:border-[#d4af37]/50 transition-all duration-500 shadow-xl flex flex-col justify-between min-h-[420px] sm:min-h-[480px]">
            {/* Background Image with Zoom & Dark Gradient */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=1000&q=80" 
                alt="J P Style Mantra Sunglasses Collection"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>
            </div>

            {/* Top Category Tag */}
            <div className="relative z-10 p-6 sm:p-8 flex justify-between items-start">
              <div className="w-12 h-12 rounded-xl bg-black/60 backdrop-blur-md border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] shadow-lg">
                <Glasses className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold text-zinc-300 border border-white/10 uppercase tracking-wider">
                100% UV400 Protection
              </span>
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 p-6 sm:p-8 space-y-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-1">
                  Find Your Signature Look
                </p>
                <h3 className="text-3xl sm:text-4xl font-bold text-white font-serif">
                  SUNGLASSES
                </h3>
                <p className="text-sm text-zinc-300 mt-2 line-clamp-2">
                  Classic aviators, high-definition polarized square frames, vintage cat-eyes, and sleek rimless styles for superior eye protection and style.
                </p>
              </div>

              {/* Sub-chips for quick subcategory navigation */}
              <div className="flex flex-wrap gap-2 pt-1">
                {['Aviator', 'Square Polarized', 'Cat-Eye', 'Hexagonal', 'Sport Wrap'].map((sub) => (
                  <button
                    key={sub}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelect('sunglasses', sub);
                    }}
                    className="text-xs px-2.5 py-1 rounded-lg bg-black/50 hover:bg-[#d4af37]/20 border border-white/10 hover:border-[#d4af37]/40 text-zinc-300 hover:text-white transition-colors"
                  >
                    {sub}
                  </button>
                ))}
              </div>

              {/* Action Button */}
              <div className="pt-2">
                <button
                  onClick={() => handleSelect('sunglasses')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-sm tracking-wide transition-all shadow-lg group/btn"
                  id="category-explore-sunglasses-btn"
                >
                  <span>Explore Sunglasses</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
