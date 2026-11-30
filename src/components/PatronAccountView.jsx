import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  CreditCard,
  Ruler,
  Check,
  Sparkles,
  Download,
  Clock,
  Compass,
  ArrowRight,
  Lock,
} from 'lucide-react';
import { PATRON_TIERS } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function PatronAccountView({
  patronName,
  setPatronName,
  activeTier,
  setActiveTier,
  isVaultUnlocked,
  onOpenCardModal,
  onOpenVault,
  onTrackOrder,
}) {
  const [isEditingMeasurements, setIsEditingMeasurements] = useState(false);
  const [measurements, setMeasurements] = useState({
    neck: '16.5"',
    chest: '42.0"',
    shoulder: '19.0"',
    sleeve: '34.5"',
    waist: '33.0"',
    inseam: '32.0"',
  });
  const [saveSuccess, setSaveSuccess] = useState(false);

  const tierData = PATRON_TIERS[activeTier] || PATRON_TIERS.PRIVE;

  const handleSaveMeasurements = (e) => {
    e.preventDefault();
    tactileAudio.playClick();
    setIsEditingMeasurements(false);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const orderHistory = [
    {
      id: 'OO-MMXXVI-8492-S',
      piece: 'The Monolith Cowl Hood',
      edition: 'Edition 01 • Batch IV',
      date: '24 Nov 2026',
      status: 'In Flight via Bonded Courier',
      value: '₹3,15,000 / $3,800',
    },
    {
      id: 'OO-MMXXVI-6124-A',
      piece: 'The Raw Silk Habotai Cowl',
      edition: 'Summer Run 24',
      date: '12 Oct 2026',
      status: 'Delivered in Cedar Chest',
      value: '₹1,45,000 / $1,750',
    },
  ];

  return (
    <div className="pt-32 pb-24 px-6 sm:px-12 max-w-6xl mx-auto space-y-16 animate-fadeIn">
      {/* Header Profile Banner */}
      <div className="p-8 sm:p-10 rounded-3xl bg-[#0d0c0a] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xl">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#ddd6cb]/15 border border-[#ddd6cb]/30 flex items-center justify-center text-[#ddd6cb] text-2xl font-display-luxury font-bold">
            {patronName ? patronName.charAt(0) : 'P'}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-luxury uppercase tracking-[0.25em] text-[#ddd6cb] font-bold">
                {tierData.name} • {tierData.code}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            </div>

            <h1 className="font-display-luxury text-2xl sm:text-3xl text-[#f2ede4]">
              {patronName}
            </h1>
            <p className="font-serif-luxury text-xs text-[#9e9587]">
              Patron Record #AT-2026-9921 • Altamount Road Chambers
            </p>
          </div>
        </div>

        {/* Card CTA */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              onOpenCardModal();
            }}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-[#ddd6cb] to-[#ece6dc] text-[#060607] font-mono-luxury text-xs font-bold uppercase tracking-wider hover:scale-105 transition-transform flex items-center gap-2 shadow-xl"
          >
            <CreditCard size={14} />
            <span>View Titanium Black Card</span>
          </button>
        </div>
      </div>

      {/* Privileges Grid */}
      <div className="space-y-4">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#f2ede4]">
          Your Sovereign Privileges
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tierData.privileges.map((priv, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-white/[0.02] border border-white/10 space-y-2"
            >
              <div className="w-7 h-7 rounded-lg bg-[#ddd6cb]/10 text-[#ddd6cb] flex items-center justify-center text-xs font-mono-luxury font-bold">
                0{idx + 1}
              </div>
              <p className="font-serif-luxury text-xs text-[#b5aea3] leading-relaxed">
                {priv}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bespoke Measurement Profile */}
      <div className="p-8 rounded-2xl bg-[#0b0b0d] border border-white/10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#ddd6cb]">
              <Ruler size={16} />
              <span className="font-mono-luxury text-xs uppercase tracking-widest font-bold">
                Atelier Calibration Matrix
              </span>
            </div>
            <h3 className="font-display-luxury text-xl text-[#f2ede4]">
              Personal Anatomy Specifications
            </h3>
            <p className="font-serif-luxury text-xs text-[#8c867d]">
              Our traveling tailors reference these values when preparing your garments before dispatch.
            </p>
          </div>

          <button
            onClick={() => {
              tactileAudio.playClick();
              setIsEditingMeasurements(!isEditingMeasurements);
            }}
            className="px-4 py-2 rounded-lg border border-white/15 hover:border-[#ddd6cb] text-xs font-mono-luxury uppercase tracking-wider text-white transition-colors"
          >
            {isEditingMeasurements ? 'Cancel' : 'Edit Measurements'}
          </button>
        </div>

        {saveSuccess && (
          <div className="p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono-luxury flex items-center gap-2">
            <Check size={14} /> Measurements updated in the Atelier Loom Registry.
          </div>
        )}

        <form onSubmit={handleSaveMeasurements} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {Object.entries(measurements).map(([key, val]) => (
            <div key={key} className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 space-y-1">
              <span className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#8c867d] block">
                {key}
              </span>
              {isEditingMeasurements ? (
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setMeasurements({ ...measurements, [key]: e.target.value })}
                  className="w-full bg-black/60 border border-[#ddd6cb] rounded p-1 text-xs font-mono-luxury text-white"
                />
              ) : (
                <div className="text-sm font-mono-luxury font-bold text-white">{val}</div>
              )}
            </div>
          ))}

          {isEditingMeasurements && (
            <div className="col-span-full pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#ddd6cb] text-[#060607] font-mono-luxury text-xs font-bold uppercase tracking-wider"
              >
                Save Atelier Specs
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Allocation Order History */}
      <div className="space-y-6">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#f2ede4]">
          Wardrobe Allocation Ledger
        </h3>

        <div className="space-y-4">
          {orderHistory.map((order) => (
            <div
              key={order.id}
              className="p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-white/20 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono-luxury font-bold text-[#ddd6cb]">
                    {order.id}
                  </span>
                  <span className="text-[11px] font-mono-luxury text-white/40">
                    Allocated on {order.date}
                  </span>
                </div>
                <h4 className="font-display-luxury text-base sm:text-lg text-[#f2ede4]">
                  {order.piece}
                </h4>
                <div className="text-xs font-serif-luxury text-[#9e9587]">
                  {order.edition} • Value: <strong className="text-white">{order.value}</strong>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-mono-luxury uppercase tracking-wider font-semibold">
                  {order.status}
                </div>

                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onTrackOrder(order.id);
                  }}
                  className="px-4 py-2 rounded-lg bg-white/10 hover:bg-[#ddd6cb] hover:text-[#060607] text-white font-mono-luxury text-xs uppercase tracking-wider transition-colors"
                >
                  Track Escort
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
