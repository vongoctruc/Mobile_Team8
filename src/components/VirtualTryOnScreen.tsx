import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  Heart,
  Ruler,
  Camera,
  SwitchCamera,
  Check,
  Sliders,
} from 'lucide-react';
import { FrameProduct, GENERATED_ASSETS } from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface VirtualTryOnScreenProps {
  frame: FrameProduct;
  colorIndex: number;
  isFavorite: boolean;
  onBack: () => void;
  onSelectColor: (idx: number) => void;
  onToggleFavorite: () => void;
  onSaveLook: (imageDataUrl: string, pdMeasured?: number) => void;
  onBuyFrame: () => void;
}

const STUDIO_MODELS = [
  { id: 'woman', label: 'Studio 1', src: GENERATED_ASSETS.modelTryOn, defaultY: 36, defaultScale: 100 },
  { id: 'man', label: 'Studio 2', src: GENERATED_ASSETS.modelMan, defaultY: 34, defaultScale: 102 },
  { id: 'bob', label: 'Studio 3', src: GENERATED_ASSETS.modelWomanBob, defaultY: 36, defaultScale: 96 },
];

export const VirtualTryOnScreen: React.FC<VirtualTryOnScreenProps> = ({
  frame,
  colorIndex,
  isFavorite,
  onBack,
  onSelectColor,
  onToggleFavorite,
  onSaveLook,
  onBuyFrame,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const glassesWrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStatus, setCameraStatus] = useState<'initializing' | 'live' | 'fallback'>('initializing');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [modelIdx, setModelIdx] = useState(0);
  const [showPdRuler, setShowPdRuler] = useState(false);
  const [pdValue, setPdValue] = useState(63);
  const [offsetY, setOffsetY] = useState(36);
  const [scalePct, setScalePct] = useState(100);
  const [showAdjust, setShowAdjust] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const activeModel = STUDIO_MODELS[modelIdx];

  const attachStreamToVideo = async (stream: MediaStream) => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.srcObject !== stream) {
      videoEl.srcObject = stream;
    }
    try {
      await videoEl.play();
    } catch {
      // Autoplay fallback handled by muted + playsInline
    }
  };

  const startWebcam = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraActive(false);
      setCameraStatus('fallback');
      setCameraError('Browser does not support camera access in this context.');
      return;
    }

    setCameraStatus('initializing');
    setCameraError(null);

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }

    try {
      let stream: MediaStream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user' },
          audio: false,
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: false,
        });
      }

      streamRef.current = stream;
      await attachStreamToVideo(stream);
      setCameraActive(true);
      setCameraStatus('live');
    } catch (err) {
      setCameraActive(false);
      setCameraStatus('fallback');
      const msg = err instanceof Error ? err.message : 'Camera access unavailable';
      setCameraError(msg);
    }
  };

  useEffect(() => {
    let active = true;
    (async () => {
      if (!active) return;
      await startWebcam();
    })();

    return () => {
      active = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (cameraActive && streamRef.current) {
      attachStreamToVideo(streamRef.current);
    }
  }, [cameraActive]);

  const handleCaptureLook = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 1. Draw either live video frame or studio model portrait
    if (cameraActive && videoRef.current && videoRef.current.readyState >= 2) {
      const vw = videoRef.current.videoWidth || canvas.width;
      const vh = videoRef.current.videoHeight || canvas.height;
      const ratio = Math.max(canvas.width / vw, canvas.height / vh);
      const drawW = vw * ratio;
      const drawH = vh * ratio;
      const dx = (canvas.width - drawW) / 2;
      const dy = (canvas.height - drawH) / 2;

      ctx.save();
      ctx.translate(canvas.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(videoRef.current, dx, dy, drawW, drawH);
      ctx.restore();
    } else {
      await new Promise<void>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
          const ratio = Math.max(canvas.width / img.width, canvas.height / img.height);
          const w = img.width * ratio;
          const h = img.height * ratio;
          ctx.drawImage(img, (canvas.width - w) / 2, 0, w, h);
          resolve();
        };
        img.onerror = () => {
          ctx.fillStyle = '#E2E8F0';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          resolve();
        };
        img.src = activeModel.src;
      });
    }

    // 2. Render SVG glasses overlay onto canvas
    const svgEl = glassesWrapRef.current?.querySelector('svg');
    if (svgEl) {
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgEl);
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      await new Promise<void>((resolve) => {
        const overlayImg = new Image();
        overlayImg.onload = () => {
          const gWidth = canvas.width * 0.56 * (scalePct / 100);
          const gHeight = gWidth * (135 / 300);
          const gx = (canvas.width - gWidth) / 2;
          const gy = (offsetY / 100) * canvas.height - gHeight / 2;
          ctx.drawImage(overlayImg, gx, gy, gWidth, gHeight);
          URL.revokeObjectURL(url);
          resolve();
        };
        overlayImg.onerror = () => {
          URL.revokeObjectURL(url);
          resolve();
        };
        overlayImg.src = url;
      });
    }

    const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
    onSaveLook(dataUrl, showPdRuler ? pdValue : undefined);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2400);
  };

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-black text-white relative overflow-hidden">
      {/* Camera / Model Feed Stage */}
      <div ref={stageRef} className="relative flex-1 overflow-hidden bg-slate-900">
        {/* Keep video element mounted & rendered (never display:none) so stream plays reliably */}
        <video
          ref={videoRef}
          playsInline
          muted
          autoPlay
          onLoadedMetadata={() => {
            videoRef.current?.play().catch(() => {});
          }}
          className={`absolute inset-0 w-full h-full object-cover scale-x-[-1] transition-opacity duration-200 ${
            cameraActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />

        {!cameraActive && (
          <img
            src={activeModel.src}
            alt={`Virtual Try-On ${activeModel.label}`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
        )}

        {/* Retry Camera button when in fallback mode */}
        {cameraStatus === 'fallback' && (
          <button
            type="button"
            onClick={startWebcam}
            title={cameraError || 'Enable webcam'}
            className="absolute top-14 right-3 z-20 px-2.5 py-1 rounded-full bg-[#FACC15] text-[#111827] text-[10.5px] font-extrabold flex items-center gap-1 cursor-pointer shadow-md"
          >
            <SwitchCamera className="w-3 h-3" /> Enable Cam
          </button>
        )}

        {/* Top AR Controls */}
        <div className="absolute top-0 inset-x-0 p-3 flex items-center justify-between bg-gradient-to-b from-black/70 via-black/30 to-transparent z-20">
          <button
            type="button"
            onClick={onBack}
            className="px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md text-[12px] font-bold flex items-center gap-1 hover:bg-black/70 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" /> Back
          </button>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setShowPdRuler((v) => !v)}
              className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold flex items-center gap-1.5 backdrop-blur-md transition-colors cursor-pointer ${
                showPdRuler
                  ? 'bg-[#FACC15] text-[#111827]'
                  : 'bg-black/50 text-white hover:bg-black/70'
              }`}
            >
              <Ruler className="w-3.5 h-3.5" /> PD Ruler
            </button>

            <button
              type="button"
              onClick={() => setShowAdjust((v) => !v)}
              aria-label="Adjust frame alignment"
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md cursor-pointer ${
                showAdjust ? 'bg-[#FACC15] text-[#111827]' : 'bg-black/50 text-white'
              }`}
            >
              <Sliders className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Studio Model Switcher if using fallback or toggling */}
        {!cameraActive && (
          <div className="absolute top-14 left-3 z-20 flex items-center gap-1 bg-black/55 backdrop-blur-md p-1 rounded-full">
            {STUDIO_MODELS.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setModelIdx(idx);
                  setOffsetY(m.defaultY);
                  setScalePct(m.defaultScale);
                }}
                className={`px-2 py-1 rounded-full text-[10px] font-bold transition-colors cursor-pointer ${
                  modelIdx === idx ? 'bg-white text-[#111827]' : 'text-white/80 hover:text-white'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        {/* Camera / Studio toggle when camera is live */}
        {cameraStatus === 'live' && (
          <button
            type="button"
            onClick={() => setCameraActive((v) => !v)}
            className="absolute top-14 right-3 z-20 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur-md text-[10.5px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <SwitchCamera className="w-3 h-3" /> {cameraActive ? 'Use Model' : 'Live Cam'}
          </button>
        )}

        {/* AR Eyewear Frame Overlay */}
        <div
          ref={glassesWrapRef}
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-10"
          style={{
            top: `${offsetY}%`,
            width: `${56 * (scalePct / 100)}%`,
          }}
        >
          <EyewearVisual frame={frame} colorIndex={colorIndex} viewMode="ar-overlay" />
        </div>

        {/* Calibrated PD Ruler Overlay */}
        {showPdRuler && (
          <div
            className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-15 w-[76%] pointer-events-auto"
            style={{ top: `${offsetY + 6}%` }}
          >
            <div className="bg-[#111827]/90 backdrop-blur-xs border border-[#FACC15]/70 rounded-xl px-3 py-2 text-center shadow-lg">
              <div className="flex items-end justify-between h-3 border-b border-white/60 mb-1.5">
                {Array.from({ length: 17 }).map((_, i) => (
                  <span
                    key={i}
                    className={`w-[1.5px] bg-white/85 ${
                      i % 4 === 0 ? 'h-3' : i % 2 === 0 ? 'h-2' : 'h-1'
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-nums text-[11px] font-bold text-[#FDE047]">
                  PD: {pdValue} mm
                </span>
                <input
                  type="range"
                  min={54}
                  max={74}
                  value={pdValue}
                  onChange={(e) => setPdValue(Number(e.target.value))}
                  aria-label="Adjust PD measurement"
                  className="w-28 accent-[#FACC15] h-1 cursor-pointer"
                />
              </div>
            </div>
          </div>
        )}

        {/* Fine Fit Adjustment Controls */}
        {showAdjust && (
          <div className="absolute bottom-3 left-3 right-3 z-20 bg-black/75 backdrop-blur-md rounded-2xl p-3 space-y-2 border border-white/15">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-200">Vertical Position</span>
              <input
                type="range"
                min={20}
                max={55}
                value={offsetY}
                onChange={(e) => setOffsetY(Number(e.target.value))}
                className="w-40 accent-[#FACC15] h-1 cursor-pointer"
              />
            </div>
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-200">Frame Scale</span>
              <input
                type="range"
                min={75}
                max={130}
                value={scalePct}
                onChange={(e) => setScalePct(Number(e.target.value))}
                className="w-40 accent-[#FACC15] h-1 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Saved Snapshot Toast */}
        {savedToast && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-[#FACC15] text-[#111827] px-4 py-2 rounded-full font-extrabold text-[12.5px] shadow-xl flex items-center gap-1.5">
            <Check className="w-4 h-4 text-[#111827]" /> Saved to My Look!
          </div>
        )}
      </div>

      {/* Bottom AR Control Dock */}
      <div className="bg-[#111827] px-4 pt-3 pb-4 shrink-0 border-t border-slate-800 space-y-3">
        {/* Color Dots + Shutter Capture Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {frame.colors.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                onClick={() => onSelectColor(idx)}
                aria-label={`Try ${c.name}`}
                className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                  colorIndex === idx
                    ? 'ring-2 ring-offset-2 ring-offset-[#111827] ring-[#FACC15] border-white scale-110'
                    : 'border-slate-500'
                }`}
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={handleCaptureLook}
            aria-label="Capture photo to My Look"
            className="w-12 h-12 rounded-full bg-white text-[#111827] flex items-center justify-center ring-4 ring-white/25 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
          >
            <Camera className="w-5 h-5" />
          </button>
        </div>

        {/* Product Info Strip & Buy CTA */}
        <div className="flex items-center justify-between gap-2 bg-white/10 rounded-2xl p-2.5">
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-bold text-white truncate">{frame.name}</p>
            <p className="text-[11px] text-slate-300 truncate">
              {frame.colors[colorIndex]?.name} · {frame.size}
            </p>
          </div>

          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label="Favorite frame"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Heart
              className={`w-4 h-4 ${
                isFavorite ? 'fill-rose-500 text-rose-500' : 'text-white'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onBuyFrame}
            className="px-4 py-2 rounded-full bg-[#FACC15] hover:bg-[#eab308] text-[#111827] text-[12px] font-extrabold whitespace-nowrap shrink-0 tabular-nums cursor-pointer"
          >
            Buy from ${frame.price.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
};
