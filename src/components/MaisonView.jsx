import React, { useState } from 'react';
import { ShieldCheck, Crown, Feather, ArrowRight, Plus, Minus } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';

export default function MaisonView({ onExploreCollection, onOpenConcierge }) {
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(0);

  const questionnaire = [
    {
      num: '01',
      q: 'Why "Odd Ones"?',
      a: 'Because permanence is never found in the crowd. Every piece is cut in odd, unrepeated quantities—1, 3, 5, or 7—for individuals who dress for weight, silence, and touch rather than seasonal approval.',
    },
    {
      num: '02',
      q: 'Why Indian Handlooms & Heritage Fibers?',
      a: 'India holds centuries of unbroken mastery in hand-spun Kashmiri pashmina, Varanasi raw mulberry silk, and extra-long staple Suvin cotton. We work directly with master weavers so every gram of cloth is traceable to its origin.',
    },
    {
      num: '03',
      q: 'Why Zero Synthetics?',
      a: 'Polyester, nylon, and elastane age poorly and trap heat. Pure natural fibers breathe, soften over decades, and hold a clean architectural drape without chemical stiffening.',
    },
    {
      num: '04',
      q: 'Why Are Patterns Retired After Each Run?',
      a: 'Mass production dilutes the hand of the weaver. Once a single-digit batch is allocated, that exact cloth and cut are permanently archived.',
    },
    {
      num: '05',
      q: 'How Do Private Residence Fittings Work?',
      a: 'We operate no public retail stores. Upon request, a master tailor visits your residence or suite for personal measurements and complimentary adjustments.',
    },
  ];

  const origins = [
    {
      region: 'Pampore & Srinagar · Kashmir',
      craft: 'Double-Faced Pashmina',
      detail: 'Hand-spun and slow-woven on wooden looms for dense, self-supporting drape.',
    },
    {
      region: 'Varanasi & Chanderi · India',
      craft: 'Unwashed Raw Silk',
      detail: 'Raw 32-momme mulberry silk with natural slub texture and zero chemical finish.',
    },
    {
      region: 'Coimbatore · Tamil Nadu',
      craft: 'Organic Suvin Loop-Knit',
      detail: 'Extra-long staple Suvin cotton knitted at low tension for enduring structure.',
    },
  ];

  const principles = [
    {
      num: '01',
      title: 'The Touch Over Logo',
      summary:
        'Priced not for visibility, but for the physical weight of unspun natural fibers against the skin.',
      detail:
        'Zero polyester, zero nylon, zero elastane. Only double-faced pashmina, Varanasi raw silk, and extra-long staple Suvin cotton.',
      icon: Feather,
    },
    {
      num: '02',
      title: 'Radical Scarcity',
      summary:
        'We reject mass production. When a loom cutting is assigned, the pattern is permanently retired.',
      detail:
        'Two distinct disciplines: Specials (Singular Hooded Sculptures) and Originals (Foundational Geometry). Single-digit allocations worldwide.',
      icon: Crown,
    },
    {
      num: '03',
      title: 'Deodar Cedar Archive',
      summary:
        'Every piece arrives sealed in Himalayan Deodar cedar with a serialized patron nameplate.',
      detail:
        'Aromatic wood naturally regulates humidity and preserves fiber integrity for generations. Delivered via insured courier.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="pt-32 pb-24 px-5 sm:px-10 max-w-6xl mx-auto space-y-20 animate-fadeIn">
      {/* Architectural About Header */}
      <EditorialHeading
        index="≡"
        kicker="ABOUT · ODD ON≡"
        title="For the Odd Ones"
        note="Founded on a single premise: true luxury is quiet, heavy in hand, and never multiplied."
      />

      {/* Two-Column Manifesto & Atelier Plate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 relative aspect-[4/5] bg-[#F7F7F5] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1200&q=95"
            alt="ODD ON≡ Atelier"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#787873] block">
              The House Philosophy
            </span>
            <h2 className="font-serif-luxury italic font-light text-3xl sm:text-4xl text-[#111111] leading-snug">
              Quiet Luxury, Gravitational Weight.
            </h2>
            <p className="font-serif-luxury text-base text-[#4A4A48] leading-relaxed">
              ODD ON≡ does not publish seasonal catalogs of hundreds of garments. We engineer singular objects—cut strictly from double-faced cashmere, raw silk, and vintage loopwheel cotton—produced in single-digit runs for patrons who value tactile permanence over noise.
            </p>
          </div>

          {/* Provenance Ledger */}
          <div className="divide-y divide-[#E6E5E2] border-t border-b border-[#E6E5E2]">
            {origins.map((item) => (
              <div key={item.region} className="py-4 space-y-1">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.18em] text-[#111111] font-medium">
                    {item.craft}
                  </span>
                  <span className="font-mono-luxury text-[10px] text-[#787873]">
                    {item.region}
                  </span>
                </div>
                <p className="font-serif-luxury text-sm italic text-[#666662]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              tactileAudio.playClick();
              onExploreCollection?.('specials');
            }}
            className="px-7 py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-[11px] uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-2.5"
          >
            <span>View Specials</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* The Three Tenets */}
      <div className="space-y-8 pt-6 border-t border-[#E6E5E2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono-luxury uppercase tracking-[0.28em] text-[#787873] block mb-1">
              The Three Tenets
            </span>
            <h3 className="font-serif-luxury italic font-light text-3xl text-[#111111]">
              Discipline of the Hand
            </h3>
          </div>
          <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873]">
            0% Synthetics · 100% Natural Origin
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {principles.map((pr, idx) => {
            const isActive = activePrinciple === idx;
            const Icon = pr.icon;
            return (
              <div
                key={pr.num}
                onClick={() => {
                  tactileAudio.playCardFlip();
                  setActivePrinciple(idx);
                }}
                className={`p-6 sm:p-7 cursor-pointer transition-colors space-y-3 border ${
                  isActive
                    ? 'bg-[#F7F7F5] border-[#111111]'
                    : 'bg-white border-[#E6E5E2] hover:border-[#D4D3CE]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-luxury text-base font-semibold ${
                      isActive ? 'text-[#111111]' : 'text-[#8A8A85]'
                    }`}
                  >
                    {pr.num}
                  </span>
                  <Icon size={16} className={isActive ? 'text-[#111111]' : 'text-[#8A8A85]'} />
                </div>

                <h4 className="font-display-luxury text-lg text-[#111111] font-normal">
                  {pr.title}
                </h4>

                <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
                  "{pr.summary}"
                </p>

                <p className="font-serif-luxury text-xs text-[#666662] leading-relaxed pt-1">
                  {pr.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Editorial Questionnaire: Why Odd Ones? */}
      <div className="space-y-8 pt-6 border-t border-[#E6E5E2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono-luxury uppercase tracking-[0.28em] text-[#787873] block mb-1">
              The House Questionnaire
            </span>
            <h3 className="font-serif-luxury italic font-light text-3xl text-[#111111]">
              Why Odd Ones?
            </h3>
          </div>
          <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873]">
            {questionnaire.length} Inquiries
          </span>
        </div>

        <div className="divide-y divide-[#E6E5E2] border-t border-b border-[#E6E5E2]">
          {questionnaire.map((item, idx) => {
            const isOpen = openQuestion === idx;
            return (
              <div
                key={item.num}
                onClick={() => {
                  tactileAudio.playClick();
                  setOpenQuestion(isOpen ? null : idx);
                }}
                className="py-5 cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono-luxury text-[11px] text-[#8A8A85] shrink-0">
                      {item.num}
                    </span>
                    <h4 className="font-serif-luxury text-lg sm:text-xl text-[#111111] group-hover:opacity-75 transition-opacity">
                      {item.q}
                    </h4>
                  </div>

                  <span className="text-[#111111] shrink-0">
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </div>

                {isOpen && (
                  <p className="pl-8 sm:pl-11 pr-8 pt-3 font-serif-luxury text-base italic text-[#4A4A48] leading-relaxed max-w-3xl animate-fadeIn">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Private Residence Escort */}
      <div className="p-8 sm:p-10 bg-[#F7F7F5] border border-[#E6E5E2] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="text-[10px] font-mono-luxury tracking-[0.24em] uppercase text-[#787873] block">
            Zero Public Retail Stores
          </span>
          <h4 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
            Private Residence Fittings
          </h4>
          <p className="font-serif-luxury text-sm text-[#666662] max-w-xl">
            Every fitting is private, one-on-one, and conducted at your residence or chartered suite by our travelling master tailor.
          </p>
        </div>

        <button
          onClick={() => {
            tactileAudio.playClick();
            onOpenConcierge?.();
          }}
          className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors shrink-0"
        >
          Inquire Private Fitting
        </button>
      </div>
    </div>
  );
}
