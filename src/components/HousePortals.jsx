import React from 'react';
import { ArrowRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';
import ScrollReveal from './ScrollReveal';

export default function HousePortals({ onEnterLine }) {
  const pillars = [
    {
      id: 'specials',
      index: '01',
      title: 'Odd Ones Specials',
      discipline: 'Architectural Hooded Sculptures',
      note: 'Double-faced Biella cashmere, raw Habotai silk linings, and dead-silent weight.',
      image:
        'https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1400&q=95',
    },
    {
      id: 'originals',
      index: '02',
      title: 'Odd Ones Originals',
      discipline: 'T-Shirts · Shirts · Hoodies',
      note: 'Tubular Giza cotton, unwashed Como silk, and 1940s Wakayama loopwheel looms.',
      image:
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1400&q=95',
    },
  ];

  return (
    <section className="py-20 px-5 sm:px-10 max-w-7xl mx-auto w-full border-t border-[#E6E5E2] space-y-10">
      <EditorialHeading
        index="01"
        kicker="TWO DISCIPLINES"
        title="The House Pillars"
        note="Select a discipline to explore available commissions."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {pillars.map((pillar, idx) => (
          <ScrollReveal key={pillar.id} delay={idx * 120}>
            <div
              onClick={() => {
                tactileAudio.playClick();
                onEnterLine(pillar.id);
              }}
              data-cursor="inspect"
              className="group cursor-pointer space-y-4"
            >
            <div className="relative aspect-[4/5] max-h-[560px] w-full overflow-hidden bg-[#F7F7F5]">
              <img
                src={pillar.image}
                alt={pillar.title}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>

            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between">
                <span className="font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#787873]">
                  {pillar.index} · {pillar.discipline}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono-luxury text-[10px] tracking-[0.2em] uppercase text-[#111111] group-hover:gap-2.5 transition-all">
                  <span>Enter</span>
                  <ArrowRight size={13} />
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl text-[#111111] leading-tight">
                <span className="font-display-luxury font-normal uppercase tracking-[0.05em]">
                  Odd Ones{' '}
                </span>
                <span className="font-serif-luxury italic font-light text-[#5A5A56]">
                  {pillar.title.replace('Odd Ones ', '')}
                </span>
              </h3>

              <p className="font-serif-luxury text-sm text-[#666662] max-w-md leading-relaxed">
                {pillar.note}
              </p>
            </div>
          </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
