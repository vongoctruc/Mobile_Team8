import React, { useState } from 'react';
import { Heart, Camera, Trash2, Lock } from 'lucide-react';
import { FrameProduct, MyLookPhoto } from '../data/frames';
import { EyewearVisual } from './EyewearVisual';

interface FavoritesScreenProps {
  frames: FrameProduct[];
  favorites: string[];
  myLooks: MyLookPhoto[];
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
  selectedColors,
  isSignedIn,
  onToggleFavorite,
  onOpenProduct,
  onOpenTryOn,
  onDeleteLook,
  onOpenSignIn,
}) => {
  const [subTab, setSubTab] = useState<'Favorites' | 'My Look'>('Favorites');

  const favFrames = frames.filter((f) => favorites.includes(f.id));
  const recommended = frames.filter((f) => !favorites.includes(f.id)).slice(0, 4);

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white">
      {/* Top Sub-Tab Switcher */}
      <header className="px-4 pt-3 pb-0 border-b border-slate-200 shrink-0">
        <h1 className="font-display text-[18px] font-extrabold text-[#111827] mb-2">
          Saved Styles
        </h1>
        <div className="grid grid-cols-2">
          {(['Favorites', 'My Look'] as const).map((tab) => {
            const active = subTab === tab;
            const count = tab === 'Favorites' ? favFrames.length : myLooks.length;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setSubTab(tab)}
                className={`py-2.5 text-[13px] font-bold relative transition-colors cursor-pointer ${
                  active ? 'text-[#B45309]' : 'text-slate-500'
                }`}
              >
                {tab} ({count})
                {active && (
                  <span className="absolute bottom-0 left-4 right-4 h-[2.5px] bg-[#EAB308] rounded-t-full" />
                )}
              </button>
            );
          })}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-5">
        {subTab === 'Favorites' ? (
          <>
            {/* Sign-in sync callout if Guest */}
            {!isSignedIn && (
              <div className="bg-[#FEF9C3]/75 border border-[#FDE047] rounded-2xl p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4 text-[#B45309]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[12.5px] font-bold text-[#111827]">
                      Sign in to sync favorites
                    </p>
                    <p className="text-[11px] text-slate-600 truncate">
                      Keep saved frames across web &amp; app
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="px-3.5 py-1.5 rounded-full bg-[#111827] text-white text-[11.5px] font-bold shrink-0 cursor-pointer"
                >
                  Sign In
                </button>
              </div>
            )}

            {/* Favorited Frames Grid */}
            {favFrames.length === 0 ? (
              <div className="bg-[#F6F7F9] rounded-2xl p-6 text-center">
                <Heart className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                <p className="text-[14px] font-bold text-[#111827]">No favorites yet</p>
                <p className="text-[12px] text-slate-500 mt-1">
                  Tap the heart icon on any frame to save it here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                {favFrames.map((frame) => {
                  const cIdx = selectedColors[frame.id] || 0;
                  return (
                    <div
                      key={frame.id}
                      className="bg-[#F6F7F9] rounded-2xl p-2.5 flex flex-col justify-between"
                    >
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(frame.id)}
                          aria-label={`Remove ${frame.name} from favorites`}
                          className="p-1 cursor-pointer"
                        >
                          <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="bg-white rounded-xl h-[82px] p-2 flex items-center justify-center cursor-pointer"
                      >
                        <EyewearVisual frame={frame} colorIndex={cIdx} />
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(frame.id)}
                        className="mt-2 text-left cursor-pointer"
                      >
                        <p className="text-[12.5px] font-bold text-[#111827] truncate">
                          {frame.name}
                        </p>
                        <p className="text-[12.5px] font-extrabold text-[#111827] tabular-nums">
                          ${frame.price.toFixed(2)}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenTryOn(frame.id)}
                        className="mt-2 w-full py-1.5 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-[#111827] flex items-center justify-center gap-1 hover:bg-[#FEF9C3] cursor-pointer"
                      >
                        <Camera className="w-3 h-3" /> Try On
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            {/* You Might Also Like */}
            <div>
              <h2 className="font-display text-[14.5px] font-extrabold text-[#111827] mb-3">
                You might also like
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {recommended.map((frame) => (
                  <div
                    key={frame.id}
                    className="bg-[#F6F7F9] rounded-2xl p-2.5 flex flex-col justify-between"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold text-[#B45309]">
                        {frame.badge || frame.shape}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(frame.id)}
                        aria-label={`Favorite ${frame.name}`}
                        className="p-1 cursor-pointer"
                      >
                        <Heart className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(frame.id)}
                      className="bg-white rounded-xl h-[76px] p-2 flex items-center justify-center cursor-pointer"
                    >
                      <EyewearVisual frame={frame} colorIndex={0} />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(frame.id)}
                      className="mt-2 text-left cursor-pointer"
                    >
                      <p className="text-[12px] font-bold text-[#111827] truncate">{frame.name}</p>
                      <p className="text-[12px] font-extrabold text-[#111827] tabular-nums">
                        ${frame.price.toFixed(2)}
                      </p>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          /* MY LOOK TAB */
          <div className="space-y-3">
            {myLooks.length === 0 ? (
              <div className="bg-[#F6F7F9] rounded-2xl p-6 text-center">
                <Camera className="w-8 h-8 text-[#B45309] mx-auto mb-2" />
                <p className="text-[14px] font-bold text-[#111827]">No AR snapshots yet</p>
                <p className="text-[12px] text-slate-500 mt-1">
                  Snap a photo in Virtual Try-On to compare frames side by side.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenTryOn()}
                  className="mt-4 px-5 py-2 rounded-full bg-[#111827] text-white text-[12px] font-bold cursor-pointer"
                >
                  Open Virtual Try-On
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-3.5">
                {myLooks.map((look) => {
                  const frame = frames.find((f) => f.id === look.frameId) || frames[0];
                  return (
                    <div
                      key={look.id}
                      className="bg-[#F6F7F9] rounded-2xl overflow-hidden border border-slate-200"
                    >
                      <div className="relative h-[220px] bg-slate-900">
                        <img
                          src={look.imageDataUrl}
                          alt={`My Look with ${frame.name}`}
                          className="w-full h-full object-cover object-top"
                        />
                        <button
                          type="button"
                          onClick={() => onDeleteLook(look.id)}
                          aria-label="Delete snapshot"
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <div className="absolute bottom-2.5 left-2.5 bg-black/65 backdrop-blur-xs text-white px-2.5 py-1 rounded-full text-[10.5px] font-semibold">
                          {look.capturedAt}
                          {look.pdMeasured ? ` · PD ${look.pdMeasured} mm` : ''}
                        </div>
                      </div>
                      <div className="p-3 flex items-center justify-between gap-2 bg-white">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-12 h-8 bg-[#F6F7F9] rounded-lg p-1 shrink-0">
                            <EyewearVisual frame={frame} colorIndex={look.colorIndex} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-[12.5px] font-bold text-[#111827] truncate">
                              {frame.name}
                            </p>
                            <p className="text-[12px] font-extrabold text-[#B45309] tabular-nums">
                              ${frame.price.toFixed(2)}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(frame.id)}
                          className="px-4 py-1.5 rounded-full bg-[#111827] text-white text-[11.5px] font-bold shrink-0 cursor-pointer"
                        >
                          Shop Frame
                        </button>
                      </div>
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
