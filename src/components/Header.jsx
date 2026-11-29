import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Shield, CreditCard, ShoppingBag, Lock, Sparkles, ChevronDown } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function Header({
  isVaultUnlocked,
  setIsVaultModalOpen,
  setIsCardModalOpen,
  setIsWardrobeOpen,
  wardrobeCount,
  activeTier,
  patronName,
}) {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [secondsRemaining, setSecondsRemaining] = useState(45025);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 43200));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600).toString().padStart(2, '0');
    const m = Math.floor((secs % 3600) / 60).toString().padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
  };

  const handleAudioToggle = () => {
    tactileAudio.playClick();
    const active = tactileAudio.toggleAmbient();
    setIsAudioActive(active);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        isScrolled
          ? 'bg-[#070707]/90 backdrop-blur-md border-b border-white/[0.06] py-4'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Brand Mark */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            onClick={() => tactileAudio.playClick()}
            className="group flex flex-col items-start cursor-pointer"
          >
            <span className="font-display-luxury text-xl sm:text-2xl tracking-[0.35em] text-[#f4f2ed] group-hover:text-[#d4af37] transition-colors duration-500 font-semibold">
              ODD ONE
            </span>
            <span className="text-[9px] font-mono-luxury tracking-[0.4em] text-white/40 uppercase -mt-0.5 group-hover:text-white/70 transition-colors">
              Édition Limitée
            </span>
          </a>

          {/* Allocation Cycle Pill */}
          <div className="hidden lg:flex items-center gap-2 pl-6 border-l border-white/10 text-[10px] font-mono-luxury text-white/50">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37] animate-pulse"></span>
            <span className="tracking-widest uppercase">Cycle IV Closing In:</span>
            <span className="text-[#d4af37] font-semibold">{formatTime(secondsRemaining)}</span>
          </div>
        </div>

        {/* Center / Scarcity notice for mobile/tablet */}
        <div className="hidden md:flex lg:hidden items-center gap-2 text-[10px] font-mono-luxury text-white/40">
          <span>CYCLE IV • ALLOCATION ONLY</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Ambient Soundscape Toggle */}
          <button
            onClick={handleAudioToggle}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono-luxury transition-all duration-300 border ${
              isAudioActive
                ? 'border-[#d4af37]/60 text-[#d4af37] bg-[#d4af37]/10'
                : 'border-white/10 text-white/50 hover:text-white hover:border-white/30'
            }`}
            title="Toggle Tactile Ambient Atmosphere"
          >
            {isAudioActive ? (
              <>
                <Volume2 size={13} className="text-[#d4af37]" />
                <span className="hidden sm:inline">Tactile Audio [On]</span>
              </>
            ) : (
              <>
                <VolumeX size={13} />
                <span className="hidden sm:inline">Atmosphere</span>
              </>
            )}
          </button>

          {/* Odd One Black Card Trigger */}
          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              setIsCardModalOpen(true);
            }}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#d4af37]/70 hover:bg-[#d4af37]/10 text-white/80 hover:text-white text-[11px] font-mono-luxury transition-all duration-300 group"
          >
            <CreditCard size={13} className="text-[#d4af37] group-hover:rotate-12 transition-transform" />
            <span className="tracking-wider hidden sm:inline">Patron Card</span>
          </button>

          {/* The Vault (Exclusive Login / Gate) */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              setIsVaultModalOpen(true);
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-mono-luxury transition-all duration-300 ${
              isVaultUnlocked
                ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10'
                : 'border-white/20 text-white/90 bg-white/5 hover:border-[#d4af37] hover:text-[#d4af37]'
            }`}
          >
            {isVaultUnlocked ? (
              <>
                <Sparkles size={13} className="text-emerald-400" />
                <span className="hidden sm:inline">{patronName || 'Privé Member'}</span>
              </>
            ) : (
              <>
                <Lock size={12} className="text-white/60" />
                <span className="hidden sm:inline">The Vault</span>
              </>
            )}
          </button>

          {/* Private Wardrobe Capsule */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              setIsWardrobeOpen(true);
            }}
            className="relative flex items-center justify-center p-2 rounded-full border border-white/15 bg-white/[0.04] text-white hover:border-[#d4af37] transition-colors"
            title="Your Curated Wardrobe Allocations"
          >
            <ShoppingBag size={15} />
            {wardrobeCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#d4af37] text-black font-mono-luxury text-[9px] font-bold flex items-center justify-center shadow-lg">
                {wardrobeCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
