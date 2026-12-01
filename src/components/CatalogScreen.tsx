import React, { useMemo, useState } from 'react';
import { ChevronLeft, Heart, Camera, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { CatalogFilter, FrameProduct, FrameShape, filterFrames } from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface CatalogScreenProps {
  frames: FrameProduct[];
  initialFilter: CatalogFilter;
  favorites: string[];
  selectedColors: Record<string, number>;
  onBack: () => void;
  onToggleFavorite: (frameId: string) => void;
  onSelectColor: (frameId: string, idx: number) => void;
  onOpenProduct: (frameId: string) => void;
  onOpenTryOn: (frameId: string) => void;
}

type SortOption = 'relevance' | 'price-asc' | 'price-desc';

const QUICK_SHAPES: ('All' | FrameShape)[] = ['All', 'Square', 'Rectangle', 'Round', 'Cat-Eye', 'Oval', 'Aviator'];

export const CatalogScreen: React.FC<CatalogScreenProps> = ({
  frames,
  initialFilter,
  favorites,
  selectedColors,
  onBack,
  onToggleFavorite,
  onSelectColor,
  onOpenProduct,
  onOpenTryOn,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [shapeOverride, setShapeOverride] = useState<'All' | FrameShape>(initialFilter.shape || 'All');
  const [under25Only, setUnder25Only] = useState(false);

  const filteredFrames = useMemo(() => {
    const activeFilter: CatalogFilter = {
      ...initialFilter,
      shape: shapeOverride === 'All' ? undefined : shapeOverride,
    };
    let result = filterFrames(frames, activeFilter);
    if (under25Only) {
      result = result.filter((f) => f.price < 25);
    }
    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }
    return result;
  }, [frames, initialFilter, shapeOverride, under25Only, sortBy]);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Top Bar */}
      <header className="px-3.5 py-2.5 border-b border-slate-200 flex items-center gap-2 shrink-0 bg-white">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-0.5 text-[13px] font-bold text-[#111827] hover:text-[#B45309] py-1 pr-2 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-[14px] font-extrabold text-[#111827] truncate">
            {initialFilter.title}
          </h1>
          <p className="text-[11px] text-slate-500 tabular-nums">
            {filteredFrames.length} {filteredFrames.length === 1 ? 'result' : 'results'}
          </p>
        </div>
      </header>

      {/* Filter & Sort Controls */}
      <div className="px-3.5 py-2.5 border-b border-slate-100 space-y-2 shrink-0 bg-white">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setUnder25Only((v) => !v)}
            className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold flex items-center gap-1.5 border transition-colors cursor-pointer ${
              under25Only
                ? 'bg-[#FACC15] text-[#111827] border-[#EAB308]'
                : 'bg-[#F6F7F9] text-[#111827] border-slate-200'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" /> Under $25
          </button>

          <div className="flex items-center gap-1.5 bg-[#F6F7F9] border border-slate-200 rounded-full px-3 py-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="bg-transparent text-[11.5px] font-semibold text-[#111827] focus:outline-none cursor-pointer"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Shape Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_SHAPES.map((s) => {
            const active = shapeOverride === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setShapeOverride(s)}
                className={`px-3 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111827] text-white'
                    : 'bg-[#F6F7F9] text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Product Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-3.5">
        {filteredFrames.length === 0 ? (
          <div className="py-16 text-center px-4">
            <p className="text-[15px] font-bold text-[#111827]">No matching frames found</p>
            <p className="text-[12.5px] text-slate-500 mt-1">
              Try clearing your shape or price filter to explore more styles.
            </p>
            <button
              type="button"
              onClick={() => {
                setShapeOverride('All');
                setUnder25Only(false);
              }}
              className="mt-4 px-5 py-2 rounded-full bg-[#111827] text-white text-[12px] font-bold cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 pb-4">
            {filteredFrames.map((frame) => {
              const cIdx = selectedColors[frame.id] || 0;
              const isFav = favorites.includes(frame.id);
              return (
                <article
                  key={frame.id}
                  className="bg-[#F6F7F9] rounded-2xl p-2.5 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Label + Heart */}
                    <div className="flex items-center justify-between min-h-[22px] mb-1">
                      <span className="text-[10px] font-bold text-[#B45309] truncate">
                        {frame.badge || frame.size}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(frame.id)}
                        aria-label={`Favorite ${frame.name}`}
                        className="p-1 -mr-1 rounded-full hover:bg-white/80 cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isFav ? 'fill-rose-500 text-rose-500' : 'text-slate-400'
                          }`}
                        />
                      </button>
                    </div>

                    {/* Frame Visual + Try On Action */}
                    <div className="relative bg-white rounded-xl h-[92px] p-2 flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="w-full h-full flex items-center justify-center cursor-pointer"
                      >
                        <EyewearVisual frame={frame} colorIndex={cIdx} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenTryOn(frame.id)}
                        className="absolute bottom-1.5 right-1.5 px-2 py-0.5 rounded-full bg-white/95 border border-slate-200 text-[10px] font-bold text-[#111827] flex items-center gap-1 shadow-xs hover:bg-[#FEF9C3] hover:border-[#EAB308] cursor-pointer"
                      >
                        <Camera className="w-2.5 h-2.5" /> Try on
                      </button>
                    </div>

                    {/* Name & Price */}
                    <button
                      type="button"
                      onClick={() => onOpenProduct(frame.id)}
                      className="mt-2 w-full text-left cursor-pointer"
                    >
                      <h3 className="text-[12.5px] font-bold text-[#111827] leading-tight truncate">
                        {frame.name}
                      </h3>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-[13px] font-extrabold text-[#111827] tabular-nums">
                          ${frame.price.toFixed(2)}
                        </span>
                        {frame.originalPrice && (
                          <span className="text-[11px] text-slate-400 line-through tabular-nums">
                            ${frame.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                    </button>

                    {/* Green Delivery Estimate */}
                    <p className="text-[10.5px] font-semibold text-[#15803D] mt-1 leading-tight">
                      Get it as early as {frame.deliveryDate}
                    </p>
                  </div>

                  {/* Color Swatch Dots */}
                  <div className="flex items-center gap-1.5 mt-2.5">
                    {frame.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => onSelectColor(frame.id, idx)}
                        aria-label={`Select ${c.name}`}
                        className={`w-4 h-4 rounded-full border transition-transform cursor-pointer ${
                          cIdx === idx
                            ? 'ring-2 ring-offset-1 ring-[#EAB308] border-white scale-105'
                            : 'border-slate-300'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
