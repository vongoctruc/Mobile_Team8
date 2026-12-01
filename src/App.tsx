import React, { useEffect, useState } from 'react';
import { X, Send, Check, Sparkles } from 'lucide-react';
import {
  CartItem,
  CatalogFilter,
  FRAMES_CATALOG,
  GENERATED_ASSETS,
  MyLookPhoto,
  PrescriptionConfig,
} from './data/frames';
import { MainTab, PhoneFrame } from './components/PhoneFrame';
import { HomeScreen } from './components/HomeScreen';
import { CategoriesScreen } from './components/CategoriesScreen';
import { CatalogScreen } from './components/CatalogScreen';
import { ProductDetailScreen } from './components/ProductDetailScreen';
import { VirtualTryOnScreen } from './components/VirtualTryOnScreen';
import { FavoritesScreen } from './components/FavoritesScreen';
import { CartScreen } from './components/CartScreen';
import { ProfileScreen } from './components/ProfileScreen';

type ScreenState =
  | { type: 'tab'; tab: MainTab }
  | { type: 'catalog'; filter: CatalogFilter }
  | { type: 'pdp'; frameId: string }
  | { type: 'tryon'; frameId: string };

interface ChatMessage {
  id: string;
  sender: 'agent' | 'user';
  text: string;
}

const DEFAULT_LOOKS: MyLookPhoto[] = [
  {
    id: 'sample-look-1',
    frameId: 'square-2020121',
    colorIndex: 0,
    imageDataUrl: GENERATED_ASSETS.modelSquareFace,
    capturedAt: 'Saved Studio Look',
    pdMeasured: 63,
  },
];

export default function App() {
  const [navStack, setNavStack] = useState<ScreenState[]>([{ type: 'tab', tab: 'home' }]);
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('eyewear_favorites');
      return saved ? JSON.parse(saved) : ['square-2020121', 'sienna-cateye-4447819'];
    } catch {
      return ['square-2020121', 'sienna-cateye-4447819'];
    }
  });

  const [selectedColors, setSelectedColors] = useState<Record<string, number>>({});

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('eyewear_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [myLooks, setMyLooks] = useState<MyLookPhoto[]>(() => {
    try {
      const saved = localStorage.getItem('eyewear_looks');
      return saved ? JSON.parse(saved) : DEFAULT_LOOKS;
    } catch {
      return DEFAULT_LOOKS;
    }
  });

  const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
    try {
      const saved = localStorage.getItem('eyewear_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [region, setRegion] = useState('USA site');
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
      text: 'Hi! Welcome to Optical Care. Ask us about frame fit, PD measurement, or BlueShield™ lenses.',
    },
  ]);

  const [cartToast, setCartToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('eyewear_favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('eyewear_cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('eyewear_looks', JSON.stringify(myLooks));
    } catch {}
  }, [myLooks]);

  useEffect(() => {
    try {
      localStorage.setItem('eyewear_user', JSON.stringify(user));
    } catch {}
  }, [user]);

  const currentScreen = navStack[navStack.length - 1];
  const activeTab: MainTab =
    currentScreen.type === 'tab'
      ? currentScreen.tab
      : navStack.find((s) => s.type === 'tab')?.type === 'tab'
      ? (navStack[0] as { type: 'tab'; tab: MainTab }).tab
      : 'home';

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const pushScreen = (screen: ScreenState) => {
    setNavStack((prev) => [...prev, screen]);
  };

  const popScreen = () => {
    setNavStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : prev));
  };

  const handleSelectTab = (tab: MainTab) => {
    setNavStack([{ type: 'tab', tab }]);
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
    pushScreen({ type: 'catalog', filter });
  };

  const handleOpenProduct = (frameId: string) => {
    pushScreen({ type: 'pdp', frameId });
  };

  const handleOpenTryOn = (frameId?: string) => {
    pushScreen({ type: 'tryon', frameId: frameId || FRAMES_CATALOG[0].id });
  };

  const handleAddToCart = (
    frameId: string,
    colorIndex: number,
    lensPackageId: string,
    prescription: PrescriptionConfig
  ) => {
    const newItem: CartItem = {
      cartItemId: `${frameId}-${colorIndex}-${lensPackageId}-${Date.now()}`,
      frameId,
      colorIndex,
      lensPackageId,
      prescription,
      quantity: 1,
    };
    setCart((prev) => [...prev, newItem]);
    const frame = FRAMES_CATALOG.find((f) => f.id === frameId);
    setCartToast(`Added ${frame?.name || 'Frame'} to Cart`);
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

  const handleSaveLook = (frameId: string, colorIndex: number, imageDataUrl: string, pdMeasured?: number) => {
    const look: MyLookPhoto = {
      id: `look-${Date.now()}`,
      frameId,
      colorIndex,
      imageDataUrl,
      capturedAt: 'Just now',
      pdMeasured,
    };
    setMyLooks((prev) => [look, ...prev]);
  };

  const handleSendChat = (textToSend?: string) => {
    const msg = (textToSend ?? chatInput).trim();
    if (!msg) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, sender: 'user', text: msg };
    let reply =
      'Great question! All frames include anti-scratch coating and UV400 protection. You can also try any pair live using our Virtual Try-On camera.';
    if (msg.toLowerCase().includes('pd')) {
      reply =
        'Average adult Pupillary Distance (PD) is 58–68 mm. Open Virtual Try-On and tap "PD Ruler" to measure directly on screen!';
    } else if (msg.toLowerCase().includes('ship') || msg.toLowerCase().includes('order')) {
      reply =
        'Orders over $50 ship free! Rush Delivery frames arrive as early as Fri, Dec 4. Track orders anytime under Profile > Track Guest Order.';
    } else if (msg.toLowerCase().includes('blueshield') || msg.toLowerCase().includes('transition')) {
      reply =
        'BlueShield™ filters harsh digital blue light (+$16.95), while Transitions® Gen S™ adapts automatically from clear indoors to dark outdoors (+$55.00).';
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

  const showBottomNav = currentScreen.type === 'tab' || currentScreen.type === 'catalog';
  const isTryOn = currentScreen.type === 'tryon';

  return (
    <PhoneFrame
      activeTab={activeTab}
      showBottomNav={showBottomNav}
      cartCount={cartCount}
      favoritesCount={favorites.length}
      onSelectTab={handleSelectTab}
      darkStatusBar={isTryOn}
    >
      {/* Screen Router */}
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
          onOpenTryOn={handleOpenTryOn}
        />
      )}

      {currentScreen.type === 'tab' && currentScreen.tab === 'categories' && (
        <CategoriesScreen frames={FRAMES_CATALOG} onOpenCatalog={handleOpenCatalog} />
      )}

      {currentScreen.type === 'tab' && currentScreen.tab === 'favorites' && (
        <FavoritesScreen
          frames={FRAMES_CATALOG}
          favorites={favorites}
          myLooks={myLooks}
          selectedColors={selectedColors}
          isSignedIn={Boolean(user)}
          onToggleFavorite={handleToggleFavorite}
          onOpenProduct={handleOpenProduct}
          onOpenTryOn={handleOpenTryOn}
          onDeleteLook={(id) => setMyLooks((prev) => prev.filter((l) => l.id !== id))}
          onOpenSignIn={() => setShowSignInModal(true)}
        />
      )}

      {currentScreen.type === 'tab' && currentScreen.tab === 'cart' && (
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
        />
      )}

      {currentScreen.type === 'tab' && currentScreen.tab === 'profile' && (
        <ProfileScreen
          user={user}
          region={region}
          onChangeRegion={setRegion}
          onOpenSignIn={() => setShowSignInModal(true)}
          onSignOut={() => setUser(null)}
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
            onBack={popScreen}
            onSelectColor={(idx) => handleSelectColor(frame.id, idx)}
            onToggleFavorite={() => handleToggleFavorite(frame.id)}
            onOpenTryOn={() => handleOpenTryOn(frame.id)}
            onOpenProduct={handleOpenProduct}
            onAddToCart={(lensId, rx) => handleAddToCart(frame.id, colorIdx, lensId, rx)}
          />
        );
      })()}

      {currentScreen.type === 'tryon' && (() => {
        const frame =
          FRAMES_CATALOG.find((f) => f.id === currentScreen.frameId) || FRAMES_CATALOG[0];
        const colorIdx = selectedColors[frame.id] || 0;
        return (
          <VirtualTryOnScreen
            frame={frame}
            colorIndex={colorIdx}
            isFavorite={favorites.includes(frame.id)}
            onBack={popScreen}
            onSelectColor={(idx) => handleSelectColor(frame.id, idx)}
            onToggleFavorite={() => handleToggleFavorite(frame.id)}
            onSaveLook={(dataUrl, pdVal) => handleSaveLook(frame.id, colorIdx, dataUrl, pdVal)}
            onBuyFrame={() => handleOpenProduct(frame.id)}
          />
        );
      })()}

      {/* Cart Added Toast */}
      {cartToast && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-50 bg-[#111827] text-white px-4 py-2 rounded-full text-[12px] font-bold shadow-xl flex items-center gap-1.5 whitespace-nowrap">
          <Check className="w-4 h-4 text-[#FACC15]" /> {cartToast}
        </div>
      )}

      {/* GET 15% OFF Modal */}
      {showPromoModal && (
        <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-5">
          <div className="bg-white rounded-3xl p-5 w-full relative shadow-2xl text-center">
            <button
              type="button"
              onClick={() => setShowPromoModal(false)}
              aria-label="Close offer"
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#F6F7F9] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="w-12 h-12 rounded-full bg-[#FEF9C3] text-[#B45309] flex items-center justify-center mx-auto mb-3">
              <Sparkles className="w-6 h-6" />
            </div>
            <h2 className="font-display text-[19px] font-extrabold text-[#111827]">
              Unlock 15% Off Your Order
            </h2>
            <p className="text-[12.5px] text-slate-600 mt-1">
              Use code <strong className="font-mono-nums text-[#B45309]">SAVE15</strong> at checkout on frames, BlueShield™, and Transitions®.
            </p>
            <button
              type="button"
              onClick={() => {
                setPromoApplied(true);
                setShowPromoModal(false);
                setShowPromoTab(false);
              }}
              className="mt-4 w-full py-2.5 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#111827] text-[13px] font-extrabold cursor-pointer"
            >
              {promoApplied ? '15% Off Already Applied!' : 'Apply SAVE15 to My Cart'}
            </button>
          </div>
        </div>
      )}

      {/* Sign In / Sign Up Dialog */}
      {showSignInModal && (
        <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end">
          <div className="bg-white rounded-t-3xl p-5 w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-[17px] font-extrabold text-[#111827]">
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </h2>
              <button
                type="button"
                onClick={() => setShowSignInModal(false)}
                className="w-8 h-8 rounded-full bg-[#F6F7F9] flex items-center justify-center cursor-pointer"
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
                  placeholder="Full Name"
                  className="w-full h-10 px-3.5 rounded-xl bg-[#F6F7F9] border border-slate-200 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#EAB308]/40"
                />
              )}
              <input
                type="email"
                required
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                placeholder="Email address"
                className="w-full h-10 px-3.5 rounded-xl bg-[#F6F7F9] border border-slate-200 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#EAB308]/40"
              />
              <input
                type="password"
                required
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
                placeholder="Password"
                className="w-full h-10 px-3.5 rounded-xl bg-[#F6F7F9] border border-slate-200 text-[13px] focus:outline-none focus:ring-2 focus:ring-[#EAB308]/40"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#111827] text-white text-[13px] font-bold cursor-pointer"
              >
                {authMode === 'signin' ? 'Sign In' : 'Create Account'}
              </button>
            </form>

            <button
              type="button"
              onClick={() => setAuthMode((m) => (m === 'signin' ? 'signup' : 'signin'))}
              className="w-full text-center text-[12px] font-bold text-[#B45309] cursor-pointer"
            >
              {authMode === 'signin'
                ? 'New here? Create an account'
                : 'Already have an account? Sign In'}
            </button>
          </div>
        </div>
      )}

      {/* Customer Support Chat Sheet */}
      {showSupportChat && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end">
          <div className="bg-white rounded-t-3xl w-full h-[72%] flex flex-col overflow-hidden shadow-2xl">
            <div className="bg-[#FACC15] text-[#111827] px-4 py-3 flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-display text-[14.5px] font-extrabold">Optical Care</h2>
                <p className="text-[11px] font-medium text-[#111827]/80">Frame &amp; Rx Specialists</p>
              </div>
              <button
                type="button"
                onClick={() => setShowSupportChat(false)}
                className="w-8 h-8 rounded-full bg-black/10 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-2.5 bg-[#F6F7F9]">
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-3.5 py-2 rounded-2xl text-[12.5px] leading-snug ${
                      msg.sender === 'user'
                        ? 'bg-[#111827] text-white rounded-br-xs'
                        : 'bg-white text-[#111827] border border-slate-200 rounded-bl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Reply Chips */}
            <div className="px-3 py-2 bg-white border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {['How to measure PD?', 'BlueShield vs Transitions', 'Shipping & Tracking'].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => handleSendChat(q)}
                  className="px-2.5 py-1 rounded-full bg-[#FEF9C3] text-[#111827] border border-[#FDE047] text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer"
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
              className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask an optical specialist..."
                className="flex-1 h-9 px-3.5 rounded-full bg-[#F6F7F9] text-[12.5px] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#FACC15] text-[#111827] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </PhoneFrame>
  );
}

