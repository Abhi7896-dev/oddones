import React from 'react';
import { ShieldCheck, Scale, Cpu, Scissors, Award, AlertCircle, Eye } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function ProductionLedger({ onExploreArchetypes }) {
  const PRODUCTION_METRICS = [
    {
      metric: "04",
      label: "Active Masterworks Only",
      description: "We refuse the 200-item seasonal collection. We release only 4 hooded sculptures per cycle.",
      icon: Scissors,
    },
    {
      metric: "46",
      label: "Global Units Worldwide",
      description: "Hard cap for Cycle IV across all continents. When loom allocation reaches 46, production ceases.",
      icon: Scale,
    },
    {
      metric: "3.2%",
      label: "Fiber Acceptance Yield",
      description: "Over 96% of harvested underfleece is rejected. Only 13.8µ micron fibers enter the shuttle loom.",
      icon: Award,
    },
    {
      metric: "0",
      label: "Mass Retail Inventory",
      description: "Zero excess stock. Zero third-party retail markups. Every single piece is serialized and accounted for.",
      icon: ShieldCheck,
    },
  ];

  const SALON_DISTRIBUTION = [
    { city: "Biella Atelier Reserve", allocated: 15, total: 18, remaining: 3 },
    { city: "Tokyo Minami-Aoyama Salon", allocated: 11, total: 12, remaining: 1 },
    { city: "Zurich Private Bank Vault", allocated: 8, total: 10, remaining: 2 },
    { city: "Sovereign Circle Commissions", allocated: 5, total: 6, remaining: 1 },
  ];

  return (
    <section className="py-20 px-6 sm:px-12 max-w-7xl mx-auto border-t border-[#29231c]">
      {/* Eyebrow & Brand Scarcity Statement */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c99a45]"></span>
            <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#c99a45] font-semibold">
              The Architecture of Scarcity • For the Odd Ones
            </span>
          </div>
          <h2 className="font-display-luxury text-3xl sm:text-4xl uppercase tracking-[0.15em] text-[#f5f2eb]">
            Limited Production <br />
            <span className="font-serif-luxury italic text-[#9e9382] font-normal">Audit & Brand Valuation</span>
          </h2>
        </div>

        <p className="font-serif-luxury text-base text-[#bcb1a0] max-w-md leading-relaxed font-light">
          We do not list dozens of seasonal silhouettes. True luxury is rare by design.
          The platform operates on a strict single-digit yield per design, ensuring irreversible provenance and zero mass-market dilution.
        </p>
      </div>

      {/* 4 Pillars of Limited Production Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {PRODUCTION_METRICS.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-[#181512] to-[#100e0c] border border-[#30281f] shadow-[0_15px_40px_rgba(0,0,0,0.5)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-10 h-10 rounded-xl bg-[#c99a45]/10 border border-[#c99a45]/30 flex items-center justify-center text-[#c99a45]">
                    <Icon size={18} />
                  </div>
                  <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#7d7364]">
                    AUDIT 0{index + 1}
                  </span>
                </div>

                <span className="font-display-luxury text-4xl sm:text-5xl text-[#f5f2eb] font-semibold tracking-wider block mb-2">
                  {item.metric}
                </span>

                <h3 className="font-mono-luxury text-xs text-[#c99a45] uppercase tracking-wider mb-3 font-medium">
                  {item.label}
                </h3>

                <p className="font-serif-luxury text-sm text-[#bab0a0] leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#262018] flex items-center justify-between text-[10px] font-mono-luxury text-[#6d6355]">
                <span>LOOM CYCLE IV</span>
                <span className="text-emerald-400">VERIFIED</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Global Salon Allotment Board */}
      <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-[#1c1813] via-[#14110e] to-[#0d0b09] border border-[#3d3326] shadow-[0_25px_60px_rgba(0,0,0,0.7)] relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between pb-6 border-b border-[#2d251c] mb-8 gap-4">
          <div>
            <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#c99a45] block mb-1">
              Live Allocation Registry
            </span>
            <h3 className="font-display-luxury text-xl sm:text-2xl text-[#f5f2eb] uppercase tracking-wide">
              Global Salon Allotment Quota
            </h3>
          </div>

          <div className="flex items-center gap-4">
            <div className="px-4 py-2 rounded-full bg-[#181512] border border-[#3b3226] text-xs font-mono-luxury text-[#dfd7ca] flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Worldwide Status: <strong>39 Allocated</strong> • <strong>7 Remain</strong></span>
            </div>

            <button
              onClick={() => {
                tactileAudio.playClick();
                onExploreArchetypes();
              }}
              className="hidden sm:inline-flex px-5 py-2 rounded-full bg-[#c99a45] text-black font-mono-luxury text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors"
            >
              Claim Allotment
            </button>
          </div>
        </div>

        {/* Salon Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SALON_DISTRIBUTION.map((salon, i) => {
            const percent = (salon.allocated / salon.total) * 100;
            return (
              <div
                key={i}
                className="p-5 rounded-2xl bg-[#14120f]/80 border border-[#2b251e] space-y-3"
              >
                <div className="flex justify-between items-center text-xs font-mono-luxury">
                  <span className="text-[#f5f2eb] font-medium tracking-wide">
                    {salon.city}
                  </span>
                  <span className="text-[#e8c77e]">
                    {salon.remaining === 0 ? "Exhausted" : `${salon.remaining} Left`}
                  </span>
                </div>

                {/* Micro Progress Bar */}
                <div className="w-full h-2 bg-[#241e17] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#c99a45] to-[#e8c77e] transition-all duration-1000"
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>

                <div className="flex justify-between items-center text-[10px] font-mono-luxury text-[#7d7364]">
                  <span>Quota: {salon.total} Pieces</span>
                  <span>{salon.allocated} Claimed ({Math.round(percent)}%)</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Valuation Architecture Statement */}
        <div className="mt-8 pt-6 border-t border-[#262018] flex flex-col sm:flex-row items-center justify-between text-xs font-serif-luxury text-[#a99e8e] gap-4">
          <p className="italic">
            "By refusing mass catalogs, Odd One directs 92% of valuation directly into raw fiber density and hand-loom calibration."
          </p>
          <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#c99a45] shrink-0 font-semibold">
            FOR THE ODD ONES • LOOM ARCHIVE MMXXVI
          </span>
        </div>
      </div>
    </section>
  );
}
