import React from 'react';
import BrandLogo from './BrandLogo';

export default function Footer({ onOpenCard, onOpenVault }) {
  return (
    <footer className="border-t border-white/[0.05] bg-[#070605] pt-24 pb-16 px-8 sm:px-14 text-white/40 font-mono-luxury text-xs">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
        {/* Left: Brand & Tagline */}
        <div className="space-y-4 max-w-sm">
          <BrandLogo size="lg" subtitle="For the Odd Ones" textColor="text-[#f5f2eb]" />
          <p className="font-serif-luxury text-sm text-[#bab0a0] leading-relaxed">
            Priced not for the silhouette, but for the sensory weight and touch of the fabric.
            Three hooded sculptures per cycle. Never rewoven.
          </p>
        </div>

        {/* Right: Discreet Actions & Cryptographic Provenance */}
        <div className="space-y-4 text-left md:text-right">
          <div className="flex flex-wrap md:justify-end gap-6 text-xs text-white/60">
            <button
              onClick={onOpenCard}
              className="hover:text-[#c99a45] transition-colors uppercase tracking-widest"
            >
              Patron Pass
            </button>
            <button
              onClick={onOpenVault}
              className="hover:text-[#c99a45] transition-colors uppercase tracking-widest"
            >
              The Vault
            </button>
          </div>

          <div className="text-[10px] tracking-widest text-white/30 uppercase space-y-1">
            <p>ODD ONE © MMXXVI • STRICT ALLOCATION COUTURE</p>
            <p className="text-[#c99a45]/60">FOR THE ODD ONES • UNREPRODUCED ARCHIVE</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
