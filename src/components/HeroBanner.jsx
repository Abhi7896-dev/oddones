import React from 'react';
import { ArrowRight, Compass, Lock } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { OddOneMonogram } from './BrandLogo';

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
      detail: 'Spanish cedar chest & silver plate',
    },
  ];

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-between pt-28 sm:pt-32 pb-12 px-5 sm:px-10 max-w-7xl mx-auto w-full border-b border-[#ddd6cb]/[0.08]">
      {/* Center-Left Editorial Split */}
      <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-8">
        {/* Left: Crest-Anchored Brand Statement (7 cols) */}
        <div className="lg:col-span-7 space-y-7">
          <div className="flex items-center gap-4">
            <OddOneMonogram className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" glow />
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-px bg-[#ddd6cb]/50" />
                <span className="font-mono-luxury text-[10px] tracking-[0.34em] uppercase text-[#ddd6cb]">
                  Cycle IV · For the Odd Ones
                </span>
              </div>
              <span className="block font-mono-luxury text-[9px] tracking-[0.28em] uppercase text-[#7a756d]">
                Architectural Couture &amp; Private Allocation
              </span>
            </div>
          </div>

          <h1 className="font-display-luxury text-4xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-[0.06em] text-[#f2ede4] leading-[1.06] uppercase">
            <span className="text-platinum-gradient">The Odd On</span>
            <span className="inline-flex items-center ml-1.5 sm:ml-2.5 align-baseline">
              <svg
                className="w-6 h-7 sm:w-9 sm:h-10 lg:w-11 lg:h-12 -mb-1 sm:-mb-1.5 overflow-visible text-[#ddd6cb]"
                viewBox="0 0 20 22"
                fill="none"
                stroke="currentColor"
              >
                <line x1="1" y1="3" x2="19" y2="3" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="1" y1="11" x2="17" y2="11" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="1" y1="19" x2="19" y2="19" strokeWidth="2.4" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            <span className="italic font-serif-luxury font-normal tracking-normal text-[#9e978d] normal-case text-3xl sm:text-5xl lg:text-6xl">
              Never Multiplied.
            </span>
          </h1>

          <p className="font-serif-luxury text-base sm:text-lg text-[#b5aea3] max-w-lg leading-relaxed">
            Priced for the sensory weight of the touch. Cut strictly across{' '}
            <span className="text-[#f2ede4] italic">Specials</span> and{' '}
            <span className="text-[#f2ede4] italic">Originals</span>.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={() => {
                tactileAudio.playClick();
                onExploreClick();
              }}
              className="px-7 py-3.5 bg-[#ddd6cb] hover:bg-[#f2ede4] text-[#060607] font-mono-luxury text-[10.5px] font-bold tracking-[0.22em] uppercase transition-all flex items-center gap-2.5 shadow-[0_10px_30px_rgba(221,214,203,0.12)]"
            >
              <span>Enter Archive</span>
              <ArrowRight size={13} />
            </button>

            <button
              onClick={() => {
                tactileAudio.playClick();
                onLookbookClick();
              }}
              className="px-6 py-3.5 border border-[#ddd6cb]/20 hover:border-[#ddd6cb]/60 text-[#f2ede4] hover:bg-white/[0.04] font-mono-luxury text-[10.5px] tracking-[0.22em] uppercase transition-all flex items-center gap-2"
            >
              <Compass size={13} />
              <span>Lookbook</span>
            </button>

            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                onVaultClick();
              }}
              className="px-5 py-3.5 border border-[#ddd6cb]/15 text-[#b5aea3] hover:text-[#f2ede4] hover:border-[#ddd6cb]/45 hover:bg-white/[0.03] font-mono-luxury text-[10px] tracking-[0.2em] uppercase transition-all flex items-center gap-2"
            >
              <Lock size={12} />
              <span>Privé Vault</span>
            </button>
          </div>
        </div>

        {/* Right: Single Minimalist Runway Plate with Crest Seal (5 cols) */}
        <div className="lg:col-span-5">
          <div
            onClick={() => {
              tactileAudio.playClick();
              onExploreClick();
            }}
            className="group relative aspect-[4/5] max-h-[540px] w-full overflow-hidden bg-[#0e0e11] border border-[#ddd6cb]/15 hover:border-[#ddd6cb]/45 transition-all duration-700 cursor-pointer shadow-[0_30px_80px_rgba(0,0,0,0.85)]"
          >
            <img
              src="https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1400&q=95"
              alt="ODD ON≡ Cycle IV Monolith"
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.04]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/90 via-transparent to-[#060607]/30 pointer-events-none" />

            {/* Subtle Top-Right Monogram Watermark */}
            <div className="absolute top-4 right-4 opacity-70 group-hover:opacity-100 transition-opacity">
              <OddOneMonogram className="w-9 h-9" glow />
            </div>

            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
              <div>
                <span className="font-mono-luxury text-[9px] tracking-[0.28em] uppercase text-[#ddd6cb] block">
                  Commission 01 · Specials
                </span>
                <span className="font-display-luxury text-lg text-[#f2ede4]">
                  The Monolith Cowl
                </span>
              </div>
              <ArrowRight
                size={15}
                className="text-[#ddd6cb] group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Authenticity Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 border border-[#ddd6cb]/10 divide-y sm:divide-y-0 sm:divide-x divide-[#ddd6cb]/10 bg-[#0b0b0d]/80 backdrop-blur-md">
        {authenticityPillars.map((item) => (
          <div key={item.index} className="p-4 sm:p-5 space-y-1">
            <div className="flex items-center gap-2 font-mono-luxury text-[9.5px] tracking-[0.24em] uppercase text-[#ddd6cb]">
              <span>{item.index}</span>
              <span className="text-[#7a756d]">·</span>
              <span>{item.title}</span>
            </div>
            <p className="font-serif-luxury text-xs text-[#9e978d] italic">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
