import React, { useState } from 'react';
import BrandLogo from './BrandLogo';
import { ShieldCheck, ArrowUp, Check } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Footer({
  siteSettings,
  onOpenCard,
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
    <footer className="odd-footer relative z-10 border-t border-[#E3DDD5] bg-[#EFECE6] pt-16 pb-12 px-6 sm:px-10 text-[#666662] font-mono-luxury text-xs">
      <div className="max-w-7xl mx-auto space-y-14">
        {/* Top Newsletter Banner */}
        <div className="odd-newsletter-box p-7 sm:p-9 bg-[#FAF8F4] border border-[#DCD5CC] shadow-[0_6px_24px_rgba(17,17,17,0.04)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5 max-w-md">
            <span className="text-[10.5px] font-sans font-semibold text-[#666662] uppercase tracking-[0.22em] block">
              Newsletter
            </span>
            <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
              Subscribe Now
            </h3>
            <p className="text-xs sm:text-sm text-[#4A4A48]">
              Be the first to know about new releases, limited drops, and private previews.
            </p>
          </div>

          {dispatchSaved ? (
            <div className="odd-newsletter-input px-5 py-3 bg-[#F7F7F5] border border-[#D4D3CE] text-[#111111] text-xs font-sans flex items-center gap-2">
              <Check size={14} className="text-[#111111]" />
              <span>You&apos;re subscribed. We&apos;ll notify you of upcoming releases.</span>
            </div>
          ) : (
            <form onSubmit={handleDispatchSubmit} className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                value={dispatchEmail}
                onChange={(e) => setDispatchEmail(e.target.value)}
                placeholder="Enter your email..."
                required
                className="odd-newsletter-input px-4 py-3 bg-[#F7F7F5] border border-[#D4D3CE] text-[#111111] placeholder:text-[#8A8A85] text-xs font-sans focus:outline-none focus:border-[#111111] sm:w-72"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-sans text-[11px] font-medium uppercase tracking-[0.18em] transition-colors shrink-0"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        {/* Main Footer Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand Col */}
          <div className="md:col-span-2 space-y-4">
            <BrandLogo size="lg" variant="horizontal" subtitle="For the Odd Ones" tone="dark" textColor="text-[#111111]" />
            <p className="text-xs sm:text-sm text-[#4A4A48] leading-relaxed max-w-sm">
              {siteSettings?.footerTagline ||
                'Designed in India for everyday weight, clean cuts, and lasting comfort. Heavyweight combed cotton, brushed fleece, and natural weaves.'}
            </p>
            <div className="text-[11px] text-[#4A4A48] flex items-center gap-2">
              <ShieldCheck size={14} className="text-[#111111]" />
              <span>
                {siteSettings?.footerRegions ||
                  'Our services across US, UK, India, Ireland, Sweden, Switzerland — and adding more'}
              </span>
            </div>
          </div>

          {/* Collections (Matches Top Navbar) */}
          <div className="space-y-3">
            <span className="text-[#111111] text-[10.5px] font-semibold uppercase tracking-[0.2em] block">
              Collections
            </span>
            <ul className="space-y-2.5 text-[#4A4A48] font-sans text-xs">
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
              <li>
                <button
                  onClick={() => onNavigateView('coming-soon')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Coming Soon
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('maison')}
                  className="hover:text-[#111111] transition-colors"
                >
                  About ODD ON≡
                </button>
              </li>
            </ul>
          </div>

          {/* Patron Services */}
          <div className="space-y-3">
            <span className="text-[#111111] text-[10.5px] font-semibold uppercase tracking-[0.2em] block">
              Member Services
            </span>
            <ul className="space-y-2.5 text-[#4A4A48] font-sans text-xs">
              <li>
                <button
                  onClick={() => onNavigateView('account')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Account &amp; Measurements
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateView('tracking')}
                  className="hover:text-[#111111] transition-colors"
                >
                  Order Tracking
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenCard}
                  className="hover:text-[#111111] transition-colors"
                >
                  The Odd Pass
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenConcierge}
                  className="hover:text-[#111111] transition-colors"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Craft & Standards */}
          <div className="space-y-3">
            <span className="text-[#111111] text-[10.5px] font-semibold uppercase tracking-[0.2em] block">
              Craft &amp; Standards
            </span>
            <div className="space-y-3 text-[#4A4A48] text-xs font-sans leading-relaxed">
              <p>
                <strong className="text-[#111111] font-medium block">Materials</strong>
                Heavyweight Combed Cotton &amp; Natural Weaves
              </p>
              <p>
                <strong className="text-[#111111] font-medium block">Production</strong>
                Small-Batch Limited Runs
              </p>
              <p>
                <strong className="text-[#111111] font-medium block">Client Care</strong>
                Insured Delivery &amp; Complimentary Alterations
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
            <button
              onClick={() => {
                tactileAudio.playClick();
                onNavigateView('privacy');
              }}
              className="hover:text-[#111111] transition-colors uppercase tracking-widest"
            >
              Privacy &amp; Terms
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
