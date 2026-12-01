import React, { useState } from 'react';
import { CreditCard, Ruler, Check, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { PATRON_TIERS, PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function PatronAccountView({
  patronName,
  activeTier,
  onOpenCardModal,
  onTrackOrder,
  wishlist = [],
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  currency = 'INR',
}) {
  const [isEditingMeasurements, setIsEditingMeasurements] = useState(false);
  const [unit, setUnit] = useState('in'); // 'in' | 'cm' | 'mm' | 'ft'
  const [measurements, setMeasurements] = useState({
    neck: 16.5,
    chest: 42.0,
    shoulder: 19.0,
    sleeve: 34.5,
    waist: 33.0,
    inseam: 32.0,
  });
  const [saveSuccess, setSaveSuccess] = useState(false);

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

  const handleSaveMeasurements = (e) => {
    e.preventDefault();
    tactileAudio.playClick();
    setIsEditingMeasurements(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const orderHistory = [
    {
      id: 'OO-MMXXVI-8492-S',
      piece: 'The Monolith Cowl Hood',
      edition: 'Edition 01 · Batch IV',
      date: '24 Nov 2026',
      status: 'In Flight via Bonded Courier',
      value: '₹3,15,000 / $3,800',
    },
    {
      id: 'OO-MMXXVI-6124-A',
      piece: 'The Raw Silk Habotai Cowl',
      edition: 'Summer Run 24',
      date: '12 Oct 2026',
      status: 'Delivered in Cedar Chest',
      value: '₹1,45,000 / $1,750',
    },
  ];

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
              Patron Record #AT-2026-9921 · Altamount Road Chambers
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            tactileAudio.playCardFlip();
            onOpenCardModal();
          }}
          className="px-5 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
        >
          <CreditCard size={14} />
          <span>View Titanium Pass</span>
        </button>
      </div>

      {/* Privileges Grid */}
      <div className="space-y-4">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
          Sovereign Privileges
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
          Wardrobe Allocation Ledger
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
                  Track Escort
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
