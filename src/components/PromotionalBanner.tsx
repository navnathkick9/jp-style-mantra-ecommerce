import React from 'react';
import { Sparkles, ArrowRight, Watch, Glasses } from 'lucide-react';

interface PromotionalBannerProps {
  onExploreClick: () => void;
}

export const PromotionalBanner: React.FC<PromotionalBannerProps> = ({ onExploreClick }) => {
  return (
    <section className="py-12 sm:py-16 bg-[#09090b] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#18181f] via-[#1f1a14] to-[#121217] border border-[#d4af37]/30 p-8 sm:p-12 lg:p-16 shadow-2xl">
          
          {/* Subtle Ambient Gold Backing */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Statement */}
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-[#d4af37]/40 text-xs font-semibold text-[#d4af37] tracking-wider uppercase">
                <Sparkles className="w-3.5 h-3.5" />
                Special Store Showcase
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-serif leading-tight">
                Upgrade Your Look.
              </h2>

              <p className="text-base sm:text-lg text-zinc-300 max-w-xl font-light leading-relaxed">
                Discover our latest Watches & Sunglasses collection. Crafted for those who value refined detail, confident posture, and unmatched local store reliability.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  onClick={onExploreClick}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-[#d4af37]/20 group"
                  id="promo-explore-collection-btn"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <span className="text-xs text-zinc-400">Available at Dehu Road Showroom</span>
              </div>
            </div>

            {/* Right Mini Visual Feature Badges */}
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
              <div className="p-4 rounded-xl bg-black/50 backdrop-blur-sm border border-white/10 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                  <Watch className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Precision Timepieces</h4>
                  <p className="text-[11px] text-zinc-400">Steel chronographs & slim mesh</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-black/50 backdrop-blur-sm border border-white/10 flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37]">
                  <Glasses className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Designer Sunglasses</h4>
                  <p className="text-[11px] text-zinc-400">100% UV400 & HD polarized lenses</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
