import React from 'react';
import { ArrowRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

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
    <section className="py-20 px-5 sm:px-10 max-w-7xl mx-auto w-full border-t border-[#ddd6cb]/[0.08]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#ddd6cb]/[0.08]">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ddd6cb]" />
            <span className="font-mono-luxury text-[10px] tracking-[0.32em] uppercase text-[#ddd6cb]">
              Two Disciplines
            </span>
          </div>
          <h2 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#f2ede4] tracking-tight">
            The House Pillars
          </h2>
        </div>

        <span className="font-serif-luxury text-sm italic text-[#8c867d]">
          Enter a discipline to view private allocations.
        </span>
      </div>

      <div className="pt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
        {pillars.map((pillar) => (
          <div
            key={pillar.id}
            onClick={() => {
              tactileAudio.playClick();
              onEnterLine(pillar.id);
            }}
            className="group relative aspect-[4/5] max-h-[600px] w-full overflow-hidden bg-[#0e0e11] border border-[#ddd6cb]/12 hover:border-[#ddd6cb]/45 transition-all duration-700 cursor-pointer shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
          >
            <img
              src={pillar.image}
              alt={pillar.title}
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-[#060607]/35 to-transparent pointer-events-none" />

            <div className="absolute top-6 left-6 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#ddd6cb]">
              {pillar.index} · {pillar.discipline}
            </div>

            <div className="absolute bottom-7 left-7 right-7 space-y-3">
              <h3 className="font-display-luxury text-2xl sm:text-3xl font-light text-[#f2ede4] group-hover:text-[#ddd6cb] transition-colors">
                {pillar.title}
              </h3>
              <p className="font-serif-luxury text-sm italic text-[#b5aea3] max-w-md">
                {pillar.note}
              </p>
              <div className="pt-2 flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#ddd6cb] group-hover:gap-3 transition-all">
                <span>Enter {pillar.title.replace('Odd Ones ', '')}</span>
                <ArrowRight size={13} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
