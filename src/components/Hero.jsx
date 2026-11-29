import React from 'react';
import { ArrowDown } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Hero({ onExploreClick }) {
  return (
    <section className="relative min-h-[96vh] flex flex-col justify-between pt-44 sm:pt-56 pb-20 px-8 sm:px-14 max-w-7xl mx-auto overflow-hidden">
      {/* Top Subtle Rarity Marker */}
      <div className="flex items-center gap-3">
        <span className="w-1.5 h-1.5 rounded-full bg-[#c99a45]"></span>
        <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#c99a45] font-semibold">
          Cycle IV • 3 Singular Sculptures • For the Odd Ones
        </span>
      </div>

      {/* Hero Core - Monumental Breath & Provocative Negative Space */}
      <div className="my-auto py-16 sm:py-24 max-w-4xl">
        <h1 className="font-display-luxury text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.16em] uppercase text-[#f7f4ec] font-light leading-[1.06] mb-10">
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
          <span className="italic font-serif-luxury text-white/30 font-normal">Is Never</span> Multiplied.
        </h1>

        <p className="font-serif-luxury text-xl sm:text-2xl md:text-3xl text-[#d4cbba] font-light leading-relaxed max-w-2xl mb-8">
          Priced not for the silhouette, but for the sensory weight of the touch.
          We will never list hundreds of items.
          We commission only three hooded sculptures per cycle.
        </p>

        <p className="font-mono-luxury text-xs text-[#c99a45] tracking-[0.3em] uppercase mb-12 font-semibold">
          — For the Odd Ones
        </p>

        <div>
          <button
            onClick={() => {
              tactileAudio.playClick();
              onExploreClick();
            }}
            className="group px-9 py-4 bg-[#ede7dc] text-[#0a0908] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs tracking-[0.25em] uppercase transition-all duration-500 shadow-2xl flex items-center gap-3 font-semibold"
          >
            <span>Enter The Archive</span>
            <ArrowDown size={13} className="group-hover:translate-y-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Bottom Minimal Rarity Line */}
      <div className="pt-10 border-t border-white/[0.05] flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-mono-luxury text-white/35 gap-4">
        <span>STRICT ALLOCATION ONLY</span>
        <span className="text-[#c99a45]">35 TOTAL UNITS WORLDWIDE • NO RESTOCKS</span>
        <span>ARCHIVAL YARN HARVEST</span>
      </div>
    </section>
  );
}
