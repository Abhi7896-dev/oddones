import React, { useState } from 'react';
import { X, Check, Send, PhoneCall } from 'lucide-react';
import { tactileAudio } from '../utils/audio';

export default function ConciergeModal({ isOpen, onClose }) {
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
    }, 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/25 backdrop-blur-sm transition-all overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white border border-[#E6E5E2] p-7 sm:p-10 shadow-[0_24px_60px_rgba(0,0,0,0.12)] my-8">
        <button
          onClick={() => {
            tactileAudio.playClick();
            onClose();
          }}
          className="absolute top-6 right-6 p-2 text-[#666662] hover:text-[#111111] transition-colors"
        >
          <X size={18} />
        </button>

        {!isSent ? (
          <div>
            <div className="mb-7">
              <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#787873] block mb-2">
                Bespoke Liaison · For the Odd Ones
              </span>
              <h3 className="font-display-luxury text-2xl sm:text-3xl text-[#111111]">
                Private Concierge Escort
              </h3>
              <p className="font-serif-luxury text-sm text-[#4A4A48] mt-2 leading-relaxed">
                Direct communication with our master tailor liaison for white-glove courier escort and private residence consultations.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873] mb-2">
                  Requested Protocol
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'fitting', label: 'Residence Fitting' },
                    { id: 'courier', label: 'Courier Escort' },
                    { id: 'commission', label: '1-of-1 Commission' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        tactileAudio.playClick();
                        setInquiryType(opt.id);
                      }}
                      className={`p-3 border text-xs font-serif-luxury text-center transition-colors ${
                        inquiryType === opt.id
                          ? 'border-[#111111] bg-[#111111] text-white font-medium'
                          : 'border-[#D4D3CE] text-[#4A4A48] bg-white hover:border-[#111111]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873] mb-2">
                  Liaison Notes
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Specify residence location, preferred hours, or bespoke sizing notes..."
                  className="w-full bg-[#F7F7F5] border border-[#D4D3CE] px-4 py-3 text-sm font-serif-luxury text-[#111111] placeholder:text-[#8A8A85] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="p-4 bg-[#F7F7F5] border border-[#E6E5E2] flex items-center justify-between text-xs font-mono-luxury">
                <div className="flex items-center gap-2 text-[#4A4A48]">
                  <PhoneCall size={14} className="text-[#111111]" />
                  <span>Direct Liaison Line</span>
                </div>
                <span className="text-[#111111] font-semibold tracking-wider">
                  +39 (02) 8904-ODD1
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2"
              >
                <span>Dispatch To Concierge</span>
                <Send size={13} />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#F7F7F5] border border-[#111111] text-[#111111] flex items-center justify-center mx-auto">
              <Check size={22} />
            </div>
            <h4 className="font-display-luxury text-2xl text-[#111111]">
              Liaison Dispatched
            </h4>
            <p className="font-serif-luxury text-sm text-[#4A4A48] max-w-sm mx-auto leading-relaxed">
              Your inquiry has been routed to our private concierge. You will be contacted within 4 hours.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
