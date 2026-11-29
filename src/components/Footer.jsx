import React from 'react';
import { tactileAudio } from '../utils/audio';

export default function Footer({ onOpenCard, onOpenVault }) {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050505] pt-24 pb-16 px-6 sm:px-12 text-white/50 font-mono-luxury text-xs">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <span className="font-display-luxury text-2xl tracking-[0.35em] text-white block font-semibold">
              ODD ONE
            </span>
            <p className="font-serif-luxury text-sm text-white/60 max-w-sm leading-relaxed">
              Priced not for the silhouette, but for the sensory weight and touch of the fabric.
              Strict single-digit allocations for the singular patron.
            </p>
            <div className="pt-2">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#d4af37] block">
                Cryptographic Loom Record • Cycle IV
              </span>
            </div>
          </div>

          {/* Salons Col */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/70 block">
              Private Ateliers & Salons
            </span>
            <ul className="space-y-2 text-[11px] text-white/50 font-sans">
              <li>
                <strong className="text-white/80 font-mono-luxury">Milan:</strong> Via Gesú 14, Quadrilatero della Moda
              </li>
              <li>
                <strong className="text-white/80 font-mono-luxury">Zurich:</strong> Bahnhofstrasse 28, Private Salon
              </li>
              <li>
                <strong className="text-white/80 font-mono-luxury">Tokyo:</strong> Minami-Aoyama, 5-Chome
              </li>
              <li>
                <strong className="text-white/80 font-mono-luxury">London:</strong> Mount Street, Mayfair
              </li>
            </ul>
          </div>

          {/* Gateways Col */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-white/70 block">
              Patron Gateways
            </span>
            <ul className="space-y-2.5 text-xs font-mono-luxury">
              <li>
                <button
                  onClick={() => {
                    tactileAudio.playCardFlip();
                    onOpenCard();
                  }}
                  className="hover:text-[#d4af37] transition-colors"
                >
                  → View Titanium Pass
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onOpenVault();
                  }}
                  className="hover:text-[#d4af37] transition-colors"
                >
                  → The Patron Vault
                </button>
              </li>
              <li>
                <a href="#tactile-lab" className="hover:text-[#d4af37] transition-colors">
                  → Tactile & GSM Laboratory
                </a>
              </li>
              <li>
                <a href="#garments-archive" className="hover:text-[#d4af37] transition-colors">
                  → Cycle IV Masterworks
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-widest text-white/30">
          <span>ODD ONE © MMXXVI • STRICT ALLOCATION COUTURE</span>
          <span>DISCREET DISPATCH • ZERO PUBLIC METRICS</span>
          <span>SHA-256 PROVENANCE GUARANTEE</span>
        </div>
      </div>
    </footer>
  );
}
