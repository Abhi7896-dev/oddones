import React from 'react';
import { ArrowDown, Fingerprint, ShieldCheck } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Hero({ onExploreClick, onLabClick, isVaultUnlocked }) {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between pt-36 sm:pt-48 pb-20 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Background Micro Coordinates / Provenance */}
      <div className="absolute top-28 right-8 hidden md:block text-right">
        <p className="font-mono-luxury text-[10px] tracking-[0.3em] text-white/20 uppercase">
          Biella • Milan • Kyoto • Zurich
        </p>
        <p className="font-mono-luxury text-[9px] tracking-[0.25em] text-[#d4af37]/40 mt-1">
          Loom Cycle IV / Restricted Quota
        </p>
      </div>

      {/* Top Scarcity Micro-Whisper */}
      <div className="max-w-xl">
        <div className="inline-flex items-center gap-3 px-3 py-1 rounded-full border border-white/10 bg-white/[0.02] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span className="font-mono-luxury text-[10px] tracking-[0.25em] text-white/60 uppercase">
            Strict Allocation: Max 1 Per Patron
          </span>
        </div>

        <h2 className="font-serif-luxury text-sm sm:text-base tracking-[0.3em] uppercase text-white/50 mb-3">
          The Architecture of Touch
        </h2>
      </div>

      {/* Hero Core - Monumental Negative Space & Provocative Copy */}
      <div className="my-auto py-12 sm:py-20 max-w-4xl">
        <h1 className="font-display-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.18em] uppercase text-[#f7f5f0] font-light leading-[1.08] mb-8">
          The Odd On<span className="inline-flex items-center ml-1 sm:ml-3 align-baseline self-center">
            <svg
              className="w-6 h-7 sm:w-10 sm:h-11 md:w-12 md:h-13 lg:w-14 lg:h-15 -mb-1 sm:-mb-2 overflow-visible"
              viewBox="0 0 20 24"
              fill="none"
              stroke="currentColor"
            >
              <line x1="1" y1="3" x2="19" y2="3" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="1" y1="12" x2="15" y2="12" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="1" y1="21" x2="19" y2="21" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span> <br />
          <span className="italic font-serif-luxury text-white/40 font-normal">Is Never</span> Multiplied.
        </h1>

        <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-white/70 font-light leading-relaxed max-w-2xl mb-10">
          Priced not for the silhouette, but for the sensory weight of the touch.
          Single-digit garments cut from archival yarn. We do not list hundreds of items.
          We release single archetypes.
        </p>

        {/* Minimalist Action Controls */}
        <div className="flex flex-wrap items-center gap-5 pt-4">
          <button
            onClick={() => {
              tactileAudio.playClick();
              onExploreClick();
            }}
            className="group px-8 py-4 bg-white text-black text-xs font-mono-luxury tracking-[0.25em] uppercase hover:bg-[#d4af37] transition-all duration-500 shadow-2xl flex items-center gap-3"
          >
            <span>Inspect Cycle IV</span>
            <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
          </button>

          <button
            onClick={() => {
              tactileAudio.playClick();
              onLabClick();
            }}
            className="px-8 py-4 border border-white/20 text-white/80 hover:text-white hover:border-[#d4af37] text-xs font-mono-luxury tracking-[0.25em] uppercase transition-all duration-300 bg-white/[0.02] flex items-center gap-3"
          >
            <Fingerprint size={14} className="text-[#d4af37]" />
            <span>The Tactile Lab (GSM)</span>
          </button>
        </div>
      </div>

      {/* Bottom Metadata - Whispered Luxury & Scarcity Ledger */}
      <div className="pt-16 border-t border-white/[0.08] grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-white/35">
            01 / Cycle Quota
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-white/90 tracking-wide mt-1 block">
            46 Units Globally
          </span>
          <span className="font-mono-luxury text-[10px] text-amber-500/80 tracking-widest mt-0.5 block">
            38 Claimed • 8 Remain
          </span>
        </div>

        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-white/35">
            02 / Touch Metric
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-white/90 tracking-wide mt-1 block">
            Up to 900 GSM
          </span>
          <span className="font-mono-luxury text-[10px] text-white/50 tracking-widest mt-0.5 block">
            Pure Italian & Andean Yarn
          </span>
        </div>

        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-white/35">
            03 / Discretion Policy
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-white/90 tracking-wide mt-1 block">
            Zero External Logos
          </span>
          <span className="font-mono-luxury text-[10px] text-white/50 tracking-widest mt-0.5 block">
            Concealed Silk-woven Serial
          </span>
        </div>

        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-white/35">
            04 / Provenance
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-white/90 tracking-wide mt-1 block">
            Irreversible Allotment
          </span>
          <span className="font-mono-luxury text-[10px] text-[#d4af37] tracking-widest mt-0.5 block">
            Numbered Certificate
          </span>
        </div>
      </div>
    </section>
  );
}
