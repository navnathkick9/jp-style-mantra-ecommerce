import React, { useState } from 'react';
import { 
  Eye, 
  MessageCircle, 
  ShoppingBag, 
  Star, 
  Check, 
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { Product, StoreInfo } from '../types';
import { formatCurrency, getWhatsAppEnquiryUrl } from '../utils/helpers';

interface ProductCardProps {
  product: Product;
  storeInfo: StoreInfo;
  onOpenDetails: (product: Product) => void;
  onAddToEnquiry: (product: Product) => void;
  isInEnquiryBag: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  storeInfo,
  onOpenDetails,
  onAddToEnquiry,
  isInEnquiryBag,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleWhatsAppEnquiry = (e: React.MouseEvent) => {
    e.stopPropagation();
    const url = getWhatsAppEnquiryUrl(
      storeInfo.whatsapp,
      product.name,
      product.price,
      product.variants[0]?.name,
      product.id
    );
    window.open(url, '_blank');
  };

  const handleAddEnquiry = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToEnquiry(product);
  };

  return (
    <div 
      className="luxury-card rounded-2xl overflow-hidden flex flex-col justify-between group cursor-pointer relative"
      onClick={() => onOpenDetails(product)}
      onMouseEnter={() => {
        setIsHovered(true);
        if (product.images.length > 1) {
          setActiveImageIndex(1);
        }
      }}
      onMouseLeave={() => {
        setIsHovered(false);
        setActiveImageIndex(0);
      }}
      id={`product-card-${product.id}`}
    >
      {/* Top Image Container */}
      <div className="relative w-full aspect-[4/3] bg-[#16161b] overflow-hidden">
        {/* Product Image */}
        <img 
          src={product.images[activeImageIndex] || product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Subtle Vignette Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-black/30 pointer-events-none"></div>

        {/* Badges Top Left & Right */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {product.badge && (
            <span className="px-2.5 py-1 rounded-md bg-[#d4af37] text-black font-bold text-[10px] uppercase tracking-wider shadow-md">
              {product.badge}
            </span>
          )}
          {discountPercent > 0 && (
            <span className="px-2 py-0.5 rounded-md bg-rose-600/90 text-white font-bold text-[10px] tracking-wide shadow-md">
              Save {discountPercent}%
            </span>
          )}
        </div>

        {/* Gender / Sub-category badge top right */}
        <div className="absolute top-3 right-3 z-10">
          <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-sm border border-white/10 text-zinc-300 text-[10px] font-medium uppercase tracking-wider">
            {product.gender === 'unisex' ? 'Unisex' : `${product.gender}'s`} • {product.subCategory}
          </span>
        </div>

        {/* Quick View Button Hover Overlay (Desktop) */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center gap-2 p-4 z-20">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(product);
            }}
            className="px-4 py-2 rounded-xl bg-white/90 hover:bg-white text-black font-semibold text-xs flex items-center gap-1.5 shadow-xl transition-transform active:scale-95"
            title="View Details"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Details</span>
          </button>
        </div>

        {/* In-Stock Indicator Pill */}
        <div className="absolute bottom-2.5 left-3 z-10 flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-black/70 backdrop-blur-sm border border-white/5 text-[10px] text-zinc-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>In-Stock at Dehu Road</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3.5 bg-[#111115]">
        
        {/* Title & Ratings */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold text-[#d4af37] tracking-wider uppercase">
              {product.category === 'watches' ? 'Watch' : 'Eyewear'}
            </span>
            <div className="flex items-center gap-1 text-[11px] text-amber-400">
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-zinc-200">{product.rating}</span>
              <span className="text-zinc-500">({product.reviewsCount})</span>
            </div>
          </div>

          <h3 className="text-base font-semibold text-white group-hover:text-[#d4af37] transition-colors line-clamp-1">
            {product.name}
          </h3>

          <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
            {product.shortDescription}
          </p>
        </div>

        {/* Color variants preview dots */}
        {product.variants.length > 0 && (
          <div className="flex items-center gap-1.5 pt-1">
            <span className="text-[10px] text-zinc-500 mr-1">Finishes:</span>
            {product.variants.map((v, i) => (
              <span 
                key={i} 
                className="w-3.5 h-3.5 rounded-full border border-white/20 shadow-sm"
                style={{ backgroundColor: v.hex }}
                title={v.name}
              />
            ))}
          </div>
        )}

        {/* Price & Action Strip */}
        <div className="pt-2 border-t border-white/5 space-y-3">
          <div className="flex items-baseline justify-between">
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-bold text-white tracking-tight">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-zinc-500 line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-zinc-400">Direct Store Price</span>
          </div>

          {/* Buttons: WhatsApp Enquiry & Add to Bag */}
          <div className="grid grid-cols-12 gap-2">
            <button
              onClick={handleWhatsAppEnquiry}
              className="col-span-8 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 hover:text-emerald-200 text-xs font-semibold tracking-wide transition-all shadow-sm active:scale-95"
              title="Chat on WhatsApp about this item"
              id={`whatsapp-enquire-${product.id}`}
            >
              <MessageCircle className="w-3.5 h-3.5 fill-emerald-400/20 text-emerald-400" />
              <span>Enquire on WhatsApp</span>
            </button>

            <button
              onClick={handleAddEnquiry}
              className={`col-span-4 flex items-center justify-center gap-1 py-2.5 px-2 rounded-xl text-xs font-semibold transition-all border ${
                isInEnquiryBag 
                  ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]' 
                  : 'bg-zinc-800/80 hover:bg-zinc-700/80 border-white/10 text-zinc-200 hover:text-white'
              }`}
              title={isInEnquiryBag ? 'Added to Enquiry Bag' : 'Add to Enquiry Bag'}
            >
              {isInEnquiryBag ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span className="text-[11px]">Saved</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span className="text-[11px]">+ Bag</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
