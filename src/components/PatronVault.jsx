import React, { useState } from 'react';
import { X, Lock, Unlock, Key, ShieldCheck, Sparkles, User, MapPin, Calendar, CheckCircle } from 'lucide-react';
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
      // Any passkey or the default ODD-PRIVE unlocks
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
    }, 600);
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
    }, 400);
  };

  const handleBookSalon = () => {
    tactileAudio.playClick();
    setSalonBooked(true);
    setTimeout(() => {
      setSalonBooked(false);
    }, 4000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-[#0a0a0a] border border-[#d4af37]/30 rounded-3xl p-6 sm:p-10 shadow-[0_0_60px_rgba(212,175,55,0.12)] my-8">
        {/* Close */}
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {!isVaultUnlocked ? (
          /* Gated Login Form */
          <div className="text-center">
            <div className="w-16 h-16 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37] mx-auto mb-6">
              <Lock size={26} />
            </div>

            <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#d4af37] block mb-2">
              Encrypted Private Salon Gate
            </span>
            <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-white mb-4">
              The Patron Vault
            </h3>
            <p className="font-serif-luxury text-base text-white/60 mb-8 max-w-md mx-auto leading-relaxed">
              Entry is reserved strictly for Odd One Privé and Sovereign Circle cardholders.
              Unlocks the unlisted Decennial Archetype and priority concierge allocations.
            </p>

            <form onSubmit={handleUnlock} className="space-y-4 max-w-sm mx-auto">
              <div>
                <input
                  type="text"
                  value={passkeyInput}
                  onChange={(e) => setPasskeyInput(e.target.value)}
                  placeholder="ENTER PATRON CIPHER OR TOKEN"
                  className="w-full bg-white/[0.04] border border-white/20 rounded-xl px-4 py-3.5 text-center font-mono-luxury text-xs tracking-[0.25em] text-white placeholder-white/30 focus:outline-none focus:border-[#d4af37] uppercase"
                />
              </div>

              {errorMsg && (
                <p className="font-mono-luxury text-[11px] text-red-400">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={isVerifying}
                className="w-full py-4 bg-white text-black hover:bg-[#d4af37] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all duration-300 rounded-xl font-medium"
              >
                {isVerifying ? 'Decrypting Ledger...' : 'Authenticate & Enter'}
              </button>
            </form>

            {/* Quick Demo Access for evaluation */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-white/40 block mb-2">
                Demonstration Verification:
              </span>
              <button
                onClick={handleInstantDemoUnlock}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#d4af37]/40 bg-[#d4af37]/5 text-[#d4af37] hover:bg-[#d4af37]/15 font-mono-luxury text-xs tracking-wider transition-colors"
              >
                <Key size={13} />
                <span>Instant Unlock with Passkey (ODD-PRIVE)</span>
              </button>
            </div>
          </div>
        ) : (
          /* Unlocked Chamber Content */
          <div className="space-y-6">
            <div className="flex items-center justify-between pb-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <span className="font-mono-luxury text-[9px] uppercase tracking-widest text-emerald-400 block">
                    PATRON AUTHENTICATED • PRIVÉ LEVEL I
                  </span>
                  <h4 className="font-display-luxury text-lg text-white font-medium">
                    {patronName || 'Alexander Vane'}
                  </h4>
                </div>
              </div>

              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setIsVaultUnlocked(false);
                }}
                className="text-[10px] font-mono-luxury text-white/40 hover:text-white uppercase tracking-wider underline"
              >
                Seal Vault
              </button>
            </div>

            {/* Secret Drop Banner */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1c1810] to-[#0d0d0d] border border-[#d4af37]/40 relative overflow-hidden">
              <span className="font-mono-luxury text-[9px] uppercase tracking-[0.3em] text-[#d4af37] block mb-1">
                Unlocked Confidential Commission
              </span>
              <h5 className="font-display-luxury text-xl text-white uppercase mb-2">
                The Imperial Alabaster Shroud (900 GSM)
              </h5>
              <p className="font-serif-luxury text-sm text-white/70 mb-4 leading-relaxed">
                1 of 3 allocations remaining worldwide. Hand-assembled over 92 hours with decennial sheared white cashmere.
              </p>
              <div className="flex items-center justify-between pt-2">
                <span className="font-mono-luxury text-sm text-[#d4af37] font-semibold">$11,200</span>
                <button
                  onClick={() => {
                    tactileAudio.playClick();
                    onClose();
                    onViewVaultPiece();
                  }}
                  className="px-4 py-2 bg-[#d4af37] text-black font-mono-luxury text-xs uppercase tracking-widest rounded-lg hover:bg-white transition-colors"
                >
                  View Archival Piece
                </button>
              </div>
            </div>

            {/* Private Salon Booking */}
            <div className="p-5 rounded-xl bg-white/[0.02] border border-white/[0.08] space-y-4">
              <div className="flex items-center gap-2">
                <MapPin size={15} className="text-[#d4af37]" />
                <span className="font-mono-luxury text-xs uppercase tracking-widest text-white/80">
                  Private Atelier Appointment
                </span>
              </div>
              <p className="font-serif-luxury text-sm text-white/60 leading-relaxed">
                As a verified patron, schedule a private one-on-one draping consultation in our Milan, Zurich, or Tokyo ateliers.
              </p>

              {salonBooked ? (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-lg flex items-center gap-2 text-emerald-400 font-mono-luxury text-xs">
                  <CheckCircle size={14} />
                  <span>Your concierge has confirmed your Milan Salon session for Friday.</span>
                </div>
              ) : (
                <button
                  onClick={handleBookSalon}
                  className="w-full py-3 border border-white/20 text-white/80 hover:text-white hover:border-[#d4af37] font-mono-luxury text-xs uppercase tracking-widest rounded-lg transition-colors"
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
