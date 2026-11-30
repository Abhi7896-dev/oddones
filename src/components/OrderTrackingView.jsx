import React, { useState } from 'react';
import {
  Search,
  Package,
  Plane,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
  MapPin,
  FileText,
  UserCheck,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function OrderTrackingView({ onOpenConcierge }) {
  const [orderQuery, setOrderQuery] = useState('OO-MMXXVI-8492-S');
  const [activeTab, setActiveTab] = useState('tracking'); // 'tracking' | 'faq'
  const [expandedFaq, setExpandedFaq] = useState(null);

  const trackingSteps = [
    {
      title: 'Loom Allocation & Hand-Cutting',
      location: 'Lanificio di Biella, Piedmont, Italy',
      time: '24 Nov 2026, 09:30 CET',
      status: 'completed',
      details: 'Fabric bolt inspected under polarized light. Zero surface flaws verified.',
    },
    {
      title: 'Sartorial Architecture & Hand-Stitching',
      location: 'Odd One Atelier Chambers, Milan',
      time: '26 Nov 2026, 14:15 CET',
      status: 'completed',
      details: 'French seams sewn at 22 stitches per inch. Horn buttons attached with lily shank.',
    },
    {
      title: 'Cedar Chest Encapsulation & Wax Sealing',
      location: 'Vault Packing Facility, Geneva',
      time: '28 Nov 2026, 11:00 CET',
      status: 'completed',
      details: 'Solid Spanish Cedar chest engraved with patron nameplate. Sealed with red sealing wax.',
    },
    {
      title: 'Bonded Courier Flight Escort En Route',
      location: 'Transit Flight OO-742 (Geneva to Mumbai)',
      time: 'In Flight • Estimated Handover 48 Hours',
      status: 'active',
      details: 'Transported in pressurized, climate-controlled cabin (18°C, 45% relative humidity).',
    },
    {
      title: 'White-Glove Residence Handover',
      location: 'Patron Private Residence',
      time: 'Scheduled: 1 Dec 2026',
      status: 'pending',
      details: 'Personal escort handover with complimentary tailor fitting upon unboxing.',
    },
  ];

  const faqs = [
    {
      q: 'How is the Spanish Cedar chest delivered and preserved?',
      a: 'Each piece arrives inside a hand-built Spanish Cedar chest. The cedar naturally repels moths, absorbs excess moisture, and imparts a refined woody aroma. A personalized brass plaque bearing your name and allocation serial is affixed to the lid.',
    },
    {
      q: 'What if the garment requires minor waist or length adjustments?',
      a: 'Every piece comes with complimentary travelling tailor alterations. Simply inform your private concierge liaison, and our travelling tailor will visit your residence or hotel room to make precise bespoke adjustments.',
    },
    {
      q: 'How should raw mulberry silk and double-faced Biella cashmere be cleaned?',
      a: 'We provide specialized virgin cedar hanger sets and organic garment bags. Because our natural fibers are naturally odor-resistant and breathable, dry cleaning should be done at most once per annum at an accredited luxury heritage cleaner.',
    },
  ];

  return (
    <div className="pt-32 pb-24 px-6 sm:px-12 max-w-6xl mx-auto space-y-16 animate-fadeIn">
      {/* Title */}
      <div className="space-y-4 max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#ddd6cb]/30 bg-[#ddd6cb]/10 text-[#ddd6cb] text-[11px] font-mono-luxury tracking-[0.25em] uppercase">
          <Plane size={12} />
          <span>Client Services &amp; Escort</span>
        </div>
        <h1 className="font-display-luxury text-3xl sm:text-5xl text-[#f2ede4] font-light">
          White-Glove Courier <br />
          <span className="italic font-serif-luxury text-[#ddd6cb]">Flight Tracking</span>.
        </h1>
        <p className="font-serif-luxury text-sm sm:text-base text-[#b8afa0]">
          Enter your serialized allocation order ID to track the real-time location and environmental conditions of your wardrobe chest.
        </p>
      </div>

      {/* Search Input Bar */}
      <div className="p-4 sm:p-6 rounded-2xl bg-[#0b0b0d] border border-white/10 flex flex-col sm:flex-row items-center gap-3 shadow-xl">
        <div className="relative flex-1 w-full">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#ddd6cb]" />
          <input
            type="text"
            value={orderQuery}
            onChange={(e) => setOrderQuery(e.target.value)}
            placeholder="Enter Order ID (e.g. OO-MMXXVI-8492-S)..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white font-mono-luxury text-xs tracking-widest uppercase focus:outline-none focus:border-[#ddd6cb]"
          />
        </div>
        <button
          onClick={() => {
            tactileAudio.playClick();
          }}
          className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#ddd6cb] text-[#060607] font-mono-luxury text-xs font-bold uppercase tracking-wider hover:bg-[#ece6dc] transition-colors"
        >
          Track Dispatch
        </button>
      </div>

      {/* Courier Escort Manifest Card */}
      <div className="p-6 sm:p-8 rounded-2xl bg-[#0e0d0c] border border-[#ddd6cb]/30 grid grid-cols-1 md:grid-cols-4 gap-6 text-xs font-mono-luxury">
        <div className="space-y-1">
          <span className="text-[10px] text-[#8c867d] uppercase tracking-wider">Order Serial ID</span>
          <div className="text-[#ddd6cb] font-bold text-sm">{orderQuery}</div>
          <span className="text-[10px] text-emerald-400 flex items-center gap-1">
            <ShieldCheck size={11} /> Bonded &amp; Insured
          </span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] text-[#8c867d] uppercase tracking-wider">Courier Liaison</span>
          <div className="text-white font-semibold">Officer Marcus Sterling</div>
          <span className="text-[10px] text-white/40">Credential: CH-8849-V</span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] text-[#8c867d] uppercase tracking-wider">Vault Atmosphere</span>
          <div className="text-white font-semibold">18.2°C • 44% Humidity</div>
          <span className="text-[10px] text-[#8c867d]">Optimum Fiber State</span>
        </div>

        <div className="space-y-1">
          <span className="text-[10px] text-[#8c867d] uppercase tracking-wider">Estimated Handover</span>
          <div className="text-emerald-400 font-bold text-sm">Within 48 Hours</div>
          <span className="text-[10px] text-white/40">Signature Required</span>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="space-y-8">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#f2ede4]">
          Real-Time Transit Timeline
        </h3>

        <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-2 sm:before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-white/10">
          {trackingSteps.map((step, idx) => {
            const isCompleted = step.status === 'completed';
            const isActive = step.status === 'active';

            return (
              <div key={idx} className="relative group">
                {/* Node icon */}
                <div
                  className={`absolute -left-[27px] sm:-left-[31px] top-0 w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                    isCompleted
                      ? 'bg-[#ddd6cb] border-[#ddd6cb] text-[#060607] shadow-[0_0_12px_rgba(221,214,203,0.5)]'
                      : isActive
                      ? 'bg-black border-emerald-400 text-emerald-400 animate-pulse'
                      : 'bg-black border-white/20 text-white/30'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 size={13} />
                  ) : isActive ? (
                    <Plane size={12} />
                  ) : (
                    <Clock size={11} />
                  )}
                </div>

                <div className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono-luxury gap-1">
                    <span className="text-white font-semibold text-sm">{step.title}</span>
                    <span className="text-[#8c867d]">{step.time}</span>
                  </div>
                  <div className="text-[11px] font-mono-luxury text-[#ddd6cb] flex items-center gap-1">
                    <MapPin size={11} /> {step.location}
                  </div>
                  <p className="text-xs font-serif-luxury text-[#9e9587] pt-1">{step.details}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FAQs */}
      <div className="space-y-6 pt-8 border-t border-white/10">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#f2ede4]">
          Patron Care &amp; Alteration Concierge
        </h3>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-xl bg-white/[0.02] border border-white/10 cursor-pointer"
              onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
            >
              <div className="flex items-center justify-between font-mono-luxury text-xs text-[#f2ede4]">
                <span>{faq.q}</span>
                {expandedFaq === idx ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {expandedFaq === idx && (
                <p className="text-xs font-serif-luxury text-[#9e9587] leading-relaxed pt-3 animate-fadeIn">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
