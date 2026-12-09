import React, { useState, useRef } from 'react';
import { X, RotateCw, Check, Lock } from 'lucide-react';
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
            {authUser ? 'Verified Patron Pass' : 'By Invitation Only'}
          </span>
          <h3 className="font-display-luxury text-2xl sm:text-3xl font-normal uppercase tracking-wider text-[#111111]">
            The Odd One Titanium Pass
          </h3>
          <p className="font-serif-luxury text-sm italic text-[#666662] max-w-md mx-auto">
            Reserved exclusively for selected Odd People — never sold, never requested.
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
                  <span className={`w-1.5 h-1.5 rounded-full ${authUser ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#9e9382]">
                    {authUser ? 'STATUS: VERIFIED MEMBER' : 'STATUS: SELECTED ODD PEOPLE ONLY'}
                  </span>
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-white/10 pt-3">
                <div>
                  <span className="font-mono-luxury text-[7px] uppercase tracking-[0.3em] text-[#8c867d] block">
                    CARDHOLDER
                  </span>
                  <span className="font-serif-luxury text-sm sm:text-base text-[#f2ede4] tracking-widest uppercase font-medium">
                    {authUser
                      ? authUser.user_metadata?.full_name || patronName || authUser.email
                      : 'ODD ONE'}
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

        {/* Eligibility Notice & Single Pass Benefits (No Public Self-Claiming) */}
        <div className="mt-6 pt-6 border-t border-[#E6E5E2] space-y-5">
          {!authUser ? (
            <div className="flex items-start gap-3 p-4 bg-[#F7F7F5] border border-[#D4D3CE]">
              <Lock size={15} className="text-[#111111] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-mono-luxury text-[10px] uppercase tracking-[0.18em] text-[#111111] block font-medium">
                  Invitation Only
                </span>
                <p className="text-xs text-[#4A4A48] leading-relaxed">
                  The Odd Pass cannot be requested or purchased. Only selected Odd People receive an invitation to hold the card.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between p-3.5 bg-[#F7F7F5] border border-[#D4D3CE]">
              <div>
                <span className="font-mono-luxury text-[9px] uppercase tracking-[0.18em] text-[#787873] block">
                  Linked Member
                </span>
                <span className="font-serif-luxury text-sm text-[#111111] font-medium">
                  {authUser.user_metadata?.full_name || patronName || authUser.email}
                </span>
              </div>
              <span className="font-mono-luxury text-[9.5px] uppercase tracking-[0.16em] px-2.5 py-1 bg-[#111111] text-white">
                {currentTierData.name}
              </span>
            </div>
          )}

          <div className="bg-[#F7F7F5] border border-[#E6E5E2] p-4">
            <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#111111] block mb-2">
              {currentTierData.name} Benefits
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
