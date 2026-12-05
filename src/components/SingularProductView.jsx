import React, { useState } from 'react';
import { ArrowUpRight, Shield, Sparkles, Check, Lock, ChevronRight } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function SingularProductView({
  product,
  onOpenAllocation,
  onOpenConcierge,
}) {
  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const activeView = product.views[activeViewIndex] || product.views[0];

  const handleViewChange = (idx) => {
    tactileAudio.playClick();
    setActiveViewIndex(idx);
  };

  // Generate serialized unit tokens for this single piece
  const units = Array.from({ length: product.totalAllocation }, (_, i) => ({
    unitNumber: i + 1,
    isAllocated: i < product.allocatedCount,
  }));

  return (
    <section className="relative pt-44 sm:pt-52 pb-32 px-8 sm:px-14 max-w-7xl mx-auto">
      {/* Top Solitary Drop Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-8 mb-16 border-b border-white/[0.05] gap-4">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ddd6cb] animate-pulse"></span>
          <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#ddd6cb] font-semibold">
            The Singular Release • {product.cycle} • {product.edition}
          </span>
        </div>

        <div className="font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-white/40">
          <span>Sole Active Commission • For the Odd Ones</span>
        </div>
      </div>

      {/* Main Solitary Product Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left Column: Cinematic Visual Viewport */}
        <div className="lg:col-span-7 space-y-6">
          <div className="relative aspect-[3/4] sm:aspect-[4/5] rounded-sm overflow-hidden bg-[#0e0c0a] border border-white/[0.06] shadow-[0_25px_70px_rgba(0,0,0,0.85)] group select-none">
            <img
              src={activeView.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

            {/* View Caption & Badge */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between">
              <span className="font-mono-luxury text-xs tracking-[0.3em] uppercase text-white/80 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
                {product.edition} • {product.name}
              </span>

              <span className="font-mono-luxury text-[10px] tracking-[0.25em] uppercase text-[#f2ede4] bg-black/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#ddd6cb]/40 font-semibold shadow-lg">
                {product.remainingCount} of {product.totalAllocation} Units Available
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#ddd6cb] block">
                  Angle 0{activeViewIndex + 1} / 0{product.views.length}
                </span>
                <span className="font-serif-luxury text-base sm:text-lg text-[#f2ede4] italic mt-0.5 block">
                  {activeView.caption}
                </span>
              </div>
            </div>
          </div>

          {/* View Thumbnails */}
          <div className="grid grid-cols-4 gap-3">
            {product.views.map((v, idx) => (
              <button
                key={v.id}
                onClick={() => handleViewChange(idx)}
                className={`p-2.5 rounded-lg border text-left transition-all duration-300 ${
                  activeViewIndex === idx
                    ? 'border-[#ddd6cb] bg-[#ddd6cb]/10 shadow-[0_0_15px_rgba(221,214,203,0.15)]'
                    : 'border-white/[0.06] bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <span className="font-mono-luxury text-[9px] text-white/40 block">
                  0{idx + 1}
                </span>
                <span className={`font-serif-luxury text-xs block truncate mt-0.5 ${
                  activeViewIndex === idx ? 'text-[#f2ede4] font-medium' : 'text-white/60'
                }`}>
                  {v.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Intimate Narrative & Private Acquisition */}
        <div className="lg:col-span-5 space-y-9 lg:pl-4">
          {/* Piece Header */}
          <div>
            <span className="font-mono-luxury text-[10px] uppercase tracking-[0.35em] text-[#ddd6cb] block mb-2 font-semibold">
              {product.descriptor}
            </span>

            <h1 className="font-display-luxury text-4xl sm:text-6xl text-[#f7f4ec] font-light tracking-wide mb-4">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 mb-6">
              <span className="font-display-luxury text-2xl sm:text-3xl text-[#f2ede4] font-medium">
                {product.valuation}
              </span>
              <span className="font-mono-luxury text-[10px] tracking-widest uppercase text-white/40">
                Single Archival Yield
              </span>
            </div>

            <p className="font-serif-luxury text-lg text-[#cac1b0] leading-relaxed font-light">
              {product.narrative}
            </p>
          </div>

          {/* The Touch Principle */}
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1a1612] to-[#0f0d0b] border-l-2 border-[#ddd6cb] border-y border-r border-white/[0.04] shadow-md">
            <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#ddd6cb] block mb-2 font-medium">
              The Sensory Touch Principle
            </span>
            <p className="font-serif-luxury text-base text-[#f2ede4] italic leading-relaxed">
              "{product.touchPhilosophy}"
            </p>
            <span className="font-mono-luxury text-[10px] text-white/40 tracking-widest uppercase block mt-3">
              {product.provenance}
            </span>
          </div>

          {/* Serialized Unit Roster (11 Units Worldwide) */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-[10px] font-mono-luxury">
              <span className="text-white/50 uppercase tracking-widest">
                Worldwide Serial Ledger ({product.totalAllocation} Units Milled)
              </span>
              <span className="text-[#ddd6cb] font-semibold">
                {product.remainingCount} Remaining Worldwide
              </span>
            </div>

            {/* Handcrafted Unit Ingot Tokens */}
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {units.map((u) => (
                <div
                  key={u.unitNumber}
                  className={`p-2 rounded-lg border text-center transition-all ${
                    u.isAllocated
                      ? 'bg-[#0e0e11] border-white/[0.05] text-white/30'
                      : 'bg-[#ddd6cb]/15 border-[#ddd6cb]/60 text-[#f2ede4] shadow-[0_0_12px_rgba(221,214,203,0.25)] animate-pulse'
                  }`}
                >
                  <span className="font-mono-luxury text-[10px] block font-bold">
                    №0{u.unitNumber}
                  </span>
                  <span className="font-mono-luxury text-[8px] uppercase tracking-wider block mt-0.5">
                    {u.isAllocated ? 'Claimed' : 'Open'}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-serif-luxury text-xs text-white/40 italic pt-1">
              Limit strictly enforced: One allocation per member. Patterns decommissioned permanently upon 11th claim.
            </p>
          </div>

          {/* Acquisition Call to Action */}
          <div className="pt-4 space-y-4">
            <button
              onClick={() => {
                tactileAudio.playClick();
                onOpenAllocation(product);
              }}
              className="w-full py-4.5 px-8 bg-[#f2ede4] text-[#0a0908] hover:bg-[#ddd6cb] hover:text-[#060607] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 shadow-2xl flex items-center justify-center gap-3 font-semibold rounded-none"
            >
              <span>Request Private Allocation</span>
              <ArrowUpRight size={15} />
            </button>

            <button
              onClick={() => {
                tactileAudio.playClick();
                onOpenConcierge();
              }}
              className="w-full py-3.5 px-6 border border-white/10 text-white/60 hover:text-white hover:border-[#ddd6cb] font-mono-luxury text-[11px] uppercase tracking-[0.2em] transition-colors text-center"
            >
              Inquire with Private Concierge
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
