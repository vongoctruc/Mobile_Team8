import React, { useRef, useState } from 'react';
import {
  ChevronLeft,
  Share2,
  Heart,
  Camera,
  RotateCw,
  Truck,
  Star,
  Check,
  X,
  Minus,
  Plus,
  SlidersHorizontal,
  Upload,
  Calendar,
  Eye,
  Copy,
  MessageCircle,
  Send,
  Trash2,
} from 'lucide-react';
import {
  DigitalVisionProfile,
  formatVnd,
  FrameProduct,
  GENERATED_ASSETS,
  LENS_PACKAGES,
  PrescriptionConfig,
  ReviewItem,
} from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface ProductDetailScreenProps {
  frame: FrameProduct;
  allFrames: FrameProduct[];
  colorIndex: number;
  isFavorite: boolean;
  browsingHistory: string[];
  visionProfile: DigitalVisionProfile | null;
  onBack: () => void;
  onSelectColor: (idx: number) => void;
  onToggleFavorite: () => void;
  onOpenTryOn: () => void;
  onOpenCustom: () => void;
  onOpenProduct: (frameId: string) => void;
  onOpenEyeExam: () => void;
  onAddToCart: (lensPackageId: string, prescription: PrescriptionConfig) => void;
}

type PdpSubTab = 'Tổng quan' | 'Đánh giá' | 'Thông số' | 'Gợi ý';

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  frame,
  allFrames,
  colorIndex,
  isFavorite,
  browsingHistory,
  visionProfile,
  onBack,
  onSelectColor,
  onToggleFavorite,
  onOpenTryOn,
  onOpenCustom,
  onOpenProduct,
  onOpenEyeExam,
  onAddToCart,
}) => {
  const rxFileInputRef = useRef<HTMLInputElement | null>(null);
  const [subTab, setSubTab] = useState<PdpSubTab>('Tổng quan');
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isSideView, setIsSideView] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [showShareSheet, setShowShareSheet] = useState(false);

  const [customReviews, setCustomReviews] = useState<ReviewItem[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  const [showLensModal, setShowLensModal] = useState(false);
  const [rxType, setRxType] = useState<PrescriptionConfig['type']>('Single Vision');
  const [rxInputMode, setRxInputMode] = useState<'manual' | 'upload'>('manual');
  const [odSphere, setOdSphere] = useState(-1.75);
  const [osSphere, setOsSphere] = useState(-1.5);
  const [pd, setPd] = useState(63);
  const [rxPhotoDataUrl, setRxPhotoDataUrl] = useState<string | undefined>(undefined);
  const [rxPhotoName, setRxPhotoName] = useState<string | undefined>(undefined);
  const [selectedLensId, setSelectedLensId] = useState(LENS_PACKAGES[0].id);

  const selectedColor = frame.colors[colorIndex] || frame.colors[0];
  const selectedLens = LENS_PACKAGES.find((l) => l.id === selectedLensId) || LENS_PACKAGES[0];
  const totalConfiguredPrice = frame.price + selectedLens.price;

  const allReviews = [...customReviews, ...frame.reviews];

  const recentFrames = browsingHistory
    .filter((id) => id !== frame.id)
    .map((id) => allFrames.find((f) => f.id === id))
    .filter((f): f is FrameProduct => Boolean(f));
  const recentShapes = new Set(recentFrames.map((f) => f.shape));
  const recentSeries = new Set(recentFrames.map((f) => f.series));
  const historyMatched = allFrames.filter(
    (f) => f.id !== frame.id && (recentShapes.has(f.shape) || recentSeries.has(f.series))
  );
  const fallbackSimilar = allFrames.filter(
    (f) => f.id !== frame.id && (f.shape === frame.shape || f.series === frame.series)
  );
  const similarFrames = Array.from(
    new Map([...historyMatched, ...fallbackSimilar].map((f) => [f.id, f])).values()
  ).slice(0, 4);
  const hasHistoryMatch = historyMatched.length > 0;

  const showToast = (msg: string) => {
    setShareToast(msg);
    setTimeout(() => setShareToast(null), 2200);
  };

  const handleCopyText = (text: string, msg: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast(msg);
    setShowShareSheet(false);
  };

  const handleShare = () => {
    setShowShareSheet(true);
  };

  const handleRxPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRxPhotoDataUrl(reader.result);
        setRxPhotoName(file.name);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleApplyVisionProfile = () => {
    if (!visionProfile) return;
    setOdSphere(visionProfile.odSphere);
    setOsSphere(visionProfile.osSphere);
    setPd(visionProfile.pd);
    if (visionProfile.prescriptionPhotoDataUrl) {
      setRxPhotoDataUrl(visionProfile.prescriptionPhotoDataUrl);
      setRxPhotoName(visionProfile.prescriptionPhotoName || 'Phieu-do-da-luu.jpg');
    }
    showToast('Đã điền thông số từ Hồ sơ thị lực số');
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;
    const newRev: ReviewItem = {
      id: `custom-${Date.now()}`,
      author: reviewAuthor.trim() || 'Khách hàng SEESON',
      location: 'Việt Nam',
      rating: reviewRating,
      date: '02/12/2026',
      verified: true,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      avatarUrl: GENERATED_ASSETS.heroCampaign,
      frameColor: selectedColor.name,
    };
    setCustomReviews((prev) => [newRev, ...prev]);
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
    setShowReviewForm(false);
  };

  const stepSphere = (val: number, delta: number) => {
    const next = Math.round((val + delta) * 4) / 4;
    return Math.max(-8.0, Math.min(6.0, next));
  };

  const formatSphere = (val: number) => (val > 0 ? `+${val.toFixed(2)}` : val.toFixed(2));

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8F7F4] relative">
      {/* Sub-Header */}
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 py-2 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-0.5 text-[11.5px] font-semibold uppercase tracking-wider text-[#1A1A1A] py-1 pr-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Lùi
        </button>

        <span className="font-mono-nums text-[10.5px] tracking-[0.12em] uppercase text-[#6B6860] truncate">
          {frame.series} · {frame.sku}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Chia sẻ sản phẩm"
            className="w-8 h-8 rounded-[2px] hover:bg-[#F2F1ED] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
          >
            <Share2 className="w-4 h-4 stroke-[1.6]" />
          </button>
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label="Lưu yêu thích"
            className="w-8 h-8 rounded-[2px] hover:bg-[#F2F1ED] flex items-center justify-center cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 stroke-[1.6] ${
                isFavorite ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#1A1A1A]'
              }`}
            />
          </button>
        </div>
      </div>

      {shareToast && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 bg-[#1A1A1A] text-[#F8F7F4] text-[11px] font-medium px-3.5 py-1.5 rounded-[2px] shadow-md flex items-center gap-1.5 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-[#C5B9A5]" /> {shareToast}
        </div>
      )}

      {/* Main Scrollable Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar bg-white">
        {/* Gallery Showcase Stage */}
        <div className="bg-[#F2F1ED] px-4 py-3.5 border-b border-[#E5E4E0]">
              <div className="flex items-center justify-between">
                <span className="text-[10.5px] tracking-[0.16em] uppercase text-[#6B6860] font-medium">
                  {frame.shape} · {frame.material}
                </span>
                <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-[2px] border border-[#E5E4E0]">
                  <RotateCw className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  <span className="font-mono-nums text-[11px] font-medium text-[#1A1A1A]">
                    360° ({rotationDeg > 0 ? `+${rotationDeg}°` : `${rotationDeg}°`})
                  </span>
                </div>
              </div>

          <div className="h-[168px] flex items-center justify-center my-2">
            <EyewearVisual
              frame={frame}
              colorIndex={colorIndex}
              rotationDeg={rotationDeg}
              lensTint={selectedLens.tintType}
            />
          </div>

          <div className="space-y-3">
            {/* 360 Rotation Slider */}
            <div className="flex items-center gap-2.5">
              <span className="font-mono-nums text-[10px] text-[#6B6860]">L</span>
              <input
                type="range"
                min={-35}
                max={35}
                value={rotationDeg}
                onChange={(e) => setRotationDeg(Number(e.target.value))}
                aria-label="Xoay xem góc 360 độ"
                className="w-full accent-[#1A1A1A] h-1 cursor-pointer"
              />
              <span className="font-mono-nums text-[10px] text-[#6B6860]">R</span>
            </div>

            {/* Primary Try-On & Customize Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onOpenCustom}
                className="py-2.5 px-2 rounded-[2px] bg-[#1A1A1A] text-[#F8F7F4] text-[10.5px] font-semibold tracking-[0.06em] uppercase flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span>Customize gọng</span>
              </button>
              <button
                type="button"
                onClick={onOpenTryOn}
                className="py-2.5 px-2 rounded-[2px] bg-white border border-[#1A1A1A] text-[#1A1A1A] text-[10.5px] font-semibold tracking-[0.06em] uppercase flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 shrink-0" />
                <span>Thử kính AR</span>
              </button>
            </div>
          </div>
        </div>

        {/* Product Information */}
        <div className="p-4 border-b border-[#E5E4E0]">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10.5px] tracking-[0.18em] uppercase text-[#6B6860]">
                      {frame.series}
                    </p>
                    <h1 className="font-display text-[22px] md:text-[26px] font-semibold text-[#1A1A1A] tracking-tight mt-1">
                      {frame.name}
                    </h1>
                    <p className="text-[13px] text-[#6B6860] mt-1">{frame.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pb-4 border-b border-[#E5E4E0]">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono-nums text-[20px] font-semibold text-[#1A1A1A]">
                      {formatVnd(frame.price)}
                    </span>
                    {frame.originalPrice && (
                      <span className="font-mono-nums text-[13px] text-[#8C887F] line-through">
                        {formatVnd(frame.originalPrice)}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1 text-[12px] font-medium text-[#1A1A1A]">
                    <Star className="w-3.5 h-3.5 fill-[#1A1A1A] text-[#1A1A1A]" />
                    <span className="font-mono-nums">{frame.rating.toFixed(1)}</span>
                    <span className="text-[#8C887F] font-mono-nums">({frame.reviewCount})</span>
                  </div>
                </div>

                {/* Color Selection */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-[12px] mb-2.5">
                    <span className="text-[#6B6860]">
                      Màu sắc: <strong className="text-[#1A1A1A] font-semibold">{selectedColor.name}</strong>
                    </span>
                    <span className="text-[#6B6860]">
                      Cỡ: <strong className="text-[#1A1A1A] font-semibold">{frame.size}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    {frame.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => onSelectColor(idx)}
                        aria-label={`Chọn màu ${c.name}`}
                        className={`w-7 h-7 rounded-full border transition-all cursor-pointer ${
                          colorIndex === idx
                            ? 'ring-2 ring-offset-2 ring-[#1A1A1A] border-white scale-105'
                            : 'border-[#D1CFC9]'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-5 text-[13px] leading-relaxed text-[#6B6860]">
                  {frame.description}
                </p>

                <div className="mt-4 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-3 flex items-center gap-2.5">
                  <Truck className="w-4 h-4 text-[#4A5240] shrink-0" />
                  <div>
                    <p className="text-[11.5px] font-semibold text-[#1A1A1A]">
                      Giao hàng dự kiến trong {frame.deliveryDate}
                    </p>
                    <p className="text-[10.5px] text-[#4A5240]">
                      Bảo hành khớp nối trọn đời · Đổi trả miễn phí 14 ngày
                    </p>
                  </div>
                </div>
              </div>
        </div>

          {/* 4 Sub-Tabs Bar */}
          <div className="grid grid-cols-4 border-b border-[#E5E4E0] bg-white">
            {(['Tổng quan', 'Đánh giá', 'Thông số', 'Gợi ý'] as PdpSubTab[]).map((tab) => {
              const active = subTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSubTab(tab)}
                  className={`py-2.5 text-[10.5px] font-semibold tracking-[0.06em] uppercase relative transition-colors whitespace-nowrap cursor-pointer ${
                    active ? 'text-[#1A1A1A]' : 'text-[#8C887F]'
                  }`}
                >
                  {tab}
                  {active && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#1A1A1A]" />
                  )}
                </button>
              );
            })}
          </div>

          {/* TAB 1: TỔNG QUAN / FIT SCHEMATIC */}
          {subTab === 'Tổng quan' && (
            <div className="p-5 md:p-8 max-w-3xl">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display text-[14px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A]">
                  Tỷ lệ khung kính &amp; Độ cận phù hợp
                </h2>
                <span className="font-mono-nums text-[11.5px] font-medium text-[#6B6860]">
                  {frame.frameCode}
                </span>
              </div>

              <div className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-5">
                <div className="flex items-center justify-between text-[10.5px] font-mono-nums text-[#6B6860] mb-2 px-3">
                  <span>├────────────</span>
                  <span className="bg-white px-2.5 py-0.5 border border-[#E5E4E0] text-[#1A1A1A] font-semibold">
                    Chiều ngang {frame.frameWidthMm} mm
                  </span>
                  <span>────────────┤</span>
                </div>

                <div className="relative h-[135px] flex items-center justify-center my-2">
                  <div className="w-[240px] h-[110px]">
                    <EyewearVisual frame={frame} colorIndex={colorIndex} />
                  </div>
                  <div className="absolute top-[20px] left-1/2 -translate-x-1/2 bg-white border border-[#E5E4E0] px-2 py-0.5 rounded-[2px] text-[10px] font-mono-nums text-[#1A1A1A]">
                    Cầu {frame.bridgeMm} mm
                  </div>
                  <div className="absolute left-1 top-1/2 -translate-y-1/2 bg-white border border-[#E5E4E0] px-2 py-0.5 rounded-[2px] text-[10px] font-mono-nums text-[#1A1A1A]">
                    H {frame.lensHeightMm} mm
                  </div>
                  <div className="absolute right-2 bottom-1 bg-white border border-[#E5E4E0] px-2 py-0.5 rounded-[2px] text-[10px] font-mono-nums text-[#1A1A1A]">
                    Mắt {frame.lensWidthMm} mm
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t border-[#E5E4E0] text-center">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#6B6860]">Ngang gọng</p>
                    <p className="font-mono-nums text-[12px] font-semibold text-[#1A1A1A] mt-0.5">
                      {frame.frameWidthMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#6B6860]">Cao mắt</p>
                    <p className="font-mono-nums text-[12px] font-semibold text-[#1A1A1A] mt-0.5">
                      {frame.lensHeightMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#6B6860]">Rộng mắt</p>
                    <p className="font-mono-nums text-[12px] font-semibold text-[#1A1A1A] mt-0.5">
                      {frame.lensWidthMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-[#6B6860]">Cầu mũi</p>
                    <p className="font-mono-nums text-[12px] font-semibold text-[#1A1A1A] mt-0.5">
                      {frame.bridgeMm} mm
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ĐÁNH GIÁ */}
          {subTab === 'Đánh giá' && (
            <div className="p-5 md:p-8 max-w-3xl space-y-5">
              <div className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono-nums text-[24px] font-semibold text-[#1A1A1A]">
                      {frame.rating.toFixed(1)}
                    </span>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= Math.round(frame.rating)
                              ? 'fill-[#1A1A1A] text-[#1A1A1A]'
                              : 'text-[#D1CFC9]'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[11.5px] text-[#6B6860] mt-0.5 font-mono-nums">
                    Dựa trên {frame.reviewCount + customReviews.length} đánh giá đã xác thực
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((v) => !v)}
                  className="px-4 py-2 rounded-[2px] bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
                >
                  {showReviewForm ? 'Đóng' : 'Viết đánh giá'}
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="bg-white border border-[#E5E4E0] rounded-[2px] p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-[#1A1A1A]">Mức độ hài lòng</span>
                    <div className="flex gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => setReviewRating(s)}
                          className="p-0.5 cursor-pointer"
                        >
                          <Star
                            className={`w-4 h-4 ${
                              s <= reviewRating ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#D1CFC9]'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <input
                    type="text"
                    value={reviewAuthor}
                    onChange={(e) => setReviewAuthor(e.target.value)}
                    placeholder="Tên của bạn (tùy chọn)"
                    className="w-full h-9 px-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] focus:outline-none focus:border-[#1A1A1A]"
                  />
                  <input
                    type="text"
                    required
                    value={reviewTitle}
                    onChange={(e) => setReviewTitle(e.target.value)}
                    placeholder="Tiêu đề ngắn"
                    className="w-full h-9 px-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] focus:outline-none focus:border-[#1A1A1A]"
                  />
                  <textarea
                    required
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Chia sẻ trải nghiệm đeo thực tế..."
                    className="w-full p-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] focus:outline-none focus:border-[#1A1A1A]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-[2px] bg-[#1A1A1A] text-white text-[11.5px] font-semibold uppercase tracking-wider cursor-pointer"
                  >
                    Gửi đánh giá
                  </button>
                </form>
              )}

              <div className="space-y-3">
                {allReviews.length === 0 ? (
                  <p className="text-[12.5px] text-[#6B6860] py-4">
                    Chưa có đánh giá nào cho phiên bản {frame.name}. Hãy là người đầu tiên chia sẻ!
                  </p>
                ) : (
                  allReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="border border-[#E5E4E0] rounded-[2px] p-4 space-y-2 bg-white"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={rev.avatarUrl}
                            alt={rev.author}
                            referrerPolicy="no-referrer"
                            className="w-8 h-8 rounded-[2px] object-cover object-top"
                          />
                          <div>
                            <p className="text-[12px] font-semibold text-[#1A1A1A]">{rev.author}</p>
                            <p className="text-[10.5px] text-[#6B6860]">
                              {rev.location} · Đã mua hàng
                            </p>
                          </div>
                        </div>
                        <span className="font-mono-nums text-[10.5px] text-[#8C887F]">{rev.date}</span>
                      </div>
                      <p className="text-[12.5px] font-semibold text-[#1A1A1A]">{rev.title}</p>
                      <p className="text-[12px] text-[#6B6860] leading-relaxed">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* TAB 3: THÔNG SỐ */}
          {subTab === 'Thông số' && (
            <div className="p-5 md:p-8 max-w-3xl space-y-5">
              <div className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-[10.5px] uppercase tracking-wider text-[#6B6860]">
                      Thông số tiêu chuẩn
                    </p>
                    <p className="font-mono-nums text-[14px] font-semibold text-[#1A1A1A]">
                      {frame.frameCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSideView((v) => !v)}
                    className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-[2px] border border-[#E5E4E0] cursor-pointer"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                      Góc ngang càng
                    </span>
                    <div
                      className={`w-8 h-4 rounded-[2px] p-0.5 transition-colors ${
                        isSideView ? 'bg-[#1A1A1A]' : 'bg-[#D1CFC9]'
                      }`}
                    >
                      <div
                        className={`w-3 h-3 rounded-[1px] bg-white transition-transform ${
                          isSideView ? 'translate-x-4' : 'translate-x-0'
                        }`}
                      />
                    </div>
                  </button>
                </div>

                <div className="h-[120px] bg-white border border-[#E5E4E0] rounded-[2px] p-3 flex items-center justify-center">
                  <EyewearVisual
                    frame={frame}
                    colorIndex={colorIndex}
                    viewMode={isSideView ? 'side' : 'front'}
                  />
                </div>
              </div>

              <div className="rounded-[2px] overflow-hidden border border-[#E5E4E0]">
                {[
                  ['Kích cỡ', frame.size],
                  ['Chiều ngang gọng', `${frame.frameWidthMm} mm`],
                  ['Cầu mũi', `${frame.bridgeMm} mm`],
                  ['Chiều rộng mắt', `${frame.lensWidthMm} mm`],
                  ['Chiều cao mắt', `${frame.lensHeightMm} mm`],
                  ['Chiều dài càng', `${frame.templeMm} mm`],
                  ['Chất liệu', frame.material],
                  ['Dải độ cận/viễn', frame.rxRange],
                  ['Khoảng PD hỗ trợ', frame.pdRange],
                  ['Tròng đa tròng', frame.progressive ? 'Có' : 'Không'],
                ].map(([label, value], idx) => (
                  <div
                    key={label}
                    className={`flex items-center justify-between px-4 py-2.5 text-[12.5px] ${
                      idx % 2 === 0 ? 'bg-[#F8F7F4]' : 'bg-white'
                    }`}
                  >
                    <span className="text-[#6B6860]">{label}</span>
                    <span className="font-semibold text-[#1A1A1A] font-mono-nums">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: GỢI Ý */}
          {subTab === 'Gợi ý' && (
            <div className="p-4">
              <h2 className="font-display text-[13px] font-semibold tracking-[0.08em] uppercase text-[#1A1A1A]">
                {hasHistoryMatch
                  ? 'Dựa trên lịch sử xem & kiểu dáng'
                  : `Thiết kế tương đồng cùng tỷ lệ (${frame.size})`}
              </h2>
              <p className="text-[11px] text-[#6B6860] mt-0.5 mb-3">
                {hasHistoryMatch
                  ? 'Tự động chọn lọc theo các mẫu bạn vừa mở gần đây.'
                  : 'Gợi ý các dòng gọng tương đồng dáng mắt và kích cỡ.'}
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {similarFrames.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSubTab('Tổng quan');
                      onOpenProduct(item.id);
                    }}
                    className="bg-white border border-[#E5E4E0] rounded-[2px] p-2.5 text-left cursor-pointer"
                  >
                    <div className="bg-[#F2F1ED] rounded-[2px] h-[82px] p-1.5 flex items-center justify-center mb-2">
                      <EyewearVisual frame={item} colorIndex={0} />
                    </div>
                    <p className="text-[11.5px] font-semibold uppercase tracking-wide text-[#1A1A1A] truncate">
                      {item.name}
                    </p>
                    <p className="font-mono-nums text-[11px] text-[#1A1A1A] mt-0.5">
                      {formatVnd(item.price)}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
      </div>

      {/* Fixed Mobile Bottom Bar (always visible inside phone frame) */}
      <div className="shrink-0 bg-[#1A1A1A] text-[#F8F7F4] px-4 py-2.5 flex items-center justify-between z-20 border-t border-[#2E2E2B]">
        <div>
          <p className="text-[9.5px] uppercase tracking-wider text-[#B8B4AC]">Giá gọng</p>
          <p className="font-mono-nums text-[15px] font-semibold">{formatVnd(frame.price)}</p>
        </div>
        <button
          type="button"
          onClick={() => setShowLensModal(true)}
          className="px-4 py-2.5 rounded-[2px] bg-[#F8F7F4] text-[#1A1A1A] text-[11px] font-semibold tracking-[0.1em] uppercase cursor-pointer"
        >
          Chọn tròng kính
        </button>
      </div>

      {/* Lens & Prescription Configurator Sheet (contained inside PhoneFrame) */}
      {showLensModal && (
        <div className="absolute inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end justify-center">
          <div className="bg-white w-full max-h-[90%] flex flex-col overflow-hidden rounded-t-[4px] border-t border-[#E5E4E0] shadow-2xl">
            <div className="px-5 py-4 border-b border-[#E5E4E0] flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-display text-[15px] font-semibold uppercase tracking-wide text-[#1A1A1A]">
                  Chọn tròng kính &amp; Độ cận
                </h2>
                <p className="text-[11.5px] text-[#6B6860]">
                  {frame.name} · {selectedColor.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLensModal(false)}
                aria-label="Đóng"
                className="w-8 h-8 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-5 space-y-5">
              <div>
                <h3 className="text-[11.5px] font-semibold uppercase tracking-wider text-[#1A1A1A] mb-2">
                  1. Loại đơn kính
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'Single Vision', label: 'Đơn tròng (Cận/Viễn)' },
                      { id: 'Non-Prescription', label: 'Không độ (0.00)' },
                      { id: 'Progressive', label: 'Đa tròng' },
                    ] as const
                  ).map((type) => (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setRxType(type.id)}
                      className={`py-2.5 px-2 rounded-[2px] text-[11px] font-semibold border transition-colors cursor-pointer ${
                        rxType === type.id
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0]'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>

              {rxType !== 'Non-Prescription' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[11.5px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                      2. Thông số độ mắt (Rx)
                    </h3>
                    {visionProfile && (
                      <button
                        type="button"
                        onClick={handleApplyVisionProfile}
                        className="px-2.5 py-1 rounded-[2px] bg-[#4A5240] text-white text-[10px] font-semibold flex items-center gap-1 cursor-pointer"
                      >
                        <Eye className="w-3 h-3" /> Dùng thông số đã lưu
                      </button>
                    )}
                  </div>

                  {/* Toggle Manual Rx vs Upload Photo */}
                  <div className="grid grid-cols-2 gap-1.5 bg-[#F2F1ED] p-1 rounded-[2px] border border-[#E5E4E0]">
                    <button
                      type="button"
                      onClick={() => setRxInputMode('manual')}
                      className={`py-1.5 rounded-[2px] text-[10.5px] font-semibold uppercase tracking-wider cursor-pointer ${
                        rxInputMode === 'manual'
                          ? 'bg-white text-[#1A1A1A] border border-[#E5E4E0]'
                          : 'text-[#6B6860]'
                      }`}
                    >
                      Nhập thông số
                    </button>
                    <button
                      type="button"
                      onClick={() => setRxInputMode('upload')}
                      className={`py-1.5 rounded-[2px] text-[10.5px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1 cursor-pointer ${
                        rxInputMode === 'upload'
                          ? 'bg-white text-[#1A1A1A] border border-[#E5E4E0]'
                          : 'text-[#6B6860]'
                      }`}
                    >
                      <Upload className="w-3 h-3" /> Tải ảnh phiếu đo
                    </button>
                  </div>

                  {rxInputMode === 'manual' ? (
                    <div className="space-y-3 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-3.5">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[12px] font-semibold text-[#1A1A1A]">Mắt phải (OD)</p>
                          <p className="text-[10.5px] text-[#6B6860]">Độ cầu (SPH)</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setOdSphere((v) => stepSphere(v, -0.25))}
                            className="w-8 h-8 rounded-[2px] bg-white border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-14 text-center font-mono-nums text-[13px] font-semibold text-[#1A1A1A]">
                            {formatSphere(odSphere)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setOdSphere((v) => stepSphere(v, 0.25))}
                            className="w-8 h-8 rounded-[2px] bg-white border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-[#E5E4E0]">
                        <div>
                          <p className="text-[12px] font-semibold text-[#1A1A1A]">Mắt trái (OS)</p>
                          <p className="text-[10.5px] text-[#6B6860]">Độ cầu (SPH)</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setOsSphere((v) => stepSphere(v, -0.25))}
                            className="w-8 h-8 rounded-[2px] bg-white border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-14 text-center font-mono-nums text-[13px] font-semibold text-[#1A1A1A]">
                            {formatSphere(osSphere)}
                          </span>
                          <button
                            type="button"
                            onClick={() => setOsSphere((v) => stepSphere(v, 0.25))}
                            className="w-8 h-8 rounded-[2px] bg-white border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 border-t border-[#E5E4E0]">
                        <div>
                          <p className="text-[12px] font-semibold text-[#1A1A1A]">Khoảng đồng tử (PD)</p>
                          <p className="text-[10.5px] text-[#6B6860]">Hỗ trợ: {frame.pdRange}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setPd((v) => Math.max(54, v - 1))}
                            className="w-8 h-8 rounded-[2px] bg-white border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-14 text-center font-mono-nums text-[13px] font-semibold text-[#1A1A1A]">
                            {pd} mm
                          </span>
                          <button
                            type="button"
                            onClick={() => setPd((v) => Math.min(76, v + 1))}
                            className="w-8 h-8 rounded-[2px] bg-white border border-[#E5E4E0] flex items-center justify-center cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-[#F8F7F4] border border-dashed border-[#B8B4AC] rounded-[2px] p-4 text-center space-y-2.5">
                      <input
                        ref={rxFileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleRxPhotoChange}
                      />
                      {rxPhotoDataUrl ? (
                        <div className="space-y-2">
                          <img
                            src={rxPhotoDataUrl}
                            alt="Ảnh phiếu đo thị lực"
                            className="w-full max-h-[140px] object-contain rounded-[2px] bg-white border border-[#E5E4E0]"
                          />
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="text-[#4A5240] font-medium truncate max-w-[200px]">
                              {rxPhotoName || 'Phiếu đo đã tải lên'}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                setRxPhotoDataUrl(undefined);
                                setRxPhotoName(undefined);
                              }}
                              className="text-[#8C887F] hover:text-[#1A1A1A] flex items-center gap-1 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Xóa
                            </button>
                          </div>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-5 h-5 text-[#1A1A1A] mx-auto" />
                          <div>
                            <p className="text-[12px] font-semibold text-[#1A1A1A]">
                              Tải ảnh phiếu khám mắt
                            </p>
                            <p className="text-[10.5px] text-[#6B6860] mt-0.5">
                              Ảnh được đính kèm trực tiếp vào đơn để kỹ thuật viên đối chiếu
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => rxFileInputRef.current?.click()}
                            className="px-4 py-2 rounded-[2px] bg-[#1A1A1A] text-white text-[10.5px] font-semibold uppercase tracking-wider cursor-pointer"
                          >
                            Chọn ảnh từ máy
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {/* O2O Eye Exam Booking CTA */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowLensModal(false);
                      onOpenEyeExam();
                    }}
                    className="w-full py-2.5 px-3 rounded-[2px] bg-white border border-[#1A1A1A] text-[#1A1A1A] text-[10.5px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5" /> Đặt lịch khám mắt 16 bước tại cửa hàng
                  </button>
                </div>
              )}

              <div>
                <h3 className="text-[11.5px] font-semibold uppercase tracking-wider text-[#1A1A1A] mb-2">
                  {rxType === 'Non-Prescription' ? '2.' : '3.'} Gói tròng kính
                </h3>
                <div className="space-y-2">
                  {LENS_PACKAGES.map((pkg) => {
                    const active = selectedLensId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedLensId(pkg.id)}
                        className={`w-full text-left p-3.5 rounded-[2px] border transition-colors flex items-center justify-between cursor-pointer ${
                          active
                            ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                            : 'border-[#E5E4E0] bg-white hover:border-[#1A1A1A]/50'
                        }`}
                      >
                        <div className="pr-3">
                          <p className="text-[12.5px] font-semibold text-[#1A1A1A]">{pkg.name}</p>
                          <p className="text-[11px] text-[#6B6860] mt-0.5">{pkg.subtitle}</p>
                        </div>
                        <span className="font-mono-nums text-[12px] font-semibold text-[#4A5240] shrink-0">
                          {pkg.price === 0 ? 'Đi kèm' : `+${formatVnd(pkg.price)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-[#E5E4E0] bg-white shrink-0">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(selectedLensId, {
                    type: rxType,
                    odSphere,
                    osSphere,
                    pd,
                    prescriptionPhotoDataUrl: rxPhotoDataUrl,
                    prescriptionPhotoName: rxPhotoName,
                  });
                  setShowLensModal(false);
                }}
                className="w-full py-3.5 rounded-[2px] bg-[#1A1A1A] hover:bg-[#333330] text-white text-[12px] font-semibold tracking-[0.12em] uppercase tabular-nums cursor-pointer"
              >
                Thêm vào giỏ hàng — {formatVnd(totalConfiguredPrice)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Share Sheet (inside PhoneFrame) */}
      {showShareSheet && (
        <div className="absolute inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end justify-center">
          <div className="w-full bg-white rounded-t-[4px] border-t border-[#E5E4E0] p-4 space-y-3 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-[14px] font-semibold uppercase tracking-wider text-[#1A1A1A]">
                  Chia sẻ thiết kế
                </h3>
                <p className="text-[11px] text-[#6B6860]">
                  {frame.name} · {formatVnd(frame.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowShareSheet(false)}
                className="w-8 h-8 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  handleCopyText(
                    `${window.location.origin}/#product=${frame.id}`,
                    'Đã sao chép liên kết sản phẩm'
                  )
                }
                className="p-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] flex items-center gap-2 text-[11.5px] font-semibold text-[#1A1A1A] cursor-pointer"
              >
                <Copy className="w-4 h-4 shrink-0" /> Sao chép link
              </button>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(
                    `Xem thử mẫu kính ${frame.name} (${formatVnd(frame.price)}) tại SEESON Eyewear: ${window.location.origin}/#product=${frame.id}`,
                    'Đã sao chép để gửi qua Zalo'
                  )
                }
                className="p-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] flex items-center gap-2 text-[11.5px] font-semibold text-[#1A1A1A] cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0 text-[#0068FF]" /> Gửi qua Zalo
              </button>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(
                    `Bạn thấy mẫu ${frame.name} này thế nào? ${window.location.origin}/#product=${frame.id}`,
                    'Đã sao chép để gửi Messenger'
                  )
                }
                className="p-3 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] flex items-center gap-2 text-[11.5px] font-semibold text-[#1A1A1A] cursor-pointer"
              >
                <Send className="w-4 h-4 shrink-0 text-[#4A5240]" /> Messenger
              </button>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(
                    `${frame.name} — ${frame.subtitle}. Hoàn thiện từ ${frame.material} tại @seeson.eyewear #SEESON #Eyewear`,
                    'Đã sao chép caption MXH'
                  )
                }
                className="p-3 rounded-[2px] bg-[#1A1A1A] text-white flex items-center gap-2 text-[11.5px] font-semibold cursor-pointer"
              >
                <Share2 className="w-4 h-4 shrink-0" /> Caption MXH
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
