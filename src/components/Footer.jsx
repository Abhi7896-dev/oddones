import React, { useState } from 'react';
import BrandLogo from './BrandLogo';
import { Sparkles, ShieldCheck, ArrowUp, Check } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Footer({
  onOpenCard,
  onOpenVault,
  onOpenConcierge,
  onNavigateCategory,
  onNavigateView,
}) {
  const [dispatchEmail, setDispatchEmail] = useState('');
  const [dispatchSaved, setDispatchSaved] = useState(false);

  const scrollToTop = () => {
    tactileAudio.playClick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDispatchSubmit = (e) => {
    e.preventDefault();
    if (!dispatchEmail.trim()) return;
    tactileAudio.playCardFlip();
    setDispatchSaved(true);
    setDispatchEmail('');
  };

  return (
    <footer className="border-t border-[#ddd6cb]/10 bg-[#050506] pt-20 pb-14 px-6 sm:px-12 text-[#8c867d] font-mono-luxury text-xs">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Top Newsletter / Concierge Sign-up Banner */}
        <div className="p-8 sm:p-10 rounded-2xl bg-[#0b0b0d] border border-[#ddd6cb]/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <span className="text-[10px] text-[#ddd6cb] uppercase tracking-[0.25em] flex items-center gap-1.5 font-bold">
              <Sparkles size={12} /> The Solitary Dispatch
            </span>
            <h3 className="font-display-luxury text-xl sm:text-2xl text-[#f2ede4]">
              Receive Private Allocation Notices
            </h3>
            <p className="font-serif-luxury text-xs text-[#9e978d]">
              We do not publish marketing emails. Only 4 seasonal telegrams per annum announcing single-batch loom cuttings.
            </p>
          </div>

          {dispatchSaved ? (
            <div className="px-5 py-3.5 rounded-xl bg-[#ddd6cb]/10 border border-[#ddd6cb]/30 text-[#f2ede4] text-xs font-mono-luxury flex items-center gap-2">
              <Check size={14} className="text-[#ddd6cb]" />
              <span>Coordinates registered with the Atelier Dispatch.</span>
            </div>
          ) : (
            <form onSubmit={handleDispatchSubmit} className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={dispatchEmail}
                onChange={(e) => setDispatchEmail(e.target.value)}
                placeholder="Enter patron email..."
                required
                className="px-4 py-3 rounded-xl bg-white/[0.03] border border-[#ddd6cb]/15 text-[#f2ede4] placeholder:text-[#7a756d] text-xs font-mono-luxury tracking-wider focus:outline-none focus:border-[#ddd6cb] sm:w-72"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-[#ddd6cb] hover:bg-[#f2ede4] text-[#060607] font-mono-luxury text-xs font-bold uppercase tracking-widest transition-colors shrink-0"
              >
                Request Entry
              </button>
            </form>
          )}
        </div>

        {/* Main Footer Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo size="lg" variant="horizontal" subtitle="For the Odd Ones" textColor="text-[#f2ede4]" />
            <p className="font-serif-luxury text-sm text-[#9e978d] leading-relaxed max-w-sm">
              Crafted not for mass consumption, but for sensory weight and timeless drape.
              Pure double-faced Biella cashmere, Kyoto unwashed raw Habotai silk, and wild Andean vicuña underfleece.
            </p>
            <div className="text-[11px] text-[#ddd6cb] flex items-center gap-2">
              <ShieldCheck size={14} />
              <span>Certified Traceable Italian &amp; Japanese Looms</span>
            </div>
          </div>

          {/* Sizing & Wardrobe */}
          <div className="space-y-3">
            <span className="text-[#f2ede4] text-[11px] font-bold uppercase tracking-widest block">
              Commissions
            </span>
            <ul className="space-y-2 text-[#8c867d]">
              <li>
                <button
                  onClick={() => onNavigateCategory('all')}
                  className="hover:text-[#f2ede4] transition-colors"
                >
                  All Commissions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCategory('specials')}
                  className="hover:text-[#f2ede4] transition-colors"
                >
                  Odd Ones Specials (Hoodies)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCategory('originals')}
                  className="hover:text-[#f2ede4] transition-colors"
                >
                  Odd Ones Originals
                </button>
              </li>
            </ul>
          </div>

          {/* Patron Services */}
          <div className="space-y-3">
            <span className="text-[#f2ede4] text-[11px] font-bold uppercase tracking-widest block">
              Maison &amp; Services
            </span>
            <ul className="space-y-2 text-[#8c867d]">
              <li>
                <button
                  onClick={() => onNavigateView('maison')}
                  className="hover:text-[#f2ede4] transition-colors uppercase tracking-wider"
                >
                  The Maison &amp; Lineage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('lookbook')}
                  className="hover:text-[#f2ede4] transition-colors uppercase tracking-wider"
                >
                  Campaign Lookbook
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('tracking')}
                  className="hover:text-[#f2ede4] transition-colors uppercase tracking-wider"
                >
                  Courier Flight Escort
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#f2ede4] transition-colors uppercase tracking-wider"
                >
                  Patron Lounge &amp; Specs
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCard}
                  className="hover:text-[#f2ede4] transition-colors uppercase tracking-wider"
                >
                  Black Titanium Card
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenVault}
                  className="hover:text-[#f2ede4] transition-colors uppercase tracking-wider"
                >
                  The Solitary Vault
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenConcierge}
                  className="hover:text-[#f2ede4] transition-colors uppercase tracking-wider"
                >
                  Travelling Tailor
                </button>
              </li>
            </ul>
          </div>

          {/* Private Escort & Tailor */}
          <div className="space-y-3">
            <span className="text-[#f2ede4] text-[11px] font-bold uppercase tracking-widest block">
              Private Escort
            </span>
            <div className="space-y-2 text-[#8c867d] text-[11px] font-serif-luxury">
              <p>
                <strong className="text-[#f2ede4] font-mono-luxury text-xs">Residence Fitting:</strong>
                <br />
                Traveling Master Tailor Liaison
              </p>
              <p>
                <strong className="text-[#f2ede4] font-mono-luxury text-xs">Courier Flight:</strong>
                <br />
                Hand-Carried Spanish Cedar Chest
              </p>
              <p>
                <strong className="text-[#f2ede4] font-mono-luxury text-xs">Zero Public Stores:</strong>
                <br />
                Confidential Single Allocations
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-[#ddd6cb]/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#7a756d]">
          <div>
            ODD ON≡ © MMXXVI • STRICT SINGLE-ALLOCATION COUTURE • ALL RIGHTS RESERVED
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="text-[#ddd6cb] hover:text-white flex items-center gap-1.5 transition-colors"
            >
              <span>Return to Top</span>
              <ArrowUp size={12} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
