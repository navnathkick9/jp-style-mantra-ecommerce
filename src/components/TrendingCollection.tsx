import React, { useState, useMemo } from 'react';
import { 
  Watch, 
  Glasses, 
  Sparkles, 
  Search, 
  SlidersHorizontal, 
  X, 
  RotateCcw,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import { Product, StoreInfo, CategoryType, GenderType, FilterOptions } from '../types';
import { ProductCard } from './ProductCard';

interface TrendingCollectionProps {
  products: Product[];
  storeInfo: StoreInfo;
  activeCategory: CategoryType;
  onCategoryChange: (category: CategoryType, subCategory?: string) => void;
  onOpenProductModal: (product: Product) => void;
  onAddToEnquiry: (product: Product) => void;
  enquiryBagIds: string[];
}

export const TrendingCollection: React.FC<TrendingCollectionProps> = ({
  products,
  storeInfo,
  activeCategory,
  onCategoryChange,
  onOpenProductModal,
  onAddToEnquiry,
  enquiryBagIds,
}) => {
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<GenderType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [maxPrice, setMaxPrice] = useState<number>(3500);

  // Available sub-categories based on active main category
  const subCategoryOptions = useMemo(() => {
    if (activeCategory === 'watches') {
      return ['all', 'Chronograph', 'Stainless Steel', 'Minimal Mesh', 'Vintage Steel', 'Sport Military', 'Dress Watch'];
    }
    if (activeCategory === 'sunglasses') {
      return ['all', 'Square', 'Aviator', 'Hexagonal', 'Cat-Eye', 'Sport Wrap', 'Rimless'];
    }
    return ['all', 'Chronograph', 'Stainless Steel', 'Aviator', 'Square', 'Hexagonal', 'Cat-Eye'];
  }, [activeCategory]);

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Sub-category filter
      if (selectedSubCategory !== 'all' && item.subCategory.toLowerCase() !== selectedSubCategory.toLowerCase()) {
        return false;
      }
      // Gender filter
      if (selectedGender !== 'all' && item.gender !== selectedGender && item.gender !== 'unisex') {
        return false;
      }
      // Max price filter
      if (item.price > maxPrice) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesCategory = item.category.toLowerCase().includes(query);
        const matchesSub = item.subCategory.toLowerCase().includes(query);
        const matchesDesc = item.shortDescription.toLowerCase().includes(query);
        const matchesHighlights = item.highlights.some(h => h.toLowerCase().includes(query));
        if (!matchesName && !matchesCategory && !matchesSub && !matchesDesc && !matchesHighlights) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      // Default: featured first, then newArrivals
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return 0;
    });
  }, [products, activeCategory, selectedSubCategory, selectedGender, maxPrice, searchQuery, sortBy]);

  const handleResetFilters = () => {
    onCategoryChange('all');
    setSelectedSubCategory('all');
    setSelectedGender('all');
    setSearchQuery('');
    setMaxPrice(3500);
    setSortBy('featured');
  };

  const hasActiveFilters = activeCategory !== 'all' || selectedSubCategory !== 'all' || selectedGender !== 'all' || searchQuery !== '' || maxPrice < 3500;

  return (
    <section id="collection" className="py-16 sm:py-24 bg-[#09090b] relative scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#18181e] border border-white/10 text-xs text-[#d4af37] font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              In-Store & Online Selection
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-serif">
              Trending Collection
            </h2>
            <p className="mt-1 text-sm sm:text-base text-zinc-400">
              Popular styles available at J P Style Mantra • Dehu Road
            </p>
          </div>

          {/* Result Counter & Reset Button */}
          <div className="flex items-center gap-3">
            <span className="text-xs text-zinc-400">
              Showing <strong className="text-white font-semibold">{filteredProducts.length}</strong> styles
            </span>
            {hasActiveFilters && (
              <button
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-xs text-[#d4af37] hover:underline"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>
        </div>

        {/* Primary Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 max-w-full">
            <button
              onClick={() => {
                onCategoryChange('all');
                setSelectedSubCategory('all');
              }}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === 'all'
                  ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20 font-bold'
                  : 'bg-[#18181e] hover:bg-[#222228] text-zinc-300 border border-white/5'
              }`}
              id="filter-tab-all"
            >
              All Collection ({products.length})
            </button>

            <button
              onClick={() => {
                onCategoryChange('watches');
                setSelectedSubCategory('all');
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === 'watches'
                  ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20 font-bold'
                  : 'bg-[#18181e] hover:bg-[#222228] text-zinc-300 border border-white/5'
              }`}
              id="filter-tab-watches"
            >
              <Watch className="w-4 h-4" />
              <span>Watches ({products.filter(p => p.category === 'watches').length})</span>
            </button>

            <button
              onClick={() => {
                onCategoryChange('sunglasses');
                setSelectedSubCategory('all');
              }}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeCategory === 'sunglasses'
                  ? 'bg-[#d4af37] text-black shadow-lg shadow-[#d4af37]/20 font-bold'
                  : 'bg-[#18181e] hover:bg-[#222228] text-zinc-300 border border-white/5'
              }`}
              id="filter-tab-sunglasses"
            >
              <Glasses className="w-4 h-4" />
              <span>Sunglasses ({products.filter(p => p.category === 'sunglasses').length})</span>
            </button>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs text-zinc-400 hidden sm:inline">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-[#18181e] border border-white/10 rounded-xl px-3 py-2 text-xs text-zinc-200 focus:outline-none focus:border-[#d4af37] transition-colors cursor-pointer"
            >
              <option value="featured">Featured Picks</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Secondary Sub-filters & Search Bar Bar */}
        <div className="py-4 space-y-3">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search styles, metals, aviator, black..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#141418] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]/60"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Gender Switcher */}
            <div className="flex items-center gap-1 bg-[#141418] p-1 rounded-xl border border-white/10 self-start md:self-auto">
              <span className="text-[11px] text-zinc-500 px-2">For:</span>
              {(['all', 'men', 'women', 'unisex'] as GenderType[]).map((g) => (
                <button
                  key={g}
                  onClick={() => setSelectedGender(g)}
                  className={`px-3 py-1 rounded-lg text-xs capitalize transition-all ${
                    selectedGender === g
                      ? 'bg-[#d4af37]/20 text-[#d4af37] font-semibold border border-[#d4af37]/40'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>

            {/* Sub-category Quick Chips */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1">
              {subCategoryOptions.map((sub) => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubCategory(sub)}
                  className={`px-3 py-1 rounded-lg text-xs capitalize whitespace-nowrap transition-colors border ${
                    selectedSubCategory.toLowerCase() === sub.toLowerCase()
                      ? 'bg-white text-black font-semibold border-white'
                      : 'bg-zinc-900 text-zinc-400 hover:text-white border-white/5'
                  }`}
                >
                  {sub === 'all' ? 'All Styles' : sub}
                </button>
              ))}
            </div>

          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 pt-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                storeInfo={storeInfo}
                onOpenDetails={onOpenProductModal}
                onAddToEnquiry={onAddToEnquiry}
                isInEnquiryBag={enquiryBagIds.includes(product.id)}
              />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="py-16 text-center bg-[#111116] rounded-2xl border border-white/5 p-8 max-w-md mx-auto my-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#18181e] border border-white/10 flex items-center justify-center mx-auto text-[#d4af37]">
              <Search className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">No exact matches found</h3>
              <p className="text-xs text-zinc-400 mt-1">
                Try adjusting your search keywords, gender filter, or price limit.
              </p>
            </div>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 rounded-xl bg-[#d4af37] text-black text-xs font-bold hover:bg-[#e5c158] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
