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
      <div className="relative w-full max-w-lg bg-gradient-to-b from-[#1c1813] via-[#14110e] to-[#0a0907] border border-[#c99a45]/40 rounded-3xl p-6 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.9)] my-8">
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-[#3b3226] text-[#8e8474] hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {!confirmed ? (
          <div>
            <div className="mb-6">
              <div className="flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#c99a45] mb-1">
                <Package size={14} />
                <span>Textile Courier Dispatch</span>
              </div>
              <h3 className="font-display-luxury text-2xl uppercase tracking-wider text-[#f5f2eb]">
                The Tactile Swatch Chest
              </h3>
              <p className="font-serif-luxury text-sm text-[#bab0a0] mt-1">
                4 hand-cut textile swatches in Spanish cedarwood keepsake box.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#9e9382] mb-1">
                  Recipient Patron
                </label>
                <input
                  type="text"
                  defaultValue={patronName || 'Alexander Vane'}
                  className="w-full bg-[#14120f] border border-[#2d261e] rounded-xl px-4 py-2.5 text-sm font-serif-luxury text-[#dfd7ca]"
                />
              </div>

              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#9e9382] mb-1">
                  Private Delivery Address
                </label>
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Enter private residence or family office dispatch address..."
                  className="w-full bg-[#14120f] border border-[#383025] rounded-xl px-4 py-2.5 text-sm font-serif-luxury text-[#f5f2eb] placeholder-[#6d6355] focus:outline-none focus:border-[#c99a45]"
                />
              </div>

              <div className="p-3 bg-[#14120f]/80 border border-[#2b251e] rounded-xl text-xs font-mono-luxury flex justify-between items-center text-[#dfd7ca]">
                <span>Presentation Chest Fee:</span>
                <span className="text-[#e8c77e] font-bold">$120 (Credited to First Allotment)</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#ede7dc] text-[#12100e] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all rounded-xl font-medium flex items-center justify-center gap-2 shadow-xl"
              >
                <span>Authorize Courier Dispatch</span>
                <ArrowRight size={14} />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <Check size={24} />
            </div>
            <h4 className="font-display-luxury text-xl uppercase text-[#f5f2eb]">
              Courier Dispatched
            </h4>
            <p className="font-serif-luxury text-sm text-[#bab0a0] max-w-xs mx-auto">
              Your cedarwood swatch chest has been prepared for tracked private courier dispatch.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
