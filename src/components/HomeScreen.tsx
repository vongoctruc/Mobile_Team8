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
} from 'lucide-react';
import {
  CatalogFilter,
  FACE_SHAPE_ASSETS,
  FaceShape,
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
}

const FRAME_SHAPE_CARDS: { shape: FrameShape; label: string; sampleFrameId: string }[] = [
  { shape: 'Square', label: 'SQUARE', sampleFrameId: 'square-2020121' },
  { shape: 'Rectangle', label: 'RECTANGLE', sampleFrameId: 'featherlite-7819212' },
  { shape: 'Round', label: 'ROUND', sampleFrameId: 'blokz-horizon-1912521' },
  { shape: 'Cat-Eye', label: 'CAT-EYE', sampleFrameId: 'sienna-cateye-4447819' },
  { shape: 'Oval', label: 'OVAL', sampleFrameId: 'kittles-oval-1124515' },
  { shape: 'Aviator', label: 'AVIATOR', sampleFrameId: 'aviator-1118614' },
];

const FACE_SHAPE_ITEMS: { shape: FaceShape; label: string; image: string }[] = [
  { shape: 'Round', label: 'ROUND', image: FACE_SHAPE_ASSETS.Round },
  { shape: 'Heart', label: 'HEART', image: FACE_SHAPE_ASSETS.Heart },
  { shape: 'Diamond', label: 'DIAMOND', image: FACE_SHAPE_ASSETS.Diamond },
  { shape: 'Oval', label: 'OVAL', image: FACE_SHAPE_ASSETS.Oval },
  { shape: 'Square', label: 'SQUARE', image: FACE_SHAPE_ASSETS.Square },
];

const LIFE_USE_ITEMS: {
  use: LifeUse;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { use: 'Eyeglasses', label: 'EYEGLASSES', icon: Glasses },
  { use: 'Sunglasses', label: 'SUNGLASSES', icon: Sun },
  { use: 'Blue Light', label: 'BLUE LIGHT', icon: Monitor },
  { use: 'Sports', label: 'SPORTS', icon: Activity },
  { use: 'Transitions®', label: 'TRANSITIONS®', icon: Sparkles },
  { use: 'EyeQLenz™', label: 'EYEQLENZ™', icon: ShieldCheck },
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
}) => {
  const [searchText, setSearchText] = useState('');
  const trendingFrames = frames.filter((f) => f.isTrending);

  const liveSearchMatches = searchText.trim()
    ? frames
        .filter((f) => {
          const q = searchText.toLowerCase();
          return (
            f.name.toLowerCase().includes(q) ||
            f.sku.toLowerCase().includes(q) ||
            f.shape.toLowerCase().includes(q) ||
            f.subtitle.toLowerCase().includes(q)
          );
        })
        .slice(0, 4)
    : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchText.trim()) return;
    onOpenCatalog({
      title: `Search: "${searchText.trim()}"`,
      searchQuery: searchText.trim(),
    });
  };

  return (
    <div className="relative flex-1 overflow-y-auto no-scrollbar bg-white">
      {/* Top Promotional Announcement Bar (Signature Yellow) */}
      <button
        type="button"
        onClick={() => onOpenCatalog({ title: 'Frames Starting at $6.95', exactPrice: 6.95 })}
        className="w-full bg-[#FACC15] text-[#111827] text-[11px] font-bold py-1.5 px-3 text-center tracking-wide hover:bg-[#eab308] transition-colors cursor-pointer"
      >
        Frames starting at $6.95 | Free Shipping $50+
      </button>

      {/* Search + Quick AR Camera Bar */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur-md border-b border-slate-100 px-3.5 py-2.5">
        <div className="flex items-center gap-2.5">

          <form onSubmit={handleSearchSubmit} className="flex-1 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search frames, shapes, SKU..."
              className="w-full h-9 pl-8 pr-7 rounded-full bg-[#F6F7F9] text-[13px] text-[#111827] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#EAB308]/50"
            />
            {searchText && (
              <button
                type="button"
                onClick={() => setSearchText('')}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </form>

          <button
            type="button"
            onClick={() => onOpenTryOn()}
            aria-label="Open Virtual Try-On Camera"
            className="w-9 h-9 rounded-full bg-[#FEF9C3] border border-[#FDE047] text-[#111827] flex items-center justify-center hover:bg-[#FDE047] active:scale-95 transition-all shrink-0 cursor-pointer"
          >
            <Camera className="w-[18px] h-[18px]" />
          </button>
        </div>

        {/* Live Search Dropdown */}
        {liveSearchMatches.length > 0 && (
          <div className="mt-2 bg-white border border-slate-200 rounded-2xl shadow-lg divide-y divide-slate-100 overflow-hidden">
            {liveSearchMatches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSearchText('');
                  onOpenProduct(item.id);
                }}
                className="w-full flex items-center gap-3 px-3 py-2 hover:bg-[#F6F7F9] text-left cursor-pointer"
              >
                <div className="w-14 h-8 bg-[#F6F7F9] rounded-lg p-1 shrink-0">
                  <EyewearVisual frame={item} colorIndex={selectedColors[item.id] || 0} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-[#111827] truncate">{item.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {item.shape} · {item.sku}
                  </p>
                </div>
                <span className="text-[13px] font-bold text-[#B45309] tabular-nums">
                  ${item.price.toFixed(2)}
                </span>
              </button>
            ))}
            <button
              type="button"
              onClick={() =>
                onOpenCatalog({ title: `Search: "${searchText.trim()}"`, searchQuery: searchText.trim() })
              }
              className="w-full py-2 px-3 text-[12px] font-semibold text-[#B45309] bg-slate-50 flex items-center justify-center gap-1 cursor-pointer"
            >
              View all results for &ldquo;{searchText}&rdquo; <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </header>

      {/* Campaign Hero Banner */}
      <section className="relative w-full h-[250px] overflow-hidden bg-[#111827]">
        <img
          src={GENERATED_ASSETS.heroCampaign}
          alt="Model wearing tortoiseshell square glasses"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/15" />
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <p className="text-[10px] font-bold tracking-[0.16em] text-[#FDE047] uppercase">
            EYECARE FOR EVERYONE
          </p>
          <h1 className="font-display text-[21px] leading-[1.15] font-extrabold tracking-tight mt-0.5 text-balance">
            FIND YOUR SIGNATURE FRAME
          </h1>
          <div className="flex items-center gap-2.5 mt-3">
            <button
              type="button"
              onClick={() => onOpenCatalog({ title: 'All Eyeglasses', category: 'Eyeglasses' })}
              className="px-4 py-2 rounded-full bg-white text-[#111827] text-[12px] font-bold hover:bg-slate-100 active:scale-95 transition-all whitespace-nowrap cursor-pointer"
            >
              Shop Eyeglasses
            </button>
            <button
              type="button"
              onClick={() => onOpenTryOn('square-2020121')}
              className="px-4 py-2 rounded-full bg-[#FACC15] text-[#111827] text-[12px] font-extrabold hover:bg-[#eab308] active:scale-95 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" /> Virtual Try-On
            </button>
          </div>
        </div>
      </section>

      {/* SHOP BY FRAME SHAPE (3x2 Warm Soft Gold #FEF9C3 Grid) */}
      <section className="px-4 py-6">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-display text-[15px] font-extrabold tracking-wide text-[#111827]">
            SHOP BY FRAME SHAPE
          </h2>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          {FRAME_SHAPE_CARDS.map((card) => {
            const sampleFrame = frames.find((f) => f.id === card.sampleFrameId) || frames[0];
            return (
              <button
                key={card.shape}
                type="button"
                onClick={() =>
                  onOpenCatalog({
                    title: `${card.shape} Glasses`,
                    shape: card.shape,
                  })
                }
                className="bg-[#FEF9C3] hover:bg-[#fef08a] active:scale-[0.98] transition-all rounded-2xl p-2.5 flex flex-col items-center justify-between h-[98px] cursor-pointer"
              >
                <div className="w-full h-[54px] flex items-center justify-center px-1">
                  <EyewearVisual frame={sampleFrame} colorIndex={0} />
                </div>
                <span className="text-[10.5px] font-extrabold tracking-wider text-[#111827]">
                  {card.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenCatalog({ title: 'All Frame Shapes' })}
            className="px-7 py-2.5 rounded-full bg-[#111827] text-white text-[12px] font-bold hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
          >
            Shop all
          </button>
        </div>
      </section>

      {/* TRENDING NOW (Full-width Vibrant Golden-Yellow #FACC15 Carousel) */}
      <section className="bg-[#FACC15] py-6">
        <div className="px-4 flex items-center justify-between mb-3.5">
          <h2 className="font-display text-[15px] font-extrabold tracking-wide text-[#111827]">
            TRENDING NOW
          </h2>
          <button
            type="button"
            onClick={() => onOpenCatalog({ title: 'Trending Frames', trendingOnly: true })}
            className="text-[12px] font-bold text-[#111827] hover:opacity-75 underline underline-offset-2 cursor-pointer"
          >
            See all
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1">
          {trendingFrames.map((frame) => {
            const cIdx = selectedColors[frame.id] || 0;
            const isFav = favorites.includes(frame.id);
            return (
              <div
                key={frame.id}
                className="w-[164px] shrink-0 bg-white rounded-2xl p-3 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-[#B45309] truncate">
                      {frame.badge || frame.shape}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(frame.id);
                      }}
                      aria-label={`Favorite ${frame.name}`}
                      className="p-1 -mr-1 rounded-full hover:bg-slate-100 cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenProduct(frame.id)}
                    className="w-full h-[78px] bg-[#F6F7F9] rounded-xl p-2 flex items-center justify-center cursor-pointer"
                  >
                    <EyewearVisual frame={frame} colorIndex={cIdx} />
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenProduct(frame.id)}
                    className="mt-2 text-left w-full cursor-pointer"
                  >
                    <p className="text-[12.5px] font-bold text-[#111827] truncate">{frame.name}</p>
                    <p className="text-[12.5px] font-extrabold text-[#111827] tabular-nums mt-0.5">
                      ${frame.price.toFixed(2)}
                    </p>
                  </button>
                </div>

                {/* Color Dots */}
                <div className="flex items-center gap-1.5 mt-2.5">
                  {frame.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => onSelectColor(frame.id, idx)}
                      aria-label={`Select ${color.name}`}
                      className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                        cIdx === idx
                          ? 'ring-2 ring-offset-1 ring-[#EAB308] border-white scale-105'
                          : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenCatalog({ title: 'Trending Eyewear', trendingOnly: true })}
            className="px-7 py-2.5 rounded-full bg-[#111827] text-white text-[12px] font-bold hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
          >
            Shop all
          </button>
        </div>
      </section>

      {/* SHOP BY PRICE (2x2 Dark Pill Buttons) */}
      <section className="px-4 py-6 border-b border-slate-100">
        <h2 className="font-display text-[15px] font-extrabold tracking-wide text-[#111827] mb-3.5">
          SHOP BY PRICE
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onOpenCatalog({ title: '$6.95 Frames', exactPrice: 6.95 })}
            className="h-12 rounded-full bg-[#111827] text-white text-[13px] font-bold hover:bg-slate-800 active:scale-95 transition-all tabular-nums cursor-pointer"
          >
            $6.95
          </button>
          <button
            type="button"
            onClick={() => onOpenCatalog({ title: 'Frames Under $20', maxPrice: 20 })}
            className="h-12 rounded-full bg-[#111827] text-white text-[13px] font-bold hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
          >
            Under $20
          </button>
          <button
            type="button"
            onClick={() => onOpenCatalog({ title: 'Frames Under $30', maxPrice: 30 })}
            className="h-12 rounded-full bg-[#111827] text-white text-[13px] font-bold hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
          >
            Under $30
          </button>
          <button
            type="button"
            onClick={() => onOpenCatalog({ title: 'Frames on Sale', onSale: true })}
            className="h-12 rounded-full bg-[#111827] text-white text-[13px] font-bold hover:bg-slate-800 active:scale-95 transition-all cursor-pointer"
          >
            Sale
          </button>
        </div>
      </section>

      {/* SHOP BY FACE SHAPE (User's exact 5 Face Shape Cutouts) */}
      <section className="py-6 border-b border-slate-100">
        <div className="px-4 mb-3.5 flex items-center justify-between">
          <h2 className="font-display text-[15px] font-extrabold tracking-wide text-[#111827]">
            SHOP BY FACE SHAPE
          </h2>
          <span className="text-[11px] font-medium text-slate-500">Tap to match</span>
        </div>

        <div className="flex gap-3 overflow-x-auto no-scrollbar px-4">
          {FACE_SHAPE_ITEMS.map((item) => (
            <button
              key={item.shape}
              type="button"
              onClick={() =>
                onOpenCatalog({
                  title: `Best for ${item.shape} Faces`,
                  faceShape: item.shape,
                })
              }
              className="flex flex-col items-center gap-1.5 shrink-0 group cursor-pointer"
            >
              <div className="w-[86px] h-[90px] flex items-center justify-center rounded-2xl bg-white transition-transform group-hover:-translate-y-0.5 overflow-hidden">
                <img
                  src={item.image}
                  alt={`${item.shape} face shape eyewear guide`}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[11px] font-extrabold tracking-wider text-[#111827]">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* FRAMES FOR YOUR LIFE (3x2 Bright Yellow #FDE047 Circles) */}
      <section className="px-4 py-6 pb-10">
        <h2 className="font-display text-[15px] font-extrabold tracking-wide text-[#111827] mb-4">
          FRAMES FOR YOUR LIFE
        </h2>
        <div className="grid grid-cols-3 gap-y-5 gap-x-3">
          {LIFE_USE_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.use}
                type="button"
                onClick={() =>
                  onOpenCatalog({
                    title: item.use,
                    lifeUse: item.use,
                  })
                }
                className="flex flex-col items-center gap-2 group cursor-pointer"
              >
                <div className="w-[62px] h-[62px] rounded-full bg-[#FDE047] group-hover:bg-[#facc15] group-active:scale-95 transition-all flex items-center justify-center shadow-xs">
                  <Icon className="w-6 h-6 text-[#111827] stroke-[1.9]" />
                </div>
                <span className="text-[10px] font-extrabold tracking-wider text-[#111827] text-center leading-tight">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Vertical Pinned Left-Edge "GET 15% OFF" Tab with Dismiss (X) */}
      {showPromoTab && (
        <div className="fixed md:absolute left-0 top-[46%] -translate-y-1/2 z-20 flex flex-col items-start">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDismissPromoTab();
            }}
            aria-label="Close 15% off offer"
            className="w-5 h-5 rounded-full bg-[#111827] text-white flex items-center justify-center ml-0.5 -mb-1.5 z-10 shadow-sm hover:bg-slate-700 cursor-pointer"
          >
            <X className="w-3 h-3" />
          </button>
          <button
            type="button"
            onClick={onOpenPromoModal}
            className="bg-[#FACC15] text-[#111827] py-3 px-1.5 rounded-r-lg shadow-md border border-l-0 border-[#eab308] hover:bg-[#eab308] transition-colors cursor-pointer"
            style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
          >
            <span className="text-[10px] font-extrabold tracking-[0.14em] rotate-180 inline-block">
              GET 15% OFF
            </span>
          </button>
        </div>
      )}

      {/* Floating Customer Support Chat Bubble */}
      <button
        type="button"
        onClick={onOpenSupportChat}
        aria-label="Customer Support Chat"
        className="fixed md:absolute right-3.5 bottom-[74px] md:bottom-4 z-20 w-12 h-12 rounded-full bg-[#111827] text-[#FACC15] shadow-lg hover:bg-slate-800 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
};
