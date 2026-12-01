import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';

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
      className="py-20 px-5 sm:px-10 max-w-7xl mx-auto w-full border-t border-[#E6E5E2] space-y-10"
    >
      {/* Architectural Editorial Header & 3-Plate Switcher */}
      <EditorialHeading
        index="02"
        kicker="ODD ON≡ · LOOKBOOK"
        title="For the Odd Ones"
        rightSlot={
          <div className="flex items-center gap-2">
            {plates.map((plate, idx) => (
              <button
                key={plate.id}
                onClick={() => {
                  tactileAudio.playClick();
                  setActivePlateIndex(idx);
                }}
                className={`px-4 py-2 font-mono-luxury text-[10px] tracking-[0.2em] uppercase border transition-colors ${
                  activePlateIndex === idx
                    ? 'bg-[#111111] text-white border-[#111111] font-medium'
                    : 'bg-white text-[#666662] border-[#D4D3CE] hover:text-[#111111] hover:border-[#111111]'
                }`}
              >
                Plate {plate.roman}
              </button>
            ))}
          </div>
        }
      />

      {/* Minimal Two-Column Plate */}
      <div
        key={currentPlate.id}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center animate-fadeIn"
      >
        {/* Single Minimalist Editorial Plate */}
        <div className="lg:col-span-7 space-y-4">
          <div className="relative aspect-[4/5] max-h-[640px] w-full overflow-hidden bg-[#F7F7F5]">
            <img
              src={currentPlate.image}
              alt={currentPlate.title}
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
            />
          </div>

          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pt-1">
            <div>
              <span className="font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#787873]">
                Plate {currentPlate.roman} · {currentPlate.line}
              </span>
              <h3 className="font-display-luxury text-2xl font-normal text-[#111111] mt-0.5">
                {currentPlate.title}
              </h3>
            </div>
            <p className="font-serif-luxury text-sm italic text-[#666662] max-w-xs">
              {currentPlate.note}
            </p>
          </div>
        </div>

        {/* Right: Minimal Piece Escort List */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1 pb-4 border-b border-[#E6E5E2]">
            <span className="font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#111111]">
              Featured in Plate {currentPlate.roman}
            </span>
            <p className="font-serif-luxury text-sm text-[#666662]">
              Select a piece to view its specifications and sizing.
            </p>
          </div>

          <div className="divide-y divide-[#E6E5E2] border-b border-[#E6E5E2]">
            {plateGarments.map((garment, i) => (
              <div
                key={garment.id}
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct(garment);
                }}
                className="group py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F7F7F5] px-3 -mx-3 transition-colors"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-16 aspect-[3/4] overflow-hidden bg-[#F7F7F5] shrink-0">
                    <img
                      src={garment.primaryImage}
                      alt={garment.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#787873] block">
                      0{i + 1} · {garment.category === 'specials' ? 'Specials' : 'Originals'}
                    </span>
                    <h4 className="font-display-luxury text-base text-[#111111] truncate">
                      {garment.name}
                    </h4>
                    <span className="font-mono-luxury text-xs text-[#4A4A48] block">
                      {formatPrice(garment)}
                    </span>
                  </div>
                </div>

                <ArrowRight
                  size={15}
                  className="text-[#8A8A85] group-hover:text-[#111111] group-hover:translate-x-1 transition-all shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
