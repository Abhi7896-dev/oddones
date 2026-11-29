import React, { useState } from 'react';
import { Lock, ArrowUpRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function GarmentShowcase({
  garments,
  onSelectAllocation,
  isVaultUnlocked,
  setIsVaultModalOpen,
}) {
  const [activeViews, setActiveViews] = useState({});

  const toggleView = (id) => {
    tactileAudio.playClick();
    setActiveViews((prev) => ({
      ...prev,
      [id]: prev[id] === 'detail' ? 'main' : 'detail',
    }));
  };

  return (
    <section id="garments-archive" className="py-28 px-8 sm:px-14 max-w-7xl mx-auto">
      {/* Editorial Header */}
      <div className="mb-32 max-w-3xl">
        <span className="font-mono-luxury text-[10px] tracking-[0.4em] uppercase text-[#c99a45] block mb-3 font-semibold">
          The Restricted Collection • For the Odd Ones
        </span>
        <h2 className="font-display-luxury text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.15em] text-[#f5f2eb] font-light leading-tight mb-6">
          Three Hooded <br />
          <span className="font-serif-luxury italic text-white/35">Sculptures</span>
        </h2>
        <p className="font-serif-luxury text-lg sm:text-xl text-[#bcb1a0] font-light leading-relaxed">
          We will never list dozens of options. We commission single archetypes in quantities
          determined strictly by the yield of archival fleece. When an allotment closes, the loom is decommissioned.
        </p>
      </div>

      {/* Hooded Sculptures List - Monumental Editorial Separation */}
      <div className="space-y-48">
        {garments.map((garment, index) => {
          const currentView = activeViews[garment.id] || 'main';
          const isEven = index % 2 === 0;

          // Secret Vault Piece
          if (garment.isVaultOnly && !isVaultUnlocked) {
            return (
              <div
                key={garment.id}
                className="my-36 py-20 px-8 text-center border-t border-b border-white/[0.06] relative"
              >
                <div className="max-w-md mx-auto flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full border border-[#c99a45]/40 flex items-center justify-center text-[#c99a45] mb-5">
                    <Lock size={18} />
                  </div>
                  <span className="font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#c99a45] mb-2 font-medium">
                    Vault Commission • For the Odd Ones
                  </span>
                  <h3 className="font-display-luxury text-2xl uppercase tracking-wider text-white mb-3">
                    The Imperial Alabaster Shroud
                  </h3>
                  <p className="font-serif-luxury text-sm text-white/50 mb-6 leading-relaxed">
                    A private allocation of 3 pieces worldwide, woven from decennial sheared white fleece. Accessible exclusively by Odd One Privé cardholders.
                  </p>
                  <button
                    onClick={() => {
                      tactileAudio.playVaultUnlock();
                      setIsVaultModalOpen(true);
                    }}
                    className="px-7 py-3 border border-[#c99a45] text-[#c99a45] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all rounded-full"
                  >
                    Authenticate To Reveal
                  </button>
                </div>
              </div>
            );
          }

          return (
            <article
              key={garment.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center ${
                isEven ? '' : 'lg:grid-flow-dense'
              }`}
            >
              {/* Image Sculpture View */}
              <div
                className={`lg:col-span-7 cursor-pointer group ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
                onClick={() => toggleView(garment.id)}
              >
                <div className="relative aspect-[3/4] sm:aspect-[4/5] overflow-hidden bg-[#110f0d] rounded-sm">
                  <img
                    src={garment.images[currentView]}
                    alt={garment.name}
                    className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

                  {/* Micro Indicators */}
                  <div className="absolute top-6 left-6">
                    <span className="font-mono-luxury text-xs tracking-[0.3em] uppercase text-white/70 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                      {garment.ref}
                    </span>
                  </div>

                  <div className="absolute top-6 right-6">
                    <span className="font-mono-luxury text-[10px] tracking-[0.25em] uppercase text-[#e8c77e] bg-black/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#c99a45]/40 font-semibold">
                      {garment.allocationRemaining} of {garment.allocationTotal} Remaining
                    </span>
                  </div>

                  <div className="absolute bottom-6 left-6 text-[10px] font-mono-luxury tracking-widest text-white/50 uppercase">
                    <span>Click to switch {currentView === 'main' ? 'Drape View' : 'Silhouette'}</span>
                  </div>
                </div>
              </div>

              {/* Monolithic Narrative & Touch Focus */}
              <div
                className={`lg:col-span-5 space-y-8 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div>
                  <span className="font-mono-luxury text-[10px] uppercase tracking-[0.35em] text-[#c99a45] block mb-2 font-medium">
                    {garment.category}
                  </span>

                  <h3 className="font-display-luxury text-3xl sm:text-5xl text-[#f7f4ec] font-light tracking-wide mb-4">
                    {garment.name}
                  </h3>

                  <span className="font-mono-luxury text-sm text-[#e8c77e] tracking-widest block mb-6 font-semibold">
                    {garment.valuation}
                  </span>

                  <p className="font-serif-luxury text-lg text-[#cac1b0] leading-relaxed font-light mb-8">
                    {garment.essence}
                  </p>
                </div>

                {/* Touch Statement */}
                <div className="border-l border-[#c99a45]/70 pl-6 py-1">
                  <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#c99a45] block mb-1">
                    The Sensory Rationale
                  </span>
                  <p className="font-serif-luxury text-base text-white/90 italic leading-relaxed">
                    "{garment.touch}"
                  </p>
                </div>

                {/* Scarcity Note */}
                <div className="pt-2">
                  <span className="font-mono-luxury text-xs text-white/40 block">
                    Strict limit of one allocation per verified patron pass.
                  </span>
                  <span className="font-mono-luxury text-[11px] text-[#c99a45] block mt-1">
                    Once the {garment.allocationTotal}th piece is assigned, this archetype is permanently closed.
                  </span>
                </div>

                {/* Action */}
                <div className="pt-4">
                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      onSelectAllocation(garment);
                    }}
                    className="w-full sm:w-auto px-10 py-4 bg-[#ede7dc] text-[#0a0908] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 font-semibold"
                  >
                    <span>Request Allocation</span>
                    <ArrowUpRight size={14} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
