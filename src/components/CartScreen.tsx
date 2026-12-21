import React, { useState } from 'react';
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  CheckCircle2,
  Tag,
  Truck,
  ChevronLeft,
  Sparkles,
  QrCode,
  Wallet,
  FileImage,
} from 'lucide-react';
import {
  CartItem,
  CustomDesignConfig,
  formatVnd,
  FrameProduct,
  getCustomPriceBreakdown,
  LENS_PACKAGES,
  OrderRecord,
  PAYMENT_METHOD_LABELS,
  PaymentMethod,
} from '../data/frames';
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
  onOrderCreated: (order: OrderRecord) => void;
}

function formatPlacement(p: string): string {
  switch (p) {
    case 'left-temple':
      return 'Càng trái';
    case 'right-temple':
      return 'Càng phải';
    case 'both-temples':
      return 'Cả hai bên';
    case 'frame-corners':
      return 'Góc viền mắt';
    default:
      return p;
  }
}

const CustomDetailsBlock: React.FC<{ custom: CustomDesignConfig }> = ({ custom }) => {
  const { items } = getCustomPriceBreakdown(custom);
  const textVal =
    custom.material === 'acetate' ? custom.acetateText.trim() : custom.metalText.trim();

  return (
    <div className="mt-2.5 bg-[#F8F7F4] rounded-[2px] border border-[#E5E4E0] p-3 space-y-1 text-[11px]">
      <div className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#4A5240]">
        <Sparkles className="w-3 h-3 shrink-0" />
        <span>Cấu hình Custom ({custom.shape})</span>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 text-[#6B6860]">
        <span>
          Chất liệu:{' '}
          <strong className="text-[#1A1A1A] font-semibold">
            {custom.material === 'acetate' ? 'Nhựa Acetate' : 'Titanium'}
          </strong>
        </span>
        <span>
          Màu gọng: <strong className="text-[#1A1A1A] font-semibold">{custom.frameColorName}</strong>
        </span>
      </div>
      {custom.lensTintId && custom.lensTintId !== 'clear' && (
        <p className="text-[#6B6860]">
          Màu tròng râm:{' '}
          <strong className="text-[#1A1A1A] font-semibold">{custom.lensTintName}</strong>
        </p>
      )}
      {textVal && (
        <p className="text-[#6B6860]">
          Nội dung chữ:{' '}
          <strong className="text-[#1A1A1A] font-semibold">
            &ldquo;{textVal}&rdquo; ·{' '}
            {custom.material === 'acetate'
              ? `${custom.acetateTextStyle === 'embossed' ? 'Dập nổi' : 'In màu'} (${custom.acetateTextColorName})`
              : `${custom.metalLetterStyle === 'raised-3d' ? 'Chữ nổi kim loại' : 'Khắc laser'} · ${custom.metalTextColorName}`}
            {' '}({formatPlacement(custom.textPlacement)})
          </strong>
        </p>
      )}
      {items.length > 0 && (
        <div className="pt-1.5 border-t border-[#E5E4E0] flex flex-wrap gap-x-3 gap-y-0.5 text-[10.5px] font-mono-nums font-medium text-[#4A5240]">
          {items.map((it) => (
            <span key={it.label}>
              {it.label}: +{formatVnd(it.amount)}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};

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
  onOrderCreated,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [isCheckoutStep, setIsCheckoutStep] = useState(false);
  const [customerName, setCustomerName] = useState('Minh Anh');
  const [customerPhone, setCustomerPhone] = useState('0901 234 567');
  const [customerAddress, setCustomerAddress] = useState('128 Nguyễn Huệ, Quận 1, TP.HCM');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('vietqr');

  const [orderConfirmed, setOrderConfirmed] = useState<OrderRecord | null>(null);

  const FREE_SHIPPING_THRESHOLD = 1500000;
  const SHIPPING_FEE = 50000;

  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const subtotal = cart.reduce((sum, item) => {
    const frame = frames.find((f) => f.id === item.frameId);
    const lens = LENS_PACKAGES.find((l) => l.id === item.lensPackageId);
    const { totalSurcharge } = getCustomPriceBreakdown(item.customDesign);
    if (!frame) return sum;
    return sum + (frame.price + totalSurcharge + (lens?.price || 0)) * item.quantity;
  }, 0);

  const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
  const afterDiscount = Math.max(0, subtotal - discount);
  const shipping = afterDiscount >= FREE_SHIPPING_THRESHOLD || afterDiscount === 0 ? 0 : SHIPPING_FEE;
  const finalTotal = afterDiscount + shipping;
  const freeShippingRemaining = Math.max(0, FREE_SHIPPING_THRESHOLD - afterDiscount);

  const handleApplyPromoCode = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (code === 'SEESON15' || code === 'SAVE15') {
      onApplyPromo();
      setPromoError('');
      setPromoInput('');
    } else {
      setPromoError('Nhập mã SEESON15 để được giảm 15%');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const num = `SS-${Math.floor(100000 + Math.random() * 899999)}`;
    const record: OrderRecord = {
      orderNumber: num,
      createdAt: new Date().toLocaleDateString('vi-VN'),
      total: finalTotal,
      paymentMethod,
      status: paymentMethod === 'cod' ? 'Đang xác nhận' : 'Chờ chế tác & kiểm định',
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      itemsSnapshot: [...cart],
    };
    onOrderCreated(record);
    setOrderConfirmed(record);
    setIsCheckoutStep(false);
    onClearCart();
  };

  const monthlyInstallment = Math.ceil(finalTotal / 3);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8F7F4] relative">
      {/* Header */}
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 py-2.5 flex items-center justify-between shrink-0">
        {isCheckoutStep ? (
          <button
            type="button"
            onClick={() => setIsCheckoutStep(false)}
            className="flex items-center gap-0.5 text-[11.5px] font-semibold uppercase tracking-wider text-[#1A1A1A] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Quay lại giỏ hàng
          </button>
        ) : (
          <h1 className="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A] tabular-nums">
            Giỏ hàng ({totalCount})
          </h1>
        )}
        {isCheckoutStep && (
          <span className="font-display text-[12px] font-semibold uppercase tracking-widest text-[#1A1A1A]">
            Thanh toán
          </span>
        )}
      </div>

      {orderConfirmed ? (
        <div className="flex-1 overflow-y-auto no-scrollbar p-4 flex flex-col items-center text-center">
          <div className="w-12 h-12 rounded-[2px] bg-[#F2F1ED] border border-[#E5E4E0] flex items-center justify-center mb-3 mt-3">
            <CheckCircle2 className="w-6 h-6 text-[#4A5240]" />
          </div>
          <h2 className="font-display text-[18px] font-semibold uppercase tracking-wide text-[#1A1A1A]">
            Đặt hàng thành công
          </h2>
          <p className="font-mono-nums text-[12.5px] font-semibold text-[#4A5240] mt-1">
            Mã đơn #{orderConfirmed.orderNumber}
          </p>
          <p className="text-[12px] text-[#6B6860] mt-2">
            Cảm ơn bạn đã lựa chọn SEESON. Thông số gọng và chi tiết tùy biến đã được chuyển tới xưởng chế tác.
          </p>

          <div className="mt-5 bg-white border border-[#E5E4E0] rounded-[2px] p-3.5 w-full text-left space-y-2.5">
            <div className="flex items-center justify-between text-[12.5px]">
              <span className="text-[#6B6860]">Tổng thanh toán</span>
              <span className="font-mono-nums font-semibold text-[#1A1A1A]">
                {formatVnd(orderConfirmed.total)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[12px]">
              <span className="text-[#6B6860]">Phương thức</span>
              <span className="font-semibold text-[#4A5240]">
                {PAYMENT_METHOD_LABELS[orderConfirmed.paymentMethod]}
              </span>
            </div>
            {orderConfirmed.itemsSnapshot.map((item) => {
              const frame = frames.find((f) => f.id === item.frameId);
              if (!frame) return null;
              return (
                <div key={item.cartItemId} className="pt-2 border-t border-[#E5E4E0]">
                  <p className="text-[12px] font-semibold text-[#1A1A1A]">
                    {item.quantity}x{' '}
                    {item.customDesign?.enabled
                      ? `Custom ${item.customDesign.shape}`
                      : frame.name}
                  </p>
                  {item.prescription.prescriptionPhotoDataUrl && (
                    <div className="mt-1.5 flex items-center gap-2 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-1.5">
                      <img
                        src={item.prescription.prescriptionPhotoDataUrl}
                        alt="Phiếu đo đính kèm"
                        className="w-10 h-10 object-cover rounded-[2px]"
                      />
                      <span className="text-[10.5px] text-[#4A5240] font-medium truncate">
                        Đã đính kèm phiếu đo: {item.prescription.prescriptionPhotoName || 'Ảnh đơn mắt'}
                      </span>
                    </div>
                  )}
                  {item.customDesign?.enabled && (
                    <CustomDetailsBlock custom={item.customDesign} />
                  )}
                </div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setOrderConfirmed(null)}
            className="mt-5 w-full py-3 rounded-[2px] bg-[#1A1A1A] text-white text-[11.5px] font-semibold uppercase tracking-wider cursor-pointer"
          >
            Tiếp tục mua sắm
          </button>
        </div>
      ) : isCheckoutStep && cart.length > 0 ? (
        <form
          onSubmit={handlePlaceOrder}
          className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-3.5"
        >
          <div className="space-y-3.5">
            <div className="space-y-3.5">
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-3.5 space-y-2.5">
                <h2 className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  1. Thông tin giao hàng
                </h2>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Họ và tên"
                  className="w-full h-10 px-3.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] focus:outline-none focus:border-[#1A1A1A]"
                />
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="Số điện thoại"
                  className="w-full h-10 px-3.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] focus:outline-none focus:border-[#1A1A1A]"
                />
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="Địa chỉ nhận hàng"
                  className="w-full h-10 px-3.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>

              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-3.5 space-y-3">
                <h2 className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  2. Phương thức thanh toán
                </h2>

                {/* VietQR */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('vietqr')}
                    className={`w-full py-2.5 px-3 rounded-[2px] border text-[12px] font-semibold flex items-center justify-between cursor-pointer ${
                      paymentMethod === 'vietqr'
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <QrCode className="w-4 h-4" /> VietQR (Quét mã ngân hàng)
                    </span>
                    <span className="text-[9.5px] uppercase tracking-wider opacity-80">Nhanh</span>
                  </button>

                  {paymentMethod === 'vietqr' && (
                    <div className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-3 flex items-center gap-3">
                      <div className="w-20 h-20 bg-white border border-[#E5E4E0] p-1.5 shrink-0 rounded-[2px] flex items-center justify-center">
                        <svg viewBox="0 0 64 64" className="w-full h-full fill-[#1A1A1A]">
                          <rect x="2" y="2" width="18" height="18" fill="none" stroke="#1A1A1A" strokeWidth="4" />
                          <rect x="8" y="8" width="6" height="6" />
                          <rect x="44" y="2" width="18" height="18" fill="none" stroke="#1A1A1A" strokeWidth="4" />
                          <rect x="50" y="8" width="6" height="6" />
                          <rect x="2" y="44" width="18" height="18" fill="none" stroke="#1A1A1A" strokeWidth="4" />
                          <rect x="8" y="50" width="6" height="6" />
                          <rect x="26" y="4" width="4" height="4" />
                          <rect x="34" y="4" width="4" height="8" />
                          <rect x="26" y="14" width="6" height="6" />
                          <rect x="4" y="26" width="8" height="4" />
                          <rect x="16" y="28" width="6" height="4" />
                          <rect x="28" y="26" width="8" height="8" />
                          <rect x="40" y="26" width="6" height="4" />
                          <rect x="52" y="28" width="8" height="6" />
                          <rect x="26" y="40" width="4" height="10" />
                          <rect x="34" y="42" width="6" height="4" />
                          <rect x="44" y="40" width="8" height="8" />
                          <rect x="56" y="42" width="4" height="10" />
                          <rect x="34" y="52" width="10" height="8" />
                          <rect x="48" y="54" width="12" height="6" />
                        </svg>
                      </div>
                      <div className="min-w-0 text-[11px] space-y-0.5">
                        <p className="font-semibold text-[#1A1A1A]">SEESON EYEWEAR JSC</p>
                        <p className="text-[#6B6860] font-mono-nums">
                          Số tiền: <strong className="text-[#1A1A1A]">{formatVnd(finalTotal)}</strong>
                        </p>
                        <p className="text-[#6B6860]">
                          Nội dung: <span className="font-mono-nums text-[#1A1A1A]">SEESON {customerPhone.replace(/\s/g, '').slice(-4) || 'ORDER'}</span>
                        </p>
                        <p className="text-[9.5px] text-[#4A5240]">Mã QR minh họa xác nhận tự động</p>
                      </div>
                    </div>
                  )}
                </div>

                {/* Ví điện tử */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B6860] flex items-center gap-1">
                    <Wallet className="w-3 h-3" /> Ví điện tử
                  </p>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'momo', label: 'MoMo' },
                        { id: 'zalopay', label: 'ZaloPay' },
                        { id: 'applepay', label: 'Apple Pay' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPaymentMethod(m.id)}
                        className={`py-2 px-1.5 rounded-[2px] border text-[11px] font-semibold cursor-pointer ${
                          paymentMethod === m.id
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                            : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* BNPL */}
                <div className="space-y-1.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-[#6B6860]">
                    Mua trước trả sau (0% lãi suất · 3 kỳ)
                  </p>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: 'fundiin', label: 'Fundiin' },
                        { id: 'kredivo', label: 'Kredivo' },
                      ] as const
                    ).map((b) => (
                      <button
                        key={b.id}
                        type="button"
                        onClick={() => setPaymentMethod(b.id)}
                        className={`py-2 px-2 rounded-[2px] border text-left cursor-pointer ${
                          paymentMethod === b.id
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                            : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
                        }`}
                      >
                        <p className="text-[11.5px] font-semibold">{b.label}</p>
                        <p
                          className={`font-mono-nums text-[9.5px] mt-0.5 ${
                            paymentMethod === b.id ? 'text-[#C5B9A5]' : 'text-[#4A5240]'
                          }`}
                        >
                          {formatVnd(monthlyInstallment)}/tháng × 3
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Thẻ / COD */}
                <div className="grid grid-cols-2 gap-1.5 pt-1 border-t border-[#E5E4E0]">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-2 px-2 rounded-[2px] border text-[11px] font-semibold cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
                    }`}
                  >
                    Chuyển khoản / Thẻ
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`py-2 px-2 rounded-[2px] border text-[11px] font-semibold cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
                    }`}
                  >
                    Thanh toán COD
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-4 md:p-5 space-y-3">
                <h2 className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  3. Chi tiết sản phẩm &amp; Custom
                </h2>
                {cart.map((item) => {
                  const frame = frames.find((f) => f.id === item.frameId);
                  const lens =
                    LENS_PACKAGES.find((l) => l.id === item.lensPackageId) || LENS_PACKAGES[0];
                  if (!frame) return null;
                  const { totalSurcharge } = getCustomPriceBreakdown(item.customDesign);
                  const unitPrice = frame.price + totalSurcharge + lens.price;

                  return (
                    <div
                      key={item.cartItemId}
                      className="pt-3 border-t border-[#E5E4E0] first:pt-0 first:border-t-0"
                    >
                      <div className="flex items-center justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-16 h-11 bg-[#F2F1ED] rounded-[2px] p-1 shrink-0 flex items-center justify-center">
                            <EyewearVisual
                              frame={frame}
                              colorIndex={item.colorIndex}
                              lensTint={lens.tintType}
                              customConfig={item.customDesign}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-semibold text-[#1A1A1A] truncate">
                              {item.quantity}x{' '}
                              {item.customDesign?.enabled
                                ? `Custom ${item.customDesign.shape}`
                                : frame.name}
                            </p>
                            <p className="text-[10.5px] text-[#6B6860]">
                              {lens.name} · Gốc {formatVnd(frame.price)}
                            </p>
                          </div>
                        </div>
                        <span className="font-mono-nums text-[12.5px] font-semibold text-[#1A1A1A] shrink-0">
                          {formatVnd(unitPrice * item.quantity)}
                        </span>
                      </div>

                      {item.customDesign?.enabled && (
                        <CustomDetailsBlock custom={item.customDesign} />
                      )}
                    </div>
                  );
                })}

                <div className="pt-3 border-t border-[#E5E4E0] flex justify-between text-[15px] font-semibold text-[#1A1A1A]">
                  <span>Tổng thanh toán</span>
                  <span className="font-mono-nums">{formatVnd(finalTotal)}</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-[2px] bg-[#1A1A1A] hover:bg-[#333330] text-white text-[12px] font-semibold tracking-[0.12em] uppercase cursor-pointer"
                >
                  Xác nhận đặt hàng — {formatVnd(finalTotal)}
                </button>
              </div>
            </div>
          </div>
        </form>
      ) : cart.length === 0 ? (
        <div className="flex-1 overflow-y-auto no-scrollbar p-3.5 space-y-5">
          <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-6 text-center">
            <div className="w-11 h-11 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center mx-auto mb-3">
              <ShoppingBag className="w-5 h-5 text-[#1A1A1A]" />
            </div>
            <h2 className="font-display text-[15px] font-semibold uppercase tracking-wide text-[#1A1A1A]">
              Giỏ hàng đang trống
            </h2>
            <p className="text-[12px] text-[#6B6860] mt-1">
              Khám phá các thiết kế từ 1.850.000₫ hoặc tự tạo gọng kính độc bản tại Custom Studio.
            </p>
          </div>

          <div>
            <h3 className="font-display text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A] mb-2.5">
              Gợi ý thêm nhanh vào giỏ
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {frames.slice(0, 4).map((frame) => (
                <div
                  key={frame.id}
                  className="bg-white border border-[#E5E4E0] rounded-[2px] p-2.5 flex flex-col justify-between"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(frame.id)}
                    className="bg-[#F2F1ED] rounded-[2px] h-[80px] p-1.5 flex items-center justify-center cursor-pointer"
                  >
                    <EyewearVisual frame={frame} colorIndex={0} />
                  </button>
                  <div className="mt-2">
                    <p className="text-[11px] font-semibold uppercase text-[#1A1A1A] truncate">
                      {frame.name}
                    </p>
                    <p className="font-mono-nums text-[11px] text-[#1A1A1A] mt-0.5">
                      {formatVnd(frame.price)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onQuickAdd(frame.id)}
                    className="mt-2 w-full py-1.5 rounded-[2px] bg-[#1A1A1A] text-white text-[10px] font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    + Thêm nhanh
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto no-scrollbar p-3.5">
          <div className="space-y-3.5">
            {/* Cart Items List */}
            <div className="space-y-3">
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-3.5">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[#1A1A1A]">
                  <Truck className="w-4 h-4 shrink-0 text-[#4A5240]" />
                  {freeShippingRemaining > 0 ? (
                    <span>
                      Mua thêm <strong className="font-mono-nums">{formatVnd(freeShippingRemaining)}</strong> để được Miễn phí vận chuyển
                    </span>
                  ) : (
                    <span className="text-[#4A5240] font-semibold">
                      Đơn hàng của bạn đã được Miễn phí vận chuyển toàn quốc.
                    </span>
                  )}
                </div>
                <div className="mt-2 h-1 bg-[#F2F1ED] overflow-hidden">
                  <div
                    className="h-full bg-[#1A1A1A] transition-all"
                    style={{
                      width: `${Math.min(100, (afterDiscount / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
              </div>

              {cart.map((item) => {
                const frame = frames.find((f) => f.id === item.frameId);
                const lens =
                  LENS_PACKAGES.find((l) => l.id === item.lensPackageId) || LENS_PACKAGES[0];
                if (!frame) return null;
                const color = frame.colors[item.colorIndex] || frame.colors[0];
                const { totalSurcharge } = getCustomPriceBreakdown(item.customDesign);
                const unitPrice = frame.price + totalSurcharge + lens.price;

                return (
                  <div
                    key={item.cartItemId}
                    className="bg-white rounded-[2px] p-4 space-y-3 border border-[#E5E4E0]"
                  >
                    <div className="flex gap-3.5">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="w-24 md:w-28 h-18 bg-[#F2F1ED] rounded-[2px] p-1.5 shrink-0 flex items-center justify-center cursor-pointer"
                      >
                        <EyewearVisual
                          frame={frame}
                          colorIndex={item.colorIndex}
                          lensTint={lens.tintType}
                          customConfig={item.customDesign}
                        />
                      </button>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onOpenProduct(frame.id)}
                            className="text-left min-w-0 cursor-pointer"
                          >
                            <p className="text-[13px] font-semibold uppercase tracking-wide text-[#1A1A1A] truncate">
                              {item.customDesign?.enabled
                                ? `Custom ${item.customDesign.shape}`
                                : frame.name}
                            </p>
                            <p className="text-[11px] text-[#6B6860] mt-0.5">
                              {item.customDesign?.enabled
                                ? `${item.customDesign.frameColorName} · Gốc ${formatVnd(frame.price)}`
                                : `${color.name} · Cỡ ${frame.size}`}
                            </p>
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Xóa ${frame.name}`}
                            className="text-[#8C887F] hover:text-[#1A1A1A] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-[11px] font-medium text-[#4A5240] mt-1">
                          {lens.name} ({lens.price === 0 ? 'Đi kèm' : `+${formatVnd(lens.price)}`})
                        </p>
                        <p className="font-mono-nums text-[10.5px] text-[#6B6860] mt-0.5">
                          {item.prescription.type === 'Non-Prescription'
                            ? 'Không độ (0.00)'
                            : `${item.prescription.type} · OD ${item.prescription.odSphere.toFixed(
                                2
                              )} / OS ${item.prescription.osSphere.toFixed(2)} · PD ${item.prescription.pd}mm`}
                        </p>
                      </div>
                    </div>

                    {item.prescription.prescriptionPhotoDataUrl && (
                      <div className="flex items-center gap-2.5 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-2">
                        <img
                          src={item.prescription.prescriptionPhotoDataUrl}
                          alt="Phiếu đo thị lực"
                          className="w-10 h-10 object-cover rounded-[2px] border border-[#E5E4E0] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[10.5px] font-semibold text-[#4A5240] flex items-center gap-1">
                            <FileImage className="w-3 h-3 shrink-0" /> Phiếu khám mắt đính kèm
                          </p>
                          <p className="text-[10px] text-[#6B6860] truncate">
                            {item.prescription.prescriptionPhotoName || 'Ảnh đơn mắt'}
                          </p>
                        </div>
                      </div>
                    )}

                    {item.customDesign?.enabled && (
                      <CustomDetailsBlock custom={item.customDesign} />
                    )}

                    <div className="flex items-center justify-between pt-2.5 border-t border-[#E5E4E0]">
                      <div className="flex items-center gap-2 bg-[#F8F7F4] rounded-[2px] border border-[#E5E4E0] px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartItemId, -1)}
                          aria-label="Giảm số lượng"
                          className="w-6 h-6 flex items-center justify-center hover:bg-white cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono-nums text-[12px] font-semibold w-5 text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartItemId, 1)}
                          aria-label="Tăng số lượng"
                          className="w-6 h-6 flex items-center justify-center hover:bg-white cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono-nums text-[14px] font-semibold text-[#1A1A1A]">
                        {formatVnd(unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Order Summary Column */}
            <div className="lg:col-span-4 space-y-4">
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-4 md:p-5 space-y-4">
                <h2 className="text-[12px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  Tóm tắt đơn hàng
                </h2>

                <form onSubmit={handleApplyPromoCode}>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-[#8C887F] absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder={promoApplied ? 'Đã áp dụng SEESON15' : 'Mã ưu đãi (SEESON15)'}
                        disabled={promoApplied}
                        className="w-full h-9 pl-8 pr-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] focus:outline-none focus:border-[#1A1A1A]"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={promoApplied}
                      className="px-4 h-9 rounded-[2px] bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-wider disabled:bg-[#4A5240] cursor-pointer"
                    >
                      {promoApplied ? 'Đã áp dụng' : 'Áp dụng'}
                    </button>
                  </div>
                  {promoError && <p className="text-[11px] text-[#9A7B56] mt-1">{promoError}</p>}
                </form>

                <div className="space-y-2 text-[12.5px] pt-2 border-t border-[#E5E4E0]">
                  <div className="flex justify-between text-[#6B6860]">
                    <span>Tạm tính</span>
                    <span className="font-mono-nums font-medium text-[#1A1A1A]">
                      {formatVnd(subtotal)}
                    </span>
                  </div>
                  {promoApplied && (
                    <div className="flex justify-between text-[#4A5240] font-medium">
                      <span>Ưu đãi 15% (SEESON15)</span>
                      <span className="font-mono-nums">-{formatVnd(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#6B6860]">
                    <span>Phí vận chuyển</span>
                    <span className="font-mono-nums font-medium text-[#1A1A1A]">
                      {shipping === 0 ? 'MIỄN PHÍ' : formatVnd(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[15px] font-semibold text-[#1A1A1A] pt-2.5 border-t border-[#E5E4E0]">
                    <span>Tổng cộng</span>
                    <span className="font-mono-nums">{formatVnd(finalTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsCheckoutStep(true)}
                  className="w-full py-3.5 rounded-[2px] bg-[#1A1A1A] hover:bg-[#333330] text-white text-[12px] font-semibold uppercase tracking-[0.12em] cursor-pointer"
                >
                  Tiến hành thanh toán
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
