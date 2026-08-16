import React, { useState, useEffect } from 'react';
import { 
  initialStoreInfo, 
  initialProducts 
} from './data/storeData';
import { 
  Product, 
  StoreInfo, 
  CategoryType, 
  EnquiryItem, 
  ProductVariant 
} from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryCards } from './components/CategoryCards';
import { TrendingCollection } from './components/TrendingCollection';
import { FreshArrivalsCarousel } from './components/FreshArrivalsCarousel';
import { PromotionalBanner } from './components/PromotionalBanner';
import { StoreVisitSection } from './components/StoreVisitSection';
import { AboutSection } from './components/AboutSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { EnquiryBagDrawer } from './components/EnquiryBagDrawer';
import { SearchModal } from './components/SearchModal';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ShopOwnerDemoModal } from './components/ShopOwnerDemoModal';
import { Sparkles, Settings, CheckCircle2 } from 'lucide-react';

export default function App() {
  // Store info state (supports live local updates for shop owner testing)
  const [storeInfo, setStoreInfo] = useState<StoreInfo>(() => {
    try {
      const saved = localStorage.getItem('jp_store_info');
      return saved ? JSON.parse(saved) : initialStoreInfo;
    } catch {
      return initialStoreInfo;
    }
  });

  // Products state (supports dynamic additions for demo proposals)
  const [products, setProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('jp_products_catalog');
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  // Shortlisted Enquiry Bag items
  const [enquiryBag, setEnquiryBag] = useState<EnquiryItem[]>(() => {
    try {
      const saved = localStorage.getItem('jp_enquiry_bag');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Active category filter state
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  
  // Modals & Drawers state
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isEnquiryBagOpen, setIsEnquiryBagOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isOwnerDemoOpen, setIsOwnerDemoOpen] = useState(false);

  // Toast feedback state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persist store info
  useEffect(() => {
    try {
      localStorage.setItem('jp_store_info', JSON.stringify(storeInfo));
    } catch (e) {
      console.error(e);
    }
  }, [storeInfo]);

  // Persist products
  useEffect(() => {
    try {
      localStorage.setItem('jp_products_catalog', JSON.stringify(products));
    } catch (e) {
      console.error(e);
    }
  }, [products]);

  // Persist enquiry bag
  useEffect(() => {
    try {
      localStorage.setItem('jp_enquiry_bag', JSON.stringify(enquiryBag));
    } catch (e) {
      console.error(e);
    }
  }, [enquiryBag]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Add or toggle in Enquiry Bag
  const handleAddToEnquiry = (product: Product, variant?: ProductVariant) => {
    const existingIndex = enquiryBag.findIndex(item => item.product.id === product.id);
    if (existingIndex > -1) {
      // Increase quantity or notify
      const updated = [...enquiryBag];
      updated[existingIndex].quantity += 1;
      setEnquiryBag(updated);
      showToast(`Added another "${product.name}" to Enquiry Bag`);
    } else {
      const newItem: EnquiryItem = {
        product,
        selectedVariant: variant || product.variants[0],
        quantity: 1,
        addedAt: Date.now(),
      };
      setEnquiryBag([...enquiryBag, newItem]);
      showToast(`"${product.name}" added to Enquiry Bag`);
    }
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setEnquiryBag(prev => {
      return prev
        .map(item => {
          if (item.product.id === productId) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean) as EnquiryItem[];
    });
  };

  const handleRemoveFromBag = (productId: string) => {
    setEnquiryBag(prev => prev.filter(item => item.product.id !== productId));
    showToast('Item removed from Enquiry Bag');
  };

  const handleClearBag = () => {
    setEnquiryBag([]);
    showToast('Enquiry Bag cleared');
  };

  const handleSelectCategory = (category: CategoryType) => {
    setActiveCategory(category);
  };

  const handleVisitStoreClick = () => {
    const el = document.getElementById('visit-store');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreCollection = () => {
    const el = document.getElementById('collection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAddProductDemo = (newProduct: Product) => {
    setProducts(prev => [newProduct, ...prev]);
    showToast(`"${newProduct.name}" added to store catalog!`);
  };

  const handleDeleteProductDemo = (productId: string) => {
    setProducts(prev => prev.filter(p => p.id !== productId));
    showToast('Product removed from catalog');
  };

  const enquiryBagIds = enquiryBag.map(i => i.product.id);
  const totalEnquiryCount = enquiryBag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] font-sans relative selection:bg-[#d4af37]/30 selection:text-[#fef08a]">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-[#16161d] border border-[#d4af37]/50 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 text-xs animate-in slide-in-from-top-4 duration-300">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Main Sticky Navbar */}
      <Navbar
        storeInfo={storeInfo}
        enquiryCount={totalEnquiryCount}
        onOpenEnquiryBag={() => setIsEnquiryBagOpen(true)}
        onSelectCategory={handleSelectCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        activeCategory={activeCategory}
        onOpenProductModal={(p) => setSelectedProduct(p)}
        onOpenOwnerDemo={() => setIsOwnerDemoOpen(true)}
      />

      {/* Hero Section */}
      <Hero
        storeInfo={storeInfo}
        onSelectCategory={handleSelectCategory}
        onVisitStoreClick={handleVisitStoreClick}
      />

      {/* Category Section (2 Large Visual Cards) */}
      <CategoryCards
        onSelectCategory={handleSelectCategory}
      />

      {/* Trending Collection & Filterable Product Catalog */}
      <TrendingCollection
        products={products}
        storeInfo={storeInfo}
        activeCategory={activeCategory}
        onCategoryChange={handleSelectCategory}
        onOpenProductModal={(p) => setSelectedProduct(p)}
        onAddToEnquiry={handleAddToEnquiry}
        enquiryBagIds={enquiryBagIds}
      />

      {/* Fresh Arrivals Horizontal Carousel */}
      <FreshArrivalsCarousel
        products={products}
        storeInfo={storeInfo}
        onOpenProductModal={(p) => setSelectedProduct(p)}
        onSeeAllCollection={handleExploreCollection}
      />

      {/* Promotional Banner */}
      <PromotionalBanner
        onExploreClick={handleExploreCollection}
      />

      {/* Store Visit Section (Dehu Road, Maharashtra) */}
      <StoreVisitSection
        storeInfo={storeInfo}
      />

      {/* About Section */}
      <AboutSection
        storeInfo={storeInfo}
        onExploreClick={handleExploreCollection}
      />

      {/* Why Choose J P Style Mantra */}
      <WhyChooseUs
        storeInfo={storeInfo}
        onVisitStoreClick={handleVisitStoreClick}
        onExploreClick={handleExploreCollection}
      />

      {/* Contact Section & Direct WhatsApp Form */}
      <ContactSection
        storeInfo={storeInfo}
      />

      {/* Footer */}
      <Footer
        storeInfo={storeInfo}
        onSelectCategory={handleSelectCategory}
        onOpenOwnerDemo={() => setIsOwnerDemoOpen(true)}
      />

      {/* Product Detail Modal */}
      <ProductModal
        product={selectedProduct}
        storeInfo={storeInfo}
        onClose={() => setSelectedProduct(null)}
        onAddToEnquiry={handleAddToEnquiry}
        onVisitStoreClick={handleVisitStoreClick}
        isInEnquiryBag={selectedProduct ? enquiryBagIds.includes(selectedProduct.id) : false}
      />

      {/* Enquiry Bag Drawer */}
      <EnquiryBagDrawer
        isOpen={isEnquiryBagOpen}
        onClose={() => setIsEnquiryBagOpen(false)}
        items={enquiryBag}
        storeInfo={storeInfo}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveFromBag}
        onClearBag={handleClearBag}
        onVisitStoreClick={handleVisitStoreClick}
      />

      {/* Quick Search Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp
        storeInfo={storeInfo}
      />

      {/* Floating Small Shop Owner / Demo Control Pill (Bottom Left) */}
      <div className="fixed bottom-6 left-6 z-30">
        <button
          onClick={() => setIsOwnerDemoOpen(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#121217]/90 hover:bg-[#1c1c24] backdrop-blur-md border border-[#d4af37]/30 text-zinc-300 hover:text-white text-xs shadow-xl transition-all group"
          title="Open Shop Owner Demo Settings"
          id="owner-demo-controls-btn"
        >
          <Settings className="w-3.5 h-3.5 text-[#d4af37] group-hover:rotate-45 transition-transform" />
          <span className="font-medium hidden sm:inline">Shop Owner Demo Mode</span>
        </button>
      </div>

      {/* Shop Owner Proposal Demo Modal */}
      <ShopOwnerDemoModal
        isOpen={isOwnerDemoOpen}
        onClose={() => setIsOwnerDemoOpen(false)}
        storeInfo={storeInfo}
        onUpdateStoreInfo={(info) => {
          setStoreInfo(info);
          showToast('Store settings updated');
        }}
        products={products}
        onAddProduct={handleAddProductDemo}
        onDeleteProduct={handleDeleteProductDemo}
      />

    </div>
  );
}
