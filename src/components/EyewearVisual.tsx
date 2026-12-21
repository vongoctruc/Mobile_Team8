import React, { useId } from 'react';
import {
  AcetateFontStyle,
  ColorVariant,
  CustomDesignConfig,
  FrameProduct,
  FrameShape,
} from '../data/frames';

interface ArTemplesConfig {
  leftEnd: { x: number; y: number };
  rightEnd: { x: number; y: number };
  leftOpacity: number;
  rightOpacity: number;
}

interface EyewearVisualProps {
  frame: FrameProduct;
  colorIndex?: number;
  viewMode?: 'front' | 'side' | 'ar-overlay';
  sideFocus?: 'left' | 'right';
  rotationDeg?: number;
  lensTint?: 'clear' | 'bluelight' | 'transitions' | 'sun';
  customConfig?: CustomDesignConfig;
  arTemples?: ArTemplesConfig;
  isArTracked?: boolean;
  className?: string;
}

function getFontFamily(font: AcetateFontStyle): string {
  switch (font) {
    case 'classic-serif':
      return 'Georgia, "Times New Roman", serif';
    case 'script-cursive':
      return '"Brush Script MT", "Segoe Script", cursive, serif';
    case 'modern-sans':
    default:
      return '"Plus Jakarta Sans", "DM Sans", sans-serif';
  }
}

function getShapePaths(shape: FrameShape): {
  leftLens: string;
  rightLens: string;
  bridge: string;
  topBar?: string;
  leftRivet: { x: number; y: number };
  rightRivet: { x: number; y: number };
} {
  switch (shape) {
    case 'Square':
      return {
        leftLens: 'M 36 44 C 36 34, 44 30, 82 30 C 118 30, 126 36, 126 52 C 126 84, 118 102, 82 102 C 44 102, 36 86, 36 44 Z',
        rightLens: 'M 264 44 C 264 34, 256 30, 218 30 C 182 30, 174 36, 174 52 C 174 84, 182 102, 218 102 C 256 102, 264 86, 264 44 Z',
        bridge: 'M 124 46 Q 150 38 176 46 L 174 56 Q 150 47 126 56 Z',
        leftRivet: { x: 40, y: 40 },
        rightRivet: { x: 260, y: 40 },
      };
    case 'Rectangle':
      return {
        leftLens: 'M 34 48 C 34 38, 44 35, 82 35 C 116 35, 126 40, 126 54 C 126 78, 118 90, 82 90 C 44 90, 34 78, 34 48 Z',
        rightLens: 'M 266 48 C 266 38, 256 35, 218 35 C 184 35, 174 40, 174 54 C 174 78, 182 90, 218 90 C 256 90, 266 78, 266 48 Z',
        bridge: 'M 124 48 Q 150 41 176 48 L 174 57 Q 150 49 126 57 Z',
        leftRivet: { x: 38, y: 44 },
        rightRivet: { x: 262, y: 44 },
      };
    case 'Round':
      return {
        leftLens: 'M 82 28 C 110 28, 126 46, 126 68 C 126 90, 108 106, 82 106 C 54 106, 38 88, 38 68 C 38 46, 54 28, 82 28 Z',
        rightLens: 'M 218 28 C 246 28, 262 46, 262 68 C 262 90, 246 106, 218 106 C 192 106, 174 90, 174 68 C 174 46, 190 28, 218 28 Z',
        bridge: 'M 123 50 Q 150 38 177 50 L 174 58 Q 150 48 126 58 Z',
        leftRivet: { x: 41, y: 46 },
        rightRivet: { x: 259, y: 46 },
      };
    case 'Cat-Eye':
      return {
        leftLens: 'M 30 34 C 46 30, 96 32, 124 46 C 128 66, 118 98, 82 98 C 48 98, 36 74, 30 34 Z',
        rightLens: 'M 270 34 C 254 30, 204 32, 176 46 C 172 66, 182 98, 218 98 C 252 98, 264 74, 270 34 Z',
        bridge: 'M 122 47 Q 150 40 178 47 L 176 56 Q 150 48 124 56 Z',
        leftRivet: { x: 35, y: 37 },
        rightRivet: { x: 265, y: 37 },
      };
    case 'Oval':
      return {
        leftLens: 'M 82 32 C 110 32, 127 48, 127 66 C 127 86, 108 98, 82 98 C 54 98, 37 84, 37 66 C 37 48, 54 32, 82 32 Z',
        rightLens: 'M 218 32 C 246 32, 263 48, 263 66 C 263 84, 246 98, 218 98 C 192 98, 173 86, 173 66 C 173 48, 190 32, 218 32 Z',
        bridge: 'M 124 50 Q 150 42 176 50 L 174 57 Q 150 50 126 57 Z',
        leftRivet: { x: 40, y: 47 },
        rightRivet: { x: 260, y: 47 },
      };
    case 'Aviator':
      return {
        leftLens: 'M 36 38 C 60 32, 114 34, 126 48 C 128 74, 114 106, 80 106 C 46 106, 32 80, 36 38 Z',
        rightLens: 'M 264 38 C 240 32, 186 34, 174 48 C 172 74, 186 106, 220 106 C 254 106, 268 80, 264 38 Z',
        bridge: 'M 122 48 Q 150 43 178 48',
        topBar: 'M 72 32 Q 150 26 228 32',
        leftRivet: { x: 37, y: 42 },
        rightRivet: { x: 263, y: 42 },
      };
  }
}

export const EyewearVisual: React.FC<EyewearVisualProps> = ({
  frame,
  colorIndex = 0,
  viewMode = 'front',
  sideFocus = 'left',
  rotationDeg = 0,
  lensTint,
  customConfig,
  arTemples,
  isArTracked = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const color: ColorVariant = frame.colors[colorIndex] || frame.colors[0];
  const isCustom = Boolean(customConfig?.enabled);
  const photoUrl = color?.imageUrl || frame.imageUrl;

  // Render high-res cropped studio photo ONLY for un-customized standard front product display
  if (
    !isCustom &&
    viewMode === 'front' &&
    photoUrl &&
    lensTint !== 'transitions' &&
    lensTint !== 'sun'
  ) {
    return (
      <div
        className={`w-full h-full flex items-center justify-center overflow-hidden select-none ${className}`}
        style={{
          transform: `perspective(600px) rotateY(${rotationDeg}deg)`,
          transition: 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <img
          src={photoUrl}
          alt={`${frame.name} in ${color.name}`}
          className="max-w-full max-h-full object-contain drop-shadow-[0_3px_6px_rgba(15,23,42,0.08)]"
          draggable={false}
        />
      </div>
    );
  }

  const effectiveShape = isCustom && customConfig ? customConfig.shape : frame.shape;
  const effectiveHex = isCustom && customConfig ? customConfig.frameColorHex : color.hex;
  const effectiveSecondaryHex =
    isCustom && customConfig ? customConfig.frameSecondaryHex : color.secondaryHex;
  const effectiveFinish = isCustom && customConfig ? customConfig.frameFinish : color.finish;

  const effectiveTint =
    lensTint ||
    (frame.category === 'Sunglasses'
      ? 'sun'
      : frame.lifeUses.includes('Blue Light')
      ? 'bluelight'
      : 'clear');

  const isMetal = isCustom && customConfig
    ? customConfig.material === 'metal'
    : effectiveFinish === 'metal' || effectiveShape === 'Aviator';
  const isTortoise = effectiveFinish === 'tortoise';
  const isCrystal = effectiveFinish === 'crystal';
  const strokeWidth =
    viewMode === 'ar-overlay'
      ? isMetal
        ? 2.5
        : frame.id.includes('featherlite')
        ? 3.8
        : 5.6
      : isMetal
      ? 3.5
      : frame.id.includes('featherlite')
      ? 4.5
      : 8.5;

  const hasCustomLensTint =
    Boolean(isCustom && customConfig?.lensTintId && customConfig.lensTintId !== 'clear');

  const lensFill = hasCustomLensTint
    ? `url(#customTintLens-${uid})`
    : effectiveTint === 'sun'
    ? `url(#sunLens-${uid})`
    : effectiveTint === 'transitions'
    ? `url(#transLens-${uid})`
    : effectiveTint === 'bluelight'
    ? `url(#blueLens-${uid})`
    : `url(#clearLens-${uid})`;

  const frameStroke = isTortoise
    ? `url(#tortoise-${uid})`
    : isMetal
    ? `url(#metal-${uid})`
    : effectiveHex;

  const paths = getShapePaths(effectiveShape);

  const activeText =
    isCustom && customConfig
      ? (customConfig.material === 'acetate'
          ? customConfig.acetateText
          : customConfig.metalText
        )
          .trim()
          .slice(0, 5)
      : '';

  const showLeftText =
    Boolean(activeText) &&
    isCustom &&
    customConfig &&
    (customConfig.textPlacement === 'left-temple' || customConfig.textPlacement === 'both-temples');

  const showRightText =
    Boolean(activeText) &&
    isCustom &&
    customConfig &&
    (customConfig.textPlacement === 'right-temple' || customConfig.textPlacement === 'both-temples');

  // SIDE TEMPLE VIEW
  if (viewMode === 'side') {
    const isRightSide = sideFocus === 'right';
    const hasSideText = isRightSide ? showRightText : showLeftText;

    // Geometry coordinates flip horizontally for right vs left temple while text stays readable
    const lensOutline = isRightSide
      ? 'M 248 38 C 238 36, 230 46, 232 78 C 234 94, 244 98, 252 92 C 258 84, 258 44, 248 38 Z'
      : 'M 52 38 C 62 36, 70 46, 68 78 C 66 94, 56 98, 48 92 C 42 84, 42 44, 52 38 Z';

    const farTemplePath = isRightSide
      ? 'M 222 44 L 78 44 C 52 44, 40 54, 35 72'
      : 'M 78 44 L 222 44 C 248 44, 260 54, 265 72';

    const mainTemplePath = isRightSide
      ? 'M 235 44 L 74 42 C 46 42, 32 58, 26 84 C 24 92, 29 96, 34 92'
      : 'M 65 44 L 226 42 C 254 42, 268 58, 274 84 C 276 92, 271 96, 266 92';

    const hingeX = isRightSide ? 222 : 64;
    const textCenterX = isRightSide ? 136 : 164;

    return (
      <svg
        viewBox="0 0 300 135"
        className={`w-full h-full select-none ${className}`}
        aria-label={`${frame.name} ${sideFocus} temple view`}
      >
        <defs>
          <linearGradient id={`metalSide-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={effectiveHex} />
            <stop offset="50%" stopColor={effectiveSecondaryHex || '#FFFFFF'} stopOpacity="0.85" />
            <stop offset="100%" stopColor={effectiveHex} />
          </linearGradient>
          <pattern id={`tortSide-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill={effectiveHex} />
            <circle cx="6" cy="7" r="4.5" fill={effectiveSecondaryHex || '#D49242'} opacity="0.75" />
            <ellipse cx="17" cy="15" rx="6" ry="3.5" fill="#231208" opacity="0.6" />
          </pattern>
        </defs>

        <ellipse cx="150" cy="112" rx="112" ry="8" fill="#0F172A" opacity="0.09" />

        {/* Far temple shadow */}
        <path
          d={farTemplePath}
          fill="none"
          stroke={isTortoise ? `url(#tortSide-${uid})` : effectiveHex}
          strokeWidth={isMetal ? 3 : 6}
          strokeLinecap="round"
          opacity="0.28"
        />

        {/* Lens side profile */}
        <path
          d={lensOutline}
          fill={
            hasCustomLensTint && customConfig
              ? customConfig.lensTintHex
              : effectiveTint === 'sun'
              ? 'rgba(20, 28, 36, 0.72)'
              : 'rgba(254, 249, 195, 0.35)'
          }
          fillOpacity={hasCustomLensTint && customConfig ? customConfig.lensTintOpacity : 1}
          stroke={isTortoise ? `url(#tortSide-${uid})` : isMetal ? `url(#metalSide-${uid})` : effectiveHex}
          strokeWidth={isMetal ? 3.8 : 7}
          opacity={isCrystal ? 0.8 : 1}
        />

        {/* Primary Temple Arm */}
        <path
          d={mainTemplePath}
          fill="none"
          stroke={isTortoise ? `url(#tortSide-${uid})` : isMetal ? `url(#metalSide-${uid})` : effectiveHex}
          strokeWidth={isMetal ? 5.2 : 11.5}
          strokeLinecap="round"
          opacity={isCrystal ? 0.85 : 1}
        />

        {/* Metal plate accent for lettering */}
        {isMetal && hasSideText && (
          <rect
            x={textCenterX - 42}
            y="38.5"
            width="84"
            height="9"
            rx="4.5"
            fill={effectiveHex}
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="0.6"
          />
        )}

        {/* Metallic hinge pin */}
        <rect
          x={hingeX}
          y="40"
          width="12"
          height="6.5"
          rx="2"
          fill="#CBD5E1"
          stroke="#64748B"
          strokeWidth="0.6"
        />
        <circle cx={hingeX + 4} cy="43.2" r="1.3" fill="#475569" />

        {/* Temple Text / Metal Engraving */}
        {hasSideText && customConfig && (
          <g>
            {customConfig.material === 'acetate' ? (
              <>
                {customConfig.acetateTextStyle === 'embossed' && (
                  <text
                    x={textCenterX}
                    y="46.2"
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="800"
                    letterSpacing="1.2"
                    fontFamily={getFontFamily(customConfig.acetateFont)}
                    fill="rgba(0,0,0,0.45)"
                  >
                    {activeText}
                  </text>
                )}
                <text
                  x={textCenterX}
                  y="45.6"
                  textAnchor="middle"
                  fontSize="8.8"
                  fontWeight="800"
                  letterSpacing="1.2"
                  fontFamily={getFontFamily(customConfig.acetateFont)}
                  fill={customConfig.acetateTextColorHex}
                  stroke={
                    customConfig.acetateTextColorHex.toUpperCase() === '#FFFFFF'
                      ? 'rgba(15,23,42,0.25)'
                      : 'none'
                  }
                  strokeWidth="0.3"
                >
                  {activeText}
                </text>
              </>
            ) : (
              <>
                {customConfig.metalLetterStyle === 'raised-3d' && (
                  <text
                    x={textCenterX + 0.6}
                    y="46.3"
                    textAnchor="middle"
                    fontSize="8.2"
                    fontWeight="800"
                    letterSpacing="1.6"
                    fontFamily='"Plus Jakarta Sans", sans-serif'
                    fill="rgba(15,23,42,0.55)"
                  >
                    {activeText}
                  </text>
                )}
                <text
                  x={textCenterX}
                  y="45.7"
                  textAnchor="middle"
                  fontSize="8.2"
                  fontWeight={customConfig.metalLetterStyle === 'raised-3d' ? '800' : '600'}
                  letterSpacing="1.6"
                  fontFamily='"Plus Jakarta Sans", sans-serif'
                  fill={customConfig.metalTextColorHex}
                  opacity={customConfig.metalLetterStyle === 'laser-engraved' ? 0.88 : 1}
                >
                  {activeText}
                </text>
                {/* Crystal Gem Sparkle Accents */}
                {customConfig.metalIsCrystalGem && (
                  <g fill="#FFFFFF">
                    <circle cx={textCenterX - 34} cy="40.5" r="1.2" />
                    <circle cx={textCenterX} cy="39.8" r="1.3" />
                    <circle cx={textCenterX + 34} cy="40.5" r="1.2" />
                    <path d={`M ${textCenterX - 34} 38 L ${textCenterX - 33.4} 40 L ${textCenterX - 31.5} 40.5 L ${textCenterX - 33.4} 41 L ${textCenterX - 34} 43 L ${textCenterX - 34.6} 41 L ${textCenterX - 36.5} 40.5 L ${textCenterX - 34.6} 40 Z`} fill="#FEF08A" />
                    <path d={`M ${textCenterX + 34} 38 L ${textCenterX + 34.6} 40 L ${textCenterX + 36.5} 40.5 L ${textCenterX + 34.6} 41 L ${textCenterX + 34} 43 L ${textCenterX + 33.4} 41 L ${textCenterX + 31.5} 40.5 L ${textCenterX + 33.4} 40 Z`} fill="#FEF08A" />
                  </g>
                )}
              </>
            )}
          </g>
        )}
      </svg>
    );
  }

  // FRONT & AR-OVERLAY VIEW
  const scaleX = Math.max(0.76, Math.cos((rotationDeg * Math.PI) / 180));
  const skewY = (rotationDeg / 35) * 4;
  const templeShift = (rotationDeg / 35) * 28;

  const leftTempleEnd = arTemples?.leftEnd ?? { x: 14, y: 34 };
  const rightTempleEnd = arTemples?.rightEnd ?? { x: 286, y: 34 };
  const leftTempleOpacity = arTemples?.leftOpacity ?? (isCrystal ? 0.55 : 0.86);
  const rightTempleOpacity = arTemples?.rightOpacity ?? (isCrystal ? 0.55 : 0.86);

  const leftCtrlX = (paths.leftRivet.x + leftTempleEnd.x) * 0.5;
  const leftCtrlY = Math.min(paths.leftRivet.y, leftTempleEnd.y) - 4;
  const rightCtrlX = (paths.rightRivet.x + rightTempleEnd.x) * 0.5;
  const rightCtrlY = Math.min(paths.rightRivet.y, rightTempleEnd.y) - 4;

  return (
    <svg
      viewBox="0 0 300 135"
      className={`w-full h-full select-none ${viewMode === 'ar-overlay' ? 'overflow-visible' : ''} ${className}`}
      style={
        viewMode === 'ar-overlay' && isArTracked
          ? { overflow: 'visible' }
          : {
              transform: `perspective(600px) rotateY(${rotationDeg}deg)`,
              transition: 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
      }
      aria-label={`${frame.name} in ${isCustom && customConfig ? customConfig.frameColorName : color.name}`}
    >
      <defs>
        <filter id={`arShadow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="0" dy="2.8" stdDeviation="2.6" floodColor="#090D16" floodOpacity="0.34" />
        </filter>

        <clipPath id={`leftLensClip-${uid}`}>
          <path d={paths.leftLens} />
        </clipPath>
        <clipPath id={`rightLensClip-${uid}`}>
          <path d={paths.rightLens} />
        </clipPath>

        <linearGradient id={`lensGlare-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#E0F2FE" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>

        <linearGradient id={`rimBevel-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
          <stop offset="28%" stopColor="#FFFFFF" stopOpacity="0.08" />
          <stop offset="82%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.22" />
        </linearGradient>

        <linearGradient id={`clearLens-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={viewMode === 'ar-overlay' ? '0.10' : '0.42'} />
          <stop offset="50%" stopColor="#F8FAFC" stopOpacity={viewMode === 'ar-overlay' ? '0.02' : '0.14'} />
          <stop offset="100%" stopColor="#E2E8F0" stopOpacity={viewMode === 'ar-overlay' ? '0.07' : '0.20'} />
        </linearGradient>

        <linearGradient id={`blueLens-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DBEAFE" stopOpacity={viewMode === 'ar-overlay' ? '0.13' : '0.45'} />
          <stop offset="50%" stopColor="#ECFDF5" stopOpacity={viewMode === 'ar-overlay' ? '0.04' : '0.16'} />
          <stop offset="100%" stopColor="#93C5FD" stopOpacity={viewMode === 'ar-overlay' ? '0.10' : '0.28'} />
        </linearGradient>

        <linearGradient id={`transLens-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#1E293B" stopOpacity="0.34" />
        </linearGradient>

        <linearGradient id={`sunLens-${uid}`} x1="0" y1="0" x2="0.25" y2="1">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.84" />
          <stop offset="55%" stopColor="#1E293B" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#334155" stopOpacity="0.62" />
        </linearGradient>

        {customConfig && (
          <linearGradient id={`customTintLens-${uid}`} x1="0" y1="0" x2="0.25" y2="1">
            <stop
              offset="0%"
              stopColor={customConfig.lensTintHex}
              stopOpacity={customConfig.lensTintOpacity}
            />
            <stop
              offset="52%"
              stopColor={customConfig.lensTintSecondaryHex}
              stopOpacity={Math.max(0.25, customConfig.lensTintOpacity * 0.85)}
            />
            <stop
              offset="100%"
              stopColor={customConfig.lensTintIsMirror ? customConfig.lensTintHex : customConfig.lensTintSecondaryHex}
              stopOpacity={Math.max(0.18, customConfig.lensTintOpacity * (customConfig.lensTintIsMirror ? 0.95 : 0.62))}
            />
          </linearGradient>
        )}

        <linearGradient id={`metal-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={effectiveHex} />
          <stop offset="32%" stopColor={effectiveSecondaryHex || '#F8FAFC'} />
          <stop offset="68%" stopColor={effectiveHex} />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>

        <pattern id={`tortoise-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill={effectiveHex} />
          <circle cx="7" cy="8" r="5" fill={effectiveSecondaryHex || '#D49242'} opacity="0.85" />
          <ellipse cx="20" cy="18" rx="6.5" ry="4" fill="#2A1409" opacity="0.7" />
          <circle cx="22" cy="6" r="3" fill={effectiveSecondaryHex || '#E0A85B'} opacity="0.7" />
          <circle cx="9" cy="22" r="4" fill="#1C0D06" opacity="0.65" />
        </pattern>
      </defs>

      {viewMode !== 'ar-overlay' && (
        <ellipse cx="150" cy="118" rx="110" ry="7" fill="#0F172A" opacity="0.08" />
      )}

      {/* Angled Rear Temples (product preview) */}
      {viewMode !== 'ar-overlay' && (
        <g opacity={isCrystal ? 0.55 : 0.78} transform={`translate(${templeShift * 0.4}, ${skewY * 0.4})`}>
          <path
            d={`M ${34 - templeShift * 0.2} 42 L 62 28 C 72 24, 78 28, 80 32`}
            fill="none"
            stroke={frameStroke}
            strokeWidth={isMetal ? 2.6 : 5.5}
            strokeLinecap="round"
          />
          <path
            d={`M ${266 - templeShift * 0.2} 42 L 238 28 C 228 24, 222 28, 220 32`}
            fill="none"
            stroke={frameStroke}
            strokeWidth={isMetal ? 2.6 : 5.5}
            strokeLinecap="round"
          />
        </g>
      )}

      {/* 3D Tracked Receding Temple Arms (AR Try-On) */}
      {viewMode === 'ar-overlay' && (
        <g filter={`url(#arShadow-${uid})`}>
          <path
            d={`M ${paths.leftRivet.x - 1} ${paths.leftRivet.y} Q ${leftCtrlX} ${leftCtrlY} ${leftTempleEnd.x} ${leftTempleEnd.y}`}
            fill="none"
            stroke={frameStroke}
            strokeWidth={isMetal ? 2.1 : 3.8}
            strokeLinecap="round"
            opacity={leftTempleOpacity}
          />
          <path
            d={`M ${paths.leftRivet.x - 1} ${paths.leftRivet.y - 0.5} Q ${leftCtrlX} ${leftCtrlY - 0.5} ${leftTempleEnd.x} ${leftTempleEnd.y - 0.5}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity={leftTempleOpacity * 0.38}
          />
          <path
            d={`M ${paths.rightRivet.x + 1} ${paths.rightRivet.y} Q ${rightCtrlX} ${rightCtrlY} ${rightTempleEnd.x} ${rightTempleEnd.y}`}
            fill="none"
            stroke={frameStroke}
            strokeWidth={isMetal ? 2.1 : 3.8}
            strokeLinecap="round"
            opacity={rightTempleOpacity}
          />
          <path
            d={`M ${paths.rightRivet.x + 1} ${paths.rightRivet.y - 0.5} Q ${rightCtrlX} ${rightCtrlY - 0.5} ${rightTempleEnd.x} ${rightTempleEnd.y - 0.5}`}
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="0.7"
            strokeLinecap="round"
            opacity={rightTempleOpacity * 0.38}
          />
        </g>
      )}

      <g
        transform={`translate(${150 * (1 - scaleX)}, 0) scale(${scaleX}, 1)`}
        filter={viewMode === 'ar-overlay' ? `url(#arShadow-${uid})` : undefined}
      >
        <path d={paths.leftLens} fill={lensFill} />
        <path d={paths.rightLens} fill={lensFill} />

        {/* Clipped realistic optical window reflections */}
        <g clipPath={`url(#leftLensClip-${uid})`}>
          <path
            d="M 42 26 L 68 26 L 46 106 L 26 106 Z"
            fill={`url(#lensGlare-${uid})`}
            opacity={viewMode === 'ar-overlay' ? 0.55 : 0.85}
          />
          <path
            d="M 74 26 L 83 26 L 62 106 L 54 106 Z"
            fill="#FFFFFF"
            opacity={viewMode === 'ar-overlay' ? 0.12 : 0.2}
          />
        </g>
        <g clipPath={`url(#rightLensClip-${uid})`}>
          <path
            d="M 180 26 L 206 26 L 184 106 L 164 106 Z"
            fill={`url(#lensGlare-${uid})`}
            opacity={viewMode === 'ar-overlay' ? 0.55 : 0.85}
          />
          <path
            d="M 212 26 L 221 26 L 200 106 L 192 106 Z"
            fill="#FFFFFF"
            opacity={viewMode === 'ar-overlay' ? 0.12 : 0.2}
          />
        </g>

        {/* Subtle nose-pad arms & silicone pads */}
        {(isMetal || viewMode === 'ar-overlay') && (
          <g opacity={isMetal ? 0.88 : 0.55}>
            <path d="M 127 52 Q 130 56 131 58" fill="none" stroke="#94A3B8" strokeWidth="1" />
            <path d="M 173 52 Q 170 56 169 58" fill="none" stroke="#94A3B8" strokeWidth="1" />
            <ellipse cx="131.5" cy="60" rx="2.6" ry="4.8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="0.65" />
            <ellipse cx="168.5" cy="60" rx="2.6" ry="4.8" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="0.65" />
          </g>
        )}

        {/* Inner lens groove shadow */}
        <path
          d={paths.leftLens}
          fill="none"
          stroke="rgba(15, 23, 42, 0.28)"
          strokeWidth={strokeWidth + 1.2}
          strokeLinejoin="round"
        />
        <path
          d={paths.rightLens}
          fill="none"
          stroke="rgba(15, 23, 42, 0.28)"
          strokeWidth={strokeWidth + 1.2}
          strokeLinejoin="round"
        />

        {/* Primary sculpted rim body */}
        <path
          d={paths.leftLens}
          fill="none"
          stroke={frameStroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          opacity={isCrystal ? 0.80 : 1}
        />
        <path
          d={paths.rightLens}
          fill="none"
          stroke={frameStroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          opacity={isCrystal ? 0.80 : 1}
        />

        {/* 3D chamfered bevel highlight overlay */}
        <path
          d={paths.leftLens}
          fill="none"
          stroke={`url(#rimBevel-${uid})`}
          strokeWidth={Math.max(1.2, strokeWidth * 0.65)}
          strokeLinejoin="round"
        />
        <path
          d={paths.rightLens}
          fill="none"
          stroke={`url(#rimBevel-${uid})`}
          strokeWidth={Math.max(1.2, strokeWidth * 0.65)}
          strokeLinejoin="round"
        />

        {isCrystal && (
          <g opacity="0.55">
            <path d={paths.leftLens} fill="none" stroke="#FFFFFF" strokeWidth="1.0" />
            <path d={paths.rightLens} fill="none" stroke="#FFFFFF" strokeWidth="1.0" />
          </g>
        )}

        {paths.topBar && (
          <path
            d={paths.topBar}
            fill="none"
            stroke={frameStroke}
            strokeWidth={viewMode === 'ar-overlay' ? 2.4 : isMetal ? 3 : 5}
            strokeLinecap="round"
          />
        )}

        {isMetal ? (
          <path
            d={paths.bridge}
            fill="none"
            stroke={frameStroke}
            strokeWidth={viewMode === 'ar-overlay' ? 2.4 : 3.2}
            strokeLinecap="round"
          />
        ) : (
          <>
            <path
              d={paths.bridge}
              fill={frameStroke}
              opacity={isCrystal ? 0.80 : 1}
            />
            <path
              d={paths.bridge}
              fill={`url(#rimBevel-${uid})`}
              opacity="0.7"
            />
          </>
        )}

        {/* Metallic Hinge End-Pieces & Twin Rivets */}
        <rect
          x={paths.leftRivet.x - 4.2}
          y={paths.leftRivet.y - 2}
          width="5.5"
          height="3.4"
          rx="1"
          fill="#E2E8F0"
          stroke="#64748B"
          strokeWidth="0.4"
        />
        <rect
          x={paths.rightRivet.x - 1.3}
          y={paths.rightRivet.y - 2}
          width="5.5"
          height="3.4"
          rx="1"
          fill="#E2E8F0"
          stroke="#64748B"
          strokeWidth="0.4"
        />
        <circle
          cx={paths.leftRivet.x}
          cy={paths.leftRivet.y}
          r={isMetal ? 1.1 : 1.5}
          fill="#F8FAFC"
          stroke="#475569"
          strokeWidth="0.45"
        />
        <circle
          cx={paths.rightRivet.x}
          cy={paths.rightRivet.y}
          r={isMetal ? 1.1 : 1.5}
          fill="#F8FAFC"
          stroke="#475569"
          strokeWidth="0.45"
        />

        {/* Custom Temple Text Badge Callout visible on outer shoulder in Front View */}
        {isCustom && customConfig && showLeftText && (
          <g transform={`translate(${paths.leftRivet.x - 10}, ${paths.leftRivet.y + 18})`}>
            <rect
              x="-16"
              y="-6"
              width="34"
              height="11"
              rx="1.5"
              fill={customConfig.material === 'metal' ? effectiveHex : '#1A1A1A'}
              stroke={customConfig.material === 'metal' ? '#FFFFFF' : '#C5B9A5'}
              strokeWidth="0.7"
              opacity="0.94"
            />
            <text
              x="1"
              y="1.5"
              textAnchor="middle"
              fontSize="5.4"
              fontWeight="700"
              letterSpacing="0.5"
              fill={
                customConfig.material === 'metal'
                  ? customConfig.metalTextColorHex
                  : customConfig.acetateTextColorHex
              }
            >
              {activeText.slice(0, 5)}
            </text>
          </g>
        )}
        {isCustom && customConfig && showRightText && (
          <g transform={`translate(${paths.rightRivet.x + 10}, ${paths.rightRivet.y + 18})`}>
            <rect
              x="-18"
              y="-6"
              width="34"
              height="11"
              rx="1.5"
              fill={customConfig.material === 'metal' ? effectiveHex : '#1A1A1A'}
              stroke={customConfig.material === 'metal' ? '#FFFFFF' : '#C5B9A5'}
              strokeWidth="0.7"
              opacity="0.94"
            />
            <text
              x="-1"
              y="1.5"
              textAnchor="middle"
              fontSize="5.4"
              fontWeight="700"
              letterSpacing="0.5"
              fill={
                customConfig.material === 'metal'
                  ? customConfig.metalTextColorHex
                  : customConfig.acetateTextColorHex
              }
            >
              {activeText.slice(0, 5)}
            </text>
          </g>
        )}
      </g>
    </svg>
  );
};
