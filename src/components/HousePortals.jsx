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
    <section className="py-20 px-5 sm:px-10 max-w-7xl mx-auto w-full border-t border-white/[0.06]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-white/[0.06]">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c99a45]" />
            <span className="font-mono-luxury text-[10px] tracking-[0.32em] uppercase text-[#c99a45]">
              Two Disciplines
            </span>
          </div>
          <h2 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#fbf8f2] tracking-tight">
            The House Pillars
          </h2>
        </div>

        <span className="font-serif-luxury text-sm italic text-[#8e8577]">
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
            className="group relative aspect-[4/5] max-h-[600px] w-full overflow-hidden bg-[#12100e] border border-white/[0.08] hover:border-[#c99a45]/45 transition-all duration-700 cursor-pointer"
          >
            <img
              src={pillar.image}
              alt={pillar.title}
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-[1.04]"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#090807] via-[#090807]/35 to-transparent pointer-events-none" />

            <div className="absolute top-6 left-6 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#c99a45]">
              {pillar.index} · {pillar.discipline}
            </div>

            <div className="absolute bottom-7 left-7 right-7 space-y-3">
              <h3 className="font-display-luxury text-2xl sm:text-3xl font-light text-[#fbf8f2] group-hover:text-[#c99a45] transition-colors">
                {pillar.title}
              </h3>
              <p className="font-serif-luxury text-sm italic text-[#cfc7b9]/85 max-w-md">
                {pillar.note}
              </p>
              <div className="pt-2 flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#c99a45] group-hover:gap-3 transition-all">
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
