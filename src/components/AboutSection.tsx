import React from 'react';
import { Sparkles, ShieldCheck, Heart, Award, ArrowRight } from 'lucide-react';
import { StoreInfo } from '../types';

interface AboutSectionProps {
  storeInfo: StoreInfo;
  onExploreClick: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ storeInfo, onExploreClick }) => {
  return (
    <section id="about" className="py-16 sm:py-24 bg-[#09090b] border-b border-white/5 relative scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left: Lifestyle Imagery Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Large Image */}
              <div className="rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-zinc-900">
                <img 
                  src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80" 
                  alt="J P Style Mantra Curated Accessories"
                  className="w-full h-[380px] sm:h-[440px] object-cover object-center"
                  loading="lazy"
                />
              </div>

              {/* Floating Accent Card */}
              <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-[#16161c]/95 backdrop-blur-md border border-[#d4af37]/30 p-5 rounded-2xl shadow-2xl max-w-[240px] sm:max-w-[260px] space-y-2">
                <div className="flex items-center gap-2 text-[#d4af37]">
                  <Award className="w-5 h-5" />
                  <span className="text-xs font-bold uppercase tracking-wider">Dehu Road Retailer</span>
                </div>
                <p className="text-xs text-zinc-300">
                  Committed to delivering fashionable watches and UV protection eyewear to our local community.
                </p>
              </div>

            </div>
          </div>

          {/* Right: Story & Mission */}
          <div className="lg:col-span-6 space-y-6 text-left">
            
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#18181e] border border-white/10 text-xs text-[#d4af37] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Our Story & Philosophy
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-serif leading-tight">
              Your Style. <br />
              <span className="gold-gradient-text italic font-serif">Your Statement.</span>
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              <p>
                <strong className="text-white font-semibold">J P Style Mantra</strong> brings together stylish watches and sunglasses for customers who want great-looking accessories at attractive prices. Explore our latest collection online or visit our store at Dehu Road.
              </p>
              <p>
                Whether you need a sharp stainless steel timepiece for business attire, a lightweight daily mesh watch, or high-definition polarized sunglasses to shield against road glare, our collection is curated to ensure you look confident without spending a fortune.
              </p>
            </div>

            {/* Core Values Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-3.5 rounded-xl bg-[#121216] border border-white/5 space-y-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#d4af37]"></span>
                  Honest Pricing
                </h4>
                <p className="text-xs text-zinc-400">
                  Every product is priced fairly for maximum value.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#121216] border border-white/5 space-y-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#d4af37]"></span>
                  Personal Service
                </h4>
                <p className="text-xs text-zinc-400">
                  Direct WhatsApp consultation & in-store sizing.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onExploreClick}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs tracking-wide transition-colors border border-white/10"
              >
                <span>Browse Current Collection</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
