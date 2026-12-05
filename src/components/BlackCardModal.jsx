import React, { useState, useRef } from 'react';
import { X, RotateCw, Check } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { PATRON_TIERS } from '../data/garments';
import BrandLogo from './BrandLogo';

export default function BlackCardModal({
  isOpen,
  onClose,
  patronName,
  setPatronName,
  authUser,
  activeTier,
  setActiveTier,
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  if (!isOpen) return null;

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const handleFlip = () => {
    tactileAudio.playCardFlip();
    setIsFlipped(!isFlipped);
  };

  const handleTierChange = (tierKey) => {
    tactileAudio.playClick();
    setActiveTier(tierKey);
  };

  const currentTierData = PATRON_TIERS[activeTier] || PATRON_TIERS.PRIVE;
  const rotateX = mousePos.y * -16;
  const rotateY = mousePos.x * 20;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/25 backdrop-blur-sm transition-all overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white border border-[#E6E5E2] p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.12)] my-8">
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 text-[#666662] hover:text-[#111111] transition-colors"
        >
          <X size={16} />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-8 space-y-1.5">
          <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#787873] block">
            Personalized Member Pass
          </span>
          <h3 className="font-display-luxury text-2xl sm:text-3xl font-normal uppercase tracking-wider text-[#111111]">
            The Odd One Titanium Pass
          </h3>
          <p className="font-serif-luxury text-sm italic text-[#666662] max-w-md mx-auto">
            Early access to upcoming drops, custom sizing help, and priority doorstep delivery.
          </p>
        </div>

        {/* 3D Interactive Card Canvas */}
        <div
          className="flex flex-col items-center justify-center py-2 cursor-pointer select-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleFlip}
        >
          <div
            ref={cardRef}
            className="w-full max-w-md aspect-[1.586/1] rounded-2xl relative transition-transform duration-200 ease-out shadow-[0_20px_50px_rgba(0,0,0,0.22)] border border-[#2a2723] overflow-hidden"
            style={{
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY + (isFlipped ? 180 : 0)}deg)`,
              transformStyle: 'preserve-3d',
              background:
                activeTier === 'SOVEREIGN'
                  ? 'radial-gradient(circle at 50% 0%, #2a241c 0%, #14120f 65%, #0a0908 100%)'
                  : 'radial-gradient(circle at 50% 0%, #22201d 0%, #141311 65%, #0b0b0a 100%)',
            }}
          >
            {/* Front of Card */}
            <div
              className={`absolute inset-0 p-6 sm:p-8 flex flex-col justify-between ${
                isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <BrandLogo size="card" subtitle="For the Odd Ones" tone="light" textColor="text-[#f2ede4]" />
                  <span className="font-mono-luxury text-[8px] uppercase tracking-[0.38em] text-[#ddd6cb] block mt-0.5">
                    {currentTierData.name}
                  </span>
                </div>

                <div className="w-11 h-8 rounded bg-gradient-to-tr from-amber-200 via-[#ddd6cb] to-amber-600 border border-yellow-200/40 p-1 flex flex-col justify-between">
                  <div className="w-full h-0.5 bg-black/25" />
                  <div className="w-full h-0.5 bg-black/25" />
                  <div className="w-full h-0.5 bg-black/25" />
                </div>
              </div>

              <div className="my-auto py-2">
                <span className="font-mono-luxury text-sm sm:text-base tracking-[0.35em] text-[#f2ede4] font-medium block">
                  {authUser ? `ID · ${authUser.id.slice(0, 8).toUpperCase()}` : 'THE ODD PASS'}
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#9e9382]">
                    STATUS: ALLOCATED ACTIVE
                  </span>
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-white/10 pt-3">
                <div>
                  <span className="font-mono-luxury text-[7px] uppercase tracking-[0.3em] text-[#8c867d] block">
                    CARDHOLDER
                  </span>
                  <span className="font-serif-luxury text-sm sm:text-base text-[#f2ede4] tracking-widest uppercase font-medium">
                    {patronName || authUser?.email || 'ODD ONE MEMBER'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-mono-luxury text-[7px] uppercase tracking-[0.3em] text-[#8c867d] block">
                    CYCLE LIMIT
                  </span>
                  <span className="font-mono-luxury text-[10px] text-[#f2ede4] tracking-widest font-semibold">
                    CYCLE IV / PERPETUAL
                  </span>
                </div>
              </div>
            </div>

            {/* Back of Card */}
            <div
              className={`absolute inset-0 p-6 sm:p-8 flex flex-col justify-between ${
                isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              style={{ transform: 'rotateY(180deg)' }}
            >
              <div className="w-full h-10 bg-[#060607] border-y border-white/10 -mx-6 sm:-mx-8 px-6 flex items-center">
                <span className="font-mono-luxury text-[8px] text-[#8c867d] tracking-[0.35em] uppercase">
                  CRYPTOGRAPHIC LOOM RECORD · ODD-ONE-HOODED
                </span>
              </div>

              <div className="bg-[#f2ede4] rounded px-4 py-2 flex items-center justify-between text-[#060607]">
                <span className="font-serif-luxury italic text-sm tracking-wide">
                  {patronName || authUser?.email || 'ODD ONE Member'}
                </span>
                <span className="font-mono-luxury text-[10px] font-bold tracking-widest">
                  {authUser ? `REF ${authUser.id.slice(0, 4).toUpperCase()}` : 'PASS'}
                </span>
              </div>

              <div className="text-[9px] font-mono-luxury text-[#9e9382] space-y-1">
                <p>ODD ON≡ PRIVATE CONCIERGE</p>
                <p>
                  {authUser
                    ? `MEMBER ID: ${authUser.id.slice(0, 12).toUpperCase()}`
                    : 'SIGN IN TO LINK YOUR MEMBER PASS'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-[11px] font-mono-luxury text-[#787873]">
            <RotateCw size={12} />
            <span>Click card to flip · Move cursor to tilt</span>
          </div>
        </div>

        {/* Personalization & Tier Controls */}
        <div className="mt-6 pt-6 border-t border-[#E6E5E2] space-y-5">
          <div>
            <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873] mb-2">
              Your Name on Card
            </label>
            <input
              type="text"
              value={patronName}
              onChange={(e) => setPatronName(e.target.value)}
              placeholder="Enter Your Name"
              className="w-full bg-[#F7F7F5] border border-[#D4D3CE] px-4 py-2.5 text-sm font-serif-luxury text-[#111111] focus:outline-none focus:border-[#111111]"
            />
          </div>

          <div>
            <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873] mb-2">
              Membership Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {Object.keys(PATRON_TIERS).map((key) => {
                const tier = PATRON_TIERS[key];
                const isSelected = activeTier === key;
                return (
                  <button
                    key={key}
                    onClick={() => handleTierChange(key)}
                    className={`p-3 border text-left transition-colors ${
                      isSelected
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#E6E5E2] bg-[#F7F7F5] text-[#111111] hover:border-[#111111]/40'
                    }`}
                  >
                    <span className="font-display-luxury text-xs block font-medium">
                      {tier.name}
                    </span>
                    <span className={`font-mono-luxury text-[9px] block mt-0.5 ${isSelected ? 'text-white/75' : 'text-[#787873]'}`}>
                      {tier.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#F7F7F5] border border-[#E6E5E2] p-4">
            <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#111111] block mb-2">
              {currentTierData.name} Privileges
            </span>
            <ul className="space-y-1.5">
              {currentTierData.privileges.map((priv, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-serif-luxury text-[#4A4A48]">
                  <Check size={12} className="text-[#111111] shrink-0" />
                  <span>{priv}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
