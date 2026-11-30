import React, { useState } from 'react';
import { X, Shield, Check, Send, PhoneCall, Sparkles, UserCheck } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function ConciergeModal({ isOpen, onClose, patronName }) {
  const [inquiryType, setInquiryType] = useState('fitting');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      onClose();
    }, 3500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-2xl transition-all duration-500 overflow-y-auto">
      <div className="relative w-full max-w-xl bg-gradient-to-b from-[#181410] via-[#110e0b] to-[#060607] border border-[#ddd6cb]/40 rounded-2xl p-7 sm:p-11 shadow-[0_30px_90px_rgba(0,0,0,0.95)] my-8">
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 rounded-full border border-white/10 text-white/40 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>

        {!isSent ? (
          <div>
            <div className="mb-8">
              <span className="font-mono-luxury text-[10px] tracking-[0.35em] uppercase text-[#ddd6cb] block mb-2 font-semibold">
                Bespoke Liaison • For the Odd Ones
              </span>
              <h3 className="font-display-luxury text-2xl sm:text-3xl uppercase tracking-wider text-[#f2ede4]">
                Private Concierge Escort
              </h3>
              <p className="font-serif-luxury text-sm text-[#bcb1a0] mt-2 leading-relaxed">
                Direct discreet communication with our master tailor liaison. We provide white-glove private courier escort and personal residence consultations.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Service Selection */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/50 mb-2">
                  Select Requested Concierge Protocol:
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      setInquiryType('fitting');
                    }}
                    className={`p-3 rounded-xl border text-xs font-serif-luxury text-center transition-all ${
                      inquiryType === 'fitting'
                        ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-[#f2ede4] font-semibold'
                        : 'border-white/10 text-white/60 bg-white/[0.02]'
                    }`}
                  >
                    Residence Fitting
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      setInquiryType('courier');
                    }}
                    className={`p-3 rounded-xl border text-xs font-serif-luxury text-center transition-all ${
                      inquiryType === 'courier'
                        ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-[#f2ede4] font-semibold'
                        : 'border-white/10 text-white/60 bg-white/[0.02]'
                    }`}
                  >
                    Private Courier Escort
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      setInquiryType('commission');
                    }}
                    className={`p-3 rounded-xl border text-xs font-serif-luxury text-center transition-all ${
                      inquiryType === 'commission'
                        ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-[#f2ede4] font-semibold'
                        : 'border-white/10 text-white/60 bg-white/[0.02]'
                    }`}
                  >
                    1-of-1 Commission
                  </button>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-white/50 mb-2">
                  Private Liaison Notes & Discretion Requirements:
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Specify residence location, preferred fitting hours, or bespoke calibration notes..."
                  className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 text-sm font-serif-luxury text-white placeholder-white/20 focus:outline-none focus:border-[#ddd6cb]"
                />
              </div>

              {/* Direct Hotline Badge */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] flex items-center justify-between text-xs font-mono-luxury">
                <div className="flex items-center gap-2 text-white/70">
                  <PhoneCall size={14} className="text-[#ddd6cb]" />
                  <span>Encrypted Liaison Line:</span>
                </div>
                <span className="text-[#f2ede4] font-bold tracking-widest">
                  +39 (02) 8904-ODD1
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#f2ede4] text-[#0a0908] hover:bg-[#ddd6cb] hover:text-[#060607] font-mono-luxury text-xs uppercase tracking-[0.25em] transition-all rounded-xl font-semibold shadow-2xl flex items-center justify-center gap-2"
              >
                <span>Dispatch To Private Concierge</span>
                <Send size={13} />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_25px_rgba(16,185,129,0.2)]">
              <Check size={26} />
            </div>
            <h4 className="font-display-luxury text-2xl uppercase tracking-wider text-white">
              Liaison Dispatched
            </h4>
            <p className="font-serif-luxury text-sm text-white/60 max-w-sm mx-auto leading-relaxed">
              Your confidential inquiry has been routed to our private concierge liaison. You will be contacted discreetly within 4 hours.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
