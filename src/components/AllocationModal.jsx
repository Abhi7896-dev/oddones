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
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#1c1813] via-[#14110e] to-[#0a0907] border border-[#3b3226] rounded-3xl p-6 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.9)] my-8">
        {/* Close Button */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            handleReset();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-[#3b3226] text-[#8e8474] hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {!isConfirmed ? (
          <div>
            {/* Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#c99a45] mb-1">
                <Shield size={13} />
                <span>Formal Allocation Protocol</span>
              </div>
              <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f5f2eb]">
                {garment.name}
              </h3>
              <p className="font-serif-luxury text-sm text-[#bab0a0] mt-1">
                {garment.ref} • {garment.valuation} • {garment.tactileSpecs.gsm} GSM Archival Weave
              </p>
            </div>

            {/* Scarcity Alert */}
            <div className="p-4 rounded-xl bg-[#c99a45]/10 border border-[#c99a45]/30 mb-6 flex items-start gap-3">
              <AlertCircle size={18} className="text-[#e8c77e] shrink-0 mt-0.5" />
              <div className="text-xs font-serif-luxury text-[#dfd7ca] leading-relaxed">
                <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#e8c77e] font-bold block mb-0.5">
                  Limited Quota Notice:
                </span>
                Only {garment.allocationRemaining} worldwide units remain for Cycle IV. Submission holds
                your serial number in priority queue for 24 hours.
              </div>
            </div>

            <form onSubmit={handleApply} className="space-y-6">
              {/* Size Selector */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#9e9382] mb-2">
                  Select Silhouette Calibration:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                            ? 'border-[#c99a45] bg-[#c99a45]/15 text-[#f5f2eb] font-semibold shadow-sm'
                            : 'border-[#2d261e] text-[#a99e8e] bg-[#14120f]/60 hover:border-[#42392c]'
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
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#9e9382] mb-2">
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
                        ? 'border-[#c99a45] bg-[#c99a45]/15 shadow-sm'
                        : 'border-[#2d261e] bg-[#14120f]/60 hover:border-[#42392c]'
                    }`}
                  >
                    <span className="font-display-luxury text-sm text-[#f5f2eb] block">
                      Spanish Cedar Chest
                    </span>
                    <span className="font-serif-luxury text-xs text-[#a99e8e] block mt-1">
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
                        ? 'border-[#c99a45] bg-[#c99a45]/15 shadow-sm'
                        : 'border-[#2d261e] bg-[#14120f]/60 hover:border-[#42392c]'
                    }`}
                  >
                    <span className="font-display-luxury text-sm text-[#f5f2eb] block">
                      Japanese Hinoki Box
                    </span>
                    <span className="font-serif-luxury text-xs text-[#a99e8e] block mt-1">
                      Hand-planed natural aromatic cypress crafted in Kiso, Japan.
                    </span>
                  </div>
                </div>
              </div>

              {/* Patron Identification */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#9e9382] mb-2">
                  Patron Name for Provenance Certificate:
                </label>
                <input
                  type="text"
                  defaultValue={patronName || 'Alexander Vane'}
                  readOnly
                  className="w-full bg-[#14120f] border border-[#2d261e] rounded-xl px-4 py-3 text-sm font-serif-luxury text-[#dfd7ca] focus:outline-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 bg-[#ede7dc] text-[#12100e] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-xl font-medium shadow-2xl flex items-center justify-center gap-3"
              >
                <span>Authorize Allocation Hold</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        ) : (
          /* Confirmation Screen */
          <div className="text-center py-4 space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.2)]">
              <Check size={28} />
            </div>

            <div>
              <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-emerald-400 block mb-2">
                Allocation Reserved
              </span>
              <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f5f2eb]">
                Provenance Certificate Minted
              </h3>
            </div>

            <div className="p-6 rounded-2xl bg-[#14120f]/80 border border-[#2d261e] text-left space-y-3 font-mono-luxury text-xs shadow-inner">
              <div className="flex justify-between border-b border-[#242019] pb-2">
                <span className="text-[#7d7364] uppercase">Allotment Serial</span>
                <span className="text-[#e8c77e] font-bold tracking-wider">{allocationSerial}</span>
              </div>
              <div className="flex justify-between border-b border-[#242019] pb-2">
                <span className="text-[#7d7364] uppercase">Garment Archetype</span>
                <span className="text-[#f5f2eb]">{garment.name}</span>
              </div>
              <div className="flex justify-between border-b border-[#242019] pb-2">
                <span className="text-[#7d7364] uppercase">Patron of Record</span>
                <span className="text-[#f5f2eb]">{patronName || 'Alexander Vane'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#7d7364] uppercase">Assigned Loom Status</span>
                <span className="text-emerald-400">Reserved in Wardrobe</span>
              </div>
            </div>

            <p className="font-serif-luxury text-sm text-[#bab0a0] leading-relaxed max-w-md mx-auto">
              Your piece has been sequestered in your Private Wardrobe capsule. Our master atelier will contact your liaison within 24 hours to schedule white-glove delivery or salon fitting.
            </p>

            <button
              onClick={handleReset}
              className="px-8 py-3.5 bg-[#c99a45] text-black font-mono-luxury text-xs uppercase tracking-[0.25em] rounded-xl hover:bg-white transition-colors shadow-lg font-medium"
            >
              Return to Archive
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
