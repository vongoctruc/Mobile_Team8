import React, { useState } from 'react';
import {
  ChevronLeft,
  Share2,
  Heart,
  Camera,
  RotateCw,
  Zap,
  Star,
  Check,
  X,
  Minus,
  Plus,
} from 'lucide-react';
import {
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
  onBack: () => void;
  onSelectColor: (idx: number) => void;
  onToggleFavorite: () => void;
  onOpenTryOn: () => void;
  onOpenProduct: (frameId: string) => void;
  onAddToCart: (lensPackageId: string, prescription: PrescriptionConfig) => void;
}

type PdpSubTab = 'Product' | 'Reviews' | 'Details' | 'For You';

export const ProductDetailScreen: React.FC<ProductDetailScreenProps> = ({
  frame,
  allFrames,
  colorIndex,
  isFavorite,
  onBack,
  onSelectColor,
  onToggleFavorite,
  onOpenTryOn,
  onOpenProduct,
  onAddToCart,
}) => {
  const [subTab, setSubTab] = useState<PdpSubTab>('Product');
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isSideView, setIsSideView] = useState(false);
  const [shareToast, setShareToast] = useState(false);

  // Reviews interactive state
  const [customReviews, setCustomReviews] = useState<ReviewItem[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  // Lens & Rx configurator sheet state
  const [showLensModal, setShowLensModal] = useState(false);
  const [rxType, setRxType] = useState<PrescriptionConfig['type']>('Single Vision');
  const [odSphere, setOdSphere] = useState(-1.75);
  const [osSphere, setOsSphere] = useState(-1.5);
  const [pd, setPd] = useState(63);
  const [selectedLensId, setSelectedLensId] = useState(LENS_PACKAGES[0].id);

  const selectedColor = frame.colors[colorIndex] || frame.colors[0];
  const selectedLens = LENS_PACKAGES.find((l) => l.id === selectedLensId) || LENS_PACKAGES[0];
  const totalConfiguredPrice = frame.price + selectedLens.price;

  const allReviews = [...customReviews, ...frame.reviews];
  const similarFrames = allFrames
    .filter((f) => f.id !== frame.id && (f.shape === frame.shape || f.category === frame.category))
    .slice(0, 4);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setShareToast(true);
    setTimeout(() => setShareToast(false), 2200);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;
    const newRev: ReviewItem = {
      id: `custom-${Date.now()}`,
      author: reviewAuthor.trim() || 'Verified Customer',
      location: 'United States',
      rating: reviewRating,
      date: 'Dec 1, 2026',
      verified: true,
      title: reviewTitle.trim(),
      comment: reviewComment.trim(),
      avatarUrl: GENERATED_ASSETS.modelTryOn,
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
    <div className="flex-1 flex flex-col min-h-0 bg-white relative">
      {/* Floating Top Navigation */}
      <header className="px-3.5 py-2.5 flex items-center justify-between border-b border-slate-100 shrink-0 bg-white z-20">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-0.5 text-[13px] font-bold text-[#111827] hover:text-[#B45309] py-1 pr-2 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Back
        </button>

        <span className="text-[12px] font-bold text-slate-500 truncate max-w-[160px]">
          {frame.sku}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleShare}
            aria-label="Share product"
            className="w-9 h-9 rounded-full hover:bg-[#F6F7F9] flex items-center justify-center text-[#111827] cursor-pointer"
          >
            <Share2 className="w-[18px] h-[18px]" />
          </button>
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label="Toggle favorite"
            className="w-9 h-9 rounded-full hover:bg-[#F6F7F9] flex items-center justify-center cursor-pointer"
          >
            <Heart
              className={`w-[19px] h-[19px] ${
                isFavorite ? 'fill-rose-500 text-rose-500' : 'text-[#111827]'
              }`}
            />
          </button>
        </div>
      </header>

      {/* Share toast */}
      {shareToast && (
        <div className="absolute top-14 left-1/2 -translate-x-1/2 z-30 bg-[#111827] text-white text-[11.5px] font-semibold px-3.5 py-1.5 rounded-full shadow-lg flex items-center gap-1.5 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-emerald-400" /> Frame link copied to clipboard
        </div>
      )}

      {/* 4 Sub-Tab Bar */}
      <div className="grid grid-cols-4 border-b border-slate-200 shrink-0 bg-white">
        {(['Product', 'Reviews', 'Details', 'For You'] as PdpSubTab[]).map((tab) => {
          const active = subTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setSubTab(tab)}
              className={`py-2.5 text-[12px] font-bold relative transition-colors whitespace-nowrap cursor-pointer ${
                active ? 'text-[#111827]' : 'text-slate-500 hover:text-[#111827]'
              }`}
            >
              {tab}
              {active && (
                <span className="absolute bottom-0 left-3 right-3 h-[2.5px] bg-[#EAB308] rounded-t-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
        {/* TAB 1: PRODUCT */}
        {subTab === 'Product' && (
          <div>
            {/* Eyewear Showcase Stage */}
            <div className="relative bg-[#F6F7F9] px-5 pt-6 pb-5">
              <div className="h-[155px] flex items-center justify-center">
                <EyewearVisual
                  frame={frame}
                  colorIndex={colorIndex}
                  rotationDeg={rotationDeg}
                  lensTint={selectedLens.tintType}
                />
              </div>

              {/* 360° Indicator + Try On Pill */}
              <div className="flex items-center justify-between mt-3">
                <div className="flex items-center gap-1.5 bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-2xs">
                  <RotateCw className="w-3.5 h-3.5 text-[#B45309]" />
                  <span className="text-[11px] font-bold text-[#111827] tabular-nums">
                    360° ({rotationDeg > 0 ? `+${rotationDeg}°` : `${rotationDeg}°`})
                  </span>
                </div>

                <button
                  type="button"
                  onClick={onOpenTryOn}
                  className="px-3.5 py-1.5 rounded-full bg-white border border-slate-300 text-[12px] font-bold text-[#111827] flex items-center gap-1.5 shadow-xs hover:bg-[#FEF9C3] hover:border-[#EAB308] hover:text-[#111827] active:scale-95 transition-all cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" /> Try On
                </button>
              </div>

              {/* Interactive 360° Rotation Slider */}
              <div className="mt-3 flex items-center gap-2">
                <span className="text-[10px] font-semibold text-slate-400">L</span>
                <input
                  type="range"
                  min={-35}
                  max={35}
                  value={rotationDeg}
                  onChange={(e) => setRotationDeg(Number(e.target.value))}
                  aria-label="Rotate frame 360 preview"
                  className="w-full accent-[#EAB308] h-1.5 cursor-pointer"
                />
                <span className="text-[10px] font-semibold text-slate-400">R</span>
              </div>
            </div>

            {/* Product Info & Color Swatches */}
            <div className="px-4 py-4 border-b border-slate-100">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h1 className="font-display text-[19px] font-extrabold text-[#111827] leading-tight">
                    {frame.name}
                  </h1>
                  <p className="text-[12.5px] text-slate-500 mt-0.5">{frame.subtitle}</p>
                </div>
                <div className="flex items-center gap-1 text-[12.5px] font-bold text-[#111827] shrink-0">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="tabular-nums">{frame.rating.toFixed(1)}</span>
                  <span className="text-slate-400 font-normal tabular-nums">
                    ({frame.reviewCount})
                  </span>
                </div>
              </div>

              {/* Color Swatches + Active Color Name */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-[12px] mb-2">
                  <span className="text-slate-500">
                    Color: <strong className="text-[#111827]">{selectedColor.name}</strong>
                  </span>
                  <span className="text-slate-500">
                    Size: <strong className="text-[#111827]">{frame.size}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  {frame.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => onSelectColor(idx)}
                      aria-label={`Select color ${c.name}`}
                      className={`w-7 h-7 rounded-full border transition-all cursor-pointer ${
                        colorIndex === idx
                          ? 'ring-2 ring-offset-2 ring-[#EAB308] border-white scale-105'
                          : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Yellow Rush Delivery Card */}
              <div className="mt-4 bg-[#FEF9C3] border border-[#FDE047] rounded-2xl p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#FDE047] flex items-center justify-center shrink-0">
                  <Zap className="w-4 h-4 text-[#111827]" />
                </div>
                <div>
                  <p className="text-[12px] font-extrabold text-[#111827]">
                    Rush Delivery Available
                  </p>
                  <p className="text-[11px] font-semibold text-[#15803D]">
                    Get it as early as {frame.deliveryDate}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 text-[12.5px] leading-relaxed text-slate-600">
                {frame.description}
              </p>
            </div>

            {/* Technical Fit & Prescription Schematic Diagram */}
            <div className="px-4 py-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-display text-[14.5px] font-extrabold text-[#111827]">
                  Fit and Prescription
                </h2>
                <span className="font-mono-nums text-[11px] font-semibold text-[#B45309]">
                  {frame.frameCode}
                </span>
              </div>

              {/* Blueprint Diagram Overlay */}
              <div className="bg-[#F6F7F9] rounded-2xl p-4 relative">
                {/* Total Frame Width Dimension Line (Top) */}
                <div className="flex items-center justify-between text-[10.5px] font-mono-nums font-bold text-[#B45309] mb-1 px-3">
                  <span>├────────────────</span>
                  <span className="bg-white px-2 py-0.5 rounded border border-slate-200 text-[#111827]">
                    Frame Width {frame.frameWidthMm} mm
                  </span>
                  <span>────────────────┤</span>
                </div>

                {/* Frame with Bridge + Lens Width + Lens Height callouts */}
                <div className="relative h-[130px] flex items-center justify-center my-1">
                  <div className="w-[240px] h-[110px]">
                    <EyewearVisual frame={frame} colorIndex={colorIndex} />
                  </div>

                  {/* Bridge Callout (Center) */}
                  <div className="absolute top-[22px] left-1/2 -translate-x-1/2 bg-white/95 border border-[#EAB308]/50 px-1.5 py-0.5 rounded text-[9.5px] font-mono-nums font-bold text-[#B45309] shadow-2xs">
                    Bridge {frame.bridgeMm} mm
                  </div>

                  {/* Lens Height Callout (Left side) */}
                  <div className="absolute left-1 top-1/2 -translate-y-1/2 bg-white/95 border border-slate-300 px-1.5 py-0.5 rounded text-[9.5px] font-mono-nums font-bold text-[#111827] shadow-2xs">
                    H {frame.lensHeightMm} mm
                  </div>

                  {/* Lens Width Callout (Bottom Right) */}
                  <div className="absolute right-3 bottom-1 bg-white/95 border border-slate-300 px-1.5 py-0.5 rounded text-[9.5px] font-mono-nums font-bold text-[#111827] shadow-2xs">
                    Lens W {frame.lensWidthMm} mm
                  </div>
                </div>

                {/* 4-Metric Summary Strip */}
                <div className="grid grid-cols-4 gap-1.5 mt-2 pt-2.5 border-t border-slate-200/80 text-center">
                  <div>
                    <p className="text-[10px] text-slate-500">Frame Width</p>
                    <p className="font-mono-nums text-[12px] font-bold text-[#111827]">
                      {frame.frameWidthMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Lens Height</p>
                    <p className="font-mono-nums text-[12px] font-bold text-[#111827]">
                      {frame.lensHeightMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Lens Width</p>
                    <p className="font-mono-nums text-[12px] font-bold text-[#111827]">
                      {frame.lensWidthMm} mm
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500">Bridge</p>
                    <p className="font-mono-nums text-[12px] font-bold text-[#111827]">
                      {frame.bridgeMm} mm
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: REVIEWS */}
        {subTab === 'Reviews' && (
          <div className="px-4 py-4 space-y-4">
            <div className="bg-[#F6F7F9] rounded-2xl p-4 flex items-center justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-display text-[26px] font-extrabold text-[#111827] tabular-nums">
                    {frame.rating.toFixed(1)}
                  </span>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className={`w-4 h-4 ${
                          s <= Math.round(frame.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <p className="text-[11.5px] text-slate-500 mt-0.5 tabular-nums">
                  Based on {frame.reviewCount + customReviews.length} verified reviews
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReviewForm((v) => !v)}
                className="px-3.5 py-2 rounded-full bg-[#111827] text-white text-[11.5px] font-bold cursor-pointer"
              >
                {showReviewForm ? 'Cancel' : 'Write Review'}
              </button>
            </div>

            {showReviewForm && (
              <form
                onSubmit={handleReviewSubmit}
                className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[12px] font-bold text-[#111827]">Your Rating</span>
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
                            s <= reviewRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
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
                  placeholder="Your name (optional)"
                  className="w-full h-9 px-3 rounded-xl bg-[#F6F7F9] text-[12.5px] focus:outline-none focus:ring-2 focus:ring-[#EAB308]/40"
                />
                <input
                  type="text"
                  required
                  value={reviewTitle}
                  onChange={(e) => setReviewTitle(e.target.value)}
                  placeholder="Headline (e.g., Lightweight & sharp)"
                  className="w-full h-9 px-3 rounded-xl bg-[#F6F7F9] text-[12.5px] focus:outline-none focus:ring-2 focus:ring-[#EAB308]/40"
                />
                <textarea
                  required
                  rows={2}
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  placeholder="Share how this frame fits..."
                  className="w-full p-3 rounded-xl bg-[#F6F7F9] text-[12.5px] focus:outline-none focus:ring-2 focus:ring-[#EAB308]/40"
                />
                <button
                  type="submit"
                  className="w-full py-2 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#111827] text-[12px] font-extrabold cursor-pointer"
                >
                  Submit Verified Review
                </button>
              </form>
            )}

            {/* Customer Photo Strip */}
            <div>
              <h3 className="text-[12.5px] font-extrabold text-[#111827] mb-2">
                Customer Photos
              </h3>
              <div className="grid grid-cols-4 gap-2">
                {[
                  GENERATED_ASSETS.modelSquareFace,
                  GENERATED_ASSETS.heroCampaign,
                  GENERATED_ASSETS.modelWomanBob,
                  GENERATED_ASSETS.collectionFlatlay,
                ].map((src, idx) => (
                  <div
                    key={idx}
                    className="aspect-square rounded-xl overflow-hidden bg-[#F6F7F9]"
                  >
                    <img
                      src={src}
                      alt={`Customer wearing ${frame.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Review Cards */}
            <div className="space-y-3">
              {allReviews.length === 0 ? (
                <p className="text-[12.5px] text-slate-500 py-4 text-center">
                  Be the first to review {frame.name}!
                </p>
              ) : (
                allReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="border border-slate-200 rounded-2xl p-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img
                          src={rev.avatarUrl}
                          alt={rev.author}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded-full object-cover object-top"
                        />
                        <div>
                          <p className="text-[12px] font-bold text-[#111827]">{rev.author}</p>
                          <p className="text-[10px] text-slate-500">
                            {rev.location} · Verified Buyer
                          </p>
                        </div>
                      </div>
                      <span className="text-[10.5px] text-slate-400">{rev.date}</span>
                    </div>

                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3.5 h-3.5 ${
                            s <= rev.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                      <span className="text-[10.5px] text-slate-500 ml-1">
                        Color: {rev.frameColor}
                      </span>
                    </div>

                    <p className="text-[12.5px] font-bold text-[#111827]">{rev.title}</p>
                    <p className="text-[12px] text-slate-600 leading-relaxed">{rev.comment}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: DETAILS */}
        {subTab === 'Details' && (
          <div className="px-4 py-4 space-y-4">
            {/* Frame Size Code & Side View Toggle */}
            <div className="bg-[#F6F7F9] rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500">Frame Dimensions</p>
                  <p className="font-mono-nums text-[15px] font-bold text-[#111827]">
                    {frame.frameCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsSideView((v) => !v)}
                  className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer"
                >
                  <span className="text-[11.5px] font-bold text-[#111827]">Side view</span>
                  <div
                    className={`w-9 h-5 rounded-full p-0.5 transition-colors ${
                      isSideView ? 'bg-[#FACC15]' : 'bg-slate-300'
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full bg-white shadow-xs transition-transform ${
                        isSideView ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </div>
                </button>
              </div>

              <div className="h-[115px] bg-white rounded-xl p-3 flex items-center justify-center">
                <EyewearVisual
                  frame={frame}
                  colorIndex={colorIndex}
                  viewMode={isSideView ? 'side' : 'front'}
                />
              </div>
            </div>

            {/* Alternating Spec Table */}
            <div className="rounded-2xl overflow-hidden border border-slate-200">
              {[
                ['Size', frame.size],
                ['Frame Width', `${frame.frameWidthMm} mm`],
                ['Bridge Width', `${frame.bridgeMm} mm`],
                ['Lens Width', `${frame.lensWidthMm} mm`],
                ['Lens Height', `${frame.lensHeightMm} mm`],
                ['Temple Length', `${frame.templeMm} mm`],
                ['Material', frame.material],
                ['Rx Range', frame.rxRange],
                ['PD Range', frame.pdRange],
                ['Progressive', frame.progressive ? 'Yes' : 'No'],
                ['Bifocal', frame.bifocal ? 'Yes' : 'No'],
              ].map(([label, value], idx) => (
                <div
                  key={label}
                  className={`flex items-center justify-between px-3.5 py-2.5 text-[12.5px] ${
                    idx % 2 === 0 ? 'bg-[#F6F7F9]' : 'bg-white'
                  }`}
                >
                  <span className="text-slate-500 font-medium">{label}</span>
                  <span className="font-bold text-[#111827] font-mono-nums">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: FOR YOU */}
        {subTab === 'For You' && (
          <div className="px-4 py-4">
            <h2 className="font-display text-[14.5px] font-extrabold text-[#111827] mb-3">
              Curated For Your Fit ({frame.size})
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {similarFrames.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSubTab('Product');
                    onOpenProduct(item.id);
                  }}
                  className="bg-[#F6F7F9] rounded-2xl p-3 text-left hover:bg-[#edf0f4] transition-colors cursor-pointer"
                >
                  <div className="bg-white rounded-xl h-[82px] p-2 flex items-center justify-center mb-2">
                    <EyewearVisual frame={item} colorIndex={0} />
                  </div>
                  <p className="text-[12.5px] font-bold text-[#111827] truncate">{item.name}</p>
                  <p className="text-[12px] font-extrabold text-[#111827] tabular-nums mt-0.5">
                    ${item.price.toFixed(2)}
                  </p>
                  <p className="text-[10px] font-semibold text-[#15803D] mt-0.5">
                    As early as {item.deliveryDate}
                  </p>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Black Purchase Bar */}
      <div className="absolute bottom-0 inset-x-0 bg-[#111827] text-white px-4 py-3 flex items-center justify-between z-20 border-t border-slate-800">
        <div>
          <p className="text-[10.5px] text-slate-300">Start at</p>
          <p className="font-display text-[17px] font-extrabold tabular-nums">
            ${frame.price.toFixed(2)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowLensModal(true)}
          className="px-6 py-2.5 rounded-full bg-[#FACC15] hover:bg-[#FDE047] text-[#111827] text-[13px] font-extrabold active:scale-95 transition-all cursor-pointer"
        >
          Select Lenses
        </button>
      </div>

      {/* Prescription & Lens Configurator Bottom Sheet */}
      {showLensModal && (
        <div className="absolute inset-0 z-40 bg-black/55 backdrop-blur-xs flex flex-col justify-end">
          <div className="bg-white rounded-t-3xl max-h-[88%] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-4 py-3.5 border-b border-slate-200 flex items-center justify-between shrink-0">
              <div>
                <h2 className="font-display text-[16px] font-extrabold text-[#111827]">
                  Select Prescription &amp; Lenses
                </h2>
                <p className="text-[11.5px] text-slate-500">
                  {frame.name} · {selectedColor.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowLensModal(false)}
                aria-label="Close lens selector"
                className="w-8 h-8 rounded-full bg-[#F6F7F9] flex items-center justify-center text-[#111827] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-5">
              {/* 1. Prescription Type */}
              <div>
                <h3 className="text-[12.5px] font-extrabold text-[#111827] mb-2">
                  1. Prescription Type
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  {(['Single Vision', 'Non-Prescription', 'Progressive'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setRxType(type)}
                      className={`py-2 px-2 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
                        rxType === type
                          ? 'bg-[#FACC15] text-[#111827] border-[#EAB308]'
                          : 'bg-[#F6F7F9] text-[#111827] border-slate-200'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Sphere OD/OS + PD */}
              {rxType !== 'Non-Prescription' && (
                <div>
                  <h3 className="text-[12.5px] font-extrabold text-[#111827] mb-2">
                    2. Enter Prescription &amp; PD
                  </h3>
                  <div className="space-y-2.5 bg-[#F6F7F9] rounded-2xl p-3">
                    {/* OD Right Eye */}
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[12px] font-bold text-[#111827]">OD (Right Sphere)</p>
                        <p className="text-[10.5px] text-slate-500">Diopter strength</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setOdSphere((v) => stepSphere(v, -0.25))}
                          className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-14 text-center font-mono-nums text-[13px] font-bold text-[#111827]">
                          {formatSphere(odSphere)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setOdSphere((v) => stepSphere(v, 0.25))}
                          className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* OS Left Eye */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                      <div>
                        <p className="text-[12px] font-bold text-[#111827]">OS (Left Sphere)</p>
                        <p className="text-[10.5px] text-slate-500">Diopter strength</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setOsSphere((v) => stepSphere(v, -0.25))}
                          className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-14 text-center font-mono-nums text-[13px] font-bold text-[#111827]">
                          {formatSphere(osSphere)}
                        </span>
                        <button
                          type="button"
                          onClick={() => setOsSphere((v) => stepSphere(v, 0.25))}
                          className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* PD Pupillary Distance */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/80">
                      <div>
                        <p className="text-[12px] font-bold text-[#111827]">Pupillary Distance (PD)</p>
                        <p className="text-[10.5px] text-slate-500">Allowed: {frame.pdRange}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPd((v) => Math.max(54, v - 1))}
                          className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-14 text-center font-mono-nums text-[13px] font-bold text-[#111827]">
                          {pd} mm
                        </span>
                        <button
                          type="button"
                          onClick={() => setPd((v) => Math.min(76, v + 1))}
                          className="w-8 h-8 rounded-full bg-white border border-slate-300 flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 3. Lens Package */}
              <div>
                <h3 className="text-[12.5px] font-extrabold text-[#111827] mb-2">
                  {rxType === 'Non-Prescription' ? '2.' : '3.'} Choose Lens Package
                </h3>
                <div className="space-y-2">
                  {LENS_PACKAGES.map((pkg) => {
                    const active = selectedLensId === pkg.id;
                    return (
                      <button
                        key={pkg.id}
                        type="button"
                        onClick={() => setSelectedLensId(pkg.id)}
                        className={`w-full text-left p-3 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                          active
                            ? 'border-[#EAB308] bg-[#FEF9C3]/60'
                            : 'border-slate-200 bg-white hover:bg-[#F6F7F9]'
                        }`}
                      >
                        <div className="pr-3">
                          <p className="text-[13px] font-bold text-[#111827]">{pkg.name}</p>
                          <p className="text-[11px] text-slate-500 mt-0.5">{pkg.subtitle}</p>
                        </div>
                        <span className="text-[13px] font-extrabold text-[#B45309] tabular-nums shrink-0">
                          {pkg.price === 0 ? 'Included' : `+$${pkg.price.toFixed(2)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Add to Cart CTA */}
            <div className="p-4 border-t border-slate-200 bg-white shrink-0">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(selectedLensId, {
                    type: rxType,
                    odSphere,
                    osSphere,
                    pd,
                  });
                  setShowLensModal(false);
                }}
                className="w-full py-3 rounded-full bg-[#111827] hover:bg-slate-800 text-white text-[13.5px] font-bold active:scale-[0.98] transition-all tabular-nums cursor-pointer"
              >
                Add to Cart — ${totalConfiguredPrice.toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
