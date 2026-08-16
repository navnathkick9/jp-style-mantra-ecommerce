import React, { useState } from 'react';
import { 
  X, 
  MessageCircle, 
  MapPin, 
  Check, 
  ShoppingBag, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  Clock, 
  ArrowRight,
  Eye,
  Store
} from 'lucide-react';
import { Product, StoreInfo, ProductVariant } from '../types';
import { formatCurrency, getWhatsAppEnquiryUrl } from '../utils/helpers';

interface ProductModalProps {
  product: Product | null;
  storeInfo: StoreInfo;
  onClose: () => void;
  onAddToEnquiry: (product: Product, variant?: ProductVariant) => void;
  onVisitStoreClick: () => void;
  isInEnquiryBag: boolean;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  storeInfo,
  onClose,
  onAddToEnquiry,
  onVisitStoreClick,
  isInEnquiryBag,
}) => {
  if (!product) return null;

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    product.variants[0] || { name: 'Standard', hex: '#000', inStock: true }
  );

  const discountPercent = product.originalPrice 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) 
    : 0;

  const handleWhatsAppEnquiry = () => {
    const url = getWhatsAppEnquiryUrl(
      storeInfo.whatsapp,
      product.name,
      product.price,
      selectedVariant.name,
      product.id
    );
    window.open(url, '_blank');
  };

  const handleStoreVisit = () => {
    onClose();
    onVisitStoreClick();
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-4xl bg-[#111116] border border-white/15 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
        id={`product-modal-${product.id}`}
      >
        {/* Close Button Top Right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/70 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-white/10 transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Image Gallery (45%) */}
        <div className="w-full md:w-5/12 bg-[#16161c] p-4 sm:p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/10">
          {/* Main Selected Image */}
          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-black/40 border border-white/10 shadow-inner group">
            <img 
              src={product.images[selectedImageIndex] || product.images[0]} 
              alt={`${product.name} large view`}
              className="w-full h-full object-cover object-center transition-transform duration-500"
            />
            {product.badge && (
              <span className="absolute top-3 left-3 px-3 py-1 rounded-md bg-[#d4af37] text-black font-bold text-xs uppercase tracking-wider shadow-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex items-center gap-2 mt-3 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                    selectedImageIndex === idx 
                      ? 'border-[#d4af37] shadow-md scale-105' 
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Store Guarantee Box */}
          <div className="mt-4 p-3 rounded-xl bg-black/40 border border-white/5 space-y-1 text-xs text-zinc-400">
            <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Quality Inspected</span>
            </div>
            <p className="text-[11px] text-zinc-400">
              Available for immediate pickup or trial at J P Style Mantra, Dehu Road.
            </p>
          </div>
        </div>

        {/* Right: Product Details & Actions (55%) */}
        <div className="w-full md:w-7/12 p-5 sm:p-8 overflow-y-auto max-h-[80vh] md:max-h-[92vh] space-y-5">
          
          {/* Header Tag & Title */}
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-semibold text-[#d4af37] uppercase tracking-wider">
                {product.category === 'watches' ? 'Watch Collection' : 'Eyewear Collection'} • {product.gender}
              </span>
              <div className="flex items-center gap-1 text-xs text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                <span className="font-bold text-zinc-100">{product.rating}</span>
                <span className="text-zinc-500">({product.reviewsCount} customer reviews)</span>
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-bold text-white font-serif">
              {product.name}
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">Reference Code: {product.id.toUpperCase()}</p>
          </div>

          {/* Pricing & Stock Status */}
          <div className="p-3.5 rounded-xl bg-[#18181f] border border-white/10 flex items-center justify-between flex-wrap gap-2">
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-zinc-400 line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
                {discountPercent > 0 && (
                  <span className="text-xs px-2 py-0.5 rounded bg-rose-600/30 text-rose-300 font-bold border border-rose-500/30">
                    Save {discountPercent}%
                  </span>
                )}
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">All taxes included • Best price at Dehu Road</p>
            </div>

            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>In Stock in Dehu Road</span>
            </div>
          </div>

          {/* Variants Selector */}
          {product.variants.length > 0 && (
            <div className="space-y-2">
              <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider flex items-center justify-between">
                <span>Select Color / Finish:</span>
                <span className="text-[#d4af37] font-normal normal-case">{selectedVariant.name}</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedVariant(variant)}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      selectedVariant.name === variant.name
                        ? 'bg-[#d4af37]/20 border-[#d4af37] text-white shadow-md'
                        : 'bg-zinc-900 border-white/10 text-zinc-300 hover:border-white/30'
                    }`}
                  >
                    <span 
                      className="w-3.5 h-3.5 rounded-full border border-white/20" 
                      style={{ backgroundColor: variant.hex }}
                    />
                    <span>{variant.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          <div className="space-y-2 text-sm text-zinc-300 leading-relaxed">
            <p>{product.description}</p>
          </div>

          {/* Highlights */}
          {product.highlights.length > 0 && (
            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Product Highlights
              </h4>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {product.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-[#d4af37] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Specifications Table */}
          {product.specs.length > 0 && (
            <div className="space-y-2 pt-1">
              <h4 className="text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                Specifications
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {product.specs.map((spec, i) => (
                  <div key={i} className="p-2.5 rounded-lg bg-zinc-900/80 border border-white/5 flex justify-between">
                    <span className="text-zinc-400">{spec.label}:</span>
                    <span className="font-medium text-zinc-100">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Main Action CTAs */}
          <div className="space-y-3 pt-3 border-t border-white/10">
            {/* WhatsApp Enquiry Major CTA */}
            <button
              onClick={handleWhatsAppEnquiry}
              className="w-full flex items-center justify-center gap-2.5 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-emerald-600/20 active:scale-[0.99]"
              id="modal-whatsapp-enquire-btn"
            >
              <MessageCircle className="w-5 h-5 fill-white/20" />
              <span>Enquire on WhatsApp (Instant Reply)</span>
            </button>

            {/* Secondary Action Row: Visit Store & Add to Bag */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={handleStoreVisit}
                className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl bg-[#1c1c22] hover:bg-[#25252e] border border-white/15 text-white font-semibold text-xs transition-colors"
                id="modal-visit-store-btn"
              >
                <Store className="w-4 h-4 text-[#d4af37]" />
                <span>Visit Store & Try</span>
              </button>

              <button
                onClick={() => onAddToEnquiry(product, selectedVariant)}
                className={`flex items-center justify-center gap-1.5 py-3 px-3 rounded-xl text-xs font-semibold border transition-all ${
                  isInEnquiryBag
                    ? 'bg-[#d4af37]/20 border-[#d4af37] text-[#d4af37]'
                    : 'bg-zinc-800 hover:bg-zinc-700 border-white/10 text-white'
                }`}
                id="modal-add-bag-btn"
              >
                {isInEnquiryBag ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Saved in Enquiry List</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
                    <span>Add to Enquiry Bag</span>
                  </>
                )}
              </button>
            </div>

            <p className="text-[11px] text-center text-zinc-400">
              📍 J P Style Mantra • Dehu Road, Maharashtra • 📞 {storeInfo.phone}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
