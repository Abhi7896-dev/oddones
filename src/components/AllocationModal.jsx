import React, { useState } from 'react';
import { X, Check, Shield, AlertCircle, ArrowRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function AllocationModal({
  isOpen,
  onClose,
  product,
  patronName,
  onConfirmAllocation,
}) {
  const [selectedSize, setSelectedSize] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [allocationSerial, setAllocationSerial] = useState('');

  if (!isOpen || !product) return null;

  const handleApply = (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();

    const randomSerial = `ODD-01/${String(Math.floor(1 + Math.random() * 11)).padStart(2, '0')}-MXXVI`;
    setAllocationSerial(randomSerial);
    setIsConfirmed(true);

    onConfirmAllocation({
      ...product,
      chosenSize: selectedSize || product.sizes[0],
      serial: randomSerial,
    });
  };

  const handleReset = () => {
    setIsConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#1c1813] via-[#14110e] to-[#0a0907] border border-[#ddd6cb]/40 rounded-2xl p-7 sm:p-11 shadow-[0_30px_90px_rgba(0,0,0,0.95)] my-8">
        <button
          onClick={() => {
            tactileAudio.playClick();
            handleReset();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {!isConfirmed ? (
          <div>
            <div className="mb-8">
              <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#ddd6cb] block mb-2 font-semibold">
                Formal Allocation Protocol • For the Odd Ones
              </span>
              <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f2ede4]">
                {product.name}
              </h3>
              <p className="font-serif-luxury text-sm text-[#bcb1a0] mt-1">
                {product.edition} • {product.valuation} • Single Archival Drop
              </p>
            </div>

            {/* Scarcity Notice */}
            <div className="p-4 rounded-xl bg-[#ddd6cb]/10 border border-[#ddd6cb]/30 mb-6 flex items-start gap-3">
              <AlertCircle size={18} className="text-[#f2ede4] shrink-0 mt-0.5" />
              <div className="text-xs font-serif-luxury text-[#dfd7ca] leading-relaxed">
                <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#f2ede4] font-bold block mb-0.5">
                  Limited Quota Notice:
                </span>
                Only {product.remainingCount} worldwide allocations remain. Submission reserves your serialized unit in priority queue for 24 hours.
              </div>
            </div>

            <form onSubmit={handleApply} className="space-y-6">
              {/* Size Selector */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/50 mb-2">
                  Select Silhouette Calibration:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {product.sizes.map((size) => {
                    const isSelected = (selectedSize || product.sizes[0]) === size;
                    return (
                      <button
                        type="button"
                        key={size}
                        onClick={() => {
                          tactileAudio.playClick();
                          setSelectedSize(size);
                        }}
                        className={`p-3 rounded-xl border text-xs font-serif-luxury text-center transition-all ${
                          isSelected
                            ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-[#f2ede4] font-semibold'
                            : 'border-white/10 text-white/60 bg-white/[0.02]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Presentation */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1 text-xs">
                <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#ddd6cb] block">
                  Delivery & Presentation:
                </span>
                <p className="font-serif-luxury text-white/80">
                  {product.presentationBox}. Delivered via tracked private white-glove courier escort.
                </p>
              </div>

              {/* Patron Identification */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/50 mb-1.5">
                  Member Provenance Inscription:
                </label>
                <input
                  type="text"
                  defaultValue={patronName || ''}
                  placeholder="Your Name"
                  readOnly
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm font-serif-luxury text-[#dfd7ca] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4.5 bg-[#f2ede4] text-[#0a0908] hover:bg-[#ddd6cb] hover:text-[#060607] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-xl font-semibold shadow-2xl flex items-center justify-center gap-3"
              >
                <span>Authorize Allocation Hold</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.2)]">
              <Check size={28} />
            </div>

            <div>
              <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-emerald-400 block mb-2 font-semibold">
                Allocation Reserved
              </span>
              <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f2ede4]">
                Provenance Certificate Minted
              </h3>
            </div>

            <div className="p-6 rounded-xl bg-white/[0.03] border border-white/10 text-left space-y-3 font-mono-luxury text-xs">
              <div className="flex justify-between border-b border-white/[0.05] pb-2">
                <span className="text-white/40 uppercase">Allotment Serial</span>
                <span className="text-[#f2ede4] font-bold tracking-wider">{allocationSerial}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.05] pb-2">
                <span className="text-white/40 uppercase">Masterwork</span>
                <span className="text-[#f2ede4]">{product.name}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.05] pb-2">
                <span className="text-white/40 uppercase">Member of Record</span>
                <span className="text-[#f2ede4]">{patronName || 'ODD ONE Member'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40 uppercase">Escort Protocol</span>
                <span className="text-emerald-400">Reserved for White-Glove Courier</span>
              </div>
            </div>

            <p className="font-serif-luxury text-sm text-[#bab0a0] leading-relaxed max-w-md mx-auto">
              Your piece has been held in priority status. Our private concierge liaison will contact you within 4 hours to confirm your white-glove delivery or residence fitting.
            </p>

            <button
              onClick={handleReset}
              className="px-8 py-3.5 bg-[#ddd6cb] text-[#060607] font-mono-luxury text-xs uppercase tracking-[0.25em] rounded-xl hover:bg-white transition-colors font-semibold"
            >
              Return to Chamber
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
