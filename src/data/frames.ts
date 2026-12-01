export type FrameShape = 'Square' | 'Rectangle' | 'Round' | 'Cat-Eye' | 'Oval' | 'Aviator';
export type FrameCategory = 'Eyeglasses' | 'Sunglasses' | 'Lenses' | 'Sports';
export type FaceShape = 'Round' | 'Heart' | 'Diamond' | 'Oval' | 'Square';
export type LifeUse =
  | 'Eyeglasses'
  | 'Sunglasses'
  | 'Blue Light'
  | 'Sports'
  | 'Transitions®'
  | 'EyeQLenz™';

export interface ColorVariant {
  name: string;
  hex: string;
  secondaryHex?: string;
  finish: 'gloss' | 'matte' | 'tortoise' | 'crystal' | 'metal';
  colorFamily: 'Black' | 'Tortoise' | 'Clear' | 'Teal' | 'Pink' | 'Gold' | 'Navy';
  imageUrl?: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  verified: boolean;
  title: string;
  comment: string;
  avatarUrl: string;
  frameColor: string;
}

export interface FrameProduct {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  isSale?: boolean;
  badge?: 'Top rated' | 'Best seller' | 'New';
  shape: FrameShape;
  category: FrameCategory;
  gender: ('Women' | 'Men' | 'Kids' | 'Unisex')[];
  collections: string[];
  lifeUses: LifeUse[];
  faceShapes: FaceShape[];
  material: string;
  size: 'Narrow' | 'Medium' | 'Wide';
  frameCode: string;
  frameWidthMm: number;
  bridgeMm: number;
  lensWidthMm: number;
  lensHeightMm: number;
  templeMm: number;
  rxRange: string;
  pdRange: string;
  progressive: boolean;
  bifocal: boolean;
  deliveryDate: string;
  rating: number;
  reviewCount: number;
  isTrending?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
  imageUrl: string;
  colors: ColorVariant[];
  reviews: ReviewItem[];
  description: string;
}

export interface LensPackage {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  tintType: 'clear' | 'bluelight' | 'transitions' | 'sun';
}

export interface PrescriptionConfig {
  type: 'Single Vision' | 'Non-Prescription' | 'Progressive';
  odSphere: number;
  osSphere: number;
  pd: number;
}

export interface CartItem {
  cartItemId: string;
  frameId: string;
  colorIndex: number;
  lensPackageId: string;
  prescription: PrescriptionConfig;
  quantity: number;
}

export interface MyLookPhoto {
  id: string;
  frameId: string;
  colorIndex: number;
  imageDataUrl: string;
  capturedAt: string;
  pdMeasured?: number;
}

export interface CatalogFilter {
  title: string;
  category?: FrameCategory;
  shape?: FrameShape;
  faceShape?: FaceShape;
  lifeUse?: LifeUse;
  gender?: 'Women' | 'Men' | 'Kids' | 'Unisex';
  collection?: string;
  colorFamily?: string;
  exactPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  trendingOnly?: boolean;
  searchQuery?: string;
}

export const GENERATED_ASSETS = {
  heroCampaign: '/src/assets/images/hero_zenni_campaign_1796144590693.jpg',
  modelTryOn: '/src/assets/images/model_tryon_portrait_1796144591227.jpg',
  modelMan: '/src/assets/images/model_man_portrait_1796144592061.jpg',
  modelWomanBob: '/src/assets/images/model_woman_bob_1796144591825.jpg',
  modelSquareFace: '/src/assets/images/model_square_face_1796144593193.jpg',
  collectionFlatlay: '/src/assets/images/eyewear_collection_flatlay_1796144592895.jpg',
};

export const FACE_SHAPE_ASSETS: Record<FaceShape, string> = {
  Round: '/assets/faces/round.png',
  Heart: '/assets/faces/heart.png',
  Diamond: '/assets/faces/diamond.png',
  Oval: '/assets/faces/oval.png',
  Square: '/assets/faces/square.png',
};

export const LENS_PACKAGES: LensPackage[] = [
  {
    id: 'standard-clear',
    name: 'Standard Clear 1.57',
    subtitle: 'Scratch-resistant & UV400 protection included',
    price: 0,
    tintType: 'clear',
  },
  {
    id: 'blokz-blue',
    name: 'BlueShield™ Blue Light',
    subtitle: 'Filters high-energy blue light from screens & sun',
    price: 16.95,
    tintType: 'bluelight',
  },
  {
    id: 'transitions-gens',
    name: 'Transitions® Gen S™',
    subtitle: 'Ultra-responsive light-adaptive indoor to outdoor tint',
    price: 55.0,
    tintType: 'transitions',
  },
];

export const FRAMES_CATALOG: FrameProduct[] = [
  {
    id: 'square-2020121',
    sku: '#2020121',
    name: 'Oceanic Square',
    subtitle: 'Signature Lightweight Acetate',
    price: 29.95,
    badge: 'Top rated',
    shape: 'Square',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['Best Sellers', 'Winter Palette'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Round', 'Oval', 'Heart'],
    material: 'Hand-finished Acetate',
    size: 'Medium',
    frameCode: '53 □ 17 - 140',
    frameWidthMm: 130,
    bridgeMm: 17,
    lensWidthMm: 53,
    lensHeightMm: 43,
    templeMm: 140,
    rxRange: '-20.00 ~ +12.00',
    pdRange: '56 ~ 76 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.8,
    reviewCount: 2418,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/frames/teal-square.png',
    description:
      'Architectural square proportions with sculpted saddle bridge and spring hinges for all-day prescription comfort.',
    colors: [
      {
        name: 'Seafoam Teal',
        hex: '#256D7B',
        finish: 'crystal',
        colorFamily: 'Teal',
        imageUrl: '/assets/frames/teal-square.png',
      },
      {
        name: 'Obsidian Black',
        hex: '#14171A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/black-feather-square.png',
      },
      {
        name: 'Champagne Blush',
        hex: '#D8C7C4',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/frames/champagne-square.png',
      },
      {
        name: 'Forest Emerald',
        hex: '#194A43',
        finish: 'gloss',
        colorFamily: 'Teal',
        imageUrl: '/assets/frames/forest-square.png',
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Maya Lin',
        location: 'Seattle, WA',
        rating: 5,
        date: 'Nov 19, 2026',
        verified: true,
        title: 'Crisp fit and feels half the weight of boutique frames',
        comment: 'Ordered with BlueShield lenses. The 53mm lens width sits perfectly on my cheeks with zero slipping.',
        avatarUrl: GENERATED_ASSETS.modelWomanBob,
        frameColor: 'Seafoam Teal',
      },
      {
        id: 'rev-2',
        author: 'Daniel Reyes',
        location: 'Austin, TX',
        rating: 5,
        date: 'Nov 12, 2026',
        verified: true,
        title: 'My daily workhorse frame',
        comment: 'Third time ordering this silhouette in a new finish. Fast delivery and spotless Rx accuracy.',
        avatarUrl: GENERATED_ASSETS.modelMan,
        frameColor: 'Obsidian Black',
      },
    ],
  },
  {
    id: 'ecobloomz-4453225',
    sku: '#4453225',
    name: 'Rose Tortoise Bridge',
    subtitle: 'Bio-Acetate Botanical Edition',
    price: 32.95,
    badge: 'Best seller',
    shape: 'Square',
    category: 'Eyeglasses',
    gender: ['Women', 'Unisex'],
    collections: ['Best Sellers', 'EcoBloomz', 'Winter Palette'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'EyeQLenz™'],
    faceShapes: ['Round', 'Oval', 'Diamond'],
    material: 'Plant-Based Bio-Acetate',
    size: 'Medium',
    frameCode: '52 □ 18 - 142',
    frameWidthMm: 134,
    bridgeMm: 18,
    lensWidthMm: 52,
    lensHeightMm: 40,
    templeMm: 142,
    rxRange: '-14.00 ~ +8.00',
    pdRange: '58 ~ 74 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.9,
    reviewCount: 1184,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/frames/rose-tortoise-square.png',
    description:
      'Crafted from renewable cellulose bio-acetate with warm blush tortoise mottling and brushed gold bridge.',
    colors: [
      {
        name: 'Blush Tortoise',
        hex: '#C68B77',
        secondaryHex: '#3B231D',
        finish: 'tortoise',
        colorFamily: 'Tortoise',
        imageUrl: '/assets/frames/rose-tortoise-square.png',
      },
      {
        name: 'Forest Emerald',
        hex: '#194A43',
        finish: 'gloss',
        colorFamily: 'Teal',
        imageUrl: '/assets/frames/forest-square.png',
      },
      {
        name: 'Prism Pastel',
        hex: '#E07AA7',
        finish: 'crystal',
        colorFamily: 'Pink',
        imageUrl: '/assets/frames/prism-square.png',
      },
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Elena Gomez',
        location: 'Denver, CO',
        rating: 5,
        date: 'Nov 22, 2026',
        verified: true,
        title: 'Warm tortoise tones glow in sunlight',
        comment: 'The bio-acetate feels silky and sturdy. Looks way more expensive than boutique frames.',
        avatarUrl: GENERATED_ASSETS.modelSquareFace,
        frameColor: 'Blush Tortoise',
      },
    ],
  },
  {
    id: 'kittles-oval-1124515',
    sku: '#1124515',
    name: 'Blush Studio Oval',
    subtitle: 'Ultra-Light Editorial Silhouette',
    price: 23.95,
    badge: 'New',
    shape: 'Oval',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['New Arrivals', 'Featherlite™'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Square', 'Diamond', 'Heart'],
    material: 'Featherlite™ TR90 + Alloy',
    size: 'Medium',
    frameCode: '49 □ 20 - 140',
    frameWidthMm: 128,
    bridgeMm: 20,
    lensWidthMm: 49,
    lensHeightMm: 41,
    templeMm: 140,
    rxRange: '-12.00 ~ +8.00',
    pdRange: '55 ~ 73 mm',
    progressive: true,
    bifocal: false,
    deliveryDate: 'Sat, Dec 5',
    rating: 4.7,
    reviewCount: 539,
    isTrending: true,
    isNew: true,
    imageUrl: '/assets/frames/blush-oval.png',
    description:
      'Softly curved oval rims balance sharper jawlines while weighing under 12 grams with slim rose temples.',
    colors: [
      {
        name: 'Rosewood Quartz',
        hex: '#D99E9A',
        finish: 'crystal',
        colorFamily: 'Pink',
        imageUrl: '/assets/frames/blush-oval.png',
      },
      {
        name: 'Noir Gold Temple',
        hex: '#1E242B',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/round-black-gold.png',
      },
      {
        name: 'Crystal Skyline',
        hex: '#DCE3E8',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/frames/skyline-clear.png',
      },
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'Claire Bennett',
        location: 'Chicago, IL',
        rating: 5,
        date: 'Nov 25, 2026',
        verified: true,
        title: 'Softens my square jawline effortlessly',
        comment: 'Super light on the nose bridge. Rosewood Quartz adds warmth without overpowering my face.',
        avatarUrl: GENERATED_ASSETS.modelTryOn,
        frameColor: 'Rosewood Quartz',
      },
    ],
  },
  {
    id: 'square-clear-2031923',
    sku: '#2031923',
    name: 'Square Glasses Clear',
    subtitle: 'Essential $6.95 Crystal Frame',
    price: 6.95,
    badge: 'Best seller',
    shape: 'Square',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['Best Sellers', 'Winter Palette'],
    lifeUses: ['Eyeglasses', 'Blue Light'],
    faceShapes: ['Round', 'Oval', 'Heart'],
    material: 'Flexible Polycarbonate',
    size: 'Wide',
    frameCode: '54 □ 16 - 144',
    frameWidthMm: 136,
    bridgeMm: 16,
    lensWidthMm: 54,
    lensHeightMm: 44,
    templeMm: 144,
    rxRange: '-10.00 ~ +6.00',
    pdRange: '58 ~ 78 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.6,
    reviewCount: 4820,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/frames/clear-square.png',
    description:
      'Our iconic everyday value square frame in luminous transparent crystal finishes—lightweight, crisp, and effortless.',
    colors: [
      {
        name: 'Glacier Clear',
        hex: '#E3E9EE',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/frames/clear-square.png',
      },
      {
        name: 'Champagne Clear',
        hex: '#E0CFCB',
        finish: 'crystal',
        colorFamily: 'Pink',
        imageUrl: '/assets/frames/champagne-square.png',
      },
      {
        name: 'Seafoam Translucent',
        hex: '#256D7B',
        finish: 'crystal',
        colorFamily: 'Teal',
        imageUrl: '/assets/frames/teal-square.png',
      },
      {
        name: 'Jet Black',
        hex: '#111827',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/black-feather-square.png',
      },
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Marcus Cho',
        location: 'San Jose, CA',
        rating: 5,
        date: 'Nov 17, 2026',
        verified: true,
        title: 'Unbeatable $6.95 backup & desk pair',
        comment: 'Clear crystal goes with every outfit. Kept one at the office and one in my backpack.',
        avatarUrl: GENERATED_ASSETS.modelMan,
        frameColor: 'Glacier Clear',
      },
    ],
  },
  {
    id: 'featherlite-7819212',
    sku: '#7819212',
    name: 'Featherlite™ Rectangle',
    subtitle: 'Weightless Titanium & TR90',
    price: 17.95,
    badge: 'Top rated',
    shape: 'Rectangle',
    category: 'Eyeglasses',
    gender: ['Men', 'Women', 'Unisex'],
    collections: ['Featherlite™', 'Best Sellers'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Round', 'Oval', 'Square'],
    material: 'Memory Titanium / TR90',
    size: 'Medium',
    frameCode: '54 □ 17 - 145',
    frameWidthMm: 135,
    bridgeMm: 17,
    lensWidthMm: 54,
    lensHeightMm: 38,
    templeMm: 145,
    rxRange: '-16.00 ~ +10.00',
    pdRange: '58 ~ 76 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.9,
    reviewCount: 1620,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/frames/gunmetal-rect.png',
    description:
      'Engineered to feel barely there at 9.8 grams with adjustable silicone nose pads and flex-memory temples.',
    colors: [
      {
        name: 'Graphite Slate',
        hex: '#4B5563',
        finish: 'metal',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/gunmetal-rect.png',
      },
      {
        name: 'Matte Carbon',
        hex: '#18181B',
        finish: 'matte',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/matte-black-rect.png',
      },
      {
        name: 'Noir Feather',
        hex: '#111827',
        finish: 'matte',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/black-feather-square.png',
      },
    ],
    reviews: [
      {
        id: 'rev-6',
        author: 'Liam Patel',
        location: 'Boston, MA',
        rating: 5,
        date: 'Nov 21, 2026',
        verified: true,
        title: 'Zero bridge marks after 12-hour shifts',
        comment: 'Featherlite really lives up to the name. Nose pads adjust cleanly and lenses stay crystal sharp.',
        avatarUrl: GENERATED_ASSETS.modelMan,
        frameColor: 'Graphite Slate',
      },
    ],
  },
  {
    id: 'aviator-1118614',
    sku: '#1118614',
    name: 'Bravo Browline Gold',
    subtitle: 'Architectural Gold & Acetate Rim',
    price: 17.95,
    badge: 'Best seller',
    shape: 'Aviator',
    category: 'Eyeglasses',
    gender: ['Men', 'Women', 'Unisex'],
    collections: ['Best Sellers', 'New Arrivals'],
    lifeUses: ['Eyeglasses', 'Sunglasses', 'Transitions®', 'EyeQLenz™'],
    faceShapes: ['Oval', 'Square', 'Heart'],
    material: 'Polished Stainless Steel + Acetate',
    size: 'Medium',
    frameCode: '55 □ 16 - 145',
    frameWidthMm: 137,
    bridgeMm: 16,
    lensWidthMm: 55,
    lensHeightMm: 46,
    templeMm: 145,
    rxRange: '-12.00 ~ +8.00',
    pdRange: '59 ~ 77 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.8,
    reviewCount: 4120,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/frames/browline-gold.png',
    description:
      'Classic club browline silhouette pairing bold dark upper rims with brushed gold lower wire and nose pads.',
    colors: [
      {
        name: 'Black & Satin Gold',
        hex: '#C69D4E',
        finish: 'metal',
        colorFamily: 'Gold',
        imageUrl: '/assets/frames/browline-gold.png',
      },
      {
        name: 'Gunmetal Steel',
        hex: '#525B66',
        finish: 'metal',
        colorFamily: 'Navy',
        imageUrl: '/assets/frames/gunmetal-rect.png',
      },
    ],
    reviews: [
      {
        id: 'rev-7',
        author: 'Noah Alvarez',
        location: 'Miami, FL',
        rating: 5,
        date: 'Nov 15, 2026',
        verified: true,
        title: 'Classic browline with Transitions Gen S',
        comment: 'Darkens outdoors in seconds and looks sharp indoors for meetings.',
        avatarUrl: GENERATED_ASSETS.modelMan,
        frameColor: 'Black & Satin Gold',
      },
    ],
  },
  {
    id: 'sienna-cateye-4447819',
    sku: '#4447819',
    name: 'Emerald Glitter Cat-Eye',
    subtitle: 'Sculpted Upswept Acetate',
    price: 27.95,
    badge: 'Top rated',
    shape: 'Cat-Eye',
    category: 'Eyeglasses',
    gender: ['Women'],
    collections: ['Best Sellers', 'Winter Palette', 'New Arrivals'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'EyeQLenz™'],
    faceShapes: ['Diamond', 'Round', 'Square', 'Oval'],
    material: 'Gloss Hand-Polished Acetate',
    size: 'Medium',
    frameCode: '51 □ 18 - 140',
    frameWidthMm: 131,
    bridgeMm: 18,
    lensWidthMm: 51,
    lensHeightMm: 42,
    templeMm: 140,
    rxRange: '-14.00 ~ +10.00',
    pdRange: '56 ~ 74 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.9,
    reviewCount: 1945,
    isTrending: true,
    isNew: true,
    imageUrl: '/assets/frames/emerald-cateye.png',
    description:
      'Lifted winged corners flatter cheekbones while subtle shimmering emerald and ruby acetates catch natural light.',
    colors: [
      {
        name: 'Emerald Shimmer',
        hex: '#2F5E4E',
        finish: 'gloss',
        colorFamily: 'Teal',
        imageUrl: '/assets/frames/emerald-cateye.png',
      },
      {
        name: 'Faceted Crystal',
        hex: '#E2E8F0',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/frames/crystal-cateye.png',
      },
      {
        name: 'Ruby Crimson',
        hex: '#8C1D2C',
        finish: 'gloss',
        colorFamily: 'Pink',
        imageUrl: '/assets/frames/ruby-cateye.png',
      },
      {
        name: 'Noir & Crystal',
        hex: '#111827',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/noir-cateye.png',
      },
    ],
    reviews: [
      {
        id: 'rev-8',
        author: 'Sofia Morales',
        location: 'San Diego, CA',
        rating: 5,
        date: 'Nov 24, 2026',
        verified: true,
        title: 'Most complimented frames I have ever owned',
        comment: 'The subtle cat-eye lift is classy rather than exaggerated. Fits my medium bridge comfortably.',
        avatarUrl: GENERATED_ASSETS.modelSquareFace,
        frameColor: 'Emerald Shimmer',
      },
    ],
  },
  {
    id: 'blokz-horizon-1912521',
    sku: '#1912521',
    name: 'Skyline Keyhole Round',
    subtitle: 'Retro Academic Round',
    price: 15.95,
    originalPrice: 21.95,
    isSale: true,
    badge: 'Best seller',
    shape: 'Round',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['Winter Palette', 'BlueShield™'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Square', 'Diamond', 'Heart'],
    material: 'Keyhole Acetate',
    size: 'Narrow',
    frameCode: '48 □ 21 - 140',
    frameWidthMm: 126,
    bridgeMm: 21,
    lensWidthMm: 48,
    lensHeightMm: 45,
    templeMm: 140,
    rxRange: '-14.00 ~ +8.00',
    pdRange: '54 ~ 72 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.7,
    reviewCount: 1430,
    isBestSeller: true,
    imageUrl: '/assets/frames/skyline-clear.png',
    description:
      'Vintage keyhole nose bridge meets rounded geometry with silver pin rivets at the temple corners.',
    colors: [
      {
        name: 'Crystal Skyline',
        hex: '#DCE3E8',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/frames/skyline-clear.png',
      },
      {
        name: 'Noir Gold Accent',
        hex: '#14171A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/round-black-gold.png',
      },
    ],
    reviews: [
      {
        id: 'rev-9',
        author: 'Hannah Kim',
        location: 'Portland, OR',
        rating: 5,
        date: 'Nov 10, 2026',
        verified: true,
        title: 'Perfect narrow-medium keyhole fit',
        comment: 'Finally a round frame that does not pinch my nose or slide down.',
        avatarUrl: GENERATED_ASSETS.modelWomanBob,
        frameColor: 'Crystal Skyline',
      },
    ],
  },
  {
    id: 'solstice-sun-1145925',
    sku: '#1145925',
    name: 'Noir Polarized Cat-Eye',
    subtitle: 'UV400 Polarized Sunglasses',
    price: 24.95,
    originalPrice: 34.95,
    isSale: true,
    badge: 'Top rated',
    shape: 'Cat-Eye',
    category: 'Sunglasses',
    gender: ['Women', 'Unisex'],
    collections: ['Winter Palette', 'Best Sellers'],
    lifeUses: ['Sunglasses', 'EyeQLenz™'],
    faceShapes: ['Oval', 'Round', 'Square'],
    material: 'High-Density Acetate',
    size: 'Medium',
    frameCode: '52 □ 19 - 142',
    frameWidthMm: 134,
    bridgeMm: 19,
    lensWidthMm: 52,
    lensHeightMm: 44,
    templeMm: 142,
    rxRange: '-10.00 ~ +6.00',
    pdRange: '57 ~ 74 mm',
    progressive: true,
    bifocal: false,
    deliveryDate: 'Sat, Dec 5',
    rating: 4.8,
    reviewCount: 892,
    imageUrl: '/assets/frames/noir-cateye.png',
    description:
      'Glare-cutting polarized sun lenses mounted in bold sculpted frames built for bright coastal drives.',
    colors: [
      {
        name: 'Jet Crystal',
        hex: '#111827',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/noir-cateye.png',
      },
      {
        name: 'Ruby Crimson',
        hex: '#8C1D2C',
        finish: 'gloss',
        colorFamily: 'Pink',
        imageUrl: '/assets/frames/ruby-cateye.png',
      },
    ],
    reviews: [
      {
        id: 'rev-10',
        author: 'Ava Johnson',
        location: 'Santa Monica, CA',
        rating: 5,
        date: 'Nov 18, 2026',
        verified: true,
        title: 'Prescription polarized sunnies for under $50',
        comment: 'Blocks harsh road glare completely and sits comfortably during runs.',
        avatarUrl: GENERATED_ASSETS.modelTryOn,
        frameColor: 'Jet Crystal',
      },
    ],
  },
  {
    id: 'aeroshield-sport-7088116',
    sku: '#7088116',
    name: 'AeroShield Sports',
    subtitle: 'Impact-Resistant Active Frame',
    price: 28.95,
    originalPrice: 35.95,
    isSale: true,
    badge: 'New',
    shape: 'Rectangle',
    category: 'Sports',
    gender: ['Men', 'Women', 'Unisex'],
    collections: ['New Arrivals', 'Featherlite™'],
    lifeUses: ['Sports', 'Sunglasses', 'Transitions®'],
    faceShapes: ['Oval', 'Square', 'Round'],
    material: 'Grip-Rubberized TR90',
    size: 'Wide',
    frameCode: '56 □ 17 - 138',
    frameWidthMm: 138,
    bridgeMm: 17,
    lensWidthMm: 56,
    lensHeightMm: 40,
    templeMm: 138,
    rxRange: '-8.00 ~ +6.00',
    pdRange: '60 ~ 78 mm',
    progressive: false,
    bifocal: false,
    deliveryDate: 'Sat, Dec 5',
    rating: 4.7,
    reviewCount: 418,
    isNew: true,
    imageUrl: '/assets/frames/matte-black-rect.png',
    description:
      'Sweat-grip temple tips and ventilated wrap curvature engineered for cycling, pickleball, and trail running.',
    colors: [
      {
        name: 'Matte Carbon',
        hex: '#1F2937',
        finish: 'matte',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/matte-black-rect.png',
      },
      {
        name: 'Gunmetal Alloy',
        hex: '#4B5563',
        finish: 'metal',
        colorFamily: 'Navy',
        imageUrl: '/assets/frames/gunmetal-rect.png',
      },
    ],
    reviews: [
      {
        id: 'rev-11',
        author: 'Devon Brooks',
        location: 'Boulder, CO',
        rating: 5,
        date: 'Nov 20, 2026',
        verified: true,
        title: 'Zero bounce on gravel rides',
        comment: 'Rubberized nose pad locks right in place even during steep climbs.',
        avatarUrl: GENERATED_ASSETS.modelMan,
        frameColor: 'Matte Carbon',
      },
    ],
  },
  {
    id: 'junior-flex-2041118',
    sku: '#2041118',
    name: 'Prism Flex Square',
    subtitle: 'Lightweight Gradient Everyday Frame',
    price: 19.95,
    badge: 'Top rated',
    shape: 'Square',
    category: 'Eyeglasses',
    gender: ['Kids', 'Women', 'Unisex'],
    collections: ['Best Sellers', 'Featherlite™'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Sports'],
    faceShapes: ['Oval', 'Round', 'Heart'],
    material: '180° Flex TR90',
    size: 'Narrow',
    frameCode: '45 □ 16 - 128',
    frameWidthMm: 118,
    bridgeMm: 16,
    lensWidthMm: 45,
    lensHeightMm: 36,
    templeMm: 128,
    rxRange: '-10.00 ~ +8.00',
    pdRange: '48 ~ 62 mm',
    progressive: false,
    bifocal: false,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.9,
    reviewCount: 980,
    imageUrl: '/assets/frames/prism-square.png',
    description:
      'Memory polymer bends without snapping, paired with playful rainbow crystal tint for school and creative studios.',
    colors: [
      {
        name: 'Prism Rainbow',
        hex: '#E07AA7',
        finish: 'crystal',
        colorFamily: 'Pink',
        imageUrl: '/assets/frames/prism-square.png',
      },
      {
        name: 'Crystal Clear',
        hex: '#E3E9EE',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/frames/clear-square.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'lumina-eyeqlenz-4460129',
    sku: '#4460129',
    name: 'Lumina EyeQLenz™',
    subtitle: '4-in-1 Blue, UV, IR & Tint Shield',
    price: 21.95,
    badge: 'New',
    shape: 'Round',
    category: 'Lenses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['New Arrivals', 'EyeQLenz™'],
    lifeUses: ['EyeQLenz™', 'Blue Light', 'Transitions®', 'Eyeglasses'],
    faceShapes: ['Square', 'Oval', 'Heart', 'Diamond'],
    material: 'Acetate + Gold Core Wire',
    size: 'Medium',
    frameCode: '50 □ 19 - 142',
    frameWidthMm: 132,
    bridgeMm: 19,
    lensWidthMm: 50,
    lensHeightMm: 45,
    templeMm: 142,
    rxRange: '-14.00 ~ +8.00',
    pdRange: '56 ~ 74 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: 'Fri, Dec 4',
    rating: 4.9,
    reviewCount: 612,
    isNew: true,
    imageUrl: '/assets/frames/round-black-gold.png',
    description:
      'All-day optical defense combining indoor blue-light filtering, infrared reflection, and outdoor photochromic darkening.',
    colors: [
      {
        name: 'Noir & Gold Accent',
        hex: '#14171A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/frames/round-black-gold.png',
      },
      {
        name: 'Crystal Skyline',
        hex: '#DFD7CE',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/frames/skyline-clear.png',
      },
    ],
    reviews: [],
  },
];

export function filterFrames(frames: FrameProduct[], filter: CatalogFilter): FrameProduct[] {
  return frames.filter((frame) => {
    if (filter.category && filter.category !== 'Lenses') {
      if (frame.category !== filter.category && !frame.lifeUses.includes(filter.category as LifeUse)) {
        return false;
      }
    } else if (filter.category === 'Lenses') {
      if (
        frame.category !== 'Lenses' &&
        !frame.lifeUses.includes('Blue Light') &&
        !frame.lifeUses.includes('Transitions®') &&
        !frame.lifeUses.includes('EyeQLenz™')
      ) {
        return false;
      }
    }
    if (filter.shape && frame.shape !== filter.shape) return false;
    if (filter.faceShape && !frame.faceShapes.includes(filter.faceShape)) return false;
    if (filter.lifeUse && !frame.lifeUses.includes(filter.lifeUse)) return false;
    if (filter.gender && !frame.gender.includes(filter.gender)) return false;
    if (filter.collection && !frame.collections.includes(filter.collection)) return false;
    if (filter.colorFamily && !frame.colors.some((c) => c.colorFamily === filter.colorFamily)) return false;
    if (filter.exactPrice !== undefined && Math.abs(frame.price - filter.exactPrice) > 0.01) return false;
    if (filter.maxPrice !== undefined && frame.price >= filter.maxPrice) return false;
    if (filter.onSale && !frame.isSale) return false;
    if (filter.trendingOnly && !frame.isTrending) return false;
    if (filter.searchQuery) {
      const q = filter.searchQuery.toLowerCase().trim();
      const haystack = [
        frame.name,
        frame.subtitle,
        frame.sku,
        frame.shape,
        frame.category,
        frame.material,
        ...frame.collections,
        ...frame.lifeUses,
        ...frame.colors.map((c) => c.name),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
