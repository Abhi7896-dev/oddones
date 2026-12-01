import React from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import { OddOneMonogram } from './BrandLogo';

/**
 * ODD ON≡ Allocation Slip Dialogue
 * Displays an architectural confirmation slip whenever a garment is added to the ledger,
 * summarizing the user's exact piece, size, finish choice, provenance, and price.
 */
export default function BagConfirmationModal({
  allocation,
  onClose,
  onOpenLedger,
  currency = 'INR',
  cartCount = 0,
}) {
  if (!allocation) return null;

  const { product, size, swatch } = allocation;

  const swatchObj =
    product.swatches?.find((s) => s.name === swatch) || product.swatches?.[0];

  const getProductPrice = (p) => {
    if (currency === 'USD') return p.price;
    if (currency === 'EUR') return p.priceEur || Math.round(p.price * 0.92);
    if (currency === 'GBP') return p.priceGbp || Math.round(p.price * 0.78);
    return p.priceInr;
  };

  const formatPrice = (p) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    const amount = getProductPrice(p);
    return `${curr.symbol}${amount.toLocaleString(curr.locale)}`;
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 bg-black/25 backdrop-blur-xs animate-fadeIn">
      {/* Backdrop click closes */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl bg-white border border-[#111111] shadow-[0_28px_70px_rgba(17,17,17,0.14)] animate-modal-slide overflow-hidden">
        {/* Top Registration Strip */}
        <div className="px-6 py-4 border-b border-[#E6E5E2] bg-[#F7F7F5] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <OddOneMonogram className="w-5 h-5" tone="dark" />
            <span className="font-crest-luxury text-[10.5px] tracking-[0.32em] uppercase text-[#111111]">
              ODD ON≡ · Allocation Slip
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-emerald-700">
              <Check size={12} /> Recorded in Ledger ({cartCount})
            </span>
            <button
              onClick={() => {
                tactileAudio.playClick();
                onClose();
              }}
              className="p-1 text-[#666662] hover:text-[#111111] transition-colors"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Body: Asymmetric Specimen Card */}
        <div className="p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center">
          {/* Left: Portrait Plate (4 cols) */}
          <div className="sm:col-span-4">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F7F5] border border-[#E6E5E2]">
              <img
                src={product.primaryImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Selection Specification Ledger (8 cols) */}
          <div className="sm:col-span-8 space-y-5">
            <div className="space-y-1">
              <span className="font-mono-luxury text-[9.5px] tracking-[0.24em] uppercase text-[#787873] block">
                {product.category === 'specials' ? 'Odd Ones Specials' : 'Odd Ones Originals'} · {product.edition || 'House Run'}
              </span>
              <h3 className="font-serif-luxury italic font-light text-2xl sm:text-3xl text-[#111111] leading-tight">
                {product.name}
              </h3>
              <p className="font-serif-luxury text-sm italic text-[#666662]">
                {product.subtitle}
              </p>
            </div>

            {/* Exact User Selection Rows */}
            <div className="border-t border-b border-[#E6E5E2] divide-y divide-[#E6E5E2] text-xs">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="font-mono-luxury text-[10px] uppercase tracking-[0.2em] text-[#787873]">
                  Selected Size
                </span>
                <span className="font-mono-luxury text-[#111111] font-medium">
                  {size}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="font-mono-luxury text-[10px] uppercase tracking-[0.2em] text-[#787873]">
                  Finish Choice
                </span>
                <span className="inline-flex items-center gap-2 font-mono-luxury text-[#111111]">
                  {swatchObj?.hex && (
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/20"
                      style={{ backgroundColor: swatchObj.hex }}
                    />
                  )}
                  <span>{swatch}</span>
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="font-mono-luxury text-[10px] uppercase tracking-[0.2em] text-[#787873]">
                  Origin
                </span>
                <span className="font-serif-luxury italic text-sm text-[#4A4A48] text-right">
                  {product.mill}
                </span>
              </div>

              <div className="py-2.5 flex items-center justify-between gap-4">
                <span className="font-mono-luxury text-[10px] uppercase tracking-[0.2em] text-[#787873]">
                  Allocation Value
                </span>
                <span className="font-mono-luxury text-sm font-semibold text-[#111111]">
                  {formatPrice(product)}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  onClose();
                  onOpenLedger();
                }}
                className="flex-1 py-3 px-5 bg-[#111111] hover:bg-[#2B2B29] text-white font-crest-luxury text-[10px] tracking-[0.24em] uppercase transition-colors flex items-center justify-center gap-2"
              >
                <span>Open Ledger</span>
                <ArrowRight size={13} />
              </button>

              <button
                onClick={() => {
                  tactileAudio.playClick();
                  onClose();
                }}
                className="py-3 px-5 border border-[#D4D3CE] hover:border-[#111111] text-[#111111] bg-white font-crest-luxury text-[10px] tracking-[0.22em] uppercase transition-colors"
              >
                Shop More
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
