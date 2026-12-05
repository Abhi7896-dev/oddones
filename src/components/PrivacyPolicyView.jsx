import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';

export default function PrivacyPolicyView({ onBack, onOpenConcierge }) {
  const sections = [
    {
      num: '01',
      title: 'Information We Collect',
      body: 'When you place an order, register for Drop 001 updates, or subscribe to our newsletter, we collect only the details needed to fulfill your order: your name, contact details, delivery address, and optional sizing notes.',
    },
    {
      num: '02',
      title: 'How We Use Your Details',
      body: 'Your information is used strictly to prepare your order, coordinate insured doorstep delivery, and respond to support requests. We never sell, rent, or trade customer records.',
    },
    {
      num: '03',
      title: 'Discretion & Data Security',
      body: 'All measurement profiles, order histories, and customer records are maintained confidentially. Local preferences such as your bag and saved items are stored only on your device unless you place an order.',
    },
    {
      num: '04',
      title: 'Indian Compliance & Jurisdiction',
      body: 'ODD ON≡ operates in accordance with applicable Indian data protection standards, including the Digital Personal Data Protection Act (DPDPA). You may request access to, correction of, or deletion of your personal records at any time.',
    },
    {
      num: '05',
      title: 'Contact & Record Requests',
      body: 'For any privacy inquiry, data removal request, or assistance, reach our team directly through Support & Help.',
    },
    {
      num: '06',
      title: 'Cash on Delivery (COD) Terms & Conditions',
      body: 'Cash on Delivery is enabled for eligible postal codes where online payments are unavailable. Full order value must be paid in cash or doorstep UPI at the time of handover before opening the sealed package. Phone or WhatsApp confirmation may be required before dispatch. Repeated unannounced refusals of COD deliveries may result in restriction of future COD access.',
    },
    {
      num: '07',
      title: 'Returns & Exchanges Policy',
      body: 'ODD ON≡ Originals are eligible for a 7-day return or size exchange from the date of delivery, provided the garment is unworn, unwashed, and returned with all original tags, neck labels, and packaging intact. First size exchanges are complimentary subject to availability. For COD orders, approved return refunds are processed via bank transfer or UPI within 5–7 business days after inspection. Limited-run ODD ON≡ Specials are final sale unless received damaged or defective.',
    },
  ];

  return (
    <section className="pt-32 pb-24 px-5 sm:px-10 max-w-4xl mx-auto w-full space-y-12 animate-fadeIn">
      <EditorialHeading
        index="§"
        kicker="LEGAL · ODD ON≡ INDIA"
        title="Privacy Policy & Terms"
        note="Effective December 2026 · Privacy, Cash on Delivery, and Return & Exchange Terms."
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

            <p className="md:col-span-8 text-sm sm:text-base text-[#3D3D3A] leading-relaxed">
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
            Contact Support
          </button>
        )}
      </div>
    </section>
  );
}
