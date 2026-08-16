import { Product, StoreInfo } from '../types';

export const initialStoreInfo: StoreInfo = {
  name: 'J P Style Mantra',
  tagline: 'Style That Defines You.',
  secondaryTagline: 'Watches & Sunglasses for Every Look.',
  address: 'Shop No. 4, Main Bazar Road, Near Shivaji Chowk, Dehu Road',
  area: 'Dehu Road Cantonment',
  city: 'Pune / Pimpri-Chinchwad',
  state: 'Maharashtra',
  pincode: '412101',
  phone: '+91 98220 12345',
  whatsapp: '919822012345',
  email: 'contact@jpstylemantra.com',
  openingHours: 'Mon - Sun: 10:30 AM – 9:30 PM (Open All 7 Days)',
  mapEmbedUrl: 'https://maps.google.com/maps?q=Dehu+Road+Maharashtra&t=&z=14&ie=UTF8&iwloc=&output=embed',
  googleMapsDirectionsUrl: 'https://www.google.com/maps/search/?api=1&query=Dehu+Road+Maharashtra',
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
};

export const initialProducts: Product[] = [
  {
    id: 'jp-w-01',
    name: 'Classic Black Chronograph Watch',
    category: 'watches',
    subCategory: 'Chronograph',
    gender: 'men',
    price: 1899,
    originalPrice: 2499,
    badge: 'Trending',
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.8,
    reviewsCount: 42,
    shortDescription: 'Precision multi-dial chronograph with matte black casing and genuine leather strap.',
    description: 'An iconic timepiece engineered for the modern gentleman. Features active sub-dials, scratch-resistant mineral glass, and water resistance for daily wear. Perfect for formal meetings and casual outings.',
    highlights: [
      'Active Sub-Dials & Date Display',
      'Matte Black Ion-Plated Stainless Steel Case',
      'Genuine Padded Leather Strap with Contrast Stitching',
      '30M Daily Water Resistance',
      'Japanese Quartz Movement with 2-Year Battery Life'
    ],
    specs: [
      { label: 'Movement', value: 'High-Precision Quartz' },
      { label: 'Case Diameter', value: '43 mm' },
      { label: 'Case Thickness', value: '11 mm' },
      { label: 'Strap Material', value: 'Genuine Cowhide Leather' },
      { label: 'Glass', value: 'Scratch-Resistant Hardlex Crystal' },
      { label: 'Water Resistance', value: '3 ATM / 30 Metres' }
    ],
    images: [
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Matte Black / Tan Strap', hex: '#1c1917', inStock: true },
      { name: 'All Black Stealth', hex: '#0a0a0a', inStock: true },
      { name: 'Silver / Navy Strap', hex: '#1e3a8a', inStock: true }
    ]
  },
  {
    id: 'jp-w-02',
    name: 'Premium Stainless Steel Silver Watch',
    category: 'watches',
    subCategory: 'Stainless Steel',
    gender: 'men',
    price: 2199,
    originalPrice: 2899,
    badge: 'Best Seller',
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewsCount: 56,
    shortDescription: 'Solid link stainless steel luxury timepiece with sunray emerald dial and butterfly clasp.',
    description: 'Commanding attention with its brushed silver finish and radiant deep emerald green dial. Crafted with solid 316L stainless steel links for substantial wrist presence and enduring comfort.',
    highlights: [
      'Sunray Emerald Green Dial with Luminescent Hands',
      '316L Solid Grade Stainless Steel Bracelet',
      'Double Push-Button Butterfly Deployment Clasp',
      'Scratch-Resistant Sapphire-Coated Glass',
      'In-Store Sizing Available at Dehu Road'
    ],
    specs: [
      { label: 'Movement', value: 'Japanese Quartz Movement' },
      { label: 'Case Diameter', value: '41 mm' },
      { label: 'Case Material', value: '316L Surgical Stainless Steel' },
      { label: 'Strap Width', value: '20 mm Solid Links' },
      { label: 'Water Resistance', value: '5 ATM / 50 Metres' }
    ],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Silver / Emerald Dial', hex: '#064e3b', inStock: true },
      { name: 'Silver / Royal Blue Dial', hex: '#1e40af', inStock: true },
      { name: 'Silver / Onyx Black Dial', hex: '#18181b', inStock: true }
    ]
  },
  {
    id: 'jp-w-03',
    name: 'Minimal Silver Dial Rose Gold Mesh Watch',
    category: 'watches',
    subCategory: 'Minimal Mesh',
    gender: 'women',
    price: 1599,
    originalPrice: 2199,
    badge: 'Special Pick',
    inStock: true,
    featured: true,
    newArrival: true,
    rating: 4.9,
    reviewsCount: 38,
    shortDescription: 'Ultra-slim rose gold mesh watch with minimalist sunburst silver dial.',
    description: 'Understated elegance for women. Designed with an ultra-thin 7mm profile, soft woven milanese mesh strap, and a pearlized minimalist dial that pairs effortlessly with ethnic and western wear.',
    highlights: [
      'Ultra-Slim 7mm Ergonomic Profile',
      'Adjustable Milanese Magnetic / Hook Mesh Band',
      'Hypoallergenic Rose Gold PVD Plating',
      'Minimal Clean Baton Hour Markers'
    ],
    specs: [
      { label: 'Movement', value: 'Slim Quartz Caliber' },
      { label: 'Case Diameter', value: '34 mm' },
      { label: 'Band Type', value: 'Stainless Steel Milanese Mesh' },
      { label: 'Finish', value: 'Rose Gold PVD Coating' }
    ],
    images: [
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Rose Gold / Silver Dial', hex: '#fda4af', inStock: true },
      { name: 'Champagne Gold', hex: '#fbbf24', inStock: true },
      { name: 'Polished Silver', hex: '#cbd5e1', inStock: true }
    ]
  },
  {
    id: 'jp-w-04',
    name: 'Royal Gold Vintage Octagon Watch',
    category: 'watches',
    subCategory: 'Vintage Steel',
    gender: 'unisex',
    price: 1999,
    originalPrice: 2699,
    badge: 'New Arrival',
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.7,
    reviewsCount: 29,
    shortDescription: 'Geometric retro-inspired luxury gold watch with textured champagne dial.',
    description: 'A striking statement accessory inspired by heritage haute horology. Features a bold octagonal bezel, polished bevels, and an integrated jubilee-style bracelet in rich gold finish.',
    highlights: [
      'Statement Geometric Octagonal Bezel',
      'Integrated Multi-Link Jubilee Bracelet',
      'Textured Waffle Pattern Dial with Date Window',
      'Scratch-Resistant Mineral Crystal'
    ],
    specs: [
      { label: 'Movement', value: 'Quartz Precision Movement' },
      { label: 'Case Diameter', value: '39 mm' },
      { label: 'Bezel Shape', value: 'Octagonal 8-Sided Bezel' },
      { label: 'Plating', value: 'Triple-Layer Gold IPG' }
    ],
    images: [
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Champagne Gold', hex: '#d97706', inStock: true },
      { name: 'Two-Tone Gold & Silver', hex: '#94a3b8', inStock: true }
    ]
  },
  {
    id: 'jp-w-05',
    name: 'Stealth Matte Black Military Dial Watch',
    category: 'watches',
    subCategory: 'Sport Military',
    gender: 'men',
    price: 1499,
    originalPrice: 1999,
    badge: 'Trending',
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.8,
    reviewsCount: 31,
    shortDescription: 'Rugged military-grade design with high-contrast numerals and durable silicone strap.',
    description: 'Engineered for active lifestyles, daily motorcycle commuting, and sports. High impact resin case with textured silicone strap that repels sweat and dust.',
    highlights: [
      'Luminous Hands & 24-Hour Military Markings',
      'Sweat-Proof Ergonomic Silicone Strap',
      'Shock-Resistant Composite Body',
      'Water Resistant 50M'
    ],
    specs: [
      { label: 'Movement', value: 'Shock-Absorbing Quartz' },
      { label: 'Case Diameter', value: '45 mm' },
      { label: 'Band Material', value: 'Hypoallergenic Silicone' }
    ],
    images: [
      'https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Tactical Matte Black', hex: '#171717', inStock: true },
      { name: 'Army Olive Green', hex: '#3f6212', inStock: true }
    ]
  },
  {
    id: 'jp-w-06',
    name: 'Elegance Mother-of-Pearl Petite Watch',
    category: 'watches',
    subCategory: 'Dress Watch',
    gender: 'women',
    price: 1799,
    originalPrice: 2399,
    badge: 'Popular',
    inStock: true,
    featured: false,
    newArrival: false,
    rating: 4.9,
    reviewsCount: 35,
    shortDescription: 'Delicate jewelry watch with iridescent mother-of-pearl dial and crystal indices.',
    description: 'An exquisite jewelry-inspired timepiece crafted with fine crystal markers on an authentic mother-of-pearl dial. Looks like a delicate bracelet on the wrist.',
    highlights: [
      'Iridescent Genuine Mother-of-Pearl Dial',
      'Sparkling Faceted Crystal Hour Markers',
      'Slim Jewelry Clasp Bracelet',
      'Lightweight and Comfortable All-Day Wear'
    ],
    specs: [
      { label: 'Movement', value: 'Japanese Quartz' },
      { label: 'Case Diameter', value: '28 mm' },
      { label: 'Dial Material', value: 'Mother-of-Pearl Composite' }
    ],
    images: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Rose Gold & Pearl', hex: '#fb7185', inStock: true },
      { name: 'Silver & Pearl', hex: '#e2e8f0', inStock: true }
    ]
  },
  {
    id: 'jp-s-01',
    name: "Men's Black Square Polarized Sunglasses",
    category: 'sunglasses',
    subCategory: 'Square',
    gender: 'men',
    price: 1199,
    originalPrice: 1699,
    badge: 'Trending',
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewsCount: 64,
    shortDescription: 'Bold square acetate sunglasses with HD polarized lenses and 100% UV400 protection.',
    description: 'Our top-rated modern square silhouette. Engineered with premium cellulose acetate frames and high-definition polarized TAC lenses that eliminate blinding road glare and reflections.',
    highlights: [
      'HD Polarized TAC Lenses – Zero Road Glare',
      '100% UV400 Protection (UVA & UVB Blocking)',
      'Durable 5-Barrel Steel Hinges',
      'Reinforced Matte Acetate Temple Arms',
      'Complimentary Hard Protective Case Included'
    ],
    specs: [
      { label: 'Frame Shape', value: 'Modern Square / Wayfarer' },
      { label: 'Frame Material', value: 'Premium Cellulose Acetate' },
      { label: 'Lens Tech', value: 'Triacetate Cellulose (TAC) Polarized' },
      { label: 'UV Rating', value: 'UV 400 (Category 3 Filter)' },
      { label: 'Frame Width', value: '142 mm' }
    ],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Matte Jet Black', hex: '#18181b', inStock: true },
      { name: 'Glossy Black with Dark Green Lens', hex: '#0f172a', inStock: true },
      { name: 'Dark Tortoiseshell', hex: '#78350f', inStock: true }
    ]
  },
  {
    id: 'jp-s-02',
    name: 'Premium Aviator Gold Frame Sunglasses',
    category: 'sunglasses',
    subCategory: 'Aviator',
    gender: 'unisex',
    price: 1399,
    originalPrice: 1899,
    badge: 'Best Seller',
    inStock: true,
    featured: true,
    newArrival: false,
    rating: 4.9,
    reviewsCount: 88,
    shortDescription: 'Timeless teardrop aviator frame in polished gold finish with gradient dark green lenses.',
    description: 'The definitive style statement. Lightweight alloy frame with silicone comfort nose pads and anti-reflective coated gradient lenses. A must-have for driving and sunny outdoors.',
    highlights: [
      'Ultra-Lightweight Metal Alloy Frame',
      'Gradient G-15 Green UV400 Protection Lenses',
      'Adjustable Anti-Slip Silicone Nose Pads',
      'Slim Spring-Loaded Flex Temples',
      'Iconic Teardrop Pilot Proportions'
    ],
    specs: [
      { label: 'Frame Style', value: 'Classic Pilot Aviator' },
      { label: 'Frame Metal', value: 'Corrosion-Resistant Gold Plated Alloy' },
      { label: 'Lens Material', value: 'High-Clarity Polycarbonate' },
      { label: 'Bridge Width', value: '14 mm with Soft Silicone Pads' },
      { label: 'Weight', value: '26 grams (Featherlight)' }
    ],
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Gold Frame / G-15 Green Lens', hex: '#b45309', inStock: true },
      { name: 'Silver Frame / Smoke Grey Lens', hex: '#94a3b8', inStock: true },
      { name: 'Gunmetal / Mirror Blue Lens', hex: '#334155', inStock: true }
    ]
  },
  {
    id: 'jp-s-03',
    name: 'Classic UV Protection Hexagonal Sunglasses',
    category: 'sunglasses',
    subCategory: 'Hexagonal',
    gender: 'unisex',
    price: 1299,
    originalPrice: 1799,
    badge: 'Trending',
    inStock: true,
    featured: true,
    newArrival: true,
    rating: 4.8,
    reviewsCount: 39,
    shortDescription: 'Contemporary geometric hexagonal frame with flat crystal tint lenses.',
    description: 'A viral modern classic that flatters round, oval, and square face shapes. Features crisp flat lenses set in a slender metallic hexagonal rim.',
    highlights: [
      'Geometric Hexagonal Slim Wire Frame',
      'Flat Crystal Tint Lenses with UV400 Protection',
      'Reinforced Metal Bridge and Temples',
      'Comfortable on Asian and Universal Nose Bridges'
    ],
    specs: [
      { label: 'Shape', value: 'Hexagonal Geometric' },
      { label: 'Lens Type', value: 'Flat Tint Polycarbonate UV400' },
      { label: 'Frame Material', value: 'Nickel-Free Metal Alloy' }
    ],
    images: [
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Gold / Forest Green', hex: '#166534', inStock: true },
      { name: 'Black Wire / Smoke Grey', hex: '#27272a', inStock: true },
      { name: 'Rose Gold / Warm Amber', hex: '#d97706', inStock: true }
    ]
  },
  {
    id: 'jp-s-04',
    name: 'Vintage Cat-Eye Glamour Sunglasses',
    category: 'sunglasses',
    subCategory: 'Cat-Eye',
    gender: 'women',
    price: 1149,
    originalPrice: 1599,
    badge: 'Special Pick',
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.9,
    reviewsCount: 45,
    shortDescription: 'Chic upswept cat-eye sunglasses with polished gloss frame and gradient lenses.',
    description: 'Turn heads with this glamorous silhouette. The flared browline sculpts cheekbones while providing generous sun coverage and premium styling.',
    highlights: [
      'Sculpted Upswept Cat-Eye Silhouette',
      'Gradient UV400 Protective Lenses',
      'Smooth Hand-Polished Acetate Feel',
      'Subtle Gold Accent Studs at Temples'
    ],
    specs: [
      { label: 'Frame Style', value: 'Retro Glam Cat-Eye' },
      { label: 'Lens Filter', value: 'UV400 Gradient Category 3' },
      { label: 'Gender', value: 'Women' }
    ],
    images: [
      'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Glossy Onyx Black', hex: '#09090b', inStock: true },
      { name: 'Amber Tortoiseshell', hex: '#92400e', inStock: true },
      { name: 'Milky Ivory White', hex: '#f8fafc', inStock: true }
    ]
  },
  {
    id: 'jp-s-05',
    name: 'Sport Wrap-Around Polarized Shades',
    category: 'sunglasses',
    subCategory: 'Sport Wrap',
    gender: 'men',
    price: 1349,
    originalPrice: 1799,
    badge: 'New Arrival',
    inStock: true,
    featured: false,
    newArrival: true,
    rating: 4.8,
    reviewsCount: 27,
    shortDescription: 'Aerodynamic wind-blocking wrap sunglasses designed for biking and outdoor driving.',
    description: 'Designed specifically for two-wheeler riders and sports enthusiasts in Dehu Road. Wraps comfortably around the face to shield eyes from wind, dust particles, and blinding solar reflection.',
    highlights: [
      '180-Degree Panoramic Curved Field of View',
      'Hydrophobic & Scratch-Resistant Coating',
      'Rubberized Non-Slip Ear Grips & Nose Pad',
      'Wind & Dust Deflecting Wrap Profile'
    ],
    specs: [
      { label: 'Frame Type', value: 'Aerodynamic Sport Wrap' },
      { label: 'Lens Feature', value: 'Polarized Anti-Glare Revo' },
      { label: 'Ideal For', value: 'Motorcycle Commuting, Driving, Running' }
    ],
    images: [
      'https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Carbon Black / Red Fire Revo', hex: '#dc2626', inStock: true },
      { name: 'Matte Grey / Polarized Smoke', hex: '#475569', inStock: true }
    ]
  },
  {
    id: 'jp-s-06',
    name: 'Minimalist Rimless Gradient Rectangle Sunglasses',
    category: 'sunglasses',
    subCategory: 'Rimless',
    gender: 'unisex',
    price: 1449,
    originalPrice: 1999,
    badge: 'Trending',
    inStock: true,
    featured: false,
    newArrival: false,
    rating: 4.9,
    reviewsCount: 51,
    shortDescription: 'Y2K inspired frameless rectangle lenses with bevel-cut edges and gold temples.',
    description: 'Lightweight and effortlessly cool. Diamond-cut beveled lens edges catch the light subtly, paired with slim titanium-tone alloy temples for a chic aesthetic.',
    highlights: [
      'Frameless Beveled Edge Lens Construction',
      'Warm Gradient Sunset Tint with UV400 Shield',
      'Featherweight 19g Construction',
      'Solid Screw-Mount Joint Durability'
    ],
    specs: [
      { label: 'Style', value: 'Rimless Beveled Rectangle' },
      { label: 'Lens Shade', value: 'Brown to Amber Gradient' },
      { label: 'Hinges', value: 'Precision Micro-Screw Metal' }
    ],
    images: [
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80'
    ],
    variants: [
      { name: 'Gold / Brown Gradient', hex: '#b45309', inStock: true },
      { name: 'Silver / Ocean Blue Gradient', hex: '#0284c7', inStock: true }
    ]
  }
];

export const storeFeatures = [
  {
    id: 'feat-1',
    title: 'Latest Designs',
    subtitle: 'Curated Trends',
    description: 'Fresh watches and sunglasses arrivals updated every week with modern styles and timeless classics.',
    icon: 'Sparkles',
  },
  {
    id: 'feat-2',
    title: 'Great Prices',
    subtitle: 'Unmatched Value',
    description: 'Attractive direct-store pricing with transparent value and no unnecessary middleman markups.',
    icon: 'Tag',
  },
  {
    id: 'feat-3',
    title: 'Easy WhatsApp Enquiry',
    subtitle: 'Instant Response',
    description: 'One-click WhatsApp chat to check live stock, request additional photos/videos, or reserve items.',
    icon: 'MessageCircle',
  },
  {
    id: 'feat-4',
    title: 'Visit Our Store',
    subtitle: 'Dehu Road, Maharashtra',
    description: 'Touch, feel, and try on different models in person at our welcoming showroom before you decide.',
    icon: 'Store',
  },
];

export const testimonials = [
  {
    id: 't-1',
    name: 'Rahul Kulkarni',
    location: 'Dehu Road',
    text: 'Found a stunning stainless steel watch at J P Style Mantra for half the price of big shopping malls. Great quality and friendly store owner!',
    rating: 5,
    product: 'Stainless Steel Watch'
  },
  {
    id: 't-2',
    name: 'Pooja Shinde',
    location: 'Ravet / Dehu Road',
    text: 'Sent a screenshot on WhatsApp, got an instant reply about availability, and visited the store the same evening. Loving my new cat-eye sunglasses.',
    rating: 5,
    product: 'Cat-Eye Sunglasses'
  },
  {
    id: 't-3',
    name: 'Amit Deshmukh',
    location: 'Nigdi, Pune',
    text: 'The polarized sunglasses are perfect for my daily bike ride. 100% UV protection and looks super premium.',
    rating: 5,
    product: 'Polarized Square Shades'
  }
];

export const storeFaqs = [
  {
    q: 'Where is J P Style Mantra located?',
    a: 'We are located at Dehu Road Cantonment, Maharashtra (near Shivaji Chowk). You can easily find us on Google Maps or WhatsApp us for exact live location pins.'
  },
  {
    q: 'Can I try watches and sunglasses before buying?',
    a: 'Yes, absolutely! We warmly welcome you to visit our Dehu Road store, try multiple styles, test the fit on your face or wrist, and pick the perfect accessory.'
  },
  {
    q: 'How does WhatsApp enquiry work?',
    a: 'Simply click the "Enquire on WhatsApp" button on any product. It opens your WhatsApp with the product name and code prefilled. Our store team will instantly share latest prices, color options, and real-time photos.'
  },
  {
    q: 'What payment modes are accepted at the store?',
    a: 'We accept Google Pay, PhonePe, Paytm, UPI QR codes, all major Debit/Credit Cards, and Cash.'
  }
];
