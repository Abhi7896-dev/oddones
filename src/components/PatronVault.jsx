import React, { useState } from 'react';
import { X, Lock, Key, ShieldCheck, MapPin, CheckCircle } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function PatronVault({
  isOpen,
  onClose,
  isVaultUnlocked,
  setIsVaultUnlocked,
  patronName,
  setPatronName,
  onViewVaultPiece,
}) {
  const [passkeyInput, setPasskeyInput] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [salonBooked, setSalonBooked] = useState(false);

  if (!isOpen) return null;

  const handleUnlock = (e) => {
    e?.preventDefault();
    setIsVerifying(true);
    setErrorMsg('');

    setTimeout(() => {
      if (passkeyInput.trim().toUpperCase() === 'ODD-PRIVE' || passkeyInput.trim().length >= 3) {
        tactileAudio.playVaultUnlock();
        setIsVaultUnlocked(true);
        if (!patronName) {
          setPatronName('Lord / Lady of the Archive');
        }
        setIsVerifying(false);
      } else {
        setErrorMsg('Invalid Cipher. Please enter ODD-PRIVE or your authorized token.');
        setIsVerifying(false);
      }
    }, 500);
  };

  const handleInstantDemoUnlock = () => {
    tactileAudio.playClick();
    setPasskeyInput('ODD-PRIVE');
    setIsVerifying(true);
    setTimeout(() => {
      tactileAudio.playVaultUnlock();
      setIsVaultUnlocked(true);
      if (!patronName) {
        setPatronName('Alexander V. Vane');
      }
      setIsVerifying(false);
    }, 350);
  };

  const handleBookSalon = () => {
    tactileAudio.playClick();
    setSalonBooked(true);
    setTimeout(() => {
      setSalonBooked(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/25 backdrop-blur-sm transition-all overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white border border-[#E6E5E2] p-6 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.12)] my-8">
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 text-[#666662] hover:text-[#111111] transition-colors"
        >
          <X size={18} />
        </button>

        {!isVaultUnlocked ? (
          <div className="text-center">
            <div className="w-14 h-14 rounded-full border border-[#E6E5E2] bg-[#F7F7F5] flex items-center justify-center text-[#111111] mx-auto mb-5">
              <Lock size={22} />
            </div>

            <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#787873] block mb-2">
              Private Salon Gate
            </span>
            <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#111111] mb-3">
              The Member Vault
            </h3>
            <p className="font-serif-luxury text-base text-[#4A4A48] mb-7 max-w-md mx-auto leading-relaxed">
              Entry is reserved for Odd One Privé and Sovereign Circle cardholders. Unlocks unlisted allocations and priority concierge appointments.
            </p>

            <form onSubmit={handleUnlock} className="space-y-4 max-w-sm mx-auto">
              <input
                type="text"
                value={passkeyInput}
                onChange={(e) => setPasskeyInput(e.target.value)}
                placeholder="ENTER MEMBER CIPHER OR TOKEN"
                className="w-full bg-[#F7F7F5] border border-[#D4D3CE] px-4 py-3.5 text-center font-mono-luxury text-xs tracking-[0.22em] text-[#111111] placeholder:text-[#8A8A85] focus:outline-none focus:border-[#111111] uppercase"
              />

              {errorMsg && (
                <p className="font-mono-luxury text-[11px] text-red-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors"
              >
                {isVerifying ? 'Verifying...' : 'Authenticate & Enter'}
              </button>
            </form>

            <div className="mt-7 pt-6 border-t border-[#E6E5E2]">
              <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873] block mb-2.5">
                Demonstration Access
              </span>
              <button
                onClick={handleInstantDemoUnlock}
                className="inline-flex items-center gap-2 px-4 py-2 border border-[#D4D3CE] bg-white text-[#111111] hover:border-[#111111] font-mono-luxury text-xs tracking-wider transition-colors"
              >
                <Key size={13} />
                <span>Unlock with Passkey (ODD-PRIVE)</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-5 border-b border-[#E6E5E2]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#F7F7F5] border border-[#E6E5E2] flex items-center justify-center text-emerald-700">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <span className="font-mono-luxury text-[9.5px] uppercase tracking-widest text-emerald-700 block">
                    Member Authenticated · Privé Level I
                  </span>
                  <h4 className="font-display-luxury text-lg text-[#111111]">
                    {patronName || 'Alexander Vane'}
                  </h4>
                </div>
              </div>

              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setIsVaultUnlocked(false);
                }}
                className="text-[10px] font-mono-luxury text-[#666662] hover:text-[#111111] uppercase tracking-wider underline"
              >
                Seal Vault
              </button>
            </div>

            {/* Secret Drop Banner */}
            <div className="p-6 bg-[#F7F7F5] border border-[#E6E5E2] space-y-3">
              <span className="font-mono-luxury text-[9.5px] uppercase tracking-[0.24em] text-[#787873] block">
                Unlocked Confidential Commission
              </span>
              <h5 className="font-display-luxury text-xl text-[#111111] uppercase">
                The Imperial Alabaster Shroud
              </h5>
              <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
                1 of 3 allocations remaining worldwide. Hand-assembled over 96 hours with decennial sheared white cashmere and concealed weighted hem.
              </p>
              <div className="flex items-center justify-between pt-2">
                <span className="font-mono-luxury text-sm text-[#111111] font-semibold">$11,800</span>
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onClose();
                    onViewVaultPiece();
                  }}
                  className="px-4 py-2 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-widest transition-colors"
                >
                  View Archival Piece
                </button>
              </div>
            </div>

            {/* Private Salon Booking */}
            <div className="p-5 bg-white border border-[#E6E5E2] space-y-3.5">
              <div className="flex items-center gap-2">
                <MapPin size={15} className="text-[#111111]" />
                <span className="font-mono-luxury text-xs uppercase tracking-widest text-[#111111]">
                  Private Atelier Appointment
                </span>
              </div>
              <p className="font-serif-luxury text-sm text-[#4A4A48] leading-relaxed">
                As a verified member, schedule a private one-on-one consultation with our master atelier liaison.
              </p>

              {salonBooked ? (
                <div className="p-3 bg-[#F7F7F5] border border-emerald-700/30 flex items-center gap-2 text-emerald-700 font-mono-luxury text-xs">
                  <CheckCircle size={14} />
                  <span>Your concierge has reserved your Private Residence Escort fitting for Friday.</span>
                </div>
              ) : (
                <button
                  onClick={handleBookSalon}
                  className="w-full py-3 border border-[#111111] text-[#111111] hover:bg-[#111111] hover:text-white font-mono-luxury text-xs uppercase tracking-widest transition-colors"
                >
                  Request Salon Concierge Session
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
