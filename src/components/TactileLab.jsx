import React, { useState } from 'react';
import { Fingerprint, Sliders, Eye, Sparkles, Check, Package, Info } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

const GSM_PRESETS = [
  {
    gsm: 180,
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
    gsm: 360,
    label: "Luxury Department Store",
    brand: "Standard Designer Ready-to-Wear",
    fallDrape: "Standard drape / Noticeable seam tension & waist pooling",
    thermalRate: "Moderate warmth retention",
    acousticRate: "Dampened friction",
    feel: "Acceptable smoothness, industrial chemical softening wash",
    oddOneStandard: false,
    color: "#888",
  },
  {
    gsm: 820,
    label: "Odd One — The Monolith Hooded Structure",
    brand: "Odd One Cycle IV Masterwork",
    fallDrape: "Gravitational perpendicular descent. Zero wrinkles, self-supporting cowl hood.",
    thermalRate: "Adaptive micro-climate: Retains core heat while releasing skin vapor.",
    acousticRate: "Absolute sonic silence. Zero audible friction.",
    feel: "Liquid weight. Teasel-brushed cashmere interior creating cloud-like sensory resistance.",
    oddOneStandard: true,
    color: "#c99a45",
  },
  {
    gsm: 950,
    label: "Odd One — Sovereign Vault Decennial",
    brand: "The Imperial Alabaster Shroud Hood (Privé Only)",
    fallDrape: "Sculptural anchoring with weighted hem. Drapes like molten lead wrapped in unspun down.",
    thermalRate: "Sub-polar insulation tested to -20°C in unyielding silence.",
    acousticRate: "Sound-absorbing acoustic isolation.",
    feel: "Decennial virgin sheared white cashmere. The ultimate tactile boundary on earth.",
    oddOneStandard: true,
    color: "#e8c77e",
  },
];

const FABRIC_SWATCHES = [
  {
    id: "cashmere",
    name: "13.8µ Biella Double-Faced Cashmere & Heavy Fleece",
    origin: "Piedmont & Wakayama Reserve",
    touchNote: "Harvested from inner underfleece of Capra Hircus. Teasel-brushed with organic thistle pods for deep velvety heat.",
    friction: "0.10 (Velveteen fluid slide)",
    image: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=900&q=80",
    color: "Smoked Basalt",
  },
  {
    id: "silk",
    name: "11.4µ Raw Habotai Kyoto Silk & Combed Cashmere",
    origin: "Kyoto Wooden Treadle Looms",
    touchNote: "Unweighted and unwashed with chemical degumming. Feels chilled upon initial contact, then warms instantly to core body temperature.",
    friction: "0.06 (Near-frictionless)",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80",
    color: "Sumi Ink",
  },
  {
    id: "vicuna",
    name: "12.1µ Wild Andean Vicuña Fleece",
    origin: "Arequipa Highlands, Peru",
    touchNote: "Fibers sheared once every two years in ceremony. Hollow core fiber trapping extraordinary sensory warmth with zero bulk.",
    friction: "0.02 (Ethereal softness)",
    image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=900&q=80",
    color: "Natural Russet",
  },
];

export default function TactileLab({ onSwatchOrderClick }) {
  const [selectedGsmIndex, setSelectedGsmIndex] = useState(2); // default Odd One 820 GSM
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
    <section id="tactile-lab" className="py-28 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[#29231c]">
      {/* Header with extreme negative space */}
      <div className="mb-20 max-w-3xl">
        <div className="flex items-center gap-2 mb-4 font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#c99a45]">
          <Fingerprint size={14} />
          <span>Sensory Engineering & Tactile Proof</span>
        </div>
        <h2 className="font-display-luxury text-3xl sm:text-5xl tracking-[0.12em] uppercase text-[#f5f2eb] font-light leading-tight mb-6">
          The Valuation is in the Touch, <br />
          <span className="italic font-serif-luxury text-[#9e9382]">Never in the Label.</span>
        </h2>
        <p className="font-serif-luxury text-lg sm:text-xl text-[#bcb1a0] leading-relaxed font-light">
          We reject visual logo inflation. An Odd One hooded sculpture commands its price because your skin
          immediately registers what industrial fast fashion cannot reproduce: fiber micron fineness,
          gravitational drape, and absolute acoustic silence.
        </p>
      </div>

      {/* Lab Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: GSM Drape Comparator */}
        <div className="lg:col-span-7 bg-gradient-to-b from-[#181512] via-[#13110e] to-[#0c0a09] border border-[#332b21] p-8 sm:p-10 rounded-2xl relative shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between pb-6 border-b border-[#2b251d] mb-8">
            <div className="flex items-center gap-3">
              <Sliders size={16} className="text-[#c99a45]" />
              <span className="font-mono-luxury text-xs tracking-[0.2em] uppercase text-[#dfd7ca]">
                Fiber Density & Gravitational Weight (GSM)
              </span>
            </div>
            <span className="font-mono-luxury text-xs text-[#e8c77e] px-3 py-1 rounded bg-[#c99a45]/15 border border-[#c99a45]/40 shadow-sm font-semibold">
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
                    ? 'border-[#c99a45] bg-[#c99a45]/15 shadow-[0_0_25px_rgba(201,154,69,0.2)]'
                    : 'border-[#2d271f] bg-[#14120f]/60 hover:border-[#4d4234]'
                }`}
              >
                <span className="font-mono-luxury text-base font-bold block text-[#f5f2eb]">
                  {preset.gsm} <span className="text-[10px] text-[#7d7364] font-normal">GSM</span>
                </span>
                <span className="font-serif-luxury text-xs text-[#bcb1a0] line-clamp-1 block mt-1">
                  {preset.label}
                </span>
                {preset.oddOneStandard && (
                  <span className="text-[8px] font-mono-luxury uppercase tracking-widest text-[#e8c77e] block mt-1.5 font-semibold">
                    Odd One Cut
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Visual Drape Simulation Canvas / Display */}
          <div className="bg-[#0e0c0a] border border-[#26211a] rounded-xl p-6 sm:p-8 mb-8 relative overflow-hidden shadow-inner">
            {/* Visual drape physics representation */}
            <div className="h-44 w-full flex flex-col justify-end items-center relative border-b border-[#2b251d] pb-2">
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
                      ? 'bg-gradient-to-b from-[#c99a45]/40 via-[#c99a45]/20 to-[#f5f2eb]/30'
                      : 'bg-gradient-to-b from-white/20 via-white/10 to-transparent'
                  }`}
                  style={{
                    height: `${Math.min(130, (currentGsm.gsm / 950) * 140)}px`,
                    boxShadow: currentGsm.oddOneStandard ? '0 10px 30px rgba(201,154,69,0.2)' : 'none',
                  }}
                >
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-mono-luxury text-[10px] text-[#f5f2eb] uppercase tracking-widest text-center px-4 font-medium">
                      {currentGsm.gsm >= 820 ? "Perpendicular Fall Gravity" : "Wrinkle Dispersion"}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between text-[11px] font-mono-luxury text-[#7d7364]">
              <span>SIMULATED HOOD & BODY DESCENT</span>
              <span className="text-[#c99a45] font-medium">
                {currentGsm.oddOneStandard ? "Verified Hand-Finished Weight" : "Standard Industrial Lay"}
              </span>
            </div>
          </div>

          {/* Tactile Metrics Breakdown */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#14120f]/80 border border-[#2b251e]">
              <span className="font-mono-luxury text-[10px] tracking-widest uppercase text-[#7d7364] block mb-1">
                Tactile Sensation on Naked Skin
              </span>
              <p className="font-serif-luxury text-base text-[#f2ece2] italic">
                "{currentGsm.feel}"
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-xl bg-[#14120f]/80 border border-[#2b251e]">
                <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#7d7364] block">
                  Acoustic Noise
                </span>
                <span className="font-mono-luxury text-xs text-[#dfd7ca] block mt-1">
                  {currentGsm.acousticRate}
                </span>
              </div>
              <div className="p-3.5 rounded-xl bg-[#14120f]/80 border border-[#2b251e]">
                <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#7d7364] block">
                  Thermal Micro-Regulation
                </span>
                <span className="font-mono-luxury text-xs text-[#dfd7ca] block mt-1">
                  {currentGsm.thermalRate}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Textile Swatch Microscope */}
        <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-6">
          <div className="bg-gradient-to-b from-[#181512] via-[#13110e] to-[#0c0a09] border border-[#332b21] p-8 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between pb-4 border-b border-[#2b251d] mb-6">
              <div className="flex items-center gap-2">
                <Eye size={15} className="text-[#c99a45]" />
                <span className="font-mono-luxury text-xs uppercase tracking-widest text-[#dfd7ca]">
                  Microscopic Textile Weave
                </span>
              </div>
              <span className="font-mono-luxury text-[10px] text-[#7d7364]">ARCHIVAL SPEC</span>
            </div>

            {/* Swatch Selector */}
            <div className="flex gap-2 mb-6">
              {FABRIC_SWATCHES.map((swatch) => (
                <button
                  key={swatch.id}
                  onClick={() => handleSwatchSelect(swatch)}
                  className={`px-3 py-1.5 rounded-full text-[10px] font-mono-luxury uppercase tracking-wider transition-all ${
                    activeSwatch.id === swatch.id
                      ? 'bg-[#c99a45] text-black font-semibold shadow-md'
                      : 'bg-[#14120f] text-[#8e8474] border border-[#2d271f] hover:text-white'
                  }`}
                >
                  {swatch.color}
                </button>
              ))}
            </div>

            {/* Micro Image View with Zoom Toggle */}
            <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-[#2d271f] mb-6 group">
              <img
                src={activeSwatch.image}
                alt={activeSwatch.name}
                className="w-full h-full object-cover transition-transform duration-700 ease-out"
                style={{
                  transform: `scale(${zoomLevel})`,
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0e0c0a]/90 via-transparent to-transparent pointer-events-none"></div>

              {/* Zoom Controls */}
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-[#12100d]/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-[#383025]">
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    setZoomLevel(1);
                  }}
                  className={`text-[10px] font-mono-luxury px-1.5 py-0.5 rounded ${
                    zoomLevel === 1 ? 'text-[#e8c77e] font-semibold' : 'text-[#7d7364]'
                  }`}
                >
                  1x
                </button>
                <span className="text-[#3d362a]">|</span>
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    setZoomLevel(1.5);
                  }}
                  className={`text-[10px] font-mono-luxury px-1.5 py-0.5 rounded ${
                    zoomLevel === 1.5 ? 'text-[#e8c77e] font-semibold' : 'text-[#7d7364]'
                  }`}
                >
                  2.5x Weave
                </button>
              </div>

              <div className="absolute bottom-3 left-3">
                <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#e8c77e] block">
                  Friction Coefficient: {activeSwatch.friction}
                </span>
              </div>
            </div>

            {/* Spec Details */}
            <h3 className="font-display-luxury text-lg text-[#f5f2eb] font-medium mb-1">
              {activeSwatch.name}
            </h3>
            <p className="font-mono-luxury text-[10px] tracking-widest text-[#7d7364] uppercase mb-3">
              Milled in {activeSwatch.origin}
            </p>
            <p className="font-serif-luxury text-sm text-[#bab0a0] leading-relaxed italic">
              "{activeSwatch.touchNote}"
            </p>
          </div>

          {/* Physical Swatch Box Application */}
          <div className="bg-gradient-to-br from-[#1c1813] via-[#14110e] to-[#0c0a09] border border-[#c99a45]/40 p-6 sm:p-8 rounded-2xl relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Package size={20} className="text-[#c99a45]" />
                <div>
                  <h4 className="font-display-luxury text-base text-[#f5f2eb] tracking-wider uppercase">
                    The Physical Swatch Chest
                  </h4>
                  <span className="font-mono-luxury text-[10px] text-[#8e8474] tracking-widest uppercase">
                    Feel the fleece & weave prior to allocation
                  </span>
                </div>
              </div>
            </div>

            <p className="font-serif-luxury text-sm text-[#bcb1a0] mb-6 font-light">
              We understand true tactile luxury cannot be fully judged on glass screens.
              Request our cedarwood presentation chest with hand-cut swatches of all 4 Cycle IV textiles.
              Complimentary for Odd One Privé card holders.
            </p>

            <button
              onClick={() => {
                tactileAudio.playClick();
                onSwatchOrderClick();
              }}
              className="w-full py-3.5 px-4 bg-transparent border border-[#c99a45] text-[#e8c77e] hover:bg-[#c99a45] hover:text-black font-mono-luxury text-xs uppercase tracking-[0.2em] transition-all duration-300 rounded-lg flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Request Swatch Chest</span>
              <span className="text-[10px] opacity-80 font-normal">($120 • Credited to Allotment)</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
