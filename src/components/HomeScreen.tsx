import React, { useState } from 'react';
import {
  Camera,
  Heart,
  Search,
  MessageCircle,
  X,
  Glasses,
  Sun,
  Monitor,
  Activity,
  Sparkles,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
  ArrowUpRight,
} from 'lucide-react';
import {
  CatalogFilter,
  FACE_SHAPE_ASSETS,
  FaceShape,
  formatVnd,
  FrameProduct,
  FrameShape,
  GENERATED_ASSETS,
  LifeUse,
} from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface HomeScreenProps {
  frames: FrameProduct[];
  favorites: string[];
  selectedColors: Record<string, number>;
  showPromoTab: boolean;
  onDismissPromoTab: () => void;
  onOpenPromoModal: () => void;
  onOpenSupportChat: () => void;
  onToggleFavorite: (frameId: string) => void;
  onSelectColor: (frameId: string, idx: number) => void;
  onOpenCatalog: (filter: CatalogFilter) => void;
  onOpenProduct: (frameId: string) => void;
  onOpenTryOn: (frameId?: string) => void;
  onOpenCustom: (frameId?: string) => void;
}

const FRAME_SHAPE_CARDS: { shape: FrameShape; label: string; sampleFrameId: string }[] = [
  { shape: 'Square', label: 'SQUARE', sampleFrameId: 'the-cut-ti-01' },
  { shape: 'Rectangle', label: 'RECTANGLE', sampleFrameId: 'the-cut-01' },
  { shape: 'Round', label: 'ROUND', sampleFrameId: 'rimless-01' },
  { shape: 'Cat-Eye', label: 'CAT-EYE', sampleFrameId: 'the-car-01-sun' },
  { shape: 'Oval', label: 'OVAL', sampleFrameId: 'the-layer-01' },
  { shape: 'Aviator', label: 'BROWLINE', sampleFrameId: 'the-car-02-sun' },
];

const FACE_SHAPE_ITEMS: { shape: FaceShape; label: string; image: string }[] = [
  { shape: 'Round', label: 'Mặt Tròn', image: FACE_SHAPE_ASSETS.Round },
  { shape: 'Heart', label: 'Trái Tim', image: FACE_SHAPE_ASSETS.Heart },
  { shape: 'Diamond', label: 'Kim Cương', image: FACE_SHAPE_ASSETS.Diamond },
  { shape: 'Oval', label: 'Trái Xoan', image: FACE_SHAPE_ASSETS.Oval },
  { shape: 'Square', label: 'Mặt Vuông', image: FACE_SHAPE_ASSETS.Square },
];

const LIFE_USE_ITEMS: {
  use: LifeUse;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { use: 'Eyeglasses', label: 'Kính Cận', icon: Glasses },
  { use: 'Sunglasses', label: 'Kính Râm', icon: Sun },
  { use: 'Blue Light', label: 'Ánh Sáng Xanh', icon: Monitor },
  { use: 'Sports', label: 'Thể Thao', icon: Activity },
  { use: 'Transitions®', label: 'Đổi Màu', icon: Sparkles },
  { use: 'EyeQLenz™', label: 'EyeQLenz™', icon: ShieldCheck },
];

export const HomeScreen: React.FC<HomeScreenProps> = ({
  frames,
  favorites,
  selectedColors,
  showPromoTab,
  onDismissPromoTab,
  onOpenPromoModal,
  onOpenSupportChat,
  onToggleFavorite,
  onSelectColor,
  onOpenCatalog,
  onOpenProduct,
  onOpenTryOn,
  onOpenCustom,
}) => {
  const [searchText, setSearchText] = useState('');
  const [activeSeriesFilter, setActiveSeriesFilter] = useState<string>('ALL');

  const seriesTabs = ['ALL', 'Mùa 2026', 'The Car', 'The Cut', 'The Layer', 'Titanium Series'];

  const visibleGalleryFrames =
    activeSeriesFilter === 'ALL'
      ? frames.slice(0, 8)
      : activeSeriesFilter === 'Mùa 2026'
      ? frames.filter((f) => f.isNew || f.isBestSeller).slice(0, 8)
      : frames.filter(
          (f) => f.series === activeSeriesFilter || f.collections.includes(activeSeriesFilter)
        );

  const liveSearchMatches = searchText.trim()
    ? frames
        .filter((f) => {
          const q = searchText.toLowerCase();
          return (
            f.name.toLowerCase().includes(q) ||
            f.series.toLowerCase().includes(q) ||
            f.sku.toLowerCase().includes(q) ||
            f.shape.toLowerCase().includes(q) ||
            f.subtitle.toLowerCase().includes(q)
          );
        })
        .slice(0, 5)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    onOpenCatalog({
      title: `Tìm kiếm: "${searchText.trim()}"`,
      searchQuery: searchText.trim(),
    });
  };

  return (
    <div className="relative flex-1 flex flex-col min-h-0 bg-[#F8F7F4] text-[#1A1A1A]">
      {/* Scrollable Mobile Canvas */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-16">
        {/* Mobile Search Bar */}
        <div className="border-b border-[#E5E4E0] bg-[#FFFFFF] px-3.5 py-2">
          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="w-3.5 h-3.5 text-[#8C887F] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Tìm The Cut, The Layer, The Car..."
              className="w-full h-8.5 pl-8.5 pr-8 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] text-[#1A1A1A] placeholder:text-[#8C887F] focus:outline-none focus:border-[#1A1A1A]"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText('')}
                aria-label="Xóa tìm kiếm"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C887F] hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          {liveSearchMatches.length > 0 && (
            <div className="mt-2 bg-white border border-[#E5E4E0] rounded-[2px] divide-y divide-[#E5E4E0] shadow-sm">
              {liveSearchMatches.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSearchText('');
                    onOpenProduct(item.id);
                  }}
                  className="w-full flex items-center gap-2.5 px-2.5 py-2 hover:bg-[#F8F7F4] text-left cursor-pointer"
                >
                  <div className="w-14 h-9 bg-[#F2F1ED] rounded-[2px] p-1 shrink-0">
                    <EyewearVisual frame={item} colorIndex={selectedColors[item.id] || 0} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[12px] font-semibold text-[#1A1A1A] truncate">
                      {item.name}
                    </p>
                    <p className="text-[10px] text-[#6B6860]">
                      {item.series} · {item.shape}
                    </p>
                  </div>
                  <span className="font-mono-nums text-[11.5px] font-semibold text-[#1A1A1A]">
                    {formatVnd(item.price)}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() =>
                  onOpenCatalog({
                    title: `Tìm kiếm: "${searchText.trim()}"`,
                    searchQuery: searchText.trim(),
                  })
                }
                className="w-full py-2 px-3 text-[11px] font-semibold text-[#1A1A1A] bg-[#F8F7F4] flex items-center justify-center gap-1 cursor-pointer"
              >
                Xem tất cả kết quả <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* EDITORIAL LOOKBOOK HERO */}
        <section className="border-b border-[#E5E4E0] bg-[#F8F7F4]">
          <div className="relative h-[410px] bg-[#F2F1ED] overflow-hidden">
            <img
              src={GENERATED_ASSETS.heroCampaign}
              alt="SEESON Editorial Lookbook — THE CAR 01"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />
            <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between gap-2.5 text-white">
              <div>
                <p className="text-[9.5px] tracking-[0.18em] uppercase text-white/85 font-medium">
                  CONTEMPORARY EYEWEAR · VIETNAM
                </p>
                <h1 className="font-display text-[19px] leading-[1.15] font-semibold mt-0.5 tracking-tight">
                  KIẾN TRÚC TỐI GIẢN TRÊN TỪNG GỌNG KÍNH
                </h1>
              </div>
              <button
                type="button"
                onClick={() => onOpenTryOn('the-car-01-sun')}
                className="px-3 py-2 rounded-[2px] bg-white text-[#1A1A1A] text-[10px] font-semibold tracking-[0.1em] uppercase whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1 shadow-sm"
              >
                <Camera className="w-3 h-3" /> Thử AR
              </button>
            </div>
          </div>

          <div className="p-3.5 space-y-3 bg-[#F8F7F4]">


            {/* Primary Mobile CTAs */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onOpenCustom('the-cut-01')}
                className="py-2.5 px-3 rounded-[2px] bg-[#1A1A1A] text-[#F8F7F4] text-[10.5px] font-semibold tracking-[0.1em] uppercase flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Tự thiết kế Custom</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenCatalog({ title: 'Tất cả sản phẩm SEESON' })}
                className="py-2.5 px-3 rounded-[2px] bg-white border border-[#1A1A1A] text-[#1A1A1A] text-[10.5px] font-semibold tracking-[0.1em] uppercase cursor-pointer"
              >
                Xem Bộ Sưu Tập
              </button>
            </div>

            {/* Featured Studio Cutout Card */}
            <button
              type="button"
              onClick={() => onOpenProduct('the-car-01-sun')}
              className="w-full bg-[#FFFFFF] border border-[#E5E4E0] p-2.5 flex items-center justify-between gap-3 text-left rounded-[2px] cursor-pointer"
            >
              <div className="w-24 h-14 bg-[#F2F1ED] rounded-[2px] p-1.5 flex items-center justify-center shrink-0">
                <img
                  src={GENERATED_ASSETS.carFront}
                  alt="THE CAR 01 SUNGLASSES Front View"
                  className="max-w-full max-h-full object-contain"
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[9.5px] tracking-[0.14em] uppercase text-[#6B6860]">
                  THE CAR SERIES · FEATURED
                </p>
                <p className="text-[12.5px] font-semibold text-[#1A1A1A] truncate mt-0.5">
                  THE CAR 01 SUNGLASSES
                </p>
                <p className="font-mono-nums text-[11.5px] font-semibold text-[#1A1A1A] mt-0.5">
                  3.300.000₫
                </p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#6B6860] shrink-0" />
            </button>
          </div>
        </section>

        {/* EDITORIAL PRODUCT GALLERY (2-Col Mobile Grid) */}
        <section className="px-3.5 py-6 border-b border-[#E5E4E0]">
          <div className="mb-3.5">
            <p className="text-[9.5px] tracking-[0.18em] uppercase text-[#6B6860]">
              CURATED ARCHIVE
            </p>
            <h2 className="font-display text-[17px] font-semibold text-[#1A1A1A] mt-0.5">
              DÒNG KÍNH ĐẶC TRƯNG SEESON
            </h2>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-3">
            {seriesTabs.map((tab) => {
              const active = activeSeriesFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveSeriesFilter(tab)}
                  className={`px-2.5 py-1.5 rounded-[2px] text-[10px] tracking-[0.08em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#1A1A1A] text-[#F8F7F4] border-[#1A1A1A] font-semibold'
                      : 'bg-white text-[#6B6860] border-[#E5E4E0]'
                  }`}
                >
                  {tab === 'ALL' ? 'Tất cả' : tab}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {visibleGalleryFrames.map((frame) => {
              const cIdx = selectedColors[frame.id] || 0;
              const isFav = favorites.includes(frame.id);
              return (
                <article
                  key={frame.id}
                  className="bg-white border border-[#E5E4E0] rounded-[2px] flex flex-col justify-between"
                >
                  <div>
                    <div className="relative bg-[#F2F1ED] aspect-[4/3] px-2.5 pt-6 pb-4 flex items-center justify-center overflow-hidden">
                      <span className="absolute top-2 left-2 z-10 text-[8.5px] tracking-[0.12em] uppercase font-semibold text-[#6B6860] pointer-events-none">
                        {frame.series}
                      </span>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(frame.id);
                        }}
                        aria-label={`Lưu ${frame.name}`}
                        className="absolute top-1.5 right-1.5 p-1 text-[#6B6860] z-10 cursor-pointer"
                      >
                        <Heart
                          className={`w-3.5 h-3.5 stroke-[1.7] ${
                            isFav ? 'fill-[#1A1A1A] text-[#1A1A1A]' : ''
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="w-full h-full flex items-center justify-center cursor-pointer mix-blend-multiply"
                      >
                        <EyewearVisual frame={frame} colorIndex={cIdx} />
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenTryOn(frame.id)}
                        className="absolute bottom-1.5 right-1.5 z-10 px-1.5 py-0.5 rounded-[2px] bg-white/95 border border-[#E5E4E0] text-[9px] font-semibold tracking-wider uppercase text-[#1A1A1A] flex items-center gap-1 cursor-pointer"
                      >
                        <Camera className="w-2.5 h-2.5" /> AR
                      </button>
                    </div>

                    <div className="p-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="text-left w-full cursor-pointer"
                      >
                        <h3 className="text-[11.5px] font-semibold tracking-[0.03em] uppercase text-[#1A1A1A] truncate">
                          {frame.name}
                        </h3>
                        <div className="flex items-baseline gap-1.5 mt-0.5">
                          <span className="font-mono-nums text-[11.5px] font-semibold text-[#1A1A1A]">
                            {formatVnd(frame.price)}
                          </span>
                          {frame.originalPrice && (
                            <span className="font-mono-nums text-[10px] text-[#8C887F] line-through">
                              {formatVnd(frame.originalPrice)}
                            </span>
                          )}
                        </div>
                      </button>

                      <div className="flex items-center gap-1.5 mt-2">
                        {frame.colors.map((color, idx) => (
                          <button
                            key={color.name}
                            type="button"
                            onClick={() => onSelectColor(frame.id, idx)}
                            aria-label={`Chọn màu ${color.name}`}
                            className={`w-3 h-3 rounded-full border transition-transform cursor-pointer ${
                              cIdx === idx
                                ? 'ring-1 ring-offset-1 ring-[#1A1A1A] border-white scale-110'
                                : 'border-[#D1CFC9]'
                            }`}
                            style={{ backgroundColor: color.hex }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenCatalog({ title: 'Toàn bộ bộ sưu tập SEESON' })}
            className="mt-4 w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-[#F8F7F4] text-[11px] font-semibold tracking-[0.12em] uppercase cursor-pointer"
          >
            Xem toàn bộ danh mục ({frames.length})
          </button>
        </section>

        {/* CUSTOM EYEWEAR BANNER */}
        <section className="px-3.5 py-6 border-b border-[#E5E4E0]">
          <div className="bg-[#FFFFFF] border border-[#E5E4E0] p-4 rounded-[2px] space-y-3">
            <p className="text-[9.5px] tracking-[0.18em] uppercase text-[#4A5240] font-semibold">
              BESPOKE EYEWEAR STUDIO
            </p>
            <h2 className="font-display text-[17px] font-semibold text-[#1A1A1A] leading-snug">
              CUSTOMIZE — TỰ THIẾT KẾ GỌNG KÍNH ĐỘC BẢN
            </h2>
            <p className="text-[12px] text-[#6B6860] leading-relaxed">
              Tùy biến gọng Acetate sinh học Ý hoặc β-Titanium: chọn màu gọng, màu tròng kính râm và khắc/in chữ tối đa 5 ký tự. Xem trước đa góc &amp; thử AR ngay.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => onOpenCustom('the-cut-01')}
                className="py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[10.5px] font-semibold tracking-[0.1em] uppercase cursor-pointer"
              >
                Mở Custom Studio
              </button>
              <button
                type="button"
                onClick={() => onOpenTryOn('the-cut-01')}
                className="py-2.5 rounded-[2px] bg-[#F2F1ED] border border-[#E5E4E0] text-[#1A1A1A] text-[10.5px] font-semibold tracking-[0.1em] uppercase cursor-pointer"
              >
                Thử kính AR
              </button>
            </div>
          </div>
        </section>

        {/* SHOP BY FRAME SHAPE */}
        <section className="px-3.5 py-6 border-b border-[#E5E4E0]">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="font-display text-[13.5px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A]">
              CHỌN THEO DÁNG GỌNG
            </h2>
            <button
              type="button"
              onClick={() => onOpenCatalog({ title: 'Tất cả dáng gọng' })}
              className="text-[11px] font-semibold text-[#6B6860] underline underline-offset-4 cursor-pointer"
            >
              Xem tất cả
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {FRAME_SHAPE_CARDS.map((card) => {
              const sampleFrame = frames.find((f) => f.id === card.sampleFrameId) || frames[0];
              return (
                <button
                  key={card.shape}
                  type="button"
                  onClick={() =>
                    onOpenCatalog({
                      title: `Gọng dáng ${card.label}`,
                      shape: card.shape,
                    })
                  }
                  className="bg-white border border-[#E5E4E0] rounded-[2px] p-2 flex flex-col items-center justify-between h-[92px] cursor-pointer"
                >
                  <div className="w-full h-[50px] bg-[#F2F1ED] flex items-center justify-center px-1.5">
                    <EyewearVisual frame={sampleFrame} colorIndex={0} />
                  </div>
                  <span className="text-[9.5px] font-semibold tracking-[0.1em] text-[#1A1A1A]">
                    {card.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* SHOP BY PRICE TIER (VNĐ) */}
        <section className="px-3.5 py-6 border-b border-[#E5E4E0]">
          <h2 className="font-display text-[13.5px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A] mb-3.5">
            MỨC GIÁ &amp; PHÂN KHÚC
          </h2>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onOpenCatalog({ title: 'Gọng từ 1.850.000₫', exactPrice: 1850000 })}
              className="h-10 rounded-[2px] bg-[#1A1A1A] text-[#F8F7F4] text-[11.5px] font-semibold tracking-wider font-mono-nums cursor-pointer"
            >
              1.850.000₫
            </button>
            <button
              type="button"
              onClick={() => onOpenCatalog({ title: 'Dưới 2.500.000₫', maxPrice: 2500000 })}
              className="h-10 rounded-[2px] bg-white border border-[#1A1A1A] text-[#1A1A1A] text-[11.5px] font-semibold tracking-wider cursor-pointer"
            >
              Dưới 2.500.000₫
            </button>
            <button
              type="button"
              onClick={() => onOpenCatalog({ title: 'Dưới 3.200.000₫', maxPrice: 3200000 })}
              className="h-10 rounded-[2px] bg-white border border-[#E5E4E0] text-[#1A1A1A] text-[11.5px] font-semibold tracking-wider cursor-pointer"
            >
              Dưới 3.200.000₫
            </button>
            <button
              type="button"
              onClick={() => onOpenCatalog({ title: 'Ưu đãi đặc biệt', onSale: true })}
              className="h-10 rounded-[2px] bg-[#EAE8E3] border border-[#E5E4E0] text-[#1A1A1A] text-[11.5px] font-semibold tracking-wider cursor-pointer"
            >
              Ưu đãi (Sale)
            </button>
          </div>
        </section>

        {/* SHOP BY FACE SHAPE */}
        <section className="px-3.5 py-6 border-b border-[#E5E4E0] bg-[#FFFFFF]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-[13.5px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A]">
              GỢI Ý THEO KHUÔN MẶT
            </h2>
            <span className="text-[10.5px] text-[#6B6860]">Chọn dáng mặt</span>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {FACE_SHAPE_ITEMS.map((item) => (
              <button
                key={item.shape}
                type="button"
                onClick={() =>
                  onOpenCatalog({
                    title: `Phù hợp ${item.label}`,
                    faceShape: item.shape,
                  })
                }
                className="w-[84px] shrink-0 flex flex-col items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer group"
              >
                <div className="w-[74px] h-[74px] flex items-center justify-center overflow-hidden transition-transform group-hover:scale-105">
                  <img
                    src={item.image}
                    alt={item.label}
                    className="w-full h-full object-contain"
                  />
                </div>
                <span className="text-[10.5px] font-bold tracking-[0.04em] uppercase text-[#1A1A1A] whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* FRAMES FOR YOUR LIFE */}
        <section className="px-3.5 py-6">
          <h2 className="font-display text-[13.5px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A] mb-3.5">
            NHU CẦU SỬ DỤNG
          </h2>
          <div className="grid grid-cols-3 gap-2">
            {LIFE_USE_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.use}
                  type="button"
                  onClick={() =>
                    onOpenCatalog({
                      title: item.label,
                      lifeUse: item.use,
                    })
                  }
                  className="bg-white border border-[#E5E4E0] rounded-[2px] p-3 flex flex-col items-center gap-2 cursor-pointer"
                >
                  <Icon className="w-4 h-4 text-[#1A1A1A] stroke-[1.6]" />
                  <span className="text-[10px] font-semibold tracking-[0.04em] uppercase text-[#1A1A1A] text-center leading-tight">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

      </div>
      {/* Quiet Editorial Offer Trigger (pinned inside PhoneFrame left edge) */}
      {showPromoTab && (
        <div className="absolute left-0 top-[56%] -translate-y-1/2 z-20 flex flex-col items-start">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismissPromoTab();
            }}
            aria-label="Đóng ưu đãi"
            className="w-4 h-4 bg-[#1A1A1A] text-white flex items-center justify-center rounded-tr-[2px] cursor-pointer"
          >
            <X className="w-2.5 h-2.5" />
          </button>
          <button
            type="button"
            onClick={onOpenPromoModal}
            className="bg-[#F2F1ED] text-[#1A1A1A] py-2.5 px-1 border border-l-0 border-[#1A1A1A]/30 hover:bg-[#EAE8E3] transition-colors cursor-pointer"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            <span className="text-[8.5px] font-semibold tracking-[0.14em] uppercase rotate-180 inline-block">
              ƯU ĐÃI 15%
            </span>
          </button>
        </div>
      )}

      {/* Minimalist Concierge Support Button (pinned inside PhoneFrame bottom-right) */}
      <button
        type="button"
        onClick={onOpenSupportChat}
        aria-label="Hỗ trợ SEESON Concierge"
        className="absolute right-3.5 bottom-3.5 z-20 w-10 h-10 rounded-[2px] bg-[#1A1A1A] text-[#F8F7F4] border border-[#1A1A1A] shadow-lg hover:bg-[#333330] transition-colors flex items-center justify-center cursor-pointer"
      >
        <MessageCircle className="w-4 h-4" />
      </button>
    </div>
  );
};
