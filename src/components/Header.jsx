import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Shield, CreditCard, ShoppingBag, Lock, Sparkles, ChevronDown } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import BrandLogo from './BrandLogo';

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
          ? 'bg-[#12100e]/90 backdrop-blur-xl border-b border-[#2d2720]/80 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-4'
          : 'bg-transparent py-7'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 flex items-center justify-between">
        {/* Brand Mark with Acoustic 3-Line 'E' */}
        <div className="flex items-center gap-6">
          <a
            href="#"
            onClick={() => tactileAudio.playClick()}
            className="group flex flex-col items-start cursor-pointer hover:text-[#c99a45] transition-colors duration-500"
          >
            <BrandLogo
              size="md"
              subtitle="For the Odd Ones"
              isAcoustic={isAudioActive}
              textColor="text-[#f5f2eb] group-hover:text-[#c99a45] transition-colors duration-500"
            />
          </a>

          {/* Allocation Cycle Pill */}
          <div className="hidden lg:flex items-center gap-2 pl-6 border-l border-[#2e2820] text-[10px] font-mono-luxury text-[#9e9484]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c99a45] animate-pulse"></span>
            <span className="tracking-widest uppercase">Cycle IV Closing In:</span>
            <span className="text-[#c99a45] font-semibold">{formatTime(secondsRemaining)}</span>
          </div>
        </div>

        {/* Center / Scarcity notice for mobile/tablet */}
        <div className="hidden md:flex lg:hidden items-center gap-2 text-[10px] font-mono-luxury text-[#8a8174]">
          <span>CYCLE IV • ALLOCATION ONLY</span>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Ambient Soundscape Toggle */}
          <button
            onClick={handleAudioToggle}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono-luxury transition-all duration-300 border ${
              isAudioActive
                ? 'border-[#c99a45]/80 text-[#c99a45] bg-[#c99a45]/10 shadow-[0_0_15px_rgba(201,154,69,0.2)]'
                : 'border-[#2e2821] bg-[#171411]/60 text-[#a39a8c] hover:text-white hover:border-[#4d4437]'
            }`}
            title="Toggle Tactile Ambient Atmosphere"
          >
            {isAudioActive ? (
              <>
                <Volume2 size={13} className="text-[#c99a45]" />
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
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#383127] bg-[#1a1714]/80 hover:border-[#c99a45]/80 hover:bg-[#c99a45]/10 text-[#dcd5c9] hover:text-white text-[11px] font-mono-luxury transition-all duration-300 group shadow-sm"
          >
            <CreditCard size={13} className="text-[#c99a45] group-hover:rotate-12 transition-transform" />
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
                ? 'border-emerald-500/40 text-emerald-400 bg-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.15)]'
                : 'border-[#3a3227] text-[#ece5d8] bg-[#1b1814]/80 hover:border-[#c99a45] hover:text-[#c99a45]'
            }`}
          >
            {isVaultUnlocked ? (
              <>
                <Sparkles size={13} className="text-emerald-400" />
                <span className="hidden sm:inline">{patronName || 'Privé Member'}</span>
              </>
            ) : (
              <>
                <Lock size={12} className="text-[#998f80]" />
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
            className="relative flex items-center justify-center p-2 rounded-full border border-[#383127] bg-[#1a1714]/80 text-[#ece5d8] hover:border-[#c99a45] transition-colors"
            title="Your Curated Wardrobe Allocations"
          >
            <ShoppingBag size={15} />
            {wardrobeCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#c99a45] text-black font-mono-luxury text-[9px] font-bold flex items-center justify-center shadow-lg">
                {wardrobeCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
