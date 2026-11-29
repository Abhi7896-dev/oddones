import React from 'react';
import { X, Fingerprint, Layers, Volume2, ShieldCheck, Thermometer, Wind } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function TouchSpecModal({ isOpen, onClose, garment }) {
  if (!isOpen || !garment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#090909] border border-[#d4af37]/30 rounded-3xl p-6 sm:p-10 shadow-2xl my-8">
        {/* Close Button */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#d4af37] mb-1">
            <Fingerprint size={14} />
            <span>Tactile & Sensory Calibration Sheet</span>
          </div>
          <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-white">
            {garment.name}
          </h3>
          <p className="font-serif-luxury text-sm text-white/50 mt-1">
            {garment.ref} • {garment.tactileSpecs.origin}
          </p>
        </div>

        {/* Touch Philosophy Highlight */}
        <div className="p-5 rounded-2xl bg-[#d4af37]/5 border border-[#d4af37]/20 mb-8">
          <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#d4af37] block mb-1">
            Core Tactile Principle
          </span>
          <p className="font-serif-luxury text-base text-white/90 italic leading-relaxed">
            "{garment.touchPhilosophy}"
          </p>
        </div>

        {/* Detailed Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Layers size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-white/60">
                Mass Density & Weave
              </span>
            </div>
            <span className="font-display-luxury text-xl text-white font-medium block">
              {garment.tactileSpecs.gsm} GSM
            </span>
            <span className="font-serif-luxury text-xs text-white/50 block mt-1">
              {garment.tactileSpecs.weave}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Wind size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-white/60">
                Fiber Micron Gauge
              </span>
            </div>
            <span className="font-display-luxury text-xl text-white font-medium block">
              {garment.tactileSpecs.micron}
            </span>
            <span className="font-serif-luxury text-xs text-white/50 block mt-1">
              For reference: human hair is ~70µ; mass cashmere is 19µ.
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Thermometer size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-white/60">
                Thermal Performance
              </span>
            </div>
            <span className="font-serif-luxury text-sm text-white/90 block mt-1">
              {garment.tactileSpecs.thermalIndex}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-[#d4af37] mb-1">
              <Volume2 size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-white/60">
                Acoustic Profile
              </span>
            </div>
            <span className="font-serif-luxury text-sm text-white/90 block mt-1">
              {garment.tactileSpecs.acoustic}
            </span>
          </div>
        </div>

        {/* Preservation Protocol */}
        <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/10">
          <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-white/40 block mb-2">
            Tactile Preservation & Care Protocol
          </span>
          <p className="font-serif-luxury text-xs text-white/60 leading-relaxed">
            Never expose to industrial dry cleaning chemicals. Rest the garment for 48 hours between wearings on wide-shoulder cedar hangers. For refreshes, hang in high-humidity cedar vapor chambers.
          </p>
        </div>
      </div>
    </div>
  );
}
