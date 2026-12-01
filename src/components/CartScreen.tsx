import React, { useState } from 'react';
import { ShoppingBag, Trash2, Minus, Plus, CheckCircle2, Tag, Truck } from 'lucide-react';
import { CartItem, FrameProduct, LENS_PACKAGES } from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface CartScreenProps {
  frames: FrameProduct[];
  cart: CartItem[];
  promoApplied: boolean;
  onApplyPromo: () => void;
  onUpdateQty: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onQuickAdd: (frameId: string) => void;
  onOpenProduct: (frameId: string) => void;
  onClearCart: () => void;
}

export const CartScreen: React.FC<CartScreenProps> = ({
  frames,
  cart,
  promoApplied,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onQuickAdd,
  onOpenProduct,
  onClearCart,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderNumber: string;
    total: number;
  } | null>(null);

  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cart.reduce((sum, item) => {
    const frame = frames.find((f) => f.id === item.frameId);
    const lens = LENS_PACKAGES.find((l) => l.id === item.lensPackageId);
    if (!frame) return sum;
    return sum + (frame.price + (lens?.price || 0)) * item.quantity;
  }, 0);

  const discount = promoApplied ? subtotal * 0.15 : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount >= 50 || afterDiscount === 0 ? 0 : 4.95;
  const finalTotal = afterDiscount + shipping;
  const freeShippingRemaining = Math.max(0, 50 - afterDiscount);

  const handleApplyPromoCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim().toUpperCase() === 'SAVE15') {
      onApplyPromo();
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Try code SAVE15 for 15% off');
    }
  };

  const handleCheckout = () => {
    const num = `ORD-${Math.floor(100000 + Math.random() * 899999)}`;
    setOrderConfirmed({ orderNumber: num, total: finalTotal });
    onClearCart();
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white relative">
      <header className="px-4 py-3 border-b border-slate-200 shrink-0">
        <h1 className="font-display text-[18px] font-extrabold text-[#111827] tabular-nums">
          Cart ({totalCount})
        </h1>
      </header>

      {orderConfirmed ? (
        <div className="flex-1 overflow-y-auto no-scrollbar p-6 flex flex-col items-center justify-center text-center">
          <div className="w-16 h-16 rounded-full bg-[#FEF9C3] flex items-center justify-center mb-4">
            <CheckCircle2 className="w-9 h-9 text-[#B45309]" />
          </div>
          <h2 className="font-display text-[20px] font-extrabold text-[#111827]">
            Order Confirmed!
          </h2>
          <p className="font-mono-nums text-[13px] font-bold text-[#B45309] mt-1">
            Order #{orderConfirmed.orderNumber}
          </p>
          <p className="text-[12.5px] text-slate-600 mt-2 max-w-[260px]">
            Thank you for your order. Your custom prescription lenses are now queued for precision crafting.
          </p>
          <div className="mt-4 bg-[#F6F7F9] rounded-2xl p-3.5 w-full text-[12.5px] flex items-center justify-between">
            <span className="text-slate-500">Total Paid</span>
            <span className="font-extrabold text-[#111827] tabular-nums">
              ${orderConfirmed.total.toFixed(2)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setOrderConfirmed(null)}
            className="mt-6 px-7 py-2.5 rounded-full bg-[#111827] text-white text-[12.5px] font-bold cursor-pointer"
          >
            Continue Shopping
          </button>
        </div>
      ) : cart.length === 0 ? (
        /* Empty Cart State */
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-6">
          <div className="bg-[#F6F7F9] rounded-2xl p-6 text-center">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mx-auto mb-3 shadow-2xs">
              <ShoppingBag className="w-6 h-6 text-[#B45309]" />
            </div>
            <h2 className="font-display text-[16px] font-extrabold text-[#111827]">
              Your cart is empty
            </h2>
            <p className="text-[12.5px] text-slate-500 mt-1">
              Find frames starting at $6.95 and customize with BlueShield™ or Transitions®.
            </p>
          </div>

          {/* Quick-Add Recommendations */}
          <div>
            <h3 className="font-display text-[14px] font-extrabold text-[#111827] mb-3">
              Popular Quick Adds
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {frames.slice(0, 4).map((frame) => (
                <div
                  key={frame.id}
                  className="bg-[#F6F7F9] rounded-2xl p-2.5 flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(frame.id)}
                    className="bg-white rounded-xl h-[78px] p-2 flex items-center justify-center cursor-pointer"
                  >
                    <EyewearVisual frame={frame} colorIndex={0} />
                  </button>
                  <div className="mt-2">
                    <p className="text-[12px] font-bold text-[#111827] truncate">{frame.name}</p>
                    <p className="text-[12px] font-extrabold text-[#B45309] tabular-nums">
                      ${frame.price.toFixed(2)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(frame.id)}
                    className="mt-2 w-full py-1.5 rounded-full bg-[#111827] text-white text-[11px] font-bold hover:bg-slate-800 cursor-pointer"
                  >
                    + Quick Add
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* Populated Cart State */
        <>
          <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3.5">
            {/* Free Shipping Progress Bar */}
            <div className="bg-[#FEF9C3] border border-[#FDE047] rounded-2xl p-3">
              <div className="flex items-center gap-2 text-[11.5px] font-bold text-[#111827]">
                <Truck className="w-4 h-4 shrink-0 text-[#B45309]" />
                {freeShippingRemaining > 0 ? (
                  <span>
                    Add <strong className="tabular-nums">${freeShippingRemaining.toFixed(2)}</strong> more for Free Shipping ($50+)
                  </span>
                ) : (
                  <span>You unlocked Free Standard Shipping!</span>
                )}
              </div>
              <div className="mt-2 h-1.5 bg-white rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#EAB308] rounded-full transition-all"
                  style={{ width: `${Math.min(100, (afterDiscount / 50) * 100)}%` }}
                />
              </div>
            </div>

            {/* Cart Items */}
            {cart.map((item) => {
              const frame = frames.find((f) => f.id === item.frameId);
              const lens = LENS_PACKAGES.find((l) => l.id === item.lensPackageId) || LENS_PACKAGES[0];
              if (!frame) return null;
              const color = frame.colors[item.colorIndex] || frame.colors[0];
              const unitPrice = frame.price + lens.price;

              return (
                <div
                  key={item.cartItemId}
                  className="bg-[#F6F7F9] rounded-2xl p-3 space-y-2.5 border border-slate-200/70"
                >
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(frame.id)}
                      className="w-24 h-16 bg-white rounded-xl p-1.5 shrink-0 flex items-center justify-center cursor-pointer"
                    >
                      <EyewearVisual
                        frame={frame}
                        colorIndex={item.colorIndex}
                        lensTint={lens.tintType}
                      />
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(frame.id)}
                          className="text-left min-w-0 cursor-pointer"
                        >
                          <p className="text-[13px] font-bold text-[#111827] truncate">
                            {frame.name}
                          </p>
                          <p className="text-[11px] text-slate-500">
                            {color.name} · {frame.size}
                          </p>
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.cartItemId)}
                          aria-label={`Remove ${frame.name}`}
                          className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-[11px] font-semibold text-[#B45309] mt-1">
                        {lens.name} ({lens.price === 0 ? 'Free' : `+$${lens.price.toFixed(2)}`})
                      </p>
                      <p className="font-mono-nums text-[10px] text-slate-500 mt-0.5">
                        {item.prescription.type === 'Non-Prescription'
                          ? 'Non-Prescription'
                          : `${item.prescription.type} · OD ${item.prescription.odSphere.toFixed(
                              2
                            )} / OS ${item.prescription.osSphere.toFixed(2)} · PD ${item.prescription.pd}mm`}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                    <div className="flex items-center gap-2 bg-white rounded-full border border-slate-200 px-1.5 py-0.5">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartItemId, -1)}
                        aria-label="Decrease quantity"
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-[12px] font-bold tabular-nums w-4 text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(item.cartItemId, 1)}
                        aria-label="Increase quantity"
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-[14px] font-extrabold text-[#111827] tabular-nums">
                      ${(unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Promo Code Input */}
            <form onSubmit={handleApplyPromoCode} className="pt-1">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder={promoApplied ? 'SAVE15 Applied (15% Off)' : 'Promo code (SAVE15)'}
                    disabled={promoApplied}
                    className="w-full h-9 pl-8 pr-3 rounded-full bg-[#F6F7F9] border border-slate-200 text-[12px] focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={promoApplied}
                  className="px-4 h-9 rounded-full bg-[#111827] text-white text-[11.5px] font-bold disabled:bg-emerald-700 cursor-pointer"
                >
                  {promoApplied ? 'Applied' : 'Apply'}
                </button>
              </div>
              {promoError && <p className="text-[11px] text-rose-600 mt-1 pl-2">{promoError}</p>}
            </form>
          </div>

          {/* Fixed Subtotal & Checkout Footer */}
          <div className="p-4 border-t border-slate-200 bg-white shrink-0 space-y-2.5">
            <div className="space-y-1 text-[12px]">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="tabular-nums font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              {promoApplied && (
                <div className="flex justify-between text-[#15803D] font-semibold">
                  <span>15% Off (SAVE15)</span>
                  <span className="tabular-nums">-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Estimated Shipping</span>
                <span className="tabular-nums font-semibold">
                  {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between text-[15px] font-extrabold text-[#111827] pt-1 border-t border-slate-100">
                <span>Total</span>
                <span className="tabular-nums">${finalTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3 rounded-full bg-[#111827] hover:bg-slate-800 text-white text-[13.5px] font-bold active:scale-[0.98] transition-all cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};
