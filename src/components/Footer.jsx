import React from 'react';
import { tactileAudio } from '../utils/audio';
import BrandLogo from './BrandLogo';

export default function Footer({ onOpenCard, onOpenVault }) {
  return (
    <footer className="border-t border-[#29231c] bg-[#090807] pt-24 pb-16 px-6 sm:px-12 text-[#9e9382] font-mono-luxury text-xs">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo size="lg" subtitle="For the Odd Ones" textColor="text-[#f5f2eb]" />
            <p className="font-serif-luxury text-sm text-[#bab0a0] max-w-sm leading-relaxed">
              Priced not for the silhouette, but for the sensory weight and touch of the fabric.
              Strict single-digit hooded allocations. We do not list hundreds of items.
            </p>
            <div className="pt-2">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#c99a45] block font-medium">
                Cryptographic Loom Record • Cycle IV • For the Odd Ones
              </span>
            </div>
          </div>

          {/* Salons Col */}
          <div className="md:col-span-4 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#dfd7ca] block">
              Private Ateliers & Salons
            </span>
            <ul className="space-y-2 text-[11px] text-[#8e8474] font-sans">
              <li>
                <strong className="text-[#dfd7ca] font-mono-luxury">Milan:</strong> Via Gesú 14, Quadrilatero della Moda
              </li>
              <li>
                <strong className="text-[#dfd7ca] font-mono-luxury">Zurich:</strong> Bahnhofstrasse 28, Private Salon
              </li>
              <li>
                <strong className="text-[#dfd7ca] font-mono-luxury">Tokyo:</strong> Minami-Aoyama, 5-Chome
              </li>
              <li>
                <strong className="text-[#dfd7ca] font-mono-luxury">London:</strong> Mount Street, Mayfair
              </li>
            </ul>
          </div>

          {/* Gateways Col */}
          <div className="md:col-span-3 space-y-4">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#dfd7ca] block">
              Patron Gateways
            </span>
            <ul className="space-y-2.5 text-xs font-mono-luxury">
              <li>
                <button
                  onClick={() => {
                    tactileAudio.playCardFlip();
                    onOpenCard();
                  }}
                  className="hover:text-[#c99a45] transition-colors"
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
                  className="hover:text-[#c99a45] transition-colors"
                >
                  → The Patron Vault
                </button>
              </li>
              <li>
                <a href="#tactile-lab" className="hover:text-[#c99a45] transition-colors">
                  → Tactile & GSM Laboratory
                </a>
              </li>
              <li>
                <a href="#garments-archive" className="hover:text-[#c99a45] transition-colors">
                  → Cycle IV Masterworks
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1e1a15] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] tracking-widest text-[#6d6355]">
          <span>ODD ONE © MMXXVI • STRICT ALLOCATION COUTURE</span>
          <span>DISCREET DISPATCH • ZERO PUBLIC METRICS</span>
          <span>SHA-256 PROVENANCE GUARANTEE</span>
        </div>
      </div>
    </footer>
  );
}
