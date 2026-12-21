import React from 'react';
import {
  Home,
  LayoutGrid,
  SlidersHorizontal,
  Heart,
  ShoppingBag,
  User,
  Camera,
  Search,
} from 'lucide-react';

export type MainTab = 'home' | 'categories' | 'ar' | 'custom' | 'profile';

interface PhoneFrameProps {
  children: React.ReactNode;
  activeTab: MainTab;
  showBottomNav: boolean;
  cartCount: number;
  favoritesCount: number;
  onSelectTab: (tab: MainTab) => void;
  onOpenTryOn?: () => void;
  onOpenSearch?: () => void;
  onOpenFavorites?: () => void;
  onOpenCart?: () => void;
  darkStatusBar?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  activeTab,
  showBottomNav,
  cartCount,
  favoritesCount,
  onSelectTab,
  onOpenTryOn,
  onOpenSearch,
  onOpenFavorites,
  onOpenCart,
  darkStatusBar = false,
}) => {
  const mobileTabs: {
    id: MainTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'home', label: 'Trang chủ', icon: Home },
    { id: 'categories', label: 'Danh mục', icon: LayoutGrid },
    { id: 'ar', label: 'AR Try-On', icon: Camera },
    { id: 'custom', label: 'Custom', icon: SlidersHorizontal },
    { id: 'profile', label: 'Tài khoản', icon: User },
  ];

  return (
    <div className="min-h-screen w-full bg-[#FFFFFF] md:flex md:items-center md:justify-center md:py-5 md:px-4">
      {/* iPhone 15 Pro Frame (393x852, radius 44px, bezel #1E293B on desktop; fullscreen on mobile) */}
      <div className="relative w-full h-[100dvh] md:w-[393px] md:h-[852px] md:rounded-[44px] md:border-[8px] md:border-[#1E293B] md:shadow-[0_24px_60px_-12px_rgba(15,23,42,0.28)] bg-[#F8F7F4] flex flex-col overflow-hidden select-none">
        {/* Subtle outer metallic highlight ring on desktop */}
        <div className="hidden md:block pointer-events-none absolute inset-0 rounded-[36px] ring-1 ring-white/10 z-50" />

        {/* iOS Status Bar + Dynamic Island (visible in phone frame on desktop) */}
        <div
          className={`hidden md:flex items-center justify-between px-6 pt-2.5 pb-1.5 shrink-0 z-40 transition-colors ${
            darkStatusBar ? 'bg-[#121211] text-white' : 'bg-[#F8F7F4] text-[#1A1A1A]'
          }`}
        >
          <span className="font-mono-nums text-[12px] font-semibold tracking-tight w-12">
            9:41
          </span>

          {/* Dynamic Island */}
          <div className="w-[104px] h-[26px] rounded-full bg-[#09090B] flex items-center justify-end pr-2.5 shadow-inner">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1E293B] ring-1 ring-white/10" />
          </div>

          {/* Status Icons (Signal, Wi-Fi, Battery) */}
          <div className="flex items-center gap-1.5 w-12 justify-end">
            <svg viewBox="0 0 16 11" className="w-3.5 h-2.5 fill-current">
              <rect x="0" y="7" width="2.5" height="4" rx="0.6" />
              <rect x="4" y="5" width="2.5" height="6" rx="0.6" />
              <rect x="8" y="2.5" width="2.5" height="8.5" rx="0.6" />
              <rect x="12" y="0" width="2.5" height="11" rx="0.6" />
            </svg>
            <svg viewBox="0 0 24 12" className="w-5 h-2.5">
              <rect
                x="0.75"
                y="1"
                width="19.5"
                height="10"
                rx="2.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
              />
              <rect x="2.5" y="2.75" width="14" height="6.5" rx="1.2" fill="currentColor" />
              <rect x="21.5" y="4" width="2" height="4" rx="0.8" fill="currentColor" />
            </svg>
          </div>
        </div>

        {/* Top SEESON Mobile App Bar with Global Utility Icons (hidden on dark AR screen) */}
        {!darkStatusBar && (
          <div className="shrink-0 z-30">
            <div className="bg-[#1A1A1A] text-[#F8F7F4] text-[9px] tracking-[0.14em] uppercase py-1 px-3 text-center truncate">
              SEESON · MIỄN PHÍ GIAO HÀNG ĐƠN TỪ 1.500.000₫
            </div>
            <header className="bg-[#F8F7F4] border-b border-[#E5E4E0] px-3.5 h-11 flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectTab('home')}
                className="flex items-baseline gap-2 cursor-pointer"
              >
                <span className="font-display text-[17px] font-bold tracking-[0.22em] text-[#1A1A1A]">
                  SEESON
                </span>
                <span className="text-[8.5px] tracking-[0.12em] uppercase text-[#6B6860]">
                  EYEWEAR
                </span>
              </button>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onOpenSearch}
                  aria-label="Tìm kiếm"
                  className="w-8 h-8 rounded-[2px] hover:bg-[#EAE8E3] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
                >
                  <Search className="w-[17px] h-[17px] stroke-[1.7]" />
                </button>
                <button
                  type="button"
                  onClick={onOpenFavorites}
                  aria-label="Danh sách yêu thích"
                  className="relative w-8 h-8 rounded-[2px] hover:bg-[#EAE8E3] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
                >
                  <Heart className="w-[17px] h-[17px] stroke-[1.7]" />
                  {favoritesCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 min-w-[14px] h-[14px] px-0.5 rounded-[2px] bg-[#4A5240] text-white text-[8.5px] font-mono-nums font-semibold flex items-center justify-center">
                      {favoritesCount > 99 ? '99+' : favoritesCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  onClick={onOpenCart}
                  aria-label="Giỏ hàng"
                  className="relative w-8 h-8 rounded-[2px] hover:bg-[#EAE8E3] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
                >
                  <ShoppingBag className="w-[17px] h-[17px] stroke-[1.7]" />
                  {cartCount > 0 && (
                    <span className="absolute top-0.5 right-0.5 min-w-[14px] h-[14px] px-0.5 rounded-[2px] bg-[#1A1A1A] text-[#F8F7F4] text-[8.5px] font-mono-nums font-semibold flex items-center justify-center">
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </button>
              </div>
            </header>
          </div>
        )}

        {/* Inner Mobile Screen Viewport (all screens + absolute modals contained inside 393x852) */}
        <div
          className={`flex-1 min-h-0 relative flex flex-col overflow-hidden ${
            darkStatusBar ? 'bg-[#121211]' : 'bg-[#F8F7F4]'
          }`}
        >
          {children}
        </div>

        {/* Fixed Bottom 5-Tab Mobile Navigation Bar */}
        {showBottomNav && (
          <nav
            aria-label="Mobile Bottom Navigation"
            className="bg-[#FFFFFF] border-t border-[#E5E4E0] z-30 shrink-0"
          >
            <div className="grid grid-cols-5 h-[56px]">
              {mobileTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      if (tab.id === 'ar' && onOpenTryOn) {
                        onOpenTryOn();
                      } else {
                        onSelectTab(tab.id);
                      }
                    }}
                    className="relative flex flex-col items-center justify-center gap-0.5 focus:outline-none transition-colors cursor-pointer"
                  >
                    <span
                      className={`absolute top-0 left-3 right-3 h-[2px] transition-opacity duration-150 ${
                        isActive ? 'bg-[#1A1A1A] opacity-100' : 'opacity-0'
                      }`}
                    />
                    <Icon
                      className={`w-[18px] h-[18px] transition-colors ${
                        isActive ? 'text-[#1A1A1A] stroke-[2]' : 'text-[#8C887F] stroke-[1.6]'
                      }`}
                    />
                    <span
                      className={`text-[9.5px] tracking-tight whitespace-nowrap ${
                        isActive ? 'font-bold text-[#1A1A1A]' : 'font-medium text-[#8C887F]'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        )}

        {/* iOS Home Indicator Bar inside phone bezel on desktop */}
        <div
          className={`hidden md:flex items-center justify-center py-1.5 shrink-0 ${
            darkStatusBar ? 'bg-[#1A1A1A]' : showBottomNav ? 'bg-[#FFFFFF]' : 'bg-[#1A1A1A]'
          }`}
        >
          <div
            className={`w-[120px] h-[4px] rounded-full ${
              darkStatusBar || !showBottomNav ? 'bg-white/30' : 'bg-[#1A1A1A]/20'
            }`}
          />
        </div>
      </div>
    </div>
  );
};
