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
  | 'Shop For'
  | 'Gender'
  | 'Featured Collection'
  | 'Shape'
  | 'Color'
  | 'Signature Series';

const TOP_CATEGORIES: FrameCategory[] = ['Eyeglasses', 'Sunglasses', 'Lenses', 'Sports'];

const LEFT_MENU_SECTIONS: LeftMenuSection[] = [
  'Shop For',
  'Gender',
  'Featured Collection',
  'Shape',
  'Color',
  'Signature Series',
];

export const CategoriesScreen: React.FC<CategoriesScreenProps> = ({ frames, onOpenCatalog }) => {
  const [topCategory, setTopCategory] = useState<FrameCategory>('Eyeglasses');
  const [activeMenu, setActiveMenu] = useState<LeftMenuSection>('Shop For');

  const getGridItems = (): {
    id: string;
    label: string;
    sublabel?: string;
    image?: string;
    sampleFrame?: FrameProduct;
    swatchHex?: string;
    filter: CatalogFilter;
  }[] => {
    const prefix = topCategory === 'Eyeglasses' ? '' : `${topCategory} · `;
    switch (activeMenu) {
      case 'Shop For':
        return [
          {
            id: 'best-sellers',
            label: 'Best Sellers',
            sublabel: 'Top customer picks',
            sampleFrame: frames[0],
            filter: { title: `${prefix}Best Sellers`, category: topCategory, collection: 'Best Sellers' },
          },
          {
            id: 'new-arrivals',
            label: 'New Arrivals',
            sublabel: 'Just dropped',
            sampleFrame: frames[2],
            filter: { title: `${prefix}New Arrivals`, category: topCategory, collection: 'New Arrivals' },
          },
          {
            id: 'under-20',
            label: 'Under $20',
            sublabel: 'Value essentials',
            sampleFrame: frames[3],
            filter: { title: `${prefix}Under $20`, category: topCategory, maxPrice: 20 },
          },
          {
            id: 'sale',
            label: 'On Sale',
            sublabel: 'Limited savings',
            sampleFrame: frames[7],
            filter: { title: `${prefix}Sale`, category: topCategory, onSale: true },
          },
        ];

      case 'Gender':
        return [
          {
            id: 'women',
            label: 'Women',
            sublabel: 'Curated silhouettes',
            image: GENERATED_ASSETS.modelSquareFace,
            filter: { title: `Women's ${topCategory}`, category: topCategory, gender: 'Women' },
          },
          {
            id: 'men',
            label: 'Men',
            sublabel: 'Tailored fit',
            image: GENERATED_ASSETS.modelMan,
            filter: { title: `Men's ${topCategory}`, category: topCategory, gender: 'Men' },
          },
          {
            id: 'kids',
            label: 'Kids',
            sublabel: 'Flex & durable',
            sampleFrame: frames.find((f) => f.id === 'junior-flex-2041118') || frames[0],
            filter: { title: `Kids' ${topCategory}`, gender: 'Kids' },
          },
          {
            id: 'unisex',
            label: 'Unisex',
            sublabel: 'Universal fit',
            image: GENERATED_ASSETS.modelWomanBob,
            filter: { title: `Unisex ${topCategory}`, category: topCategory, gender: 'Unisex' },
          },
        ];

      case 'Featured Collection':
        return [
          {
            id: 'winter-palette',
            label: 'Winter Palette',
            sublabel: 'Rich tones & crystal',
            image: GENERATED_ASSETS.collectionFlatlay,
            filter: { title: 'Winter Palette', collection: 'Winter Palette' },
          },
          {
            id: 'featherlite',
            label: 'Featherlite™',
            sublabel: 'Under 12g frames',
            sampleFrame: frames.find((f) => f.id === 'featherlite-7819212') || frames[4],
            filter: { title: 'Featherlite™ Collection', collection: 'Featherlite™' },
          },
          {
            id: 'ecobloomz',
            label: 'EcoBloomz',
            sublabel: 'Plant bio-acetate',
            sampleFrame: frames.find((f) => f.id === 'ecobloomz-4453225') || frames[1],
            filter: { title: 'EcoBloomz Bio-Acetate', collection: 'EcoBloomz' },
          },
          {
            id: 'eyeqlenz',
            label: 'EyeQLenz™',
            sublabel: '4-in-1 lens tech',
            sampleFrame: frames.find((f) => f.id === 'lumina-eyeqlenz-4460129') || frames[0],
            filter: { title: 'EyeQLenz™ Collection', lifeUse: 'EyeQLenz™' },
          },
        ];

      case 'Shape': {
        const shapes: { shape: FrameShape; sampleIdx: number }[] = [
          { shape: 'Square', sampleIdx: 0 },
          { shape: 'Rectangle', sampleIdx: 4 },
          { shape: 'Round', sampleIdx: 7 },
          { shape: 'Cat-Eye', sampleIdx: 6 },
          { shape: 'Oval', sampleIdx: 2 },
          { shape: 'Aviator', sampleIdx: 5 },
        ];
        return shapes.map((s) => ({
          id: s.shape,
          label: s.shape,
          sampleFrame: frames[s.sampleIdx] || frames[0],
          filter: { title: `${s.shape} ${topCategory}`, shape: s.shape },
        }));
      }

      case 'Color': {
        const swatches = [
          { name: 'Tortoise', hex: '#7A421D' },
          { name: 'Black', hex: '#14171A' },
          { name: 'Clear', hex: '#DCE3E8' },
          { name: 'Teal', hex: '#256D7B' },
          { name: 'Pink', hex: '#D48C92' },
          { name: 'Gold', hex: '#C5A059' },
        ];
        return swatches.map((sw) => ({
          id: sw.name,
          label: sw.name,
          swatchHex: sw.hex,
          filter: { title: `${sw.name} Frames`, colorFamily: sw.name },
        }));
      }

      case 'Signature Series':
        return [
          {
            id: 'blueshield',
            label: 'BlueShield™',
            sublabel: 'Digital screen relief',
            sampleFrame: frames.find((f) => f.id === 'blokz-horizon-1912521') || frames[0],
            filter: { title: 'BlueShield™ Blue Light', lifeUse: 'Blue Light' },
          },
          {
            id: 'transitions',
            label: 'Transitions® Gen S™',
            sublabel: 'Indoor to sun',
            sampleFrame: frames[5],
            filter: { title: 'Transitions® Frames', lifeUse: 'Transitions®' },
          },
          {
            id: 'sports-pro',
            label: 'Active Sports',
            sublabel: 'Impact resistant',
            sampleFrame: frames.find((f) => f.id === 'aeroshield-sport-7088116') || frames[0],
            filter: { title: 'Sports Eyewear', lifeUse: 'Sports' },
          },
          {
            id: 'trending-verse',
            label: 'Trending Now',
            sublabel: 'Community favorites',
            image: GENERATED_ASSETS.heroCampaign,
            filter: { title: 'Trending Frames', trendingOnly: true },
          },
        ];
    }
  };

  const gridItems = getGridItems();

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Header + Top Category Filter Row */}
      <div className="px-4 pt-3 pb-2.5 border-b border-slate-200 shrink-0">
        <h1 className="font-display text-[18px] font-extrabold text-[#111827] mb-2.5">
          Categories
        </h1>
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {TOP_CATEGORIES.map((cat) => {
            const active = topCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setTopCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#FACC15] text-[#111827]'
                    : 'bg-[#F6F7F9] text-[#111827] hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2-Column Split: Left Sidebar Menu + Right Visual Grid */}
      <div className="flex-1 min-h-0 flex">
        {/* Left Vertical Menu */}
        <aside className="w-[122px] shrink-0 bg-[#F6F7F9] border-r border-slate-200 overflow-y-auto no-scrollbar">
          {LEFT_MENU_SECTIONS.map((sec) => {
            const isActive = activeMenu === sec;
            return (
              <button
                key={sec}
                type="button"
                onClick={() => setActiveMenu(sec)}
                className={`w-full text-left px-3 py-3.5 text-[12px] leading-snug transition-colors border-b border-slate-200/70 relative cursor-pointer ${
                  isActive
                    ? 'bg-white font-extrabold text-[#B45309]'
                    : 'font-medium text-slate-600 hover:text-[#111827]'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#EAB308]" />
                )}
                {sec}
              </button>
            );
          })}
        </aside>

        {/* Right Dynamic Visual Grid */}
        <main className="flex-1 overflow-y-auto no-scrollbar p-3.5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display text-[13.5px] font-extrabold text-[#111827]">
              {activeMenu}
            </h2>
            <button
              type="button"
              onClick={() =>
                onOpenCatalog({
                  title: `All ${topCategory}`,
                  category: topCategory,
                })
              }
              className="text-[11px] font-bold text-[#B45309] flex items-center gap-0.5 cursor-pointer"
            >
              Shop all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {gridItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenCatalog(item.filter)}
                className="bg-[#F6F7F9] hover:bg-[#edf0f4] active:scale-[0.98] transition-all rounded-2xl p-2.5 flex flex-col items-center text-center cursor-pointer"
              >
                {item.image ? (
                  <div className="w-full h-[84px] rounded-xl overflow-hidden mb-2 bg-white">
                    <img
                      src={item.image}
                      alt={item.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ) : item.swatchHex ? (
                  <div className="w-full h-[76px] flex items-center justify-center mb-1.5">
                    <div
                      className="w-12 h-12 rounded-full border-2 border-white shadow-sm"
                      style={{ backgroundColor: item.swatchHex }}
                    />
                  </div>
                ) : item.sampleFrame ? (
                  <div className="w-full h-[76px] bg-white rounded-xl p-2 flex items-center justify-center mb-2">
                    <EyewearVisual frame={item.sampleFrame} colorIndex={0} />
                  </div>
                ) : null}

                <span className="text-[12px] font-bold text-[#111827] leading-tight">
                  {item.label}
                </span>
                {item.sublabel && (
                  <span className="text-[10px] text-slate-500 mt-0.5">{item.sublabel}</span>
                )}
              </button>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};
