import React from 'react';

export default function Philosophy() {
  const standards = [
    {
      code: '01',
      title: 'Zero Synthetic Fiber',
      spec: '100% Natural Origin',
      detail: 'Biella cashmere, Como raw silk, and Giza cotton. Zero polyester or elastane.',
    },
    {
      code: '02',
      title: 'Gravitational Drape',
      spec: 'Unstructured Weight',
      detail: 'Dense natural weaves engineered to hang cleanly without chemical stiffening.',
    },
    {
      code: '03',
      title: 'Single-Digit Runs',
      spec: 'Traceable Looms',
      detail: 'Woven on slow vintage shuttle looms in Biella and Wakayama.',
    },
    {
      code: '04',
      title: 'Cedar Presentation',
      spec: '48h Private Escort',
      detail: 'Encased in archival muslin inside an engraved Spanish Cedar chest.',
    },
  ];

  return (
    <section className="py-20 px-5 sm:px-10 max-w-7xl mx-auto border-t border-[#ddd6cb]/[0.08]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-[#ddd6cb]/[0.08]">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ddd6cb]" />
            <span className="font-mono-luxury text-[10px] tracking-[0.32em] uppercase text-[#ddd6cb]">
              House Authenticity
            </span>
          </div>
          <h2 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#f2ede4] tracking-tight">
            The Standard of Oddness
          </h2>
        </div>

        <p className="font-serif-luxury text-sm italic text-[#9e978d]">
          "True luxury is quiet. The rest is noise."
        </p>
      </div>

      <div className="pt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {standards.map((item) => (
          <div
            key={item.code}
            className="group relative p-6 sm:p-7 space-y-4 bg-gradient-to-b from-white/[0.045] via-white/[0.02] to-[#08080a]/70 backdrop-blur-2xl border border-[#ddd6cb]/12 shadow-[0_16px_45px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.1)] hover:border-[#ddd6cb]/45 hover:from-[#ddd6cb]/[0.08] hover:via-white/[0.04] hover:shadow-[0_22px_55px_rgba(0,0,0,0.75),0_0_28px_rgba(221,214,203,0.08),inset_0_1px_0_rgba(242,237,228,0.22)] hover:-translate-y-1 transition-all duration-500"
          >
            {/* Subtle Top Specular Edge */}
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#ddd6cb]/40 to-transparent opacity-60 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-center justify-between font-mono-luxury text-[9.5px] tracking-[0.24em] uppercase">
              <span className="text-[#ddd6cb] font-semibold">{item.code}</span>
              <span className="text-[#8c867d]">{item.spec}</span>
            </div>

            <h3 className="font-display-luxury text-lg font-light text-[#f2ede4] group-hover:text-white transition-colors">
              {item.title}
            </h3>

            <p className="font-serif-luxury text-xs sm:text-[13px] text-[#b5aea3] leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
