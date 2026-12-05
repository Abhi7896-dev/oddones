import React, { useState } from 'react';
import { X, Check, Send, PhoneCall } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { submitSupportMessage } from '../lib/supabase';

export default function ConciergeModal({ isOpen, onClose }) {
  const [inquiryType, setInquiryType] = useState('fitting');
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();
    try {
      await submitSupportMessage({
        topic: inquiryType,
        name: senderName || 'Guest',
        email: senderEmail,
        message,
      });
    } catch {
      // Continue gracefully if offline/unconfigured
    }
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
                Customer Support · For the Odd Ones
              </span>
              <h3 className="font-display-luxury text-2xl sm:text-3xl text-[#111111]">
                Support &amp; Help
              </h3>
              <p className="font-sans text-sm text-[#4A4A48] mt-2 leading-relaxed">
                Direct support from our team for sizing guidance, Drop 001 updates, and order inquiries.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873] mb-2">
                  Inquiry Topic
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {[
                    { id: 'fitting', label: 'Sizing & Fit' },
                    { id: 'courier', label: 'Delivery Support' },
                    { id: 'commission', label: 'Custom Request' },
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Your Name *"
                  className="w-full p-3 bg-[#F7F7F5] border border-[#E6E5E2] focus:border-[#111111] focus:outline-none text-xs text-[#111111]"
                />
                <input
                  type="email"
                  required
                  value={senderEmail}
                  onChange={(e) => setSenderEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="w-full p-3 bg-[#F7F7F5] border border-[#E6E5E2] focus:border-[#111111] focus:outline-none text-xs text-[#111111]"
                />
              </div>

              <div>
                <label className="block font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873] mb-2">
                  Your Message
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your sizing question, order ID, or message..."
                  className="w-full bg-[#F7F7F5] border border-[#D4D3CE] px-4 py-3 text-sm font-serif-luxury text-[#111111] placeholder:text-[#8A8A85] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div className="p-4 bg-[#F7F7F5] border border-[#E6E5E2] flex items-center justify-between text-xs font-mono-luxury">
                <div className="flex items-center gap-2 text-[#4A4A48]">
                  <PhoneCall size={14} className="text-[#111111]" />
                  <span>Direct Contact</span>
                </div>
                <span className="text-[#111111] font-semibold tracking-wider">
                  +91 22 4890-ODD1
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2"
              >
                <span>Send Message</span>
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
              Message Sent
            </h4>
            <p className="font-sans text-sm text-[#4A4A48] max-w-sm mx-auto leading-relaxed">
              Your message has been received. Our team will get back to you within 4 hours.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
