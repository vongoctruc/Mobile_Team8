import React, { useMemo, useState } from 'react';
import { ChevronLeft, Heart, Camera, SlidersHorizontal, ArrowUpDown } from 'lucide-react';
import { CatalogFilter, formatVnd, FrameProduct, FrameShape, filterFrames } from '../data/frames';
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

const QUICK_SHAPES: ('All' | FrameShape)[] = [
  'All',
  'Square',
  'Rectangle',
  'Round',
  'Cat-Eye',
  'Oval',
  'Aviator',
];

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
  const [under25mOnly, setUnder25mOnly] = useState(false);

  const filteredFrames = useMemo(() => {
    const activeFilter: CatalogFilter = {
      ...initialFilter,
      shape: shapeOverride === 'All' ? undefined : shapeOverride,
    };
    let result = filterFrames(frames, activeFilter);
    if (under25mOnly) {
      result = result.filter((f) => f.price < 2500000);
    }
    if (sortBy === 'price-asc') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result = [...result].sort((a, b) => b.price - a.price);
    }
    return result;
  }, [frames, initialFilter, shapeOverride, under25mOnly, sortBy]);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8F7F4]">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 py-2.5 flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-0.5 text-[11.5px] font-semibold uppercase tracking-wider text-[#1A1A1A] py-1 pr-1.5 cursor-pointer shrink-0"
        >
          <ChevronLeft className="w-4 h-4" /> Lùi
        </button>
        <div className="flex-1 min-w-0 border-l border-[#E5E4E0] pl-2.5">
          <h1 className="font-display text-[13.5px] font-semibold uppercase tracking-wide text-[#1A1A1A] truncate">
            {initialFilter.title}
          </h1>
          <p className="font-mono-nums text-[10.5px] text-[#6B6860]">
            {filteredFrames.length} thiết kế
          </p>
        </div>
      </div>

      {/* Filters & Sorting */}
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 py-2.5 space-y-2 shrink-0">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setUnder25mOnly((v) => !v)}
            className={`px-2.5 py-1 rounded-[2px] text-[10.5px] font-semibold tracking-wider uppercase flex items-center gap-1 border transition-colors cursor-pointer ${
              under25mOnly
                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
            }`}
          >
            <SlidersHorizontal className="w-3 h-3" /> Dưới 2.500.000₫
          </button>

          <div className="flex items-center gap-1 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] px-2 py-1">
            <ArrowUpDown className="w-3 h-3 text-[#6B6860] shrink-0" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sắp xếp sản phẩm"
              className="bg-transparent text-[11px] font-medium text-[#1A1A1A] focus:outline-none cursor-pointer"
            >
              <option value="relevance">Mặc định</option>
              <option value="price-asc">Giá: Thấp → Cao</option>
              <option value="price-desc">Giá: Cao → Thấp</option>
            </select>
          </div>
        </div>

        {/* Shape Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {QUICK_SHAPES.map((s) => {
            const active = shapeOverride === s;
            return (
              <button
                key={s}
                type="button"
                onClick={() => setShapeOverride(s)}
                className={`px-2.5 py-1 rounded-[2px] text-[10px] tracking-[0.06em] uppercase font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white text-[#6B6860] border-[#E5E4E0]'
                }`}
              >
                {s === 'All' ? 'Tất cả dáng' : s}
              </button>
            );
          })}
        </div>
      </div>

      {/* Scrollable 2-Column Mobile Product Grid */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3.5">
        {filteredFrames.length === 0 ? (
          <div className="py-12 text-center px-4 bg-white border border-[#E5E4E0] rounded-[2px]">
            <p className="text-[14px] font-semibold text-[#1A1A1A]">
              Không tìm thấy mẫu gọng phù hợp
            </p>
            <p className="text-[12px] text-[#6B6860] mt-1">
              Thử bỏ chọn một bộ lọc dáng kính hoặc khoảng giá để xem thêm thiết kế.
            </p>
            <button
              type="button"
              onClick={() => {
                setShapeOverride('All');
                setUnder25mOnly(false);
              }}
              className="mt-4 px-5 py-2 rounded-[2px] bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 pb-4">
            {filteredFrames.map((frame) => {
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
                        onClick={() => onToggleFavorite(frame.id)}
                        aria-label={`Lưu ${frame.name}`}
                        className="absolute top-1.5 right-1.5 z-10 p-1 text-[#6B6860] cursor-pointer"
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
                        className="w-full text-left cursor-pointer"
                      >
                        <h3 className="text-[11.5px] font-semibold uppercase tracking-[0.03em] text-[#1A1A1A] truncate">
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

                      <p className="text-[10px] font-medium text-[#4A5240] mt-0.5">
                        Giao {frame.deliveryDate}
                      </p>

                      <div className="flex items-center gap-1.5 mt-2">
                        {frame.colors.map((c, idx) => (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() => onSelectColor(frame.id, idx)}
                            aria-label={`Chọn màu ${c.name}`}
                            className={`w-3 h-3 rounded-full border transition-transform cursor-pointer ${
                              cIdx === idx
                                ? 'ring-1 ring-offset-1 ring-[#1A1A1A] border-white scale-110'
                                : 'border-[#D1CFC9]'
                            }`}
                            style={{ backgroundColor: c.hex }}
                          />
                        ))}
                      </div>
                    </div>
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
