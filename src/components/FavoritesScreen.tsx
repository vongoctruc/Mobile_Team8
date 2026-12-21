import React, { useState } from 'react';
import { Heart, Camera, Trash2, Lock, Download, Clock, Check } from 'lucide-react';
import { formatVnd, FrameProduct, MyLookPhoto } from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface FavoritesScreenProps {
  frames: FrameProduct[];
  favorites: string[];
  myLooks: MyLookPhoto[];
  browsingHistory: string[];
  selectedColors: Record<string, number>;
  isSignedIn: boolean;
  onToggleFavorite: (frameId: string) => void;
  onOpenProduct: (frameId: string) => void;
  onOpenTryOn: (frameId?: string) => void;
  onDeleteLook: (lookId: string) => void;
  onOpenSignIn: () => void;
}

export const FavoritesScreen: React.FC<FavoritesScreenProps> = ({
  frames,
  favorites,
  myLooks,
  browsingHistory,
  selectedColors,
  isSignedIn,
  onToggleFavorite,
  onOpenProduct,
  onOpenTryOn,
  onDeleteLook,
  onOpenSignIn,
}) => {
  const [subTab, setSubTab] = useState<'Favorites' | 'My Look' | 'History'>('Favorites');
  const [shareToast, setShareToast] = useState<string | null>(null);

  const favFrames = frames.filter((f) => favorites.includes(f.id));
  const recommended = frames.filter((f) => !favorites.includes(f.id)).slice(0, 4);
  const historyFrames = browsingHistory
    .map((id) => frames.find((f) => f.id === id))
    .filter((f): f is FrameProduct => Boolean(f));

  const showToast = (msg: string) => {
    setShareToast(msg);
    setTimeout(() => setShareToast(null), 2200);
  };

  const handleDownloadOrShareLook = async (look: MyLookPhoto, frame: FrameProduct) => {
    const title = look.customDesign?.enabled
      ? `CUSTOM ${look.customDesign.shape.toUpperCase()}`
      : frame.name.toUpperCase();
    const subtitle = [
      look.customDesign?.enabled ? look.customDesign.frameColorName : frame.colors[look.colorIndex]?.name,
      look.pdMeasured ? `PD ${look.pdMeasured} mm` : null,
      formatVnd(frame.price),
    ]
      .filter(Boolean)
      .join(' · ');

    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve) => {
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = look.imageDataUrl;
    });

    const w = 600;
    const imgH = 720;
    const barH = 88;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = imgH + barH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#1A1A1A';
    ctx.fillRect(0, 0, w, imgH + barH);

    if (img.naturalWidth > 0) {
      const ratio = Math.max(w / img.naturalWidth, imgH / img.naturalHeight);
      const dw = img.naturalWidth * ratio;
      const dh = img.naturalHeight * ratio;
      ctx.drawImage(img, (w - dw) / 2, 0, dw, dh);
    }

    // Branded SEESON watermark bar
    ctx.fillStyle = '#F8F7F4';
    ctx.fillRect(0, imgH, w, barH);
    ctx.fillStyle = '#E5E4E0';
    ctx.fillRect(0, imgH, w, 1);

    ctx.fillStyle = '#1A1A1A';
    ctx.font = '700 22px system-ui, -apple-system, sans-serif';
    ctx.fillText('SEESON', 24, imgH + 38);
    ctx.fillStyle = '#6B6860';
    ctx.font = '500 11px system-ui, -apple-system, sans-serif';
    ctx.fillText('EYEWEAR · AR MY LOOK', 24, imgH + 58);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#1A1A1A';
    ctx.font = '700 16px system-ui, -apple-system, sans-serif';
    ctx.fillText(title, w - 24, imgH + 38);
    ctx.fillStyle = '#6B6860';
    ctx.font = '500 12px system-ui, -apple-system, sans-serif';
    ctx.fillText(subtitle, w - 24, imgH + 58);

    canvas.toBlob(async (blob) => {
      if (!blob) return;
      const fileName = `seeson-mylook-${frame.id}.jpg`;
      const file = new File([blob], fileName, { type: 'image/jpeg' });
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `SEESON · ${title}`,
            text: `Ảnh thử kính ${title} tại SEESON Eyewear`,
          });
          showToast('Đã mở chia sẻ ảnh có khung SEESON');
          return;
        }
      } catch {
        // Fallback to download
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Đã tải ảnh My Look kèm logo SEESON');
    }, 'image/jpeg', 0.9);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8F7F4] relative">
      {shareToast && (
        <div className="absolute top-3 left-1/2 -translate-x-1/2 z-40 bg-[#1A1A1A] text-[#F8F7F4] px-3 py-1.5 rounded-[2px] text-[10.5px] font-semibold shadow-lg flex items-center gap-1.5 whitespace-nowrap">
          <Check className="w-3.5 h-3.5 text-[#C5B9A5]" /> {shareToast}
        </div>
      )}
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 pt-3 shrink-0">
        <h1 className="font-display text-[15px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A] mb-2.5">
          Danh sách đã lưu
        </h1>
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {(['Favorites', 'My Look', 'History'] as const).map((tab) => {
            const active = subTab === tab;
            const count =
              tab === 'Favorites'
                ? favFrames.length
                : tab === 'My Look'
                ? myLooks.length
                : historyFrames.length;
            const label =
              tab === 'Favorites'
                ? `Yêu thích (${count})`
                : tab === 'My Look'
                ? `My Look (${count})`
                : `Lịch sử xem (${count})`;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSubTab(tab)}
                className={`pb-2.5 text-[11px] font-semibold uppercase tracking-wider relative whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#1A1A1A]' : 'text-[#8C887F]'
                }`}
              >
                {label}
                {active && (
                  <span className="absolute bottom-0 inset-x-0 h-[2px] bg-[#1A1A1A]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto no-scrollbar px-3.5 py-3.5 space-y-5">
        {subTab === 'Favorites' ? (
          <>
            {!isSignedIn && (
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-3 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-[2px] bg-[#F2F1ED] flex items-center justify-center shrink-0">
                    <Lock className="w-3.5 h-3.5 text-[#1A1A1A]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-semibold text-[#1A1A1A] truncate">
                      Đăng nhập để đồng bộ mẫu lưu
                    </p>
                    <p className="text-[10px] text-[#6B6860] truncate">
                      Lưu số đo PD &amp; thiết kế Custom
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="px-3 py-1.5 rounded-[2px] bg-[#1A1A1A] text-white text-[10.5px] font-semibold uppercase tracking-wider shrink-0 cursor-pointer"
                >
                  Đăng nhập
                </button>
              </div>
            )}

            {favFrames.length === 0 ? (
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-6 text-center">
                <Heart className="w-6 h-6 text-[#8C887F] mx-auto mb-2" />
                <p className="text-[13px] font-semibold text-[#1A1A1A]">Chưa có gọng kính yêu thích</p>
                <p className="text-[11.5px] text-[#6B6860] mt-1">
                  Nhấn biểu tượng trái tim trên bất kỳ thiết kế nào để lưu tại đây.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {favFrames.map((frame) => {
                  const cIdx = selectedColors[frame.id] || 0;
                  return (
                    <div
                      key={frame.id}
                      className="bg-white border border-[#E5E4E0] rounded-[2px] p-2.5 flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[8.5px] tracking-[0.12em] uppercase text-[#6B6860]">
                          {frame.series}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(frame.id)}
                          aria-label={`Bỏ thích ${frame.name}`}
                          className="p-0.5 cursor-pointer"
                        >
                          <Heart className="w-3.5 h-3.5 fill-[#1A1A1A] text-[#1A1A1A]" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="bg-[#F2F1ED] rounded-[2px] h-[84px] p-1.5 flex items-center justify-center cursor-pointer"
                      >
                        <EyewearVisual frame={frame} colorIndex={cIdx} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="mt-2 text-left cursor-pointer"
                      >
                        <p className="text-[11.5px] font-semibold uppercase text-[#1A1A1A] truncate">
                          {frame.name}
                        </p>
                        <p className="font-mono-nums text-[11px] text-[#1A1A1A] mt-0.5">
                          {formatVnd(frame.price)}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenTryOn(frame.id)}
                        className="mt-2 w-full py-1.5 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[10px] font-semibold uppercase tracking-wider text-[#1A1A1A] flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Camera className="w-3 h-3" /> Thử AR
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div>
              <h2 className="font-display text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#1A1A1A] mb-2.5">
                Có thể bạn quan tâm
              </h2>
              <div className="grid grid-cols-2 gap-2.5">
                {recommended.map((frame) => (
                  <div
                    key={frame.id}
                    className="bg-white border border-[#E5E4E0] rounded-[2px] p-2.5 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[8.5px] tracking-[0.12em] uppercase text-[#6B6860]">
                        {frame.series}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(frame.id)}
                        aria-label={`Lưu ${frame.name}`}
                        className="p-0.5 cursor-pointer"
                      >
                        <Heart className="w-3.5 h-3.5 text-[#8C887F]" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(frame.id)}
                      className="bg-[#F2F1ED] rounded-[2px] h-[80px] p-1.5 flex items-center justify-center cursor-pointer"
                    >
                      <EyewearVisual frame={frame} colorIndex={0} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(frame.id)}
                      className="mt-2 text-left cursor-pointer"
                    >
                      <p className="text-[11px] font-semibold uppercase text-[#1A1A1A] truncate">
                        {frame.name}
                      </p>
                      <p className="font-mono-nums text-[11px] text-[#1A1A1A] mt-0.5">
                        {formatVnd(frame.price)}
                      </p>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : subTab === 'My Look' ? (
          <div>
            {myLooks.length === 0 ? (
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-6 text-center">
                <Camera className="w-6 h-6 text-[#1A1A1A] mx-auto mb-2" />
                <p className="text-[13.5px] font-semibold text-[#1A1A1A]">Chưa có ảnh thử kính AR</p>
                <p className="text-[11.5px] text-[#6B6860] mt-1">
                  Chụp ảnh trong chế độ AR Try-On để lưu và so sánh các dáng kính.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenTryOn()}
                  className="mt-4 px-5 py-2 rounded-[2px] bg-[#1A1A1A] text-white text-[11px] font-semibold uppercase tracking-wider cursor-pointer"
                >
                  Mở AR Try-On
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {myLooks.map((look) => {
                  const frame = frames.find((f) => f.id === look.frameId) || frames[0];
                  return (
                    <div
                      key={look.id}
                      className="bg-white rounded-[2px] overflow-hidden border border-[#E5E4E0]"
                    >
                      <div className="relative h-[240px] bg-[#1A1A1A]">
                        <img
                          src={look.imageDataUrl}
                          alt={`Ảnh thử ${frame.name}`}
                          className="w-full h-full object-cover object-top"
                        />
                        <button
                          type="button"
                          onClick={() => onDeleteLook(look.id)}
                          aria-label="Xóa ảnh"
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-[2px] bg-black/65 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-2.5 left-2.5 bg-black/70 text-white px-2.5 py-1 rounded-[2px] text-[10.5px] font-mono-nums">
                          {look.capturedAt}
                          {look.pdMeasured ? ` · PD ${look.pdMeasured} mm` : ''}
                        </div>
                      </div>
                      <div className="p-3.5 bg-white space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="w-12 h-8 bg-[#F2F1ED] rounded-[2px] p-1 shrink-0">
                              <EyewearVisual
                                frame={frame}
                                colorIndex={look.colorIndex}
                                customConfig={look.customDesign}
                              />
                            </div>
                            <div className="min-w-0">
                              <p className="text-[12px] font-semibold uppercase text-[#1A1A1A] truncate">
                                {look.customDesign?.enabled
                                  ? `Custom ${look.customDesign.shape}`
                                  : frame.name}
                              </p>
                              <p className="font-mono-nums text-[11.5px] text-[#6B6860]">
                                {formatVnd(frame.price)}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenProduct(frame.id)}
                            className="px-3 py-1.5 rounded-[2px] border border-[#1A1A1A] bg-white text-[#1A1A1A] text-[10.5px] font-semibold uppercase tracking-wider shrink-0 cursor-pointer"
                          >
                            Xem mẫu
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDownloadOrShareLook(look, frame)}
                          className="w-full py-2 rounded-[2px] bg-[#1A1A1A] text-white text-[10.5px] font-semibold uppercase tracking-wider flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" /> Tải ảnh / Chia sẻ (kèm logo SEESON)
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <div>
            {historyFrames.length === 0 ? (
              <div className="bg-white border border-[#E5E4E0] rounded-[2px] p-6 text-center">
                <Clock className="w-6 h-6 text-[#8C887F] mx-auto mb-2" />
                <p className="text-[13px] font-semibold text-[#1A1A1A]">Chưa có lịch sử duyệt xem</p>
                <p className="text-[11.5px] text-[#6B6860] mt-1">
                  Các mẫu kính bạn mở xem chi tiết sẽ tự động lưu lại tại đây để tiện so sánh.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2.5">
                {historyFrames.map((frame) => {
                  const cIdx = selectedColors[frame.id] || 0;
                  const fav = favorites.includes(frame.id);
                  return (
                    <div
                      key={frame.id}
                      className="bg-white border border-[#E5E4E0] rounded-[2px] p-2.5 flex flex-col justify-between"
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[8.5px] tracking-[0.12em] uppercase text-[#6B6860]">
                          {frame.series}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(frame.id)}
                          aria-label={`Lưu ${frame.name}`}
                          className="p-0.5 cursor-pointer"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              fav ? 'fill-[#1A1A1A] text-[#1A1A1A]' : 'text-[#8C887F]'
                            }`}
                          />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="bg-[#F2F1ED] rounded-[2px] h-[84px] p-1.5 flex items-center justify-center cursor-pointer"
                      >
                        <EyewearVisual frame={frame} colorIndex={cIdx} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="mt-2 text-left cursor-pointer"
                      >
                        <p className="text-[11.5px] font-semibold uppercase text-[#1A1A1A] truncate">
                          {frame.name}
                        </p>
                        <p className="font-mono-nums text-[11px] text-[#1A1A1A] mt-0.5">
                          {formatVnd(frame.price)}
                        </p>
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
