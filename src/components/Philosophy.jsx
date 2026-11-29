import React from 'react';

export default function Philosophy() {
  return (
    <section className="py-36 px-6 sm:px-12 max-w-7xl mx-auto border-t border-white/[0.08]">
      {/* Monumental Whitespace & Manifesto Header */}
      <div className="max-w-4xl mx-auto text-center mb-28">
        <span className="font-mono-luxury text-[10px] tracking-[0.4em] uppercase text-[#d4af37] block mb-4">
          The Anti-Catalogue Manifesto
        </span>
        <h2 className="font-display-luxury text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.16em] text-white font-light leading-tight mb-8">
          Why Odd One <br />
          <span className="italic font-serif-luxury text-white/40">Refuses</span> The Hundred.
        </h2>
        <p className="font-serif-luxury text-xl sm:text-2xl text-white/70 font-light leading-relaxed">
          Mass luxury manufactures thousands of identical units and charges for the marketing budget.
          We commission single-digit yields, zero exterior logos, and invest the entire valuation
          into the microscopic architecture of the fiber.
        </p>
      </div>

      {/* 3 Pillars of Scarcity */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 sm:gap-16">
        <div className="border-t border-white/10 pt-8 space-y-4">
          <span className="font-mono-luxury text-xs text-[#d4af37] tracking-widest block">
            TENET I
          </span>
          <h3 className="font-display-luxury text-xl text-white tracking-wider uppercase">
            Psychological Scarcity
          </h3>
          <p className="font-serif-luxury text-base text-white/60 leading-relaxed font-light">
            When availability is infinite, desire is diluted. By strictly capping allocations to single digits worldwide, each Odd One piece remains a singular, permanent artifact.
          </p>
        </div>

        <div className="border-t border-white/10 pt-8 space-y-4">
          <span className="font-mono-luxury text-xs text-[#d4af37] tracking-widest block">
            TENET II
          </span>
          <h3 className="font-display-luxury text-xl text-white tracking-wider uppercase">
            Sensory Primacy
          </h3>
          <p className="font-serif-luxury text-base text-white/60 leading-relaxed font-light">
            You do not look at our garments across a digital billboard; you live inside their tactile weight. 760 GSM double-faced cashmere and raw unwashed silk create an acoustic silence unachievable through commercial production.
          </p>
        </div>

        <div className="border-t border-white/10 pt-8 space-y-4">
          <span className="font-mono-luxury text-xs text-[#d4af37] tracking-widest block">
            TENET III
          </span>
          <h3 className="font-display-luxury text-xl text-white tracking-wider uppercase">
            The Closed Loom
          </h3>
          <p className="font-serif-luxury text-base text-white/60 leading-relaxed font-light">
            We never re-stock. Once the final unit in an allotment is assigned, the master patterns are decommissioned and entered into the permanent provenance registry.
          </p>
        </div>
      </div>

      {/* Monastic Pull Quote */}
      <div className="mt-36 p-12 sm:p-20 rounded-3xl bg-[#0c0c0c] border border-white/[0.08] text-center max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
        <p className="font-serif-luxury text-2xl sm:text-4xl text-white/90 italic font-light leading-snug mb-6">
          "True elegance is quiet. True luxury is heavy. The rest is noise."
        </p>
        <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-white/40 block">
          ODD ONE ATELIER • BIELLA & MILAN
        </span>
      </div>
    </section>
  );
}
