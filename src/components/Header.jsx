import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, CreditCard, ShoppingBag, Lock, Sparkles } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import BrandLogo from './BrandLogo';

export default function Header({
  isVaultUnlocked,
  setIsVaultModalOpen,
  setIsCardModalOpen,
  setIsWardrobeOpen,
  wardrobeCount,
  patronName,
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
          ? 'bg-[#090807]/90 backdrop-blur-xl border-b border-white/[0.04] py-5'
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

        {/* Minimal Actions */}
        <div className="flex items-center gap-5 sm:gap-7">
          {/* Subtle Atmosphere Audio */}
          <button
            onClick={handleAudioToggle}
            className={`p-2 rounded-full transition-all duration-300 ${
              isAudioActive
                ? 'text-[#c99a45] bg-[#c99a45]/10'
                : 'text-white/30 hover:text-white/70'
            }`}
            title="Toggle Atmosphere Sound"
          >
            {isAudioActive ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Patron Pass */}
          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              setIsCardModalOpen(true);
            }}
            className="flex items-center gap-2 text-xs font-mono-luxury tracking-[0.2em] uppercase text-white/60 hover:text-white transition-colors"
          >
            <CreditCard size={13} className="text-[#c99a45]" />
            <span className="hidden sm:inline">Pass</span>
          </button>

          {/* The Vault */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              setIsVaultModalOpen(true);
            }}
            className={`flex items-center gap-2 text-xs font-mono-luxury tracking-[0.2em] uppercase transition-colors ${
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

          {/* Wardrobe */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              setIsWardrobeOpen(true);
            }}
            className="relative text-white/70 hover:text-white transition-colors p-1"
            title="Curated Wardrobe"
          >
            <ShoppingBag size={16} />
            {wardrobeCount > 0 && (
              <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-[#c99a45] text-black font-mono-luxury text-[8px] font-bold flex items-center justify-center">
                {wardrobeCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
