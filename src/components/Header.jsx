import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, CreditCard, Shield, Lock, Sparkles } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import BrandLogo from './BrandLogo';

export default function Header({
  isVaultUnlocked,
  setIsVaultModalOpen,
  setIsCardModalOpen,
  onOpenConcierge,
  hasAllocationHold,
  onOpenHold,
}) {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudioToggle = () => {
    tactileAudio.playClick();
    const active = tactileAudio.toggleAmbient();
    setIsAudioActive(active);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ${
        isScrolled
          ? 'bg-[#080706]/92 backdrop-blur-2xl border-b border-white/[0.04] py-5 shadow-[0_15px_40px_rgba(0,0,0,0.8)]'
          : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 sm:px-14 flex items-center justify-between">
        {/* Brand Mark with Acoustic 3-line E */}
        <a
          href="#"
          onClick={() => tactileAudio.playClick()}
          className="group flex flex-col items-start cursor-pointer select-none"
        >
          <BrandLogo
            size="md"
            subtitle="For the Odd Ones"
            isAcoustic={isAudioActive}
            textColor="text-[#f5f2eb] group-hover:text-[#c99a45] transition-colors duration-500"
          />
        </a>

        {/* Minimal Luxury Navigation */}
        <div className="flex items-center gap-6 sm:gap-9 text-xs font-mono-luxury tracking-[0.22em] uppercase">
          {/* Atmosphere Audio */}
          <button
            onClick={handleAudioToggle}
            className={`flex items-center gap-2 p-1.5 rounded-full transition-colors ${
              isAudioActive ? 'text-[#c99a45]' : 'text-white/30 hover:text-white/70'
            }`}
            title="Toggle Tactile Atmosphere"
          >
            {isAudioActive ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Private Concierge */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onOpenConcierge();
            }}
            className="text-white/50 hover:text-[#f5f2eb] transition-colors hidden md:inline-block"
          >
            Private Concierge
          </button>

          {/* Patron Pass */}
          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              setIsCardModalOpen(true);
            }}
            className="flex items-center gap-2 text-white/60 hover:text-[#c99a45] transition-colors"
          >
            <CreditCard size={13} className="text-[#c99a45]" />
            <span className="hidden sm:inline">Patron Pass</span>
          </button>

          {/* The Vault */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              setIsVaultModalOpen(true);
            }}
            className={`flex items-center gap-2 transition-colors ${
              isVaultUnlocked
                ? 'text-emerald-400'
                : 'text-white/60 hover:text-[#c99a45]'
            }`}
          >
            {isVaultUnlocked ? (
              <>
                <Sparkles size={13} />
                <span className="hidden sm:inline">Vault Unlocked</span>
              </>
            ) : (
              <>
                <Lock size={12} />
                <span className="hidden sm:inline">The Vault</span>
              </>
            )}
          </button>

          {/* Active Hold Status */}
          {hasAllocationHold && (
            <button
              onClick={() => {
                tactileAudio.playClick();
                onOpenHold();
              }}
              className="px-3 py-1 rounded-full bg-[#c99a45]/15 border border-[#c99a45]/50 text-[#e8c77e] text-[10px] tracking-widest flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>Reserved</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
