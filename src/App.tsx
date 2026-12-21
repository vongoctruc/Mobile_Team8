import React, { useEffect, useState } from 'react';
import { X, Send, Check, Sparkles, Search } from 'lucide-react';
import {
  CartItem,
  CatalogFilter,
  CustomDesignConfig,
  DigitalVisionProfile,
  EyeExamBooking,
  formatVnd,
  FRAMES_CATALOG,
  GENERATED_ASSETS,
  MyLookPhoto,
  OrderRecord,
  PrescriptionConfig,
} from './data/frames';
import { MainTab, PhoneFrame } from './components/PhoneFrame';
import { HomeScreen } from './components/HomeScreen';
import { CategoriesScreen } from './components/CategoriesScreen';
import { CatalogScreen } from './components/CatalogScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { VirtualTryOnScreen } from './components/VirtualTryOnScreen';
import { CustomStudioScreen } from './components/CustomStudioScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { CartScreen } from './components/CartScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { EyeExamModal } from './components/EyeExamModal';
import { EyewearVisual } from './components/EyewearVisual';

type ScreenState =
  | { type: 'tab'; tab: MainTab }
  | { type: 'favorites' }
  | { type: 'cart' }
  | { type: 'catalog'; filter: CatalogFilter }
  | { type: 'pdp'; frameId: string }
  | { type: 'custom'; frameId?: string; initialDesign?: CustomDesignConfig }
  | { type: 'tryon'; frameId: string; customDesign?: CustomDesignConfig };

interface ChatMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
}

const DEFAULT_LOOKS: MyLookPhoto[] = [
  {
    id: 'sample-look-1',
    frameId: 'the-car-01-sun',
    colorIndex: 0,
    imageDataUrl: GENERATED_ASSETS.heroCampaign,
    capturedAt: 'SEESON Lookbook',
    pdMeasured: 63,
  },
];

export default function App() {
  const [navStack, setNavStack] = useState<ScreenState[]>([{ type: 'tab', tab: 'home' }]);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('seeson_favorites');
      return saved ? JSON.parse(saved) : ['the-car-01-sun', 'the-cut-01'];
    } catch {
      return ['the-car-01-sun', 'the-cut-01'];
    }
  });

  const [selectedColors, setSelectedColors] = useState<Record<string, number>>({});

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('seeson_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [myLooks, setMyLooks] = useState<MyLookPhoto[]>(() => {
    try {
      const saved = localStorage.getItem('seeson_looks');
      return saved ? JSON.parse(saved) : DEFAULT_LOOKS;
    } catch {
      return DEFAULT_LOOKS;
    }
  });

  const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const saved = localStorage.getItem('seeson_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [region, setRegion] = useState('Vietnam Flagship');
  const [showPromoTab, setShowPromoTab] = useState(true);
  const [showPromoModal, setShowPromoModal] = useState(false);
  const [promoApplied, setPromoApplied] = useState(false);

  const [showSignInModal, setShowSignInModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');

  const [showSupportChat, setShowSupportChat] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'agent',
      text: 'Xin chào! SEESON Concierge sẵn sàng hỗ trợ về tỷ lệ gọng, đo PD hoặc thiết kế Custom Eyewear.',
    },
  ]);

  const [cartToast, setCartToast] = useState<string | null>(null);

  const [visionProfile, setVisionProfile] = useState<DigitalVisionProfile | null>(() => {
    try {
      const saved = localStorage.getItem('seeson_vision_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [examBookings, setExamBookings] = useState<EyeExamBooking[]>(() => {
    try {
      const saved = localStorage.getItem('seeson_exam_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('seeson_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [browsingHistory, setBrowsingHistory] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('seeson_browsing_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [showEyeExamModal, setShowEyeExamModal] = useState(false);
  const [showGlobalSearch, setShowGlobalSearch] = useState(false);
  const [globalSearchQuery, setGlobalSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('seeson_favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('seeson_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('seeson_looks', JSON.stringify(myLooks));
    } catch {}
  }, [myLooks]);

  useEffect(() => {
    try {
      localStorage.setItem('seeson_user', JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      if (visionProfile) {
        localStorage.setItem('seeson_vision_profile', JSON.stringify(visionProfile));
      }
    } catch {}
  }, [visionProfile]);

  useEffect(() => {
    try {
      localStorage.setItem('seeson_exam_bookings', JSON.stringify(examBookings));
    } catch {}
  }, [examBookings]);

  useEffect(() => {
    try {
      localStorage.setItem('seeson_orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('seeson_browsing_history', JSON.stringify(browsingHistory));
    } catch {}
  }, [browsingHistory]);

  const currentScreen = navStack[navStack.length - 1];
  const activeTab: MainTab =
    currentScreen.type === 'custom'
      ? 'custom'
      : currentScreen.type === 'tab'
      ? currentScreen.tab
      : navStack.find((s) => s.type === 'tab')?.type === 'tab'
      ? (navStack[0] as { type: 'tab'; tab: MainTab }).tab
      : 'home';

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const pushScreen = (screen: ScreenState) => {
    setNavStack((prev) => [...prev, screen]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const popScreen = () => {
    setNavStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const handleSelectTab = (tab: MainTab) => {
    setShowGlobalSearch(false);
    if (tab === 'custom') {
      pushScreen({ type: 'custom', frameId: FRAMES_CATALOG[0].id });
      return;
    }
    if (tab === 'ar') {
      pushScreen({ type: 'tryon', frameId: 'the-car-01-sun' });
      return;
    }
    setNavStack([{ type: 'tab', tab }]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFavorites = () => {
    setShowGlobalSearch(false);
    pushScreen({ type: 'favorites' });
  };

  const handleOpenCart = () => {
    setShowGlobalSearch(false);
    pushScreen({ type: 'cart' });
  };

  const handleToggleFavorite = (frameId: string) => {
    setFavorites((prev) =>
      prev.includes(frameId) ? prev.filter((id) => id !== frameId) : [...prev, frameId]
    );
  };

  const handleSelectColor = (frameId: string, idx: number) => {
    setSelectedColors((prev) => ({ ...prev, [frameId]: idx }));
  };

  const handleOpenCatalog = (filter: CatalogFilter) => {
    setShowGlobalSearch(false);
    pushScreen({ type: 'catalog', filter });
  };

  const handleOpenProduct = (frameId: string) => {
    setShowGlobalSearch(false);
    setBrowsingHistory((prev) => [frameId, ...prev.filter((id) => id !== frameId)].slice(0, 12));
    pushScreen({ type: 'pdp', frameId });
  };

  const handleOpenCustom = (frameId?: string, initialDesign?: CustomDesignConfig) => {
    setShowGlobalSearch(false);
    pushScreen({ type: 'custom', frameId: frameId || 'the-cut-01', initialDesign });
  };

  const handleOpenTryOn = (frameId?: string, customDesign?: CustomDesignConfig) => {
    pushScreen({
      type: 'tryon',
      frameId: frameId || 'the-car-01-sun',
      customDesign,
    });
  };

  const handleAddToCart = (
    frameId: string,
    colorIndex: number,
    lensPackageId: string,
    prescription: PrescriptionConfig,
    customDesign?: CustomDesignConfig
  ) => {
    const newItem: CartItem = {
      cartItemId: `${frameId}-${colorIndex}-${lensPackageId}-${Date.now()}`,
      frameId,
      colorIndex,
      lensPackageId,
      prescription,
      quantity: 1,
      customDesign,
    };
    setCart((prev) => [...prev, newItem]);
    const frame = FRAMES_CATALOG.find((f) => f.id === frameId);
    setCartToast(
      customDesign?.enabled
        ? `Đã thêm Custom ${customDesign.shape} vào giỏ`
        : `Đã thêm ${frame?.name || 'gọng kính'} vào giỏ`
    );
    setTimeout(() => setCartToast(null), 2400);
  };

  const handleQuickAdd = (frameId: string) => {
    handleAddToCart(frameId, selectedColors[frameId] || 0, 'standard-clear', {
      type: 'Non-Prescription',
      odSphere: 0,
      osSphere: 0,
      pd: 63,
    });
  };

  const handleUpdateCartQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartItemId === cartItemId
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleSaveLook = (
    frameId: string,
    colorIndex: number,
    imageDataUrl: string,
    pdMeasured?: number,
    customDesign?: CustomDesignConfig
  ) => {
    const look: MyLookPhoto = {
      id: `look-${Date.now()}`,
      frameId,
      colorIndex,
      imageDataUrl,
      capturedAt: 'Vừa chụp',
      pdMeasured,
      customDesign,
    };
    setMyLooks((prev) => [look, ...prev]);
  };

  const handleOrderCreated = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  };

  const handleReorder = (order: OrderRecord) => {
    const cloned: CartItem[] = order.itemsSnapshot.map((item, idx) => ({
      ...item,
      cartItemId: `${item.frameId}-reorder-${Date.now()}-${idx}`,
    }));
    setCart((prev) => [...prev, ...cloned]);
    setCartToast(`Đã thêm lại đơn #${order.orderNumber} vào giỏ`);
    setTimeout(() => setCartToast(null), 2400);
    setNavStack([{ type: 'cart' }]);
  };

  const handleSendChat = (textToSend?: string) => {
    const msg = (textToSend ?? chatInput).trim();
    if (!msg) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: msg };
    let reply =
      'Tất cả gọng kính SEESON được hoàn thiện thủ công từ Cellulose Acetate & Beta-Titanium Nhật Bản, đi kèm bảo hành khớp nối trọn đời.';
    const lower = msg.toLowerCase();
    if (lower.includes('pd')) {
      reply =
        'Khoảng cách đồng tử (PD) trung bình của người trưởng thành là 58–66 mm. Bạn có thể mở AR Try-On và bật "Thước PD" để ước tính tham khảo hoặc đặt lịch đo mắt 16 bước tại cửa hàng.';
    } else if (lower.includes('ship') || lower.includes('giao')) {
      reply =
        'Đơn hàng từ 1.500.000₫ được miễn phí giao hàng toàn quốc trong 1–3 ngày làm việc.';
    } else if (lower.includes('custom') || lower.includes('khắc') || lower.includes('màu tròng')) {
      reply =
        'Tại Custom Studio, bạn có thể tự chọn màu gọng, nhuộm màu tròng kính râm (Xám khói, Nâu trà, Xanh rêu, Vàng hổ phách, Bạc tráng gương) và khắc/in tên tối đa 5 ký tự trên càng kính.';
    } else if (lower.includes('khám mắt') || lower.includes('đặt lịch') || lower.includes('cửa hàng')) {
      reply =
        'Bạn có thể đặt lịch khám mắt 16 bước miễn phí tại 44 Tôn Đức Thắng (Hà Nội) hoặc 199 Điện Biên Phủ (TP.HCM) ngay trong mục Tài khoản hoặc hộp chọn tròng kính.';
    }
    const agentMsg: ChatMessage = { id: `a-${Date.now() + 1}`, sender: 'agent', text: reply };
    setChatMessages((prev) => [...prev, userMsg, agentMsg]);
    if (!textToSend) setChatInput('');
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) return;
    const displayName =
      authName.trim() || authEmail.split('@')[0].replace(/^\w/, (c) => c.toUpperCase());
    setUser({ name: displayName, email: authEmail.trim() });
    setShowSignInModal(false);
    setAuthName('');
    setAuthEmail('');
    setAuthPassword('');
  };

  const showBottomNav =
    (currentScreen.type === 'tab' && currentScreen.tab !== 'custom') ||
    currentScreen.type === 'catalog' ||
    currentScreen.type === 'favorites' ||
    currentScreen.type === 'cart';
  const isTryOn = currentScreen.type === 'tryon';

  const searchMatches = globalSearchQuery.trim()
    ? FRAMES_CATALOG.filter((f) => {
        const q = globalSearchQuery.trim().toLowerCase();
        return (
          f.name.toLowerCase().includes(q) ||
          f.series.toLowerCase().includes(q) ||
          f.shape.toLowerCase().includes(q) ||
          f.material.toLowerCase().includes(q) ||
          f.subtitle.toLowerCase().includes(q)
        );
      }).slice(0, 6)
    : FRAMES_CATALOG.slice(0, 4);

  return (
    <PhoneFrame
      activeTab={activeTab}
      showBottomNav={showBottomNav}
      cartCount={cartCount}
      favoritesCount={favorites.length}
      onSelectTab={handleSelectTab}
      onOpenTryOn={() => handleOpenTryOn()}
      onOpenSearch={() => setShowGlobalSearch((v) => !v)}
      onOpenFavorites={handleOpenFavorites}
      onOpenCart={handleOpenCart}
      darkStatusBar={isTryOn}
    >
      {currentScreen.type === 'tab' && currentScreen.tab === 'home' && (
        <HomeScreen
          frames={FRAMES_CATALOG}
          favorites={favorites}
          selectedColors={selectedColors}
          showPromoTab={showPromoTab}
          onDismissPromoTab={() => setShowPromoTab(false)}
          onOpenPromoModal={() => setShowPromoModal(true)}
          onOpenSupportChat={() => setShowSupportChat(true)}
          onToggleFavorite={handleToggleFavorite}
          onSelectColor={handleSelectColor}
          onOpenCatalog={handleOpenCatalog}
          onOpenProduct={handleOpenProduct}
          onOpenTryOn={(id) => handleOpenTryOn(id)}
          onOpenCustom={(id) => handleOpenCustom(id)}
        />
      )}

      {currentScreen.type === 'tab' && currentScreen.tab === 'categories' && (
        <CategoriesScreen frames={FRAMES_CATALOG} onOpenCatalog={handleOpenCatalog} />
      )}

      {currentScreen.type === 'favorites' && (
        <FavoritesScreen
          frames={FRAMES_CATALOG}
          favorites={favorites}
          myLooks={myLooks}
          browsingHistory={browsingHistory}
          selectedColors={selectedColors}
          isSignedIn={Boolean(user)}
          onToggleFavorite={handleToggleFavorite}
          onOpenProduct={handleOpenProduct}
          onOpenTryOn={handleOpenTryOn}
          onDeleteLook={(id) => setMyLooks((prev) => prev.filter((l) => l.id !== id))}
          onOpenSignIn={() => setShowSignInModal(true)}
        />
      )}

      {currentScreen.type === 'cart' && (
        <CartScreen
          frames={FRAMES_CATALOG}
          cart={cart}
          promoApplied={promoApplied}
          onApplyPromo={() => setPromoApplied(true)}
          onUpdateQty={handleUpdateCartQty}
          onRemoveItem={handleRemoveCartItem}
          onQuickAdd={handleQuickAdd}
          onOpenProduct={handleOpenProduct}
          onClearCart={() => setCart([])}
          onOrderCreated={handleOrderCreated}
        />
      )}

      {currentScreen.type === 'tab' && currentScreen.tab === 'profile' && (
        <ProfileScreen
          frames={FRAMES_CATALOG}
          user={user}
          region={region}
          visionProfile={visionProfile}
          bookings={examBookings}
          orders={orders}
          browsingHistory={browsingHistory}
          onChangeRegion={setRegion}
          onOpenSignIn={() => setShowSignInModal(true)}
          onSignOut={() => setUser(null)}
          onSaveVisionProfile={setVisionProfile}
          onOpenEyeExam={() => setShowEyeExamModal(true)}
          onReorder={handleReorder}
          onOpenProduct={handleOpenProduct}
        />
      )}

      {currentScreen.type === 'catalog' && (
        <CatalogScreen
          frames={FRAMES_CATALOG}
          initialFilter={currentScreen.filter}
          favorites={favorites}
          selectedColors={selectedColors}
          onBack={popScreen}
          onToggleFavorite={handleToggleFavorite}
          onSelectColor={handleSelectColor}
          onOpenProduct={handleOpenProduct}
          onOpenTryOn={handleOpenTryOn}
        />
      )}

      {currentScreen.type === 'pdp' && (() => {
        const frame =
          FRAMES_CATALOG.find((f) => f.id === currentScreen.frameId) || FRAMES_CATALOG[0];
        const colorIdx = selectedColors[frame.id] || 0;
        return (
          <ProductDetailScreen
            frame={frame}
            allFrames={FRAMES_CATALOG}
            colorIndex={colorIdx}
            isFavorite={favorites.includes(frame.id)}
            browsingHistory={browsingHistory}
            visionProfile={visionProfile}
            onBack={popScreen}
            onSelectColor={(idx) => handleSelectColor(frame.id, idx)}
            onToggleFavorite={() => handleToggleFavorite(frame.id)}
            onOpenTryOn={() => handleOpenTryOn(frame.id)}
            onOpenCustom={() => handleOpenCustom(frame.id)}
            onOpenProduct={handleOpenProduct}
            onOpenEyeExam={() => setShowEyeExamModal(true)}
            onAddToCart={(lensId, rx) => handleAddToCart(frame.id, colorIdx, lensId, rx)}
          />
        );
      })()}

      {currentScreen.type === 'custom' && (() => {
        const baseFrame =
          FRAMES_CATALOG.find((f) => f.id === currentScreen.frameId) || FRAMES_CATALOG[0];
        return (
          <CustomStudioScreen
            baseFrame={baseFrame}
            allFrames={FRAMES_CATALOG}
            initialDesign={currentScreen.initialDesign}
            onBack={popScreen}
            onTryOnCustom={(design, baseId) => handleOpenTryOn(baseId, design)}
            onAddCustomToCart={(frameId, lensId, rx, customDesign) => {
              handleAddToCart(frameId, 0, lensId, rx, customDesign);
              setNavStack([{ type: 'cart' }]);
            }}
          />
        );
      })()}

      {currentScreen.type === 'tryon' && (() => {
        const frame =
          FRAMES_CATALOG.find((f) => f.id === currentScreen.frameId) || FRAMES_CATALOG[0];
        const colorIdx = selectedColors[frame.id] || 0;
        const activeCustom = currentScreen.customDesign;
        return (
          <VirtualTryOnScreen
            frame={frame}
            colorIndex={colorIdx}
            isFavorite={favorites.includes(frame.id)}
            customDesign={activeCustom}
            onBack={popScreen}
            onSelectColor={(idx) => handleSelectColor(frame.id, idx)}
            onToggleFavorite={() => handleToggleFavorite(frame.id)}
            onSaveLook={(dataUrl, pdVal) =>
              handleSaveLook(frame.id, colorIdx, dataUrl, pdVal, activeCustom)
            }
            onBuyFrame={() => {
              if (activeCustom?.enabled) {
                handleAddToCart(
                  frame.id,
                  0,
                  'standard-clear',
                  { type: 'Non-Prescription', odSphere: 0, osSphere: 0, pd: 63 },
                  activeCustom
                );
                setNavStack([{ type: 'cart' }]);
              } else {
                handleOpenProduct(frame.id);
              }
            }}
          />
        );
      })()}

      {/* Cart Toast (contained inside PhoneFrame) */}
      {cartToast && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-50 bg-[#1A1A1A] text-[#F8F7F4] px-3.5 py-2 rounded-[2px] text-[11.5px] font-semibold shadow-xl flex items-center gap-1.5 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-[#C5B9A5]" /> {cartToast}
        </div>
      )}

      {/* 15% OFF Modal */}
      {showPromoModal && (
        <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white border border-[#E5E4E0] rounded-[4px] p-5 w-full relative shadow-2xl text-center">
            <button
              type="button"
              onClick={() => setShowPromoModal(false)}
              aria-label="Đóng ưu đãi"
              className="absolute top-3 right-3 w-8 h-8 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-10 h-10 rounded-[2px] bg-[#F2F1ED] border border-[#E5E4E0] text-[#1A1A1A] flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-4 h-4" />
            </div>
            <h2 className="font-display text-[15.5px] font-semibold uppercase tracking-wide text-[#1A1A1A]">
              Ưu đãi thành viên SEESON 15%
            </h2>
            <p className="text-[12px] text-[#6B6860] mt-1.5 leading-relaxed">
              Sử dụng mã <strong className="font-mono-nums text-[#1A1A1A]">SEESON15</strong> khi thanh toán cho gọng kính, tròng lọc ánh sáng xanh và thiết kế Custom.
            </p>
            <button
              type="button"
              onClick={() => {
                setPromoApplied(true);
                setShowPromoModal(false);
                setShowPromoTab(false);
              }}
              className="mt-4 w-full py-2.5 rounded-[2px] bg-[#1A1A1A] hover:bg-[#333330] text-white text-[11.5px] font-semibold uppercase tracking-wider cursor-pointer"
            >
              {promoApplied ? 'Đã áp dụng ưu đãi 15%' : 'Áp dụng SEESON15 vào giỏ hàng'}
            </button>
          </div>
        </div>
      )}

      {/* Sign In / Sign Up Dialog */}
      {showSignInModal && (
        <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end justify-center">
          <div className="bg-white rounded-t-[4px] border-t border-[#E5E4E0] p-5 w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[14.5px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                {authMode === 'signin' ? 'Đăng nhập SEESON' : 'Tạo tài khoản SEESON'}
              </h2>
              <button
                type="button"
                onClick={() => setShowSignInModal(false)}
                className="w-8 h-8 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-3">
              {authMode === 'signup' && (
                <input
                  type="text"
                  required
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                  placeholder="Họ và tên"
                  className="w-full h-10 px-3.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[13px] focus:outline-none focus:border-[#1A1A1A]"
                />
              )}
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="Email"
                className="w-full h-10 px-3.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[13px] focus:outline-none focus:border-[#1A1A1A]"
              />
              <input
                type="password"
                required
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder="Mật khẩu"
                className="w-full h-10 px-3.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[13px] focus:outline-none focus:border-[#1A1A1A]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[12px] font-semibold uppercase tracking-wider cursor-pointer"
              >
                {authMode === 'signin' ? 'Đăng nhập' : 'Đăng ký'}
              </button>
            </form>

            <button
              type="button"
              onClick={() => setAuthMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
              className="w-full text-center text-[12px] font-medium text-[#6B6860] hover:text-[#1A1A1A] cursor-pointer"
            >
              {authMode === 'signin'
                ? 'Chưa có tài khoản? Đăng ký ngay'
                : 'Đã có tài khoản? Đăng nhập'}
            </button>
          </div>
        </div>
      )}

      {/* SEESON Concierge Chat Sheet */}
      {showSupportChat && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end">
          <div className="bg-white rounded-t-[4px] border-t border-[#E5E4E0] w-full h-[78%] flex flex-col overflow-hidden shadow-2xl">
            <div className="bg-[#1A1A1A] text-[#F8F7F4] px-4 py-3 flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-display text-[13px] font-semibold uppercase tracking-wider">
                  SEESON Concierge
                </h2>
                <p className="text-[10.5px] text-[#B8B4AC]">Tư vấn gọng kính &amp; Custom Studio</p>
              </div>
              <button
                type="button"
                onClick={() => setShowSupportChat(false)}
                className="w-8 h-8 rounded-[2px] bg-white/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-2.5 bg-[#F8F7F4]">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[82%] px-3 py-2 rounded-[2px] text-[12px] leading-snug ${
                      msg.sender === 'user'
                        ? 'bg-[#1A1A1A] text-white'
                        : 'bg-white text-[#1A1A1A] border border-[#E5E4E0]'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-3 py-2 bg-white border-t border-[#E5E4E0] flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {['Cách đo khoảng cách PD?', 'Custom màu tròng & khắc tên', 'Đặt lịch khám mắt 16 bước', 'Thời gian giao hàng'].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSendChat(q)}
                  className="px-2.5 py-1 rounded-[2px] bg-[#F2F1ED] text-[#1A1A1A] border border-[#E5E4E0] text-[10.5px] font-medium whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendChat();
              }}
              className="p-3 bg-white border-t border-[#E5E4E0] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Nhập câu hỏi cho SEESON..."
                className="flex-1 h-9 px-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] focus:outline-none focus:border-[#1A1A1A]"
              />
              <button
                type="submit"
                aria-label="Gửi tin nhắn"
                className="w-9 h-9 rounded-[2px] bg-[#1A1A1A] text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Global Search Slide-down Overlay (inside PhoneFrame) */}
      {showGlobalSearch && (
        <div className="absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex flex-col">
          <div className="bg-white border-b border-[#E5E4E0] p-3.5 space-y-3 shadow-xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleOpenCatalog({
                  title: globalSearchQuery.trim()
                    ? `Kết quả: ${globalSearchQuery.trim()}`
                    : 'Tất cả sản phẩm',
                  searchQuery: globalSearchQuery.trim() || undefined,
                });
              }}
              className="flex items-center gap-2"
            >
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8C887F] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  autoFocus
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder="Tìm tên mẫu, dòng kính, kiểu dáng..."
                  className="w-full h-9 pl-9 pr-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
              <button
                type="button"
                onClick={() => setShowGlobalSearch(false)}
                aria-label="Đóng tìm kiếm"
                className="w-9 h-9 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </form>

            <div className="space-y-1.5 max-h-[300px] overflow-y-auto no-scrollbar">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B6860]">
                {globalSearchQuery.trim() ? `Gợi ý phù hợp (${searchMatches.length})` : 'Mẫu nổi bật'}
              </p>
              {searchMatches.length === 0 ? (
                <p className="text-[12px] text-[#6B6860] py-4 text-center">
                  Không tìm thấy mẫu phù hợp với &ldquo;{globalSearchQuery}&rdquo;.
                </p>
              ) : (
                searchMatches.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleOpenProduct(f.id)}
                    className="w-full flex items-center gap-3 p-2 rounded-[2px] hover:bg-[#F8F7F4] border border-transparent hover:border-[#E5E4E0] text-left cursor-pointer"
                  >
                    <div className="w-14 h-9 bg-[#F2F1ED] rounded-[2px] p-1 shrink-0 flex items-center justify-center">
                      <EyewearVisual frame={f} colorIndex={0} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11.5px] font-semibold uppercase text-[#1A1A1A] truncate">
                        {f.name}
                      </p>
                      <p className="text-[10px] text-[#6B6860] truncate">
                        {f.series} · {f.shape}
                      </p>
                    </div>
                    <span className="font-mono-nums text-[11px] font-semibold text-[#1A1A1A] shrink-0">
                      {formatVnd(f.price)}
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>
          <button
            type="button"
            aria-label="Đóng nền tìm kiếm"
            onClick={() => setShowGlobalSearch(false)}
            className="flex-1 cursor-pointer"
          />
        </div>
      )}

      {/* O2O Eye Exam Booking Modal (16 steps) */}
      {showEyeExamModal && (
        <EyeExamModal
          bookings={examBookings}
          defaultName={user?.name || ''}
          onClose={() => setShowEyeExamModal(false)}
          onCreateBooking={(b) => setExamBookings((prev) => [b, ...prev])}
          onCancelBooking={(id) => setExamBookings((prev) => prev.filter((b) => b.id !== id))}
        />
      )}
    </PhoneFrame>
  );
}
