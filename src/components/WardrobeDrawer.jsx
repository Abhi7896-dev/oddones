import React, { useState } from 'react';
import { X, Trash2, ArrowRight, CheckCircle2, Shield, Sparkles } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function WardrobeDrawer({
  isOpen,
  onClose,
  wardrobeItems,
  onRemoveItem,
  patronName,
  activeTier,
}) {
  const [isDispatched, setIsDispatched] = useState(false);

  if (!isOpen) return null;

  const totalValue = wardrobeItems.reduce((acc, item) => {
    const num = parseInt(item.valuation.replace(/[^0-9]/g, ''), 10) || 0;
    return acc + num;
  }, 0);

  const handleFinalize = () => {
    tactileAudio.playVaultUnlock();
    setIsDispatched(true);
    setTimeout(() => {
      setIsDispatched(false);
      onClose();
    }, 4500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-md transition-all duration-500">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#090909] border-l border-white/10 p-6 sm:p-8 flex flex-col justify-between shadow-2xl">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-white/10 mb-6">
              <div>
                <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#d4af37] block">
                  Private Wardrobe Capsule
                </span>
                <h3 className="font-display-luxury text-xl text-white uppercase mt-0.5">
                  Reserved Allotments ({wardrobeItems.length})
                </h3>
              </div>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  onClose();
                }}
                className="p-2 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items List */}
            {wardrobeItems.length === 0 ? (
              <div className="py-20 text-center">
                <span className="font-mono-luxury text-xs text-white/30 uppercase tracking-widest block mb-2">
                  Your Wardrobe Is Empty
                </span>
                <p className="font-serif-luxury text-sm text-white/50 max-w-xs mx-auto">
                  Browse Cycle IV archetypes and request an allocation to hold your serialized piece.
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[58vh] overflow-y-auto pr-1">
                {wardrobeItems.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="p-4 rounded-xl bg-white/[0.02] border border-white/10 flex gap-4 items-center justify-between"
                  >
                    <img
                      src={item.images?.main}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg border border-white/10 shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="font-mono-luxury text-[9px] text-[#d4af37] uppercase tracking-wider block">
                        {item.serial || item.ref}
                      </span>
                      <h4 className="font-display-luxury text-sm text-white truncate">
                        {item.name}
                      </h4>
                      <p className="font-serif-luxury text-xs text-white/50">
                        {item.chosenSize || 'Taille I'} • {item.packaging === 'hinoki' ? 'Hinoki Box' : 'Cedar Chest'}
                      </p>
                      <span className="font-mono-luxury text-xs text-white/80 block mt-1">
                        {item.valuation}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        onRemoveItem(index);
                      }}
                      className="p-2 text-white/30 hover:text-red-400 transition-colors"
                      title="Release Allocation"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer & Dispatch Action */}
          {wardrobeItems.length > 0 && (
            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-center font-mono-luxury text-xs">
                <span className="text-white/40 uppercase tracking-widest">Total Valuation</span>
                <span className="text-white font-bold text-base">
                  ${totalValue.toLocaleString()}
                </span>
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/[0.05] rounded-lg">
                <span className="font-mono-luxury text-[9px] text-white/40 uppercase tracking-widest block">
                  Delivery Protocol
                </span>
                <span className="font-serif-luxury text-xs text-white/70 block mt-0.5">
                  White-glove private courier in Spanish Cedar / Hinoki keepsakes.
                </span>
              </div>

              {isDispatched ? (
                <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-xl flex items-center gap-3 text-emerald-400 font-mono-luxury text-xs">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>Allocation dispatched to Private Salon. Atelier contact pending.</span>
                </div>
              ) : (
                <button
                  onClick={handleFinalize}
                  className="w-full py-4 bg-white text-black hover:bg-[#d4af37] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-xl font-medium shadow-2xl flex items-center justify-center gap-2"
                >
                  <span>Dispatch To Atelier Liaison</span>
                  <ArrowRight size={14} />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
