import React, { useState, useRef, useEffect } from 'react';
import { X, Check, ArrowUpRight, Sparkles, Bell } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import { submitInterestSubmission } from '../lib/supabase';

const COUNTRY_CODES = [
  { code: '+91', label: '+91 IN' },
  { code: '+1', label: '+1 US' },
  { code: '+44', label: '+44 UK' },
  { code: '+971', label: '+971 AE' },
  { code: '+65', label: '+65 SG' },
  { code: '+49', label: '+49 DE' },
  { code: '+33', label: '+33 FR' },
  { code: '+81', label: '+81 JP' },
  { code: '+61', label: '+61 AU' },
];

export default function ShowInterestModal({
  isOpen,
  onClose,
  product,
  selectedSize,
  selectedSwatch,
  onSuccess,
}) {
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [submittedPass, setSubmittedPass] = useState(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });
  const cardRef = useRef(null);

  useEffect(() => {
    if (!isOpen || !product) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const isUpcoming = product.category === 'upcoming';

  const handleMouseMove = (e) => {
    if (window.innerWidth < 768 || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (py - 0.5) * -7,
      y: (px - 0.5) * 8,
      gx: px * 100,
      gy: py * 100,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0, gx: 50, gy: 50 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();

    const passCode = isUpcoming
      ? `NOTIFY #${String(Math.floor(100 + Math.random() * 899))}`
      : `DROP-001 #${String(Math.floor(100 + Math.random() * 899))}`;
    const entry = {
      passCode,
      name,
      phone: `${countryCode} ${contact}`.trim(),
      email,
      category: isUpcoming ? 'ODD ONE UPCOMING' : 'ODD ONE SPECIALS',
      product: product.name,
      size: selectedSize,
      swatch: selectedSwatch,
      note,
      source: isUpcoming ? 'upcoming_notify' : 'specials_popup',
      createdAt: new Date().toISOString(),
    };

    try {
      await submitInterestSubmission(entry);
    } catch {
      // Fallback to localStorage if offline/unconfigured
    }

    try {
      const existing = JSON.parse(localStorage.getItem('oddone_preorder_list') || '[]');
      localStorage.setItem('oddone_preorder_list', JSON.stringify([entry, ...existing]));
    } catch {
      // Ignore storage errors
    }

    setSubmittedPass(entry);
    onSuccess?.(entry);
  };

  const handleClose = () => {
    tactileAudio.playClick();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn overflow-y-auto overscroll-contain"
      onClick={handleClose}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={(e) => e.stopPropagation()}
        style={{
          transform: `perspective(1400px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="odd-interest-modal animate-3d-popup relative w-full max-w-3xl border overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.45)] my-auto"
      >
        {/* Dynamic 3D Specular Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 opacity-35 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.16), transparent 55%)`,
          }}
        />

        {/* Corner Registration Ticks */}
        <span className="odd-interest-tick pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 z-20" />
        <span className="odd-interest-tick pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 z-20" />
        <span className="odd-interest-tick pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 z-20" />
        <span className="odd-interest-tick pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 z-20" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close popup"
          className="odd-interest-close absolute top-4 right-4 z-30 w-9 h-9 border flex items-center justify-center transition-colors cursor-pointer"
        >
          <X size={15} />
        </button>

        <div className="relative z-20 grid grid-cols-1 md:grid-cols-12">
          {/* Left: 3D Specimen Card Preview (5 cols) */}
          <div className="odd-interest-specimen md:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-5 border-b md:border-b-0 md:border-r">
            <div className="flex items-center justify-between font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase opacity-75">
              <span>ODD ON≡ // SPECIALS</span>
              <span>DROP 001</span>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden border odd-interest-imgframe shadow-[0_18px_36px_rgba(0,0,0,0.22)]">
              <img
                src={product.primaryImage || product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="odd-interest-pill absolute bottom-3 left-3 right-3 px-3 py-2 backdrop-blur-md border flex items-center justify-between font-mono-luxury text-[9px] tracking-[0.16em] uppercase">
                <span className="truncate">{selectedSize}</span>
                <span className="opacity-75 truncate ml-2">{selectedSwatch}</span>
              </div>
            </div>

            <div className="space-y-1">
              <p className="font-mono-luxury text-[9px] tracking-[0.2em] uppercase opacity-70">
                {product.edition}
              </p>
              <h4 className="font-display-luxury text-lg font-bold tracking-tight">
                {product.name}
              </h4>
            </div>
          </div>

          {/* Right: Interactive Form or Elevated Pass Confirmation (7 cols) */}
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center">
            {!submittedPass ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1.5 pr-8">
                  <div className="odd-interest-accent-text flex items-center gap-1.5 font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase">
                    {isUpcoming ? <Bell size={11} /> : <Sparkles size={11} />}
                    <span>{isUpcoming ? 'Upcoming Release Alert' : 'Priority Allocation Request'}</span>
                  </div>
                  <h3 className="font-display-luxury text-2xl sm:text-3xl font-bold tracking-tight">
                    {isUpcoming ? 'Notify Me.' : 'Show Interest.'}
                  </h3>
                  <p className="text-xs opacity-75 leading-relaxed">
                    {isUpcoming
                      ? 'Leave your contact details and we’ll alert you the moment this upcoming piece drops.'
                      : "No payment required now. Leave your details and we'll notify you first when this Specials piece opens."}
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block font-mono-luxury text-[9px] tracking-[0.18em] uppercase opacity-70 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="odd-interest-input w-full px-3.5 py-2.5 border text-sm focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block font-mono-luxury text-[9px] tracking-[0.18em] uppercase opacity-70 mb-1.5">
                      WhatsApp / Phone *
                    </label>
                    <div className="flex items-stretch gap-2">
                      <select
                        aria-label="Country code"
                        value={countryCode}
                        onChange={(e) => setCountryCode(e.target.value)}
                        className="odd-interest-input w-[84px] shrink-0 px-2 py-2.5 border text-xs focus:outline-none transition-colors"
                      >
                        {COUNTRY_CODES.map((c) => (
                          <option key={c.code} value={c.code}>
                            {c.label}
                          </option>
                        ))}
                      </select>
                      <input
                        type="tel"
                        required
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder="98765 43210"
                        className="odd-interest-input flex-1 min-w-0 px-3.5 py-2.5 border text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono-luxury text-[9px] tracking-[0.18em] uppercase opacity-70 mb-1.5">
                      Email (Optional)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="odd-interest-input w-full px-3.5 py-2.5 border text-sm focus:outline-none transition-colors"
                    />
                  </div>

                  {!isUpcoming && (
                    <div>
                      <label className="block font-mono-luxury text-[9px] tracking-[0.18em] uppercase opacity-70 mb-1.5">
                        Preference Note (Optional)
                      </label>
                      <input
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Custom fit note, city, or timing..."
                        className="odd-interest-input w-full px-3.5 py-2.5 border text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  )}
                </div>

                <button
                  type="submit"
                  className="odd-interest-submit w-full py-3.5 font-mono-luxury text-[10.5px] font-medium tracking-[0.22em] uppercase flex items-center justify-center gap-2 transition-transform active:scale-[0.99] cursor-pointer"
                >
                  <span>{isUpcoming ? 'NOTIFY ME ON DROP' : 'CONFIRM INTEREST PASS'}</span>
                  <ArrowUpRight size={13} />
                </button>
              </form>
            ) : (
              <div className="space-y-5 animate-fadeIn py-2">
                <div className="flex items-center justify-between border-b pb-3 odd-interest-divider">
                  <div className="odd-interest-accent-text flex items-center gap-2 font-mono-luxury text-[10px] tracking-[0.22em] uppercase">
                    <Check size={14} />
                    <span>{isUpcoming ? 'Release Alert Active' : 'Interest Pass Issued'}</span>
                  </div>
                  <span className="font-mono-luxury text-[10px] tracking-[0.18em] uppercase opacity-80">
                    {submittedPass.passCode}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-display-luxury text-2xl sm:text-3xl font-bold tracking-tight">
                    {isUpcoming
                      ? `We'll alert you, ${submittedPass.name || 'Friend'}.`
                      : `You're on the list, ${submittedPass.name || 'Friend'}.`}
                  </h3>
                  <p className="text-xs opacity-80 leading-relaxed">
                    {isUpcoming ? (
                      <>
                        Your drop alert for <strong>{submittedPass.product}</strong> is set. We&apos;ll
                        message you via <strong>{submittedPass.phone || submittedPass.email}</strong>{' '}
                        as soon as it launches.
                      </>
                    ) : (
                      <>
                        Your priority interest for <strong>{submittedPass.product}</strong> has been
                        recorded. We&apos;ll reach out via{' '}
                        <strong>{submittedPass.phone || submittedPass.email}</strong> before public
                        release.
                      </>
                    )}
                  </p>
                </div>

                <div className="odd-interest-passgrid grid grid-cols-2 gap-3 p-4 border font-mono-luxury text-[10px] uppercase tracking-wider">
                  <div>
                    <span className="block text-[8.5px] opacity-60">SIZE</span>
                    <span>{submittedPass.size}</span>
                  </div>
                  <div>
                    <span className="block text-[8.5px] opacity-60">FINISH</span>
                    <span>{submittedPass.swatch}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="odd-interest-submit w-full py-3.5 font-mono-luxury text-[10.5px] font-medium tracking-[0.22em] uppercase transition-transform active:scale-[0.99] cursor-pointer"
                >
                  BACK TO PRODUCT
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
