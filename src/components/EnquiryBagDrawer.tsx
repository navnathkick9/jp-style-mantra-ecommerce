import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  MessageCircle, 
  ArrowRight, 
  Store,
  Sparkles
} from 'lucide-react';
import { EnquiryItem, StoreInfo } from '../types';
import { formatCurrency, getMultiItemWhatsAppUrl } from '../utils/helpers';

interface EnquiryBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: EnquiryItem[];
  storeInfo: StoreInfo;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBag: () => void;
  onVisitStoreClick: () => void;
}

export const EnquiryBagDrawer: React.FC<EnquiryBagDrawerProps> = ({
  isOpen,
  onClose,
  items,
  storeInfo,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onVisitStoreClick,
}) => {
  const [customNote, setCustomNote] = useState('');

  if (!isOpen) return null;

  const totalEstimate = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity, 
    0
  );

  const handleSendWhatsAppBundle = () => {
    if (items.length === 0) return;
    const url = getMultiItemWhatsAppUrl(storeInfo.whatsapp, items, customNote);
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#111116] border-l border-white/10 shadow-2xl flex flex-col justify-between">
          
          {/* Top Header */}
          <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#14141a]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#d4af37]/20 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                <ShoppingBag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Your Enquiry Bag</h3>
                <p className="text-xs text-zinc-400">
                  {items.length} {items.length === 1 ? 'item' : 'items'} shortlisted
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors"
              aria-label="Close drawer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length > 0 ? (
              <>
                <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex items-center gap-2 text-xs text-[#d4af37]">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>Send this list directly to J P Style Mantra on WhatsApp for quick confirmation & live stock check!</span>
                </div>

                <div className="space-y-3">
                  {items.map((item) => (
                    <div 
                      key={item.product.id}
                      className="p-3.5 rounded-xl bg-zinc-900/90 border border-white/5 flex gap-3 items-center justify-between"
                    >
                      <img 
                        src={item.product.images[0]} 
                        alt={item.product.name}
                        className="w-16 h-16 rounded-lg object-cover bg-black/40 shrink-0 border border-white/10"
                      />

                      <div className="flex-1 min-w-0 pr-2">
                        <h4 className="text-xs font-bold text-white truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[11px] text-zinc-400">
                          {item.selectedVariant ? item.selectedVariant.name : item.product.subCategory}
                        </p>
                        <p className="text-xs font-semibold text-[#d4af37] mt-1">
                          {formatCurrency(item.product.price)}
                        </p>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="text-zinc-500 hover:text-rose-400 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>

                        <div className="flex items-center gap-1.5 bg-black/60 rounded-lg border border-white/10 p-0.5">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, -1)}
                            className="p-1 text-zinc-400 hover:text-white"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-white px-1">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 1)}
                            className="p-1 text-zinc-400 hover:text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Optional Note for Store Desk */}
                <div className="space-y-1.5 pt-2">
                  <label className="text-xs font-medium text-zinc-400">
                    Add note for store (optional):
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Planning to visit this Saturday evening"
                    value={customNote}
                    onChange={(e) => setCustomNote(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-zinc-900 border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </>
            ) : (
              <div className="py-16 text-center space-y-4">
                <div className="w-14 h-14 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center mx-auto text-zinc-500">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Your Enquiry Bag is empty</h4>
                  <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">
                    Add watches and sunglasses you like, then send them in one go to check availability at our Dehu Road showroom.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-[#d4af37] text-black text-xs font-bold hover:bg-[#e5c158] transition-colors"
                >
                  Explore Collection
                </button>
              </div>
            )}
          </div>

          {/* Bottom Footer Actions */}
          {items.length > 0 && (
            <div className="p-5 border-t border-white/10 bg-[#14141a] space-y-3.5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-zinc-400">Estimated Total Value:</span>
                <span className="text-xl font-bold text-white tracking-tight">
                  {formatCurrency(totalEstimate)}
                </span>
              </div>

              {/* Major Action: Send All to WhatsApp */}
              <button
                onClick={handleSendWhatsAppBundle}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-lg hover:shadow-emerald-600/20 active:scale-[0.99]"
                id="drawer-send-whatsapp-all"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Send All ({items.length}) To WhatsApp</span>
              </button>

              <div className="flex items-center justify-between text-xs pt-1">
                <button
                  onClick={onClearBag}
                  className="text-zinc-500 hover:text-rose-400 transition-colors"
                >
                  Clear Bag
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onVisitStoreClick();
                  }}
                  className="text-[#d4af37] hover:underline flex items-center gap-1 font-medium"
                >
                  <Store className="w-3.5 h-3.5" />
                  <span>Visit Dehu Road Store</span>
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
