import React from 'react';
import { ArrowRight, Compass, Lock } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function HeroBanner({
  onExploreClick,
  onLookbookClick,
  onVaultClick,
}) {
  const authenticityPillars = [
    {
      index: '01',
      title: 'Single-Estate Mills',
      detail: 'Biella cashmere & Kyoto raw silk',
    },
    {
      index: '02',
      title: '0% Synthetics',
      detail: 'Zero polyester, nylon, or plastic',
    },
    {
      index: '03',
      title: 'Numbered Runs',
      detail: 'Single-digit global allocations',
    },
    {
      index: '04',
      title: 'Cedar Escort',
      detail: 'Spanish cedar chest & brass plate',
    },
  ];

  return (
    <section className="relative min-h-[88vh] flex flex-col justify-between pt-32 pb-12 px-5 sm:px-10 max-w-7xl mx-auto w-full border-b border-white/[0.06]">
      {/* Center-Left Editorial Split */}
      <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center py-8">
        {/* Left: Minimalist Brand Statement (7 cols) */}
        <div className="lg:col-span-7 space-y-7">
          <div className="flex items-center gap-3">
            <span className="w-8 h-px bg-[#c99a45]" />
            <span className="font-mono-luxury text-[10px] tracking-[0.34em] uppercase text-[#c99a45]">
              Cycle IV · For the Odd Ones
            </span>
          </div>

          <h1 className="font-display-luxury text-4xl sm:text-6xl lg:text-7xl font-light tracking-[0.1em] text-[#fbf8f2] leading-[1.06] uppercase">
            The Odd On
            <span className="inline-flex items-center ml-1 sm:ml-2 align-baseline">
              <svg
                className="w-6 h-7 sm:w-9 sm:h-10 lg:w-12 lg:h-13 -mb-1 sm:-mb-1.5 overflow-visible text-[#c99a45]"
                viewBox="0 0 20 24"
                fill="none"
                stroke="currentColor"
              >
                <line x1="1" y1="3" x2="19" y2="3" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="1" y1="12" x2="15.5" y2="12" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="1" y1="21" x2="19" y2="21" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            <span className="italic font-serif-luxury font-normal text-white/35">
              Never Multiplied.
            </span>
          </h1>

          <p className="font-serif-luxury text-base sm:text-lg text-[#a89e90] max-w-lg leading-relaxed">
            Priced for the sensory weight of the touch. Cut strictly across Specials and Originals.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                tactileAudio.playClick();
                onExploreClick();
              }}
              className="px-7 py-3.5 bg-[#c99a45] hover:bg-[#d8ab56] text-[#080706] font-mono-luxury text-[10.5px] font-bold tracking-[0.22em] uppercase transition-all flex items-center gap-2.5"
            >
              <span>Enter Archive</span>
              <ArrowRight size={13} />
            </button>

            <button
              onClick={() => {
                tactileAudio.playClick();
                onLookbookClick();
              }}
              className="px-6 py-3.5 border border-white/15 hover:border-[#c99a45]/60 text-[#fbf8f2] hover:text-[#c99a45] font-mono-luxury text-[10.5px] tracking-[0.22em] uppercase transition-colors flex items-center gap-2"
            >
              <Compass size={13} />
              <span>Escort Lookbook</span>
            </button>

            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                onVaultClick();
              }}
              className="px-5 py-3.5 border border-[#c99a45]/30 text-[#c99a45] hover:bg-[#c99a45]/10 font-mono-luxury text-[10px] tracking-[0.2em] uppercase transition-colors flex items-center gap-2"
            >
              <Lock size={12} />
              <span>Vault</span>
            </button>
          </div>
        </div>

        {/* Right: Single Minimalist Runway Plate (5 cols) */}
        <div className="lg:col-span-5">
          <div
            onClick={() => {
              tactileAudio.playClick();
              onExploreClick();
            }}
            className="group relative aspect-[4/5] max-h-[520px] w-full overflow-hidden bg-[#12100e] border border-white/[0.08] hover:border-[#c99a45]/40 transition-all duration-700 cursor-pointer"
          >
            <img
              src="https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1400&q=95"
              alt="ODD ON≡ Cycle IV Monolith"
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/85 via-transparent to-[#090807]/20 pointer-events-none" />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <span className="font-mono-luxury text-[9px] tracking-[0.28em] uppercase text-[#c99a45] block">
                  Commission 01
                </span>
                <span className="font-display-luxury text-lg text-[#fbf8f2]">
                  The Monolith Cowl
                </span>
              </div>
              <ArrowRight
                size={15}
                className="text-[#c99a45] group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Authenticity Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-white/[0.06] divide-y sm:divide-y-0 sm:divide-x divide-white/[0.06] bg-[#090807]/60 backdrop-blur-md">
        {authenticityPillars.map((item) => (
          <div key={item.index} className="p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-2 font-mono-luxury text-[9.5px] tracking-[0.24em] uppercase text-[#c99a45]">
              <span>{item.index}</span>
              <span>·</span>
              <span>{item.title}</span>
            </div>
            <p className="font-serif-luxury text-xs text-[#9e9587] italic">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
