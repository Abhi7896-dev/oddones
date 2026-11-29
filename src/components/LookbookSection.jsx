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
      className="py-20 px-5 sm:px-10 max-w-7xl mx-auto w-full border-t border-white/[0.06]"
    >
      {/* Minimal Header & 3-Plate Index */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-white/[0.06]">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c99a45]" />
            <span className="font-mono-luxury text-[10px] tracking-[0.34em] uppercase text-[#c99a45]">
              ODD ON≡ · Escort Lookbook
            </span>
          </div>
          <h2 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#fbf8f2] tracking-tight">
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
                  ? 'bg-[#c99a45] text-[#080706] border-[#c99a45] font-bold'
                  : 'bg-white/[0.02] text-[#8e8577] border-white/[0.08] hover:text-white'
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
        <div className="lg:col-span-7 relative aspect-[4/5] max-h-[680px] w-full overflow-hidden bg-[#12100e] border border-white/[0.08]">
          <img
            src={currentPlate.image}
            alt={currentPlate.title}
            className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090807]/90 via-[#090807]/15 to-transparent pointer-events-none" />

          {/* ODD ON≡ Brand Watermark */}
          <div className="absolute top-5 left-6 font-mono-luxury text-[9.5px] tracking-[0.38em] uppercase text-[#c99a45]/80">
            ODD ON≡ · PLATE {currentPlate.roman}
          </div>

          <div className="absolute bottom-7 left-7 right-7 space-y-1.5">
            <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#c99a45]">
              {currentPlate.line}
            </span>
            <h3 className="font-display-luxury text-2xl sm:text-3xl font-light text-[#fbf8f2]">
              {currentPlate.title}
            </h3>
            <p className="font-serif-luxury text-sm italic text-[#cfc7b9]/80 max-w-md">
              {currentPlate.note}
            </p>
          </div>
        </div>

        {/* Right: Minimal Piece Escort List (2 pieces only, zero clutter) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1 pb-4 border-b border-white/[0.06]">
            <span className="font-mono-luxury text-[9.5px] tracking-[0.28em] uppercase text-[#c99a45]">
              Featured in Plate {currentPlate.roman}
            </span>
            <p className="font-serif-luxury text-sm text-[#9e9587]">
              Select a piece to enter its private viewing dossier.
            </p>
          </div>

          <div className="divide-y divide-white/[0.06] border-b border-white/[0.06]">
            {plateGarments.map((garment, i) => (
              <div
                key={garment.id}
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct(garment);
                }}
                className="group py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.015] px-2 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-14 aspect-[3/4] overflow-hidden bg-[#12100e] border border-white/10 shrink-0">
                    <img
                      src={garment.primaryImage}
                      alt={garment.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="font-mono-luxury text-[9px] tracking-[0.24em] uppercase text-[#6e675d]">
                      0{i + 1} · {garment.category === 'specials' ? 'Specials' : 'Originals'}
                    </span>
                    <h4 className="font-display-luxury text-base text-[#fbf8f2] group-hover:text-[#c99a45] transition-colors truncate">
                      {garment.name}
                    </h4>
                    <span className="font-mono-luxury text-xs text-[#9e9587]">
                      {formatPrice(garment)}
                    </span>
                  </div>
                </div>

                <ArrowRight
                  size={14}
                  className="text-[#6e675d] group-hover:text-[#c99a45] group-hover:translate-x-1 transition-all shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
