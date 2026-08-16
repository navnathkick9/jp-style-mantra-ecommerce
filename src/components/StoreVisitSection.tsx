import React from 'react';
import { 
  MapPin, 
  Clock, 
  Phone, 
  MessageCircle, 
  Navigation, 
  Sparkles, 
  CheckCircle2,
  Store,
  ExternalLink
} from 'lucide-react';
import { StoreInfo } from '../types';

interface StoreVisitSectionProps {
  storeInfo: StoreInfo;
}

export const StoreVisitSection: React.FC<StoreVisitSectionProps> = ({ storeInfo }) => {
  return (
    <section id="visit-store" className="py-16 sm:py-24 bg-[#0a0a0d] border-b border-white/5 relative scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Store Invitation & Details */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8">
            
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#18181e] border border-[#d4af37]/30 text-xs text-[#d4af37] font-semibold uppercase tracking-wider mb-3">
                <Store className="w-3.5 h-3.5" />
                Physical Showroom
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white font-serif leading-tight">
                Prefer to See It <br />
                <span className="gold-gradient-text italic font-serif">In Person?</span>
              </h2>
              <p className="mt-3 text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
                Visit J P Style Mantra at Dehu Road and explore our latest Watches & Sunglasses collection. Feel the weight of stainless steel, check the lens clarity under sunlight, and find your perfect fit.
              </p>
            </div>

            {/* Store Highlights List */}
            <div className="space-y-3.5 text-sm text-zinc-300">
              <div className="flex items-start gap-3 p-3 rounded-xl bg-[#121216] border border-white/5">
                <div className="p-2 rounded-lg bg-[#d4af37]/10 text-[#d4af37] shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Store Address</h4>
                  <p className="text-zinc-400 text-xs mt-0.5">{storeInfo.address}, {storeInfo.area}, {storeInfo.city}, {storeInfo.state} - {storeInfo.pincode}</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 rounded-xl bg-[#121216] border border-white/5">
                <div className="p-2 rounded-lg bg-[#d4af37]/10 text-[#d4af37] shrink-0 mt-0.5">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-white">Showroom Timings</h4>
                  <p className="text-zinc-400 text-xs mt-0.5">{storeInfo.openingHours}</p>
                </div>
              </div>
            </div>

            {/* In-Store Customer Benefits */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Free Watch Sizing</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Try Multiple Sunglass Shapes</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>UPI / Cash / Card Accepted</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Complimentary Hard Cases</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={storeInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-sm tracking-wide transition-all shadow-lg hover:shadow-[#d4af37]/20"
                id="store-get-directions-btn"
              >
                <Navigation className="w-4 h-4" />
                <span>Get Directions</span>
              </a>

              <a
                href={`https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent("Hi J P Style Mantra, I want to visit your store at Dehu Road. Can you share your live location pin?")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 font-semibold text-sm transition-colors"
                id="store-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${storeInfo.phone}`}
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-white/10 text-zinc-300 hover:text-white font-medium text-xs transition-colors"
              >
                <Phone className="w-4 h-4 text-[#d4af37]" />
                <span>Call Store</span>
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps Interactive / Preview Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl overflow-hidden bg-[#141418] border border-white/15 shadow-2xl p-2 sm:p-3">
              
              {/* Map View Header */}
              <div className="p-3 bg-[#1a1a20] rounded-xl mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></div>
                  <div>
                    <h4 className="text-xs font-bold text-white">J P Style Mantra Store Location</h4>
                    <p className="text-[11px] text-zinc-400">Dehu Road, Maharashtra</p>
                  </div>
                </div>
                
                <a
                  href={storeInfo.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#d4af37] hover:underline flex items-center gap-1 font-medium"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              {/* Map Iframe Embed */}
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-zinc-900 border border-white/5">
                <iframe
                  title="J P Style Mantra Dehu Road Store Location"
                  src={storeInfo.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                ></iframe>

                {/* Overlaid Location Badge */}
                <div className="absolute bottom-4 left-4 right-4 bg-[#0e0e12]/95 backdrop-blur-md p-3 rounded-xl border border-[#d4af37]/30 shadow-xl flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-[#d4af37] text-black flex items-center justify-center font-serif font-bold text-sm">
                      JP
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">J P Style Mantra</p>
                      <p className="text-[10px] text-zinc-400">Main Bazar Road, Dehu Road</p>
                    </div>
                  </div>
                  <a
                    href={storeInfo.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-[#d4af37] text-black font-bold text-[11px] hover:bg-[#e5c158] transition-colors shrink-0"
                  >
                    Directions
                  </a>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
