import React, { useState } from 'react';
import { Palette } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export const ODD_THEMES = [
  {
    id: 'paper',
    label: 'WHITE',
    swatch: '#eeede8',
    ring: '#080808',
    accent: '#080808',
  },
  {
    id: 'obsidian',
    label: 'BLACK',
    swatch: '#0b0b0e',
    ring: '#f4f1ea',
    accent: '#f4f1ea',
  },
  {
    id: 'gold',
    label: 'GOLD',
    swatch: 'linear-gradient(135deg, #D4AF37 0%, #F2D675 50%, #B88E24 100%)',
    ring: '#D4AF37',
    accent: '#D4AF37',
  },
];

export default function ThemeSwitcher({ activeTheme, onChangeTheme }) {
  const [isOpen, setIsOpen] = useState(true);
  const current = ODD_THEMES.find((t) => t.id === activeTheme) || ODD_THEMES[0];

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex items-center gap-1.5 bg-[#0b0b0d]/90 backdrop-blur-xl text-[#f5f4ef] border border-white/15 px-2.5 py-2 shadow-[0_14px_38px_rgba(0,0,0,0.28)]">
      <button
        type="button"
        onClick={() => {
          tactileAudio.playClick();
          setIsOpen((prev) => !prev);
        }}
        className="flex items-center gap-1.5 px-1.5 py-1 text-[9px] font-mono-luxury tracking-[0.18em] uppercase text-[#f5f4ef] hover:opacity-80 transition-opacity cursor-pointer"
        title="Switch Visual Theme"
      >
        <Palette size={12} />
        <span className="hidden sm:inline">{current.label}</span>
      </button>

      {isOpen && (
        <div className="flex items-center gap-1.5 pl-1.5 border-l border-white/15">
          {ODD_THEMES.map((theme) => {
            const isActive = activeTheme === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                onClick={() => {
                  tactileAudio.playCardFlip();
                  onChangeTheme(theme.id);
                }}
                title={`${theme.label} Theme`}
                aria-label={`Switch to ${theme.label} theme`}
                className={`group relative flex items-center gap-1.5 px-2 py-1 text-[8.5px] font-mono-luxury tracking-[0.14em] uppercase transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white/15 text-white'
                    : 'text-[#a5a39c] hover:text-white hover:bg-white/5'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-white/30"
                  style={{ background: theme.swatch }}
                />
                <span className="hidden md:inline">{theme.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
