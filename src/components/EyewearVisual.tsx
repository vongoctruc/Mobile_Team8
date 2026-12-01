import React, { useId } from 'react';
import { ColorVariant, FrameProduct, FrameShape } from '../data/frames';

interface EyewearVisualProps {
  frame: FrameProduct;
  colorIndex?: number;
  viewMode?: 'front' | 'side' | 'ar-overlay';
  rotationDeg?: number;
  lensTint?: 'clear' | 'bluelight' | 'transitions' | 'sun';
  className?: string;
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
  rotationDeg = 0,
  lensTint,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const color: ColorVariant = frame.colors[colorIndex] || frame.colors[0];
  const photoUrl = color?.imageUrl || frame.imageUrl;

  // Render high-res cropped studio photo for standard front product display
  if (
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

  const effectiveTint =
    lensTint || (frame.category === 'Sunglasses' ? 'sun' : frame.lifeUses.includes('Blue Light') ? 'bluelight' : 'clear');

  const isMetal = color.finish === 'metal' || frame.shape === 'Aviator';
  const isTortoise = color.finish === 'tortoise';
  const isCrystal = color.finish === 'crystal';
  const strokeWidth = isMetal ? 3.5 : frame.id.includes('featherlite') ? 4.5 : 8.5;

  const lensFill =
    effectiveTint === 'sun'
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
    : color.hex;

  const paths = getShapePaths(frame.shape);

  if (viewMode === 'side') {
    return (
      <svg
        viewBox="0 0 300 135"
        className={`w-full h-full select-none ${className}`}
        aria-label={`${frame.name} side view`}
      >
        <defs>
          <linearGradient id={`metalSide-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={color.hex} />
            <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor={color.hex} />
          </linearGradient>
          <pattern id={`tortSide-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <rect width="24" height="24" fill={color.hex} />
            <circle cx="6" cy="7" r="4.5" fill={color.secondaryHex || '#D49242'} opacity="0.75" />
            <ellipse cx="17" cy="15" rx="6" ry="3.5" fill="#231208" opacity="0.6" />
          </pattern>
        </defs>

        <ellipse cx="152" cy="112" rx="112" ry="8" fill="#0F172A" opacity="0.09" />

        <path
          d="M 78 44 L 222 44 C 248 44, 260 54, 265 72"
          fill="none"
          stroke={isTortoise ? `url(#tortSide-${uid})` : color.hex}
          strokeWidth={isMetal ? 3 : 6}
          strokeLinecap="round"
          opacity="0.35"
        />

        <path
          d="M 52 38 C 62 36, 70 46, 68 78 C 66 94, 56 98, 48 92 C 42 84, 42 44, 52 38 Z"
          fill={effectiveTint === 'sun' ? 'rgba(20, 28, 36, 0.72)' : 'rgba(254, 249, 195, 0.35)'}
          stroke={isTortoise ? `url(#tortSide-${uid})` : isMetal ? `url(#metalSide-${uid})` : color.hex}
          strokeWidth={isMetal ? 4 : 7}
          opacity={isCrystal ? 0.8 : 1}
        />

        <path
          d="M 65 44 L 226 42 C 254 42, 268 58, 274 84 C 276 92, 271 96, 266 92"
          fill="none"
          stroke={isTortoise ? `url(#tortSide-${uid})` : isMetal ? `url(#metalSide-${uid})` : color.hex}
          strokeWidth={isMetal ? 4.2 : 9.5}
          strokeLinecap="round"
          opacity={isCrystal ? 0.82 : 1}
        />

        <rect x="64" y="40" width="12" height="7" rx="2" fill="#CBD5E1" stroke="#64748B" strokeWidth="0.6" />
        <circle cx="68" cy="43.5" r="1.4" fill="#475569" />
      </svg>
    );
  }

  const scaleX = Math.max(0.76, Math.cos((rotationDeg * Math.PI) / 180));
  const skewY = (rotationDeg / 35) * 4;
  const templeShift = (rotationDeg / 35) * 28;

  return (
    <svg
      viewBox="0 0 300 135"
      className={`w-full h-full select-none ${className}`}
      style={{
        transform: `perspective(600px) rotateY(${rotationDeg}deg)`,
        transition: 'transform 120ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      aria-label={`${frame.name} in ${color.name}`}
    >
      <defs>
        <linearGradient id={`clearLens-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity={viewMode === 'ar-overlay' ? '0.18' : '0.45'} />
          <stop offset="45%" stopColor="#FEFCE8" stopOpacity={viewMode === 'ar-overlay' ? '0.06' : '0.18'} />
          <stop offset="100%" stopColor="#FEF08A" stopOpacity={viewMode === 'ar-overlay' ? '0.12' : '0.24'} />
        </linearGradient>

        <linearGradient id={`blueLens-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DBEAFE" stopOpacity={viewMode === 'ar-overlay' ? '0.22' : '0.48'} />
          <stop offset="50%" stopColor="#FEF9C3" stopOpacity={viewMode === 'ar-overlay' ? '0.10' : '0.22'} />
          <stop offset="100%" stopColor="#93C5FD" stopOpacity={viewMode === 'ar-overlay' ? '0.18' : '0.32'} />
        </linearGradient>

        <linearGradient id={`transLens-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#334155" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#1E293B" stopOpacity="0.34" />
        </linearGradient>

        <linearGradient id={`sunLens-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#1E293B" stopOpacity="0.68" />
        </linearGradient>

        <linearGradient id={`metal-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={color.hex} />
          <stop offset="35%" stopColor="#F8FAFC" />
          <stop offset="65%" stopColor={color.hex} />
          <stop offset="100%" stopColor="#1E293B" />
        </linearGradient>

        <pattern id={`tortoise-${uid}`} width="28" height="28" patternUnits="userSpaceOnUse">
          <rect width="28" height="28" fill={color.hex} />
          <circle cx="7" cy="8" r="5" fill={color.secondaryHex || '#D49242'} opacity="0.85" />
          <ellipse cx="20" cy="18" rx="6.5" ry="4" fill="#2A1409" opacity="0.7" />
          <circle cx="22" cy="6" r="3" fill={color.secondaryHex || '#E0A85B'} opacity="0.7" />
          <circle cx="9" cy="22" r="4" fill="#1C0D06" opacity="0.65" />
        </pattern>
      </defs>

      {viewMode !== 'ar-overlay' && (
        <ellipse cx="150" cy="118" rx="110" ry="7" fill="#0F172A" opacity="0.08" />
      )}

      {viewMode !== 'ar-overlay' && (
        <g opacity={isCrystal ? 0.55 : 0.72} transform={`translate(${templeShift * 0.4}, ${skewY * 0.4})`}>
          <path
            d={`M ${34 - templeShift * 0.2} 42 L 62 30 C 72 26, 78 30, 80 34`}
            fill="none"
            stroke={frameStroke}
            strokeWidth={isMetal ? 2.5 : 4.5}
            strokeLinecap="round"
          />
          <path
            d={`M ${266 - templeShift * 0.2} 42 L 238 30 C 228 26, 222 30, 220 34`}
            fill="none"
            stroke={frameStroke}
            strokeWidth={isMetal ? 2.5 : 4.5}
            strokeLinecap="round"
          />
        </g>
      )}

      <g transform={`translate(${150 * (1 - scaleX)}, 0) scale(${scaleX}, 1)`}>
        <path d={paths.leftLens} fill={lensFill} />
        <path d={paths.rightLens} fill={lensFill} />

        <path
          d="M 52 38 L 70 38 L 54 88 L 44 88 Z"
          fill="#FFFFFF"
          opacity={viewMode === 'ar-overlay' ? 0.16 : 0.3}
        />
        <path
          d="M 190 38 L 208 38 L 192 88 L 182 88 Z"
          fill="#FFFFFF"
          opacity={viewMode === 'ar-overlay' ? 0.16 : 0.3}
        />

        {isMetal && (
          <g opacity="0.85">
            <ellipse cx="131" cy="59" rx="3" ry="5.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
            <ellipse cx="169" cy="59" rx="3" ry="5.5" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="0.8" />
          </g>
        )}

        <path
          d={paths.leftLens}
          fill="none"
          stroke={frameStroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          opacity={isCrystal ? 0.85 : 1}
        />
        <path
          d={paths.rightLens}
          fill="none"
          stroke={frameStroke}
          strokeWidth={strokeWidth}
          strokeLinejoin="round"
          opacity={isCrystal ? 0.85 : 1}
        />

        {isCrystal && (
          <g opacity="0.55">
            <path d={paths.leftLens} fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
            <path d={paths.rightLens} fill="none" stroke="#FFFFFF" strokeWidth="1.4" />
          </g>
        )}

        {paths.topBar && (
          <path
            d={paths.topBar}
            fill="none"
            stroke={frameStroke}
            strokeWidth={isMetal ? 3 : 5}
            strokeLinecap="round"
          />
        )}

        {isMetal ? (
          <path
            d={paths.bridge}
            fill="none"
            stroke={frameStroke}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        ) : (
          <path
            d={paths.bridge}
            fill={frameStroke}
            opacity={isCrystal ? 0.85 : 1}
          />
        )}

        <circle cx={paths.leftRivet.x} cy={paths.leftRivet.y} r={isMetal ? 1.5 : 2.1} fill="#E2E8F0" />
        <circle cx={paths.rightRivet.x} cy={paths.rightRivet.y} r={isMetal ? 1.5 : 2.1} fill="#E2E8F0" />
      </g>
    </svg>
  );
};
