import React from 'react';
import BrandLogo from './BrandLogo';
import { Sparkles, ShieldCheck, Mail, ArrowUp, Plane, User, BookOpen } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Footer({
  onOpenCard,
  onOpenVault,
  onOpenConcierge,
  onNavigateCategory,
  onNavigateView,
}) {
  const scrollToTop = () => {
    tactileAudio.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#050504] pt-20 pb-14 px-6 sm:px-12 text-white/50 font-mono-luxury text-xs">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Top Newsletter / Concierge Sign-up Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0c0b09] border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <span className="text-[10px] text-[#c99a45] uppercase tracking-[0.25em] flex items-center gap-1.5 font-bold">
              <Sparkles size={12} /> The Solitary Dispatch
            </span>
            <h3 className="font-display-luxury text-xl sm:text-2xl text-[#fbf8f2]">
              Receive Private Allocation Notices
            </h3>
            <p className="font-serif-luxury text-xs text-[#9e9587]">
              We do not publish marketing emails. Only 4 seasonal telegrams per annum announcing single-batch loom cuttings.
            </p>
          </div>

          <div className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              placeholder="Enter patron email..."
              className="px-4 py-3 rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-white/30 text-xs font-mono-luxury tracking-wider focus:outline-none focus:border-[#c99a45] sm:w-72"
            />
            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                alert('Your coordinates have been registered with the Atelier Dispatch.');
              }}
              className="px-6 py-3 rounded-xl bg-[#c99a45] hover:bg-[#dfb86c] text-black font-mono-luxury text-xs font-bold uppercase tracking-widest transition-colors shrink-0"
            >
              Request Entry
            </button>
          </div>
        </div>

        {/* Main Footer Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo size="lg" subtitle="For the Odd Ones" textColor="text-[#f5f2eb]" />
            <p className="font-serif-luxury text-sm text-[#9e9587] leading-relaxed max-w-sm">
              Crafted not for mass consumption, but for sensory weight and timeless drape.
              Pure double-faced Biella cashmere, Kyoto unwashed raw Habotai silk, and wild Andean vicuña underfleece.
            </p>
            <div className="text-[11px] text-[#c99a45] flex items-center gap-2">
              <ShieldCheck size={14} />
              <span>Certified Traceable Italian &amp; Japanese Looms</span>
            </div>
          </div>

          {/* Sizing & Wardrobe */}
          <div className="space-y-3">
            <span className="text-white text-[11px] font-bold uppercase tracking-widest block">
              Commissions
            </span>
            <ul className="space-y-2 text-white/60">
              <li>
                <button
                  onClick={() => onNavigateCategory('all')}
                  className="hover:text-[#c99a45] transition-colors"
                >
                  All Commissions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCategory('specials')}
                  className="hover:text-[#c99a45] transition-colors"
                >
                  Odd Ones Specials (Hoodies)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCategory('originals')}
                  className="hover:text-[#c99a45] transition-colors"
                >
                  Odd Ones Originals
                </button>
              </li>
            </ul>
          </div>

          {/* Patron Services */}
          <div className="space-y-3">
            <span className="text-white text-[11px] font-bold uppercase tracking-widest block">
              Maison &amp; Services
            </span>
            <ul className="space-y-2 text-white/60">
              <li>
                <button
                  onClick={() => onNavigateView('maison')}
                  className="hover:text-[#c99a45] transition-colors uppercase tracking-wider"
                >
                  The Maison &amp; Lineage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('lookbook')}
                  className="hover:text-[#c99a45] transition-colors uppercase tracking-wider"
                >
                  Campaign Lookbook
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('tracking')}
                  className="hover:text-[#c99a45] transition-colors uppercase tracking-wider"
                >
                  Courier Flight Escort
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#c99a45] transition-colors uppercase tracking-wider"
                >
                  Patron Lounge &amp; Specs
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCard}
                  className="hover:text-[#c99a45] transition-colors uppercase tracking-wider"
                >
                  Black Titanium Card
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenVault}
                  className="hover:text-[#c99a45] transition-colors uppercase tracking-wider"
                >
                  The Solitary Vault
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenConcierge}
                  className="hover:text-[#c99a45] transition-colors uppercase tracking-wider"
                >
                  Travelling Tailor
                </button>
              </li>
            </ul>
          </div>

          {/* Private Escort & Tailor */}
          <div className="space-y-3">
            <span className="text-white text-[11px] font-bold uppercase tracking-widest block">
              Private Escort
            </span>
            <div className="space-y-2 text-white/60 text-[11px] font-serif-luxury">
              <p>
                <strong className="text-white font-mono-luxury text-xs">Residence Fitting:</strong>
                <br />
                Traveling Master Tailor Liaison
              </p>
              <p>
                <strong className="text-white font-mono-luxury text-xs">Courier Flight:</strong>
                <br />
                Hand-Carried Spanish Cedar Chest
              </p>
              <p>
                <strong className="text-white font-mono-luxury text-xs">Zero Public Stores:</strong>
                <br />
                Confidential Single Allocations
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-white/40">
          <div>
            ODD ON≡ © MMXXVI • STRICT SINGLE-ALLOCATION COUTURE • ALL RIGHTS RESERVED
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="text-[#c99a45] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Back to Top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
