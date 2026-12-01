import React, { useState } from 'react';
import { Bell, Check } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';

export default function ComingSoonView({ onOpenConcierge }) {
  const [notifiedIds, setNotifiedIds] = useState([]);

  const upcomingPieces = [
    {
      id: 'cycle-v-01',
      code: 'CYCLE V · 01',
      line: 'Odd Ones Specials',
      title: 'The Vicuña Monolith Coat',
      window: 'Autumn / Winter 2026',
      material: '100% Unbleached Andean Vicuña · Double-Faced',
      allocation: '3 Pieces Worldwide',
      image:
        'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1200&q=95',
    },
    {
      id: 'cycle-v-02',
      code: 'CYCLE V · 02',
      line: 'Odd Ones Originals',
      title: 'Kyoto Raw Silk Overshirt',
      window: 'Autumn / Winter 2026',
      material: 'Unwashed 32-Momme Habotai Mulberry Silk',
      allocation: '8 Pieces Worldwide',
      image:
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=95',
    },
    {
      id: 'cycle-v-03',
      code: 'CYCLE V · 03',
      line: 'Odd Ones Specials',
      title: 'The Sculpted Cashmere Cape',
      window: 'Winter 2026',
      material: 'Biella Brushed Cashmere · Horn Hardware',
      allocation: '5 Pieces Worldwide',
      image:
        'https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1200&q=95',
    },
  ];

  const handleToggleNotify = (id) => {
    tactileAudio.playClick();
    setNotifiedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="pt-32 pb-24 px-5 sm:px-10 max-w-7xl mx-auto w-full space-y-14 animate-fadeIn">
      <EditorialHeading
        index="V"
        kicker="ODD ON≡ · IN PRODUCTION"
        title="Coming Soon"
        note="Upcoming single-batch loom cuttings currently resting on vintage shuttle looms in Biella and Kyoto."
      />

      {/* Upcoming Commissions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {upcomingPieces.map((piece) => {
          const isNotified = notifiedIds.includes(piece.id);
          return (
            <article
              key={piece.id}
              className="flex flex-col justify-between bg-white border border-[#E6E5E2] overflow-hidden group"
            >
              <div>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F7F5]">
                  <img
                    src={piece.image}
                    alt={piece.title}
                    className="w-full h-full object-cover object-top grayscale-[20%] group-hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 border border-[#E6E5E2] font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#111111]">
                    {piece.window}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#787873]">
                    <span>{piece.code}</span>
                    <span>{piece.line}</span>
                  </div>

                  <h2 className="font-display-luxury text-xl font-normal text-[#111111]">
                    {piece.title}
                  </h2>

                  <p className="font-serif-luxury text-sm italic text-[#4A4A48]">
                    {piece.material}
                  </p>

                  <div className="pt-2 font-mono-luxury text-[10px] tracking-[0.18em] uppercase text-[#666662]">
                    {piece.allocation}
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  onClick={() => handleToggleNotify(piece.id)}
                  className={`w-full py-3 border font-mono-luxury text-[10px] tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 ${
                    isNotified
                      ? 'bg-[#111111] border-[#111111] text-white'
                      : 'bg-white border-[#D4D3CE] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {isNotified ? (
                    <>
                      <Check size={13} />
                      <span>Notice Requested</span>
                    </>
                  ) : (
                    <>
                      <Bell size={13} />
                      <span>Notify on Release</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Private Preview Inquiry */}
      <div className="p-8 sm:p-10 bg-[#F7F7F5] border border-[#E6E5E2] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#787873] block">
            Early Allocation
          </span>
          <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
            Request Pre-Release Cloth Swatches
          </h3>
          <p className="font-serif-luxury text-sm text-[#666662]">
            Privé patrons may request physical fabric cuttings before the cycle opens.
          </p>
        </div>

        <button
          onClick={() => {
            tactileAudio.playClick();
            onOpenConcierge?.();
          }}
          className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors shrink-0"
        >
          Contact Concierge
        </button>
      </div>
    </section>
  );
}
