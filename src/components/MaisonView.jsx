import React, { useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Flame,
  Layers,
  Crown,
  Feather,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function MaisonView({ onExploreCollection, onOpenConcierge }) {
  const [activePillar, setActivePillar] = useState('specials');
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
      badge: 'Single-Digit Allocations',
      image:
        'https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1200&q=95',
    },
    originals: {
      tag: 'Architectural Foundations',
      title: 'Odd Ones Originals',
      subtitle: 'T-Shirts · Shirts · Hoodies',
      description:
        'The foundational geometric wardrobe. Tubular combed Giza tees, raw Lake Como mulberry silk band-collar shirts, and 1940s Wakayama loopwheel fleece. Engineered with pure perpendicular drape and zero synthetics.',
      metrics: [
        { label: 'Garment Matrix', val: 'T-Shirts, Shirts & Hoodies' },
        { label: 'Weave Standard', val: 'Vintage Shuttle & Tubular Looms' },
        { label: 'Drape Quality', val: 'Gravitational Fall, Zero Cling' },
      ],
      filterCategory: 'originals',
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
        'Every piece arrives sealed in solid Spanish Cedar with serialized patron plaque.',
      detail:
        'Aromatic wood naturally regulates humidity and preserves fiber integrity for generations. Delivered via white-glove escort.',
      icon: ShieldCheck,
    },
  ];

  const currentPillar = pillars[activePillar];

  return (
    <div className="pt-32 pb-24 px-6 sm:px-10 max-w-6xl mx-auto space-y-20 animate-fadeIn">
      {/* Editorial Title */}
      <div className="text-center max-w-3xl mx-auto space-y-5">
        <span className="font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#787873] block">
          Maison ODD ON≡
        </span>

        <h1 className="font-display-luxury text-4xl sm:text-6xl text-[#111111] font-normal tracking-tight leading-tight uppercase">
          Quiet Luxury, <br />
          <span className="italic font-serif-luxury font-normal text-[#666662] normal-case">
            Gravitational Weight.
          </span>
        </h1>

        <p className="font-serif-luxury text-base sm:text-lg text-[#4A4A48] leading-relaxed max-w-2xl mx-auto">
          We do not list hundreds of items. We engineer singular objects cut strictly from
          double-faced cashmere, raw silk, and vintage shuttle fleece.
        </p>

        <p className="font-mono-luxury text-[11px] text-[#787873] tracking-[0.3em] uppercase">
          — For the Odd Ones
        </p>
      </div>

      {/* The Two Houses */}
      <div className="space-y-6">
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => {
              tactileAudio.playClick();
              setActivePillar('specials');
            }}
            className={`px-6 py-3 text-xs font-mono-luxury tracking-[0.18em] uppercase transition-colors flex items-center gap-2 border ${
              activePillar === 'specials'
                ? 'bg-[#111111] text-white border-[#111111] font-medium'
                : 'bg-white text-[#666662] border-[#D4D3CE] hover:text-[#111111] hover:border-[#111111]'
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
            className={`px-6 py-3 text-xs font-mono-luxury tracking-[0.18em] uppercase transition-colors flex items-center gap-2 border ${
              activePillar === 'originals'
                ? 'bg-[#111111] text-white border-[#111111] font-medium'
                : 'bg-white text-[#666662] border-[#D4D3CE] hover:text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Layers size={14} />
            <span>Odd Ones Originals</span>
          </button>
        </div>

        {/* Dynamic Pillar Card */}
        <div className="p-8 sm:p-12 bg-[#F7F7F5] border border-[#E6E5E2]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 relative aspect-[4/3] overflow-hidden bg-white">
              <img
                src={currentPillar.image}
                alt={currentPillar.title}
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute top-3 left-3 px-3 py-1 bg-white/95 border border-[#E6E5E2] text-[#111111] text-[10px] font-mono-luxury tracking-wider uppercase">
                {currentPillar.badge}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono-luxury tracking-[0.26em] uppercase text-[#787873] block">
                  {currentPillar.tag}
                </span>
                <h2 className="text-3xl sm:text-4xl text-[#111111] leading-tight">
                  <span className="font-display-luxury font-normal uppercase tracking-[0.05em]">
                    Odd Ones{' '}
                  </span>
                  <span className="font-serif-luxury italic font-light text-[#5A5A56]">
                    {currentPillar.title.replace('Odd Ones ', '')}
                  </span>
                </h2>
                <p className="font-serif-luxury text-base text-[#666662] italic">
                  {currentPillar.subtitle}
                </p>
              </div>

              <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
                {currentPillar.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                {currentPillar.metrics.map((m) => (
                  <div key={m.label} className="p-3.5 bg-white border border-[#E6E5E2]">
                    <div className="text-[9.5px] font-mono-luxury text-[#787873] uppercase tracking-wider mb-1">
                      {m.label}
                    </div>
                    <div className="text-xs font-mono-luxury text-[#111111] font-medium">
                      {m.val}
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onExploreCollection?.(currentPillar.filterCategory);
                  }}
                  className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore {currentPillar.title}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 Principles */}
      <div className="space-y-8">
        <div className="text-center space-y-1.5">
          <span className="text-[10px] font-mono-luxury uppercase tracking-[0.28em] text-[#787873] block">
            The Three Tenets
          </span>
          <h3 className="font-display-luxury text-2xl sm:text-3xl text-[#111111]">
            Discipline of the Hand
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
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
                className={`p-6 sm:p-7 cursor-pointer transition-colors space-y-3 border ${
                  isActive
                    ? 'bg-[#F7F7F5] border-[#111111]'
                    : 'bg-white border-[#E6E5E2] hover:border-[#D4D3CE]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-mono-luxury text-base font-semibold ${isActive ? 'text-[#111111]' : 'text-[#8A8A85]'}`}>
                    {pr.num}
                  </span>
                  <Icon size={16} className={isActive ? 'text-[#111111]' : 'text-[#8A8A85]'} />
                </div>

                <h4 className="font-display-luxury text-lg text-[#111111] font-normal">
                  {pr.title}
                </h4>

                <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
                  "{pr.summary}"
                </p>

                <p className="font-serif-luxury text-xs text-[#666662] leading-relaxed pt-1">
                  {pr.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Private Residence Escort */}
      <div className="p-8 sm:p-10 bg-[#F7F7F5] border border-[#E6E5E2] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="text-[10px] font-mono-luxury tracking-[0.24em] uppercase text-[#787873] block">
            Private Residence Escort &amp; Traveling Tailor
          </span>
          <h4 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
            Confidential In-Residence Fittings
          </h4>
          <p className="font-serif-luxury text-sm text-[#666662] max-w-xl">
            We operate zero public retail stores. Every fitting is private, one-on-one, and conducted at your residence or chartered suite.
          </p>
        </div>

        <button
          onClick={() => {
            tactileAudio.playClick();
            onOpenConcierge?.();
          }}
          className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors shrink-0"
        >
          Inquire Private Escort
        </button>
      </div>
    </div>
  );
}
