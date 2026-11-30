import React, { useState } from 'react';
import {
  Sparkles,
  ShieldCheck,
  Compass,
  ArrowRight,
  Flame,
  Layers,
  Crown,
  Scale,
  Feather,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function MaisonView({ onExploreCollection, onOpenConcierge }) {
  const [activePillar, setActivePillar] = useState('specials'); // 'specials' | 'originals'
  const [activePrinciple, setActivePrinciple] = useState(0);

  const pillars = {
    specials: {
      tag: 'Couture Allocations',
      title: 'Odd Ones Specials',
      subtitle: 'Singular Hooded Sculptures',
      description:
        'Architectural, self-supporting cowl pullovers, heavy zip shields, and raw silk hoods. Cut from continuous bolts of split-faced Biella cashmere and Andean underfleece. Single-digit allocations worldwide.',
      metrics: [
        { label: 'Silhouette Focus', val: 'Exclusively Hooded Forms' },
        { label: 'Harvest Cycle', val: 'Single-Batch Cuttings' },
        { label: 'Packaging', val: 'Spanish Cedar Keepsake Chest' },
      ],
      filterCategory: 'specials',
      accentColor: '#ddd6cb',
      badge: 'Single-Digit Allocations',
      image:
        'https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1200&q=95',
    },
    originals: {
      tag: 'Architectural Foundations',
      title: 'Odd Ones Originals',
      subtitle: 'T-Shirts • Shirts • Hoodies',
      description:
        'The foundational geometric wardrobe. Tubular combed Giza tees, raw Lake Como mulberry silk band-collar shirts, and 1940s Wakayama loopwheel fleece. Engineered with pure perpendicular drape and zero synthetics.',
      metrics: [
        { label: 'Garment Matrix', val: 'T-Shirts, Shirts & Hoodies' },
        { label: 'Weave Standard', val: 'Vintage Shuttle & Tubular Looms' },
        { label: 'Drape Quality', val: 'Gravitational Fall, Zero Cling' },
      ],
      filterCategory: 'originals',
      accentColor: '#ddd6cb',
      badge: 'Permanent Core Matrix',
      image:
        'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=95',
    },
  };

  const principles = [
    {
      num: '01',
      title: 'The Touch Over Logo',
      summary:
        'Priced not for the silhouette, but for the physical weight of unspun natural fibers against the skin.',
      detail:
        'Zero polyester, zero nylon, zero elastane. Only double-faced cashmere, Como raw slub silk, and long-staple Giza cotton.',
      icon: Feather,
    },
    {
      num: '02',
      title: 'Radical Scarcity',
      summary:
        'We reject mass production. When a loom cutting is assigned, the pattern is permanently retired.',
      detail:
        'Two distinct lines: Specials (Singular Hoodies) and Originals (Essential Foundations). Single-digit allocations worldwide.',
      icon: Crown,
    },
    {
      num: '03',
      title: 'Spanish Cedar Archive',
      summary:
        'Every piece arrives sealed in solid Spanish Cedar with serialized solid brass patron plaque.',
      detail:
        'Aromatic wood naturally regulates humidity and preserves fiber integrity for generations. Delivered via white-glove escort.',
      icon: ShieldCheck,
    },
  ];

  const currentPillar = pillars[activePillar];

  return (
    <div className="pt-32 pb-24 px-6 sm:px-12 max-w-6xl mx-auto space-y-24 animate-fadeIn">
      {/* Editorial Title Canvas - Minimal, Airy, Monastic */}
      <div className="text-center max-w-3xl mx-auto space-y-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#ddd6cb]/30 bg-[#ddd6cb]/10 text-[#ddd6cb] text-[11px] font-mono-luxury tracking-[0.3em] uppercase">
          <Sparkles size={12} />
          <span>Maison ODD ON≡</span>
        </div>

        <h1 className="font-display-luxury text-4xl sm:text-6xl text-[#f2ede4] font-light tracking-wide leading-tight uppercase">
          Quiet Luxury, <br />
          <span className="italic font-serif-luxury font-normal text-[#ddd6cb]">
            Gravitational Weight
          </span>
          .
        </h1>

        <p className="font-serif-luxury text-base sm:text-lg text-[#b8afa0] leading-relaxed max-w-2xl mx-auto">
          We do not list hundreds of items. We engineer singular objects cut strictly from
          double-faced cashmere, raw silk, and vintage shuttle fleece.
        </p>

        <p className="font-mono-luxury text-xs text-[#ddd6cb] tracking-[0.35em] uppercase">
          — For the Odd Ones
        </p>
      </div>

      {/* The Two Houses: Interactive Dual Monolith */}
      <div className="space-y-6">
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => {
              tactileAudio.playClick();
              setActivePillar('specials');
            }}
            className={`px-6 py-3 rounded-xl text-xs font-mono-luxury tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-2.5 ${
              activePillar === 'specials'
                ? 'bg-[#ddd6cb] text-[#060607] font-bold shadow-[0_4px_25px_rgba(221,214,203,0.35)] scale-105'
                : 'bg-white/[0.03] text-white/60 hover:text-white border border-white/10'
            }`}
          >
            <Flame size={14} />
            <span>Odd Ones Specials</span>
          </button>

          <button
            onClick={() => {
              tactileAudio.playClick();
              setActivePillar('originals');
            }}
            className={`px-6 py-3 rounded-xl text-xs font-mono-luxury tracking-[0.2em] uppercase transition-all duration-300 flex items-center gap-2.5 ${
              activePillar === 'originals'
                ? 'bg-[#ddd6cb] text-[#060607] font-bold shadow-[0_4px_25px_rgba(221,214,203,0.35)] scale-105'
                : 'bg-white/[0.03] text-white/60 hover:text-white border border-white/10'
            }`}
          >
            <Layers size={14} />
            <span>Odd Ones Originals</span>
          </button>
        </div>

        {/* Dynamic Pillar Card */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-b from-[#13110f] via-[#0e0c0a] to-[#070605] border border-white/10 hover:border-[#ddd6cb]/30 transition-all duration-700 shadow-2xl relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Preview */}
            <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-black/40">
              <img
                src={currentPillar.image}
                alt={currentPillar.title}
                className="w-full h-full object-cover filter contrast-125 transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-[#ddd6cb]/30 text-[#ddd6cb] text-[10px] font-mono-luxury tracking-wider uppercase">
                {currentPillar.badge}
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2">
                <span className="text-[10.5px] font-mono-luxury tracking-[0.3em] uppercase text-[#ddd6cb] block font-semibold">
                  {currentPillar.tag}
                </span>
                <h2 className="font-display-luxury text-3xl sm:text-4xl text-[#f2ede4]">
                  {currentPillar.title}
                </h2>
                <p className="font-serif-luxury text-sm sm:text-base text-[#b5aea3] italic">
                  {currentPillar.subtitle}
                </p>
              </div>

              <p className="font-serif-luxury text-sm text-[#aba194] leading-relaxed">
                {currentPillar.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {currentPillar.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.08]"
                  >
                    <div className="text-[9.5px] font-mono-luxury text-[#8a8070] uppercase tracking-wider mb-1">
                      {m.label}
                    </div>
                    <div className="text-xs font-mono-luxury text-[#f2ede4] font-semibold">
                      {m.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex items-center gap-4">
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onExploreCollection?.(currentPillar.filterCategory);
                  }}
                  className="px-6 py-3 rounded-xl bg-[#ddd6cb] hover:bg-[#ece6dc] text-[#060607] font-mono-luxury text-xs font-bold uppercase tracking-widest transition-transform duration-200 hover:scale-105 flex items-center gap-2 shadow-lg"
                >
                  <span>Explore {currentPillar.title}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive 3 Principles: Minimalist, Tactile, No Clutter */}
      <div className="space-y-6">
        <div className="text-center space-y-1">
          <span className="text-[10px] font-mono-luxury uppercase tracking-[0.3em] text-[#ddd6cb] font-bold">
            The Three Monastic Tenets
          </span>
          <h3 className="font-display-luxury text-2xl sm:text-3xl text-[#f2ede4]">
            Discipline of the Hand
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {principles.map((pr, idx) => {
            const isActive = activePrinciple === idx;
            const Icon = pr.icon;
            return (
              <div
                key={pr.num}
                onClick={() => {
                  tactileAudio.playCardFlip();
                  setActivePrinciple(idx);
                }}
                className={`p-6 sm:p-7 rounded-2xl cursor-pointer transition-all duration-300 space-y-3 ${
                  isActive
                    ? 'bg-gradient-to-b from-[#1b1713] to-[#100e0b] border border-[#ddd6cb]/50 shadow-[0_10px_30px_rgba(221,214,203,0.12)]'
                    : 'bg-white/[0.02] border border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-luxury text-lg font-bold ${
                      isActive ? 'text-[#ddd6cb]' : 'text-white/30'
                    }`}
                  >
                    {pr.num}
                  </span>
                  <Icon
                    size={16}
                    className={isActive ? 'text-[#ddd6cb]' : 'text-white/40'}
                  />
                </div>

                <h4 className="font-display-luxury text-lg text-white font-medium">
                  {pr.title}
                </h4>

                <p className="font-serif-luxury text-xs text-[#b5aea3] leading-relaxed">
                  "{pr.summary}"
                </p>

                <p className="font-serif-luxury text-[11px] text-[#8a8070] leading-relaxed pt-1">
                  {pr.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Private Residence Escort - Single Clean Minimalist Bar */}
      <div className="p-8 sm:p-10 rounded-2xl bg-[#0e0c0a] border border-[#ddd6cb]/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <span className="text-[10px] font-mono-luxury tracking-[0.25em] uppercase text-[#ddd6cb] block font-bold">
            Private Residence Escort &amp; Traveling Tailor
          </span>
          <h4 className="font-display-luxury text-xl sm:text-2xl text-[#f2ede4]">
            Confidential In-Residence Fittings
          </h4>
          <p className="font-serif-luxury text-xs text-[#9e9587] max-w-xl">
            We operate zero public retail stores. Every fitting is strictly private, one-on-one, and conducted at your residence or chartered suite.
          </p>
        </div>

        <button
          onClick={() => {
            tactileAudio.playClick();
            onOpenConcierge?.();
          }}
          className="px-6 py-3 rounded-xl border border-[#ddd6cb] text-[#ddd6cb] hover:bg-[#ddd6cb] hover:text-[#060607] font-mono-luxury text-xs uppercase tracking-widest transition-all duration-300 shrink-0 font-medium shadow-md"
        >
          Inquire Private Escort
        </button>
      </div>
    </div>
  );
}
