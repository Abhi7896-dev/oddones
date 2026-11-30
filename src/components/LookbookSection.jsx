import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function LookbookSection({
  onSelectProduct,
  currency = 'INR',
}) {
  const [activePlateIndex, setActivePlateIndex] = useState(0);

  const plates = [
    {
      id: 'plate-01',
      roman: 'I',
      line: 'Odd Ones Specials',
      title: 'Sculpted Weight',
      note: 'Double-faced Biella cashmere and dead-silent architectural hoods.',
      image:
        'https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1600&q=95',
      garmentIds: ['oo-monolith', 'oo-raw-silk-cowl'],
    },
    {
      id: 'plate-02',
      roman: 'II',
      line: 'Odd Ones Originals',
      title: 'Raw Architecture',
      note: 'Unwashed Como silk shirts, tubular Giza tees, and Wakayama loopwheel.',
      image:
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=95',
      garmentIds: ['oo-orig-habotai-shirt', 'oo-orig-heavy-tee'],
    },
    {
      id: 'plate-03',
      roman: 'III',
      line: 'The Private Escort',
      title: 'For the Odd Ones',
      note: 'Single-digit allocations escorted directly in cedar presentation.',
      image:
        'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1600&q=95',
      garmentIds: ['oo-asym-parka', 'oo-sculpted-funnel'],
    },
  ];

  const currentPlate = plates[activePlateIndex];
  const plateGarments = currentPlate.garmentIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  const formatPrice = (p) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    const amount =
      currency === 'USD'
        ? p.price
        : currency === 'EUR'
        ? p.priceEur || Math.round(p.price * 0.92)
        : currency === 'GBP'
        ? p.priceGbp || Math.round(p.price * 0.78)
        : p.priceInr;
    return `${curr.symbol}${amount.toLocaleString(curr.locale)}`;
  };

  return (
    <section
      id="lookbook-section"
      className="py-20 px-5 sm:px-10 max-w-7xl mx-auto w-full border-t border-[#ddd6cb]/[0.08]"
    >
      {/* Minimal Header & 3-Plate Index */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#ddd6cb]/[0.08]">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ddd6cb]" />
            <span className="font-mono-luxury text-[10px] tracking-[0.34em] uppercase text-[#ddd6cb]">
              ODD ON≡ · Escort Lookbook
            </span>
          </div>
          <h2 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#f2ede4] tracking-tight">
            For the Odd Ones
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {plates.map((plate, idx) => (
            <button
              key={plate.id}
              onClick={() => {
                tactileAudio.playClick();
                setActivePlateIndex(idx);
              }}
              className={`px-4 py-2 font-mono-luxury text-[10px] tracking-[0.22em] uppercase border transition-all ${
                activePlateIndex === idx
                  ? 'bg-[#ddd6cb] text-[#060607] border-[#ddd6cb] font-bold'
                  : 'bg-white/[0.02] text-[#8c867d] border-[#ddd6cb]/12 hover:text-[#f2ede4]'
              }`}
            >
              Plate {plate.roman}
            </button>
          ))}
        </div>
      </div>

      {/* Minimal Two-Column Plate */}
      <div
        key={currentPlate.id}
        className="pt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center animate-fadeIn"
      >
        {/* Single Minimalist Editorial Plate */}
        <div className="lg:col-span-7 relative aspect-[4/5] max-h-[680px] w-full overflow-hidden bg-[#0e0e11] border border-[#ddd6cb]/15">
          <img
            src={currentPlate.image}
            alt={currentPlate.title}
            className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/90 via-[#060607]/15 to-transparent pointer-events-none" />

          {/* ODD ON≡ Brand Watermark */}
          <div className="absolute top-5 left-6 font-mono-luxury text-[9.5px] tracking-[0.38em] uppercase text-[#ddd6cb]/85">
            ODD ON≡ · PLATE {currentPlate.roman}
          </div>

          <div className="absolute bottom-7 left-7 right-7 space-y-1.5">
            <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#ddd6cb]">
              {currentPlate.line}
            </span>
            <h3 className="font-display-luxury text-2xl sm:text-3xl font-light text-[#f2ede4]">
              {currentPlate.title}
            </h3>
            <p className="font-serif-luxury text-sm italic text-[#b5aea3] max-w-md">
              {currentPlate.note}
            </p>
          </div>
        </div>

        {/* Right: Minimal Piece Escort List */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1 pb-4 border-b border-[#ddd6cb]/[0.08]">
            <span className="font-mono-luxury text-[9.5px] tracking-[0.28em] uppercase text-[#ddd6cb]">
              Featured in Plate {currentPlate.roman}
            </span>
            <p className="font-serif-luxury text-sm text-[#9e978d]">
              Select a piece to enter its private viewing dossier.
            </p>
          </div>

          <div className="divide-y divide-[#ddd6cb]/[0.08] border-b border-[#ddd6cb]/[0.08]">
            {plateGarments.map((garment, i) => (
              <div
                key={garment.id}
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct(garment);
                }}
                className="group py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] px-2 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 aspect-[3/4] overflow-hidden bg-[#0e0e11] border border-[#ddd6cb]/15 shrink-0">
                    <img
                      src={garment.primaryImage}
                      alt={garment.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono-luxury text-[9px] tracking-[0.24em] uppercase text-[#7a756d]">
                      0{i + 1} · {garment.category === 'specials' ? 'Specials' : 'Originals'}
                    </span>
                    <h4 className="font-display-luxury text-base text-[#f2ede4] group-hover:text-[#ddd6cb] transition-colors truncate">
                      {garment.name}
                    </h4>
                    <span className="font-mono-luxury text-xs text-[#9e978d]">
                      {formatPrice(garment)}
                    </span>
                  </div>
                </div>

                <ArrowRight
                  size={14}
                  className="text-[#7a756d] group-hover:text-[#f2ede4] group-hover:translate-x-1 transition-all shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
