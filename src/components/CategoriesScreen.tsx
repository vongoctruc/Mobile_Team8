import React, { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import {
  CatalogFilter,
  FrameCategory,
  FrameProduct,
  FrameShape,
  GENERATED_ASSETS,
} from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface CategoriesScreenProps {
  frames: FrameProduct[];
  onOpenCatalog: (filter: CatalogFilter) => void;
}

type LeftMenuSection =
  | 'Nổi bật'
  | 'Bộ sưu tập'
  | 'Dáng kính'
  | 'Chất liệu & Màu'
  | 'Giới tính'
  | 'Công nghệ tròng';

const TOP_CATEGORIES: { id: FrameCategory; label: string }[] = [
  { id: 'Eyeglasses', label: 'Kính Cận' },
  { id: 'Sunglasses', label: 'Kính Râm' },
  { id: 'Lenses', label: 'Không Viền / Tròng' },
  { id: 'Sports', label: 'Hybrid / Active' },
];

const LEFT_MENU_SECTIONS: LeftMenuSection[] = [
  'Nổi bật',
  'Bộ sưu tập',
  'Dáng kính',
  'Chất liệu & Màu',
  'Giới tính',
  'Công nghệ tròng',
];

export const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ frames, onOpenCatalog }) => {
  const [topCategory, setTopCategory] = useState<FrameCategory>('Eyeglasses');
  const [activeMenu, setActiveMenu] = useState<LeftMenuSection>('Nổi bật');

  const topCatLabel = TOP_CATEGORIES.find((c) => c.id === topCategory)?.label || topCategory;

  const getGridItems = (): {
    id: string;
    label: string;
    sublabel?: string;
    image?: string;
    sampleFrame?: FrameProduct;
    swatchHex?: string;
    filter: CatalogFilter;
  }[] => {
    switch (activeMenu) {
      case 'Nổi bật':
        return [
          {
            id: 'best-sellers',
            label: 'Signature Picks',
            sublabel: 'Thiết kế biểu tượng',
            sampleFrame: frames.find((f) => f.id === 'the-cut-01') || frames[0],
            filter: { title: `${topCatLabel} · Signature`, category: topCategory, collection: 'Best Sellers' },
          },
          {
            id: 'new-arrivals',
            label: 'New Arrivals',
            sublabel: 'Ra mắt mới nhất',
            sampleFrame: frames.find((f) => f.id === 'the-car-01-sun') || frames[0],
            filter: { title: `${topCatLabel} · Mới ra mắt`, category: topCategory, collection: 'New Arrivals' },
          },
          {
            id: 'under-25m',
            label: 'Dưới 2.500.000₫',
            sublabel: 'Acetate & Titanium',
            sampleFrame: frames.find((f) => f.id === 'the-layer-ac-01') || frames[0],
            filter: { title: `${topCatLabel} dưới 2.500.000₫`, category: topCategory, maxPrice: 2500000 },
          },
          {
            id: 'sale',
            label: 'Ưu đãi đặc biệt',
            sublabel: 'Số lượng giới hạn',
            sampleFrame: frames.find((f) => f.id === 'rimless-01') || frames[0],
            filter: { title: `${topCatLabel} · Ưu đãi`, category: topCategory, onSale: true },
          },
        ];

      case 'Bộ sưu tập':
        return [
          {
            id: 'the-car',
            label: 'THE CAR',
            sublabel: 'Khí động học & Crystal',
            sampleFrame: frames.find((f) => f.id === 'the-car-02') || frames[0],
            filter: { title: 'Dòng THE CAR', collection: 'The Car' },
          },
          {
            id: 'the-cut',
            label: 'THE CUT',
            sublabel: 'Lát cắt Acetate sắc nét',
            sampleFrame: frames.find((f) => f.id === 'the-cut-01') || frames[0],
            filter: { title: 'Dòng THE CUT', collection: 'The Cut' },
          },
          {
            id: 'the-layer',
            label: 'THE LAYER',
            sublabel: 'Cấu trúc xếp lớp thanh thoát',
            sampleFrame: frames.find((f) => f.id === 'the-layer-01') || frames[0],
            filter: { title: 'Dòng THE LAYER', collection: 'The Layer' },
          },
          {
            id: 'titanium-series',
            label: 'TITANIUM SERIES',
            sublabel: 'Beta-Titanium Nhật Bản',
            sampleFrame: frames.find((f) => f.id === 'the-cut-ti-01') || frames[0],
            filter: { title: 'TITANIUM SERIES', collection: 'Titanium Series' },
          },
        ];

      case 'Dáng kính': {
        const shapes: { shape: FrameShape; sampleId: string }[] = [
          { shape: 'Square', sampleId: 'the-cut-ti-01' },
          { shape: 'Rectangle', sampleId: 'the-cut-01' },
          { shape: 'Round', sampleId: 'rimless-01' },
          { shape: 'Cat-Eye', sampleId: 'the-car-01-sun' },
          { shape: 'Oval', sampleId: 'the-layer-01' },
          { shape: 'Aviator', sampleId: 'the-car-02-sun' },
        ];
        return shapes.map((s) => ({
          id: s.shape,
          label: s.shape,
          sampleFrame: frames.find((f) => f.id === s.sampleId) || frames[0],
          filter: { title: `Dáng ${s.shape}`, shape: s.shape },
        }));
      }

      case 'Chất liệu & Màu': {
        const swatches = [
          { name: 'Black', label: 'Piano Black', hex: '#1A1A1A' },
          { name: 'Clear', label: 'Crystal & Smoke', hex: '#DCE0E5' },
          { name: 'Silver', label: 'Brushed Titanium', hex: '#B9BDC2' },
          { name: 'Olive', label: 'Olive Trầm', hex: '#3F4A3C' },
          { name: 'Amber', label: 'Hổ Phách Amber', hex: '#9A7B56' },
          { name: 'Tortoise', label: 'Đồi Mồi Havana', hex: '#5C3419' },
        ];
        return swatches.map((sw) => ({
          id: sw.name,
          label: sw.label,
          swatchHex: sw.hex,
          filter: { title: `Màu ${sw.label}`, colorFamily: sw.name },
        }));
      }

      case 'Giới tính':
        return [
          {
            id: 'unisex',
            label: 'Unisex',
            sublabel: 'Tỷ lệ trung tính',
            image: GENERATED_ASSETS.lookbookUnisex,
            filter: { title: 'Thiết kế Unisex', category: topCategory, gender: 'Unisex' },
          },
          {
            id: 'women',
            label: 'Nữ (Women)',
            sublabel: 'Thanh mảnh & tinh tế',
            image: GENERATED_ASSETS.lookbookWomen,
            filter: { title: 'Kính Nữ SEESON', category: topCategory, gender: 'Women' },
          },
          {
            id: 'men',
            label: 'Nam (Men)',
            sublabel: 'Kiến trúc sắc cạnh',
            image: GENERATED_ASSETS.lookbookMen,
            filter: { title: 'Kính Nam SEESON', category: topCategory, gender: 'Men' },
          },
        ];

      case 'Công nghệ tròng':
        return [
          {
            id: 'blueshield',
            label: 'BlueShield™',
            sublabel: 'Chống ánh sáng xanh',
            sampleFrame: frames.find((f) => f.id === 'the-cut-01') || frames[0],
            filter: { title: 'Tròng lọc ánh sáng xanh', lifeUse: 'Blue Light' },
          },
          {
            id: 'transitions',
            label: 'Transitions® Gen S™',
            sublabel: 'Đổi màu thông minh',
            sampleFrame: frames.find((f) => f.id === 'the-car-02') || frames[0],
            filter: { title: 'Tròng đổi màu Transitions®', lifeUse: 'Transitions®' },
          },
          {
            id: 'eyeqlenz',
            label: 'EyeQLenz™',
            sublabel: 'Bảo vệ 4 lớp UV & IR',
            sampleFrame: frames.find((f) => f.id === 'rimless-01') || frames[0],
            filter: { title: 'Tròng EyeQLenz™', lifeUse: 'EyeQLenz™' },
          },
          {
            id: 'trending',
            label: 'LOOKBOOK 2026',
            sublabel: 'Mẫu được yêu thích',
            image: GENERATED_ASSETS.heroCampaign,
            filter: { title: 'Lookbook SEESON 2026', trendingOnly: true },
          },
        ];
    }
  };

  const gridItems = getGridItems();

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8F7F4]">
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 pt-3 pb-2.5 shrink-0">
        <h1 className="font-display text-[15px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A] mb-2.5">
          Danh mục sản phẩm
        </h1>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {TOP_CATEGORIES.map((cat) => {
            const active = topCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setTopCategory(cat.id)}
                className={`px-3 py-1 rounded-[2px] text-[10.5px] font-semibold tracking-[0.06em] uppercase border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#1A1A1A] text-[#F8F7F4] border-[#1A1A1A]'
                    : 'bg-[#F8F7F4] text-[#6B6860] border-[#E5E4E0]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Split Architecture */}
      <div className="flex-1 min-h-0 flex bg-white">
        {/* Left Sidebar Menu */}
        <aside className="w-[106px] shrink-0 bg-[#F8F7F4] border-r border-[#E5E4E0] overflow-y-auto no-scrollbar">
          {LEFT_MENU_SECTIONS.map((sec) => {
            const isActive = activeMenu === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => setActiveMenu(sec)}
                className={`w-full text-left px-3 py-3 text-[11px] leading-snug transition-colors border-b border-[#E5E4E0] relative cursor-pointer ${
                  isActive
                    ? 'bg-white font-semibold text-[#1A1A1A]'
                    : 'font-medium text-[#6B6860]'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#1A1A1A]" />
                )}
                {sec}
              </button>
            );
          })}
        </aside>

        {/* Right 2-Col Visual Grid */}
        <main className="flex-1 overflow-y-auto no-scrollbar p-3">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-[12px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A]">
              {activeMenu}
            </h2>
            <button
              type="button"
              onClick={() =>
                onOpenCatalog({
                  title: `Tất cả ${topCatLabel}`,
                  category: topCategory,
                })
              }
              className="text-[10.5px] font-semibold tracking-[0.04em] uppercase text-[#1A1A1A] flex items-center gap-0.5 cursor-pointer"
            >
              Tất cả <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5 items-stretch">
            {gridItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenCatalog(item.filter)}
                className="bg-white border border-[#E5E4E0] hover:border-[#1A1A1A] transition-colors rounded-[2px] p-2.5 flex flex-col items-center text-center h-full cursor-pointer"
              >
                {item.image ? (
                  <div className="w-full aspect-[3/4] rounded-[2px] overflow-hidden mb-2 bg-[#F3F4F6] flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                ) : item.swatchHex ? (
                  <div className="w-full h-[70px] bg-[#F2F1ED] flex items-center justify-center mb-2">
                    <div
                      className="w-9 h-9 rounded-full border border-[#E5E4E0] shadow-2xs"
                      style={{ backgroundColor: item.swatchHex }}
                    />
                  </div>
                ) : item.sampleFrame ? (
                  <div className="w-full flex-1 min-h-[76px] bg-[#F2F1ED] rounded-[2px] p-1.5 flex items-center justify-center mb-2">
                    <EyewearVisual frame={item.sampleFrame} colorIndex={0} />
                  </div>
                ) : null}

                <span className="text-[11px] font-semibold text-[#1A1A1A] tracking-wide leading-tight">
                  {item.label}
                </span>
                {item.sublabel && (
                  <span className="text-[9.5px] text-[#6B6860] mt-0.5 leading-tight">
                    {item.sublabel}
                  </span>
                )}
              </button>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};
