import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  Heart,
  Ruler,
  Camera,
  SwitchCamera,
  Check,
  Sliders,
  Sparkles,
  Upload,
  ScanFace,
  RotateCcw,
} from 'lucide-react';
import { NormalizedLandmark } from '@mediapipe/tasks-vision';
import {
  CustomDesignConfig,
  formatVnd,
  FrameProduct,
  GENERATED_ASSETS,
  getCustomPriceBreakdown,
  getRecommendedFittingSize,
  mapFrameSizeToFitting,
} from '../data/frames';
import { EyewearVisual } from './EyewearVisual';
import {
  ArFacePose,
  computeArPoseFromLandmarks,
  getFaceLandmarker,
  smoothArPose,
} from '../utils/faceTracker';

interface VirtualTryOnScreenProps {
  frame: FrameProduct;
  colorIndex: number;
  isFavorite: boolean;
  customDesign?: CustomDesignConfig;
  onBack: () => void;
  onSelectColor: (idx: number) => void;
  onToggleFavorite: () => void;
  onSaveLook: (imageDataUrl: string, pdMeasured?: number) => void;
  onBuyFrame: () => void;
}

const STUDIO_MODELS = [
  { id: 'woman', label: 'Model Nữ', src: GENERATED_ASSETS.modelWomanBob },
  { id: 'man', label: 'Model Nam', src: GENERATED_ASSETS.modelMan },
];

export const VirtualTryOnScreen: React.FC<VirtualTryOnScreenProps> = ({
  frame,
  colorIndex,
  isFavorite,
  customDesign,
  onBack,
  onSelectColor,
  onToggleFavorite,
  onSaveLook,
  onBuyFrame,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const glassesWrapRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  const poseRef = useRef<ArFacePose | null>(null);
  const lastLandmarksRef = useRef<NormalizedLandmark[] | null>(null);
  const lastVideoTimeRef = useRef<number>(-1);
  const missedFramesRef = useRef<number>(0);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraStatus, setCameraStatus] = useState<'initializing' | 'live' | 'fallback'>('initializing');
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [modelIdx, setModelIdx] = useState(0);
  const [uploadedPhotoUrl, setUploadedPhotoUrl] = useState<string | null>(null);

  const [stageSize, setStageSize] = useState({ w: 393, h: 520 });
  const [trackedPose, setTrackedPose] = useState<ArFacePose | null>(null);
  const [faceLocked, setFaceLocked] = useState(false);
  const [trackerStatus, setTrackerStatus] = useState<'loading' | 'ready' | 'error'>('loading');

  const [showPdRuler, setShowPdRuler] = useState(false);
  const [pdValue, setPdValue] = useState(63);
  const [pdManualEdited, setPdManualEdited] = useState(false);

  const [offsetYDelta, setOffsetYDelta] = useState(0);
  const [scalePct, setScalePct] = useState(100);
  const [showAdjust, setShowAdjust] = useState(false);
  const [savedToast, setSavedToast] = useState(false);

  const activeModel = STUDIO_MODELS[modelIdx];
  const activeImgSrc = uploadedPhotoUrl || activeModel.src;

  const isCustom = Boolean(customDesign?.enabled);
  const { totalSurcharge } = getCustomPriceBreakdown(customDesign);
  const displayPrice = frame.price + totalSurcharge;
  const recommendedFitting = getRecommendedFittingSize(pdValue);
  const frameFitting = mapFrameSizeToFitting(frame.size);

  // Cleanup uploaded object URL
  useEffect(() => {
    return () => {
      if (uploadedPhotoUrl && uploadedPhotoUrl.startsWith('blob:')) {
        URL.revokeObjectURL(uploadedPhotoUrl);
      }
    };
  }, [uploadedPhotoUrl]);

  // Measure AR stage dimensions accurately
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ w: rect.width, h: rect.height });
      }
    };
    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(() => updateSize());
      observer.observe(el);
      return () => observer.disconnect();
    }
  }, []);

  const attachStreamToVideo = async (stream: MediaStream) => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    if (videoEl.srcObject !== stream) {
      videoEl.srcObject = stream;
    }
    try {
      await videoEl.play();
    } catch {
      // Handled via muted + playsInline
    }
  };

  const startWebcam = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraActive(false);
      setCameraStatus('fallback');
      setCameraError('Trình duyệt không hỗ trợ truy cập camera trực tiếp.');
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
          video: { facingMode: 'user', width: { ideal: 720 }, height: { ideal: 960 } },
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
      poseRef.current = null;
      lastLandmarksRef.current = null;
      setCameraActive(true);
      setCameraStatus('live');
    } catch (err) {
      setCameraActive(false);
      setCameraStatus('fallback');
      const msg = err instanceof Error ? err.message : 'Camera chưa được cấp quyền';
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

  // Run static image face detection whenever studio photo or stage size changes
  const detectFaceOnCurrentImage = async () => {
    const imgEl = imgRef.current;
    if (!imgEl || !imgEl.complete || imgEl.naturalWidth === 0 || cameraActive) return;

    try {
      const landmarker = await getFaceLandmarker('IMAGE');
      setTrackerStatus('ready');
      const res = landmarker.detect(imgEl);
      const landmarks = res.faceLandmarks?.[0];
      if (landmarks) {
        lastLandmarksRef.current = landmarks;
        const pose = computeArPoseFromLandmarks(
          landmarks,
          imgEl.naturalWidth,
          imgEl.naturalHeight,
          stageSize.w,
          stageSize.h,
          'top',
          false
        );
        if (pose) {
          poseRef.current = pose;
          setTrackedPose(pose);
          setFaceLocked(true);
          if (!pdManualEdited) setPdValue(pose.estimatedPdMm);
          return;
        }
      }
      lastLandmarksRef.current = null;
      poseRef.current = null;
      setTrackedPose(null);
      setFaceLocked(false);
    } catch {
      setTrackerStatus('error');
      setFaceLocked(false);
    }
  };

  useEffect(() => {
    if (!cameraActive) {
      detectFaceOnCurrentImage();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cameraActive, activeImgSrc, stageSize.w, stageSize.h]);

  // Live 3D Face Tracking Loop on Video
  useEffect(() => {
    if (!cameraActive) return;

    let cancelled = false;
    let rafId = 0;

    const runLoop = async () => {
      try {
        const landmarker = await getFaceLandmarker('VIDEO');
        if (cancelled) return;
        setTrackerStatus('ready');

        const tick = () => {
          if (cancelled) return;
          const videoEl = videoRef.current;
          if (
            videoEl &&
            videoEl.readyState >= 2 &&
            videoEl.videoWidth > 0 &&
            videoEl.videoHeight > 0
          ) {
            if (videoEl.currentTime !== lastVideoTimeRef.current) {
              lastVideoTimeRef.current = videoEl.currentTime;
              try {
                const res = landmarker.detectForVideo(videoEl, performance.now());
                const landmarks = res.faceLandmarks?.[0];
                if (landmarks) {
                  missedFramesRef.current = 0;
                  lastLandmarksRef.current = landmarks;
                  const nextPose = computeArPoseFromLandmarks(
                    landmarks,
                    videoEl.videoWidth,
                    videoEl.videoHeight,
                    stageSize.w,
                    stageSize.h,
                    'center',
                    true
                  );
                  if (nextPose) {
                    const smoothed = smoothArPose(poseRef.current, nextPose, 0.48);
                    poseRef.current = smoothed;
                    setTrackedPose(smoothed);
                    setFaceLocked(true);
                    if (!pdManualEdited) {
                      setPdValue(smoothed.estimatedPdMm);
                    }
                  }
                } else {
                  missedFramesRef.current += 1;
                  if (missedFramesRef.current > 14) {
                    setFaceLocked(false);
                  }
                }
              } catch {
                // Keep tracking on next frame
              }
            }
          }
          rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
      } catch {
        if (!cancelled) setTrackerStatus('error');
      }
    };

    runLoop();

    return () => {
      cancelled = true;
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [cameraActive, stageSize.w, stageSize.h, pdManualEdited]);

  const handleUploadPhoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedPhotoUrl && uploadedPhotoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(uploadedPhotoUrl);
    }
    const nextUrl = URL.createObjectURL(file);
    setUploadedPhotoUrl(nextUrl);
    setCameraActive(false);
    setOffsetYDelta(0);
    setScalePct(100);
    e.target.value = '';
  };

  const handleCaptureLook = async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 480;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let srcW = 480;
    let srcH = 640;

    if (cameraActive && videoRef.current && videoRef.current.readyState >= 2) {
      srcW = videoRef.current.videoWidth || canvas.width;
      srcH = videoRef.current.videoHeight || canvas.height;
      const ratio = Math.max(canvas.width / srcW, canvas.height / srcH);
      const drawW = srcW * ratio;
      const drawH = srcH * ratio;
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
          srcW = img.width;
          srcH = img.height;
          const ratio = Math.max(canvas.width / img.width, canvas.height / img.height);
          const w = img.width * ratio;
          const h = img.height * ratio;
          ctx.drawImage(img, (canvas.width - w) / 2, 0, w, h);
          resolve();
        };
        img.onerror = () => {
          ctx.fillStyle = '#E5E4E0';
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          resolve();
        };
        img.src = activeImgSrc;
      });
    }

    const canvasPose = lastLandmarksRef.current
      ? computeArPoseFromLandmarks(
          lastLandmarksRef.current,
          srcW,
          srcH,
          canvas.width,
          canvas.height,
          cameraActive ? 'center' : 'top',
          cameraActive
        )
      : null;

    const svgEl = glassesWrapRef.current?.querySelector('svg');
    if (svgEl) {
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgEl);
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      await new Promise<void>((resolve) => {
        const overlayImg = new Image();
        overlayImg.onload = () => {
          if (canvasPose) {
            const gWidth = canvasPose.frameWidthPx * (300 / 236) * (scalePct / 100);
            const gHeight = gWidth * (135 / 300);
            const gx = canvasPose.bridgeX;
            const gy = canvasPose.bridgeY + offsetYDelta * (canvas.height / Math.max(1, stageSize.h));

            ctx.save();
            ctx.translate(gx, gy);
            ctx.rotate((canvasPose.rollDeg * Math.PI) / 180);
            ctx.drawImage(overlayImg, -gWidth * 0.5, -gHeight * 0.39, gWidth, gHeight);
            ctx.restore();
          } else {
            const gWidth = canvas.width * 0.54 * (scalePct / 100);
            const gHeight = gWidth * (135 / 300);
            const gx = (canvas.width - gWidth) / 2;
            const gy = canvas.height * 0.38 + offsetYDelta - gHeight * 0.39;
            ctx.drawImage(overlayImg, gx, gy, gWidth, gHeight);
          }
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

  const activeBridgeX = trackedPose ? trackedPose.bridgeX : stageSize.w * 0.5;
  const activeBridgeY = (trackedPose ? trackedPose.bridgeY : stageSize.h * 0.38) + offsetYDelta;
  const activeSvgWidthPx = trackedPose
    ? trackedPose.frameWidthPx * (300 / 236) * (scalePct / 100)
    : stageSize.w * 0.54 * (scalePct / 100);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#121211] text-[#F8F7F4] relative overflow-hidden">
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleUploadPhoto}
      />

      <div className="flex-1 flex flex-col w-full min-h-0 bg-[#1A1A1A]">
        <div ref={stageRef} className="relative flex-1 overflow-hidden bg-[#1F1F1D]">
          {/* Permanently mounted video element for Safari & Chrome */}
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
              ref={imgRef}
              src={activeImgSrc}
              alt={`Thử kính AR trên ${uploadedPhotoUrl ? 'ảnh của bạn' : activeModel.label}`}
              referrerPolicy="no-referrer"
              crossOrigin="anonymous"
              onLoad={detectFaceOnCurrentImage}
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
          )}

          {/* Top Bar */}
          <div className="absolute top-0 inset-x-0 p-3 flex items-center justify-between bg-gradient-to-b from-black/75 via-black/30 to-transparent z-20">
            <button
              type="button"
              onClick={onBack}
              className="px-3 py-1.5 rounded-[2px] bg-black/60 backdrop-blur-md border border-white/15 text-[11px] font-semibold uppercase tracking-wider flex items-center gap-1 hover:bg-black/80 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Quay lại
            </button>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowPdRuler((v) => !v)}
                className={`px-2.5 py-1.5 rounded-[2px] text-[10.5px] font-semibold uppercase tracking-wider flex items-center gap-1 border backdrop-blur-md transition-colors cursor-pointer ${
                  showPdRuler
                    ? 'bg-[#F8F7F4] text-[#1A1A1A] border-[#F8F7F4]'
                    : 'bg-black/60 text-white border-white/15 hover:bg-black/80'
                }`}
              >
                <Ruler className="w-3.5 h-3.5" /> Thước PD
              </button>

              <button
                type="button"
                onClick={() => setShowAdjust((v) => !v)}
                aria-label="Tinh chỉnh vị trí gọng"
                className={`w-8 h-8 rounded-[2px] border flex items-center justify-center backdrop-blur-md cursor-pointer ${
                  showAdjust
                    ? 'bg-[#F8F7F4] text-[#1A1A1A] border-[#F8F7F4]'
                    : 'bg-black/60 text-white border-white/15'
                }`}
              >
                <Sliders className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Model / Photo Switcher & Camera Controls */}
          <div className="absolute top-13 left-3 right-3 z-20 flex items-center justify-between gap-2 pointer-events-none">
            {!cameraActive ? (
              <div className="flex items-center gap-1 bg-black/65 backdrop-blur-md p-1 rounded-[2px] border border-white/15 pointer-events-auto">
                {STUDIO_MODELS.map((m, idx) => {
                  const selected = !uploadedPhotoUrl && modelIdx === idx;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setUploadedPhotoUrl(null);
                        setModelIdx(idx);
                        setOffsetYDelta(0);
                        setScalePct(100);
                      }}
                      className={`px-2 py-1 rounded-[2px] text-[10px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                        selected ? 'bg-[#F8F7F4] text-[#1A1A1A]' : 'text-white/75 hover:text-white'
                      }`}
                    >
                      {m.label}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => uploadInputRef.current?.click()}
                  className={`px-2 py-1 rounded-[2px] text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1 transition-colors cursor-pointer ${
                    uploadedPhotoUrl ? 'bg-[#F8F7F4] text-[#1A1A1A]' : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Upload className="w-3 h-3" /> Tải ảnh
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 bg-black/65 backdrop-blur-md px-2.5 py-1 rounded-[2px] border border-white/15 pointer-events-auto">
                <span
                  className={`w-2 h-2 rounded-full ${
                    faceLocked ? 'bg-emerald-400' : 'bg-amber-400'
                  }`}
                />
                <span className="text-[10px] font-semibold tracking-wider uppercase text-white/90">
                  {trackerStatus === 'loading'
                    ? 'Đang tải 3D AR...'
                    : faceLocked
                    ? `PD ~${pdValue}mm · Gợi ý cỡ ${recommendedFitting}`
                    : 'Đưa mặt vào khung hình'}
                </span>
              </div>
            )}

            {cameraStatus === 'live' ? (
              <button
                type="button"
                onClick={() => {
                  poseRef.current = null;
                  setTrackedPose(null);
                  setFaceLocked(false);
                  setCameraActive((v) => !v);
                }}
                className="px-2.5 py-1.5 rounded-[2px] bg-black/65 border border-white/15 backdrop-blur-md text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer pointer-events-auto shrink-0"
              >
                <SwitchCamera className="w-3 h-3" /> {cameraActive ? 'Ảnh mẫu' : 'Camera thật'}
              </button>
            ) : (
              cameraStatus === 'fallback' && (
                <button
                  type="button"
                  onClick={startWebcam}
                  title={cameraError || 'Bật Camera'}
                  className="px-2.5 py-1.5 rounded-[2px] bg-[#F8F7F4] text-[#1A1A1A] text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1 cursor-pointer shadow-md pointer-events-auto shrink-0"
                >
                  <SwitchCamera className="w-3 h-3" /> Bật Camera
                </button>
              )
            )}
          </div>

          {/* Static photo face-lock badge */}
          {!cameraActive && (
            <div className="absolute bottom-3 left-3 z-15 flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-[2px] border border-white/15 pointer-events-none">
              <ScanFace className="w-3 h-3 text-emerald-400" />
              <span className="text-[9.5px] font-semibold tracking-wider uppercase text-white/90">
                {trackerStatus === 'loading'
                  ? 'Đang định vị 3D...'
                  : faceLocked
                  ? `3D Fit · PD ~${pdValue}mm · Gợi ý cỡ ${recommendedFitting}`
                  : 'Chưa nhận diện thấy khuôn mặt'}
              </span>
            </div>
          )}

          {/* 3D Face-Tracked High-Definition Eyewear Overlay */}
          <div
            ref={glassesWrapRef}
            className="absolute pointer-events-none z-10 will-change-transform"
            style={{
              left: `${activeBridgeX}px`,
              top: `${activeBridgeY}px`,
              width: `${activeSvgWidthPx}px`,
              transform: trackedPose
                ? `translate(-50%, -39%) rotate(${trackedPose.rollDeg}deg) perspective(700px) rotateY(${trackedPose.yawDeg}deg) rotateX(${trackedPose.pitchDeg}deg)`
                : 'translate(-50%, -39%)',
              transformOrigin: '50% 39%',
            }}
          >
            <EyewearVisual
              frame={frame}
              colorIndex={colorIndex}
              viewMode="ar-overlay"
              customConfig={customDesign}
              isArTracked={Boolean(trackedPose)}
              arTemples={
                trackedPose
                  ? {
                      leftEnd: trackedPose.leftTempleEndSvg,
                      rightEnd: trackedPose.rightTempleEndSvg,
                      leftOpacity: trackedPose.leftTempleOpacity,
                      rightOpacity: trackedPose.rightTempleOpacity,
                    }
                  : undefined
              }
            />
          </div>

          {showPdRuler && (
            <div
              className="absolute z-15 w-[74%] pointer-events-auto"
              style={{
                left: `${activeBridgeX}px`,
                top: `${activeBridgeY + 38}px`,
                transform: trackedPose
                  ? `translate(-50%, 0) rotate(${trackedPose.rollDeg}deg)`
                  : 'translate(-50%, 0)',
              }}
            >
              <div className="bg-[#1A1A1A]/90 backdrop-blur-xs border border-[#C5B9A5] rounded-[2px] px-3 py-2 text-center shadow-lg">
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
                  <span className="font-mono-nums text-[11px] font-semibold text-[#F8F7F4]">
                    PD: {pdValue} mm
                  </span>
                  <input
                    type="range"
                    min={54}
                    max={74}
                    value={pdValue}
                    onChange={(e) => {
                      setPdManualEdited(true);
                      setPdValue(Number(e.target.value));
                    }}
                    aria-label="Điều chỉnh PD"
                    className="w-28 accent-[#F8F7F4] h-1 cursor-pointer"
                  />
                </div>
                <div className="mt-1.5 pt-1.5 border-t border-white/15 flex items-center justify-between text-[9.5px] text-white/80">
                  <span>
                    Cỡ gợi ý: <strong className="text-[#C5B9A5]">{recommendedFitting}</strong>
                  </span>
                  <span>
                    Gọng này: <strong className="text-white">{frameFitting}</strong>
                  </span>
                </div>
                <p className="mt-1 text-[9px] leading-snug text-white/65">
                  * PD ước tính chỉ mang tính tham khảo, không thay thế đo mắt chuyên môn tại cửa hàng.
                </p>
              </div>
            </div>
          )}

          {showAdjust && (
            <div className="absolute bottom-3 left-3 right-3 z-20 bg-black/85 backdrop-blur-md rounded-[2px] p-3 space-y-2 border border-white/20">
              <div className="flex items-center justify-between pb-1 border-b border-white/10">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-white/70">
                  Tinh chỉnh vừa vặn
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setOffsetYDelta(0);
                    setScalePct(100);
                  }}
                  className="text-[10px] text-[#C5B9A5] flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Mặc định
                </button>
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-white/80">Độ cao cầu mũi</span>
                <input
                  type="range"
                  min={-20}
                  max={20}
                  value={offsetYDelta}
                  onChange={(e) => setOffsetYDelta(Number(e.target.value))}
                  className="w-40 accent-[#F8F7F4] h-1 cursor-pointer"
                />
              </div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-medium text-white/80">Cỡ gọng ({scalePct}%)</span>
                <input
                  type="range"
                  min={78}
                  max={126}
                  value={scalePct}
                  onChange={(e) => setScalePct(Number(e.target.value))}
                  className="w-40 accent-[#F8F7F4] h-1 cursor-pointer"
                />
              </div>
            </div>
          )}

          {savedToast && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30 bg-[#F8F7F4] text-[#1A1A1A] px-4 py-2 rounded-[2px] font-semibold text-[12px] shadow-xl flex items-center gap-1.5">
              <Check className="w-4 h-4" /> Đã lưu ảnh vào My Look
            </div>
          )}
        </div>

        {/* Bottom Dock */}
        <div className="bg-[#1A1A1A] px-4 pt-3 pb-4 shrink-0 border-t border-white/15 space-y-3">
          <div className="flex items-center justify-between">
            {isCustom && customDesign ? (
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#C5B9A5] truncate pr-2">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">
                  Custom {customDesign.shape} · {customDesign.frameColorName}
                  {customDesign.lensTintId && customDesign.lensTintId !== 'clear'
                    ? ` · Tròng ${customDesign.lensTintName}`
                    : ''}
                </span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                {frame.colors.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => onSelectColor(idx)}
                    aria-label={`Thử màu ${c.name}`}
                    className={`w-6 h-6 rounded-full border transition-transform cursor-pointer ${
                      colorIndex === idx
                        ? 'ring-2 ring-offset-2 ring-offset-[#1A1A1A] ring-[#F8F7F4] border-white scale-110'
                        : 'border-white/30'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleCaptureLook}
              aria-label="Chụp ảnh lưu lại"
              className="w-11 h-11 rounded-[2px] bg-[#F8F7F4] text-[#1A1A1A] flex items-center justify-center hover:bg-white active:scale-95 transition-transform shrink-0 cursor-pointer"
            >
              <Camera className="w-5 h-5" />
            </button>
          </div>

          <div className="flex items-center justify-between gap-2 bg-white/5 border border-white/10 rounded-[2px] p-2.5">
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-semibold uppercase tracking-wide text-white truncate">
                {isCustom && customDesign ? `Custom ${customDesign.shape}` : frame.name}
              </p>
              <p className="text-[11px] text-white/65 truncate">
                {isCustom && customDesign
                  ? `${customDesign.material === 'acetate' ? 'Nhựa Acetate' : 'Kim loại Titanium'} · ${customDesign.frameColorName}`
                  : `${frame.colors[colorIndex]?.name} · ${frame.size}`}
              </p>
            </div>

            <button
              type="button"
              onClick={onToggleFavorite}
              aria-label="Lưu yêu thích"
              className="w-9 h-9 rounded-[2px] bg-white/10 flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Heart
                className={`w-4 h-4 ${
                  isFavorite ? 'fill-[#F8F7F4] text-[#F8F7F4]' : 'text-white'
                }`}
              />
            </button>

            <button
              type="button"
              onClick={onBuyFrame}
              className="px-4 py-2 rounded-[2px] bg-[#F8F7F4] hover:bg-white text-[#1A1A1A] text-[11.5px] font-semibold tracking-wider uppercase whitespace-nowrap shrink-0 font-mono-nums cursor-pointer"
            >
              {isCustom ? `Thêm ${formatVnd(displayPrice)}` : `Mua ${formatVnd(displayPrice)}`}
            </button>
          </div>

          <p className="text-[9px] leading-snug text-white/55 text-center">
            PD ước tính chỉ mang tính tham khảo, không thay thế đo mắt chuyên môn tại cửa hàng.
          </p>
        </div>
      </div>
    </div>
  );
};
