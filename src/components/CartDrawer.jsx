import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Gift,
  Tag,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Building2,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { CURRENCIES } from '../data/garments';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems = [],
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  currency = 'INR',
}) {
  if (!isOpen) return null;

  // Checkout steps: 'cart' | 'shipping' | 'payment' | 'confirmed'
  const [checkoutStep, setCheckoutStep] = useState('cart');

  // Cedar gift chest packaging toggle
  const [includeCedarChest, setIncludeCedarChest] = useState(true);

  // Promo Code
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState(null); // { code: 'PRIVE10', discountPercent: 10 }
  const [promoError, setPromoError] = useState('');

  // Shipping details form
  const [shippingForm, setShippingForm] = useState({
    name: 'Alexander V. Vane',
    email: 'patron@oddone.luxury',
    phone: '+91 98200 12345',
    address: 'Penthouse 42, Altamount Road',
    city: 'Mumbai',
    postalCode: '400026',
    country: 'India',
    instructions: 'Ring concierge for white-glove delivery escort',
  });

  // Payment method
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [orderRef, setOrderRef] = useState('');

  const getProductPrice = (p) => {
    if (currency === 'USD') return p.price;
    if (currency === 'EUR') return p.priceEur || Math.round(p.price * 0.92);
    if (currency === 'GBP') return p.priceGbp || Math.round(p.price * 0.78);
    return p.priceInr;
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => {
    return acc + getProductPrice(item.product) * item.quantity;
  }, 0);

  const discountAmount = appliedPromo
    ? Math.round((subtotal * appliedPromo.discountPercent) / 100)
    : 0;

  const cedarChestCost = includeCedarChest ? 0 : 0; // Complimentary for Odd One patrons!
  const finalTotal = Math.max(0, subtotal - discountAmount + cedarChestCost);

  // Free shipping threshold
  const threshold =
    currency === 'INR' ? 50000 : currency === 'USD' ? 600 : currency === 'EUR' ? 550 : 475;
  const progressPercent = Math.min(100, Math.round((subtotal / threshold) * 100));

  const formatCurrency = (amt) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    return `${curr.symbol}${amt.toLocaleString(curr.locale)}`;
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    tactileAudio.playClick();
    const clean = promoInput.trim().toUpperCase();
    if (clean === 'PRIVE10') {
      setAppliedPromo({ code: 'PRIVE10', discountPercent: 10, label: '10% Privé Patron Privilege' });
      setPromoError('');
    } else if (clean === 'ODDONEVIP' || clean === 'SOVEREIGN') {
      setAppliedPromo({ code: clean, discountPercent: 15, label: '15% Sovereign Circle Privilege' });
      setPromoError('');
    } else {
      setPromoError('Invalid patron allocation code. Try "PRIVE10" or "ODDONEVIP"');
    }
  };

  const handleCompleteOrder = () => {
    tactileAudio.playCardFlip();
    const randomSerial = `OO-MMXXVI-${Math.floor(1000 + Math.random() * 9000)}-S`;
    setOrderRef(randomSerial);
    setCheckoutStep('confirmed');
    if (onClearCart) {
      setTimeout(() => onClearCart(), 1000);
    }
  };

  const resetCheckout = () => {
    setCheckoutStep('cart');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md md:max-w-xl bg-[#060607]/95 backdrop-blur-2xl border-l border-white/[0.12] text-[#f2ede4] shadow-[0_0_80px_rgba(0,0,0,0.95),inset_1px_0_0_rgba(255,255,255,0.08)] flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 border border-[#ddd6cb]/40 bg-[#ddd6cb]/10 flex items-center justify-center">
                <ShoppingBag size={16} className="text-[#ddd6cb]" />
              </div>
              <div>
                <h2 className="font-display-luxury text-lg font-light text-[#f2ede4] tracking-wide">
                  {checkoutStep === 'cart' && 'Atelier Shopping Bag'}
                  {checkoutStep === 'shipping' && 'White-Glove Delivery Escort'}
                  {checkoutStep === 'payment' && 'Sovereign Settlement'}
                  {checkoutStep === 'confirmed' && 'Allocation Confirmed'}
                </h2>
                <p className="text-[9.5px] font-mono-luxury uppercase tracking-[0.25em] text-[#8c867d]">
                  {cartItems.length} Sartorial {cartItems.length === 1 ? 'Piece' : 'Pieces'}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 border border-white/10 hover:border-[#ddd6cb]/60 text-white/60 hover:text-[#ddd6cb] transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* STEP 1: CART ITEMS VIEW */}
          {checkoutStep === 'cart' && (
            <>
              {/* Complimentary Courier Progress Bar */}
              <div className="px-6 py-3 bg-[#11100e] border-b border-white/[0.06] text-xs font-mono-luxury">
                <div className="flex items-center justify-between text-[11px] mb-1.5">
                  <span className="text-[#b5aba0]">
                    {subtotal >= threshold ? (
                      <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                        <Sparkles size={12} /> Complimentary Courier Flight Escort Unlocked
                      </span>
                    ) : (
                      <span>
                        Add{' '}
                        <strong className="text-white">{formatCurrency(threshold - subtotal)}</strong>{' '}
                        for Complimentary Courier Escort
                      </span>
                    )}
                  </span>
                  <span className="text-[#ddd6cb] font-bold">{progressPercent}%</span>
                </div>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#ddd6cb] to-[#ece6dc] transition-all duration-500 rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Items Scrollable Container */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                {cartItems.length === 0 ? (
                  <div className="py-24 text-center space-y-4">
                    <ShoppingBag size={48} className="mx-auto text-white/20" />
                    <p className="font-serif-luxury text-lg text-[#9e9587]">
                      Your atelier bag is currently unoccupied.
                    </p>
                    <p className="text-xs font-mono-luxury text-[#7a756d] max-w-xs mx-auto">
                      Explore our singular hooded sculptures and cowl pullovers.
                    </p>
                    <button
                      onClick={onClose}
                      className="px-6 py-2.5 rounded-lg bg-[#ddd6cb] text-[#060607] font-mono-luxury text-xs uppercase tracking-widest font-bold"
                    >
                      Explore The Collection
                    </button>
                  </div>
                ) : (
                  cartItems.map((item, idx) => {
                    const itemPrice = getProductPrice(item.product);

                    return (
                      <div
                        key={`${item.product.id}-${item.size}-${item.swatch}-${idx}`}
                        className="p-4 bg-white/[0.025] border border-white/[0.09] flex gap-4 hover:border-[#ddd6cb]/40 transition-all"
                      >
                        {/* Thumbnail */}
                        <div className="w-20 aspect-[3/4] overflow-hidden bg-black shrink-0 border border-white/10">
                          <img
                            src={item.product.primaryImage}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        {/* Garment Details */}
                        <div className="flex-1 flex flex-col justify-between py-0.5">
                          <div className="space-y-1">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="font-display-luxury text-sm text-[#f2ede4] leading-tight">
                                {item.product.name}
                              </h4>
                              <button
                                onClick={() => {
                                  tactileAudio.playClick();
                                  onRemoveItem(idx);
                                }}
                                className="text-white/30 hover:text-red-400 p-1 transition-colors"
                                title="Remove piece"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>

                            <div className="text-[11px] font-mono-luxury text-[#9e9587]">
                              Size: <strong className="text-white">{item.size}</strong> • Finish:{' '}
                              <strong className="text-white">{item.swatch}</strong>
                            </div>
                            <div className="text-[10px] font-mono-luxury text-[#8c867d]">
                              {item.product.mill}
                            </div>
                          </div>

                          <div className="flex items-center justify-between pt-2">
                            {/* Quantity Stepper */}
                            <div className="flex items-center gap-2 bg-black/40 border border-white/10 rounded-lg p-1">
                              <button
                                onClick={() => {
                                  tactileAudio.playClick();
                                  onUpdateQuantity(idx, item.quantity - 1);
                                }}
                                className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white"
                              >
                                <Minus size={11} />
                              </button>
                              <span className="font-mono-luxury text-xs px-2 font-bold">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => {
                                  tactileAudio.playClick();
                                  onUpdateQuantity(idx, item.quantity + 1);
                                }}
                                className="p-1 rounded hover:bg-white/10 text-white/60 hover:text-white"
                              >
                                <Plus size={11} />
                              </button>
                            </div>

                            {/* Item Total */}
                            <div className="font-mono-luxury text-xs font-semibold text-[#f2ede4]">
                              {formatCurrency(itemPrice * item.quantity)}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}

                {/* Spanish Cedar Keepsake Gift Chest Toggle */}
                {cartItems.length > 0 && (
                  <div className="p-4 bg-gradient-to-r from-[#161310] to-[#0e0c0a] border border-[#ddd6cb]/35 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <Gift size={16} className="text-[#ddd6cb]" />
                        <span className="text-xs font-mono-luxury uppercase tracking-wider text-[#f2ede4] font-semibold">
                          Spanish Cedar Wardrobe Chest
                        </span>
                      </div>
                      <input
                        type="checkbox"
                        checked={includeCedarChest}
                        onChange={(e) => {
                          tactileAudio.playClick();
                          setIncludeCedarChest(e.target.checked);
                        }}
                        className="w-4 h-4 accent-[#ddd6cb] rounded cursor-pointer"
                      />
                    </div>
                    <p className="text-[11px] font-serif-luxury text-[#a89e90] leading-relaxed">
                      Complimentary solid cedar keepsake chest with personalized brass nameplate,
                      silk garment bag, and hand-poured sealing wax stamp.
                    </p>
                  </div>
                )}

                {/* Promo Code Input */}
                {cartItems.length > 0 && (
                  <form onSubmit={handleApplyPromo} className="space-y-2 pt-1">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag
                          size={13}
                          className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40"
                        />
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Patron Privilege Code (e.g. PRIVE10)"
                          className="w-full pl-9 pr-3 py-2.5 bg-white/[0.02] border border-white/15 text-xs font-mono-luxury tracking-widest uppercase placeholder:text-white/30 focus:border-[#ddd6cb] focus:outline-none"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2.5 border border-[#ddd6cb]/45 text-[#ddd6cb] font-mono-luxury text-xs uppercase tracking-wider hover:bg-[#ddd6cb]/10 transition-colors"
                      >
                        Apply
                      </button>
                    </div>

                    {appliedPromo && (
                      <div className="text-[11px] font-mono-luxury text-emerald-400 flex items-center gap-1.5">
                        <Sparkles size={11} /> {appliedPromo.label} Applied (-{appliedPromo.discountPercent}%)
                      </div>
                    )}
                    {promoError && (
                      <div className="text-[11px] font-mono-luxury text-red-400">
                        {promoError}
                      </div>
                    )}
                  </form>
                )}
              </div>

              {/* Footer Summary & Checkout Button */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-white/10 space-y-4 bg-[#060607]">
                  <div className="space-y-2 text-xs font-mono-luxury text-[#b5aea3]">
                    <div className="flex justify-between">
                      <span className="text-[#8c867d]">Subtotal</span>
                      <span className="text-white">{formatCurrency(subtotal)}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400">
                        <span>Privé Privilege ({appliedPromo.code})</span>
                        <span>-{formatCurrency(discountAmount)}</span>
                      </div>
                    )}

                    <div className="flex justify-between">
                      <span className="text-[#8c867d]">White-Glove Courier Delivery</span>
                      <span className="text-[#ddd6cb] uppercase tracking-wider font-bold">
                        Complimentary
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span className="text-[#8c867d]">Taxes &amp; Custom Duties</span>
                      <span className="text-white/60">Included</span>
                    </div>

                    <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-semibold text-[#f2ede4]">
                      <span className="font-display-luxury text-base">Total Sovereign Value</span>
                      <span className="text-base font-bold text-[#ddd6cb]">
                        {formatCurrency(finalTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      setCheckoutStep('shipping');
                    }}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#ddd6cb] to-[#ece6dc] text-[#060607] font-mono-luxury text-xs font-bold tracking-[0.25em] uppercase hover:scale-[1.01] transition-all flex items-center justify-center gap-2 shadow-xl"
                  >
                    <span>Proceed to White-Glove Dispatch</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </>
          )}

          {/* STEP 2: SHIPPING / PATRON DETAILS */}
          {checkoutStep === 'shipping' && (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#ddd6cb]">
                  Step 2 of 3 • Delivery Escort
                </span>
                <h3 className="font-display-luxury text-xl text-[#f2ede4]">
                  Patron Delivery Coordinates
                </h3>
                <p className="text-xs font-serif-luxury text-[#9e9587]">
                  All shipments are hand-delivered by private bonded courier with signature required.
                </p>
              </div>

              <div className="space-y-4 text-xs font-mono-luxury">
                <div>
                  <label className="text-[10px] uppercase text-[#8c867d] block mb-1">
                    Patron Full Name
                  </label>
                  <input
                    type="text"
                    value={shippingForm.name}
                    onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })}
                    className="w-full p-3 rounded-lg bg-white/[0.02] border border-white/10 text-white focus:border-[#ddd6cb] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase text-[#8c867d] block mb-1">
                      Private Email
                    </label>
                    <input
                      type="email"
                      value={shippingForm.email}
                      onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })}
                      className="w-full p-3 rounded-lg bg-white/[0.02] border border-white/10 text-white focus:border-[#ddd6cb] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#8c867d] block mb-1">
                      Courier Contact Number
                    </label>
                    <input
                      type="tel"
                      value={shippingForm.phone}
                      onChange={(e) => setShippingForm({ ...shippingForm, phone: e.target.value })}
                      className="w-full p-3 rounded-lg bg-white/[0.02] border border-white/10 text-white focus:border-[#ddd6cb] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-[#8c867d] block mb-1">
                    Private Residence / Penthouse Address
                  </label>
                  <input
                    type="text"
                    value={shippingForm.address}
                    onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })}
                    className="w-full p-3 rounded-lg bg-white/[0.02] border border-white/10 text-white focus:border-[#ddd6cb] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] uppercase text-[#8c867d] block mb-1">City</label>
                    <input
                      type="text"
                      value={shippingForm.city}
                      onChange={(e) => setShippingForm({ ...shippingForm, city: e.target.value })}
                      className="w-full p-3 rounded-lg bg-white/[0.02] border border-white/10 text-white focus:border-[#ddd6cb] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] uppercase text-[#8c867d] block mb-1">
                      Postal Code / PIN
                    </label>
                    <input
                      type="text"
                      value={shippingForm.postalCode}
                      onChange={(e) =>
                        setShippingForm({ ...shippingForm, postalCode: e.target.value })
                      }
                      className="w-full p-3 rounded-lg bg-white/[0.02] border border-white/10 text-white focus:border-[#ddd6cb] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase text-[#8c867d] block mb-1">
                    Courier Escort Instructions
                  </label>
                  <textarea
                    rows={2}
                    value={shippingForm.instructions}
                    onChange={(e) =>
                      setShippingForm({ ...shippingForm, instructions: e.target.value })
                    }
                    className="w-full p-3 rounded-lg bg-white/[0.02] border border-white/10 text-white focus:border-[#ddd6cb] focus:outline-none"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => setCheckoutStep('cart')}
                  className="px-5 py-3.5 rounded-xl border border-white/10 text-white/60 hover:text-white font-mono-luxury text-xs uppercase"
                >
                  Back
                </button>
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    setCheckoutStep('payment');
                  }}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#ddd6cb] to-[#ece6dc] text-[#060607] font-mono-luxury text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2"
                >
                  <span>Continue to Settlement</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PAYMENT METHOD */}
          {checkoutStep === 'payment' && (
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#ddd6cb]">
                  Step 3 of 3 • Sovereign Settlement
                </span>
                <h3 className="font-display-luxury text-xl text-[#f2ede4]">Select Method</h3>
                <p className="text-xs font-serif-luxury text-[#9e9587]">
                  All transactions encrypted via 256-bit Swiss cryptographic vaults.
                </p>
              </div>

              {/* Methods options */}
              <div className="space-y-3 font-mono-luxury text-xs">
                {/* 1. Titanium Black Card */}
                <div
                  onClick={() => {
                    tactileAudio.playClick();
                    setPaymentMethod('card');
                  }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'border-[#ddd6cb] bg-[#ddd6cb]/10 shadow-[0_0_15px_rgba(221,214,203,0.2)]'
                      : 'border-white/10 bg-white/[0.02] text-[#8c867d]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2.5 text-white font-bold">
                      <CreditCard size={16} className="text-[#ddd6cb]" />
                      <span>Titanium Black Card / Visa Infinite</span>
                    </div>
                    <span className="text-[10px] text-[#ddd6cb]">Instant Auth</span>
                  </div>
                  <p className="text-[11px] font-serif-luxury text-[#9e9587]">
                    Zero foreign transaction surcharges with concierge receipt.
                  </p>
                </div>

                {/* 2. UPI / NetBanking (For INR) */}
                <div
                  onClick={() => {
                    tactileAudio.playClick();
                    setPaymentMethod('upi');
                  }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'upi'
                      ? 'border-[#ddd6cb] bg-[#ddd6cb]/10 shadow-[0_0_15px_rgba(221,214,203,0.2)]'
                      : 'border-white/10 bg-white/[0.02] text-[#8c867d]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2.5 text-white font-bold">
                      <Smartphone size={16} className="text-[#ddd6cb]" />
                      <span>Instant UPI • GPay / PhonePe / Cred</span>
                    </div>
                    <span className="text-[10px] text-emerald-400">Zero Fees</span>
                  </div>
                  <p className="text-[11px] font-serif-luxury text-[#9e9587]">
                    Direct tokenized settlement for high-value transactions.
                  </p>
                </div>

                {/* 3. Private Bank Wire */}
                <div
                  onClick={() => {
                    tactileAudio.playClick();
                    setPaymentMethod('wire');
                  }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    paymentMethod === 'wire'
                      ? 'border-[#ddd6cb] bg-[#ddd6cb]/10 shadow-[0_0_15px_rgba(221,214,203,0.2)]'
                      : 'border-white/10 bg-white/[0.02] text-[#8c867d]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2.5 text-white font-bold">
                      <Building2 size={16} className="text-[#ddd6cb]" />
                      <span>Private Banking Wire / Swift Remittance</span>
                    </div>
                    <span className="text-[10px] text-[#8c867d]">24h Hold</span>
                  </div>
                  <p className="text-[11px] font-serif-luxury text-[#9e9587]">
                    Invoice dispatched to Coutts, Lombard Odier, or Julius Baer representative.
                  </p>
                </div>
              </div>

              {/* Order Amount Review */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex items-center justify-between text-xs font-mono-luxury">
                <span className="text-[#8c867d] uppercase tracking-wider">Amount Authorized:</span>
                <span className="text-[#ddd6cb] font-bold text-base">
                  {formatCurrency(finalTotal)}
                </span>
              </div>

              {/* Buttons */}
              <div className="pt-4 flex items-center gap-3">
                <button
                  onClick={() => setCheckoutStep('shipping')}
                  className="px-5 py-3.5 rounded-xl border border-white/10 text-white/60 hover:text-white font-mono-luxury text-xs uppercase"
                >
                  Back
                </button>
                <button
                  onClick={handleCompleteOrder}
                  className="flex-1 py-3.5 rounded-xl bg-gradient-to-r from-[#ddd6cb] to-[#ece6dc] text-[#060607] font-mono-luxury text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-2 shadow-2xl"
                >
                  <span>Authorize Allocation</span>
                  <ShieldCheck size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: ORDER CONFIRMED */}
          {checkoutStep === 'confirmed' && (
            <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 text-center flex flex-col justify-center animate-fadeIn">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mx-auto flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)]">
                <CheckCircle2 size={32} />
              </div>

              <div className="space-y-2">
                <span className="text-[10px] font-mono-luxury uppercase tracking-[0.3em] text-[#ddd6cb]">
                  Sovereign Allocation Verified
                </span>
                <h3 className="font-display-luxury text-2xl text-[#f2ede4]">
                  Welcome to the Archive, Patron
                </h3>
                <p className="text-xs font-serif-luxury text-[#a89e90] max-w-sm mx-auto">
                  Your pieces have been allocated from the loom and assigned to your name. Your
                  Spanish Cedar chest is undergoing wax-seal engraving.
                </p>
              </div>

              {/* Serial Receipt */}
              <div className="p-4 rounded-xl bg-[#141210] border border-[#ddd6cb]/30 text-left font-mono-luxury text-xs space-y-2 max-w-sm mx-auto w-full">
                <div className="flex justify-between text-[11px] text-[#8c867d]">
                  <span>SERIAL ORDER ID</span>
                  <span className="text-[#ddd6cb] font-bold">{orderRef}</span>
                </div>
                <div className="flex justify-between text-[11px] text-[#8c867d]">
                  <span>ALLOCATED TO</span>
                  <span className="text-white">{shippingForm.name}</span>
                </div>
                <div className="flex justify-between text-[11px] text-[#8c867d]">
                  <span>DESTINATION</span>
                  <span className="text-white">
                    {shippingForm.city}, {shippingForm.country}
                  </span>
                </div>
                <div className="flex justify-between text-[11px] text-[#8c867d]">
                  <span>ESTIMATED ESCORT</span>
                  <span className="text-emerald-400">3 Business Days via Bonded Courier</span>
                </div>
              </div>

              <button
                onClick={resetCheckout}
                className="w-full max-w-sm mx-auto py-3.5 rounded-xl bg-[#ddd6cb] text-[#060607] font-mono-luxury text-xs uppercase tracking-widest font-bold hover:scale-[1.02] transition-transform shadow-xl"
              >
                Return to Atelier Collection
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
