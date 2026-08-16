import React from 'react';
import { 
  Watch, 
  Glasses, 
  MapPin, 
  Phone, 
  MessageCircle, 
  Mail, 
  Instagram, 
  Facebook, 
  Sparkles, 
  ArrowUp,
  ShieldCheck
} from 'lucide-react';
import { StoreInfo, CategoryType } from '../types';

interface FooterProps {
  storeInfo: StoreInfo;
  onSelectCategory: (category: CategoryType) => void;
  onOpenOwnerDemo?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  storeInfo,
  onSelectCategory,
  onOpenOwnerDemo,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategory = (category: CategoryType) => {
    onSelectCategory(category);
    scrollToSection('collection');
  };

  return (
    <footer className="bg-[#070709] border-t border-white/10 text-zinc-400 text-xs relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/5">
          
          {/* Col 1: Brand & Bio (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#27272a] via-[#18181b] to-[#09090b] border border-[#d4af37]/40 flex items-center justify-center shadow-lg">
                <span className="font-serif font-bold text-lg text-[#d4af37] tracking-wider">JP</span>
              </div>
              <div>
                <span className="font-serif text-lg font-bold tracking-wider text-white">
                  J P STYLE MANTRA
                </span>
                <p className="text-[10px] tracking-widest text-[#d4af37] uppercase font-semibold">
                  Watches & Sunglasses
                </p>
              </div>
            </div>

            <p className="text-zinc-400 text-xs leading-relaxed max-w-sm">
              {storeInfo.tagline} {storeInfo.secondaryTagline} Curating high-grade fashion timepieces and UV-protection eyewear at our showroom in Dehu Road, Maharashtra.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={storeInfo.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-pink-400 transition-colors border border-white/5"
                title="Follow on Instagram"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={storeInfo.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-blue-400 transition-colors border border-white/5"
                title="Follow on Facebook"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href={`https://wa.me/${storeInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-400 transition-colors border border-emerald-500/20"
                title="Chat on WhatsApp"
                aria-label="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => scrollToSection('home')} className="hover:text-[#d4af37] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleCategory('watches')} className="hover:text-[#d4af37] transition-colors">
                  Watches Collection
                </button>
              </li>
              <li>
                <button onClick={() => handleCategory('sunglasses')} className="hover:text-[#d4af37] transition-colors">
                  Sunglasses Collection
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('fresh-arrivals')} className="hover:text-[#d4af37] transition-colors">
                  New Arrivals
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-[#d4af37] transition-colors">
                  About J P Style Mantra
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('contact')} className="hover:text-[#d4af37] transition-colors">
                  Contact & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Customer Care & Store Support (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Customer Support
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a 
                  href={`https://wa.me/${storeInfo.whatsapp}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:text-emerald-400 transition-colors text-emerald-300/90 font-medium"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Enquiries</span>
                </a>
              </li>
              <li>
                <a 
                  href={`tel:${storeInfo.phone}`}
                  className="flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Call: {storeInfo.phone}</span>
                </a>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('visit-store')}
                  className="flex items-center gap-2 hover:text-white transition-colors text-left"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                  <span>Visit Store (Dehu Road)</span>
                </button>
              </li>
              <li className="text-[11px] text-zinc-500 pt-1">
                Showroom Timings: {storeInfo.openingHours}
              </li>
            </ul>
          </div>

          {/* Col 4: Store Visit Location Summary (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Store Location
            </h4>
            <div className="p-3.5 rounded-xl bg-zinc-900/80 border border-white/5 space-y-2">
              <p className="text-xs text-zinc-300 font-medium">
                {storeInfo.name}
              </p>
              <p className="text-[11px] text-zinc-400 leading-relaxed">
                {storeInfo.address}, {storeInfo.area}, {storeInfo.city}, Maharashtra - {storeInfo.pincode}
              </p>
              <a
                href={storeInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[11px] text-[#d4af37] hover:underline font-semibold"
              >
                Get Directions on Map →
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar: Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-zinc-500 text-center sm:text-left">
            © 2026 J P Style Mantra. All Rights Reserved. • Dehu Road, Maharashtra.
          </p>

          <div className="flex items-center gap-4">
            {onOpenOwnerDemo && (
              <button
                onClick={onOpenOwnerDemo}
                className="text-zinc-500 hover:text-[#d4af37] transition-colors underline text-[11px]"
              >
                Store Owner Demo Settings
              </button>
            )}

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
              aria-label="Scroll to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#d4af37]" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
