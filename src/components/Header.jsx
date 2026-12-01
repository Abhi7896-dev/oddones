import React, { useState, useEffect } from 'react';
import {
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
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCurrencyDropdownOpen, setIsCurrencyDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Clear, intuitive navigation pillars in exact requested order
  const navItems = [
    { id: 'specials', label: 'Specials', view: 'collection', categoryId: 'specials' },
    { id: 'originals', label: 'Originals', view: 'collection', categoryId: 'originals' },
    { id: 'coming-soon', label: 'Coming Soon', view: 'coming-soon' },
    { id: 'lookbook', label: 'Lookbook', view: 'lookbook' },
    { id: 'about', label: 'About', view: 'maison' },
  ];

  const handleNavClick = (item) => {
    tactileAudio.playClick();
    setIsMobileMenuOpen(false);
    onNavigate?.(item.view, item.categoryId);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-xl border-b border-[#E6E5E2] py-3.5'
          : 'bg-white/85 backdrop-blur-md border-b border-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 flex items-center justify-between gap-4">
        {/* Mobile Menu Toggle */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
          className="lg:hidden text-[#4A4A48] hover:text-[#111111] p-1.5 transition-colors"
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
            tone="dark"
            textColor="text-[#111111] group-hover:opacity-75 transition-opacity duration-300"
          />
        </div>

        {/* Clean Center Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = item.categoryId
              ? activeView === 'collection' && activeCategory === item.categoryId
              : activeView === item.view;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item)}
                className={`group relative py-1.5 text-[10.5px] font-crest-luxury tracking-[0.28em] uppercase transition-colors duration-200 ${
                  isActive
                    ? 'text-[#111111] font-semibold'
                    : 'text-[#787873] hover:text-[#111111]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111] transition-transform duration-300 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-hover:opacity-40'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Utility Cluster */}
        <div className="flex items-center gap-1 sm:gap-2">
          {/* Currency Switcher */}
          <div className="relative hidden sm:block">
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsCurrencyDropdownOpen(!isCurrencyDropdownOpen);
              }}
              className="px-2.5 py-1.5 text-[10.5px] font-mono-luxury tracking-wider text-[#666662] hover:text-[#111111] flex items-center gap-1 transition-colors rounded-md hover:bg-[#F7F7F5]"
            >
              <span>{currency}</span>
              <ChevronDown size={11} />
            </button>

            {isCurrencyDropdownOpen && (
              <div className="absolute right-0 mt-2 w-28 rounded-lg bg-white border border-[#E6E5E2] shadow-[0_12px_32px_rgba(0,0,0,0.08)] py-1.5 z-50 animate-fadeIn">
                {Object.keys(CURRENCIES).map((cKey) => (
                  <button
                    key={cKey}
                    onClick={() => {
                      tactileAudio.playClick();
                      setCurrency(cKey);
                      setIsCurrencyDropdownOpen(false);
                    }}
                    className={`w-full px-3.5 py-1.5 text-[11px] font-mono-luxury flex items-center justify-between hover:bg-[#F7F7F5] transition-colors ${
                      currency === cKey ? 'text-[#111111] font-bold' : 'text-[#787873]'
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
            className="p-2 text-[#555552] hover:text-[#111111] transition-colors rounded-md hover:bg-[#F7F7F5]"
            title="Search Archive (Cmd + K)"
            aria-label="Search Archive"
          >
            <Search size={16} strokeWidth={1.75} />
          </button>

          {/* Courier Escort / Order Tracking */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onNavigate?.('tracking');
            }}
            className={`hidden md:flex p-2 transition-colors rounded-md hover:bg-[#F7F7F5] ${
              activeView === 'tracking' ? 'text-[#111111] bg-[#F7F7F5]' : 'text-[#555552] hover:text-[#111111]'
            }`}
            title="Order Tracking"
            aria-label="Order Tracking"
          >
            <Plane size={15} strokeWidth={1.75} />
          </button>

          {/* Patron Lounge */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onNavigate?.('account');
            }}
            className={`p-2 transition-colors rounded-md hover:bg-[#F7F7F5] ${
              activeView === 'account' ? 'text-[#111111] bg-[#F7F7F5]' : 'text-[#555552] hover:text-[#111111]'
            }`}
            title="Patron Account"
            aria-label="Patron Account"
          >
            <User size={16} strokeWidth={1.75} />
          </button>

          {/* Bag */}
          <button
            onClick={() => {
              tactileAudio.playClick();
              onOpenCart();
            }}
            className="relative p-2 text-[#555552] hover:text-[#111111] transition-colors rounded-md hover:bg-[#F7F7F5]"
            title="Shopping Bag"
            aria-label="Shopping Bag"
          >
            <ShoppingBag size={16} strokeWidth={1.75} />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 rounded-full bg-[#111111] text-white text-[8.5px] font-mono-luxury font-bold flex items-center justify-center">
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
            className={`hidden md:flex items-center gap-1.5 ml-1 px-3.5 py-1.5 text-[10px] font-mono-luxury tracking-[0.2em] uppercase transition-all duration-200 border ${
              isVaultUnlocked
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#D4D3CE] bg-white text-[#4A4A48] hover:text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Lock size={10} />
            <span>{isVaultUnlocked ? 'Vault' : 'Private'}</span>
          </button>
        </div>
      </div>

      {/* Minimal Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E6E5E2] px-6 py-6 space-y-5 animate-fadeIn shadow-[0_20px_40px_rgba(0,0,0,0.06)]">
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = item.categoryId
                ? activeView === 'collection' && activeCategory === item.categoryId
                : activeView === item.view;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`w-full text-left py-3 text-xs font-mono-luxury uppercase tracking-[0.22em] transition-colors flex items-center justify-between border-b border-[#F0EFEC] ${
                    isActive ? 'text-[#111111] font-semibold' : 'text-[#787873]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#111111]" />}
                </button>
              );
            })}
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsMobileMenuOpen(false);
                onNavigate?.('account');
              }}
              className="w-full text-left py-3 text-xs font-mono-luxury uppercase tracking-[0.22em] text-[#787873] border-b border-[#F0EFEC]"
            >
              Patron Lounge
            </button>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setIsMobileMenuOpen(false);
                onNavigate?.('tracking');
              }}
              className="w-full text-left py-3 text-xs font-mono-luxury uppercase tracking-[0.22em] text-[#787873]"
            >
              Order Tracking
            </button>
          </div>

          <div className="pt-3 border-t border-[#E6E5E2] flex items-center justify-between">
            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                setIsCardModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-[11px] font-mono-luxury text-[#111111] uppercase tracking-widest"
            >
              Titanium Pass
            </button>
            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                setIsVaultModalOpen(true);
                setIsMobileMenuOpen(false);
              }}
              className="text-[11px] font-mono-luxury text-[#666662] uppercase tracking-widest"
            >
              Private Vault
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
