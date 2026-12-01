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
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { CURRENCIES } from '../data/garments';
import { OddOneMonogram } from './BrandLogo';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency = 'INR',
}) {
  const [step, setStep] = useState('ledger'); // 'ledger' | 'coordinates' | 'settlement' | 'sealed'
  const [includeCedarChest, setIncludeCedarChest] = useState(true);
  const [engraveName, setEngraveName] = useState('Alexander V. Vane');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null);
  const [promoError, setPromoError] = useState('');

  const [shippingForm, setShippingForm] = useState({
    name: 'Alexander V. Vane',
    email: 'patron@oddone.luxury',
    phone: '+91 98200 12345',
    address: 'Penthouse 42, Altamount Road',
    city: 'Mumbai',
    postalCode: '400026',
    country: 'India',
    instructions: 'Residence concierge handover',
  });

  const [paymentMethod, setPaymentMethod] = useState('card');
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
    if (clean === 'PRIVE10') {
      setAppliedPromo({ code: 'PRIVE10', discountPercent: 10, label: '10% Privé Privilege' });
      setPromoError('');
    } else if (clean === 'ODDONEVIP' || clean === 'SOVEREIGN') {
      setAppliedPromo({ code: clean, discountPercent: 15, label: '15% Sovereign Privilege' });
      setPromoError('');
    } else {
      setPromoError('Unrecognized cipher. Try PRIVE10 or ODDONEVIP.');
    }
  };

  const handleSealAllocation = () => {
    tactileAudio.playCardFlip();
    const serial = `OO-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(serial);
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
            Allocation Ledger
          </span>
        </div>

        {/* Minimal Step Indicator */}
        {cartItems.length > 0 && step !== 'sealed' && (
          <div className="hidden md:flex items-center gap-6 font-mono-luxury text-[10px] tracking-[0.2em] uppercase">
            {[
              { id: 'ledger', label: '01 · Pieces' },
              { id: 'coordinates', label: '02 · Coordinates' },
              { id: 'settlement', label: '03 · Settlement' },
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
                Allocation Sealed
              </span>
              <h2 className="font-display-luxury text-3xl sm:text-4xl text-[#111111] font-normal">
                Commission Confirmed
              </h2>
              <p className="font-serif-luxury text-base italic text-[#666662]">
                Your pieces have been assigned to your name and scheduled for cedar chest preparation.
              </p>
            </div>

            <div className="p-8 bg-[#F7F7F5] border border-[#E6E5E2] text-left font-mono-luxury text-xs space-y-3.5">
              <div className="flex justify-between pb-3 border-b border-[#E6E5E2]">
                <span className="text-[#787873] uppercase">Serial Reference</span>
                <span className="text-[#111111] font-semibold">{orderRef}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#787873] uppercase">Patron</span>
                <span className="text-[#111111]">{shippingForm.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#787873] uppercase">Destination</span>
                <span className="text-[#111111]">
                  {shippingForm.city}, {shippingForm.country}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#787873] uppercase">Presentation</span>
                <span className="text-[#111111]">
                  {includeCedarChest ? `Cedar Chest (${engraveName})` : 'Archival Muslin'}
                </span>
              </div>
            </div>

            <button
              onClick={handleCloseAndReset}
              className="px-8 py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors"
            >
              Return to Atelier
            </button>
          </div>
        ) : cartItems.length === 0 ? (
          /* ═══════════════════════════════════════════════════════
             EMPTY LEDGER
          ═══════════════════════════════════════════════════════ */
          <div className="max-w-md mx-auto py-24 text-center space-y-6">
            <OddOneMonogram className="w-12 h-12 mx-auto opacity-30" tone="dark" />
            <div className="space-y-2">
              <h2 className="font-display-luxury text-2xl text-[#111111]">
                The Ledger is Empty
              </h2>
              <p className="font-serif-luxury text-base italic text-[#666662]">
                Select a piece from Specials or Originals to begin an allocation.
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
                  Selected Commissions ({cartItems.length})
                </span>
                <h1 className="font-display-luxury text-3xl text-[#111111] font-normal">
                  Your Allocation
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
                            <h3 className="font-display-luxury text-lg sm:text-xl text-[#111111] truncate">
                              {item.product.name}
                            </h3>
                            <p className="font-serif-luxury text-sm italic text-[#666662]">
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
                            Release
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Spanish Cedar Chest Engraving */}
              <div className="p-6 bg-[#F7F7F5] border border-[#E6E5E2] space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-mono-luxury text-[10px] uppercase tracking-[0.22em] text-[#111111] font-medium block">
                      Spanish Cedar Keepsake Chest
                    </span>
                    <span className="font-serif-luxury text-sm italic text-[#666662]">
                      Complimentary engraved nameplate &amp; archival muslin wrap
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
                      Plaque Inscription
                    </span>
                    <input
                      type="text"
                      value={engraveName}
                      onChange={(e) => setEngraveName(e.target.value)}
                      className="bg-white border border-[#D4D3CE] px-3 py-1.5 font-serif-luxury italic text-sm text-[#111111] focus:outline-none focus:border-[#111111] sm:w-64"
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
                      Atelier Summary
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
                        placeholder="Patron Cipher (e.g. PRIVE10)"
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
                        <span>Privilege ({appliedPromo.code})</span>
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

                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      setStep('coordinates');
                    }}
                    className="w-full py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Enter Delivery Coordinates</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {step === 'coordinates' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="pb-3 border-b border-[#E6E5E2] flex items-center justify-between">
                    <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.22em] text-[#111111] font-medium">
                      02 · Delivery Coordinates
                    </span>
                    <button
                      onClick={() => setStep('ledger')}
                      className="font-mono-luxury text-[10px] uppercase text-[#787873] hover:text-[#111111] flex items-center gap-1"
                    >
                      <ArrowLeft size={12} /> Back
                    </button>
                  </div>

                  <div className="space-y-3 text-xs font-mono-luxury">
                    <input
                      type="text"
                      value={shippingForm.name}
                      onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                      placeholder="Full Name"
                      className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="email"
                        value={shippingForm.email}
                        onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                        placeholder="Email"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                      <input
                        type="tel"
                        value={shippingForm.phone}
                        onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                        placeholder="Phone"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                    <input
                      type="text"
                      value={shippingForm.address}
                      onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                      placeholder="Residence Address"
                      className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                    />
                    <div className="grid grid-cols-2 gap-2.5">
                      <input
                        type="text"
                        value={shippingForm.city}
                        onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                        placeholder="City"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                      <input
                        type="text"
                        value={shippingForm.postalCode}
                        onChange={(e) =>
                          setShippingForm({ ...shippingForm, postalCode: e.target.value })
                        }
                        placeholder="Postal Code"
                        className="w-full p-3 bg-white border border-[#D4D3CE] text-[#111111] focus:border-[#111111] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      setStep('settlement');
                    }}
                    className="w-full py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Proceed to Settlement</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}

              {step === 'settlement' && (
                <div className="space-y-5 animate-fadeIn">
                  <div className="pb-3 border-b border-[#E6E5E2] flex items-center justify-between">
                    <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.22em] text-[#111111] font-medium">
                      03 · Settlement
                    </span>
                    <button
                      onClick={() => setStep('coordinates')}
                      className="font-mono-luxury text-[10px] uppercase text-[#787873] hover:text-[#111111] flex items-center gap-1"
                    >
                      <ArrowLeft size={12} /> Back
                    </button>
                  </div>

                  <div className="space-y-2.5 font-mono-luxury text-xs">
                    {[
                      { id: 'card', icon: CreditCard, label: 'Card / Titanium Pass' },
                      { id: 'upi', icon: Smartphone, label: 'Instant UPI' },
                      { id: 'wire', icon: Building2, label: 'Private Bank Wire' },
                    ].map((m) => {
                      const Icon = m.icon;
                      const active = paymentMethod === m.id;
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            tactileAudio.playClick();
                            setPaymentMethod(m.id);
                          }}
                          className={`w-full p-3.5 border text-left flex items-center justify-between transition-colors ${
                            active
                              ? 'border-[#111111] bg-[#111111] text-white'
                              : 'border-[#D4D3CE] bg-white text-[#111111] hover:border-[#111111]'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Icon size={15} />
                            <span>{m.label}</span>
                          </span>
                          {active && <Check size={14} />}
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-3 border-t border-[#E6E5E2] flex justify-between items-baseline">
                    <span className="font-mono-luxury text-xs uppercase text-[#787873]">
                      Authorized Total
                    </span>
                    <span className="font-mono-luxury text-lg font-semibold text-[#111111]">
                      {formatCurrency(finalTotal)}
                    </span>
                  </div>

                  <button
                    onClick={handleSealAllocation}
                    className="w-full py-4 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2"
                  >
                    <span>Seal Allocation</span>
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
