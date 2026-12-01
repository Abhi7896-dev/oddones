import React, { useState } from 'react';
import { CreditCard, Ruler, Check } from 'lucide-react';
import { PATRON_TIERS } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function PatronAccountView({
  patronName,
  activeTier,
  onOpenCardModal,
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
      edition: 'Edition 01 · Batch IV',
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
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-6xl mx-auto space-y-14 animate-fadeIn">
      {/* Header Profile Banner */}
      <div className="p-8 sm:p-10 bg-[#F7F7F5] border border-[#E6E5E2] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 bg-[#111111] text-white flex items-center justify-center text-2xl font-display-luxury font-normal">
            {patronName ? patronName.charAt(0) : 'P'}
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono-luxury uppercase tracking-[0.24em] text-[#666662]">
                {tierData.name} · {tierData.code}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
            </div>

            <h1 className="font-display-luxury text-2xl sm:text-3xl text-[#111111]">
              {patronName}
            </h1>
            <p className="font-serif-luxury text-xs text-[#666662]">
              Patron Record #AT-2026-9921 · Altamount Road Chambers
            </p>
          </div>
        </div>

        <button
          onClick={() => {
            tactileAudio.playCardFlip();
            onOpenCardModal();
          }}
          className="px-5 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-wider transition-colors flex items-center gap-2"
        >
          <CreditCard size={14} />
          <span>View Titanium Pass</span>
        </button>
      </div>

      {/* Privileges Grid */}
      <div className="space-y-4">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
          Sovereign Privileges
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tierData.privileges.map((priv, idx) => (
            <div key={idx} className="p-5 bg-white border border-[#E6E5E2] space-y-2.5">
              <div className="text-xs font-mono-luxury font-semibold text-[#111111]">
                0{idx + 1}
              </div>
              <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
                {priv}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bespoke Measurement Profile */}
      <div className="p-8 bg-white border border-[#E6E5E2] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#111111]">
              <Ruler size={15} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-[0.22em]">
                Atelier Calibration Matrix
              </span>
            </div>
            <h3 className="font-display-luxury text-xl text-[#111111]">
              Personal Anatomy Specifications
            </h3>
            <p className="font-serif-luxury text-xs text-[#666662]">
              Our traveling tailors reference these values when preparing your garments before dispatch.
            </p>
          </div>

          <button
            onClick={() => {
              tactileAudio.playClick();
              setIsEditingMeasurements(!isEditingMeasurements);
            }}
            className="px-4 py-2 border border-[#D4D3CE] hover:border-[#111111] text-xs font-mono-luxury uppercase tracking-wider text-[#111111] transition-colors"
          >
            {isEditingMeasurements ? 'Cancel' : 'Edit Measurements'}
          </button>
        </div>

        {saveSuccess && (
          <div className="p-3 bg-[#F7F7F5] border border-emerald-700/30 text-emerald-700 text-xs font-mono-luxury flex items-center gap-2">
            <Check size={14} /> Measurements updated in the Atelier Registry.
          </div>
        )}

        <form onSubmit={handleSaveMeasurements} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {Object.entries(measurements).map(([key, val]) => (
            <div key={key} className="p-3.5 bg-[#F7F7F5] border border-[#E6E5E2] space-y-1">
              <span className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#787873] block">
                {key}
              </span>
              {isEditingMeasurements ? (
                <input
                  type="text"
                  value={val}
                  onChange={(e) => setMeasurements({ ...measurements, [key]: e.target.value })}
                  className="w-full bg-white border border-[#111111] p-1 text-xs font-mono-luxury text-[#111111]"
                />
              ) : (
                <div className="text-sm font-mono-luxury font-semibold text-[#111111]">{val}</div>
              )}
            </div>
          ))}

          {isEditingMeasurements && (
            <div className="col-span-full pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-[#111111] text-white font-mono-luxury text-xs uppercase tracking-wider"
              >
                Save Atelier Specs
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Allocation Order History */}
      <div className="space-y-5">
        <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
          Wardrobe Allocation Ledger
        </h3>

        <div className="space-y-3">
          {orderHistory.map((order) => (
            <div
              key={order.id}
              className="p-5 sm:p-6 bg-white border border-[#E6E5E2] flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono-luxury font-semibold text-[#111111]">
                    {order.id}
                  </span>
                  <span className="text-[11px] font-mono-luxury text-[#787873]">
                    Allocated on {order.date}
                  </span>
                </div>
                <h4 className="font-display-luxury text-base sm:text-lg text-[#111111]">
                  {order.piece}
                </h4>
                <div className="text-xs font-serif-luxury text-[#666662]">
                  {order.edition} · Value: <strong className="text-[#111111]">{order.value}</strong>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="px-3 py-1.5 bg-[#F7F7F5] border border-[#E6E5E2] text-emerald-700 text-[10px] font-mono-luxury uppercase tracking-wider font-medium">
                  {order.status}
                </div>

                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onTrackOrder(order.id);
                  }}
                  className="px-4 py-2 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-wider transition-colors"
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
