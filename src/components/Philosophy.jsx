import React from 'react';

export default function Philosophy() {
  return (
    <section className="py-36 px-8 sm:px-14 max-w-4xl mx-auto text-center border-t border-white/[0.05]">
      <span className="font-mono-luxury text-[10px] tracking-[0.4em] uppercase text-[#c99a45] block mb-6 font-semibold">
        The Anti-Catalogue Manifesto • For the Odd Ones
      </span>

      <h2 className="font-display-luxury text-3xl sm:text-5xl md:text-6xl uppercase tracking-[0.15em] text-[#f5f2eb] font-light leading-tight mb-10">
        Why Odd One <br />
        <span className="italic font-serif-luxury text-white/30">Refuses</span> The Hundred.
      </h2>

      <div className="space-y-8 max-w-2xl mx-auto font-serif-luxury text-xl sm:text-2xl text-[#d4cbba] font-light leading-relaxed">
        <p>
          Mass luxury manufactures thousands of identical units and dilutes desire across catalog pages.
        </p>
        <p>
          We refuse to list dozens of options. We commission a single solitary hooded masterwork at a time, zero exterior logos, and direct the entire valuation into the physical weight and sensory glide of the fiber.
        </p>
        <p className="text-[#f5f2eb] italic pt-4">
          "True elegance is quiet. True luxury is heavy. The rest is noise."
        </p>
      </div>

      <div className="pt-16">
        <span className="font-mono-luxury text-xs text-[#c99a45] tracking-[0.35em] uppercase font-semibold">
          — FOR THE ODD ONES
        </span>
      </div>
    </section>
  );
}
