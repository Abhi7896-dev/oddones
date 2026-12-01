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
      note: 'Double-faced Kashmiri pashmina and dead-silent architectural hoods.',
      image:
        'https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1600&q=95',
      garmentIds: ['oo-monolith', 'oo-raw-silk-cowl'],
    },
    {
      id: 'plate-02',
      roman: 'II',
      line: 'Odd Ones Originals',
      title: 'Raw Architecture',
      note: 'Unwashed Varanasi silk shirts, Suvin cotton tees, and heavy loop-knit.',
      image:
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=95',
      garmentIds: ['oo-orig-habotai-shirt', 'oo-orig-heavy-tee'],
    },
    {
      id: 'plate-03',
      roman: 'III',
      line: 'The Private Dispatch',
      title: 'For the Odd Ones',
      note: 'Single-digit allocations delivered directly in Himalayan cedar presentation.',
      image:
        'https://images.unsplash.com/photo-1520975954732-35dd22299614?auto=format&fit=crop&w=1600&q=95',
      garmentIds: ['oo-asym-parka', 'oo-sculpted-funnel'],
    },
  ];

  const currentPlate = plates[activePlateIndex];
  const plateGarments = currentPlate.garmentIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);
  const leadGarment = plateGarments[0];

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
      className="py-20 px-5 sm:px-10 max-w-7xl mx-auto w-full border-t border-[#E6E5E2] space-y-14"
    >
      <EditorialHeading
        index="02"
        kicker="ODD ON≡ · LOOKBOOK"
        title="For the Odd Ones"
        note="Asymmetric plates from Cycle IV — select a Roman index to shift the study."
      />

      {/* Asymmetric Contact-Sheet Layout */}
      <div
        key={currentPlate.id}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start animate-fadeIn"
      >
        {/* COL 1: Vertical Roman Plate Selector (1 col) */}
        <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start gap-6 lg:gap-8 pt-2">
          {plates.map((plate, idx) => {
            const isActive = activePlateIndex === idx;
            return (
              <button
                key={plate.id}
                onClick={() => {
                  tactileAudio.playClick();
                  setActivePlateIndex(idx);
                }}
                className="group flex lg:flex-col items-center lg:items-start gap-2 text-left"
              >
                <span
                  className={`font-serif-luxury italic text-2xl sm:text-3xl leading-none transition-colors ${
                    isActive
                      ? 'text-[#111111]'
                      : 'text-[#C8C7C2] group-hover:text-[#666662]'
                  }`}
                >
                  {plate.roman}
                </span>
                <span
                  className={`h-px transition-all duration-300 ${
                    isActive
                      ? 'w-8 bg-[#111111]'
                      : 'w-3 bg-[#D4D3CE] group-hover:w-6'
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* COL 2: Main Plate with Rotated Margin Caption + Overlapping Specimen Mat (6 cols) */}
        <div className="lg:col-span-6 relative flex items-start gap-3">
          {/* Rotated Vertical Margin Caption */}
          <div className="hidden sm:flex items-center justify-center pt-4 shrink-0">
            <span
              className="font-mono-luxury text-[9.5px] tracking-[0.32em] uppercase text-[#787873] whitespace-nowrap"
              style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
            >
              ODD ON≡ · PLATE {currentPlate.roman} · {currentPlate.line}
            </span>
          </div>

          <div className="relative flex-1 pb-12 sm:pb-16">
            {/* Primary Editorial Plate */}
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F7F5]">
              <img
                src={currentPlate.image}
                alt={currentPlate.title}
                className="w-full h-full object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
              />
            </div>

            {/* Overlapping Matted Specimen Card (Bottom-Right) */}
            {leadGarment && (
              <div
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct(leadGarment);
                }}
                data-cursor="inspect"
                className="hidden sm:block absolute -bottom-2 -right-4 lg:-right-8 w-48 bg-white p-2.5 border border-[#E6E5E2] shadow-[0_20px_50px_rgba(17,17,17,0.08)] cursor-pointer group"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-[#F7F7F5]">
                  <img
                    src={leadGarment.secondaryImage || leadGarment.primaryImage}
                    alt={leadGarment.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="pt-2 flex items-center justify-between gap-2">
                  <span className="font-mono-luxury text-[9px] tracking-[0.16em] uppercase text-[#111111] truncate">
                    {leadGarment.name.replace('The ', '')}
                  </span>
                  <ArrowRight size={11} className="text-[#111111] shrink-0" />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* COL 3: Plate Essay & Specimen Ledger (5 cols) */}
        <div className="lg:col-span-5 lg:pl-6 space-y-8 pt-2">
          <div className="space-y-3 pb-6 border-b border-[#E6E5E2]">
            <span className="font-mono-luxury text-[10px] tracking-[0.26em] uppercase text-[#787873] block">
              Plate {currentPlate.roman} · {currentPlate.line}
            </span>
            <h3 className="font-serif-luxury italic font-light text-3xl sm:text-4xl text-[#111111]">
              {currentPlate.title}
            </h3>
            <p className="font-serif-luxury text-base text-[#4A4A48] leading-relaxed">
              {currentPlate.note}
            </p>
          </div>

          <div className="space-y-3">
            <span className="font-mono-luxury text-[9.5px] tracking-[0.24em] uppercase text-[#787873] block">
              Pieces in This Study
            </span>

            <div className="divide-y divide-[#E6E5E2] border-t border-b border-[#E6E5E2]">
              {plateGarments.map((garment, i) => (
                <div
                  key={garment.id}
                  onClick={() => {
                    tactileAudio.playClick();
                    onSelectProduct(garment);
                  }}
                  data-cursor="inspect"
                  className="group py-5 flex items-center justify-between gap-4 cursor-pointer hover:bg-[#F7F7F5]/70 px-3 -mx-3 transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="font-serif-luxury italic text-lg text-[#8A8A85] shrink-0">
                      0{i + 1}
                    </span>

                    <div className="w-14 aspect-[3/4] overflow-hidden bg-[#F7F7F5] shrink-0">
                      <img
                        src={garment.primaryImage}
                        alt={garment.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="min-w-0 space-y-0.5">
                      <h4 className="font-display-luxury text-base text-[#111111] truncate">
                        {garment.name}
                      </h4>
                      <span className="font-serif-luxury text-xs italic text-[#666662] block truncate">
                        {garment.fabric}
                      </span>
                      <span className="font-mono-luxury text-xs text-[#111111] block pt-0.5">
                        {formatPrice(garment)}
                      </span>
                    </div>
                  </div>

                  <ArrowRight
                    size={14}
                    className="text-[#8A8A85] group-hover:text-[#111111] group-hover:translate-x-1 transition-all shrink-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
