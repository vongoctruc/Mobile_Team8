import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  RotateCcw,
  Camera,
  ShoppingBag,
  Check,
  Type,
  Gem,
  Sun,
} from 'lucide-react';
import {
  ACETATE_COLORS,
  ACETATE_TEXT_COLORS,
  AcetateFontStyle,
  createDefaultCustomDesign,
  CUSTOM_LENS_TINTS,
  CustomDesignConfig,
  CustomMaterial,
  formatVnd,
  FrameProduct,
  FrameShape,
  getCustomPriceBreakdown,
  LENS_PACKAGES,
  METAL_COLORS,
  METAL_TEXT_COLORS,
  MetalLetterStyle,
  PrescriptionConfig,
  TempleTextPlacement,
} from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

const CUSTOM_DRAFT_KEY = 'seeson_custom_draft';

interface CustomStudioScreenProps {
  baseFrame: FrameProduct;
  allFrames: FrameProduct[];
  initialDesign?: CustomDesignConfig;
  onBack: () => void;
  onTryOnCustom: (design: CustomDesignConfig, baseFrameId: string) => void;
  onAddCustomToCart: (
    frameId: string,
    lensPackageId: string,
    prescription: PrescriptionConfig,
    customDesign: CustomDesignConfig
  ) => void;
}

const SHAPES: FrameShape[] = ['Square', 'Rectangle', 'Round', 'Cat-Eye', 'Oval', 'Aviator'];

const TEXT_PLACEMENTS: { id: TempleTextPlacement; label: string }[] = [
  { id: 'left-temple', label: 'Càng trái' },
  { id: 'right-temple', label: 'Càng phải' },
  { id: 'both-temples', label: 'Cả hai bên' },
];

export const CustomStudioScreen: React.FC<CustomStudioScreenProps> = ({
  baseFrame,
  allFrames,
  initialDesign,
  onBack,
  onTryOnCustom,
  onAddCustomToCart,
}) => {
  const [design, setDesign] = useState<CustomDesignConfig>(() => {
    if (initialDesign) return initialDesign;
    try {
      const saved = localStorage.getItem(CUSTOM_DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.design && typeof parsed.design === 'object') {
          const fallbackTint = CUSTOM_LENS_TINTS[0];
          return {
            ...createDefaultCustomDesign(baseFrame),
            ...parsed.design,
            lensTintId: parsed.design.lensTintId || fallbackTint.id,
            lensTintName: parsed.design.lensTintName || fallbackTint.name,
            lensTintHex: parsed.design.lensTintHex || fallbackTint.hex,
            lensTintSecondaryHex: parsed.design.lensTintSecondaryHex || fallbackTint.secondaryHex,
            lensTintOpacity: parsed.design.lensTintOpacity ?? fallbackTint.opacity,
            acetateText: (parsed.design.acetateText || '').slice(0, 5),
            metalText: (parsed.design.metalText || '').slice(0, 5),
          };
        }
      }
    } catch {}
    return createDefaultCustomDesign(baseFrame);
  });
  const [previewAngle, setPreviewAngle] = useState<'front' | 'left' | 'right'>('front');
  const [rotationDeg, setRotationDeg] = useState(0);
  const [selectedLensId, setSelectedLensId] = useState<string>(() => {
    if (initialDesign) return LENS_PACKAGES[0].id;
    try {
      const saved = localStorage.getItem(CUSTOM_DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.selectedLensId) return parsed.selectedLensId;
      }
    } catch {}
    return LENS_PACKAGES[0].id;
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOM_DRAFT_KEY,
        JSON.stringify({ design, selectedLensId })
      );
    } catch {}
  }, [design, selectedLensId]);

  const activeBaseFrame =
    allFrames.find((f) => f.id === design.baseFrameId) || baseFrame;
  const selectedLens =
    LENS_PACKAGES.find((l) => l.id === selectedLensId) || LENS_PACKAGES[0];
  const { items: surchargeItems, totalSurcharge } = getCustomPriceBreakdown(design);
  const totalPrice = activeBaseFrame.price + totalSurcharge + selectedLens.price;

  const handleMaterialSwitch = (material: CustomMaterial) => {
    if (material === design.material) return;
    if (material === 'acetate') {
      const firstAcetate = ACETATE_COLORS[0];
      setDesign((prev) => ({
        ...prev,
        material: 'acetate',
        frameColorName: firstAcetate.name,
        frameColorHex: firstAcetate.hex,
        frameSecondaryHex: firstAcetate.secondaryHex,
        frameFinish: firstAcetate.finish,
      }));
    } else {
      const firstMetal = METAL_COLORS[0];
      setDesign((prev) => ({
        ...prev,
        material: 'metal',
        frameColorName: firstMetal.name,
        frameColorHex: firstMetal.hex,
        frameSecondaryHex: firstMetal.secondaryHex,
        frameFinish: 'metal',
      }));
    }
  };

  const handleShapeSelect = (shape: FrameShape) => {
    const matchingFrame = allFrames.find((f) => f.shape === shape) || activeBaseFrame;
    setDesign((prev) => ({
      ...prev,
      shape,
      baseFrameId: matchingFrame.id,
    }));
  };

  const handleReset = () => {
    setDesign(createDefaultCustomDesign(baseFrame));
    setPreviewAngle('front');
    setRotationDeg(0);
    setSelectedLensId(LENS_PACKAGES[0].id);
    try {
      localStorage.removeItem(CUSTOM_DRAFT_KEY);
    } catch {}
  };

  const activeTextValue =
    design.material === 'acetate' ? design.acetateText : design.metalText;

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[#F8F7F4] relative">
      {/* Studio Sub-Header */}
      <div className="bg-white border-b border-[#E5E4E0] px-3.5 py-2 flex items-center justify-between shrink-0">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-0.5 text-[11.5px] font-semibold uppercase tracking-wider text-[#1A1A1A] py-1 pr-1.5 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" /> Lùi
        </button>

        <div className="text-center">
          <h1 className="font-display text-[12.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] leading-none">
            SEESON CUSTOM STUDIO
          </h1>
          <p className="text-[9.5px] text-[#4A5240] mt-0.5 tracking-wider uppercase">
            Tự động lưu bản nháp
          </p>
        </div>

        <button
          type="button"
          onClick={handleReset}
          aria-label="Đặt lại thiết kế"
          className="w-7 h-7 rounded-[2px] border border-[#E5E4E0] bg-white flex items-center justify-center text-[#1A1A1A] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Pinned Compact Live Preview Stage */}
      <section className="bg-[#F2F1ED] px-3.5 py-2.5 border-b border-[#E5E4E0] shrink-0">
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-0.5 bg-white p-0.5 rounded-[2px] border border-[#E5E4E0]">
            {(
              [
                { id: 'front', label: 'Mặt trước' },
                { id: 'left', label: 'Càng trái' },
                { id: 'right', label: 'Càng phải' },
              ] as const
            ).map((ang) => (
              <button
                key={ang.id}
                type="button"
                onClick={() => setPreviewAngle(ang.id)}
                className={`px-2 py-1 rounded-[2px] text-[9.5px] font-semibold tracking-wider uppercase transition-colors whitespace-nowrap cursor-pointer ${
                  previewAngle === ang.id
                    ? 'bg-[#1A1A1A] text-white'
                    : 'text-[#6B6860]'
                }`}
              >
                {ang.label}
              </button>
            ))}
          </div>

          <span className="font-mono-nums text-[12px] font-semibold text-[#1A1A1A]">
            {formatVnd(totalPrice)}
          </span>
        </div>

        <div className="h-[120px] bg-white border border-[#E5E4E0] rounded-[2px] px-3 py-2 flex items-center justify-center relative overflow-hidden">
          <EyewearVisual
            frame={activeBaseFrame}
            viewMode={previewAngle === 'front' ? 'front' : 'side'}
            sideFocus={previewAngle === 'right' ? 'right' : 'left'}
            rotationDeg={previewAngle === 'front' ? rotationDeg : 0}
            lensTint={selectedLens.tintType}
            customConfig={design}
          />
        </div>

        {previewAngle === 'front' ? (
          <div className="mt-2 flex items-center gap-2">
            <span className="font-mono-nums text-[9.5px] text-[#6B6860]">360°</span>
            <input
              type="range"
              min={-35}
              max={35}
              value={rotationDeg}
              onChange={(e) => setRotationDeg(Number(e.target.value))}
              aria-label="Xoay mô hình kính"
              className="w-full accent-[#1A1A1A] h-1 cursor-pointer"
            />
            <span className="font-mono-nums text-[9.5px] text-[#6B6860] w-7 text-right">
              {rotationDeg}°
            </span>
          </div>
        ) : (
          <p className="mt-2 text-[10.5px] text-center font-medium text-[#6B6860] truncate">
            Cận cảnh {previewAngle === 'left' ? 'càng trái' : 'càng phải'}
            {activeTextValue.trim() ? ` · "${activeTextValue.trim()}"` : ''}
          </p>
        )}
      </section>

      {/* Scrollable Configurator Controls */}
      <div className="flex-1 overflow-y-auto no-scrollbar bg-white p-4 space-y-6">
            {/* STEP 1A: SHAPE */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A]">
                  1. Chọn dáng gọng (Shape)
                </h2>
                <span className="font-mono-nums text-[11px] text-[#6B6860]">
                  Gốc {formatVnd(activeBaseFrame.price)}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {SHAPES.map((shape) => {
                  const active = design.shape === shape;
                  return (
                    <button
                      key={shape}
                      type="button"
                      onClick={() => handleShapeSelect(shape)}
                      className={`py-2.5 px-2 rounded-[2px] text-[11px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                          : 'bg-[#F8F7F4] text-[#1A1A1A] border-[#E5E4E0] hover:border-[#1A1A1A]'
                      }`}
                    >
                      {shape}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 1B: MATERIAL */}
            <div>
              <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] mb-2.5">
                2. Chọn chất liệu gọng (Material)
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleMaterialSwitch('acetate')}
                  className={`p-3.5 rounded-[2px] border text-left transition-colors cursor-pointer ${
                    design.material === 'acetate'
                      ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                      : 'border-[#E5E4E0] bg-white hover:border-[#1A1A1A]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-semibold text-[#1A1A1A]">
                      Nhựa Acetate
                    </span>
                    {design.material === 'acetate' && (
                      <Check className="w-4 h-4 text-[#1A1A1A]" />
                    )}
                  </div>
                  <p className="text-[11px] text-[#6B6860] mt-1 leading-snug">
                    Màu tròng râm &amp; in/dập chữ tối đa 5 ký tự
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleMaterialSwitch('metal')}
                  className={`p-3.5 rounded-[2px] border text-left transition-colors cursor-pointer ${
                    design.material === 'metal'
                      ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                      : 'border-[#E5E4E0] bg-white hover:border-[#1A1A1A]/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[12.5px] font-semibold text-[#1A1A1A]">
                      Kim loại Titanium
                    </span>
                    {design.material === 'metal' && (
                      <Check className="w-4 h-4 text-[#1A1A1A]" />
                    )}
                  </div>
                  <p className="text-[11px] text-[#6B6860] mt-1 leading-snug">
                    Xi mạ mờ cao cấp &amp; khắc laser/đính chữ nổi
                  </p>
                </button>
              </div>
            </div>

            {/* BRANCH A: ACETATE */}
            {design.material === 'acetate' ? (
              <>
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A]">
                      3. Màu sắc Acetate
                    </h2>
                    <span className="text-[11px] font-medium text-[#6B6860]">
                      {design.frameColorName}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {ACETATE_COLORS.map((c) => {
                      const active = design.frameColorName === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() =>
                            setDesign((prev) => ({
                              ...prev,
                              frameColorName: c.name,
                              frameColorHex: c.hex,
                              frameSecondaryHex: c.secondaryHex,
                              frameFinish: c.finish,
                            }))
                          }
                          className={`p-2.5 rounded-[2px] border flex items-center gap-2 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                              : 'border-[#E5E4E0] bg-white hover:border-[#1A1A1A]/50'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-full border border-[#D1CFC9] shrink-0"
                            style={{
                              background: c.secondaryHex
                                ? `linear-gradient(135deg, ${c.hex} 45%, ${c.secondaryHex} 100%)`
                                : c.hex,
                            }}
                          />
                          <span className="text-[11px] font-medium text-[#1A1A1A] truncate">
                            {c.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Tinted Sunglass Lens Picker */}
                <div className="space-y-3 pt-4 border-t border-[#E5E4E0]">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-[#4A5240]" />
                      4. Màu nhuộm tròng kính râm
                    </h2>
                    <span className="font-mono-nums text-[11px] font-medium text-[#4A5240]">
                      {design.lensTintId === 'clear'
                        ? 'Miễn phí'
                        : `+${formatVnd(
                            CUSTOM_LENS_TINTS.find((t) => t.id === design.lensTintId)?.price || 0
                          )}`}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {CUSTOM_LENS_TINTS.map((tint) => {
                      const active = design.lensTintId === tint.id;
                      return (
                        <button
                          key={tint.id}
                          type="button"
                          onClick={() => {
                            setDesign((prev) => ({
                              ...prev,
                              lensTintId: tint.id,
                              lensTintName: tint.name,
                              lensTintHex: tint.hex,
                              lensTintSecondaryHex: tint.secondaryHex,
                              lensTintOpacity: tint.opacity,
                              lensTintIsMirror: tint.isMirror,
                            }));
                            setPreviewAngle('front');
                          }}
                          className={`p-2 rounded-[2px] border flex flex-col items-center gap-1.5 text-center transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                              : 'border-[#E5E4E0] bg-white hover:border-[#1A1A1A]/40'
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-[#D1CFC9]"
                            style={{
                              background: `linear-gradient(135deg, ${tint.hex} 20%, ${tint.secondaryHex} 100%)`,
                              opacity: tint.id === 'clear' ? 0.65 : 0.92,
                            }}
                          />
                          <span className="text-[10px] font-medium text-[#1A1A1A] leading-tight">
                            {tint.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Acetate Temple Text (Max 5 chars) */}
                <div className="space-y-3 pt-4 border-t border-[#E5E4E0]">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] flex items-center gap-1.5">
                      <Type className="w-3.5 h-3.5 text-[#4A5240]" />
                      5. In / Dập chữ lên càng nhựa
                    </h2>
                    <span className="font-mono-nums text-[11px] font-medium text-[#4A5240]">
                      {design.acetateText.trim()
                        ? `+${formatVnd(
                            (design.acetateTextStyle === 'embossed' ? 150000 : 100000) +
                              (design.textPlacement === 'both-temples' ? 50000 : 0)
                          )}`
                        : 'Tùy chọn'}
                    </span>
                  </div>

                  <div className="relative">
                    <input
                      type="text"
                      maxLength={5}
                      value={design.acetateText}
                      onChange={(e) => {
                        const val = e.target.value.slice(0, 5);
                        setDesign((prev) => ({ ...prev, acetateText: val }));
                        if (val.trim().length > 0 && previewAngle === 'front') {
                          setPreviewAngle(
                            design.textPlacement === 'right-temple' ? 'right' : 'left'
                          );
                        }
                      }}
                      placeholder="Nhập tên / ký tự riêng (tối đa 5 ký tự)"
                      className="w-full h-10 pl-3.5 pr-12 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] font-medium text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono-nums text-[10.5px] text-[#8C887F]">
                      {design.acetateText.length}/5
                    </span>
                  </div>

                  <div className="space-y-2.5 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-3.5">
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: 'printed', label: 'In sắc nét (+100.000₫)' },
                          { id: 'embossed', label: 'Dập nổi 3D (+150.000₫)' },
                        ] as const
                      ).map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() =>
                            setDesign((prev) => ({ ...prev, acetateTextStyle: st.id }))
                          }
                          className={`py-2 px-2 rounded-[2px] text-[10.5px] font-medium border cursor-pointer ${
                            design.acetateTextStyle === st.id
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#1A1A1A] border-[#E5E4E0]'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { id: 'modern-sans', label: 'Sans' },
                          { id: 'classic-serif', label: 'Serif' },
                          { id: 'script-cursive', label: 'Script' },
                        ] as { id: AcetateFontStyle; label: string }[]
                      ).map((f) => (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() =>
                            setDesign((prev) => ({ ...prev, acetateFont: f.id }))
                          }
                          className={`py-1.5 px-2 rounded-[2px] text-[10.5px] font-medium border cursor-pointer ${
                            design.acetateFont === f.id
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#1A1A1A] border-[#E5E4E0]'
                          }`}
                        >
                          {f.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-[#6B6860]">
                        Màu chữ: <strong className="text-[#1A1A1A]">{design.acetateTextColorName}</strong>
                      </span>
                      <div className="flex items-center gap-1.5">
                        {ACETATE_TEXT_COLORS.map((tc) => (
                          <button
                            key={tc.name}
                            type="button"
                            onClick={() =>
                              setDesign((prev) => ({
                                ...prev,
                                acetateTextColorName: tc.name,
                                acetateTextColorHex: tc.hex,
                              }))
                            }
                            aria-label={tc.name}
                            className={`w-5 h-5 rounded-full border cursor-pointer ${
                              design.acetateTextColorName === tc.name
                                ? 'ring-2 ring-offset-1 ring-[#1A1A1A] border-white'
                                : 'border-[#D1CFC9]'
                            }`}
                            style={{ backgroundColor: tc.hex }}
                          />
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {TEXT_PLACEMENTS.map((tp) => (
                        <button
                          key={tp.id}
                          type="button"
                          onClick={() => {
                            setDesign((prev) => ({ ...prev, textPlacement: tp.id }));
                            if (tp.id === 'left-temple') setPreviewAngle('left');
                            if (tp.id === 'right-temple') setPreviewAngle('right');
                          }}
                          className={`py-1.5 rounded-[2px] text-[10.5px] font-medium border cursor-pointer ${
                            design.textPlacement === tp.id
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#1A1A1A] border-[#E5E4E0]'
                          }`}
                        >
                          {tp.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* BRANCH B: TITANIUM / METAL */
              <>
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A]">
                      3. Màu xi mạ Titanium
                    </h2>
                    <span className="text-[11px] font-medium text-[#6B6860]">
                      {design.frameColorName}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {METAL_COLORS.map((mc) => {
                      const active = design.frameColorName === mc.name;
                      return (
                        <button
                          key={mc.name}
                          type="button"
                          onClick={() =>
                            setDesign((prev) => ({
                              ...prev,
                              frameColorName: mc.name,
                              frameColorHex: mc.hex,
                              frameSecondaryHex: mc.secondaryHex,
                              frameFinish: 'metal',
                            }))
                          }
                          className={`p-2.5 rounded-[2px] border flex items-center gap-2.5 text-left transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                              : 'border-[#E5E4E0] bg-white'
                          }`}
                        >
                          <span
                            className="w-5 h-5 rounded-full border border-[#D1CFC9] shrink-0"
                            style={{
                              background: `linear-gradient(135deg, ${mc.hex} 0%, ${
                                mc.secondaryHex || '#FFF'
                              } 50%, ${mc.hex} 100%)`,
                            }}
                          />
                          <span className="text-[11px] font-medium text-[#1A1A1A]">
                            {mc.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Tinted Sunglass Lens Picker for Titanium */}
                <div className="space-y-3 pt-4 border-t border-[#E5E4E0]">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] flex items-center gap-1.5">
                      <Sun className="w-3.5 h-3.5 text-[#4A5240]" />
                      4. Màu nhuộm tròng kính râm
                    </h2>
                    <span className="font-mono-nums text-[11px] font-medium text-[#4A5240]">
                      {design.lensTintId === 'clear'
                        ? 'Miễn phí'
                        : `+${formatVnd(
                            CUSTOM_LENS_TINTS.find((t) => t.id === design.lensTintId)?.price || 0
                          )}`}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {CUSTOM_LENS_TINTS.map((tint) => {
                      const active = design.lensTintId === tint.id;
                      return (
                        <button
                          key={tint.id}
                          type="button"
                          onClick={() => {
                            setDesign((prev) => ({
                              ...prev,
                              lensTintId: tint.id,
                              lensTintName: tint.name,
                              lensTintHex: tint.hex,
                              lensTintSecondaryHex: tint.secondaryHex,
                              lensTintOpacity: tint.opacity,
                              lensTintIsMirror: tint.isMirror,
                            }));
                            setPreviewAngle('front');
                          }}
                          className={`p-2 rounded-[2px] border flex flex-col items-center gap-1.5 text-center transition-colors cursor-pointer ${
                            active
                              ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                              : 'border-[#E5E4E0] bg-white hover:border-[#1A1A1A]/40'
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded-full border border-[#D1CFC9]"
                            style={{
                              background: `linear-gradient(135deg, ${tint.hex} 20%, ${tint.secondaryHex} 100%)`,
                              opacity: tint.id === 'clear' ? 0.65 : 0.92,
                            }}
                          />
                          <span className="text-[10px] font-medium text-[#1A1A1A] leading-tight">
                            {tint.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3 pt-4 border-t border-[#E5E4E0]">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] flex items-center gap-1.5">
                      <Gem className="w-3.5 h-3.5 text-[#4A5240]" />
                      5. Khắc laser / Đính chữ Titanium
                    </h2>
                    <span className="font-mono-nums text-[11px] font-medium text-[#4A5240]">
                      {design.metalText.trim()
                        ? `+${formatVnd(totalSurcharge)}`
                        : '+200.000₫ ~ 450.000₫'}
                    </span>
                  </div>
                  <p className="text-[11.5px] text-[#6B6860]">
                    Tối giản theo thẩm mỹ kim loại thanh mảnh: khắc laser mảnh hoặc đính chữ nổi dọc càng kính.
                  </p>

                  <div className="relative">
                    <input
                      type="text"
                      maxLength={5}
                      value={design.metalText}
                      onChange={(e) => {
                        const val = e.target.value.slice(0, 5);
                        setDesign((prev) => ({ ...prev, metalText: val }));
                        if (val.trim().length > 0 && previewAngle === 'front') {
                          setPreviewAngle(
                            design.textPlacement === 'right-temple' ? 'right' : 'left'
                          );
                        }
                      }}
                      placeholder="Nhập tên hoặc ký tự (tối đa 5 ký tự)"
                      className="w-full h-10 pl-3.5 pr-12 rounded-[2px] bg-[#F8F7F4] border border-[#E5E4E0] text-[12.5px] font-medium text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A]"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 font-mono-nums text-[10.5px] text-[#8C887F]">
                      {design.metalText.length}/5
                    </span>
                  </div>

                  <div className="space-y-3 bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-3.5">
                    <div className="grid grid-cols-2 gap-1.5">
                      {(
                        [
                          { id: 'laser-engraved', label: 'Khắc laser (+200.000₫)' },
                          { id: 'raised-3d', label: 'Chữ nổi kim loại (+250.000₫)' },
                        ] as { id: MetalLetterStyle; label: string }[]
                      ).map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          onClick={() =>
                            setDesign((prev) => ({ ...prev, metalLetterStyle: st.id }))
                          }
                          className={`py-2 px-2 rounded-[2px] text-[10.5px] font-medium border cursor-pointer ${
                            design.metalLetterStyle === st.id
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#1A1A1A] border-[#E5E4E0]'
                          }`}
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {METAL_TEXT_COLORS.map((mt) => {
                        const active = design.metalTextColorName === mt.name;
                        return (
                          <button
                            key={mt.name}
                            type="button"
                            onClick={() =>
                              setDesign((prev) => ({
                                ...prev,
                                metalTextColorName: mt.name,
                                metalTextColorHex: mt.hex,
                                metalIsCrystalGem: mt.isGem,
                              }))
                            }
                            className={`py-1.5 px-2 rounded-[2px] text-[10.5px] font-medium border flex items-center justify-center gap-1.5 cursor-pointer ${
                              active
                                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                                : 'bg-white text-[#1A1A1A] border-[#E5E4E0]'
                            }`}
                          >
                            <span
                              className="w-3 h-3 rounded-full border border-[#D1CFC9] shrink-0"
                              style={{ backgroundColor: mt.hex }}
                            />
                            <span className="truncate">{mt.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="grid grid-cols-3 gap-1.5">
                      {TEXT_PLACEMENTS.map((tp) => (
                        <button
                          key={tp.id}
                          type="button"
                          onClick={() => {
                            setDesign((prev) => ({ ...prev, textPlacement: tp.id }));
                            if (tp.id === 'left-temple') setPreviewAngle('left');
                            if (tp.id === 'right-temple') setPreviewAngle('right');
                          }}
                          className={`py-1.5 rounded-[2px] text-[10.5px] font-medium border cursor-pointer ${
                            design.textPlacement === tp.id
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white text-[#1A1A1A] border-[#E5E4E0]'
                          }`}
                        >
                          {tp.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* LENS PACKAGE PICKER */}
            <div className="pt-4 border-t border-[#E5E4E0]">
              <h2 className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] mb-2.5">
                Gói tròng kính đi kèm
              </h2>
              <div className="space-y-2">
                {LENS_PACKAGES.map((pkg) => {
                  const active = selectedLensId === pkg.id;
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedLensId(pkg.id)}
                      className={`w-full px-3.5 py-2.5 rounded-[2px] border flex items-center justify-between text-left cursor-pointer ${
                        active
                          ? 'border-[#1A1A1A] bg-[#F8F7F4]'
                          : 'border-[#E5E4E0] bg-white hover:border-[#1A1A1A]/50'
                      }`}
                    >
                      <div>
                        <p className="text-[12px] font-semibold text-[#1A1A1A]">{pkg.name}</p>
                        <p className="text-[10.5px] text-[#6B6860]">{pkg.subtitle}</p>
                      </div>
                      <span className="font-mono-nums text-[11.5px] font-semibold text-[#4A5240] shrink-0 ml-2">
                        {pkg.price === 0 ? 'Đi kèm' : `+${formatVnd(pkg.price)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* LIVE SURCHARGE SUMMARY */}
            {surchargeItems.length > 0 && (
              <div className="bg-[#F8F7F4] border border-[#E5E4E0] rounded-[2px] p-3.5 space-y-1.5 text-[12px]">
                <div className="flex justify-between font-semibold text-[#1A1A1A]">
                  <span>Gọng cơ bản ({activeBaseFrame.shape})</span>
                  <span className="font-mono-nums">{formatVnd(activeBaseFrame.price)}</span>
                </div>
                {surchargeItems.map((item) => (
                  <div key={item.label} className="flex justify-between text-[#6B6860]">
                    <span>+ {item.label}</span>
                    <span className="font-mono-nums font-semibold text-[#4A5240]">
                      +{formatVnd(item.amount)}
                    </span>
                  </div>
                ))}
                {selectedLens.price > 0 && (
                  <div className="flex justify-between text-[#6B6860]">
                    <span>+ {selectedLens.name}</span>
                    <span className="font-mono-nums font-semibold text-[#4A5240]">
                      +{formatVnd(selectedLens.price)}
                    </span>
                  </div>
                )}
              </div>
            )}
      </div>

      {/* Mobile Fixed Bottom Dock (always visible inside phone frame) */}
      <div className="shrink-0 bg-[#1A1A1A] text-[#F8F7F4] px-3.5 py-2.5 flex items-center gap-2 z-20 border-t border-[#2E2E2B]">
        <div className="min-w-0 mr-1">
          <p className="text-[9px] uppercase tracking-wider text-[#B8B4AC] leading-none">
            Tổng
          </p>
          <p className="font-mono-nums text-[14px] font-semibold mt-0.5">
            {formatVnd(totalPrice)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onTryOnCustom(design, activeBaseFrame.id)}
          className="flex-1 py-2.5 px-2 rounded-[2px] bg-[#F8F7F4] text-[#1A1A1A] text-[10.5px] font-semibold tracking-wider uppercase flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
        >
          <Camera className="w-3.5 h-3.5 shrink-0" />
          <span>Thử AR</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onAddCustomToCart(
              activeBaseFrame.id,
              selectedLensId,
              { type: 'Non-Prescription', odSphere: 0, osSphere: 0, pd: 63 },
              design
            )
          }
          className="py-2.5 px-3 rounded-[2px] bg-[#4A5240] text-white text-[10.5px] font-semibold tracking-wider uppercase flex items-center justify-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
          <span>Giỏ hàng</span>
        </button>
      </div>
    </div>
  );
};
