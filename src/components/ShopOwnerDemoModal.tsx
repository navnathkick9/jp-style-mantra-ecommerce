import React, { useState } from 'react';
import { 
  X, 
  Settings, 
  Plus, 
  Edit3, 
  Store, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Sparkles, 
  Check, 
  Trash2,
  Image as ImageIcon
} from 'lucide-react';
import { StoreInfo, Product } from '../types';

interface ShopOwnerDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  storeInfo: StoreInfo;
  onUpdateStoreInfo: (info: StoreInfo) => void;
  products: Product[];
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

export const ShopOwnerDemoModal: React.FC<ShopOwnerDemoModalProps> = ({
  isOpen,
  onClose,
  storeInfo,
  onUpdateStoreInfo,
  products,
  onAddProduct,
  onDeleteProduct,
}) => {
  const [activeTab, setActiveTab] = useState<'store' | 'add-product' | 'manage'>('store');
  const [tempStore, setTempStore] = useState<StoreInfo>(storeInfo);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // New product state
  const [newProd, setNewProd] = useState<Partial<Product>>({
    name: '',
    category: 'watches',
    subCategory: 'Chronograph',
    gender: 'men',
    price: 1499,
    originalPrice: 1999,
    badge: 'New Arrival',
    inStock: true,
    featured: true,
    newArrival: true,
    rating: 4.9,
    reviewsCount: 12,
    shortDescription: 'Modern stylish accessory designed for daily elegance.',
    description: 'High quality materials with durable finish, water/UV protection, and premium packaging.',
    images: ['https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80'],
    highlights: ['Premium Finish', 'Store Warranty', 'Instant WhatsApp Support'],
    specs: [{ label: 'Style', value: 'Modern Classic' }],
    variants: [{ name: 'Default Black', hex: '#18181b', inStock: true }]
  });

  if (!isOpen) return null;

  const handleSaveStore = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStoreInfo(tempStore);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProd.name) return;

    const created: Product = {
      id: `jp-custom-${Date.now()}`,
      name: newProd.name || 'New Custom Accessory',
      category: (newProd.category as any) || 'watches',
      subCategory: newProd.subCategory || 'Classic',
      gender: (newProd.gender as any) || 'unisex',
      price: Number(newProd.price) || 1299,
      originalPrice: Number(newProd.originalPrice) || undefined,
      badge: newProd.badge || 'New',
      inStock: newProd.inStock ?? true,
      featured: newProd.featured ?? true,
      newArrival: true,
      rating: 5.0,
      reviewsCount: 1,
      shortDescription: newProd.shortDescription || 'New arrival at J P Style Mantra',
      description: newProd.description || 'Visit our Dehu Road showroom to experience this product.',
      highlights: newProd.highlights || ['100% Quality Inspected', 'Store Pickup Available'],
      specs: newProd.specs || [{ label: 'Origin', value: 'Dehu Road Store' }],
      images: newProd.images?.length ? newProd.images : ['https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80'],
      variants: newProd.variants || [{ name: 'Standard', hex: '#000000', inStock: true }]
    };

    onAddProduct(created);
    setActiveTab('manage');
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-3xl bg-[#121217] border border-[#d4af37]/30 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#16161d]">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white">Shop Owner Proposal Controls</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#d4af37]/20 text-[#d4af37] font-semibold border border-[#d4af37]/30">
                  Demo Tool
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Customize store contact numbers, WhatsApp live triggers, and inventory items.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 bg-[#101015] px-5 gap-4 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('store')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'store' 
                ? 'border-[#d4af37] text-[#d4af37]' 
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <Store className="w-3.5 h-3.5" />
            <span>Store Contact & WhatsApp</span>
          </button>

          <button
            onClick={() => setActiveTab('add-product')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'add-product' 
                ? 'border-[#d4af37] text-[#d4af37]' 
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add New Product (Demo)</span>
          </button>

          <button
            onClick={() => setActiveTab('manage')}
            className={`py-3 border-b-2 transition-colors flex items-center gap-1.5 ${
              activeTab === 'manage' 
                ? 'border-[#d4af37] text-[#d4af37]' 
                : 'border-transparent text-zinc-400 hover:text-white'
            }`}
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>Manage Products ({products.length})</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          
          {savedSuccess && (
            <div className="p-3 rounded-xl bg-emerald-950/70 border border-emerald-500/40 text-emerald-300 text-xs flex items-center gap-2 animate-in fade-in">
              <Check className="w-4 h-4" />
              <span>Settings updated instantly! All WhatsApp buttons now use the new configuration.</span>
            </div>
          )}

          {/* TAB 1: STORE INFO & WHATSAPP CONFIG */}
          {activeTab === 'store' && (
            <form onSubmit={handleSaveStore} className="space-y-4 text-xs">
              <div className="p-3.5 rounded-xl bg-[#191922] border border-white/5 space-y-1">
                <p className="font-bold text-white">✨ Test with the shop owner's real WhatsApp number:</p>
                <p className="text-zinc-400">
                  Enter the owner's 10-digit mobile number below. When they test any "Enquire on WhatsApp" button, the message will immediately open their WhatsApp!
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">WhatsApp Number (e.g. 9822012345)</label>
                  <input
                    type="text"
                    value={tempStore.whatsapp}
                    onChange={(e) => setTempStore({ ...tempStore, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Phone Number</label>
                  <input
                    type="text"
                    value={tempStore.phone}
                    onChange={(e) => setTempStore({ ...tempStore, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-300 font-medium">Store Address</label>
                <input
                  type="text"
                  value={tempStore.address}
                  onChange={(e) => setTempStore({ ...tempStore, address: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Area / Landmark</label>
                  <input
                    type="text"
                    value={tempStore.area}
                    onChange={(e) => setTempStore({ ...tempStore, area: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Opening Hours</label>
                  <input
                    type="text"
                    value={tempStore.openingHours}
                    onChange={(e) => setTempStore({ ...tempStore, openingHours: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-xs transition-colors shadow-md"
                >
                  Save Store Details
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: ADD PRODUCT */}
          {activeTab === 'add-product' && (
            <form onSubmit={handleCreateProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Product Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Royal Dual-Tone Gold Chronograph"
                    value={newProd.name}
                    onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Category</label>
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="watches">Watches</option>
                    <option value="sunglasses">Sunglasses</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Sub-Category</label>
                  <input
                    type="text"
                    placeholder="e.g. Aviator / Stainless Steel"
                    value={newProd.subCategory}
                    onChange={(e) => setNewProd({ ...newProd, subCategory: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-zinc-300 font-medium">Original Price (₹)</label>
                  <input
                    type="number"
                    value={newProd.originalPrice || ''}
                    onChange={(e) => setNewProd({ ...newProd, originalPrice: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-zinc-300 font-medium">Image URL (Unsplash or direct image link)</label>
                <input
                  type="text"
                  placeholder="https://..."
                  value={newProd.images?.[0] || ''}
                  onChange={(e) => setNewProd({ ...newProd, images: [e.target.value] })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-zinc-300 font-medium">Short Description</label>
                <textarea
                  rows={2}
                  value={newProd.shortDescription}
                  onChange={(e) => setNewProd({ ...newProd, shortDescription: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-white focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#d4af37] hover:bg-[#e5c158] text-black font-bold text-xs transition-colors shadow-md"
                >
                  Add Product To Store Catalog
                </button>
              </div>
            </form>
          )}

          {/* TAB 3: MANAGE CATALOG */}
          {activeTab === 'manage' && (
            <div className="space-y-3">
              <p className="text-xs text-zinc-400">
                Products currently loaded in the catalog demo:
              </p>
              <div className="divide-y divide-white/5 space-y-1">
                {products.map((p) => (
                  <div key={p.id} className="py-2.5 flex items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-black" />
                      <div className="min-w-0">
                        <p className="font-semibold text-white truncate">{p.name}</p>
                        <p className="text-[11px] text-zinc-400">₹{p.price} • {p.category} ({p.subCategory})</p>
                      </div>
                    </div>

                    <button
                      onClick={() => onDeleteProduct(p.id)}
                      className="p-1.5 text-zinc-500 hover:text-rose-400 transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
