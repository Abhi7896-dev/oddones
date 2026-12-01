import React from 'react';
import EditorialHeading from './EditorialHeading';
import ScrollReveal from './ScrollReveal';

export default function Philosophy() {
  const standards = [
    {
      code: '01',
      title: 'Zero Synthetic Fiber',
      spec: '100% Natural Origin',
      detail: 'Kashmiri pashmina, Varanasi raw silk, and Suvin cotton. Zero polyester or elastane.',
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
      spec: 'Traceable Handlooms',
      detail: 'Woven on slow wooden pit-looms and heritage looms across Kashmir, Varanasi, and Coimbatore.',
    },
    {
      code: '04',
      title: 'Cedar Presentation',
      spec: '48h Private Dispatch',
      detail: 'Encased in archival muslin inside an engraved Himalayan Deodar cedar chest.',
    },
  ];

  return (
    <section className="py-20 px-5 sm:px-10 max-w-7xl mx-auto border-t border-[#E6E5E2] space-y-10">
      <EditorialHeading
        index="03"
        kicker="HOUSE AUTHENTICITY"
        title="Standard of Oddness"
        note={`"True luxury is quiet. The rest is noise."`}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {standards.map((item, idx) => (
          <ScrollReveal key={item.code} delay={idx * 90}>
            <div
              className="h-full p-6 sm:p-7 space-y-4 bg-[#F7F7F5] border border-[#E6E5E2] hover:border-[#111111]/30 transition-colors duration-300"
            >
            <div className="flex items-center justify-between font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase">
              <span className="text-[#111111] font-semibold">{item.code}</span>
              <span className="text-[#787873]">{item.spec}</span>
            </div>

            <h3 className="font-display-luxury text-lg font-normal text-[#111111]">
              {item.title}
            </h3>

            <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
              {item.detail}
            </p>
          </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
