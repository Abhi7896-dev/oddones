import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';

export default function PrivacyPolicyView({ onBack, onOpenConcierge }) {
  const sections = [
    {
      num: '01',
      title: 'Information We Collect',
      body: 'When you request an allocation, schedule a private fitting, or subscribe to our seasonal dispatch, we collect only the details necessary to fulfill your commission: your name, contact coordinates, delivery address, and optional personal measurements.',
    },
    {
      num: '02',
      title: 'How We Use Your Details',
      body: 'Your information is used strictly to prepare your garments, coordinate insured Blue Dart Apex delivery, engrave your Himalayan cedar presentation chest, and respond to private tailoring or concierge requests. We never sell, rent, or trade patron records.',
    },
    {
      num: '03',
      title: 'Discretion & Data Security',
      body: 'All measurement profiles, order histories, and patron records are maintained confidentially. Local preferences such as your bag and saved pieces are stored only on your device unless you submit a commission.',
    },
    {
      num: '04',
      title: 'Indian Compliance & Jurisdiction',
      body: 'ODD ON≡ operates in accordance with applicable Indian data protection standards, including the Digital Personal Data Protection Act (DPDPA). You may request access to, correction of, or deletion of your personal records at any time.',
    },
    {
      num: '05',
      title: 'Contact & Record Requests',
      body: 'For any privacy inquiry, data removal request, or confidential assistance, reach our Mumbai House liaison directly through the Private Concierge.',
    },
  ];

  return (
    <section className="pt-32 pb-24 px-5 sm:px-10 max-w-4xl mx-auto w-full space-y-12 animate-fadeIn">
      <EditorialHeading
        index="§"
        kicker="LEGAL · ODD ON≡ INDIA"
        title="Privacy Policy"
        note="Effective December 2026 · Confidentiality is foundational to our house."
      />

      <div className="divide-y divide-[#E6E5E2] border-b border-[#E6E5E2]">
        {sections.map((sec) => (
          <div
            key={sec.num}
            className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
          >
            <div className="md:col-span-4 flex items-baseline gap-3">
              <span className="font-mono-luxury text-[10.5px] text-[#8A8A85]">
                {sec.num}
              </span>
              <h2 className="font-display-luxury text-lg font-normal text-[#111111]">
                {sec.title}
              </h2>
            </div>

            <p className="md:col-span-8 font-serif-luxury text-base text-[#4A4A48] leading-relaxed">
              {sec.body}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => {
            tactileAudio.playClick();
            onBack?.();
          }}
          className="px-5 py-3 border border-[#D4D3CE] hover:border-[#111111] text-[#111111] font-crest-luxury text-[10px] tracking-[0.22em] uppercase transition-colors inline-flex items-center gap-2"
        >
          <ArrowLeft size={13} />
          <span>Return to Overview</span>
        </button>

        {onOpenConcierge && (
          <button
            onClick={() => {
              tactileAudio.playClick();
              onOpenConcierge();
            }}
            className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-crest-luxury text-[10px] tracking-[0.22em] uppercase transition-colors"
          >
            Contact Privacy Liaison
          </button>
        )}
      </div>
    </section>
  );
}
