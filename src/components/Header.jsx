import React, { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Lock,
  ShoppingBag,
  Search,
  Menu,
  X,
  ChevronDown,
  User,
} from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import BrandLogo from './BrandLogo';
import { CURRENCIES } from '../data/garments';

export default function Header({
  activeView = 'home',
  onNavigate,
  isVaultUnlocked,
  setIsVaultModalOpen,
  setIsCardModalOpen,
  cartCount = 0,
  onOpenCart,
  onOpenSearch,
  currency = 'INR',
  setCurrency,
  activeCategory = 'all',
}) {
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleAudioToggle = () => {
    tactileAudio.playClick();
    const active = tactileAudio.toggleAmbient();
    setIsAudioActive(active);
  };

  // Strictly minimal 4-pillar navigation
  const navItems = [
    { id: 'specials', label: 'Specials', view: 'collection', categoryId: 'specials' },
    { id: 'originals', label: 'Originals', view: 'collection', categoryId: 'originals' },
    { id: 'lookbook', label: 'Lookbook', view: 'lookbook' },
    { id: 'maison', label: 'Maison', view: 'maison' },
  ];

  const handleNavClick = (item) => {
    tactileAudio.playClick();
    setIsMobileMenuOpen(false);
    onNavigate?.(item.view, item.categoryId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled
          ? 'bg-[#090807]/80 backdrop-blur-2xl border-b border-white/[0.06] py-4 shadow-[0_20px_50px_rgba(0,0,0,0.7)]'
          : 'bg-gradient-to-b from-[#090807]/85 via-[#090807]/40 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
          className="lg:hidden text-white/70 hover:text-white p-1.5 transition-colors"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Brand Emblem */}
        <div
          onClick={() => {
            tactileAudio.playClick();
            onNavigate?.('home', 'all');
          }}
          className="group flex flex-col items-start cursor-pointer select-none"
        >
          <BrandLogo
            size="md"
            subtitle="For the Odd Ones"
            isAcoustic={isAudioActive}
            textColor="text-[#f5f2eb] group-hover:text-[#c99a45] transition-colors duration-500"
          />
        </div>

        {/* Minimal 4-Link Center Navigation */}
        <nav className="hidden lg:flex items-center gap-10 text-[11px] font-mono-luxury tracking-[0.25em] uppercase">
          {navItems.map((item) => {
            const isActive = item.categoryId
              ? activeView === 'collection' && activeCategory === item.categoryId
              : activeView === item.view;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`relative py-1.5 transition-all duration-500 ${
                  isActive
                    ? 'text-[#e8c77e] font-semibold'
                    : 'text-[#9e9485] hover:text-[#fbf8f2]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute -bottom-0.5 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#c99a45] to-transparent transition-all duration-500 ${
                    isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Discreet Right Utility Cluster */}
        <div className="flex items-center gap-2 sm:gap-3.5">
          {/* Minimal Currency Switcher */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen);
              }}
              className="px-2 py-1 text-[10.5px] font-mono-luxury tracking-widest text-[#9e9485] hover:text-[#c99a45] flex items-center gap-1 transition-colors"
            >
              <span>{currency}</span>
              <ChevronDown size={10} />
            </button>

            {isCurrencyDropdownOpen && (
              <div className="absolute right-0 mt-3 w-28 rounded-xl bg-[#12100d]/95 backdrop-blur-2xl border border-white/10 shadow-2xl py-1.5 z-50 animate-fadeIn">
                {Object.keys(CURRENCIES).map((cKey) => (
                  <button
                    key={cKey}
                    onClick={() => {
                      tactileAudio.playClick();
                      setCurrency(cKey);
                      setIsCurrencyDropdownOpen(false);
                    }}
                    className={`w-full px-3.5 py-1.5 text-[11px] font-mono-luxury flex items-center justify-between hover:bg-white/5 transition-colors ${
                      currency === cKey ? 'text-[#c99a45] font-bold' : 'text-white/70'
                    }`}
                  >
                    <span>{cKey}</span>
                    <span>{CURRENCIES[cKey].symbol}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onOpenSearch();
            }}
            className="p-2 text-white/60 hover:text-[#c99a45] transition-colors"
            title="Search Archive (Cmd + K)"
          >
            <Search size={16} />
          </button>

          {/* Chamber Acoustics */}
          <button
            onClick={handleAudioToggle}
            className={`p-2 transition-all rounded-full ${
              isAudioActive
                ? 'text-[#c99a45] bg-[#c99a45]/10'
                : 'text-white/40 hover:text-white/80'
            }`}
            title={isAudioActive ? 'Mute Acoustics' : 'Chamber Acoustics'}
          >
            {isAudioActive ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Patron Lounge */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onNavigate?.('account');
            }}
            className={`p-2 transition-colors ${
              activeView === 'account'
                ? 'text-[#c99a45]'
                : 'text-white/60 hover:text-[#c99a45]'
            }`}
            title="Patron Lounge"
          >
            <User size={16} />
          </button>

          {/* Bag */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onOpenCart();
            }}
            className="relative p-2 text-white/60 hover:text-[#c99a45] transition-colors"
            title="Atelier Bag"
          >
            <ShoppingBag size={16} />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#c99a45] text-black text-[8.5px] font-mono-luxury font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Vault Key Pill */}
          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              setIsVaultModalOpen(true);
            }}
            className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-mono-luxury tracking-[0.2em] uppercase transition-all duration-300 ${
              isVaultUnlocked
                ? 'border border-[#c99a45]/50 bg-[#c99a45]/10 text-[#e8c77e]'
                : 'border border-white/10 bg-white/[0.02] text-white/55 hover:text-white hover:border-white/25'
            }`}
          >
            <Lock size={10} className={isVaultUnlocked ? 'text-[#c99a45]' : ''} />
            <span>{isVaultUnlocked ? 'Vault' : 'Privé'}</span>
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0b0a09]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 space-y-6 animate-fadeIn">
          <div className="space-y-3">
            {navItems.map((item) => {
              const isActive = item.categoryId
                ? activeView === 'collection' && activeCategory === item.categoryId
                : activeView === item.view;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left py-2 text-xs font-mono-luxury uppercase tracking-[0.25em] transition-colors ${
                    isActive ? 'text-[#c99a45] font-bold' : 'text-white/70'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsMobileMenuOpen(false);
                onNavigate?.('account');
              }}
              className="w-full text-left py-2 text-xs font-mono-luxury uppercase tracking-[0.25em] text-white/70"
            >
              Patron Lounge
            </button>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsMobileMenuOpen(false);
                onNavigate?.('tracking');
              }}
              className="w-full text-left py-2 text-xs font-mono-luxury uppercase tracking-[0.25em] text-white/70"
            >
              Courier Escort
            </button>
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                setIsCardModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-[11px] font-mono-luxury text-[#c99a45] uppercase tracking-widest"
            >
              Titanium Pass
            </button>
            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                setIsVaultModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-[11px] font-mono-luxury text-white/70 uppercase tracking-widest"
            >
              Privé Vault
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
