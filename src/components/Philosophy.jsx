import React from 'react';

export default function Philosophy() {
  return (
    <section className="py-36 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[#29231c]">
      {/* Monumental Whitespace & Manifesto Header */}
      <div className="max-w-4xl mx-auto text-center mb-28">
        <span className="font-mono-luxury text-[10px] tracking-[0.4em] uppercase text-[#c99a45] block mb-2 font-semibold">
          The Anti-Catalogue Manifesto • For the Odd Ones
        </span>
        <h2 className="font-display-luxury text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.16em] text-[#f5f2eb] font-light leading-tight mb-8">
          Why Odd One <br />
          <span className="italic font-serif-luxury text-[#9e9382]">Refuses</span> The Hundred.
        </h2>
        <p className="font-serif-luxury text-xl sm:text-2xl text-[#d4cbba] font-light leading-relaxed">
          Mass luxury manufactures thousands of identical units and charges for the marketing budget.
          We commission single-digit yields, zero exterior logos, and invest the entire valuation
          into the microscopic architecture of the fiber and the gravitational presence of the hood.
        </p>
      </div>

      {/* 3 Pillars of Scarcity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16">
        <div className="border-t border-[#30281f] pt-8 space-y-4">
          <span className="font-mono-luxury text-xs text-[#c99a45] tracking-widest block font-medium">
            TENET I
          </span>
          <h3 className="font-display-luxury text-xl text-[#f5f2eb] tracking-wider uppercase">
            Psychological Scarcity
          </h3>
          <p className="font-serif-luxury text-base text-[#bab0a0] leading-relaxed font-light">
            When availability is infinite, desire is diluted. By strictly capping allocations to single digits worldwide, each Odd One hooded structure remains a singular, permanent artifact.
          </p>
        </div>

        <div className="border-t border-[#30281f] pt-8 space-y-4">
          <span className="font-mono-luxury text-xs text-[#c99a45] tracking-widest block font-medium">
            TENET II
          </span>
          <h3 className="font-display-luxury text-xl text-[#f5f2eb] tracking-wider uppercase">
            Sensory Primacy
          </h3>
          <p className="font-serif-luxury text-base text-[#bab0a0] leading-relaxed font-light">
            You do not look at our garments across a digital billboard; you live inside their tactile weight. 820 GSM double-faced cashmere and raw unwashed silk create an acoustic silence unachievable through commercial production.
          </p>
        </div>

        <div className="border-t border-[#30281f] pt-8 space-y-4">
          <span className="font-mono-luxury text-xs text-[#c99a45] tracking-widest block font-medium">
            TENET III
          </span>
          <h3 className="font-display-luxury text-xl text-[#f5f2eb] tracking-wider uppercase">
            The Closed Loom
          </h3>
          <p className="font-serif-luxury text-base text-[#bab0a0] leading-relaxed font-light">
            We never re-stock. Once the final unit in an allotment is assigned, the master patterns are decommissioned and entered into the permanent provenance registry.
          </p>
        </div>
      </div>

      {/* Monastic Pull Quote with Warm Basalt & Bronze Glow */}
      <div className="mt-36 p-12 sm:p-20 rounded-3xl bg-gradient-to-b from-[#181512] via-[#12100d] to-[#0c0a09] border border-[#382f25] text-center max-w-4xl mx-auto relative overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-1 bg-gradient-to-r from-transparent via-[#c99a45] to-transparent"></div>
        <p className="font-serif-luxury text-2xl sm:text-4xl text-[#f7f3ec] italic font-light leading-snug mb-6">
          "True elegance is quiet. True luxury is heavy. The rest is noise."
        </p>
        <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#8a8070] block">
          ODD ONE ATELIER • BIELLA & MILAN
        </span>
      </div>
    </section>
  );
}
