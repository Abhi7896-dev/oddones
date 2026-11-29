import React, { useState, useRef } from 'react';
import { X, RotateCw, Shield, Sparkles, Check, Key, Lock, ArrowRight, UserCheck } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { PATRON_TIERS } from '../data/garments';
import BrandLogo from './BrandLogo';

export default function BlackCardModal({
  isOpen,
  onClose,
  patronName,
  setPatronName,
  activeTier,
  setActiveTier,
  isVaultUnlocked,
  setIsVaultUnlocked,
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
    if (tierKey === 'PRIVE' || tierKey === 'SOVEREIGN') {
      setIsVaultUnlocked(true);
    }
  };

  const currentTierData = PATRON_TIERS[activeTier] || PATRON_TIERS.PRIVE;

  const rotateX = mousePos.y * -18;
  const rotateY = mousePos.x * 22;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-gradient-to-b from-[#181512] via-[#12100d] to-[#0a0907] border border-[#3d3428] rounded-3xl p-6 sm:p-10 shadow-[0_30px_90px_rgba(0,0,0,0.9)] my-8">
        {/* Close Button */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-[#3b3226] text-[#8e8474] hover:text-white hover:border-[#c99a45] transition-colors"
        >
          <X size={18} />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-8">
          <span className="font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#c99a45] block mb-1">
            Personalized Patron Pass & Ledger
          </span>
          <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f5f2eb]">
            The Odd One Titanium Pass
          </h3>
          <p className="font-serif-luxury text-sm text-[#bcb1a0] mt-1 max-w-md mx-auto">
            Your physical and cryptographic gateway to singular allocations, private fitting salons, and archival drops.
          </p>
        </div>

        {/* 3D Interactive Card Canvas Container */}
        <div
          className="flex flex-col items-center justify-center py-4 perspective-1000 cursor-pointer select-none"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleFlip}
        >
          <div
            ref={cardRef}
            className="w-full max-w-md aspect-[1.586/1] rounded-2xl relative transition-transform duration-200 ease-out shadow-[0_25px_60px_rgba(0,0,0,0.95)] border border-[#4d402f]/60 overflow-hidden sheen-effect"
            style={{
              transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY + (isFlipped ? 180 : 0)}deg)`,
              transformStyle: 'preserve-3d',
              background:
                activeTier === 'SOVEREIGN'
                  ? 'radial-gradient(circle at 50% 0%, #302414 0%, #15100a 60%, #0a0806 100%)'
                  : 'radial-gradient(circle at 50% 0%, #26211a 0%, #15130f 60%, #0a0907 100%)',
            }}
          >
            {/* Front of Card */}
            <div
              className={`absolute inset-0 p-6 sm:p-8 flex flex-col justify-between backface-hidden ${
                isFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            >
              {/* Card Top: Microchip & Brand with Acoustic 3-line E */}
              <div className="flex items-start justify-between">
                <div>
                  <BrandLogo size="card" subtitle="For the Odd Ones" textColor="text-[#f5f2eb]" />
                  <span className="font-mono-luxury text-[8px] uppercase tracking-[0.4em] text-[#e8c77e] block mt-0.5">
                    {currentTierData.name}
                  </span>
                </div>

                {/* EMV Microchip Representation in Brushed Gold */}
                <div className="w-11 h-9 rounded bg-gradient-to-tr from-amber-200 via-[#c99a45] to-amber-600 border border-yellow-200/50 p-1 flex flex-col justify-between shadow-inner">
                  <div className="w-full h-0.5 bg-black/25"></div>
                  <div className="w-full h-0.5 bg-black/25"></div>
                  <div className="w-full h-0.5 bg-black/25"></div>
                </div>
              </div>

              {/* Card Middle: Serial Number & Hologram */}
              <div className="my-auto py-2">
                <span className="font-mono-luxury text-sm sm:text-base tracking-[0.35em] text-[#f5f2eb] font-medium block">
                  № 0084 • 4912 • 8820
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-[#9e9382]">
                    STATUS: ALLOCATED ACTIVE
                  </span>
                </div>
              </div>

              {/* Card Bottom: Holder Name & Expiry */}
              <div className="flex items-end justify-between border-t border-[#383025] pt-3">
                <div>
                  <span className="font-mono-luxury text-[7px] uppercase tracking-[0.3em] text-[#7d7364] block">
                    CARDHOLDER / PATRON
                  </span>
                  <span className="font-serif-luxury text-sm sm:text-base text-[#f5f2eb] tracking-widest uppercase font-medium">
                    {patronName || 'ALEXANDER V. VANE'}
                  </span>
                </div>
                <div className="text-right">
                  <span className="font-mono-luxury text-[7px] uppercase tracking-[0.3em] text-[#7d7364] block">
                    CYCLE LIMIT
                  </span>
                  <span className="font-mono-luxury text-[10px] text-[#e8c77e] tracking-widest font-semibold">
                    CYCLE IV / PERPETUAL
                  </span>
                </div>
              </div>
            </div>

            {/* Back of Card */}
            <div
              className={`absolute inset-0 p-6 sm:p-8 flex flex-col justify-between backface-hidden ${
                isFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              style={{ transform: 'rotateY(180deg)' }}
            >
              {/* Magnetic Stripe */}
              <div className="w-full h-10 bg-[#090807] border-y border-[#362e24] -mx-6 sm:-mx-8 px-6 flex items-center">
                <span className="font-mono-luxury text-[8px] text-[#6d6355] tracking-[0.4em] uppercase">
                  CRYPTOGRAPHIC LOOM RECORD • ODD-ONE-HOODED
                </span>
              </div>

              {/* Signature Strip */}
              <div className="bg-[#ede7dc] rounded px-4 py-2 flex items-center justify-between text-black shadow-inner">
                <span className="font-serif-luxury italic text-sm tracking-wide">
                  {patronName || 'Alexander Vane'}
                </span>
                <span className="font-mono-luxury text-[10px] font-bold tracking-widest">
                  CVV 084
                </span>
              </div>

              {/* Salon Hotlines */}
              <div className="text-[9px] font-mono-luxury text-[#9e9382] space-y-1">
                <p>PRIVATE CONCIERGE: +39 02 8904 011 • MILAN SALON</p>
                <p>PATRON CIPHER: SHA-256-AUTHENTICATED-0084</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-4 text-[11px] font-mono-luxury text-[#8a8070]">
            <RotateCw size={12} />
            <span>Click card to inspect reverse side • Move cursor to tilt</span>
          </div>
        </div>

        {/* Personalization & Tier Controls */}
        <div className="mt-6 pt-6 border-t border-[#2d261e] space-y-6">
          {/* Real-time Patron Name Input */}
          <div>
            <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#8a8070] mb-2">
              Engrave Patron Identity On Card:
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={patronName}
                onChange={(e) => setPatronName(e.target.value)}
                placeholder="Enter Your Name / Moniker"
                className="w-full bg-[#14120f] border border-[#383025] rounded-lg px-4 py-2.5 text-sm font-serif-luxury text-[#f5f2eb] focus:outline-none focus:border-[#c99a45]"
              />
            </div>
          </div>

          {/* Tier Switcher */}
          <div>
            <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#8a8070] mb-2">
              Select Membership Level:
            </label>
            <div className="grid grid-cols-3 gap-2">
              {Object.keys(PATRON_TIERS).map((key) => {
                const tier = PATRON_TIERS[key];
                const isSelected = activeTier === key;
                return (
                  <button
                    key={key}
                    onClick={() => handleTierChange(key)}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-[#c99a45] bg-[#c99a45]/15 shadow-sm'
                        : 'border-[#2d261e] bg-[#14120f]/60 hover:border-[#42392c]'
                    }`}
                  >
                    <span className="font-display-luxury text-xs text-[#f5f2eb] block font-medium">
                      {tier.name}
                    </span>
                    <span className="font-mono-luxury text-[9px] text-[#e8c77e] block mt-0.5">
                      {tier.code}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tier Privileges Summary */}
          <div className="bg-[#14120f]/80 border border-[#2b251e] rounded-xl p-4">
            <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#c99a45] block mb-2">
              {currentTierData.name} Allocation Privileges:
            </span>
            <ul className="space-y-1.5">
              {currentTierData.privileges.map((priv, i) => (
                <li key={i} className="flex items-center gap-2 text-xs font-serif-luxury text-[#cac0af]">
                  <Check size={12} className="text-[#c99a45] shrink-0" />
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
