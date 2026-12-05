import React, { useState, useEffect } from 'react';
import { CreditCard, Ruler, Check, Heart, ShoppingBag, Trash2, LogOut, Settings } from 'lucide-react';
import { PATRON_TIERS, PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import {
  isSupabaseConfigured,
  supabase,
  fetchUserOrders,
  saveUserMeasurements,
  trackEvent,
} from '../lib/supabase';

export default function PatronAccountView({
  patronName,
  setPatronName,
  authUser,
  isAdmin,
  activeTier,
  onOpenCardModal,
  onTrackOrder,
  onOpenAdmin,
  onLogout,
  wishlist = [],
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  currency = 'INR',
}) {
  const [isLoggedOut, setIsLoggedOut] = useState(false);
  const [authMode, setAuthMode] = useState('signin'); // 'signin' | 'signup'
  const [loginName, setLoginName] = useState(patronName || '');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authInfo, setAuthInfo] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [isEditingMeasurements, setIsEditingMeasurements] = useState(false);
  const [unit, setUnit] = useState('in'); // 'in' | 'cm' | 'mm' | 'ft'
  const [measurements, setMeasurements] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('oddone_measurements') || 'null');
      if (saved) return saved;
    } catch {
      // ignore
    }
    return {
      neck: 16.5,
      chest: 42.0,
      shoulder: 19.0,
      sleeve: 34.5,
      waist: 33.0,
      inseam: 32.0,
    };
  });
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [liveOrders, setLiveOrders] = useState([]);

  useEffect(() => {
    fetchUserOrders(authUser?.id, authUser?.email).then(setLiveOrders);
  }, [authUser]);

  const unitLabels = { in: 'in', cm: 'cm', mm: 'mm', ft: 'ft' };

  const toUnitNumber = (inches, targetUnit = unit) => {
    const val = parseFloat(inches) || 0;
    if (targetUnit === 'cm') return Number((val * 2.54).toFixed(1));
    if (targetUnit === 'mm') return Math.round(val * 25.4);
    if (targetUnit === 'ft') return Number((val / 12).toFixed(2));
    return Number(val.toFixed(1));
  };

  const fromUnitToInches = (value, sourceUnit = unit) => {
    const num = parseFloat(value);
    if (Number.isNaN(num)) return 0;
    if (sourceUnit === 'cm') return num / 2.54;
    if (sourceUnit === 'mm') return num / 25.4;
    if (sourceUnit === 'ft') return num * 12;
    return num;
  };

  const formatMeasurement = (inches) => {
    const val = parseFloat(inches) || 0;
    if (unit === 'cm') return `${(val * 2.54).toFixed(1)} cm`;
    if (unit === 'mm') return `${Math.round(val * 25.4)} mm`;
    if (unit === 'ft') {
      const feet = Math.floor(val / 12);
      const rem = (val % 12).toFixed(1);
      return `${feet}' ${rem}"`;
    }
    return `${val.toFixed(1)}"`;
  };

  const tierData = PATRON_TIERS[activeTier] || PATRON_TIERS.PRIVE;
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const formatPrice = (p) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    const amount =
      currency === 'USD'
        ? p.price
        : currency === 'EUR'
        ? p.priceEur || Math.round(p.price * 0.92)
        : currency === 'GBP'
        ? p.priceGbp || Math.round(p.price * 0.78)
        : p.priceInr;
    return `${curr.symbol}${amount.toLocaleString(curr.locale)}`;
  };

  const handleSaveMeasurements = async (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();
    setIsEditingMeasurements(false);
    setSaveSuccess(true);
    await saveUserMeasurements(authUser?.id, measurements);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const formattedLiveOrders = liveOrders.map((o) => ({
    id: o.order_ref,
    piece: (o.items || []).map((i) => `${i.name} (${i.size})`).join(', ') || 'ODD ONE Order',
    edition: `${o.payment_method || 'COD'} · ${o.city || ''}`,
    date: new Date(o.created_at).toLocaleDateString(),
    status: o.status || 'Confirmed (COD)',
    value: `${o.currency || 'INR'} ${Number(o.total_amount || 0).toLocaleString()}`,
  }));

  const orderHistory = [
    ...formattedLiveOrders,
    {
      id: 'OO-2026-8492',
      piece: 'The Monolith Cowl Hood',
      edition: 'Edition 01 · Drop 001',
      date: '24 Nov 2026',
      status: 'In Transit',
      value: '₹3,15,000 / $3,800',
    },
    {
      id: 'OO-2026-6124',
      piece: 'The Raw Silk Habotai Cowl',
      edition: 'Originals',
      date: '12 Oct 2026',
      status: 'Delivered',
      value: '₹1,45,000 / $1,750',
    },
  ];

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    tactileAudio.playClick();
    setAuthError('');
    setAuthInfo('');

    if (!isSupabaseConfigured || !supabase) {
      if (loginName.trim()) setPatronName?.(loginName.trim());
      trackEvent('login', 'local-user', loginName.trim() || 'Member');
      setIsLoggedOut(false);
      return;
    }

    setAuthBusy(true);
    try {
      if (authMode === 'signup') {
        const { data, error } = await supabase.auth.signUp({
          email: loginEmail,
          password: loginPassword,
          options: {
            data: { full_name: loginName.trim() || loginEmail.split('@')[0] },
          },
        });
        if (error) throw error;
        if (data.user && !data.session) {
          setAuthInfo('Account created! Please check your email to confirm, then sign in.');
          setAuthMode('signin');
          return;
        }
        if (data.user) {
          setPatronName?.(loginName.trim() || data.user.email);
          trackEvent('register', data.user.id, data.user.email);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: loginEmail,
          password: loginPassword,
        });
        if (error) throw error;
        if (data.user) {
          setPatronName?.(data.user.user_metadata?.full_name || data.user.email);
        }
      }
      setIsLoggedOut(false);
    } catch (err) {
      setAuthError(err?.message || 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOutClick = async () => {
    tactileAudio.playClick();
    trackEvent('logout', authUser?.id || 'local-user', patronName);
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    setIsLoggedOut(true);
  };

  if (isLoggedOut || (isSupabaseConfigured && !authUser)) {
    return (
      <div className="pt-36 pb-28 px-6 sm:px-10 max-w-lg mx-auto animate-fadeIn">
        <div className="p-8 sm:p-10 bg-white border border-[#E6E5E2] space-y-6 text-center">
          <div className="space-y-2">
            <span className="font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#787873] block">
              Account Session
            </span>
            <h1 className="font-display-luxury text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
              {authMode === 'signup' ? 'Create Account' : 'Sign In'}
            </h1>
            <p className="text-xs sm:text-sm text-[#666662]">
              {isSupabaseConfigured
                ? 'Sign in or register with your email to manage orders, saved items, and store access.'
                : 'Sign in or register to view your saved items, measurements, and recent orders.'}
            </p>
          </div>

          {authInfo && (
            <div className="p-3 border border-emerald-700/30 bg-emerald-700/10 text-emerald-700 text-xs font-mono-luxury text-left">
              {authInfo}
            </div>
          )}

          {authError && (
            <div className="p-3 border border-red-600/30 bg-red-600/10 text-red-600 text-xs font-mono-luxury text-left">
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-3 text-left">
            {(!isSupabaseConfigured || authMode === 'signup') && (
              <input
                type="text"
                required
                value={loginName}
                onChange={(e) => setLoginName(e.target.value)}
                placeholder="Your full name"
                className="w-full p-3 bg-[#F7F7F5] border border-[#D4D3CE] text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
              />
            )}

            {(isSupabaseConfigured || authMode === 'signup') && (
              <>
                <input
                  type="email"
                  required={isSupabaseConfigured}
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full p-3 bg-[#F7F7F5] border border-[#D4D3CE] text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                />
                <input
                  type="password"
                  required={isSupabaseConfigured}
                  minLength={6}
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Password (min 6 characters)"
                  className="w-full p-3 bg-[#F7F7F5] border border-[#D4D3CE] text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                />
              </>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              {authBusy
                ? 'Please wait...'
                : authMode === 'signup'
                ? 'Create Account'
                : 'Sign In'}
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              setAuthError('');
              setAuthInfo('');
              setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
            }}
            className="font-mono-luxury text-[10px] uppercase tracking-[0.18em] text-[#4A4A48] hover:text-[#111111] underline underline-offset-4 cursor-pointer block mx-auto"
          >
            {authMode === 'signin' ? 'New here? Create an account' : 'Already have an account? Sign in'}
          </button>

          {onLogout && (
            <button
              type="button"
              onClick={() => {
                tactileAudio.playClick();
                onLogout();
              }}
              className="font-mono-luxury text-[10px] uppercase tracking-[0.2em] text-[#787873] hover:text-[#111111] underline underline-offset-4 cursor-pointer"
            >
              Return to Home
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-6xl mx-auto space-y-14 animate-fadeIn">
      {/* Header Profile Banner */}
      <div className="p-8 sm:p-10 bg-[#F7F7F5] border border-[#E6E5E2] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-[#111111] text-white flex items-center justify-center text-2xl font-display-luxury font-normal">
            {patronName ? patronName.charAt(0) : 'P'}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-luxury uppercase tracking-[0.24em] text-[#666662]">
                {tierData.name} · {tierData.code}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            </div>

            <h1 className="font-display-luxury text-2xl sm:text-3xl text-[#111111]">
              {patronName}
            </h1>
            <p className="font-serif-luxury text-xs text-[#666662]">
              Member ID #AT-2026-9921 · Mumbai, India
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              onOpenCardModal();
            }}
            className="px-5 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
          >
            <CreditCard size={14} />
            <span>View The Odd Pass</span>
          </button>

          {(isAdmin || !isSupabaseConfigured) && onOpenAdmin && (
            <button
              type="button"
              onClick={() => {
                tactileAudio.playClick();
                onOpenAdmin();
              }}
              className="px-4 py-3 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white font-mono-luxury text-xs uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
            >
              <Settings size={14} />
              <span>Store Manager</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSignOutClick}
            className="px-4 py-3 border border-[#D4D3CE] hover:border-[#111111] text-[#4A4A48] hover:text-[#111111] font-mono-luxury text-xs uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
          >
            <LogOut size={14} />
            <span>Log Out</span>
          </button>
        </div>
      </div>

      {/* Privileges Grid */}
      <div className="space-y-4">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
          Member Benefits
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tierData.privileges.map((priv, idx) => (
            <div key={idx} className="p-5 bg-white border border-[#E6E5E2] space-y-2.5">
              <div className="text-xs font-mono-luxury font-semibold text-[#111111]">
                0{idx + 1}
              </div>
              <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
                {priv}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bespoke Measurement Profile */}
      <div className="p-8 bg-white border border-[#E6E5E2] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#111111]">
              <Ruler size={15} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-[0.22em]">
                House Calibration Matrix
              </span>
            </div>
            <h3 className="font-display-luxury text-xl text-[#111111]">
              Personal Anatomy Specifications
            </h3>
            <p className="font-serif-luxury text-xs text-[#666662]">
              Our traveling tailors reference these values when preparing your garments before dispatch.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Scaling Method Switcher */}
            <div className="flex items-center border border-[#D4D3CE] bg-[#F7F7F5] p-0.5 font-mono-luxury text-[10px]">
              {[
                { id: 'in', label: 'IN' },
                { id: 'cm', label: 'CM' },
                { id: 'mm', label: 'MM' },
                { id: 'ft', label: 'FT/IN' },
              ].map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    tactileAudio.playClick();
                    setUnit(u.id);
                  }}
                  className={`px-2.5 py-1.5 uppercase tracking-wider transition-colors ${
                    unit === u.id
                      ? 'bg-[#111111] text-white font-medium'
                      : 'text-[#666662] hover:text-[#111111]'
                  }`}
                >
                  {u.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsEditingMeasurements(!isEditingMeasurements);
              }}
              className="px-4 py-2 border border-[#D4D3CE] hover:border-[#111111] text-xs font-mono-luxury uppercase tracking-wider text-[#111111] transition-colors"
            >
              {isEditingMeasurements ? 'Cancel' : 'Edit Measurements'}
            </button>
          </div>
        </div>

        {saveSuccess && (
          <div className="p-3 bg-[#F7F7F5] border border-emerald-700/30 text-emerald-700 text-xs font-mono-luxury flex items-center gap-2">
            <Check size={14} /> Measurements updated in the House Registry.
          </div>
        )}

        <form onSubmit={handleSaveMeasurements} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {Object.entries(measurements).map(([key, val]) => (
            <div key={key} className="p-3.5 bg-[#F7F7F5] border border-[#E6E5E2] space-y-1">
              <span className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#787873] block">
                {key}
              </span>
              {isEditingMeasurements ? (
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    step={unit === 'mm' ? '1' : unit === 'ft' ? '0.01' : '0.1'}
                    value={toUnitNumber(val)}
                    onChange={(e) =>
                      setMeasurements({
                        ...measurements,
                        [key]: fromUnitToInches(e.target.value),
                      })
                    }
                    className="w-full bg-white border border-[#111111] p-1 text-xs font-mono-luxury text-[#111111]"
                  />
                  <span className="text-[10px] font-mono-luxury text-[#787873] shrink-0">
                    {unitLabels[unit]}
                  </span>
                </div>
              ) : (
                <div className="text-sm font-mono-luxury font-semibold text-[#111111]">
                  {formatMeasurement(val)}
                </div>
              )}
            </div>
          ))}

          {isEditingMeasurements && (
            <div className="col-span-full pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#111111] text-white font-mono-luxury text-xs uppercase tracking-wider"
              >
                Save House Specs
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Saved & Liked Pieces (Wishlist) */}
      <div className="space-y-5">
        <div className="flex items-baseline justify-between">
          <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
            Saved &amp; Liked Pieces
          </h3>
          <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.2em] text-[#787873]">
            {savedProducts.length} {savedProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        </div>

        {savedProducts.length === 0 ? (
          <div className="p-10 bg-[#F7F7F5] border border-[#E6E5E2] text-center space-y-2">
            <Heart size={24} className="mx-auto text-[#C8C7C2]" />
            <p className="font-serif-luxury text-base italic text-[#666662]">
              No pieces saved to your wishlist yet. Tap the heart on any garment to keep it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProducts.map((product) => (
              <article
                key={product.id}
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct?.(product);
                }}
                className="group bg-white border border-[#E6E5E2] hover:border-[#111111]/40 transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F7F5]">
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        tactileAudio.playCardFlip();
                        onToggleWishlist?.(product.id);
                      }}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 border border-[#E6E5E2] text-[#4A4A48] hover:text-red-600 flex items-center justify-center transition-colors"
                      title="Remove from Saved"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>

                  <div className="p-4 space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="font-display-luxury text-base text-[#111111] truncate">
                        {product.name}
                      </h4>
                      <span className="font-mono-luxury text-xs font-medium text-[#111111] shrink-0">
                        {formatPrice(product)}
                      </span>
                    </div>
                    <p className="font-serif-luxury text-xs italic text-[#666662] truncate">
                      {product.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-4 pb-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      tactileAudio.playClick();
                      onAddToCart?.(
                        product,
                        product.sizes?.[0]?.size || 'Size II',
                        product.swatches?.[0]?.name || 'Natural'
                      );
                    }}
                    className="w-full py-2.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-[10px] uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingBag size={12} />
                    <span>Add to Bag</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Allocation Order History */}
      <div className="space-y-5">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
          Recent Orders
        </h3>

        <div className="space-y-3">
          {orderHistory.map((order) => (
            <div
              key={order.id}
              className="p-5 sm:p-6 bg-white border border-[#E6E5E2] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono-luxury font-semibold text-[#111111]">
                    {order.id}
                  </span>
                  <span className="text-[11px] font-mono-luxury text-[#787873]">
                    Allocated on {order.date}
                  </span>
                </div>
                <h4 className="font-display-luxury text-base sm:text-lg text-[#111111]">
                  {order.piece}
                </h4>
                <div className="text-xs font-serif-luxury text-[#666662]">
                  {order.edition} · Value: <strong className="text-[#111111]">{order.value}</strong>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="px-3 py-1.5 bg-[#F7F7F5] border border-[#E6E5E2] text-emerald-700 text-[10px] font-mono-luxury uppercase tracking-wider font-medium">
                  {order.status}
                </div>

                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onTrackOrder(order.id);
                  }}
                  className="px-4 py-2 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-wider transition-colors"
                >
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
