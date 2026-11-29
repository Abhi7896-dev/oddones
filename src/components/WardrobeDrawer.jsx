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
        <div className="w-screen max-w-md bg-gradient-to-b from-[#181512] via-[#12100d] to-[#0a0907] border-l border-[#382f25] p-6 sm:p-8 flex flex-col justify-between shadow-[0_0_80px_rgba(0,0,0,0.9)]">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-[#2d261e] mb-6">
              <div>
                <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#c99a45] block">
                  Private Wardrobe Capsule
                </span>
                <h3 className="font-display-luxury text-xl text-[#f5f2eb] uppercase mt-0.5">
                  Reserved Allotments ({wardrobeItems.length})
                </h3>
              </div>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  onClose();
                }}
                className="p-2 rounded-full border border-[#383025] text-[#8e8474] hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items List */}
            {wardrobeItems.length === 0 ? (
              <div className="py-20 text-center">
                <span className="font-mono-luxury text-xs text-[#7d7364] uppercase tracking-widest block mb-2">
                  Your Wardrobe Is Empty
                </span>
                <p className="font-serif-luxury text-sm text-[#bab0a0] max-w-xs mx-auto">
                  Browse Cycle IV hooded archetypes and request an allocation to hold your serialized piece.
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[58vh] overflow-y-auto pr-1">
                {wardrobeItems.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="p-4 rounded-xl bg-[#14120f]/80 border border-[#2d261e] flex gap-4 items-center justify-between shadow-sm"
                  >
                    <img
                      src={item.images?.main}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg border border-[#383025] shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="font-mono-luxury text-[9px] text-[#e8c77e] uppercase tracking-wider block font-semibold">
                        {item.serial || item.ref}
                      </span>
                      <h4 className="font-display-luxury text-sm text-[#f5f2eb] truncate">
                        {item.name}
                      </h4>
                      <p className="font-serif-luxury text-xs text-[#9e9382]">
                        {item.chosenSize || 'Taille I'} • {item.packaging === 'hinoki' ? 'Hinoki Box' : 'Cedar Chest'}
                      </p>
                      <span className="font-mono-luxury text-xs text-[#dfd7ca] block mt-1">
                        {item.valuation}
                      </span>
                    </div>

                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        onRemoveItem(index);
                      }}
                      className="p-2 text-[#7d7364] hover:text-red-400 transition-colors"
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
            <div className="pt-6 border-t border-[#2d261e] space-y-4">
              <div className="flex justify-between items-center font-mono-luxury text-xs">
                <span className="text-[#8e8474] uppercase tracking-widest">Total Valuation</span>
                <span className="text-[#f5f2eb] font-bold text-base">
                  ${totalValue.toLocaleString()}
                </span>
              </div>

              <div className="p-3 bg-[#14120f]/80 border border-[#26211a] rounded-lg">
                <span className="font-mono-luxury text-[9px] text-[#7d7364] uppercase tracking-widest block">
                  Delivery Protocol
                </span>
                <span className="font-serif-luxury text-xs text-[#bab0a0] block mt-0.5">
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
                  className="w-full py-4 bg-[#ede7dc] text-[#12100e] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-xl font-medium shadow-2xl flex items-center justify-center gap-2"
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
