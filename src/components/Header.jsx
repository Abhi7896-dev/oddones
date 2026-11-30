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
  Plane,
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

  // Intuitive 5-pillar navigation for effortless browsing
  const navItems = [
    { id: 'all', label: 'Archive', view: 'collection', categoryId: 'all' },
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
          ? 'bg-[#060607]/88 backdrop-blur-2xl border-b border-[#ddd6cb]/10 py-3.5 shadow-[0_20px_50px_rgba(0,0,0,0.8)]'
          : 'bg-gradient-to-b from-[#060607]/90 via-[#060607]/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
          className="lg:hidden text-[#b5aea3] hover:text-[#f2ede4] p-1.5 transition-colors"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* Brand Crest & Wordmark */}
        <div
          onClick={() => {
            tactileAudio.playClick();
            onNavigate?.('home', 'all');
          }}
          className="group flex items-center cursor-pointer select-none"
        >
          <BrandLogo
            size="md"
            variant="horizontal"
            isAcoustic={isAudioActive}
            textColor="text-[#f2ede4] group-hover:text-[#ddd6cb] transition-colors duration-500"
          />
        </div>

        {/* Clean Center Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = item.categoryId
              ? activeView === 'collection' && activeCategory === item.categoryId
              : activeView === item.view;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`group relative py-1.5 text-[10.5px] font-mono-luxury tracking-[0.26em] uppercase transition-colors duration-300 ${
                  isActive
                    ? 'text-[#f2ede4] font-bold'
                    : 'text-[#8c867d] hover:text-[#ddd6cb]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-px bg-[#ddd6cb] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-50'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Utility Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Currency Switcher */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen);
              }}
              className="px-2.5 py-1.5 text-[10px] font-mono-luxury tracking-widest text-[#9e978d] hover:text-[#f2ede4] flex items-center gap-1 transition-colors rounded-lg hover:bg-white/[0.03]"
            >
              <span>{currency}</span>
              <ChevronDown size={10} />
            </button>

            {isCurrencyDropdownOpen && (
              <div className="absolute right-0 mt-3 w-28 rounded-xl bg-[#0e0e11]/95 backdrop-blur-2xl border border-[#ddd6cb]/15 shadow-2xl py-1.5 z-50 animate-fadeIn">
                {Object.keys(CURRENCIES).map((cKey) => (
                  <button
                    key={cKey}
                    onClick={() => {
                      tactileAudio.playClick();
                      setCurrency(cKey);
                      setIsCurrencyDropdownOpen(false);
                    }}
                    className={`w-full px-3.5 py-1.5 text-[11px] font-mono-luxury flex items-center justify-between hover:bg-white/5 transition-colors ${
                      currency === cKey ? 'text-[#f2ede4] font-bold' : 'text-[#8c867d]'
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
            className="p-2 text-[#9e978d] hover:text-[#f2ede4] transition-colors rounded-lg hover:bg-white/[0.03]"
            title="Search Archive (Cmd + K)"
          >
            <Search size={16} />
          </button>

          {/* Chamber Acoustics */}
          <button
            onClick={handleAudioToggle}
            className={`hidden sm:flex p-2 transition-all rounded-lg ${
              isAudioActive
                ? 'text-[#f2ede4] bg-[#ddd6cb]/10'
                : 'text-[#7a756d] hover:text-[#ddd6cb] hover:bg-white/[0.03]'
            }`}
            title={isAudioActive ? 'Mute Acoustics' : 'Chamber Acoustics'}
          >
            {isAudioActive ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Courier Escort / Order Tracking */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onNavigate?.('tracking');
            }}
            className={`hidden md:flex p-2 transition-colors rounded-lg hover:bg-white/[0.03] ${
              activeView === 'tracking' ? 'text-[#f2ede4]' : 'text-[#9e978d] hover:text-[#f2ede4]'
            }`}
            title="Courier Escort & Order Tracking"
          >
            <Plane size={15} />
          </button>

          {/* Patron Lounge */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onNavigate?.('account');
            }}
            className={`p-2 transition-colors rounded-lg hover:bg-white/[0.03] ${
              activeView === 'account' ? 'text-[#f2ede4]' : 'text-[#9e978d] hover:text-[#f2ede4]'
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
            className="relative p-2 text-[#9e978d] hover:text-[#f2ede4] transition-colors rounded-lg hover:bg-white/[0.03]"
            title="Atelier Bag"
          >
            <ShoppingBag size={16} />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#ddd6cb] text-[#060607] text-[8.5px] font-mono-luxury font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

          {/* Vault Key */}
          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              setIsVaultModalOpen(true);
            }}
            className={`hidden md:flex items-center gap-1.5 px-3.5 py-1.5 text-[10px] font-mono-luxury tracking-[0.22em] uppercase transition-all duration-300 border ${
              isVaultUnlocked
                ? 'border-[#ddd6cb]/60 bg-[#ddd6cb]/15 text-[#f2ede4]'
                : 'border-[#ddd6cb]/15 bg-white/[0.02] text-[#b5aea3] hover:text-[#f2ede4] hover:border-[#ddd6cb]/40'
            }`}
          >
            <Lock size={10} className={isVaultUnlocked ? 'text-[#f2ede4]' : ''} />
            <span>{isVaultUnlocked ? 'Vault' : 'Privé'}</span>
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0a0c]/98 backdrop-blur-2xl border-b border-[#ddd6cb]/10 px-6 py-7 space-y-6 animate-fadeIn">
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = item.categoryId
                ? activeView === 'collection' && activeCategory === item.categoryId
                : activeView === item.view;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left py-2.5 text-xs font-mono-luxury uppercase tracking-[0.25em] transition-colors flex items-center justify-between border-b border-white/[0.04] ${
                    isActive ? 'text-[#f2ede4] font-bold' : 'text-[#8c867d]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#ddd6cb]" />}
                </button>
              );
            })}
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsMobileMenuOpen(false);
                onNavigate?.('account');
              }}
              className="w-full text-left py-2.5 text-xs font-mono-luxury uppercase tracking-[0.25em] text-[#8c867d] border-b border-white/[0.04]"
            >
              Patron Lounge
            </button>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsMobileMenuOpen(false);
                onNavigate?.('tracking');
              }}
              className="w-full text-left py-2.5 text-xs font-mono-luxury uppercase tracking-[0.25em] text-[#8c867d]"
            >
              Courier Escort
            </button>
          </div>

          <div className="pt-3 border-t border-[#ddd6cb]/10 flex items-center justify-between">
            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                setIsCardModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-[11px] font-mono-luxury text-[#ddd6cb] uppercase tracking-widest"
            >
              Titanium Pass
            </button>
            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                setIsVaultModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-[11px] font-mono-luxury text-[#9e978d] uppercase tracking-widest"
            >
              Privé Vault
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
