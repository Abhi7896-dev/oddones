import React, { useState } from 'react';
import {
  Search,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';

const SAMPLE_ORDERS = {
  'OO-2026-8492': {
    id: 'OO-2026-8492',
    piece: 'The Monolith Cowl Hood · Size II',
    status: 'In Transit',
    carrier: 'Blue Dart Apex · Airwaybill 8492 3104 77',
    origin: 'Jaipur, IN',
    destination: 'Mumbai, IN',
    eta: 'Tue, 2 Dec 2026 · By 18:00',
    activeCheckpoint: 2, // 0: JAI, 1: DEL, 2: BOM, 3: Residence
    checkpoints: [
      { code: 'JAI', city: 'Jaipur', date: '28 Nov' },
      { code: 'DEL', city: 'New Delhi', date: '29 Nov' },
      { code: 'BOM', city: 'Mumbai', date: '1 Dec' },
      { code: 'RES', city: 'Residence', date: '2 Dec' },
    ],
    steps: [
      {
        title: 'Arrived at Destination Hub',
        location: 'Mumbai Santacruz Air Hub, IN',
        time: '1 Dec · 08:20 IST',
        state: 'active',
        note: 'Cleared for final-mile dispatch. Signature required upon delivery.',
      },
      {
        title: 'Departed Regional Transit Hub',
        location: 'Indira Gandhi Cargo Terminal, New Delhi',
        time: '29 Nov · 22:15 IST',
        state: 'done',
        note: 'Loaded onto priority air freight.',
      },
      {
        title: 'Collected by Courier',
        location: 'Jaipur Studio Facility, IN',
        time: '28 Nov · 14:40 IST',
        state: 'done',
        note: 'Handed over in sealed Himalayan cedar presentation chest.',
      },
      {
        title: 'Prepared & Inspected',
        location: 'ODD ON≡ House, Jaipur, IN',
        time: '27 Nov · 11:10 IST',
        state: 'done',
        note: 'Final garment inspection and sizing verification completed.',
      },
    ],
  },
  'OO-2026-6124': {
    id: 'OO-2026-6124',
    piece: 'The Raw Silk Habotai Cowl · Size II',
    status: 'Delivered',
    carrier: 'Blue Dart Apex · Airwaybill 6124 8821 09',
    origin: 'Jaipur, IN',
    destination: 'Mumbai, IN',
    eta: 'Delivered · 18 Oct 2026',
    activeCheckpoint: 3,
    checkpoints: [
      { code: 'JAI', city: 'Jaipur', date: '15 Oct' },
      { code: 'DEL', city: 'New Delhi', date: '16 Oct' },
      { code: 'BOM', city: 'Mumbai', date: '17 Oct' },
      { code: 'RES', city: 'Residence', date: '18 Oct' },
    ],
    steps: [
      {
        title: 'Delivered — Signed by Recipient',
        location: 'Altamount Road, Mumbai, IN',
        time: '18 Oct · 15:05 IST',
        state: 'done',
        note: 'Received and signed at residence.',
      },
      {
        title: 'Out for Delivery',
        location: 'Mumbai South Courier Depot, IN',
        time: '18 Oct · 09:30 IST',
        state: 'done',
        note: 'Assigned to dedicated courier.',
      },
      {
        title: 'Arrived at Mumbai Hub',
        location: 'Mumbai Airport Hub, IN',
        time: '17 Oct · 19:45 IST',
        state: 'done',
        note: 'Transit verification completed.',
      },
      {
        title: 'Dispatched from Studio',
        location: 'Jaipur, IN',
        time: '15 Oct · 13:20 IST',
        state: 'done',
        note: 'Packed in archival muslin and Himalayan cedar.',
      },
    ],
  },
};

export default function OrderTrackingView({ onOpenConcierge }) {
  const [orderQuery, setOrderQuery] = useState('OO-2026-8492');
  const [activeOrderId, setActiveOrderId] = useState('OO-2026-8492');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const currentOrder =
    SAMPLE_ORDERS[activeOrderId.trim().toUpperCase()] || SAMPLE_ORDERS['OO-2026-8492'];

  const handleTrack = (e) => {
    e?.preventDefault();
    tactileAudio.playClick();
    const key = orderQuery.trim().toUpperCase();
    setActiveOrderId(SAMPLE_ORDERS[key] ? key : 'OO-2026-8492');
  };

  const faqs = [
    {
      q: 'Is a signature required upon delivery?',
      a: 'Yes. All shipments are insured and require an adult signature at the delivery address.',
    },
    {
      q: 'Can I reschedule my delivery window?',
      a: 'You can adjust the delivery date or address up to 12 hours before arrival through our concierge.',
    },
    {
      q: 'What if I need sleeve or length adjustments after delivery?',
      a: 'Complimentary tailoring adjustments are included with every commission. Contact our concierge to arrange a fitting.',
    },
  ];

  return (
    <div className="pt-32 pb-24 px-5 sm:px-10 max-w-4xl mx-auto space-y-12 animate-fadeIn">
      {/* Architectural Header */}
      <EditorialHeading
        index="IV"
        kicker="DISPATCH & DELIVERY"
        title="Order Tracking"
        note="Enter your order reference to view live transit milestones and delivery estimates."
      />

      {/* Search Bar + Sample Switcher */}
      <div className="space-y-3">
        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#787873]" />
            <input
              type="text"
              value={orderQuery}
              onChange={(e) => setOrderQuery(e.target.value)}
              placeholder="Order ID (e.g. OO-2026-8492)"
              className="w-full pl-10 pr-4 py-3 bg-[#F7F7F5] border border-[#D4D3CE] text-[#111111] font-mono-luxury text-xs tracking-wider uppercase focus:outline-none focus:border-[#111111]"
            />
          </div>
          <button
            type="submit"
            className="px-7 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors shrink-0"
          >
            Track
          </button>
        </form>

        <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono-luxury text-[#787873]">
          <span>Recent:</span>
          {Object.keys(SAMPLE_ORDERS).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                tactileAudio.playClick();
                setOrderQuery(id);
                setActiveOrderId(id);
              }}
              className={`px-2.5 py-1 border transition-colors ${
                currentOrder.id === id
                  ? 'border-[#111111] bg-[#111111] text-white'
                  : 'border-[#E6E5E2] bg-white text-[#4A4A48] hover:border-[#111111]'
              }`}
            >
              {id} ({SAMPLE_ORDERS[id].status})
            </button>
          ))}
        </div>
      </div>

      {/* Clean Shipment Summary */}
      <div className="bg-[#F7F7F5] border border-[#E6E5E2] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5 border-b border-[#E6E5E2]">
          <div>
            <span className="font-mono-luxury text-[10px] uppercase tracking-[0.2em] text-[#787873] block">
              {currentOrder.id}
            </span>
            <h2 className="font-display-luxury text-xl text-[#111111] mt-0.5">
              {currentOrder.piece}
            </h2>
          </div>
          <span
            className={`font-mono-luxury text-[10.5px] uppercase tracking-[0.2em] font-medium ${
              currentOrder.status === 'Delivered' ? 'text-emerald-700' : 'text-[#111111]'
            }`}
          >
            {currentOrder.status}
          </span>
        </div>

        {/* Curved Route Path with Checkpoints */}
        <div className="py-2">
          <div className="relative w-full">
            <svg
              viewBox="0 0 600 96"
              fill="none"
              className="w-full h-20 sm:h-24 overflow-visible"
              aria-label="Shipment route checkpoints"
            >
              {/* Full Subtle Dashed Arc */}
              <path
                d="M 48 68 Q 300 4 552 68"
                stroke="#D4D3CE"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />

              {/* Active Completed Arc Segments */}
              {currentOrder.activeCheckpoint >= 1 && (
                <path
                  d="M 48 68 Q 130 40 216 42"
                  stroke="#111111"
                  strokeWidth="1.5"
                  fill="none"
                />
              )}
              {currentOrder.activeCheckpoint >= 2 && (
                <path
                  d="M 216 42 Q 300 28 384 42"
                  stroke="#111111"
                  strokeWidth="1.5"
                  fill="none"
                />
              )}
              {currentOrder.activeCheckpoint >= 3 && (
                <path
                  d="M 384 42 Q 470 40 552 68"
                  stroke="#111111"
                  strokeWidth="1.5"
                  fill="none"
                />
              )}

              {/* Checkpoint Nodes */}
              {[
                { x: 48, y: 68 },
                { x: 216, y: 42 },
                { x: 384, y: 42 },
                { x: 552, y: 68 },
              ].map((pt, idx) => {
                const isDone = idx < currentOrder.activeCheckpoint || currentOrder.status === 'Delivered';
                const isCurrent = idx === currentOrder.activeCheckpoint && currentOrder.status !== 'Delivered';
                return (
                  <g key={idx}>
                    {isCurrent && (
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="11"
                        fill="rgba(17,17,17,0.08)"
                      />
                    )}
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isCurrent ? '5.5' : '4.5'}
                      fill={isDone || isCurrent ? '#111111' : '#FFFFFF'}
                      stroke={isDone || isCurrent ? '#111111' : '#C4C3BE'}
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Checkpoint Labels */}
            <div className="grid grid-cols-4 gap-2 text-center pt-1">
              {currentOrder.checkpoints.map((cp, idx) => {
                const isReached = idx <= currentOrder.activeCheckpoint;
                return (
                  <div key={cp.code} className="space-y-0.5">
                    <div
                      className={`font-mono-luxury text-[10.5px] tracking-[0.18em] uppercase ${
                        isReached ? 'text-[#111111] font-semibold' : 'text-[#8A8A85]'
                      }`}
                    >
                      {cp.code}
                    </div>
                    <div className="font-serif-luxury text-xs text-[#4A4A48]">
                      {cp.city}
                    </div>
                    <div className="font-mono-luxury text-[9.5px] text-[#787873]">
                      {cp.date}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-mono-luxury text-xs">
          <div>
            <span className="text-[9.5px] uppercase tracking-wider text-[#787873] block mb-0.5">
              Carrier
            </span>
            <span className="text-[#111111]">{currentOrder.carrier}</span>
          </div>
          <div>
            <span className="text-[9.5px] uppercase tracking-wider text-[#787873] block mb-0.5">
              Estimated Arrival
            </span>
            <span className="text-[#111111]">{currentOrder.eta}</span>
          </div>
        </div>
      </div>

      {/* Simple Vertical Timeline */}
      <div className="space-y-5">
        <h3 className="font-display-luxury text-xl text-[#111111]">
          Shipment History
        </h3>

        <div className="divide-y divide-[#E6E5E2] border-t border-b border-[#E6E5E2]">
          {currentOrder.steps.map((step, idx) => {
            const isActive = step.state === 'active';
            const isDone = step.state === 'done';
            return (
              <div key={idx} className="py-5 flex items-start gap-4">
                <div className="pt-0.5 shrink-0">
                  {isDone ? (
                    <CheckCircle2 size={16} className="text-[#111111]" />
                  ) : isActive ? (
                    <Circle size={16} className="text-[#111111] fill-[#111111]/15" />
                  ) : (
                    <Circle size={16} className="text-[#D4D3CE]" />
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <span className="font-mono-luxury text-xs font-medium text-[#111111]">
                      {step.title}
                    </span>
                    <span className="font-mono-luxury text-[10.5px] text-[#787873] shrink-0">
                      {step.time}
                    </span>
                  </div>
                  <div className="font-mono-luxury text-[10.5px] text-[#666662]">
                    {step.location}
                  </div>
                  <p className="font-serif-luxury text-sm text-[#4A4A48]">
                    {step.note}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Minimal Care & Concierge */}
      <div className="space-y-4 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="font-display-luxury text-xl text-[#111111]">
            Delivery Questions
          </h3>
          {onOpenConcierge && (
            <button
              onClick={() => {
                tactileAudio.playClick();
                onOpenConcierge();
              }}
              className="font-mono-luxury text-[10.5px] uppercase tracking-[0.18em] text-[#111111] underline underline-offset-4 hover:opacity-70"
            >
              Contact Concierge
            </button>
          )}
        </div>

        <div className="divide-y divide-[#E6E5E2] border-t border-b border-[#E6E5E2]">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="py-4 cursor-pointer"
              onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
            >
              <div className="flex items-center justify-between font-mono-luxury text-xs text-[#111111]">
                <span>{faq.q}</span>
                {expandedFaq === idx ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </div>
              {expandedFaq === idx && (
                <p className="text-sm font-serif-luxury text-[#4A4A48] leading-relaxed pt-2.5 animate-fadeIn">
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
