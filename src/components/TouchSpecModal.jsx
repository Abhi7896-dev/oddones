import React from 'react';
import { X, Fingerprint, Layers, Volume2, ShieldCheck, Thermometer, Wind } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function TouchSpecModal({ isOpen, onClose, garment }) {
  if (!isOpen || !garment) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#1c1813] via-[#14110e] to-[#0a0907] border border-[#c99a45]/40 rounded-3xl p-6 sm:p-10 shadow-[0_25px_80px_rgba(0,0,0,0.9)] my-8">
        {/* Close Button */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-[#3b3226] text-[#8e8474] hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#c99a45] mb-1">
            <Fingerprint size={14} />
            <span>Tactile & Sensory Calibration Sheet</span>
          </div>
          <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f5f2eb]">
            {garment.name}
          </h3>
          <p className="font-serif-luxury text-sm text-[#bab0a0] mt-1">
            {garment.ref} • {garment.tactileSpecs.origin}
          </p>
        </div>

        {/* Touch Philosophy Highlight */}
        <div className="p-5 rounded-2xl bg-[#c99a45]/10 border border-[#c99a45]/30 mb-8 shadow-sm">
          <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#e8c77e] block mb-1">
            Core Tactile Principle
          </span>
          <p className="font-serif-luxury text-base text-[#f5f2eb] italic leading-relaxed">
            "{garment.touchPhilosophy}"
          </p>
        </div>

        {/* Detailed Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-[#14120f]/80 border border-[#2d261e]">
            <div className="flex items-center gap-2 text-[#c99a45] mb-1">
              <Layers size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#9e9382]">
                Mass Density & Weave
              </span>
            </div>
            <span className="font-display-luxury text-xl text-[#f5f2eb] font-medium block">
              {garment.tactileSpecs.gsm} GSM
            </span>
            <span className="font-serif-luxury text-xs text-[#a99e8e] block mt-1">
              {garment.tactileSpecs.weave}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#14120f]/80 border border-[#2d261e]">
            <div className="flex items-center gap-2 text-[#c99a45] mb-1">
              <Wind size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#9e9382]">
                Fiber Micron Gauge
              </span>
            </div>
            <span className="font-display-luxury text-xl text-[#f5f2eb] font-medium block">
              {garment.tactileSpecs.micron}
            </span>
            <span className="font-serif-luxury text-xs text-[#a99e8e] block mt-1">
              For reference: human hair is ~70µ; mass cashmere is 19µ.
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#14120f]/80 border border-[#2d261e]">
            <div className="flex items-center gap-2 text-[#c99a45] mb-1">
              <Thermometer size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#9e9382]">
                Thermal Performance
              </span>
            </div>
            <span className="font-serif-luxury text-sm text-[#f5f2eb] block mt-1">
              {garment.tactileSpecs.thermalIndex}
            </span>
          </div>

          <div className="p-4 rounded-xl bg-[#14120f]/80 border border-[#2d261e]">
            <div className="flex items-center gap-2 text-[#c99a45] mb-1">
              <Volume2 size={14} />
              <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#9e9382]">
                Acoustic Profile
              </span>
            </div>
            <span className="font-serif-luxury text-sm text-[#f5f2eb] block mt-1">
              {garment.tactileSpecs.acoustic}
            </span>
          </div>
        </div>

        {/* Preservation Protocol */}
        <div className="p-5 rounded-2xl bg-[#14120f]/80 border border-[#2d261e]">
          <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#8a8070] block mb-2">
            Tactile Preservation & Care Protocol
          </span>
          <p className="font-serif-luxury text-xs text-[#bab0a0] leading-relaxed">
            Never expose to industrial dry cleaning chemicals. Rest the hooded sculpture for 48 hours between wearings on wide-shoulder cedar hangers to allow the natural fibers to breathe and recover gravitational memory.
          </p>
        </div>
      </div>
    </div>
  );
}
