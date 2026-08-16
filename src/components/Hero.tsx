import React from 'react';
import { 
  Watch, 
  Glasses, 
  MapPin, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Tag, 
  MessageCircle,
  Eye
} from 'lucide-react';
import { StoreInfo, CategoryType } from '../types';

interface HeroProps {
  storeInfo: StoreInfo;
  onSelectCategory: (category: CategoryType) => void;
  onVisitStoreClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  storeInfo,
  onSelectCategory,
  onVisitStoreClick,
}) => {
  const handleCategory = (category: CategoryType) => {
    onSelectCategory(category);
    const catalog = document.getElementById('collection');
    if (catalog) {
      catalog.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative w-full overflow-hidden bg-[#09090b] pt-6 pb-12 sm:pt-12 sm:pb-20 border-b border-white/5">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-900/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Brand Statement & CTA */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Pill Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#18181e] border border-[#d4af37]/30 text-xs text-zinc-300 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#d4af37] animate-pulse"></span>
              <span className="font-medium tracking-wide text-zinc-200">Dehu Road's Destination For Fashion Accessories</span>
            </div>

            {/* Headline */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white uppercase font-serif leading-[1.1]">
                Timeless Style. <br />
                <span className="gold-gradient-text italic font-serif">Bold Attitude.</span>
              </h1>
              <p className="text-base sm:text-lg text-zinc-400 max-w-xl font-light leading-relaxed">
                Discover stylish watches and sunglasses curated to elevate your everyday look. Premium designs at attractive local prices, available directly at our Dehu Road showroom.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
              <button
                onClick={() => handleCategory('watches')}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#b8860b] hover:from-[#e5c158] hover:to-[#c6951b] text-black font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-[#d4af37]/20 hover:scale-[1.02] active:scale-[0.98]"
                id="hero-shop-watches-btn"
              >
                <Watch className="w-4 h-4 text-black" />
                <span>Shop Watches</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleCategory('sunglasses')}
                className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-[#18181c] hover:bg-[#222228] border border-white/20 hover:border-[#d4af37]/60 text-white font-semibold text-sm tracking-wide transition-all hover:scale-[1.02] active:scale-[0.98]"
                id="hero-shop-sunglasses-btn"
              >
                <Glasses className="w-4 h-4 text-[#d4af37]" />
                <span>Shop Sunglasses</span>
              </button>
            </div>

            {/* Secondary Small Store Visit CTA */}
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 pt-1">
              <button 
                onClick={onVisitStoreClick}
                className="group inline-flex items-center gap-1.5 text-zinc-300 hover:text-[#d4af37] transition-colors py-1 font-medium"
              >
                <MapPin className="w-4 h-4 text-[#d4af37]" />
                <span className="underline underline-offset-4 decoration-zinc-700 group-hover:decoration-[#d4af37]">
                  Visit Our Store – Dehu Road, Maharashtra
                </span>
                <ArrowRight className="w-3 h-3 text-zinc-500 group-hover:translate-x-1 transition-transform" />
              </button>

              <span className="text-zinc-600 hidden sm:inline">•</span>

              <a 
                href={`https://wa.me/${storeInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Direct WhatsApp Inquiries</span>
              </a>
            </div>

            {/* Trust Badges Bar */}
            <div className="pt-4 border-t border-white/10 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span className="text-xs text-zinc-300 font-medium">Latest Designs</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span className="text-xs text-zinc-300 font-medium">Great Prices</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#d4af37] shrink-0" />
                <span className="text-xs text-zinc-300 font-medium">In-Store Collection</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs text-zinc-300 font-medium">WhatsApp Support</span>
              </div>
            </div>

          </div>

          {/* Right Column: Premium Lifestyle Visual Collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Image Card */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-gradient-to-b from-zinc-800/40 to-black shadow-2xl group">
                <img 
                  src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80" 
                  alt="J P Style Mantra Luxury Watch and Accessories Collection"
                  className="w-full h-[380px] sm:h-[450px] object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                {/* Floating Floating Luxury Badge 1 */}
                <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#d4af37]/40 shadow-lg flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span className="text-[11px] font-semibold tracking-wider text-amber-200 uppercase">2026 Collection</span>
                </div>

                {/* Floating Bottom Card Over Image */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#111116]/90 backdrop-blur-md rounded-xl p-4 border border-white/10 shadow-xl flex items-center justify-between">
                  <div className="space-y-0.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#d4af37] font-semibold">Featured Pair</p>
                    <p className="text-sm font-bold text-white">Chronograph & Polarized Aviators</p>
                    <p className="text-xs text-zinc-400">Available in-store at Dehu Road</p>
                  </div>
                  <button
                    onClick={() => handleCategory('all')}
                    className="p-2.5 rounded-lg bg-[#d4af37] text-black hover:bg-[#e5c158] transition-colors"
                    title="View Collection"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Floating Mini Overlay Card */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-[#16161c] border border-white/15 p-3.5 rounded-xl shadow-2xl items-center gap-3 max-w-[220px]">
                <div className="w-10 h-10 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/50 flex items-center justify-center shrink-0">
                  <Glasses className="w-5 h-5 text-[#d4af37]" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">UV400 Polarized</p>
                  <p className="text-[10px] text-zinc-400">Tested eye protection</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
