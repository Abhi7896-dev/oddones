import React, { useState } from 'react';
import { X, Check, Shield, Box, Sparkles, AlertCircle, ArrowRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function AllocationModal({
  isOpen,
  onClose,
  garment,
  patronName,
  onConfirmAllocation,
}) {
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedPackaging, setSelectedPackaging] = useState('cedar');
  const [patronNote, setPatronNote] = useState('');
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [allocationSerial, setAllocationSerial] = useState('');

  if (!isOpen || !garment) return null;

  const handleApply = (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();

    const randomSerial = `ODD-IV/${garment.ref.replace(/[^0-9]/g, '') || '01'}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setAllocationSerial(randomSerial);
    setIsConfirmed(true);

    onConfirmAllocation({
      ...garment,
      chosenSize: selectedSize || garment.sizes[0],
      packaging: selectedPackaging,
      serial: randomSerial,
      patronNote,
    });
  };

  const handleReset = () => {
    setIsConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#090909] border border-white/15 rounded-3xl p-6 sm:p-10 shadow-2xl my-8">
        {/* Close Button */}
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
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#d4af37] mb-1">
                <Shield size={13} />
                <span>Formal Allocation Protocol</span>
              </div>
              <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-white">
                {garment.name}
              </h3>
              <p className="font-serif-luxury text-sm text-white/50 mt-1">
                {garment.ref} • {garment.valuation} • {garment.tactileSpecs.gsm} GSM Archival Weave
              </p>
            </div>

            {/* Scarcity Alert */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 mb-6 flex items-start gap-3">
              <AlertCircle size={18} className="text-[#d4af37] shrink-0 mt-0.5" />
              <div className="text-xs font-serif-luxury text-white/80 leading-relaxed">
                <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#d4af37] font-bold block mb-0.5">
                  Limited Quota Notice:
                </span>
                Only {garment.allocationRemaining} worldwide units remain for Cycle IV. Submission holds
                your serial number in priority queue for 24 hours.
              </div>
            </div>

            <form onSubmit={handleApply} className="space-y-6">
              {/* Size Selector */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/60 mb-2">
                  Select Silhouette Calibration:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {garment.sizes.map((size) => {
                    const isSelected = (selectedSize || garment.sizes[0]) === size;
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
                            ? 'border-[#d4af37] bg-[#d4af37]/10 text-white font-semibold'
                            : 'border-white/10 text-white/60 bg-white/[0.02] hover:border-white/30'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Packaging Selection */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/60 mb-2">
                  Presentation Keepsake Case:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div
                    onClick={() => {
                      tactileAudio.playClick();
                      setSelectedPackaging('cedar');
                    }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedPackaging === 'cedar'
                        ? 'border-[#d4af37] bg-[#d4af37]/10'
                        : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <span className="font-display-luxury text-sm text-white block">
                      Spanish Cedar Chest
                    </span>
                    <span className="font-serif-luxury text-xs text-white/50 block mt-1">
                      Moth-repelling cedar with engraved sterling silver plaque.
                    </span>
                  </div>

                  <div
                    onClick={() => {
                      tactileAudio.playClick();
                      setSelectedPackaging('hinoki');
                    }}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedPackaging === 'hinoki'
                        ? 'border-[#d4af37] bg-[#d4af37]/10'
                        : 'border-white/10 bg-white/[0.02]'
                    }`}
                  >
                    <span className="font-display-luxury text-sm text-white block">
                      Japanese Hinoki Box
                    </span>
                    <span className="font-serif-luxury text-xs text-white/50 block mt-1">
                      Hand-planed natural aromatic cypress crafted in Kiso, Japan.
                    </span>
                  </div>
                </div>
              </div>

              {/* Patron Identification */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/60 mb-2">
                  Patron Name for Provenance Certificate:
                </label>
                <input
                  type="text"
                  defaultValue={patronName || 'Alexander Vane'}
                  readOnly
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm font-serif-luxury text-white/70 focus:outline-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 bg-white text-black hover:bg-[#d4af37] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-xl font-medium shadow-2xl flex items-center justify-center gap-3"
              >
                <span>Authorize Allocation Hold</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="text-center py-4 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <Check size={28} />
            </div>

            <div>
              <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-emerald-400 block mb-2">
                Allocation Reserved
              </span>
              <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-white">
                Provenance Certificate Minted
              </h3>
            </div>

            <div className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 text-left space-y-3 font-mono-luxury text-xs">
              <div className="flex justify-between border-b border-white/[0.06] pb-2">
                <span className="text-white/40 uppercase">Allotment Serial</span>
                <span className="text-[#d4af37] font-bold tracking-wider">{allocationSerial}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.06] pb-2">
                <span className="text-white/40 uppercase">Garment Archetype</span>
                <span className="text-white">{garment.name}</span>
              </div>
              <div className="flex justify-between border-b border-white/[0.06] pb-2">
                <span className="text-white/40 uppercase">Patron of Record</span>
                <span className="text-white">{patronName || 'Alexander Vane'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/40 uppercase">Assigned Loom Status</span>
                <span className="text-emerald-400">Reserved in Wardrobe</span>
              </div>
            </div>

            <p className="font-serif-luxury text-sm text-white/60 leading-relaxed max-w-md mx-auto">
              Your piece has been sequestered in your Private Wardrobe capsule. Our master atelier will contact your liaison within 24 hours to schedule white-glove delivery or salon fitting.
            </p>

            <button
              onClick={handleReset}
              className="px-8 py-3.5 bg-[#d4af37] text-black font-mono-luxury text-xs uppercase tracking-[0.25em] rounded-xl hover:bg-white transition-colors"
            >
              Return to Archive
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
