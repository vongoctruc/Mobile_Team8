import React, { useRef, useState } from 'react';
import {
  ChevronRight,
  Lock,
  Share2,
  Globe,
  Star,
  PackageSearch,
  ShieldCheck,
  X,
  Check,
  LogOut,
  Eye,
  Calendar,
  History,
  Upload,
  Trash2,
  RotateCcw,
} from 'lucide-react';
import {
  DigitalVisionProfile,
  EyeExamBooking,
  FittingSize,
  formatVnd,
  FrameProduct,
  OrderRecord,
  PAYMENT_METHOD_LABELS,
} from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface ProfileScreenProps {
  frames: FrameProduct[];
  user: { name: string; email: string } | null;
  region: string;
  visionProfile: DigitalVisionProfile | null;
  bookings: EyeExamBooking[];
  orders: OrderRecord[];
  browsingHistory: string[];
  onChangeRegion: (region: string) => void;
  onOpenSignIn: () => void;
  onSignOut: () => void;
  onSaveVisionProfile: (profile: DigitalVisionProfile) => void;
  onOpenEyeExam: () => void;
  onReorder: (order: OrderRecord) => void;
  onOpenProduct: (frameId: string) => void;
}

type UtilityModal = null | 'region' | 'share' | 'rate' | 'track' | 'privacy' | 'vision' | 'orders';

const REGIONS = [
  { label: 'Vietnam Flagship', lang: 'Tiếng Việt (VNĐ)' },
  { label: 'Global Store', lang: 'English (USD)' },
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  frames,
  user,
  region,
  visionProfile,
  bookings,
  orders,
  browsingHistory,
  onChangeRegion,
  onOpenSignIn,
  onSignOut,
  onSaveVisionProfile,
  onOpenEyeExam,
  onReorder,
  onOpenProduct,
}) => {
  const visionPhotoRef = useRef<HTMLInputElement | null>(null);
  const [modal, setModal] = useState<UtilityModal>(null);
  const [appRating, setAppRating] = useState(5);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [orderLookup, setOrderLookup] = useState('SS-849201');
  const [orderResult, setOrderResult] = useState<string | null>(null);
  const [privacyPrefs, setPrivacyPrefs] = useState({
    essential: true,
    analytics: true,
    personalizedFrames: false,
  });
  const [copiedShare, setCopiedShare] = useState(false);

  // Digital Vision Profile form state
  const [odInput, setOdInput] = useState(visionProfile?.odSphere ?? -1.5);
  const [osInput, setOsInput] = useState(visionProfile?.osSphere ?? -1.25);
  const [pdInput, setPdInput] = useState(visionProfile?.pd ?? 63);
  const [fitInput, setFitInput] = useState<FittingSize>(visionProfile?.fittingSize ?? 'Medium');
  const [vpPhotoUrl, setVpPhotoUrl] = useState<string | undefined>(
    visionProfile?.prescriptionPhotoDataUrl
  );
  const [vpPhotoName, setVpPhotoName] = useState<string | undefined>(
    visionProfile?.prescriptionPhotoName
  );
  const [vpSavedToast, setVpSavedToast] = useState(false);

  const openVisionModal = () => {
    setOdInput(visionProfile?.odSphere ?? -1.5);
    setOsInput(visionProfile?.osSphere ?? -1.25);
    setPdInput(visionProfile?.pd ?? 63);
    setFitInput(visionProfile?.fittingSize ?? 'Medium');
    setVpPhotoUrl(visionProfile?.prescriptionPhotoDataUrl);
    setVpPhotoName(visionProfile?.prescriptionPhotoName);
    setVpSavedToast(false);
    setModal('vision');
  };

  const handleVpPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setVpPhotoUrl(reader.result);
        setVpPhotoName(file.name);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSaveVp = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveVisionProfile({
      odSphere: Number(odInput),
      osSphere: Number(osInput),
      pd: Number(pdInput),
      fittingSize: fitInput,
      prescriptionPhotoDataUrl: vpPhotoUrl,
      prescriptionPhotoName: vpPhotoName,
      updatedAt: new Date().toLocaleDateString('vi-VN'),
    });
    setVpSavedToast(true);
    setTimeout(() => {
      setVpSavedToast(false);
      setModal(null);
    }, 900);
  };

  const recentFrames = browsingHistory
    .map((id) => frames.find((f) => f.id === id))
    .filter((f): f is FrameProduct => Boolean(f))
    .slice(0, 8);

  const utilities: {
    id: Exclude<UtilityModal, null | 'vision' | 'orders'>;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'share', label: 'Chia sẻ SEESON', icon: Share2 },
    { id: 'region', label: 'Khu vực & Ngôn ngữ', icon: Globe },
    { id: 'rate', label: 'Đánh giá trải nghiệm', icon: Star },
    { id: 'track', label: 'Tra cứu đơn hàng', icon: PackageSearch },
    { id: 'privacy', label: 'Quyền riêng tư', icon: ShieldCheck },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8F7F4] relative">
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 py-3 flex items-center justify-between shrink-0">
        <span className="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A]">
          {user ? user.name : 'Tài khoản khách'}
        </span>
        <button
          type="button"
          onClick={() => setModal('region')}
          className="text-[11px] font-semibold uppercase tracking-wider text-[#6B6860] flex items-center gap-0.5 cursor-pointer"
        >
          {region} <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-4 flex flex-col justify-between">
        <div className="space-y-5">
          <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-5 text-center">
            <div className="w-10 h-10 rounded-[2px] bg-[#F2F1ED] border border-[#E5E4E0] flex items-center justify-center mx-auto mb-3">
              <Lock className="w-4 h-4 text-[#1A1A1A]" />
            </div>

            {user ? (
              <>
                <h2 className="font-display text-[15px] font-semibold text-[#1A1A1A]">
                  Xin chào, {user.name}
                </h2>
                <p className="text-[11.5px] text-[#6B6860] mt-0.5">{user.email}</p>
                <p className="text-[11px] font-medium text-[#4A5240] mt-2">
                  Đơn kính &amp; Danh sách yêu thích đã đồng bộ
                </p>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="mt-3.5 px-4 py-2 rounded-[2px] border border-[#1A1A1A] bg-white text-[#1A1A1A] text-[11px] font-semibold uppercase tracking-wider inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Đăng xuất
                </button>
              </>
            ) : (
              <>
                <h2 className="font-display text-[15px] font-semibold uppercase tracking-wide text-[#1A1A1A]">
                  Hồ sơ SEESON của bạn
                </h2>
                <p className="text-[12px] text-[#6B6860] mt-1">
                  Lưu trữ thông số mắt, đơn hàng thiết kế Custom và các ảnh chụp thử kính AR.
                </p>
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="mt-4 w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Đăng nhập / Đăng ký
                </button>
              </>
            )}
          </div>

          {/* O2O & Vision Hub */}
          <div className="space-y-2">
            <h3 className="text-[10.5px] font-semibold tracking-[0.14em] text-[#6B6860] uppercase">
              Thị lực &amp; Lịch hẹn O2O
            </h3>
            <div className="space-y-2">
              <button
                type="button"
                onClick={openVisionModal}
                className="w-full bg-white border border-[#E5E4E0] rounded-[2px] p-3 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center shrink-0">
                    <Eye className="w-4 h-4 text-[#1A1A1A]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#1A1A1A]">Hồ sơ thị lực số</p>
                    <p className="text-[10.5px] text-[#6B6860] font-mono-nums truncate">
                      {visionProfile
                        ? `OD ${visionProfile.odSphere.toFixed(2)} · OS ${visionProfile.osSphere.toFixed(2)} · PD ${visionProfile.pd}mm · Cỡ ${visionProfile.fittingSize}`
                        : 'Lưu OD / OS / PD, ảnh phiếu đo & cỡ gọng'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#8C887F] shrink-0" />
              </button>

              <button
                type="button"
                onClick={onOpenEyeExam}
                className="w-full bg-white border border-[#E5E4E0] rounded-[2px] p-3 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-[#1A1A1A]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#1A1A1A]">Đặt lịch khám mắt 16 bước</p>
                    <p className="text-[10.5px] text-[#6B6860] truncate">
                      44 Tôn Đức Thắng (HN) · 199 Điện Biên Phủ (HCM)
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {bookings.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-[2px] bg-[#4A5240] text-white text-[9.5px] font-mono-nums font-semibold">
                      {bookings.length}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-[#8C887F]" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => setModal('orders')}
                className="w-full bg-white border border-[#E5E4E0] rounded-[2px] p-3 flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center shrink-0">
                    <History className="w-4 h-4 text-[#1A1A1A]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12px] font-semibold text-[#1A1A1A]">Lịch sử đơn hàng</p>
                    <p className="text-[10.5px] text-[#6B6860] truncate">
                      {orders.length > 0
                        ? `${orders.length} đơn đã đặt · Hỗ trợ đặt lại nhanh`
                        : 'Chưa có đơn hàng đã đặt'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {orders.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-[2px] bg-[#1A1A1A] text-white text-[9.5px] font-mono-nums font-semibold">
                      {orders.length}
                    </span>
                  )}
                  <ChevronRight className="w-4 h-4 text-[#8C887F]" />
                </div>
              </button>
            </div>
          </div>

          {recentFrames.length > 0 && (
            <div>
              <h3 className="text-[10.5px] font-semibold tracking-[0.14em] text-[#6B6860] uppercase mb-2">
                Lịch sử duyệt xem
              </h3>
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {recentFrames.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => onOpenProduct(f.id)}
                    className="w-[116px] shrink-0 bg-white border border-[#E5E4E0] rounded-[2px] p-2 text-left cursor-pointer"
                  >
                    <div className="h-[58px] bg-[#F2F1ED] rounded-[2px] p-1 flex items-center justify-center mb-1.5">
                      <EyewearVisual frame={f} colorIndex={0} />
                    </div>
                    <p className="text-[10px] font-semibold uppercase text-[#1A1A1A] truncate">
                      {f.name}
                    </p>
                    <p className="font-mono-nums text-[9.5px] text-[#6B6860]">
                      {formatVnd(f.price)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="text-[10.5px] font-semibold tracking-[0.14em] text-[#6B6860] uppercase mb-2.5">
              Dịch vụ &amp; Tiện ích
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {utilities.map((util) => {
                const Icon = util.icon;
                return (
                  <button
                    key={util.id}
                    type="button"
                    onClick={() => {
                      setRatingSubmitted(false);
                      setOrderResult(null);
                      setCopiedShare(false);
                      setModal(util.id);
                    }}
                    className="bg-white border border-[#E5E4E0] rounded-[2px] p-3.5 flex flex-col items-center text-center gap-2 cursor-pointer"
                  >
                    <Icon className="w-4 h-4 text-[#1A1A1A] stroke-[1.6]" />
                    <span className="text-[11px] font-medium text-[#1A1A1A]">
                      {util.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 pb-3 text-center">
          <p className="font-mono-nums text-[10px] tracking-widest uppercase text-[#8C887F]">
            SEESON ARCHIVE · DESIGNED IN VIETNAM
          </p>
        </div>
      </div>

      {modal && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center">
          <div className="w-full max-h-[88%] overflow-y-auto no-scrollbar bg-white rounded-t-[4px] border-t border-[#E5E4E0] p-4 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[14px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                {modal === 'region' && 'Khu vực & Ngôn ngữ'}
                {modal === 'share' && 'Chia sẻ SEESON'}
                {modal === 'rate' && 'Đánh giá trải nghiệm'}
                {modal === 'track' && 'Tra cứu đơn hàng'}
                {modal === 'privacy' && 'Quyền riêng tư'}
                {modal === 'vision' && 'Hồ sơ thị lực số'}
                {modal === 'orders' && `Lịch sử đơn hàng (${orders.length})`}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="w-8 h-8 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modal === 'region' && (
              <div className="space-y-2">
                {REGIONS.map((r) => (
                  <button
                    key={r.label}
                    type="button"
                    onClick={() => {
                      onChangeRegion(r.label);
                      setModal(null);
                    }}
                    className={`w-full p-3 rounded-[2px] border flex items-center justify-between text-left cursor-pointer ${
                      region === r.label
                        ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                        : 'border-[#E5E4E0] bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-[12.5px] font-semibold text-[#1A1A1A]">{r.label}</p>
                      <p className="text-[11px] text-[#6B6860]">{r.lang}</p>
                    </div>
                    {region === r.label && <Check className="w-4 h-4 text-[#1A1A1A]" />}
                  </button>
                ))}
              </div>
            )}

            {modal === 'share' && (
              <div className="space-y-3 text-center">
                <p className="text-[12.5px] text-[#6B6860]">
                  Chia sẻ liên kết trải nghiệm thiết kế kính SEESON &amp; thử AR với bạn bè.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(window.location.href).catch(() => {});
                    }
                    setCopiedShare(true);
                  }}
                  className="w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[12px] font-semibold uppercase tracking-wider cursor-pointer"
                >
                  {copiedShare ? 'Đã sao chép liên kết!' : 'Sao chép liên kết'}
                </button>
              </div>
            )}

            {modal === 'rate' && (
              <div className="space-y-4 text-center">
                <div className="flex items-center justify-center gap-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setAppRating(s)}
                      className="p-1 cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          s <= appRating ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#D1CFC9]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {ratingSubmitted ? (
                  <p className="text-[12.5px] font-medium text-[#4A5240]">
                    Cảm ơn đánh giá {appRating} sao của bạn!
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRatingSubmitted(true)}
                    className="w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[12px] font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Gửi đánh giá
                  </button>
                )}
              </div>
            )}

            {modal === 'track' && (
              <div className="space-y-3">
                <input
                  type="text"
                  value={orderLookup}
                  onChange={(e) => setOrderLookup(e.target.value)}
                  placeholder="Nhập mã đơn (VD: SS-849201)"
                  className="w-full h-10 px-3.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] font-mono-nums"
                />
                <button
                  type="button"
                  onClick={() =>
                    setOrderResult(
                      `Đơn #${orderLookup || 'SS-849201'}: Đang hoàn thiện kiểm tra chất lượng · Dự kiến giao trong 2 ngày`
                    )
                  }
                  className="w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[12px] font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Kiểm tra trạng thái
                </button>
                {orderResult && (
                  <div className="p-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12px] text-[#1A1A1A]">
                    {orderResult}
                  </div>
                )}
              </div>
            )}

            {modal === 'privacy' && (
              <div className="space-y-2.5">
                {[
                  { key: 'essential' as const, label: 'Bảo mật & Lưu giỏ hàng', locked: true },
                  { key: 'analytics' as const, label: 'Tối ưu hiển thị AR Try-On', locked: false },
                  { key: 'personalizedFrames' as const, label: 'Gợi ý dáng kính cá nhân hóa', locked: false },
                ].map((pref) => (
                  <div
                    key={pref.key}
                    className="flex items-center justify-between p-3 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px]"
                  >
                    <span className="text-[12px] font-medium text-[#1A1A1A]">{pref.label}</span>
                    <button
                      type="button"
                      disabled={pref.locked}
                      onClick={() =>
                        setPrivacyPrefs((prev) => ({ ...prev, [pref.key]: !prev[pref.key] }))
                      }
                      className={`w-10 h-5 rounded-[2px] p-0.5 transition-colors cursor-pointer ${
                        privacyPrefs[pref.key] ? 'bg-[#1A1A1A]' : 'bg-[#D1CFC9]'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-[1px] bg-white transition-transform ${
                          privacyPrefs[pref.key] ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {modal === 'vision' && (
              <form onSubmit={handleSaveVp} className="space-y-3">
                <p className="text-[11px] text-[#6B6860]">
                  Thông số sẽ tự động sẵn sàng khi bạn bấm <strong>&ldquo;Dùng thông số đã lưu&rdquo;</strong> ở bước chọn tròng kính.
                </p>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10px] font-semibold uppercase text-[#6B6860] block mb-1">
                      OD (Phải)
                    </label>
                    <input
                      type="number"
                      step="0.25"
                      min="-10"
                      max="8"
                      value={odInput}
                      onChange={(e) => setOdInput(Number(e.target.value))}
                      className="w-full h-9 px-2 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] font-mono-nums text-[12px]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase text-[#6B6860] block mb-1">
                      OS (Trái)
                    </label>
                    <input
                      type="number"
                      step="0.25"
                      min="-10"
                      max="8"
                      value={osInput}
                      onChange={(e) => setOsInput(Number(e.target.value))}
                      className="w-full h-9 px-2 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] font-mono-nums text-[12px]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-semibold uppercase text-[#6B6860] block mb-1">
                      PD (mm)
                    </label>
                    <input
                      type="number"
                      min="52"
                      max="76"
                      value={pdInput}
                      onChange={(e) => setPdInput(Number(e.target.value))}
                      className="w-full h-9 px-2 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] font-mono-nums text-[12px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-semibold uppercase text-[#6B6860] block mb-1.5">
                    Cỡ gọng ưu tiên (Fitting Size)
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Small', 'Medium', 'Large'] as FittingSize[]).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFitInput(sz)}
                        className={`py-2 rounded-[2px] border text-[11px] font-semibold cursor-pointer ${
                          fitInput === sz
                            ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                            : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-semibold uppercase text-[#6B6860] block">
                    Ảnh phiếu đo thị lực
                  </label>
                  <input
                    ref={visionPhotoRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleVpPhotoUpload}
                  />
                  {vpPhotoUrl ? (
                    <div className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-2 space-y-1.5">
                      <img
                        src={vpPhotoUrl}
                        alt="Phiếu đo đã lưu"
                        className="w-full max-h-[120px] object-contain bg-white rounded-[2px]"
                      />
                      <div className="flex items-center justify-between text-[10.5px]">
                        <span className="truncate text-[#4A5240] font-medium max-w-[190px]">
                          {vpPhotoName || 'Phiếu đo thị lực'}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setVpPhotoUrl(undefined);
                            setVpPhotoName(undefined);
                          }}
                          className="text-[#8C887F] hover:text-[#1A1A1A] flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" /> Xóa
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => visionPhotoRef.current?.click()}
                      className="w-full py-2.5 rounded-[2px] border border-dashed border-[#B8B4AC] bg-[#F8F7F4] text-[11px] font-semibold text-[#1A1A1A] flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" /> Tải ảnh phiếu khám mắt
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[11.5px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {vpSavedToast ? (
                    <>
                      <Check className="w-4 h-4 text-[#C5B9A5]" /> Đã lưu hồ sơ thị lực
                    </>
                  ) : (
                    'Lưu hồ sơ thị lực số'
                  )}
                </button>
              </form>
            )}

            {modal === 'orders' && (
              <div className="space-y-3">
                {orders.length === 0 ? (
                  <div className="p-6 text-center bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px]">
                    <History className="w-6 h-6 text-[#8C887F] mx-auto mb-2" />
                    <p className="text-[12.5px] font-semibold text-[#1A1A1A]">Chưa có đơn hàng nào</p>
                    <p className="text-[11px] text-[#6B6860] mt-1">
                      Sau khi thanh toán, mọi đơn sẽ tự động lưu tại đây để bạn theo dõi và đặt lại nhanh.
                    </p>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.orderNumber}
                      className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-3 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <p className="font-mono-nums text-[12px] font-semibold text-[#1A1A1A]">
                            #{order.orderNumber}
                          </p>
                          <p className="text-[10px] text-[#6B6860]">
                            {order.createdAt} · {PAYMENT_METHOD_LABELS[order.paymentMethod]}
                          </p>
                        </div>
                        <span className="px-2 py-0.5 rounded-[2px] bg-white border border-[#E5E4E0] text-[9.5px] font-semibold text-[#4A5240]">
                          {order.status}
                        </span>
                      </div>

                      <div className="space-y-1 pt-1.5 border-t border-[#E5E4E0]">
                        {order.itemsSnapshot.map((it) => {
                          const fr = frames.find((f) => f.id === it.frameId);
                          return (
                            <p key={it.cartItemId} className="text-[11px] text-[#1A1A1A]">
                              {it.quantity}×{' '}
                              {it.customDesign?.enabled
                                ? `Custom ${it.customDesign.shape}`
                                : fr?.name || it.frameId}
                            </p>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-[#E5E4E0]">
                        <span className="font-mono-nums text-[12.5px] font-semibold text-[#1A1A1A]">
                          {formatVnd(order.total)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            onReorder(order);
                            setModal(null);
                          }}
                          className="px-3 py-1.5 rounded-[2px] bg-[#1A1A1A] text-white text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer"
                        >
                          <RotateCcw className="w-3 h-3" /> Đặt lại nhanh
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
