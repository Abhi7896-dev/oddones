import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  Lock,
  Package,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';
import { fetchOrderByRef, fetchUserOrders } from '../lib/supabase';

function mapDbOrderToShipment(dbRow) {
  const stageMap = {
    'Confirmed (COD)': 0,
    Packed: 1,
    'In Transit': 1,
    'Out for Delivery': 2,
    Delivered: 3,
  };
  const checkpoint = stageMap[dbRow.status] ?? 0;
  const createdLabel = dbRow.created_at
    ? new Date(dbRow.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
    : 'Confirmed';

  return {
    id: dbRow.order_ref,
    piece:
      (dbRow.items || []).map((i) => `${i.name}${i.size ? ` · ${i.size}` : ''}`).join(', ') ||
      'ODD ON≡ Order',
    status: dbRow.status || 'Confirmed (COD)',
    carrier: `${dbRow.carrier || 'Blue Dart Express'} · ${dbRow.tracking_number || dbRow.order_ref}`,
    origin: 'Mumbai, IN',
    destination: [dbRow.city, dbRow.country].filter(Boolean).join(', ') || 'Destination',
    eta: dbRow.eta || '2–4 Business Days',
    activeCheckpoint: checkpoint,
    checkpoints: [
      { code: 'BOM', city: 'Mumbai', date: createdLabel },
      { code: 'HUB', city: dbRow.current_location || 'Transit Hub', date: checkpoint >= 1 ? 'Active' : 'Pending' },
      { code: 'DST', city: dbRow.city || 'City Hub', date: checkpoint >= 2 ? 'Local' : 'Pending' },
      { code: 'RES', city: 'Delivery', date: dbRow.eta || 'ETA' },
    ],
    steps: [
      {
        title: dbRow.status || 'Order Confirmed',
        location: dbRow.current_location || [dbRow.city, dbRow.country].filter(Boolean).join(', ') || 'Mumbai House',
        time: dbRow.created_at ? new Date(dbRow.created_at).toLocaleString() : 'Live',
        state: checkpoint === 3 ? 'done' : 'active',
        note: `Payment: ${dbRow.payment_method || 'COD'} · ${dbRow.currency || 'INR'} ${Number(dbRow.total_amount || 0).toLocaleString('en-IN')}`,
      },
    ],
  };
}

export default function OrderTrackingView({ authUser, onOpenLogin, onOpenConcierge }) {
  const [orderQuery, setOrderQuery] = useState('');
  const [userOrders, setUserOrders] = useState([]);
  const [currentOrder, setCurrentOrder] = useState(null);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);

  useEffect(() => {
    if (!authUser) {
      setUserOrders([]);
      setCurrentOrder(null);
      setOrderQuery('');
      setLookupError('');
      return;
    }

    let cancelled = false;
    setLoadingOrders(true);
    setLookupError('');
    fetchUserOrders(authUser.id, authUser.email)
      .then((rows) => {
        if (cancelled) return;
        const mapped = (rows || []).map(mapDbOrderToShipment);
        setUserOrders(mapped);
        if (mapped.length > 0) {
          setCurrentOrder(mapped[0]);
          setOrderQuery(mapped[0].id);
        } else {
          setCurrentOrder(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoadingOrders(false);
      });

    return () => {
      cancelled = true;
    };
  }, [authUser]);

  const handleTrack = async (e) => {
    e?.preventDefault();
    if (!authUser) {
      onOpenLogin?.();
      return;
    }
    tactileAudio.playClick();
    const key = orderQuery.trim().toUpperCase();
    if (!key) return;
    setLookupError('');
    setLoadingOrders(true);
    try {
      const dbRow = await fetchOrderByRef(key);
      if (dbRow) {
        setCurrentOrder(mapDbOrderToShipment(dbRow));
      } else {
        setCurrentOrder(null);
        setLookupError(`No live shipment found for order reference "${key}".`);
      }
    } finally {
      setLoadingOrders(false);
    }
  };

  const faqs = [
    {
      q: 'Is a signature required upon delivery?',
      a: 'Yes. All shipments are insured and require an adult signature at the delivery address.',
    },
    {
      q: 'Can I reschedule my delivery window?',
      a: 'You can adjust the delivery date or address up to 12 hours before arrival through our support team.',
    },
    {
      q: 'What if I need sleeve or length adjustments after delivery?',
      a: 'Free size adjustments are included with Originals orders. Contact our support team for any sizing or order questions.',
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

      {!authUser ? (
        /* Login Gate */
        <div className="bg-[#F7F7F5] border border-[#E6E5E2] p-8 sm:p-12 text-center space-y-5">
          <div className="w-11 h-11 mx-auto rounded-full bg-[#111111] text-white flex items-center justify-center">
            <Lock size={16} />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h2 className="font-display-luxury text-2xl text-[#111111]">
              Login to Access Live Tracking Details
            </h2>
            <p className="font-serif-luxury text-sm text-[#555552] leading-relaxed">
              Sign in to your ODD ON≡ account to view real-time courier milestones, airwaybill details, and your personal dispatch history.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              tactileAudio.playClick();
              onOpenLogin?.();
            }}
            className="px-8 py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            Login to Track Orders
          </button>
        </div>
      ) : (
        <>
          {/* Live Order Search Bar + User Orders Switcher */}
          <div className="space-y-3">
            <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-2.5">
              <div className="relative flex-1">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#787873]" />
                <input
                  type="text"
                  value={orderQuery}
                  onChange={(e) => setOrderQuery(e.target.value)}
                  placeholder="Enter your Order Reference (e.g. OO-2026-...)"
                  className="w-full pl-10 pr-4 py-3 bg-[#F7F7F5] border border-[#D4D3CE] text-[#111111] font-mono-luxury text-xs tracking-wider uppercase focus:outline-none focus:border-[#111111]"
                />
              </div>
              <button
                type="submit"
                disabled={loadingOrders}
                className="px-7 py-3 bg-[#111111] hover:bg-[#2B2B29] disabled:opacity-50 text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors shrink-0 cursor-pointer"
              >
                {loadingOrders ? 'Checking...' : 'Track'}
              </button>
            </form>

            {userOrders.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-[10px] font-mono-luxury text-[#787873]">
                <span>Your Orders:</span>
                {userOrders.map((ord) => (
                  <button
                    key={ord.id}
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      setOrderQuery(ord.id);
                      setCurrentOrder(ord);
                      setLookupError('');
                    }}
                    className={`px-2.5 py-1 border transition-colors cursor-pointer ${
                      currentOrder?.id === ord.id
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#E6E5E2] bg-white text-[#4A4A48] hover:border-[#111111]'
                    }`}
                  >
                    {ord.id} ({ord.status})
                  </button>
                ))}
              </div>
            )}
          </div>

          {lookupError && (
            <div className="bg-[#F7F7F5] border border-[#D4D3CE] px-5 py-4 font-mono-luxury text-xs text-[#4A4A48]">
              {lookupError}
            </div>
          )}

          {!loadingOrders && !currentOrder && !lookupError && (
            <div className="bg-[#F7F7F5] border border-[#E6E5E2] p-8 sm:p-10 text-center space-y-3">
              <Package size={20} className="mx-auto text-[#787873]" />
              <p className="font-display-luxury text-lg text-[#111111]">
                No live shipments found for {authUser.email}
              </p>
              <p className="font-serif-luxury text-sm text-[#555552]">
                Once you place an order, its live courier status and airwaybill milestones will appear here automatically.
              </p>
            </div>
          )}

          {currentOrder && (
            <>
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
                      <path
                        d="M 48 68 Q 300 4 552 68"
                        stroke="#D4D3CE"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                        fill="none"
                      />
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
            </>
          )}
        </>
      )}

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
              Contact Support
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
