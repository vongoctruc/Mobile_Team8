import React, { useState } from 'react';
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
} from 'lucide-react';

interface ProfileScreenProps {
  user: { name: string; email: string } | null;
  region: string;
  onChangeRegion: (region: string) => void;
  onOpenSignIn: () => void;
  onSignOut: () => void;
}

type UtilityModal = null | 'region' | 'share' | 'rate' | 'track' | 'privacy';

const REGIONS = [
  { label: 'USA site', lang: 'English (USD)' },
  { label: 'Canada site', lang: 'English / Français (CAD)' },
  { label: 'UK site', lang: 'English (GBP)' },
  { label: 'Vietnam site', lang: 'Tiếng Việt / English' },
];

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  region,
  onChangeRegion,
  onOpenSignIn,
  onSignOut,
}) => {
  const [modal, setModal] = useState<UtilityModal>(null);
  const [appRating, setAppRating] = useState(5);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [orderLookup, setOrderLookup] = useState('ORD-849201');
  const [orderResult, setOrderResult] = useState<string | null>(null);
  const [privacyPrefs, setPrivacyPrefs] = useState({
    essential: true,
    analytics: true,
    personalizedFrames: false,
  });
  const [copiedShare, setCopiedShare] = useState(false);

  const utilities: {
    id: Exclude<UtilityModal, null>;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'share', label: 'Share the App', icon: Share2 },
    { id: 'region', label: 'Region & Language', icon: Globe },
    { id: 'rate', label: 'Rate the App', icon: Star },
    { id: 'track', label: 'Track Guest Order', icon: PackageSearch },
    { id: 'privacy', label: 'Privacy Preferences', icon: ShieldCheck },
  ];

  return (
    <div className="flex-1 flex flex-col min-h-0 bg-white relative">
      {/* Top Bar */}
      <header className="px-4 py-3 border-b border-slate-200 flex items-center justify-between shrink-0">
        <span className="font-display text-[17px] font-extrabold text-[#111827]">
          {user ? user.name : 'Guest'}
        </span>
        <button
          type="button"
          onClick={() => setModal('region')}
          className="text-[12px] font-bold text-[#B45309] flex items-center gap-0.5 cursor-pointer"
        >
          {region} <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar p-4 flex flex-col justify-between">
        <div className="space-y-5">
          {/* Account Card */}
          <div className="bg-[#F6F7F9] rounded-2xl p-5 text-center">
            <div className="w-12 h-12 rounded-full bg-[#FEF9C3] border border-[#FDE047] flex items-center justify-center mx-auto mb-3 shadow-2xs">
              <Lock className="w-5 h-5 text-[#B45309]" />
            </div>

            {user ? (
              <>
                <h2 className="font-display text-[16px] font-extrabold text-[#111827]">
                  Welcome back, {user.name}
                </h2>
                <p className="text-[12px] text-slate-500 mt-0.5">{user.email}</p>
                <p className="text-[11.5px] font-semibold text-[#15803D] mt-2">
                  Saved Prescriptions &amp; Favorites synced
                </p>
                <button
                  type="button"
                  onClick={onSignOut}
                  className="mt-4 px-5 py-2 rounded-full border border-slate-300 bg-white text-[#111827] text-[12px] font-bold inline-flex items-center gap-1.5 hover:bg-slate-100 cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </>
            ) : (
              <>
                <h2 className="font-display text-[16px] font-extrabold text-[#111827]">
                  Your Account
                </h2>
                <p className="text-[12px] text-slate-500 mt-1 max-w-[250px] mx-auto">
                  Save prescriptions, track orders, and sync your Virtual Try-On looks securely.
                </p>
                <button
                  type="button"
                  onClick={onOpenSignIn}
                  className="mt-4 w-full py-2.5 rounded-full bg-[#111827] hover:bg-slate-800 text-white text-[13px] font-bold active:scale-[0.98] transition-all cursor-pointer"
                >
                  Sign In / Sign Up
                </button>
              </>
            )}
          </div>

          {/* 3-Column Utility Grid */}
          <div>
            <h3 className="text-[12px] font-extrabold tracking-wider text-slate-500 uppercase mb-3">
              App &amp; Support
            </h3>
            <div className="grid grid-cols-3 gap-2.5">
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
                    className="bg-[#F6F7F9] hover:bg-[#edf0f4] active:scale-[0.98] transition-all rounded-2xl p-3 flex flex-col items-center text-center gap-2 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#FEF9C3] flex items-center justify-center shadow-2xs">
                      <Icon className="w-4 h-4 text-[#B45309]" />
                    </div>
                    <span className="text-[11px] font-bold text-[#111827] leading-tight">
                      {util.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Version Footer */}
        <div className="pt-8 pb-2 text-center">
          <p className="font-mono-nums text-[11px] text-slate-400">
            V7.13.1 build(201902)
          </p>
        </div>
      </div>

      {/* Interactive Utility Sheets */}
      {modal && (
        <div className="absolute inset-0 z-40 bg-black/50 backdrop-blur-xs flex items-end">
          <div className="w-full bg-white rounded-t-3xl p-4 pb-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-[15px] font-extrabold text-[#111827]">
                {modal === 'region' && 'Region & Language'}
                {modal === 'share' && 'Share the App'}
                {modal === 'rate' && 'Rate the App'}
                {modal === 'track' && 'Track Guest Order'}
                {modal === 'privacy' && 'Privacy Preferences'}
              </h3>
              <button
                type="button"
                onClick={() => setModal(null)}
                className="w-8 h-8 rounded-full bg-[#F6F7F9] flex items-center justify-center cursor-pointer"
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
                    className={`w-full p-3 rounded-2xl border flex items-center justify-between text-left cursor-pointer ${
                      region === r.label
                        ? 'border-[#EAB308] bg-[#FEF9C3]/60'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <div>
                      <p className="text-[13px] font-bold text-[#111827]">{r.label}</p>
                      <p className="text-[11px] text-slate-500">{r.lang}</p>
                    </div>
                    {region === r.label && <Check className="w-4 h-4 text-[#B45309]" />}
                  </button>
                ))}
              </div>
            )}

            {modal === 'share' && (
              <div className="space-y-3 text-center">
                <p className="text-[12.5px] text-slate-600">
                  Give friends $5 off their first pair of prescription eyewear starting at $6.95.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (navigator.clipboard) {
                      navigator.clipboard.writeText(window.location.href).catch(() => {});
                    }
                    setCopiedShare(true);
                  }}
                  className="w-full py-2.5 rounded-full bg-[#111827] text-white text-[13px] font-bold cursor-pointer"
                >
                  {copiedShare ? 'Referral Link Copied!' : 'Copy Referral Link'}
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
                        className={`w-7 h-7 ${
                          s <= appRating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {ratingSubmitted ? (
                  <p className="text-[12.5px] font-bold text-[#15803D]">
                    Thank you for your {appRating}-star feedback!
                  </p>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRatingSubmitted(true)}
                    className="w-full py-2.5 rounded-full bg-[#FACC15] text-[#111827] text-[13px] font-extrabold cursor-pointer"
                  >
                    Submit Rating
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
                  placeholder="Enter Order # (e.g. ORD-849201)"
                  className="w-full h-10 px-3.5 rounded-xl bg-[#F6F7F9] border border-slate-200 text-[13px] font-mono-nums"
                />
                <button
                  type="button"
                  onClick={() =>
                    setOrderResult(
                      `Order #${orderLookup || 'ORD-849201'}: Quality Inspection Passed · Estimated delivery Fri, Dec 4`
                    )
                  }
                  className="w-full py-2.5 rounded-full bg-[#111827] text-white text-[13px] font-bold cursor-pointer"
                >
                  Check Order Status
                </button>
                {orderResult && (
                  <div className="p-3 rounded-xl bg-[#FEF9C3] text-[12px] font-semibold text-[#111827]">
                    {orderResult}
                  </div>
                )}
              </div>
            )}

            {modal === 'privacy' && (
              <div className="space-y-2.5">
                {[
                  { key: 'essential' as const, label: 'Essential Security & Cart Cookies', locked: true },
                  { key: 'analytics' as const, label: 'Performance & Try-On Diagnostics', locked: false },
                  { key: 'personalizedFrames' as const, label: 'Personalized Frame Recommendations', locked: false },
                ].map((pref) => (
                  <div
                    key={pref.key}
                    className="flex items-center justify-between p-3 bg-[#F6F7F9] rounded-xl"
                  >
                    <span className="text-[12px] font-semibold text-[#111827]">{pref.label}</span>
                    <button
                      type="button"
                      disabled={pref.locked}
                      onClick={() =>
                        setPrivacyPrefs((prev) => ({ ...prev, [pref.key]: !prev[pref.key] }))
                      }
                      className={`w-10 h-5 rounded-full p-0.5 transition-colors cursor-pointer ${
                        privacyPrefs[pref.key] ? 'bg-[#EAB308]' : 'bg-slate-300'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full bg-white transition-transform ${
                          privacyPrefs[pref.key] ? 'translate-x-5' : 'translate-x-0'
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
