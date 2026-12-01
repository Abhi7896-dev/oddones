import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function HeroBanner({
  onExploreClick,
  onLookbookClick,
  onVaultClick,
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
    <section className="relative pt-28 sm:pt-36 pb-16 px-5 sm:px-10 max-w-7xl mx-auto w-full">
      {/* Minimalist Two-Column Editorial Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pb-16 border-b border-[#E6E5E2]">
        {/* Left: Calm Typographic Statement (7 cols) */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-px bg-[#111111]" />
            <span className="font-crest-luxury text-[10.5px] tracking-[0.38em] uppercase text-[#666662]">
              CYCLE IV · FOR THE ODD ONES
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[4.5rem] text-[#111111] leading-[1.02]">
            <span className="font-crest-luxury font-normal tracking-[0.14em] uppercase">
              The Odd On
            </span>
            <span className="inline-flex items-center ml-1.5 sm:ml-2.5 align-baseline">
              <svg
                className="w-6 h-7 sm:w-9 sm:h-10 lg:w-11 lg:h-12 -mb-1 sm:-mb-1.5 overflow-visible text-[#111111]"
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
            <span className="italic font-serif-luxury font-light tracking-[-0.02em] text-[#5A5A56] text-4xl sm:text-6xl lg:text-[4.25rem]">
              Never Multiplied.
            </span>
          </h1>

          <p className="font-serif-luxury text-lg sm:text-xl text-[#4A4A48] max-w-lg leading-relaxed">
            Architectural garments cut strictly across{' '}
            <span className="text-[#111111] italic">Specials</span> and{' '}
            <span className="text-[#111111] italic">Originals</span>.
            Woven for tactile permanence.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              onClick={() => {
                tactileAudio.playClick();
                onExploreClick();
              }}
              className="px-7 py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-crest-luxury text-[10.5px] tracking-[0.28em] uppercase transition-colors flex items-center gap-3"
            >
              <span>Enter Archive</span>
              <ArrowRight size={13} />
            </button>

            <button
              onClick={() => {
                tactileAudio.playClick();
                onLookbookClick();
              }}
              className="px-6 py-3.5 border border-[#D4D3CE] hover:border-[#111111] text-[#111111] bg-white hover:bg-[#F7F7F5] font-crest-luxury text-[10.5px] tracking-[0.26em] uppercase transition-colors flex items-center gap-2.5"
            >
              <Compass size={13} />
              <span>Lookbook</span>
            </button>

            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                onVaultClick();
              }}
              className="px-4 py-3.5 text-[#666662] hover:text-[#111111] font-crest-luxury text-[10px] tracking-[0.26em] uppercase transition-colors underline underline-offset-4 decoration-[#D4D3CE] hover:decoration-[#111111]"
            >
              Private Vault
            </button>
          </div>
        </div>

        {/* Right: Clean Gallery Plate with Floating First-Post Graphic (5 cols) */}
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

          {/* Floating Graphic */}
          <div
            onClick={() => {
              tactileAudio.playClick();
              onLookbookClick();
            }}
            data-cursor="inspect"
            className="hidden sm:block absolute -bottom-6 -left-10 lg:-left-14 w-36 md:w-44 bg-white p-2 border border-[#E6E5E2] shadow-[0_24px_60px_rgba(17,17,17,0.12)] animate-float-gentle cursor-pointer z-10 hover:border-[#111111] transition-colors"
            title="ODD ON≡ · The Monolith Cowl"
          >
            <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F7F5]">
              <img
                src="https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1400&q=95"
                alt="The Monolith Cowl"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="pt-1.5 flex items-center justify-between font-mono-luxury text-[8.5px] tracking-[0.2em] uppercase text-[#787873]">
              <span>ODD ON≡</span>
              <span>01</span>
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
            <p className="font-serif-luxury text-sm text-[#666662] italic">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
