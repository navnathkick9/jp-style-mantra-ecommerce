import React, { useRef } from 'react';
import { 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  ArrowRight, 
  MessageCircle, 
  Eye,
  Star
} from 'lucide-react';
import { Product, StoreInfo } from '../types';
import { formatCurrency, getWhatsAppEnquiryUrl } from '../utils/helpers';

interface FreshArrivalsCarouselProps {
  products: Product[];
  storeInfo: StoreInfo;
  onOpenProductModal: (product: Product) => void;
  onSeeAllCollection: () => void;
}

export const FreshArrivalsCarousel: React.FC<FreshArrivalsCarouselProps> = ({
  products,
  storeInfo,
  onOpenProductModal,
  onSeeAllCollection,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Filter fresh arrival items or first 6 featured
  const arrivalProducts = products.filter(p => p.newArrival || p.featured).slice(0, 8);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -320 : 320;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section id="fresh-arrivals" className="py-16 sm:py-24 bg-[#0d0d10] border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181e] border border-white/10 text-xs text-[#d4af37] font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              Just Landed in Store
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-serif">
              Fresh Arrivals
            </h2>
            <p className="mt-1 text-sm sm:text-base text-zinc-400">
              The newest timepieces and designer frames newly stocked at Dehu Road.
            </p>
          </div>

          {/* Navigation Controls & See All */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="p-2.5 rounded-full bg-[#18181e] hover:bg-zinc-800 border border-white/10 text-zinc-300 hover:text-white transition-colors"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-2.5 rounded-full bg-[#18181e] hover:bg-zinc-800 border border-white/10 text-zinc-300 hover:text-white transition-colors"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onSeeAllCollection}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-transparent hover:bg-white/5 border border-white/15 text-xs text-[#d4af37] font-semibold transition-all ml-2"
              id="see-all-collection-btn"
            >
              <span>See All Collection</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Horizontal Scrollable Carousel Container */}
        <div 
          ref={scrollContainerRef}
          className="flex items-stretch gap-6 overflow-x-auto pb-4 scrollbar-none snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {arrivalProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => onOpenProductModal(product)}
              className="min-w-[270px] sm:min-w-[300px] max-w-[320px] shrink-0 bg-[#121216] border border-white/10 hover:border-[#d4af37]/50 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 flex flex-col justify-between snap-start"
            >
              {/* Product Visual */}
              <div className="relative aspect-[4/3] bg-[#1a1a20] overflow-hidden">
                <img 
                  src={product.images[0]} 
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded bg-[#d4af37] text-black font-bold text-[10px] uppercase tracking-wider shadow">
                  New Arrival
                </span>

                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/75 backdrop-blur-sm text-[10px] text-zinc-300 border border-white/10 uppercase">
                  {product.category}
                </span>

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-3.5 py-1.5 rounded-lg bg-white text-black font-semibold text-xs flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" />
                    Quick View
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between text-[11px] mb-1">
                    <span className="text-[#d4af37] font-semibold">{product.subCategory}</span>
                    <div className="flex items-center gap-1 text-amber-400">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{product.rating}</span>
                    </div>
                  </div>
                  <h4 className="text-sm font-semibold text-white group-hover:text-[#d4af37] transition-colors line-clamp-1">
                    {product.name}
                  </h4>
                  <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="pt-2 border-t border-white/5 flex items-center justify-between">
                  <div>
                    <span className="text-base font-bold text-white">
                      {formatCurrency(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-zinc-500 line-through ml-1.5">
                        {formatCurrency(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <a
                    href={getWhatsAppEnquiryUrl(storeInfo.whatsapp, product.name, product.price, undefined, product.id)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-400 border border-emerald-500/30 transition-colors"
                    title="Enquire on WhatsApp"
                  >
                    <MessageCircle className="w-4 h-4 fill-emerald-400/20" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
