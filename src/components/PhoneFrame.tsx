import React from 'react';
import { Home, LayoutGrid, Heart, ShoppingBag, User, Wifi, Battery } from 'lucide-react';

export type MainTab = 'home' | 'categories' | 'favorites' | 'cart' | 'profile';

interface PhoneFrameProps {
  children: React.ReactNode;
  activeTab: MainTab;
  showBottomNav: boolean;
  cartCount: number;
  favoritesCount: number;
  onSelectTab: (tab: MainTab) => void;
  darkStatusBar?: boolean;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  activeTab,
  showBottomNav,
  cartCount,
  favoritesCount,
  onSelectTab,
  darkStatusBar = false,
}) => {
  const tabs: { id: MainTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'categories', label: 'Categories', icon: LayoutGrid },
    { id: 'favorites', label: 'Favorites', icon: Heart },
    { id: 'cart', label: 'Cart', icon: ShoppingBag },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-[100dvh] w-full bg-[#0F172A] flex items-center justify-center md:p-6">
      {/* iPhone 15 Pro Chassis on Desktop, Edge-to-Edge Fullscreen on Mobile */}
      <div
        className="
          relative w-full h-[100dvh] bg-white overflow-hidden flex flex-col
          md:w-[393px] md:h-[852px] md:rounded-[44px] md:border-[8px] md:border-[#1E293B]
          md:shadow-[0_25px_70px_-15px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.08)]
        "
      >
        {/* Subtle Titanium Side Buttons (Desktop Frame Detail) */}
        <div className="hidden md:block absolute -left-[11px] top-[120px] w-[3px] h-[28px] bg-[#334155] rounded-l-sm" />
        <div className="hidden md:block absolute -left-[11px] top-[168px] w-[3px] h-[52px] bg-[#334155] rounded-l-sm" />
        <div className="hidden md:block absolute -left-[11px] top-[232px] w-[3px] h-[52px] bg-[#334155] rounded-l-sm" />
        <div className="hidden md:block absolute -right-[11px] top-[185px] w-[3px] h-[76px] bg-[#334155] rounded-r-sm" />

        {/* iOS Status Bar + Dynamic Island */}
        <div
          className={`shrink-0 h-[46px] px-6 flex items-center justify-between select-none z-40 relative ${
            darkStatusBar ? 'bg-black/40 text-white backdrop-blur-md' : 'bg-white text-[#111827]'
          }`}
        >
          <span className="text-[13px] font-semibold tracking-tight tabular-nums">9:41</span>

          {/* Dynamic Island */}
          <div className="hidden md:flex items-center justify-end px-2.5 w-[108px] h-[28px] bg-black rounded-full shadow-inner">
            <div className="w-2.5 h-2.5 rounded-full bg-[#111827] ring-1 ring-slate-800/80 flex items-center justify-center">
              <div className="w-1 h-1 rounded-full bg-indigo-950" />
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="flex items-end gap-[1.5px] h-2.5">
              <span className={`w-[2.5px] h-1 rounded-[0.5px] ${darkStatusBar ? 'bg-white' : 'bg-[#111827]'}`} />
              <span className={`w-[2.5px] h-1.5 rounded-[0.5px] ${darkStatusBar ? 'bg-white' : 'bg-[#111827]'}`} />
              <span className={`w-[2.5px] h-2 rounded-[0.5px] ${darkStatusBar ? 'bg-white' : 'bg-[#111827]'}`} />
              <span className={`w-[2.5px] h-2.5 rounded-[0.5px] ${darkStatusBar ? 'bg-white' : 'bg-[#111827]'}`} />
            </div>
            <Wifi className="w-3.5 h-3.5 stroke-[2.2]" />
            <Battery className="w-4 h-4 stroke-[2.2]" />
          </div>
        </div>

        {/* Main Viewport Content */}
        <div className="flex-1 min-h-0 relative flex flex-col overflow-hidden bg-white">
          {children}
        </div>

        {/* Fixed Bottom 5-Tab Navigation Bar */}
        {showBottomNav && (
          <nav
            aria-label="Primary Navigation"
            className="shrink-0 bg-white border-t border-slate-200 z-30 select-none"
          >
            <div className="grid grid-cols-5 h-[58px]">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => onSelectTab(tab.id)}
                    className="relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308] transition-colors cursor-pointer"
                  >
                    {/* Top active yellow-gold indicator bar */}
                    <span
                      className={`absolute top-0 left-3 right-3 h-[3px] rounded-b-full transition-opacity duration-150 ${
                        isActive ? 'bg-[#EAB308] opacity-100' : 'opacity-0'
                      }`}
                    />
                    <div className="relative">
                      <Icon
                        className={`w-[21px] h-[21px] transition-colors ${
                          isActive ? 'text-[#B45309] stroke-[2.3]' : 'text-slate-500 stroke-[1.8]'
                        }`}
                      />
                      {tab.id === 'cart' && cartCount > 0 && (
                        <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FACC15] text-[#111827] text-[10px] font-extrabold flex items-center justify-center tabular-nums shadow-sm">
                          {cartCount > 99 ? '99+' : cartCount}
                        </span>
                      )}
                      {tab.id === 'favorites' && favoritesCount > 0 && (
                        <span className="absolute -top-1 -right-2 min-w-[15px] h-[15px] px-1 rounded-full bg-[#111827] text-white text-[9px] font-bold flex items-center justify-center tabular-nums">
                          {favoritesCount}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[10px] tracking-tight whitespace-nowrap ${
                        isActive ? 'font-bold text-[#B45309]' : 'font-medium text-slate-500'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {/* iOS Home Indicator Bar */}
            <div className="hidden md:flex justify-center pb-2 pt-0.5 bg-white">
              <div className="w-[128px] h-[4.5px] rounded-full bg-[#111827]/85" />
            </div>
          </nav>
        )}
      </div>
    </div>
  );
};
