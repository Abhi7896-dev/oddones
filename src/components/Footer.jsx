import React, { useState } from 'react';
import BrandLogo from './BrandLogo';
import { ShieldCheck, ArrowUp, Check } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Footer({
  onOpenCard,
  onOpenVault,
  onOpenConcierge,
  onNavigateCategory,
  onNavigateView,
  onReplayIntro,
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
    <footer className="relative z-10 border-t border-[#E6E5E2] bg-[#F7F7F5] pt-16 pb-12 px-6 sm:px-10 text-[#666662] font-mono-luxury text-xs">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Top Minimal Dispatch Banner */}
        <div className="p-7 sm:p-9 bg-white border border-[#D4D3CE] shadow-[0_6px_24px_rgba(17,17,17,0.04)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <span className="text-[10px] text-[#787873] uppercase tracking-[0.24em] block">
              The Solitary Dispatch
            </span>
            <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
              Receive Private Allocation Notices
            </h3>
            <p className="font-serif-luxury text-sm text-[#666662]">
              Only 4 seasonal dispatches per annum announcing single-batch loom cuttings.
            </p>
          </div>

          {dispatchSaved ? (
            <div className="px-5 py-3 bg-[#F7F7F5] border border-[#D4D3CE] text-[#111111] text-xs font-mono-luxury flex items-center gap-2">
              <Check size={14} className="text-[#111111]" />
              <span>Coordinates registered with the House Dispatch.</span>
            </div>
          ) : (
            <form onSubmit={handleDispatchSubmit} className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={dispatchEmail}
                onChange={(e) => setDispatchEmail(e.target.value)}
                placeholder="Enter email address..."
                required
                className="px-4 py-3 bg-[#F7F7F5] border border-[#D4D3CE] text-[#111111] placeholder:text-[#8A8A85] text-xs font-mono-luxury focus:outline-none focus:border-[#111111] sm:w-72"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-[11px] font-medium uppercase tracking-[0.2em] transition-colors shrink-0"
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
            <BrandLogo size="lg" variant="horizontal" subtitle="For the Odd Ones" tone="dark" textColor="text-[#111111]" />
            <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed max-w-sm">
              Crafted in India not for mass consumption, but for sensory weight and timeless drape.
              Pure double-faced Kashmiri pashmina, Varanasi raw silk, and extra-long staple Suvin cotton.
            </p>
            <div className="text-[11px] text-[#4A4A48] flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#111111]" />
              <span>Certified Traceable Indian Handlooms</span>
            </div>
          </div>

          {/* Commissions */}
          <div className="space-y-3">
            <span className="text-[#111111] text-[10.5px] font-semibold uppercase tracking-[0.2em] block">
              Commissions
            </span>
            <ul className="space-y-2.5 text-[#666662]">
              <li>
                <button
                  onClick={() => onNavigateCategory('all')}
                  className="hover:text-[#111111] transition-colors"
                >
                  All Commissions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCategory('specials')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Odd Ones Specials
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCategory('originals')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Odd Ones Originals
                </button>
              </li>
            </ul>
          </div>

          {/* Maison & Services */}
          <div className="space-y-3">
            <span className="text-[#111111] text-[10.5px] font-semibold uppercase tracking-[0.2em] block">
              Maison &amp; Services
            </span>
            <ul className="space-y-2.5 text-[#666662]">
              <li>
                <button
                  onClick={() => onNavigateView('maison')}
                  className="hover:text-[#111111] transition-colors"
                >
                  About &amp; Lineage
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('lookbook')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Campaign Lookbook
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('tracking')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Courier Flight Escort
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Patron Lounge
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCard}
                  className="hover:text-[#111111] transition-colors"
                >
                  Black Titanium Card
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenVault}
                  className="hover:text-[#111111] transition-colors"
                >
                  The Solitary Vault
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenConcierge}
                  className="hover:text-[#111111] transition-colors"
                >
                  Travelling Tailor
                </button>
              </li>
            </ul>
          </div>

          {/* Private Escort */}
          <div className="space-y-3">
            <span className="text-[#111111] text-[10.5px] font-semibold uppercase tracking-[0.2em] block">
              Private Escort
            </span>
            <div className="space-y-2.5 text-[#666662] text-xs font-serif-luxury">
              <p>
                <strong className="text-[#111111] font-mono-luxury text-[11px] font-medium">Residence Fitting:</strong>
                <br />
                Traveling Master Tailor Liaison
              </p>
              <p>
                <strong className="text-[#111111] font-mono-luxury text-[11px] font-medium">Courier Flight:</strong>
                <br />
                Hand-Carried Spanish Cedar Chest
              </p>
              <p>
                <strong className="text-[#111111] font-mono-luxury text-[11px] font-medium">Zero Public Stores:</strong>
                <br />
                Confidential Single Allocations
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-8 border-t border-[#E6E5E2] flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] text-[#787873]">
          <div>
            ODD ON≡ © MMXXVI · INDIA · ALL RIGHTS RESERVED
          </div>

          <div className="flex items-center gap-6">
            {onReplayIntro && (
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  onReplayIntro();
                }}
                className="hover:text-[#111111] transition-colors uppercase tracking-widest"
              >
                Replay Promo
              </button>
            )}

            <button
              onClick={() => {
                tactileAudio.playClick();
                onNavigateView('privacy');
              }}
              className="hover:text-[#111111] transition-colors uppercase tracking-widest"
            >
              Privacy Policy
            </button>

            <button
              onClick={scrollToTop}
              className="text-[#111111] hover:opacity-70 flex items-center gap-1.5 transition-opacity uppercase tracking-widest"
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
