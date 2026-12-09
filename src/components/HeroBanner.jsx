import React from 'react';
import { ArrowRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function HeroBanner({
  onExploreClick,
}) {
  const authenticityPillars = [
    {
      index: '01',
      title: 'Single-Origin Looms',
      detail: 'Kashmiri pashmina & Varanasi raw silk',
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
      title: 'Cedar Presentation',
      detail: 'Deodar cedar chest & brass plate',
    },
  ];

  return (
    <section className="relative pt-24 sm:pt-36 pb-12 sm:pb-16 px-5 sm:px-10 max-w-7xl mx-auto w-full">
      {/* Minimalist Two-Column Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center pb-12 sm:pb-16 border-b border-[#E6E5E2]">
        {/* Left: Calm Typographic Statement (7 cols) */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-px bg-[#111111]" />
            <span className="font-sans font-semibold text-[10.5px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.22em] uppercase text-[#4A4A48]">
              Cycle IV · For the Odd Ones
            </span>
          </div>

          <h1 className="text-[2rem] sm:text-6xl lg:text-[4.5rem] text-[#111111] leading-[1.04]">
            <span className="font-crest-luxury font-normal tracking-[0.1em] sm:tracking-[0.14em] uppercase">
              The Odd On
            </span>
            <span className="inline-flex items-center ml-1.5 sm:ml-2.5 align-baseline">
              <svg
                className="w-5 h-6 sm:w-9 sm:h-10 lg:w-11 lg:h-12 -mb-1 sm:-mb-1.5 overflow-visible text-[#111111]"
                viewBox="0 0 20 22"
                fill="none"
                stroke="currentColor"
              >
                <line x1="1" y1="3" x2="19" y2="3" strokeWidth="2.1" strokeLinecap="round" />
                <line x1="1" y1="11" x2="17" y2="11" strokeWidth="2.1" strokeLinecap="round" />
                <line x1="1" y1="19" x2="19" y2="19" strokeWidth="2.1" strokeLinecap="round" />
              </svg>
            </span>
            <br />
            <span className="italic font-serif-luxury font-light tracking-[-0.02em] text-[#5A5A56] text-[2rem] sm:text-6xl lg:text-[4.25rem]">
              Never Multiplied.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#3D3D3A] max-w-lg leading-relaxed">
            Architectural garments cut strictly across{' '}
            <span className="text-[#111111] font-medium">Specials</span> and{' '}
            <span className="text-[#111111] font-medium">Originals</span>.
            Woven for tactile permanence.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => {
                tactileAudio.playClick();
                onExploreClick();
              }}
              className="px-7 py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-sans font-medium text-xs tracking-[0.18em] uppercase transition-colors flex items-center gap-3"
            >
              <span>Explore Collection</span>
              <ArrowRight size={13} />
            </button>

          </div>
        </div>

        {/* Right: Clean Gallery Plate (5 cols) */}
        <div className="lg:col-span-5 relative">
          <div
            onClick={() => {
              tactileAudio.playClick();
              onExploreClick();
            }}
            data-cursor="inspect"
            className="group cursor-pointer space-y-3"
          >
            <div className="relative aspect-[4/5] max-h-[540px] w-full overflow-hidden bg-[#060607]">
              <img
                src="/first-post.png"
                alt="ODD ON≡ Specials Showcase"
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              <div>
                <span className="font-mono-luxury text-[9.5px] tracking-[0.24em] uppercase text-[#787873] block">
                  Commission 01 · Specials
                </span>
                <span className="font-display-luxury text-base text-[#111111]">
                  ODD ON≡ · Specials
                </span>
              </div>
              <ArrowRight
                size={15}
                className="text-[#787873] group-hover:text-[#111111] group-hover:translate-x-1 transition-all"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 4-Column Specification Strip */}
      <div className="pt-10 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {authenticityPillars.map((item) => (
          <div key={item.index} className="space-y-1.5">
            <div className="flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.2em] uppercase text-[#111111]">
              <span className="text-[#8A8A85]">{item.index}</span>
              <span>·</span>
              <span>{item.title}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#4A4A48]">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
