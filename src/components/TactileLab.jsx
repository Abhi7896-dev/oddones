import React, { useState } from 'react';
import { Fingerprint, Sliders, Eye, Sparkles, Check, Package, Info } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

const GSM_PRESETS = [
  {
    gsm: 160,
    label: "Conventional Mass Market",
    brand: "Commercial High Street",
    fallDrape: "Fluttering / High static / Folds under minimal draft",
    thermalRate: "Poor insulation / High breath-loss",
    acousticRate: "Synthetic rustle",
    feel: "Flat, dry, thin paper-like surface",
    oddOneStandard: false,
    color: "#666",
  },
  {
    gsm: 320,
    label: "Luxury Department Store",
    brand: "Standard Designer Ready-to-Wear",
    fallDrape: "Standard drape / Noticeable seam tension",
    thermalRate: "Moderate warmth retention",
    acousticRate: "Dampened friction",
    feel: "Acceptable smoothness, industrial chemical wash",
    oddOneStandard: false,
    color: "#888",
  },
  {
    gsm: 760,
    label: "Odd One — The Monolith Archetype",
    brand: "Odd One Cycle IV Masterwork",
    fallDrape: "Gravitational perpendicular descent. Zero wrinkles, liquid monolithic presence.",
    thermalRate: "Adaptive micro-climate: Retains core heat while releasing skin vapor.",
    acousticRate: "Absolute sonic silence. Zero audible friction.",
    feel: "Liquid weight. Teasel-brushed cashmere creating cloud-like sensory resistance.",
    oddOneStandard: true,
    color: "#d4af37",
  },
  {
    gsm: 900,
    label: "Odd One — Sovereign Vault Decennial",
    brand: "The Imperial Alabaster Shroud (Privé Only)",
    fallDrape: "Sculptural anchoring. Drapes like molten lead wrapped in unspun down.",
    thermalRate: "Sub-polar insulation tested to -20°C in unyielding silence.",
    acousticRate: "Sound-absorbing acoustic isolation.",
    feel: "Decennial virgin sheared white fleece. The ultimate tactile boundary on earth.",
    oddOneStandard: true,
    color: "#ffffff",
  },
];

const FABRIC_SWATCHES = [
  {
    id: "cashmere",
    name: "13.6µ Biella Double-Faced Cashmere",
    origin: "Piedmont, Italy",
    touchNote: "Harvested from inner underfleece of Capra Hircus. Teasel-brushed with organic thistle pods.",
    friction: "0.12 (Liquid glide)",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=900&q=80",
    color: "Obsidian",
  },
  {
    id: "silk",
    name: "11.2µ Raw Habotai Kyoto Silk",
    origin: "Kyoto Wooden Treadle Looms",
    touchNote: "Unweighted and unwashed with chemical degumming. Feels chilled upon initial contact, then warms instantly to blood heat.",
    friction: "0.05 (Frictionless)",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
    color: "Sumi Ink",
  },
  {
    id: "vicuna",
    name: "12.1µ Wild Andean Vicuña Fleece",
    origin: "Arequipa Highlands, Peru",
    touchNote: "Fibers sheared once every two years in ceremony. Hollow core fiber trapping extraordinary sensory warmth.",
    friction: "0.02 (Ethereal softness)",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=900&q=80",
    color: "Natural Russet",
  },
];

export default function TactileLab({ onSwatchOrderClick }) {
  const [selectedGsmIndex, setSelectedGsmIndex] = useState(2); // default Odd One 760 GSM
  const [activeSwatch, setActiveSwatch] = useState(FABRIC_SWATCHES[0]);
  const [zoomLevel, setZoomLevel] = useState(1);

  const currentGsm = GSM_PRESETS[selectedGsmIndex];

  const handleGsmChange = (idx) => {
    tactileAudio.playClick();
    setSelectedGsmIndex(idx);
  };

  const handleSwatchSelect = (swatch) => {
    tactileAudio.playClick();
    setActiveSwatch(swatch);
  };

  return (
    <section id="tactile-lab" className="py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-white/[0.08]">
      {/* Header with extreme negative space */}
      <div className="mb-20 max-w-3xl">
        <div className="flex items-center gap-2 mb-4 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#d4af37]">
          <Fingerprint size={14} />
          <span>Sensory Engineering & Tactile Proof</span>
        </div>
        <h2 className="font-display-luxury text-3xl sm:text-5xl tracking-[0.12em] uppercase text-[#f7f5f0] font-light leading-tight mb-6">
          The Valuation is in the Touch, <br />
          <span className="italic font-serif-luxury text-white/40">Never in the Label.</span>
        </h2>
        <p className="font-serif-luxury text-lg sm:text-xl text-white/60 leading-relaxed font-light">
          We reject visual logo inflation. An Odd One piece commands its price because your skin
          immediately registers what industrial fast fashion cannot reproduce: fiber micron density,
          gravitational drape, and absolute acoustic silence.
        </p>
      </div>

      {/* Lab Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: GSM Drape Comparator */}
        <div className="lg:col-span-7 bg-[#0d0d0d] border border-white/[0.08] p-8 sm:p-10 rounded-2xl relative">
          <div className="flex items-center justify-between pb-6 border-b border-white/[0.08] mb-8">
            <div className="flex items-center gap-3">
              <Sliders size={16} className="text-[#d4af37]" />
              <span className="font-mono-luxury text-xs tracking-[0.2em] uppercase text-white/80">
                Fiber Density & Gravitational Weight (GSM)
              </span>
            </div>
            <span className="font-mono-luxury text-xs text-[#d4af37] px-2.5 py-1 rounded bg-[#d4af37]/10 border border-[#d4af37]/30">
              {currentGsm.gsm} GSM
            </span>
          </div>

          {/* Interactive Step Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-10">
            {GSM_PRESETS.map((preset, idx) => (
              <button
                key={preset.gsm}
                onClick={() => handleGsmChange(idx)}
                className={`p-3.5 rounded-xl border text-left transition-all duration-300 ${
                  selectedGsmIndex === idx
                    ? 'border-[#d4af37] bg-[#d4af37]/10 shadow-[0_0_20px_rgba(212,175,55,0.15)]'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/20'
                }`}
              >
                <span className="font-mono-luxury text-base font-bold block text-white">
                  {preset.gsm} <span className="text-[10px] text-white/40 font-normal">GSM</span>
                </span>
                <span className="font-serif-luxury text-xs text-white/60 line-clamp-1 block mt-1">
                  {preset.label}
                </span>
                {preset.oddOneStandard && (
                  <span className="text-[8px] font-mono-luxury uppercase tracking-widest text-[#d4af37] block mt-1.5">
                    Odd One Cut
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Visual Drape Simulation Canvas / Display */}
          <div className="bg-[#080808] border border-white/[0.06] rounded-xl p-6 sm:p-8 mb-8 relative overflow-hidden">
            {/* Visual drape physics representation */}
            <div className="h-44 w-full flex flex-col justify-end items-center relative border-b border-white/10 pb-2">
              <div
                className="w-48 sm:w-64 transition-all duration-700 ease-out flex flex-col items-center"
                style={{
                  transform: `scaleY(${0.6 + (currentGsm.gsm / 1000) * 0.7})`,
                }}
              >
                {/* Garment silhouette fall representation */}
                <div
                  className={`w-full transition-all duration-700 rounded-t-sm ${
                    currentGsm.oddOneStandard
                      ? 'bg-gradient-to-b from-[#d4af37]/40 via-[#d4af37]/20 to-[#f5f5f5]/30'
                      : 'bg-gradient-to-b from-white/20 via-white/10 to-transparent'
                  }`}
                  style={{
                    height: `${Math.min(130, (currentGsm.gsm / 900) * 140)}px`,
                    boxShadow: currentGsm.oddOneStandard ? '0 10px 30px rgba(212,175,55,0.15)' : 'none',
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-mono-luxury text-[10px] text-white/70 uppercase tracking-widest text-center px-4">
                      {currentGsm.gsm >= 760 ? "Perpendicular Fall Gravity" : "Wrinkle Dispersion"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] font-mono-luxury text-white/40">
              <span>SIMULATED ANCHOR DESCENT</span>
              <span className="text-[#d4af37]">
                {currentGsm.oddOneStandard ? "Verified Hand-Canvassed Weight" : "Standard Industrial Lay"}
              </span>
            </div>
          </div>

          {/* Tactile Metrics Breakdown */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.05]">
              <span className="font-mono-luxury text-[10px] tracking-widest uppercase text-white/40 block mb-1">
                Tactile Sensation on Naked Skin
              </span>
              <p className="font-serif-luxury text-base text-white/90 italic">
                "{currentGsm.feel}"
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-white/40 block">
                  Acoustic Noise
                </span>
                <span className="font-mono-luxury text-xs text-white/80 block mt-1">
                  {currentGsm.acousticRate}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.05]">
                <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-white/40 block">
                  Thermal Micro-Regulation
                </span>
                <span className="font-mono-luxury text-xs text-white/80 block mt-1">
                  {currentGsm.thermalRate}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Textile Swatch Microscope */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
          <div className="bg-[#0d0d0d] border border-white/[0.08] p-8 rounded-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-white/[0.08] mb-6">
              <div className="flex items-center gap-2">
                <Eye size={15} className="text-[#d4af37]" />
                <span className="font-mono-luxury text-xs uppercase tracking-widest text-white/80">
                  Microscopic Textile Weave
                </span>
              </div>
              <span className="font-mono-luxury text-[10px] text-white/40">ARCHIVAL SPEC</span>
            </div>

            {/* Swatch Selector */}
            <div className="flex gap-2 mb-6">
              {FABRIC_SWATCHES.map((swatch) => (
                <button
                  key={swatch.id}
                  onClick={() => handleSwatchSelect(swatch)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-mono-luxury uppercase tracking-wider transition-all ${
                    activeSwatch.id === swatch.id
                      ? 'bg-[#d4af37] text-black font-semibold'
                      : 'bg-white/[0.03] text-white/50 border border-white/10 hover:text-white'
                  }`}
                >
                  {swatch.color}
                </button>
              ))}
            </div>

            {/* Micro Image View with Zoom Toggle */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-white/10 mb-6 group">
              <img
                src={activeSwatch.image}
                alt={activeSwatch.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out"
                style={{
                  transform: `scale(${zoomLevel})`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

              {/* Zoom Controls */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15">
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    setZoomLevel(1);
                  }}
                  className={`text-[10px] font-mono-luxury px-1.5 py-0.5 rounded ${
                    zoomLevel === 1 ? 'text-[#d4af37]' : 'text-white/40'
                  }`}
                >
                  1x
                </button>
                <span className="text-white/20">|</span>
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    setZoomLevel(1.5);
                  }}
                  className={`text-[10px] font-mono-luxury px-1.5 py-0.5 rounded ${
                    zoomLevel === 1.5 ? 'text-[#d4af37]' : 'text-white/40'
                  }`}
                >
                  2.5x Weave
                </button>
              </div>

              <div className="absolute bottom-3 left-3">
                <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#d4af37] block">
                  Friction Coefficient: {activeSwatch.friction}
                </span>
              </div>
            </div>

            {/* Spec Details */}
            <h3 className="font-display-luxury text-lg text-white font-medium mb-1">
              {activeSwatch.name}
            </h3>
            <p className="font-mono-luxury text-[10px] tracking-widest text-white/40 uppercase mb-3">
              Milled in {activeSwatch.origin}
            </p>
            <p className="font-serif-luxury text-sm text-white/70 leading-relaxed italic">
              "{activeSwatch.touchNote}"
            </p>
          </div>

          {/* Physical Swatch Box Application */}
          <div className="bg-gradient-to-br from-[#121110] to-[#0a0a0a] border border-[#d4af37]/30 p-6 sm:p-8 rounded-2xl relative overflow-hidden">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Package size={20} className="text-[#d4af37]" />
                <div>
                  <h4 className="font-display-luxury text-base text-[#f5f5f5] tracking-wider uppercase">
                    The Physical Swatch Chest
                  </h4>
                  <span className="font-mono-luxury text-[10px] text-white/40 tracking-widest uppercase">
                    Feel the weave prior to allocation
                  </span>
                </div>
              </div>
            </div>

            <p className="font-serif-luxury text-sm text-white/60 mb-6 font-light">
              We understand true tactile luxury cannot be fully judged on glass screens.
              Request our cedarwood presentation chest with hand-cut swatches of all 4 Cycle IV textiles.
              Complimentary for Odd One Privé card holders.
            </p>

            <button
              onClick={() => {
                tactileAudio.playClick();
                onSwatchOrderClick();
              }}
              className="w-full py-3.5 px-4 bg-transparent border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.2em] transition-all duration-300 rounded-lg flex items-center justify-center gap-2"
            >
              <span>Request Swatch Chest</span>
              <span className="text-[10px] opacity-75 font-normal">($120 • Credited to Allotment)</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
