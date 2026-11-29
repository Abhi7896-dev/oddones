import React, { useState } from 'react';
import { X, Package, Check, ShieldCheck, ArrowRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function SwatchOrderModal({ isOpen, onClose, patronName }) {
  const [address, setAddress] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();
    setConfirmed(true);
    setTimeout(() => {
      setConfirmed(false);
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-[#090909] border border-[#d4af37]/40 rounded-3xl p-6 sm:p-10 shadow-2xl my-8">
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {!confirmed ? (
          <div>
            <div className="mb-6">
              <div className="flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#d4af37] mb-1">
                <Package size={14} />
                <span>Textile Courier Dispatch</span>
              </div>
              <h3 className="font-display-luxury text-2xl uppercase tracking-wider text-white">
                The Tactile Swatch Chest
              </h3>
              <p className="font-serif-luxury text-sm text-white/50 mt-1">
                4 hand-cut textile swatches in Spanish cedarwood keepsake box.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/50 mb-1">
                  Recipient Patron
                </label>
                <input
                  type="text"
                  defaultValue={patronName || 'Alexander Vane'}
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-2.5 text-sm font-serif-luxury text-white/80"
                />
              </div>

              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/50 mb-1">
                  Private Delivery Address
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter private residence or family office dispatch address..."
                  className="w-full bg-white/[0.03] border border-white/15 rounded-xl px-4 py-2.5 text-sm font-serif-luxury text-white placeholder-white/20 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <div className="p-3 bg-white/[0.02] border border-white/10 rounded-xl text-xs font-mono-luxury flex justify-between items-center text-white/70">
                <span>Presentation Chest Fee:</span>
                <span className="text-[#d4af37] font-bold">$120 (Credited to First Allotment)</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-white text-black hover:bg-[#d4af37] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all rounded-xl font-medium flex items-center justify-center gap-2 shadow-xl"
              >
                <span>Authorize Courier Dispatch</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <Check size={24} />
            </div>
            <h4 className="font-display-luxury text-xl uppercase text-white">
              Courier Dispatched
            </h4>
            <p className="font-serif-luxury text-sm text-white/60 max-w-xs mx-auto">
              Your cedarwood swatch chest has been prepared for tracked private courier dispatch.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
