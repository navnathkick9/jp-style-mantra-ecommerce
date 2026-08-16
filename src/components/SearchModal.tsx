import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Watch, Glasses, ArrowRight, Star } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency } from '../utils/helpers';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = query.trim() === '' 
    ? products.slice(0, 4) 
    : products.filter(p => 
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.subCategory.toLowerCase().includes(query.toLowerCase()) ||
        p.shortDescription.toLowerCase().includes(query.toLowerCase())
      );

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md p-4 sm:p-6 flex items-start justify-center pt-16 sm:pt-24 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div 
        className="w-full max-w-2xl bg-[#121216] border border-white/15 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center gap-3 bg-[#15151b]">
          <Search className="w-5 h-5 text-[#d4af37] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search watches, sunglasses, aviators, chronographs, steel..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm sm:text-base text-white placeholder-zinc-500 focus:outline-none"
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 text-zinc-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button 
            onClick={onClose}
            className="text-xs px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors"
          >
            Esc
          </button>
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 sm:px-5 py-2.5 bg-black/40 border-b border-white/5 flex items-center gap-2 overflow-x-auto text-xs text-zinc-400">
          <span className="shrink-0 text-[11px] text-zinc-500">Popular:</span>
          {['Chronograph', 'Aviator', 'Stainless Steel', 'Polarized', 'Mesh', 'Cat-Eye'].map(tag => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-0.5 rounded-full bg-zinc-900 hover:bg-[#d4af37]/20 border border-white/5 hover:border-[#d4af37]/30 text-zinc-300 hover:text-white transition-colors shrink-0"
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 sm:p-5 divide-y divide-white/5 space-y-1">
          {filtered.length > 0 ? (
            filtered.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="py-3 px-3 rounded-xl hover:bg-zinc-800/60 cursor-pointer flex items-center justify-between gap-4 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-12 h-12 rounded-lg object-cover bg-zinc-900 border border-white/10 shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-semibold uppercase text-[#d4af37]">
                        {product.category} • {product.subCategory}
                      </span>
                      {product.badge && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded bg-black text-[#d4af37] border border-[#d4af37]/40 font-bold">
                          {product.badge}
                        </span>
                      )}
                    </div>
                    <h4 className="text-sm font-semibold text-white group-hover:text-[#d4af37] transition-colors truncate">
                      {product.name}
                    </h4>
                    <p className="text-xs text-zinc-400 truncate mt-0.5">
                      {product.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-sm font-bold text-white block">
                    {formatCurrency(product.price)}
                  </span>
                  <span className="text-[10px] text-emerald-400">In Stock</span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-8 text-center text-zinc-400 text-xs">
              No matching products found for "{query}". Try a different keyword.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
