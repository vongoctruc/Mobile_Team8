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
  colorFamily: 'Black' | 'Tortoise' | 'Clear' | 'Olive' | 'Amber' | 'Silver';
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
  series: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  isSale?: boolean;
  badge?: 'Signature' | 'New Drop' | 'Limited';
  shape: FrameShape;
  category: FrameCategory;
  gender: ('Women' | 'Men' | 'Unisex')[];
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
  frontImageUrl?: string;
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
  prescriptionPhotoDataUrl?: string;
  prescriptionPhotoName?: string;
}

export type FittingSize = 'Small' | 'Medium' | 'Large';

export function mapFrameSizeToFitting(size: FrameProduct['size']): FittingSize {
  if (size === 'Narrow') return 'Small';
  if (size === 'Wide') return 'Large';
  return 'Medium';
}

export function getRecommendedFittingSize(pdMm: number): FittingSize {
  if (pdMm <= 59) return 'Small';
  if (pdMm >= 66) return 'Large';
  return 'Medium';
}

export interface DigitalVisionProfile {
  odSphere: number;
  osSphere: number;
  pd: number;
  fittingSize: FittingSize;
  prescriptionPhotoDataUrl?: string;
  prescriptionPhotoName?: string;
  updatedAt: string;
}

export interface EyeExamBooking {
  id: string;
  code: string;
  branchId: 'hn' | 'hcm';
  branchName: string;
  branchAddress: string;
  date: string;
  timeSlot: string;
  fullName: string;
  phone: string;
  note?: string;
  createdAt: string;
}

export const SEESON_BRANCHES: { id: 'hn' | 'hcm'; name: string; address: string }[] = [
  {
    id: 'hn',
    name: 'SEESON Flagship Hà Nội',
    address: '44 Tôn Đức Thắng, Đống Đa, Hà Nội',
  },
  {
    id: 'hcm',
    name: 'SEESON Flagship TP.HCM',
    address: '199 Điện Biên Phủ, Quận 3, TP.HCM',
  },
];

export const EXAM_TIME_SLOTS = ['09:30', '11:00', '14:00', '15:30', '17:00', '19:00'];

export type PaymentMethod =
  | 'vietqr'
  | 'momo'
  | 'zalopay'
  | 'applepay'
  | 'card'
  | 'fundiin'
  | 'kredivo'
  | 'cod';

export const PAYMENT_METHOD_LABELS: Record<PaymentMethod, string> = {
  vietqr: 'VietQR',
  momo: 'Ví MoMo',
  zalopay: 'ZaloPay',
  applepay: 'Apple Pay',
  card: 'Chuyển khoản / Thẻ',
  fundiin: 'Fundiin (BNPL)',
  kredivo: 'Kredivo (BNPL)',
  cod: 'Thanh toán COD',
};

export interface CartItem {
  cartItemId: string;
  frameId: string;
  colorIndex: number;
  lensPackageId: string;
  prescription: PrescriptionConfig;
  quantity: number;
  customDesign?: CustomDesignConfig;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  total: number;
  paymentMethod: PaymentMethod;
  status: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  itemsSnapshot: CartItem[];
}

export interface MyLookPhoto {
  id: string;
  frameId: string;
  colorIndex: number;
  imageDataUrl: string;
  capturedAt: string;
  pdMeasured?: number;
  customDesign?: CustomDesignConfig;
}

export type CustomMaterial = 'acetate' | 'metal';
export type TempleTextPlacement = 'left-temple' | 'right-temple' | 'both-temples';
export type AcetateFontStyle = 'classic-serif' | 'modern-sans' | 'script-cursive';
export type MetalLetterStyle = 'raised-3d' | 'laser-engraved';

export interface CustomLensTintOption {
  id: string;
  name: string;
  hex: string;
  secondaryHex: string;
  opacity: number;
  price: number;
  isMirror?: boolean;
}

export const CUSTOM_LENS_TINTS: CustomLensTintOption[] = [
  {
    id: 'clear',
    name: 'Trong suốt',
    hex: '#F8FAFC',
    secondaryHex: '#E2E8F0',
    opacity: 0.22,
    price: 0,
  },
  {
    id: 'smoke-grey',
    name: 'Xám khói',
    hex: '#1E293B',
    secondaryHex: '#475569',
    opacity: 0.72,
    price: 200000,
  },
  {
    id: 'tea-brown',
    name: 'Nâu trà',
    hex: '#5C3A21',
    secondaryHex: '#A67B5B',
    opacity: 0.68,
    price: 200000,
  },
  {
    id: 'olive-green',
    name: 'Xanh rêu',
    hex: '#2F3E34',
    secondaryHex: '#5B6D5B',
    opacity: 0.72,
    price: 250000,
  },
  {
    id: 'amber-gold',
    name: 'Vàng hổ phách',
    hex: '#B45309',
    secondaryHex: '#F59E0B',
    opacity: 0.54,
    price: 250000,
  },
  {
    id: 'silver-mirror',
    name: 'Bạc tráng gương',
    hex: '#94A3B8',
    secondaryHex: '#F8FAFC',
    opacity: 0.82,
    price: 350000,
    isMirror: true,
  },
];

export interface CustomDesignConfig {
  enabled: boolean;
  baseFrameId: string;
  shape: FrameShape;
  material: CustomMaterial;
  frameColorName: string;
  frameColorHex: string;
  frameSecondaryHex?: string;
  frameFinish: 'gloss' | 'matte' | 'tortoise' | 'crystal' | 'metal';
  // Custom tinted sunglass lens
  lensTintId: string;
  lensTintName: string;
  lensTintHex: string;
  lensTintSecondaryHex: string;
  lensTintOpacity: number;
  lensTintIsMirror?: boolean;
  // Acetate text options
  acetateText: string;
  acetateFont: AcetateFontStyle;
  acetateTextStyle: 'printed' | 'embossed';
  acetateTextColorName: string;
  acetateTextColorHex: string;
  // Metal options
  metalText: string;
  metalLetterStyle: MetalLetterStyle;
  metalTextColorName: string;
  metalTextColorHex: string;
  metalIsCrystalGem?: boolean;
  // Shared text placement
  textPlacement: TempleTextPlacement;
}

export function formatVnd(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')}₫`;
}

export const ACETATE_COLORS: {
  name: string;
  hex: string;
  secondaryHex?: string;
  finish: 'gloss' | 'tortoise' | 'crystal';
}[] = [
  { name: 'Piano Black', hex: '#1A1A1A', finish: 'gloss' },
  { name: 'Đồi mồi Havana', hex: '#5C3419', secondaryHex: '#B67B43', finish: 'tortoise' },
  { name: 'Trong suốt Crystal', hex: '#E5E7EB', finish: 'crystal' },
  { name: 'Xám khói Smoke', hex: '#52555A', finish: 'crystal' },
  { name: 'Rêu trầm Olive', hex: '#3F4A3C', finish: 'gloss' },
  { name: 'Hổ phách Amber', hex: '#9A7B56', secondaryHex: '#D1B38A', finish: 'crystal' },
];

export const METAL_COLORS: {
  name: string;
  hex: string;
  secondaryHex?: string;
}[] = [
  { name: 'Bạc mờ Brushed Silver', hex: '#B9BDC2', secondaryHex: '#F3F4F6' },
  { name: 'Vàng Champagne', hex: '#C9A962', secondaryHex: '#EFE2B8' },
  { name: 'Vàng Hồng Rose', hex: '#C69788', secondaryHex: '#F0DCD4' },
  { name: 'Đen Titan Matte', hex: '#232426', secondaryHex: '#63666A' },
];

export const ACETATE_TEXT_COLORS: { name: string; hex: string }[] = [
  { name: 'Bạc Silver', hex: '#D4D6D9' },
  { name: 'Vàng Champagne', hex: '#D4AF37' },
  { name: 'Trắng Sứ', hex: '#FFFFFF' },
  { name: 'Hồng Pastel', hex: '#E5B2BC' },
  { name: 'Đen Than', hex: '#1A1A1A' },
];

export const METAL_TEXT_COLORS: { name: string; hex: string; isGem?: boolean }[] = [
  { name: 'Bạc Silver', hex: '#E5E7EB' },
  { name: 'Vàng Gold', hex: '#D4AF37' },
  { name: 'Đính đá tinh xảo', hex: '#FFFFFF', isGem: true },
];

export interface CustomPriceLineItem {
  label: string;
  amount: number;
}

export function getCustomPriceBreakdown(custom?: CustomDesignConfig): {
  items: CustomPriceLineItem[];
  totalSurcharge: number;
} {
  if (!custom || !custom.enabled) return { items: [], totalSurcharge: 0 };
  const items: CustomPriceLineItem[] = [];

  const tintOpt = CUSTOM_LENS_TINTS.find((t) => t.id === custom.lensTintId);
  if (tintOpt && tintOpt.price > 0) {
    items.push({
      label: `Màu tròng râm ${tintOpt.name}`,
      amount: tintOpt.price,
    });
  }

  if (custom.material === 'acetate') {
    if (custom.acetateText.trim().length > 0) {
      const textVal = custom.acetateText.trim().slice(0, 5);
      const isBoth = custom.textPlacement === 'both-temples';
      const baseTextFee = custom.acetateTextStyle === 'embossed' ? 150000 : 100000;
      items.push({
        label: `Chữ ${custom.acetateTextStyle === 'embossed' ? 'dập chìm/nổi' : 'in tinh xảo'} "${textVal}"`,
        amount: isBoth ? baseTextFee + 50000 : baseTextFee,
      });
    }
  } else {
    if (custom.metalText.trim().length > 0) {
      const textVal = custom.metalText.trim().slice(0, 5);
      const isBoth = custom.textPlacement === 'both-temples';
      let fee = custom.metalLetterStyle === 'raised-3d' ? 250000 : 200000;
      if (custom.metalIsCrystalGem) fee += 100000;
      if (isBoth) fee += 100000;
      items.push({
        label: `${custom.metalLetterStyle === 'raised-3d' ? 'Chữ nổi kim loại' : 'Khắc laser mảnh'} "${textVal}"${custom.metalIsCrystalGem ? ' (Đính đá)' : ''}`,
        amount: fee,
      });
    }
  }

  const totalSurcharge = items.reduce((sum, i) => sum + i.amount, 0);
  return { items, totalSurcharge };
}

export function createDefaultCustomDesign(baseFrame?: FrameProduct): CustomDesignConfig {
  const isTitanium = baseFrame?.material.toLowerCase().includes('titanium');
  const defaultTint = CUSTOM_LENS_TINTS[0];
  return {
    enabled: true,
    baseFrameId: baseFrame?.id || 'the-cut-01',
    shape: baseFrame?.shape || 'Square',
    material: isTitanium ? 'metal' : 'acetate',
    frameColorName: isTitanium ? METAL_COLORS[0].name : ACETATE_COLORS[0].name,
    frameColorHex: isTitanium ? METAL_COLORS[0].hex : ACETATE_COLORS[0].hex,
    frameSecondaryHex: isTitanium ? METAL_COLORS[0].secondaryHex : ACETATE_COLORS[0].secondaryHex,
    frameFinish: isTitanium ? 'metal' : ACETATE_COLORS[0].finish,
    lensTintId: defaultTint.id,
    lensTintName: defaultTint.name,
    lensTintHex: defaultTint.hex,
    lensTintSecondaryHex: defaultTint.secondaryHex,
    lensTintOpacity: defaultTint.opacity,
    lensTintIsMirror: defaultTint.isMirror,
    acetateText: '',
    acetateFont: 'modern-sans',
    acetateTextStyle: 'embossed',
    acetateTextColorName: ACETATE_TEXT_COLORS[0].name,
    acetateTextColorHex: ACETATE_TEXT_COLORS[0].hex,
    metalText: '',
    metalLetterStyle: 'laser-engraved',
    metalTextColorName: METAL_TEXT_COLORS[0].name,
    metalTextColorHex: METAL_TEXT_COLORS[0].hex,
    metalIsCrystalGem: false,
    textPlacement: 'left-temple',
  };
}

export interface BrandStory {
  id: string;
  tag: string;
  title: string;
  excerpt: string;
  fullText: string;
  imageUrl: string;
}

export const BRAND_STORIES: BrandStory[] = [
  {
    id: 'designed-in-hanoi',
    tag: 'STUDIO · 2018',
    title: 'Designed in Hanoi',
    excerpt: 'Tỷ lệ cầu mũi & càng kính nghiên cứu riêng cho cấu trúc khuôn mặt Việt.',
    fullText:
      'Mỗi thiết kế SEESON được phác thảo tại studio Hà Nội, cân chỉnh từng milimet ở cầu mũi, độ nghiêng và bản lề để ôm gọn gương mặt Á Đông khi đeo 10–14 tiếng mỗi ngày.',
    imageUrl: '/assets/seeson/hero-lookbook.png',
  },
  {
    id: 'mazzucchelli-acetate',
    tag: 'VẬT LIỆU',
    title: 'Bio-Acetate Ý 1849',
    excerpt: 'Cellulose Acetate sinh học từ Mazzucchelli, bền nhẹ và thân thiện môi trường.',
    fullText:
      'SEESON hợp tác trực tiếp cùng Mazzucchelli 1849 (Ý) sử dụng nhựa Cellulose Acetate gốc thực vật có khả năng phân hủy sinh học, giữ lại đường cắt thô đặc trưng trên dòng The Cut.',
    imageUrl: '/assets/seeson/the-cut-01-amber.png',
  },
  {
    id: 'flagship-o2o',
    tag: 'FLAGSHIP · O2O',
    title: '16 bước đo mắt chuẩn',
    excerpt: 'Không gian triển lãm kết hợp phòng khám thị lực tại Hà Nội & TP.HCM.',
    fullText:
      'Từ ướm thử AR trên điện thoại đến trải nghiệm trực tiếp tại 44 Tôn Đức Thắng (Hà Nội) và 199 Điện Biên Phủ (TP.HCM), mọi thông số mắt đều được kiểm chứng chuẩn xác.',
    imageUrl: '/assets/seeson/the-car-01-front.png',
  },
];

export interface CatalogFilter {
  title: string;
  category?: FrameCategory;
  shape?: FrameShape;
  faceShape?: FaceShape;
  lifeUse?: LifeUse;
  gender?: 'Women' | 'Men' | 'Unisex';
  collection?: string;
  colorFamily?: string;
  exactPrice?: number;
  maxPrice?: number;
  onSale?: boolean;
  trendingOnly?: boolean;
  searchQuery?: string;
}

export const GENERATED_ASSETS = {
  heroCampaign: '/assets/seeson/hero-lookbook.png',
  carFront: '/assets/seeson/the-car-01-front.png',
  modelTryOn: '/assets/seeson/hero-lookbook.png',
  modelMan: '/assets/seeson/model_man_portrait_1796144592061.jpg',
  modelWomanBob: '/assets/seeson/model_woman_bob_1796144591825.jpg',
  modelSquareFace: '/assets/seeson/model_square_face_1796144593193.jpg',
  collectionFlatlay: '/assets/seeson/the-cut-01-amber.png',
  lookbookMen: '/assets/aistudio/image_a41c7b26.png',
  lookbookWomen: '/assets/aistudio/image_3e259a71.png',
  lookbookUnisex: '/assets/aistudio/image_bfeddb6f.png',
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
    name: 'Tròng tiêu chuẩn 1.56',
    subtitle: 'Chống trầy xước & chống tia UV400 cơ bản',
    price: 0,
    tintType: 'clear',
  },
  {
    id: 'blokz-blue',
    name: 'BlueShield™ Lọc ánh sáng xanh',
    subtitle: 'Bảo vệ mắt khi làm việc trước màn hình kỹ thuật số',
    price: 350000,
    tintType: 'bluelight',
  },
  {
    id: 'transitions-gens',
    name: 'Tròng đổi màu Transitions® Gen S™',
    subtitle: 'Trong suốt trong nhà, tự động chuyển râm ngoài nắng',
    price: 1200000,
    tintType: 'transitions',
  },
];

export const FRAMES_CATALOG: FrameProduct[] = [
  {
    id: 'the-car-01-sun',
    sku: 'SS-TC01S',
    series: 'The Car',
    name: 'THE CAR 01 SUNGLASSES',
    subtitle: 'Gọng nửa viền Crystal & Tròng tráng gương bạc',
    price: 3300000,
    badge: 'Signature',
    shape: 'Cat-Eye',
    category: 'Sunglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['The Car', 'New Arrivals', 'Best Sellers'],
    lifeUses: ['Sunglasses', 'EyeQLenz™'],
    faceShapes: ['Oval', 'Diamond', 'Round', 'Square'],
    material: 'Acetate trong suốt & Càng Titanium',
    size: 'Medium',
    frameCode: '54 □ 18 - 145',
    frameWidthMm: 142,
    bridgeMm: 18,
    lensWidthMm: 54,
    lensHeightMm: 36,
    templeMm: 145,
    rxRange: '-10.00 ~ +6.00',
    pdRange: '56 ~ 76 mm',
    progressive: true,
    bifocal: false,
    deliveryDate: '2–3 ngày',
    rating: 4.9,
    reviewCount: 318,
    isTrending: true,
    isNew: true,
    isBestSeller: true,
    imageUrl: '/assets/seeson/the-car-01.png',
    frontImageUrl: '/assets/seeson/the-car-01-front.png',
    description:
      'Lấy cảm hứng từ những đường cắt khí động học của xe thể thao cổ điển. Phần viền trên chế tác từ Cellulose Acetate trong suốt kết hợp càng Titanium thanh mảnh.',
    colors: [
      {
        name: 'Crystal Silver Mirror',
        hex: '#D8DBDF',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/seeson/the-car-01.png',
      },
      {
        name: 'Piano Black Tint',
        hex: '#1A1A1A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/the-car-02-black.png',
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Minh Khôi',
        location: 'Hà Nội',
        rating: 5,
        date: '19/11/2026',
        verified: true,
        title: 'Hoàn thiện tinh xảo, đeo cực nhẹ',
        comment:
          'Thiết kế The Car ngoài đời sắc nét hơn ảnh rất nhiều. Đệm mũi Titanium chỉnh vừa khít sống mũi người Việt.',
        avatarUrl: GENERATED_ASSETS.heroCampaign,
        frameColor: 'Crystal Silver Mirror',
      },
    ],
  },
  {
    id: 'the-car-02',
    sku: 'SS-TC02',
    series: 'The Car',
    name: 'THE CAR 02',
    subtitle: 'Browline kiến trúc xám khói & càng kim loại',
    price: 3150000,
    badge: 'Signature',
    shape: 'Cat-Eye',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['The Car', 'Best Sellers'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Round', 'Oval', 'Heart'],
    material: 'Acetate & Titanium',
    size: 'Medium',
    frameCode: '53 □ 19 - 145',
    frameWidthMm: 140,
    bridgeMm: 19,
    lensWidthMm: 53,
    lensHeightMm: 38,
    templeMm: 145,
    rxRange: '-14.00 ~ +8.00',
    pdRange: '56 ~ 75 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: '2–3 ngày',
    rating: 4.9,
    reviewCount: 284,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/seeson/the-car-02-blue.png',
    description:
      'Phiên bản kính cận của dòng The Car với dáng nửa gọng thanh thoát, cân bằng hoàn hảo giữa nét tối giản kiến trúc và độ bền vượt trội.',
    colors: [
      {
        name: 'Smoke Grey Blue',
        hex: '#6C7A89',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/seeson/the-car-02-blue.png',
      },
      {
        name: 'Piano Black',
        hex: '#1A1A1A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/the-car-02-black.png',
      },
      {
        name: 'Crystal Clear',
        hex: '#E5E7EB',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/seeson/the-car-03.png',
      },
    ],
    reviews: [
      {
        id: 'rev-2',
        author: 'Thảo Vy',
        location: 'TP.HCM',
        rating: 5,
        date: '22/11/2026',
        verified: true,
        title: 'Màu xám khói cực kỳ sang trọng',
        comment:
          'Mình lắp tròng BlueShield để làm việc cả ngày. Gọng không bị trượt và rất tôn gương mặt.',
        avatarUrl: GENERATED_ASSETS.modelWomanBob,
        frameColor: 'Smoke Grey Blue',
      },
    ],
  },
  {
    id: 'the-car-02-sun',
    sku: 'SS-TC02S',
    series: 'The Car',
    name: 'THE CAR 02 SUNGLASSES',
    subtitle: 'Kính râm nửa viền Piano Black & tròng râm UV400',
    price: 3350000,
    badge: 'New Drop',
    shape: 'Aviator',
    category: 'Sunglasses',
    gender: ['Men', 'Women', 'Unisex'],
    collections: ['The Car', 'New Arrivals'],
    lifeUses: ['Sunglasses', 'Transitions®'],
    faceShapes: ['Oval', 'Square', 'Heart'],
    material: 'Acetate & Titanium',
    size: 'Medium',
    frameCode: '54 □ 19 - 145',
    frameWidthMm: 141,
    bridgeMm: 19,
    lensWidthMm: 54,
    lensHeightMm: 39,
    templeMm: 145,
    rxRange: '-10.00 ~ +6.00',
    pdRange: '58 ~ 76 mm',
    progressive: true,
    bifocal: false,
    deliveryDate: '2–3 ngày',
    rating: 4.8,
    reviewCount: 196,
    isTrending: true,
    isNew: true,
    imageUrl: '/assets/seeson/the-car-02-black.png',
    description:
      'Kết cấu browline đen bóng kết hợp càng Titanium uốn cong ôm đầu, đi kèm tròng râm chuyển sắc nhẹ bảo vệ mắt tối đa.',
    colors: [
      {
        name: 'Piano Black / Light Grey',
        hex: '#1A1A1A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/the-car-02-black.png',
      },
      {
        name: 'Obsidian Dark Sun',
        hex: '#111111',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/the-car-02-sun.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'the-car-03',
    sku: 'SS-TC03',
    series: 'The Car',
    name: 'THE CAR 03',
    subtitle: 'Trong suốt pha lê & cầu mũi Titanium đánh xước',
    price: 3150000,
    badge: 'New Drop',
    shape: 'Rectangle',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['The Car', 'New Arrivals'],
    lifeUses: ['Eyeglasses', 'Blue Light'],
    faceShapes: ['Round', 'Oval', 'Square'],
    material: 'Crystal Acetate & Titanium',
    size: 'Medium',
    frameCode: '52 □ 18 - 145',
    frameWidthMm: 138,
    bridgeMm: 18,
    lensWidthMm: 52,
    lensHeightMm: 37,
    templeMm: 145,
    rxRange: '-14.00 ~ +8.00',
    pdRange: '56 ~ 74 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: '2–3 ngày',
    rating: 4.9,
    reviewCount: 162,
    isTrending: true,
    isNew: true,
    imageUrl: '/assets/seeson/the-car-03.png',
    description:
      'Sự tinh khiết của vật liệu trong suốt làm nổi bật từng chi tiết cơ khí bản lề và cầu mũi Titanium đặc trưng của SEESON.',
    colors: [
      {
        name: 'Crystal Clear',
        hex: '#E5E7EB',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/seeson/the-car-03.png',
      },
      {
        name: 'Smoke Blue',
        hex: '#6C7A89',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/seeson/the-car-02-blue.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'the-layer-01',
    sku: 'SS-TL01',
    series: 'Titanium Series',
    name: 'THE LAYER 01 TITANIUM',
    subtitle: 'Kính Oval Titanium tối giản siêu nhẹ 9.5g',
    price: 2450000,
    badge: 'Signature',
    shape: 'Oval',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['Titanium Series', 'The Layer', 'Best Sellers'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Square', 'Diamond', 'Heart'],
    material: 'Japanese Beta-Titanium',
    size: 'Narrow',
    frameCode: '48 □ 21 - 145',
    frameWidthMm: 132,
    bridgeMm: 21,
    lensWidthMm: 48,
    lensHeightMm: 36,
    templeMm: 145,
    rxRange: '-16.00 ~ +10.00',
    pdRange: '54 ~ 72 mm',
    progressive: true,
    bifocal: false,
    deliveryDate: '1–2 ngày',
    rating: 4.9,
    reviewCount: 412,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/seeson/the-layer-01.png',
    description:
      'Ngôn ngữ thiết kế xếp lớp tinh tế từ hợp kim Beta-Titanium nguyên khối, tạo độ đàn hồi mềm mại và trọng lượng gần như bằng không.',
    colors: [
      {
        name: 'Brushed Silver',
        hex: '#B9BDC2',
        finish: 'metal',
        colorFamily: 'Silver',
        imageUrl: '/assets/seeson/the-layer-01.png',
      },
      {
        name: 'Silver Sun Tint',
        hex: '#9CA3AF',
        finish: 'metal',
        colorFamily: 'Silver',
        imageUrl: '/assets/seeson/the-layer-01-sun.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'the-cut-ti-01',
    sku: 'SS-TCT01',
    series: 'Titanium Series',
    name: 'THE CUT TI-01',
    subtitle: 'Dáng vuông vát cạnh kim loại Titanium',
    price: 2650000,
    badge: 'Signature',
    shape: 'Square',
    category: 'Eyeglasses',
    gender: ['Men', 'Women', 'Unisex'],
    collections: ['Titanium Series', 'The Cut', 'Best Sellers'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®', 'EyeQLenz™'],
    faceShapes: ['Round', 'Oval', 'Heart'],
    material: 'Full Titanium Nguyên Khối',
    size: 'Medium',
    frameCode: '51 □ 20 - 145',
    frameWidthMm: 136,
    bridgeMm: 20,
    lensWidthMm: 51,
    lensHeightMm: 40,
    templeMm: 145,
    rxRange: '-16.00 ~ +10.00',
    pdRange: '56 ~ 76 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: '1–2 ngày',
    rating: 4.9,
    reviewCount: 356,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/seeson/the-cut-ti-01.png',
    description:
      'Đem tỷ lệ vuông vức đặc trưng của dòng The Cut lên chất liệu Titanium đánh xước thủ công, đi kèm càng kính có thể khắc laser cá nhân hóa.',
    colors: [
      {
        name: 'Brushed Silver',
        hex: '#B9BDC2',
        finish: 'metal',
        colorFamily: 'Silver',
        imageUrl: '/assets/seeson/the-cut-ti-01.png',
      },
      {
        name: 'Silver Grey Sun',
        hex: '#71757A',
        finish: 'metal',
        colorFamily: 'Silver',
        imageUrl: '/assets/seeson/the-cut-ti-01-sun.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'rimless-01',
    sku: 'SS-RL01',
    series: 'Titanium Series',
    name: 'RIMLESS 01 TITANIUM',
    subtitle: 'Kính không viền bắt ốc Titanium tối giản',
    price: 2850000,
    originalPrice: 3150000,
    isSale: true,
    badge: 'Limited',
    shape: 'Round',
    category: 'Lenses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['Titanium Series', 'EyeQLenz™'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'EyeQLenz™'],
    faceShapes: ['Square', 'Diamond', 'Oval', 'Heart'],
    material: 'Rimless Titanium + High-Index',
    size: 'Medium',
    frameCode: '49 □ 20 - 145',
    frameWidthMm: 134,
    bridgeMm: 20,
    lensWidthMm: 49,
    lensHeightMm: 38,
    templeMm: 145,
    rxRange: '-10.00 ~ +6.00',
    pdRange: '56 ~ 74 mm',
    progressive: true,
    bifocal: false,
    deliveryDate: '2–3 ngày',
    rating: 4.8,
    reviewCount: 148,
    imageUrl: '/assets/seeson/rimless-01-silver.png',
    description:
      'Phá bỏ mọi đường viền dư thừa, chỉ giữ lại cầu mũi và cặp càng Titanium cân đối hoàn hảo cho vẻ ngoài thanh lịch.',
    colors: [
      {
        name: 'Brushed Silver',
        hex: '#C7C9CC',
        finish: 'metal',
        colorFamily: 'Silver',
        imageUrl: '/assets/seeson/rimless-01-silver.png',
      },
      {
        name: 'Matte Titanium Black',
        hex: '#222325',
        finish: 'metal',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/rimless-01-black.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'the-layer-ac-01',
    sku: 'SS-TLAC01',
    series: 'The Layer',
    name: 'THE LAYER AC-01',
    subtitle: 'Oval Acetate xanh rêu trầm kết hợp càng Titanium',
    price: 2150000,
    originalPrice: 2450000,
    isSale: true,
    badge: 'New Drop',
    shape: 'Oval',
    category: 'Eyeglasses',
    gender: ['Women', 'Unisex'],
    collections: ['The Layer', 'Acetate Series', 'New Arrivals'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Square', 'Diamond', 'Heart'],
    material: 'Mazzucchelli Acetate & Titanium',
    size: 'Medium',
    frameCode: '50 □ 20 - 142',
    frameWidthMm: 133,
    bridgeMm: 20,
    lensWidthMm: 50,
    lensHeightMm: 37,
    templeMm: 142,
    rxRange: '-14.00 ~ +8.00',
    pdRange: '55 ~ 73 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: '1–2 ngày',
    rating: 4.9,
    reviewCount: 229,
    isTrending: true,
    isNew: true,
    imageUrl: '/assets/seeson/the-layer-ac-olive.png',
    description:
      'Mặt trước Acetate cắt vát mềm mại với tông Olive trầm hoặc Piano Black, nối liền càng Titanium thanh mảnh.',
    colors: [
      {
        name: 'Olive Trầm',
        hex: '#3F4A3C',
        finish: 'gloss',
        colorFamily: 'Olive',
        imageUrl: '/assets/seeson/the-layer-ac-olive.png',
      },
      {
        name: 'Piano Black',
        hex: '#1A1A1A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/the-layer-ac-black.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'the-cut-hybrid',
    sku: 'SS-TCH01',
    series: 'The Cut',
    name: 'THE CUT HYBRID',
    subtitle: 'Mặt Acetate vân đá & Càng Titanium uốn cong',
    price: 2250000,
    badge: 'Signature',
    shape: 'Square',
    category: 'Sports',
    gender: ['Men', 'Women', 'Unisex'],
    collections: ['The Cut', 'Acetate Series', 'Best Sellers'],
    lifeUses: ['Eyeglasses', 'Sports', 'Blue Light'],
    faceShapes: ['Round', 'Oval', 'Heart'],
    material: 'Hybrid Acetate + Flex Titanium',
    size: 'Wide',
    frameCode: '53 □ 18 - 145',
    frameWidthMm: 139,
    bridgeMm: 18,
    lensWidthMm: 53,
    lensHeightMm: 41,
    templeMm: 145,
    rxRange: '-16.00 ~ +8.00',
    pdRange: '58 ~ 78 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: '1–2 ngày',
    rating: 4.8,
    reviewCount: 274,
    isTrending: true,
    imageUrl: '/assets/seeson/the-cut-hybrid-havana.png',
    description:
      'Kết hợp vẻ dày dặn kiến trúc ở phần viền mắt với độ ôm nhẹ linh hoạt của càng Titanium chống trượt.',
    colors: [
      {
        name: 'Havana Marble',
        hex: '#4F5A65',
        secondaryHex: '#C2B8AA',
        finish: 'tortoise',
        colorFamily: 'Tortoise',
        imageUrl: '/assets/seeson/the-cut-hybrid-havana.png',
      },
      {
        name: 'Piano Black',
        hex: '#1A1A1A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/the-cut-hybrid-black.png',
      },
    ],
    reviews: [],
  },
  {
    id: 'the-cut-01',
    sku: 'SS-TCU01',
    series: 'Acetate Series',
    name: 'THE CUT 01',
    subtitle: 'Thiết kế biểu tượng Full Acetate vát cạnh thủ công',
    price: 1850000,
    originalPrice: 2150000,
    isSale: true,
    badge: 'Signature',
    shape: 'Rectangle',
    category: 'Eyeglasses',
    gender: ['Women', 'Men', 'Unisex'],
    collections: ['The Cut', 'Acetate Series', 'Best Sellers'],
    lifeUses: ['Eyeglasses', 'Blue Light', 'Transitions®'],
    faceShapes: ['Round', 'Oval', 'Square'],
    material: 'Hand-Cut Cellulose Acetate',
    size: 'Medium',
    frameCode: '52 □ 18 - 145',
    frameWidthMm: 138,
    bridgeMm: 18,
    lensWidthMm: 52,
    lensHeightMm: 39,
    templeMm: 145,
    rxRange: '-18.00 ~ +10.00',
    pdRange: '56 ~ 76 mm',
    progressive: true,
    bifocal: true,
    deliveryDate: '1–2 ngày',
    rating: 4.9,
    reviewCount: 642,
    isTrending: true,
    isBestSeller: true,
    imageUrl: '/assets/seeson/the-cut-01-black.png',
    description:
      'Mẫu gọng làm nên tên tuổi của SEESON với các lát cắt vát phẳng tạo khối kiến trúc mạnh mẽ, sẵn sàng cho tùy chỉnh màu tròng râm & khắc tên.',
    colors: [
      {
        name: 'Piano Black',
        hex: '#1A1A1A',
        finish: 'gloss',
        colorFamily: 'Black',
        imageUrl: '/assets/seeson/the-cut-01-black.png',
      },
      {
        name: 'Smoke Translucent',
        hex: '#5D6065',
        finish: 'crystal',
        colorFamily: 'Clear',
        imageUrl: '/assets/seeson/the-cut-01-smoke.png',
      },
      {
        name: 'Amber Khaki',
        hex: '#9A7B56',
        finish: 'crystal',
        colorFamily: 'Amber',
        imageUrl: '/assets/seeson/the-cut-01-amber.png',
      },
    ],
    reviews: [
      {
        id: 'rev-10',
        author: 'Đức Anh',
        location: 'Hà Nội',
        rating: 5,
        date: '25/11/2026',
        verified: true,
        title: 'Gọng Acetate quốc dân của SEESON',
        comment:
          'Mình đặt bản Smoke và custom thêm tên dập chìm ở càng trái. Cực kỳ ưng ý từ hộp đựng đến độ hoàn thiện.',
        avatarUrl: GENERATED_ASSETS.modelMan,
        frameColor: 'Smoke Translucent',
      },
    ],
  },
];

export function filterFrames(frames: FrameProduct[], filter: CatalogFilter): FrameProduct[] {
  return frames.filter((frame) => {
    if (filter.category && filter.category !== 'Lenses') {
      if (
        frame.category !== filter.category &&
        !frame.lifeUses.includes(filter.category as LifeUse)
      ) {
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
    if (
      filter.collection &&
      !frame.collections.includes(filter.collection) &&
      frame.series !== filter.collection
    ) {
      return false;
    }
    if (filter.colorFamily && !frame.colors.some((c) => c.colorFamily === filter.colorFamily)) {
      return false;
    }
    if (filter.exactPrice !== undefined && Math.abs(frame.price - filter.exactPrice) > 1000) {
      return false;
    }
    if (filter.maxPrice !== undefined && frame.price >= filter.maxPrice) return false;
    if (filter.onSale && !frame.isSale) return false;
    if (filter.trendingOnly && !frame.isTrending) return false;
    if (filter.searchQuery) {
      const q = filter.searchQuery.toLowerCase().trim();
      const haystack = [
        frame.name,
        frame.series,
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
