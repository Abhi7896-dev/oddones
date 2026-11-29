import React from 'react';
import { Fingerprint } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Hero({ onExploreClick, onLabClick, isVaultUnlocked }) {
  return (
    <section className="relative min-h-[94vh] flex flex-col justify-between pt-36 sm:pt-48 pb-20 px-6 sm:px-12 max-w-7xl mx-auto overflow-hidden">
      {/* Background Architectural Watermark Coordinates */}
      <div className="absolute top-28 right-8 hidden md:block text-right select-none pointer-events-none">
        <p className="font-mono-luxury text-[10px] tracking-[0.35em] text-[#6d6355]/40 uppercase">
          Biella • Milan • Kyoto • Zurich
        </p>
        <p className="font-mono-luxury text-[9px] tracking-[0.28em] text-[#c99a45]/40 mt-1">
          Loom Cycle IV / Restricted Quota
        </p>
      </div>

      {/* Top Scarcity Whisper */}
      <div className="max-w-xl">
        <div className="inline-flex items-center gap-3 px-3.5 py-1.5 rounded-full border border-[#383126] bg-[#1a1714]/60 mb-8 backdrop-blur-sm shadow-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span className="font-mono-luxury text-[10px] tracking-[0.25em] text-[#cfc7b9] uppercase">
            Strict Allocation: Max 1 Per Patron
          </span>
        </div>

        <h2 className="font-serif-luxury text-sm sm:text-base tracking-[0.3em] uppercase text-[#9e9382] mb-3">
          The Architecture of Touch
        </h2>
      </div>

      {/* Hero Core - Monumental Negative Space & Provocative Copy */}
      <div className="my-auto py-12 sm:py-20 max-w-4xl">
        <h1 className="font-display-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.18em] uppercase text-[#f7f3ec] font-light leading-[1.08] mb-8">
          The Odd On<span className="inline-flex items-center ml-1 sm:ml-3 align-baseline self-center">
            <svg
              className="w-6 h-7 sm:w-10 sm:h-11 md:w-12 md:h-13 lg:w-14 lg:h-15 -mb-1 sm:-mb-2 overflow-visible text-[#e8c77e]"
              viewBox="0 0 20 24"
              fill="none"
              stroke="currentColor"
            >
              <line x1="1" y1="3" x2="19" y2="3" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="1" y1="12" x2="15.5" y2="12" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="1" y1="21" x2="19" y2="21" strokeWidth="2.4" strokeLinecap="round" />
            </svg>
          </span> <br />
          <span className="italic font-serif-luxury text-[#9e9484] font-normal">Is Never</span> Multiplied.
        </h1>

        <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#d4cbba] font-light leading-relaxed max-w-2xl mb-10">
          Priced not for the silhouette, but for the sensory weight of the touch.
          Single-digit hooded sculptures cut from archival yarn. We do not list hundreds of items.
          We release single archetypes.
        </p>

        {/* Minimalist Action Controls */}
        <div className="flex flex-wrap items-center gap-5 pt-4">
          <button
            onClick={() => {
              tactileAudio.playClick();
              onExploreClick();
            }}
            className="group px-8 py-4 bg-[#ede7dc] text-[#12100e] text-xs font-mono-luxury tracking-[0.25em] uppercase hover:bg-[#c99a45] hover:text-black transition-all duration-500 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex items-center gap-3 font-medium"
          >
            <span>Inspect Cycle IV</span>
            <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
          </button>

          <button
            onClick={() => {
              tactileAudio.playClick();
              onLabClick();
            }}
            className="px-8 py-4 border border-[#3b3328] text-[#dcd4c6] hover:text-white hover:border-[#c99a45] hover:bg-[#c99a45]/10 text-xs font-mono-luxury tracking-[0.25em] uppercase transition-all duration-300 bg-[#161411]/50 backdrop-blur-sm flex items-center gap-3"
          >
            <Fingerprint size={14} className="text-[#c99a45]" />
            <span>The Tactile Lab (GSM)</span>
          </button>
        </div>
      </div>

      {/* Bottom Metadata - Whispered Luxury & Scarcity Ledger */}
      <div className="pt-16 border-t border-[#29241d] grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#786e60]">
            01 / Cycle Quota
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-[#f2ece2] tracking-wide mt-1 block">
            46 Units Globally
          </span>
          <span className="font-mono-luxury text-[10px] text-[#e6b865] tracking-widest mt-0.5 block">
            39 Claimed • 7 Remain
          </span>
        </div>

        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#786e60]">
            02 / Touch Metric
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-[#f2ece2] tracking-wide mt-1 block">
            Up to 950 GSM
          </span>
          <span className="font-mono-luxury text-[10px] text-[#9a8f7e] tracking-widest mt-0.5 block">
            Italian Cashmere & Andean Vicuña
          </span>
        </div>

        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#786e60]">
            03 / Discretion Policy
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-[#f2ece2] tracking-wide mt-1 block">
            Zero External Logos
          </span>
          <span className="font-mono-luxury text-[10px] text-[#9a8f7e] tracking-widest mt-0.5 block">
            Concealed Silk-woven Serial
          </span>
        </div>

        <div>
          <span className="block font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#786e60]">
            04 / Provenance
          </span>
          <span className="font-serif-luxury text-lg sm:text-xl text-[#f2ece2] tracking-wide mt-1 block">
            Irreversible Allotment
          </span>
          <span className="font-mono-luxury text-[10px] text-[#c99a45] tracking-widest mt-0.5 block">
            Numbered Certificate
          </span>
        </div>
      </div>
    </section>
  );
}
