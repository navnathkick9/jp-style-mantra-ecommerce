import React, { useState, useEffect } from 'react';
import { 
  Watch, 
  Glasses, 
  Search, 
  ShoppingBag, 
  MessageCircle, 
  Menu, 
  X, 
  MapPin, 
  Phone, 
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { StoreInfo, CategoryType, Product } from '../types';

interface NavbarProps {
  storeInfo: StoreInfo;
  enquiryCount: number;
  onOpenEnquiryBag: () => void;
  onSelectCategory: (category: CategoryType, subCategory?: string) => void;
  onOpenSearch: () => void;
  activeCategory: CategoryType;
  onOpenProductModal: (product: Product) => void;
  onOpenOwnerDemo?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  storeInfo,
  enquiryCount,
  onOpenEnquiryBag,
  onSelectCategory,
  onOpenSearch,
  activeCategory,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (cat: CategoryType) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const catalogEl = document.getElementById('collection');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full transition-all duration-300">
      {/* Top Utility Announcement Bar */}
      <div className="bg-[#121216] border-b border-white/5 text-[11px] sm:text-xs text-zinc-400 py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 text-[#d4af37] font-medium">
              <Sparkles className="w-3 h-3 text-[#d4af37]" />
              Dehu Road Showroom
            </span>
            <span className="hidden sm:inline text-zinc-500">•</span>
            <span className="hidden sm:inline text-zinc-300">Watches & Sunglasses For Men & Women</span>
          </div>

          <div className="flex items-center gap-4">
            <a 
              href={`https://wa.me/${storeInfo.whatsapp}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
            >
              <MessageCircle className="w-3 h-3 fill-emerald-400/20" />
              <span>WhatsApp Store Support</span>
            </a>
            <span className="text-zinc-600 hidden md:inline">|</span>
            <a 
              href={`tel:${storeInfo.phone}`}
              className="hidden md:inline-flex items-center gap-1 text-zinc-300 hover:text-white transition-colors"
            >
              <Phone className="w-3 h-3 text-[#d4af37]" />
              <span>{storeInfo.phone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#09090b]/95 backdrop-blur-md py-3 shadow-xl border-b border-white/10' 
            : 'bg-[#09090b]/85 backdrop-blur-sm py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand Name */}
          <button 
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-3 text-left group"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#27272a] via-[#18181b] to-[#09090b] border border-[#d4af37]/40 flex items-center justify-center shadow-lg group-hover:border-[#d4af37] transition-all">
              <span className="font-serif font-bold text-lg text-[#d4af37] tracking-wider">JP</span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-white group-hover:text-[#d4af37] transition-colors">
                  J P STYLE MANTRA
                </span>
              </div>
              <p className="text-[10px] tracking-widest text-zinc-400 uppercase font-medium">
                Dehu Road • Pune
              </p>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            <button 
              onClick={() => scrollToSection('home')}
              className="text-sm text-zinc-300 hover:text-[#d4af37] transition-colors font-medium"
            >
              Home
            </button>
            <button 
              onClick={() => handleCategoryClick('watches')}
              className={`text-sm flex items-center gap-1.5 transition-colors font-medium ${
                activeCategory === 'watches' ? 'text-[#d4af37]' : 'text-zinc-300 hover:text-[#d4af37]'
              }`}
            >
              <Watch className="w-3.5 h-3.5" />
              Watches
            </button>
            <button 
              onClick={() => handleCategoryClick('sunglasses')}
              className={`text-sm flex items-center gap-1.5 transition-colors font-medium ${
                activeCategory === 'sunglasses' ? 'text-[#d4af37]' : 'text-zinc-300 hover:text-[#d4af37]'
              }`}
            >
              <Glasses className="w-3.5 h-3.5" />
              Sunglasses
            </button>
            <button 
              onClick={() => scrollToSection('fresh-arrivals')}
              className="text-sm text-zinc-300 hover:text-[#d4af37] transition-colors font-medium flex items-center gap-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
              New Arrivals
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className="text-sm text-zinc-300 hover:text-[#d4af37] transition-colors font-medium"
            >
              About Us
            </button>
            <button 
              onClick={() => scrollToSection('visit-store')}
              className="text-sm text-zinc-300 hover:text-[#d4af37] transition-colors font-medium flex items-center gap-1"
            >
              <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
              Visit Store
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="text-sm text-zinc-300 hover:text-[#d4af37] transition-colors font-medium"
            >
              Contact
            </button>
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Search Trigger */}
            <button 
              onClick={onOpenSearch}
              className="p-2.5 text-zinc-300 hover:text-white bg-zinc-900/80 hover:bg-zinc-800 rounded-full border border-white/5 transition-all"
              title="Search watches & sunglasses"
              aria-label="Search"
              id="nav-search-btn"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Direct WhatsApp CTA Button */}
            <a 
              href={`https://wa.me/${storeInfo.whatsapp}?text=${encodeURIComponent("Hi J P Style Mantra, I'm visiting your website and have a query about your collection at Dehu Road.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/40 text-emerald-300 text-xs font-semibold tracking-wide transition-all shadow-sm"
              id="nav-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400 fill-emerald-400/20" />
              <span>WhatsApp Us</span>
            </a>

            {/* Enquiry Bag Button with Counter */}
            <button 
              onClick={onOpenEnquiryBag}
              className="relative flex items-center gap-2 px-3.5 py-2 rounded-full bg-gradient-to-r from-[#222228] to-[#18181c] hover:from-[#2e2e36] hover:to-[#222228] border border-[#d4af37]/30 text-white text-xs font-medium transition-all shadow-md group"
              title="View your shortlisted items"
              id="nav-enquiry-bag-btn"
            >
              <ShoppingBag className="w-4 h-4 text-[#d4af37] group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">Enquiry Bag</span>
              {enquiryCount > 0 ? (
                <span className="bg-[#d4af37] text-black font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                  {enquiryCount}
                </span>
              ) : (
                <span className="text-zinc-400 text-[11px] hidden md:inline">(0)</span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 text-zinc-300 hover:text-white bg-zinc-900 rounded-lg border border-white/10"
              aria-label="Open mobile menu"
              id="mobile-menu-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0e0e12] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-2 pt-1 pb-2">
              <button 
                onClick={() => handleCategoryClick('watches')}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-zinc-900/90 border border-[#d4af37]/30 text-[#d4af37] text-sm font-semibold"
              >
                <Watch className="w-4 h-4" />
                <span>Watches</span>
              </button>
              <button 
                onClick={() => handleCategoryClick('sunglasses')}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-zinc-900/90 border border-[#d4af37]/30 text-[#d4af37] text-sm font-semibold"
              >
                <Glasses className="w-4 h-4" />
                <span>Sunglasses</span>
              </button>
            </div>

            <div className="flex flex-col space-y-1 divide-y divide-white/5 text-sm">
              <button 
                onClick={() => scrollToSection('home')}
                className="py-2.5 px-2 text-left text-zinc-200 hover:text-[#d4af37] flex items-center justify-between"
              >
                <span>Home</span>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button 
                onClick={() => scrollToSection('fresh-arrivals')}
                className="py-2.5 px-2 text-left text-zinc-200 hover:text-[#d4af37] flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <span>Fresh Arrivals</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#d4af37]/20 text-[#d4af37] font-semibold uppercase">New</span>
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="py-2.5 px-2 text-left text-zinc-200 hover:text-[#d4af37] flex items-center justify-between"
              >
                <span>About J P Style Mantra</span>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button 
                onClick={() => scrollToSection('visit-store')}
                className="py-2.5 px-2 text-left text-zinc-200 hover:text-[#d4af37] flex items-center justify-between"
              >
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#d4af37]" />
                  <span>Visit Store (Dehu Road)</span>
                </span>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="py-2.5 px-2 text-left text-zinc-200 hover:text-[#d4af37] flex items-center justify-between"
              >
                <span>Contact & Timings</span>
                <ChevronRight className="w-4 h-4 text-zinc-600" />
              </button>
            </div>

            <div className="pt-2 flex flex-col gap-2">
              <a 
                href={`https://wa.me/${storeInfo.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp ({storeInfo.phone})</span>
              </a>
              <a 
                href={storeInfo.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium"
              >
                <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>Get Directions to Dehu Road Store</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
