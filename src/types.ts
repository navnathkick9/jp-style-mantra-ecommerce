export type CategoryType = 'all' | 'watches' | 'sunglasses';

export type GenderType = 'all' | 'men' | 'women' | 'unisex';

export interface ProductVariant {
  name: string;
  hex: string;
  inStock: boolean;
  image?: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'watches' | 'sunglasses';
  subCategory: string; // e.g., 'Chronograph', 'Stainless Steel', 'Minimal Leather', 'Aviator', 'Square', 'Wayfarer', 'Polarized', 'Rimless'
  gender: 'men' | 'women' | 'unisex';
  price: number;
  originalPrice?: number;
  badge?: string; // 'Best Seller', 'New Arrival', 'Trending', 'Special Pick'
  inStock: boolean;
  featured: boolean;
  newArrival: boolean;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  description: string;
  highlights: string[];
  specs: {
    label: string;
    value: string;
  }[];
  images: string[];
  variants: ProductVariant[];
}

export interface StoreInfo {
  name: string;
  tagline: string;
  secondaryTagline: string;
  address: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  whatsapp: string;
  email: string;
  openingHours: string;
  mapEmbedUrl: string;
  googleMapsDirectionsUrl: string;
  instagram: string;
  facebook: string;
}

export interface EnquiryItem {
  product: Product;
  selectedVariant?: ProductVariant;
  quantity: number;
  addedAt: number;
}

export interface FilterOptions {
  category: CategoryType;
  subCategory: string;
  gender: GenderType;
  priceRange: [number, number];
  searchQuery: string;
  sortBy: 'featured' | 'price-low' | 'price-high' | 'newest' | 'rating';
  onlyInStock: boolean;
}
