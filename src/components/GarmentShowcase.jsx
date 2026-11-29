import React, { useState } from 'react';
import { Eye, Shield, Lock, Layers, ArrowUpRight, CheckCircle2, AlertCircle, Check } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function GarmentShowcase({
  garments,
  onSelectAllocation,
  onInspectTouch,
  isVaultUnlocked,
  setIsVaultModalOpen,
}) {
  const [activeViews, setActiveViews] = useState({});

  const handleViewChange = (id, view) => {
    tactileAudio.playClick();
    setActiveViews((prev) => ({ ...prev, [id]: view }));
  };

  return (
    <section id="garments-archive" className="py-24 px-6 sm:px-12 max-w-7xl mx-auto">
      {/* Section Header with generous empty space & Tagline */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-28 border-b border-[#2b251d] pb-12 gap-8">
        <div>
          <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#c99a45] block mb-3 font-semibold">
            Cycle IV • Hooded Architectural Archetypes • For the Odd Ones
          </span>
          <h2 className="font-display-luxury text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.15em] text-[#f4efe6] font-light">
            The Current <br />
            <span className="font-serif-luxury italic text-[#9b9080]">Restricted</span> Allotment
          </h2>
        </div>

        <div className="max-w-md font-serif-luxury text-base sm:text-lg text-[#bab0a0] leading-relaxed font-light">
          <p>
            We do not manufacture seasonal collections. We commission individual hooded sculptures
            in quantities determined strictly by the natural yield of archival yarn. When an allocation
            closes, that garment will never be rewoven.
          </p>
        </div>
      </div>

      {/* Garments Display - Monumental Spacing Between Pieces */}
      <div className="space-y-40">
        {garments.map((garment, index) => {
          const currentView = activeViews[garment.id] || 'main';
          const isExhausted = garment.allocationRemaining === 0;
          const isVaultPiece = garment.isVaultOnly;
          const isEven = index % 2 === 0;

          // If it's a secret vault piece and user hasn't unlocked vault, show a teaser locked gate
          if (isVaultPiece && !isVaultUnlocked) {
            return (
              <div
                key={garment.id}
                className="relative rounded-3xl border border-[#3d3429] bg-gradient-to-b from-[#1b1713]/90 via-[#13100e]/80 to-[#0c0a09] p-12 sm:p-20 text-center overflow-hidden my-32 shadow-[0_30px_70px_rgba(0,0,0,0.7)]"
              >
                <div className="max-w-lg mx-auto flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full border border-[#c99a45]/50 bg-[#c99a45]/10 flex items-center justify-center text-[#c99a45] mb-6 shadow-[0_0_30px_rgba(201,154,69,0.2)]">
                    <Lock size={24} />
                  </div>
                  <span className="font-mono-luxury text-xs tracking-[0.3em] uppercase text-[#c99a45] mb-2 font-medium">
                    Classified Archetype • Sovereign Circle • For the Odd Ones
                  </span>
                  <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f5f2eb] mb-4">
                    The Imperial Alabaster Shroud Hood (950 GSM)
                  </h3>
                  <p className="font-serif-luxury text-base text-[#bfb5a5] mb-8 leading-relaxed">
                    A private allocation of only 3 pieces worldwide, woven from decennial sheared white cashmere.
                    Accessible exclusively via Odd One Privé Black Card authentication.
                  </p>
                  <button
                    onClick={() => {
                      tactileAudio.playVaultUnlock();
                      setIsVaultModalOpen(true);
                    }}
                    className="px-8 py-3.5 border border-[#c99a45] text-[#c99a45] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-full shadow-lg"
                  >
                    Authenticate To Reveal
                  </button>
                </div>
              </div>
            );
          }

          // Generate unit tokens for visual limited production proof
          const units = Array.from({ length: garment.allocationTotal }, (_, i) => ({
            unitNumber: i + 1,
            isAllocated: i < garment.allocationClaimed,
          }));

          return (
            <article
              key={garment.id}
              className={`grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center ${
                isEven ? '' : 'lg:grid-flow-dense'
              }`}
            >
              {/* Media Gallery Column */}
              <div
                className={`lg:col-span-7 flex flex-col space-y-4 ${
                  isEven ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <div className="relative rounded-2xl overflow-hidden bg-[#161310] border border-[#2e271f] aspect-[3/4] sm:aspect-[4/5] group shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)]">
                  <img
                    src={garment.images[currentView]}
                    alt={garment.name}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/90 via-transparent to-transparent pointer-events-none"></div>

                  {/* Top Status Tags */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <span className="font-mono-luxury text-xs tracking-[0.3em] uppercase px-3 py-1 rounded-full bg-[#14110e]/80 backdrop-blur-md border border-[#383025] text-[#dfd7ca]">
                      {garment.ref}
                    </span>

                    {isExhausted ? (
                      <span className="font-mono-luxury text-[10px] tracking-[0.25em] uppercase px-3 py-1 rounded-full bg-red-950/70 border border-red-500/40 text-red-300 backdrop-blur-md">
                        Allocation Exhausted
                      </span>
                    ) : (
                      <span className="font-mono-luxury text-[10px] tracking-[0.25em] uppercase px-3.5 py-1.5 rounded-full bg-[#14110e]/90 backdrop-blur-md border border-[#c99a45]/50 text-[#e8c77e] shadow-md font-semibold">
                        {garment.allocationRemaining} of {garment.allocationTotal} Remaining
                      </span>
                    )}
                  </div>

                  {/* View Modes Switcher */}
                  <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-[#12100d]/90 backdrop-blur-md p-1.5 rounded-full border border-[#3b3227] shadow-xl">
                    <button
                      onClick={() => handleViewChange(garment.id, 'main')}
                      className={`px-3 py-1 text-[10px] font-mono-luxury uppercase tracking-wider rounded-full transition-colors ${
                        currentView === 'main'
                          ? 'bg-[#ede7dc] text-[#12100e] font-semibold'
                          : 'text-[#a39a8c] hover:text-white'
                      }`}
                    >
                      Silhouette
                    </button>
                    <button
                      onClick={() => handleViewChange(garment.id, 'detail')}
                      className={`px-3 py-1 text-[10px] font-mono-luxury uppercase tracking-wider rounded-full transition-colors ${
                        currentView === 'detail'
                          ? 'bg-[#ede7dc] text-[#12100e] font-semibold'
                          : 'text-[#a39a8c] hover:text-white'
                      }`}
                    >
                      Drape Form
                    </button>
                    <button
                      onClick={() => handleViewChange(garment.id, 'texture')}
                      className={`px-3 py-1 text-[10px] font-mono-luxury uppercase tracking-wider rounded-full transition-colors ${
                        currentView === 'texture'
                          ? 'bg-[#c99a45] text-black font-semibold'
                          : 'text-[#a39a8c] hover:text-white'
                      }`}
                    >
                      Tactile Weave (Macro)
                    </button>
                  </div>
                </div>

                {/* Micro Caption */}
                <div className="flex items-center justify-between text-[11px] font-mono-luxury text-[#786e60] px-2">
                  <span>LOOM CODE: {garment.tactileSpecs.origin}</span>
                  <span className="text-[#c99a45] font-semibold">{garment.tactileSpecs.gsm} GSM ARCHIVAL WEAVE</span>
                </div>
              </div>

              {/* Information & Scarcity Column */}
              <div
                className={`lg:col-span-5 flex flex-col justify-center space-y-7 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono-luxury text-xs uppercase tracking-[0.25em] text-[#c99a45] font-medium">
                      {garment.category}
                    </span>
                    <span className="text-[#3b3328]">•</span>
                    <span className="font-mono-luxury text-xs text-[#a99e8e]">{garment.valuation}</span>
                  </div>

                  <h3 className="font-display-luxury text-3xl sm:text-4xl text-[#f7f3ec] font-light tracking-wide mb-4">
                    {garment.name}
                  </h3>

                  <p className="font-serif-luxury text-lg text-[#cac1b0] leading-relaxed font-light mb-6">
                    {garment.silhouetteSummary}
                  </p>
                </div>

                {/* Touch Philosophy Quotation */}
                <div className="border-l-2 border-[#c99a45]/80 pl-5 py-1">
                  <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#c99a45] block mb-1 font-medium">
                    The Touch & Hand-Feel Rationale
                  </span>
                  <p className="font-serif-luxury text-base text-[#f0e9dd] italic leading-relaxed">
                    "{garment.touchPhilosophy}"
                  </p>
                </div>

                {/* Tactile Specification Table */}
                <div className="bg-[#161310]/80 border border-[#2d261e] rounded-xl p-5 space-y-3 font-mono-luxury text-xs shadow-inner">
                  <div className="flex justify-between py-1 border-b border-[#252019]">
                    <span className="text-[#7a7061] uppercase tracking-widest text-[10px]">Mass Density</span>
                    <span className="text-[#f5f2eb] font-semibold">{garment.tactileSpecs.gsm} GSM</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#252019]">
                    <span className="text-[#7a7061] uppercase tracking-widest text-[10px]">Fiber Fineness</span>
                    <span className="text-[#dfd7ca]">{garment.tactileSpecs.micron}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#252019]">
                    <span className="text-[#7a7061] uppercase tracking-widest text-[10px]">Acoustic Response</span>
                    <span className="text-[#b8af9f]">{garment.tactileSpecs.acoustic}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-[#252019]">
                    <span className="text-[#7a7061] uppercase tracking-widest text-[10px]">Skin Friction</span>
                    <span className="text-[#c99a45]">{garment.tactileSpecs.frictionRating}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-[#7a7061] uppercase tracking-widest text-[10px]">Artisanal Labor</span>
                    <span className="text-[#dfd7ca]">{garment.tactileSpecs.craftHours}</span>
                  </div>
                </div>

                {/* VISUAL SERIALIZED UNIT INGOT GRID (Proof of limited production) */}
                <div className="p-4 rounded-xl bg-[#14120f]/90 border border-[#2d261e] space-y-2.5">
                  <div className="flex justify-between items-center text-[10px] font-mono-luxury">
                    <span className="text-[#877c6c] uppercase tracking-widest">
                      Serialized Unit Roster ({garment.allocationTotal} Total Milled)
                    </span>
                    <span className="text-[#c99a45] font-semibold">
                      {garment.allocationRemaining} Available
                    </span>
                  </div>

                  {/* Grid of serialized units */}
                  <div className="flex flex-wrap gap-1.5">
                    {units.map((u) => (
                      <div
                        key={u.unitNumber}
                        className={`px-2 py-1 rounded text-[9px] font-mono-luxury tracking-wider border flex items-center gap-1 ${
                          u.isAllocated
                            ? 'bg-[#1b1712] border-[#292219] text-[#6d6355]'
                            : 'bg-[#c99a45]/20 border-[#c99a45]/60 text-[#f5f2eb] shadow-[0_0_10px_rgba(201,154,69,0.3)] animate-pulse'
                        }`}
                        title={u.isAllocated ? `Unit #${u.unitNumber} Allocated to Patron` : `Unit #${u.unitNumber} Available for Allotment`}
                      >
                        <span>№{u.unitNumber < 10 ? `0${u.unitNumber}` : u.unitNumber}</span>
                        {u.isAllocated ? (
                          <span className="text-[7px] text-[#52493e]">LOCKED</span>
                        ) : (
                          <span className="text-[7px] text-[#e8c77e] font-bold">OPEN</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <p className="font-serif-luxury text-[11px] text-[#706657] italic">
                    {garment.scarcityNotice}
                  </p>
                </div>

                {/* Allocation Action */}
                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  {isExhausted ? (
                    <button
                      disabled
                      className="w-full sm:w-auto px-8 py-4 bg-[#181512] text-[#554d41] border border-[#2b251d] font-mono-luxury text-xs uppercase tracking-[0.25em] cursor-not-allowed text-center"
                    >
                      Allocation Closed (Archived)
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        onSelectAllocation(garment);
                      }}
                      className="w-full sm:w-auto px-8 py-4 bg-[#ede7dc] text-[#12100e] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-xl text-center group flex items-center justify-center gap-3 font-semibold"
                    >
                      <span>Request Allocation</span>
                      <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </button>
                  )}

                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      onInspectTouch(garment);
                    }}
                    className="w-full sm:w-auto px-6 py-4 border border-[#3b3227] text-[#c9bfb0] hover:text-white hover:border-[#c99a45] bg-[#161310]/50 font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors text-center"
                  >
                    Touch Spec Sheet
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
