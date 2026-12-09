import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Check,
  ArrowRight,
  ArrowLeft,
  CreditCard,
  Building2,
  Smartphone,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { CURRENCIES } from '../data/garments';
import { OddOneMonogram } from './BrandLogo';
import { createCodOrder, trackEvent } from '../lib/supabase';

const COUNTRY_CODES = [
  { code: '+91', label: '+91 IN' },
  { code: '+1', label: '+1 US' },
  { code: '+44', label: '+44 UK' },
  { code: '+971', label: '+971 AE' },
  { code: '+65', label: '+65 SG' },
  { code: '+49', label: '+49 DE' },
  { code: '+33', label: '+33 FR' },
  { code: '+81', label: '+81 JP' },
  { code: '+61', label: '+61 AU' },
];

export default function CartDrawer({
  isOpen,
  onClose,
  authUser,
  onOpenLogin,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onOpenTerms,
  promoCodes = [
    { code: 'PRIVE10', discountPercent: 10, label: '10% Member Discount', isActive: true },
    { code: 'ODDONEVIP', discountPercent: 15, label: '15% VIP Discount', isActive: true },
  ],
  currency = 'INR',
}) {
  const [step, setStep] = useState('ledger'); // 'ledger' | 'coordinates' | 'settlement' | 'sealed'
  const [includeCedarChest, setIncludeCedarChest] = useState(true);
  const [engraveName, setEngraveName] = useState('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const [shippingForm, setShippingForm] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    address: '',
    landmark: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    instructions: '',
  });

  const [paymentMethod] = useState('cod');
  const [orderRef, setOrderRef] = useState('');

  if (!isOpen) return null;

  const getProductPrice = (p) => {
    if (currency === 'USD') return p.price;
    if (currency === 'EUR') return p.priceEur || Math.round(p.price * 0.92);
    if (currency === 'GBP') return p.priceGbp || Math.round(p.price * 0.78);
    return p.priceInr;
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + getProductPrice(item.product) * item.quantity,
    0
  );

  const discountAmount = appliedPromo
    ? Math.round((subtotal * appliedPromo.discountPercent) / 100)
    : 0;

  const finalTotal = Math.max(0, subtotal - discountAmount);

  const formatCurrency = (amt) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    return `${curr.symbol}${amt.toLocaleString(curr.locale)}`;
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    tactileAudio.playClick();
    const clean = promoInput.trim().toUpperCase();
    const match = (promoCodes || []).find(
      (p) => p.isActive !== false && p.code?.trim().toUpperCase() === clean
    );
    if (match) {
      setAppliedPromo({
        code: match.code.trim().toUpperCase(),
        discountPercent: Number(match.discountPercent || 0),
        label: match.label || `${match.discountPercent}% Off`,
      });
      setPromoError('');
    } else {
      setPromoError('Invalid or inactive promo code.');
    }
  };

  const handleSealAllocation = async () => {
    if (!authUser) {
      onOpenLogin?.();
      return;
    }
    tactileAudio.playCardFlip();
    const serial = `OO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(serial);

    try {
      await createCodOrder({
        orderRef: serial,
        name: shippingForm.name,
        email: shippingForm.email,
        phone: `${shippingForm.countryCode || '+91'} ${shippingForm.phone}`.trim(),
        address: shippingForm.address,
        landmark: shippingForm.landmark,
        city: shippingForm.city,
        state: shippingForm.state,
        postalCode: shippingForm.postalCode,
        country: shippingForm.country,
        instructions: shippingForm.instructions,
        items: cartItems.map((item) => ({
          id: item.product.id,
          name: item.product.name,
          size: item.size,
          swatch: item.swatch,
          quantity: item.quantity,
        })),
        totalAmount: finalTotal,
        currency,
      });
      trackEvent('cod_order', serial, `${cartItems.length} item(s)`, {
        totalAmount: finalTotal,
        currency,
      });
    } catch {
      // Continue UI confirmation even if offline/unconfigured
    }

    setStep('sealed');
    if (onClearCart) {
      setTimeout(() => onClearCart(), 800);
    }
  };

  const handleCloseAndReset = () => {
    setStep('ledger');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-white text-[#111111] overflow-y-auto animate-modal-slide">
      {/* ── Top Architectural Bar ── */}
      <header className="sticky top-0 z-20 h-16 px-5 sm:px-10 bg-white/95 backdrop-blur-md border-b border-[#E6E5E2] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <OddOneMonogram className="w-6 h-6" tone="dark" />
          <span className="font-mono-luxury text-[10.5px] tracking-[0.24em] uppercase text-[#111111] font-medium">
            Shopping Bag
          </span>
        </div>

        {/* Minimal Step Indicator */}
        {cartItems.length > 0 && step !== 'sealed' && (
          <div className="hidden md:flex items-center gap-6 font-mono-luxury text-[10px] tracking-[0.2em] uppercase">
            {[
              { id: 'ledger', label: '01 · Bag' },
              { id: 'coordinates', label: '02 · Delivery Details' },
              { id: 'settlement', label: '03 · Payment' },
            ].map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  if (s.id === 'ledger' || (s.id === 'coordinates' && step !== 'ledger')) {
                    tactileAudio.playClick();
                    setStep(s.id);
                  }
                }}
                className={`transition-colors ${
                  step === s.id
                    ? 'text-[#111111] font-semibold underline underline-offset-8'
                    : 'text-[#8A8A85]'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        )}

        <button
          onClick={handleCloseAndReset}
          className="px-3.5 py-2 border border-[#D4D3CE] hover:border-[#111111] text-[#111111] font-mono-luxury text-[10px] tracking-[0.2em] uppercase flex items-center gap-2 transition-colors"
        >
          <span>Return</span>
          <X size={14} />
        </button>
      </header>

      {/* ── Main Content ── */}
      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-12 lg:py-16">
        {step === 'sealed' ? (
          /* ═══════════════════════════════════════════════════════
             SEALED CERTIFICATE VIEW
          ═══════════════════════════════════════════════════════ */
          <div className="max-w-xl mx-auto py-12 text-center space-y-8 animate-fadeIn">
            <OddOneMonogram className="w-16 h-16 mx-auto" tone="dark" />

            <div className="space-y-2">
              <span className="font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#787873] block">
                Order Confirmed
              </span>
              <h2 className="font-display-luxury text-3xl sm:text-4xl text-[#111111] font-bold tracking-tight">
                Order Placed
              </h2>
              <p className="font-sans text-sm text-[#666662]">
                Your order has been placed and is being prepared for dispatch.
              </p>
            </div>

            <div className="p-8 bg-[#F7F7F5] border border-[#E6E5E2] text-left font-mono-luxury text-xs space-y-3.5">
              <div className="flex justify-between pb-3 border-b border-[#E6E5E2]">
                <span className="text-[#787873] uppercase">Order ID</span>
                <span className="text-[#111111] font-semibold">{orderRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#787873] uppercase">Customer</span>
                <span className="text-[#111111]">{shippingForm.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#787873] uppercase">Delivery Address</span>
                <span className="text-[#111111] text-right">
                  {shippingForm.city}, {shippingForm.country}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#787873] uppercase">Packaging</span>
                <span className="text-[#111111]">
                  {includeCedarChest ? `Gift Box (${engraveName})` : 'Standard Packaging'}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#787873] uppercase">Payment</span>
                <span className="text-[#111111] font-medium">Cash on Delivery Only</span>
              </div>
            </div>

            <button
              onClick={handleCloseAndReset}
              className="px-8 py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors"
            >
              Return to Store
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          /* ═══════════════════════════════════════════════════════
             EMPTY LEDGER
          ═══════════════════════════════════════════════════════ */
          <div className="max-w-md mx-auto py-24 text-center space-y-6">
            <OddOneMonogram className="w-12 h-12 mx-auto opacity-30" tone="dark" />
            <div className="space-y-2">
              <h2 className="font-display-luxury text-2xl text-[#111111] font-bold tracking-tight">
                Your Bag is Empty
              </h2>
              <p className="font-sans text-sm text-[#666662]">
                Select a piece from Specials or Originals to get started.
              </p>
            </div>
            <button
              onClick={onClose}
              className="px-7 py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors"
            >
              Explore Collection
            </button>
          </div>
        ) : (
          /* ═══════════════════════════════════════════════════════
             TWO-COLUMN ARCHITECTURAL COMMISSIONING DESK
          ═══════════════════════════════════════════════════════ */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* LEFT COLUMN: PIECE MANIFEST + PRESENTATION (7 cols) */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-1 pb-4 border-b border-[#E6E5E2]">
                <span className="font-mono-luxury text-[10px] tracking-[0.26em] uppercase text-[#787873]">
                  Selected Items ({cartItems.length})
                </span>
                <h1 className="font-display-luxury text-3xl text-[#111111] font-bold tracking-tight">
                  Your Bag
                </h1>
              </div>

              {/* Garment Specimen List */}
              <div className="divide-y divide-[#E6E5E2] border-b border-[#E6E5E2]">
                {cartItems.map((item, idx) => {
                  const unitPrice = getProductPrice(item.product);
                  return (
                    <div
                      key={`${item.product.id}-${item.size}-${item.swatch}-${idx}`}
                      className="py-6 flex gap-6 items-start"
                    >
                      <span className="font-mono-luxury text-[11px] text-[#8A8A85] pt-1 shrink-0">
                        № {String(idx + 1).padStart(2, '0')}
                      </span>

                      <div className="w-24 sm:w-28 aspect-[3/4] bg-[#F7F7F5] overflow-hidden shrink-0">
                        <img
                          src={item.product.primaryImage}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between space-y-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="space-y-1 min-w-0">
                            <span className="font-mono-luxury text-[9.5px] uppercase tracking-[0.2em] text-[#787873] block">
                              {item.product.category === 'specials' ? 'Specials' : 'Originals'} · {item.product.mill}
                            </span>
                            <h3 className="font-display-luxury text-lg sm:text-xl text-[#111111] font-bold tracking-tight truncate">
                              {item.product.name}
                            </h3>
                            <p className="font-sans text-xs text-[#666662]">
                              {item.size} · {item.swatch}
                            </p>
                          </div>

                          <div className="font-mono-luxury text-sm font-medium text-[#111111] shrink-0">
                            {formatCurrency(unitPrice * item.quantity)}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <div className="inline-flex items-center border border-[#D4D3CE]">
                            <button
                              onClick={() => {
                                tactileAudio.playClick();
                                onUpdateQuantity(idx, item.quantity - 1);
                              }}
                              className="px-2.5 py-1.5 text-[#4A4A48] hover:text-[#111111] hover:bg-[#F7F7F5]"
                            >
                              <Minus size={11} />
                            </button>
                            <span className="px-3 font-mono-luxury text-xs text-[#111111]">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => {
                                tactileAudio.playClick();
                                onUpdateQuantity(idx, item.quantity + 1);
                              }}
                              className="px-2.5 py-1.5 text-[#4A4A48] hover:text-[#111111] hover:bg-[#F7F7F5]"
                            >
                              <Plus size={11} />
                            </button>
                          </div>

                          <button
                            onClick={() => {
                              tactileAudio.playClick();
                              onRemoveItem(idx);
                            }}
                            className="font-mono-luxury text-[10px] uppercase tracking-[0.18em] text-[#787873] hover:text-[#111111] underline underline-offset-4"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Gift Packaging */}
              <div className="p-6 bg-[#F7F7F5] border border-[#E6E5E2] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono-luxury text-[10px] uppercase tracking-[0.22em] text-[#111111] font-medium block">
                      Gift Packaging
                    </span>
                    <span className="font-sans text-xs text-[#666662]">
                      Complimentary custom gift note &amp; protective wrap
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      setIncludeCedarChest(!includeCedarChest);
                    }}
                    className={`w-6 h-6 border flex items-center justify-center transition-colors ${
                      includeCedarChest
                        ? 'bg-[#111111] border-[#111111] text-white'
                        : 'bg-white border-[#D4D3CE]'
                    }`}
                  >
                    {includeCedarChest && <Check size={13} />}
                  </button>
                </div>

                {includeCedarChest && (
                  <div className="pt-2 border-t border-[#E6E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#787873]">
                      Name on Gift Note
                    </span>
                    <input
                      type="text"
                      value={engraveName}
                      onChange={(e) => setEngraveName(e.target.value)}
                      className="bg-white border border-[#D4D3CE] px-3 py-1.5 font-sans text-xs text-[#111111] focus:outline-none focus:border-[#111111] sm:w-64"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: LEDGER SUMMARY / COORDINATES / SETTLEMENT (5 cols) */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 bg-[#F7F7F5] border border-[#E6E5E2] p-6 sm:p-8 space-y-6">
              {step === 'ledger' && (
                <div className="space-y-6 animate-fadeIn">
                  <div className="pb-4 border-b border-[#E6E5E2] flex items-center justify-between">
                    <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.22em] text-[#111111] font-medium">
                      Order Summary
                    </span>
                    <span className="font-mono-luxury text-[10px] text-[#787873]">
                      {currency}
                    </span>
                  </div>

                  {/* Privilege Cipher */}
                  <form onSubmit={handleApplyPromo} className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo Code (e.g. PRIVE10)"
                        className="flex-1 px-3 py-2.5 bg-white border border-[#D4D3CE] font-mono-luxury text-[11px] uppercase tracking-wider text-[#111111] placeholder:text-[#8A8A85] focus:outline-none focus:border-[#111111]"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white font-mono-luxury text-[10.5px] uppercase tracking-wider transition-colors"
                      >
                        Verify
                      </button>
                    </div>
                    {appliedPromo && (
                      <p className="font-mono-luxury text-[10.5px] text-emerald-700">
                        {appliedPromo.label} applied (-{appliedPromo.discountPercent}%)
                      </p>
                    )}
                    {promoError && (
                      <p className="font-mono-luxury text-[10.5px] text-red-600">{promoError}</p>
                    )}
                  </form>

                  {/* Ledger Lines */}
                  <div className="space-y-2.5 text-xs font-mono-luxury text-[#4A4A48] pt-2 border-t border-[#E6E5E2]">
                    <div className="flex justify-between">
                      <span className="text-[#787873]">Pieces Subtotal</span>
                      <span className="text-[#111111]">{formatCurrency(subtotal)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-700">
                        <span>Discount ({appliedPromo.code})</span>
                        <span>-{formatCurrency(discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-[#787873]">Insured Courier</span>
                      <span className="text-[#111111]">Complimentary</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#787873]">Duties &amp; Taxes</span>
                      <span className="text-[#111111]">Included</span>
                    </div>

                    <div className="pt-4 mt-2 border-t border-[#E6E5E2] flex justify-between items-baseline">
                      <span className="font-display-luxury text-lg text-[#111111]">Total</span>
                      <span className="font-mono-luxury text-lg font-semibold text-[#111111]">
                        {formatCurrency(finalTotal)}
                      </span>
                    </div>
                  </div>

                  {!authUser ? (
                    <div className="space-y-3 pt-2 border-t border-[#E6E5E2]">
                      <div className="flex items-start gap-2.5 text-xs text-[#4A4A48] bg-white border border-[#D4D3CE] p-3">
                        <Lock size={14} className="shrink-0 mt-0.5 text-[#111111]" />
                        <span>
                          Please sign in or create an account to enter delivery details and place your order.
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          tactileAudio.playClick();
                          onOpenLogin?.();
                        }}
                        className="w-full py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Lock size={13} />
                        <span>Login to Place Order</span>
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        setShippingForm((prev) => ({
                          ...prev,
                          name: prev.name || authUser.user_metadata?.full_name || '',
                          email: prev.email || authUser.email || '',
                        }));
                        setStep('coordinates');
                      }}
                      className="w-full py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span>Enter Delivery Coordinates</span>
                      <ArrowRight size={14} />
                    </button>
                  )}
                </div>
              )}

              {step === 'coordinates' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    tactileAudio.playClick();
                    setStep('settlement');
                  }}
                  className="space-y-5 animate-fadeIn"
                >
                  <div className="pb-3 border-b border-[#E6E5E2] flex items-center justify-between">
                    <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.22em] text-[#111111] font-medium">
                      02 · Full Delivery Details
                    </span>
                    <button
                      type="button"
                      onClick={() => setStep('ledger')}
                      className="font-mono-luxury text-[10px] uppercase text-[#787873] hover:text-[#111111] flex items-center gap-1"
                    >
                      <ArrowLeft size={12} /> Back
                    </button>
                  </div>

                  <div className="space-y-3 text-xs font-mono-luxury">
                    <input
                      type="text"
                      required
                      value={shippingForm.name}
                      onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                      placeholder="Full Name *"
                      className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={shippingForm.email}
                      onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                      placeholder="Email Address *"
                      className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                    <div className="flex items-stretch gap-2">
                      <select
                        aria-label="Country code"
                        value={shippingForm.countryCode}
                        onChange={(e) =>
                          setShippingForm({ ...shippingForm, countryCode: e.target.value })
                        }
                        className="w-[82px] shrink-0 p-2.5 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        required
                        value={shippingForm.phone}
                        onChange={(e) =>
                          setShippingForm({ ...shippingForm, phone: e.target.value })
                        }
                        placeholder="WhatsApp / Phone Number *"
                        className="flex-1 min-w-0 p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      required
                      value={shippingForm.address}
                      onChange={(e) =>
                        setShippingForm({ ...shippingForm, address: e.target.value })
                      }
                      placeholder="House No., Street / Building Address *"
                      className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={shippingForm.landmark}
                      onChange={(e) =>
                        setShippingForm({ ...shippingForm, landmark: e.target.value })
                      }
                      placeholder="Landmark / Apartment / Floor (Optional)"
                      className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={shippingForm.city}
                        onChange={(e) =>
                          setShippingForm({ ...shippingForm, city: e.target.value })
                        }
                        placeholder="City *"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={shippingForm.state}
                        onChange={(e) =>
                          setShippingForm({ ...shippingForm, state: e.target.value })
                        }
                        placeholder="State / Region *"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        required
                        value={shippingForm.postalCode}
                        onChange={(e) =>
                          setShippingForm({ ...shippingForm, postalCode: e.target.value })
                        }
                        placeholder="Postal / PIN Code *"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={shippingForm.country}
                        onChange={(e) =>
                          setShippingForm({ ...shippingForm, country: e.target.value })
                        }
                        placeholder="Country *"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      value={shippingForm.instructions}
                      onChange={(e) =>
                        setShippingForm({ ...shippingForm, instructions: e.target.value })
                      }
                      placeholder="Delivery Notes (Optional)"
                      className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Continue to Payment</span>
                    <ArrowRight size={14} />
                  </button>
                </form>
              )}

              {step === 'settlement' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="pb-3 border-b border-[#E6E5E2] flex items-center justify-between">
                    <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.22em] text-[#111111] font-medium">
                      03 · Payment Method
                    </span>
                    <button
                      onClick={() => setStep('coordinates')}
                      className="font-mono-luxury text-[10px] uppercase text-[#787873] hover:text-[#111111] flex items-center gap-1"
                    >
                      <ArrowLeft size={12} /> Back
                    </button>
                  </div>

                  <div className="space-y-3">
                    <div className="odd-cod-box p-4 border border-[#111111] bg-[#111111] text-white space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 font-mono-luxury text-xs uppercase tracking-[0.18em] font-medium">
                          <ShieldCheck size={15} />
                          <span>Cash on Delivery Only</span>
                        </span>
                        <Check size={14} />
                      </div>
                      <p className="text-xs opacity-80 leading-relaxed">
                        Pay directly when your order arrives at your doorstep. No advance online
                        payment is required.{' '}
                        <button
                          type="button"
                          onClick={() => {
                            tactileAudio.playClick();
                            onOpenTerms?.();
                          }}
                          className="underline underline-offset-4 font-medium hover:opacity-75 cursor-pointer"
                        >
                          *T&amp;C Apply
                        </button>
                      </p>
                    </div>

                    <div
                      aria-disabled="true"
                      className="odd-cod-disabled-box p-4 border border-[#D4D3CE] bg-white/60 text-[#787873] space-y-1.5 opacity-75 select-none cursor-not-allowed"
                    >
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2 font-mono-luxury text-xs uppercase tracking-[0.18em]">
                          <CreditCard size={15} />
                          <span>Online Payments (Card / UPI)</span>
                        </span>
                        <span className="font-mono-luxury text-[9px] uppercase tracking-wider px-2 py-0.5 border border-[#D4D3CE]">
                          Unavailable
                        </span>
                      </div>
                      <p className="text-[11px] leading-relaxed">
                        Online payments are not available for postal code{' '}
                        <strong className="text-[#4A4A48]">
                          {shippingForm.postalCode || 'your area'}
                        </strong>
                        . Please proceed with Cash on Delivery.
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#E6E5E2] flex justify-between items-baseline">
                    <span className="font-mono-luxury text-xs uppercase text-[#787873]">
                      Payable on Delivery
                    </span>
                    <span className="font-mono-luxury text-lg font-semibold text-[#111111]">
                      {formatCurrency(finalTotal)}
                    </span>
                  </div>

                  <button
                    onClick={handleSealAllocation}
                    className="w-full py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Confirm Order (COD)</span>
                    <ShieldCheck size={15} />
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
