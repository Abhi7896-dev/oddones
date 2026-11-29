import React, { useState } from 'react';
import { Eye, Shield, Lock, Layers, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function GarmentShowcase({
  garments,
  onSelectAllocation,
  onInspectTouch,
  isVaultUnlocked,
  setIsVaultModalOpen,
}) {
  const [activeViews, setActiveViews] = useState({}); // { [garmentId]: 'main' | 'detail' | 'texture' }

  const handleViewChange = (id, view) => {
    tactileAudio.playClick();
    setActiveViews((prev) => ({ ...prev, [id]: view }));
  };

  return (
    <section id="garments-archive" className="py-24 px-6 sm:px-12 max-w-7xl mx-auto">
      {/* Section Header with generous empty space */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-28 border-b border-white/[0.08] pb-12 gap-8">
        <div>
          <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#d4af37] block mb-3">
            Cycle IV • Singular Archetypes
          </span>
          <h2 className="font-display-luxury text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.15em] text-[#edeae3] font-light">
            The Current <br />
            <span className="font-serif-luxury italic text-white/40">Restricted</span> Allotment
          </h2>
        </div>

        <div className="max-w-md font-serif-luxury text-base sm:text-lg text-white/60 leading-relaxed font-light">
          <p>
            We do not manufacture seasonal collections. We commission individual archetypes in
            quantities determined strictly by the natural yield of archival yarn. When an allocation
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
                className="relative rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.03] to-transparent p-12 sm:p-20 text-center overflow-hidden my-32"
              >
                <div className="max-w-lg mx-auto flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] mb-6">
                    <Lock size={22} />
                  </div>
                  <span className="font-mono-luxury text-xs tracking-[0.3em] uppercase text-[#d4af37] mb-2">
                    Classified Archetype • Sovereign Circle
                  </span>
                  <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-white mb-4">
                    The Imperial Alabaster Shroud (900 GSM)
                  </h3>
                  <p className="font-serif-luxury text-base text-white/60 mb-8 leading-relaxed">
                    A private allocation of only 3 pieces worldwide, woven from decennial sheared white cashmere.
                    Accessible exclusively via Odd One Privé Black Card authentication.
                  </p>
                  <button
                    onClick={() => {
                      tactileAudio.playVaultUnlock();
                      setIsVaultModalOpen(true);
                    }}
                    className="px-8 py-3.5 border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-full"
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
                <div className="relative rounded-2xl overflow-hidden bg-[#0c0c0c] border border-white/[0.08] aspect-[3/4] sm:aspect-[4/5] group">
                  <img
                    src={garment.images[currentView]}
                    alt={garment.name}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

                  {/* Top Status Tags */}
                  <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
                    <span className="font-mono-luxury text-xs tracking-[0.3em] uppercase px-3 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white/80">
                      {garment.ref}
                    </span>

                    {isExhausted ? (
                      <span className="font-mono-luxury text-[10px] tracking-[0.25em] uppercase px-3 py-1 rounded-full bg-red-950/60 border border-red-500/30 text-red-300">
                        Allocation Exhausted
                      </span>
                    ) : (
                      <span className="font-mono-luxury text-[10px] tracking-[0.25em] uppercase px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-[#d4af37]/40 text-[#d4af37]">
                        {garment.allocationRemaining} of {garment.allocationTotal} Remaining
                      </span>
                    )}
                  </div>

                  {/* View Modes Switcher */}
                  <div className="absolute bottom-6 left-6 flex items-center gap-2 bg-black/80 backdrop-blur-md p-1.5 rounded-full border border-white/15">
                    <button
                      onClick={() => handleViewChange(garment.id, 'main')}
                      className={`px-3 py-1 text-[10px] font-mono-luxury uppercase tracking-wider rounded-full transition-colors ${
                        currentView === 'main'
                          ? 'bg-white text-black font-semibold'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Silhouette
                    </button>
                    <button
                      onClick={() => handleViewChange(garment.id, 'detail')}
                      className={`px-3 py-1 text-[10px] font-mono-luxury uppercase tracking-wider rounded-full transition-colors ${
                        currentView === 'detail'
                          ? 'bg-white text-black font-semibold'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Drape Form
                    </button>
                    <button
                      onClick={() => handleViewChange(garment.id, 'texture')}
                      className={`px-3 py-1 text-[10px] font-mono-luxury uppercase tracking-wider rounded-full transition-colors ${
                        currentView === 'texture'
                          ? 'bg-[#d4af37] text-black font-semibold'
                          : 'text-white/60 hover:text-white'
                      }`}
                    >
                      Tactile Weave (Macro)
                    </button>
                  </div>
                </div>

                {/* Micro Caption */}
                <div className="flex items-center justify-between text-[11px] font-mono-luxury text-white/40 px-2">
                  <span>LOOM CODE: {garment.tactileSpecs.origin}</span>
                  <span>{garment.tactileSpecs.gsm} GSM ARCHIVAL FABRIC</span>
                </div>
              </div>

              {/* Information & Scarcity Column */}
              <div
                className={`lg:col-span-5 flex flex-col justify-center space-y-8 ${
                  isEven ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono-luxury text-xs uppercase tracking-[0.25em] text-[#d4af37]">
                      {garment.category}
                    </span>
                    <span className="text-white/20">•</span>
                    <span className="font-mono-luxury text-xs text-white/50">{garment.valuation}</span>
                  </div>

                  <h3 className="font-display-luxury text-3xl sm:text-4xl text-white font-light tracking-wide mb-4">
                    {garment.name}
                  </h3>

                  <p className="font-serif-luxury text-lg text-white/80 leading-relaxed font-light mb-6">
                    {garment.silhouetteSummary}
                  </p>
                </div>

                {/* Touch Philosophy Quotation */}
                <div className="border-l-2 border-[#d4af37]/60 pl-5 py-1">
                  <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#d4af37] block mb-1">
                    The Touch & Hand-Feel Rationale
                  </span>
                  <p className="font-serif-luxury text-base text-white/90 italic leading-relaxed">
                    "{garment.touchPhilosophy}"
                  </p>
                </div>

                {/* Tactile Specification Table */}
                <div className="bg-white/[0.02] border border-white/[0.06] rounded-xl p-5 space-y-3 font-mono-luxury text-xs">
                  <div className="flex justify-between py-1 border-b border-white/[0.05]">
                    <span className="text-white/40 uppercase tracking-widest text-[10px]">Mass Density</span>
                    <span className="text-white font-semibold">{garment.tactileSpecs.gsm} GSM</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.05]">
                    <span className="text-white/40 uppercase tracking-widest text-[10px]">Fiber Fineness</span>
                    <span className="text-white">{garment.tactileSpecs.micron}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.05]">
                    <span className="text-white/40 uppercase tracking-widest text-[10px]">Acoustic Response</span>
                    <span className="text-white/80">{garment.tactileSpecs.acoustic}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-white/[0.05]">
                    <span className="text-white/40 uppercase tracking-widest text-[10px]">Skin Friction</span>
                    <span className="text-[#d4af37]">{garment.tactileSpecs.frictionRating}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-white/40 uppercase tracking-widest text-[10px]">Artisanal Labor</span>
                    <span className="text-white">{garment.tactileSpecs.craftHours}</span>
                  </div>
                </div>

                {/* Scarcity Allocation Bar & Mechanics */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-[11px] font-mono-luxury">
                    <span className="text-white/50 uppercase tracking-widest">
                      Global Allocation Ledger
                    </span>
                    <span className="text-white font-medium">
                      {garment.allocationClaimed} / {garment.allocationTotal} Units Assigned
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-1000 ${
                        isExhausted ? 'bg-red-500' : 'bg-gradient-to-r from-[#d4af37] to-amber-200'
                      }`}
                      style={{
                        width: `${(garment.allocationClaimed / garment.allocationTotal) * 100}%`,
                      }}
                    ></div>
                  </div>

                  <p className="font-serif-luxury text-xs text-white/40 italic">
                    {garment.scarcityNotice}
                  </p>
                </div>

                {/* Allocation Action */}
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  {isExhausted ? (
                    <button
                      disabled
                      className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white/30 border border-white/10 font-mono-luxury text-xs uppercase tracking-[0.25em] cursor-not-allowed text-center"
                    >
                      Allocation Closed (Archived)
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        onSelectAllocation(garment);
                      }}
                      className="w-full sm:w-auto px-8 py-4 bg-white text-black hover:bg-[#d4af37] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-xl text-center group flex items-center justify-center gap-3"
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
                    className="w-full sm:w-auto px-6 py-4 border border-white/15 text-white/70 hover:text-white hover:border-[#d4af37] font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors text-center"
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
