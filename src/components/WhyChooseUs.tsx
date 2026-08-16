import React from 'react';
import { 
  Sparkles, 
  Tag, 
  MessageCircle, 
  Store, 
  ShieldCheck, 
  Clock, 
  ArrowUpRight 
} from 'lucide-react';
import { storeFeatures } from '../data/storeData';
import { StoreInfo } from '../types';

interface WhyChooseUsProps {
  storeInfo: StoreInfo;
  onVisitStoreClick: () => void;
  onExploreClick: () => void;
}

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({
  storeInfo,
  onVisitStoreClick,
  onExploreClick,
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Sparkles className="w-6 h-6 text-[#d4af37]" />;
      case 'Tag':
        return <Tag className="w-6 h-6 text-[#d4af37]" />;
      case 'MessageCircle':
        return <MessageCircle className="w-6 h-6 text-emerald-400" />;
      case 'Store':
        return <Store className="w-6 h-6 text-[#d4af37]" />;
      default:
        return <ShieldCheck className="w-6 h-6 text-[#d4af37]" />;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#0d0d11] border-b border-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181e] border border-white/10 text-xs text-[#d4af37] font-semibold uppercase tracking-wider mb-3">
            <Sparkles className="w-3 h-3" />
            The J P Advantage
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-serif">
            Why Choose J P Style Mantra
          </h2>
          <p className="mt-2 text-sm sm:text-base text-zinc-400">
            Bringing metropolitan fashion accessories right to Dehu Road with personalized care and reliable value.
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {storeFeatures.map((feat) => (
            <div
              key={feat.id}
              className="luxury-card p-6 rounded-2xl bg-[#131318] flex flex-col justify-between space-y-4 group"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-black/60 border border-white/10 flex items-center justify-center group-hover:border-[#d4af37]/40 transition-colors shadow-md">
                  {getIcon(feat.icon)}
                </div>

                <div>
                  <p className="text-[11px] font-semibold text-[#d4af37] tracking-wider uppercase">
                    {feat.subtitle}
                  </p>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#d4af37] transition-colors mt-0.5">
                    {feat.title}
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>

              <div className="pt-2 border-t border-white/5">
                {feat.id === 'feat-3' ? (
                  <a
                    href={`https://wa.me/${storeInfo.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
                  >
                    <span>Chat With Store</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : feat.id === 'feat-4' ? (
                  <button
                    onClick={onVisitStoreClick}
                    className="inline-flex items-center gap-1 text-xs text-[#d4af37] hover:underline font-semibold transition-colors"
                  >
                    <span>Store Directions</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                ) : (
                  <button
                    onClick={onExploreClick}
                    className="inline-flex items-center gap-1 text-xs text-zinc-300 hover:text-white font-medium transition-colors"
                  >
                    <span>Explore Products</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
