import React, { useState, useRef, useEffect, useMemo } from 'react';
import { ArrowDown, ArrowUpRight, Check, Sparkles, X } from 'lucide-react';
import { CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import { submitInterestSubmission, DEFAULT_SITE_SETTINGS } from '../lib/supabase';
import { OddOneMonogram } from './BrandLogo';

const CRAFT_STUDIES = [
  {
    id: 'embroidery',
    index: '01',
    title: 'TONAL EMBROIDERY',
    subtitle: 'High-density raised stitchwork',
    category: 'ODD ONE SPECIALS',
    pieceName: 'Signature Embroidered Hoodie',
    image: '/assets/embroidery-detail.jpg',
    detail:
      'Engineered with multi-pass matte thread tension so the mark reads through shadow and texture rather than loud contrast.',
  },
  {
    id: 'label',
    index: '02',
    title: 'WOVEN IDENTITY',
    subtitle: 'Serialized interior neck label',
    category: 'ODD ONE ORIGINALS',
    pieceName: 'Originals Core Label Piece',
    image: '/assets/label-detail.jpg',
    detail:
      'Custom-loomed selvedge neck tape finished with clean single-needle bar tacks — quiet proof inside every garment.',
  },
  {
    id: 'tee',
    index: '03',
    title: 'HEAVYWEIGHT DRAPE',
    subtitle: 'Architectural jersey & box cut',
    category: 'ODD ONE ORIGINALS',
    pieceName: 'Heavyweight Box Tee',
    image: '/assets/tee-editorial.jpg',
    detail:
      'Combed high-GSM Indian cotton milled for dry handfeel, structured shoulder drop, and zero collar collapse.',
  },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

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

export default function PreorderLanding({
  products = [],
  siteSettings = DEFAULT_SITE_SETTINGS,
  currency = 'INR',
  onSelectProduct,
  onNavigateCollection,
  onNavigateView,
  onOpenCard,
  onOpenOriginalsDossier,
}) {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [name, setName] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [product, setProduct] = useState('');
  const [size, setSize] = useState('');
  const [message, setMessage] = useState('');
  const [submittedPass, setSubmittedPass] = useState(null);
  const [activeStudy, setActiveStudy] = useState(null);

  const heroTitleRef = useRef(null);
  const heroModelRef = useRef(null);
  const passOrbitRef = useRef(null);
  const passCardRef = useRef(null);
  const passSheenRef = useRef(null);
  const categoriesRef = useRef(null);
  const preorderRef = useRef(null);

  const quickPieces = useMemo(() => {
    const specials = products
      .filter((p) => p.category === 'specials')
      .slice(0, 2)
      .map((p) => ({ label: p.name, category: 'ODD ONE SPECIALS' }));
    const originals = products
      .filter((p) => p.category === 'originals')
      .slice(0, 2)
      .map((p) => ({ label: p.name, category: 'ODD ONE ORIGINALS' }));
    return [...specials, ...originals];
  }, [products]);

  const previewPieces = useMemo(() => {
    return products.filter((p) => p.category === 'originals').slice(0, 3);
  }, [products]);

  const formatPrice = (p) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    const amount =
      currency === 'USD'
        ? p.price
        : currency === 'EUR'
          ? p.priceEur || Math.round(p.price * 0.92)
          : currency === 'GBP'
            ? p.priceGbp || Math.round(p.price * 0.78)
            : p.priceInr;
    return `${curr.symbol}${amount.toLocaleString(curr.locale)}`;
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') setActiveStudy(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const handleHeroMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 18;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    if (heroTitleRef.current) {
      heroTitleRef.current.style.transform = `translate3d(${x * -0.55}px, calc(-50% + ${y * -0.4}px), 0)`;
    }
    if (heroModelRef.current) {
      heroModelRef.current.style.transform = `translate3d(${x * 0.7}px, ${y * 0.45}px, 0)`;
    }
  };

  const handleHeroMouseLeave = () => {
    if (heroTitleRef.current) {
      heroTitleRef.current.style.transform = 'translate3d(0px, -50%, 0)';
    }
    if (heroModelRef.current) {
      heroModelRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  const handlePassMouseMove = (e) => {
    if (window.innerWidth < 768) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const tx = (py - 0.5) * -18;
    const ty = (px - 0.5) * 22;
    const gx = px * 100;
    const gy = py * 100;
    if (passOrbitRef.current) {
      passOrbitRef.current.style.transform = `translate3d(${ty * -0.45}px, ${tx * 0.45}px, 0)`;
    }
    if (passCardRef.current) {
      passCardRef.current.classList.remove('odd-card-idle-float');
      passCardRef.current.style.transform = `perspective(1200px) rotateX(${tx}deg) rotateY(${ty}deg) scale3d(1.02, 1.02, 1.02)`;
    }
    if (passSheenRef.current) {
      passSheenRef.current.style.opacity = '0.9';
      passSheenRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(242, 214, 117, 0.28), rgba(212, 175, 55, 0.06) 38%, transparent 68%)`;
    }
  };

  const handlePassMouseLeave = () => {
    if (passOrbitRef.current) {
      passOrbitRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
    if (passCardRef.current) {
      passCardRef.current.style.transform = '';
      passCardRef.current.classList.add('odd-card-idle-float');
    }
    if (passSheenRef.current) {
      passSheenRef.current.style.opacity = '0.45';
      passSheenRef.current.style.background = 'radial-gradient(circle at 50% 50%, rgba(242, 214, 117, 0.28), rgba(212, 175, 55, 0.06) 38%, transparent 68%)';
    }
  };

  const scrollToSection = (ref) => {
    tactileAudio.playClick();
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryRegister = (categoryValue, pieceTitle = '') => {
    tactileAudio.playClick();
    setSelectedCategory(categoryValue);
    if (pieceTitle) setProduct(pieceTitle);
    setSubmittedPass(null);
    setActiveStudy(null);
    preorderRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectQuickPiece = (item) => {
    tactileAudio.playClick();
    setProduct(item.label);
    setSelectedCategory(item.category);
    setSubmittedPass(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    tactileAudio.playVaultUnlock();

    const passCode = `DROP-001 #${String(Math.floor(100 + Math.random() * 899))}`;
    const entry = {
      passCode,
      name,
      phone: `${countryCode} ${phone}`.trim(),
      email,
      category: selectedCategory || 'Both Originals & Specials',
      product: product || 'Open to Drop 001 curation',
      size: size || 'To be confirmed',
      message,
      source: 'landing',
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
  };

  return (
    <div className="odd-landing pt-16 sm:pt-[68px]">
      {/* Announcement Topbar */}
      <div className="odd-topbar odd-micro">
        <span>{siteSettings.topbarLeft || 'ODD ONE® / NOT MADE TO FIT IN'}</span>
        <span className="hidden sm:inline">
          {siteSettings.topbarRight || 'DROP 001 • INDIA'}
        </span>
      </div>

      {/* Hero Section with Subtle Depth Parallax */}
      <section
        className="odd-hero"
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <div className="odd-hero-kicker odd-micro">
          Clothing
          <br />
          for the
          <br />
          unconventional
        </div>

        <h1
          ref={heroTitleRef}
          className="odd-hero-title transition-transform duration-300 ease-out"
          style={{ transform: 'translate3d(0px, -50%, 0)' }}
        >
          <span>ODD ON</span>
          <span className="odd-hero-e" aria-label="E">
            <svg
              viewBox="0 0 100 120"
              className="odd-hero-bars"
              fill="currentColor"
              aria-hidden="true"
            >
              <rect x="0" y="0" width="100" height="22" />
              <rect x="0" y="49" width="100" height="22" />
              <rect x="0" y="98" width="100" height="22" />
            </svg>
          </span>
        </h1>

        <img
          ref={heroModelRef}
          className="odd-hero-model transition-transform duration-300 ease-out"
          src={siteSettings.heroImage || '/assets/hoodie-back-editorial.jpg'}
          alt="ODD ONE signature hoodie worn by model"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
        />

        <div className="odd-hero-actions">
          <button
            type="button"
            className="odd-btn"
            onClick={() => scrollToSection(preorderRef)}
          >
            <span>REGISTER INTEREST</span>
            <ArrowUpRight size={13} />
          </button>
          <button
            type="button"
            className="odd-underlink"
            onClick={() => scrollToSection(categoriesRef)}
          >
            DISCOVER THE LABEL
          </button>
        </div>

        {/* Subtle Platform Scroll Cue */}
        <button
          type="button"
          onClick={() => scrollToSection(categoriesRef)}
          className="odd-hero-cue odd-micro text-[#111] hover:opacity-70 transition-opacity cursor-pointer"
        >
          <span className="inline-flex items-center gap-1.5 bg-[#eeede8]/85 px-2.5 py-1 border border-[#d1cfc8]">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={11} />
          </span>
        </button>
      </section>

      {/* Categories Section */}
      <section id="categories" ref={categoriesRef}>
        <div className="odd-category-intro">
          <div>
            <div className="odd-micro">TWO WORLDS. ONE POINT OF VIEW.</div>
            <h2>
              FIND YOUR
              <br />
              ODD SIDE.
            </h2>
          </div>
          <p>
            Two expressions of the ODD ONE identity. Acquire ready Originals directly, or register
            interest for singular Drop 001 Specials.
          </p>
        </div>

        <div className="odd-categories">
          <article
            className="odd-category-card group cursor-pointer"
            id="originals"
            data-cursor="inspect"
            onClick={() => {
              tactileAudio.playClick();
              onNavigateCollection?.('originals');
            }}
          >
            <div className="odd-category-media">
              <img
                src={siteSettings.originalsImage || '/assets/hoodie-back-editorial.jpg'}
                alt="ODD ONE Originals signature hoodie"
              />
            </div>
            <div className="odd-category-copy">
              <div className="flex items-center justify-between odd-micro odd-category-kicker">
                <span>01 / EVERYDAY UNIFORM</span>
                <span>READY TO WEAR</span>
              </div>
              <h3>
                <span className="odd-category-prefix">
                  ODD ON
                  <svg
                    viewBox="0 0 100 120"
                    className="inline-block align-baseline ml-[0.14em] mr-[0.04em]"
                    style={{ width: '0.54em', height: '0.7em' }}
                    fill="currentColor"
                    aria-label="E"
                  >
                    <rect x="0" y="0" width="100" height="20" />
                    <rect x="0" y="50" width="100" height="20" />
                    <rect x="0" y="100" width="100" height="20" />
                  </svg>
                </span>{' '}
                ORIGINALS.
              </h3>
              <p>
                {siteSettings.originalsCopy ||
                  'Core pieces. Distinctive details. Everyday essentials with their own identity.'}
              </p>
              <div className="odd-category-actions">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    tactileAudio.playClick();
                    onOpenOriginalsDossier?.();
                  }}
                >
                  BUY NOW ↗
                </button>
                {onNavigateCollection && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      tactileAudio.playClick();
                      onNavigateCollection('originals');
                    }}
                  >
                    EXPLORE LINE ↗
                  </button>
                )}
              </div>
            </div>
          </article>

          <article
            className="odd-category-card is-color group cursor-pointer"
            id="specials"
            data-cursor="inspect"
            onClick={() => {
              tactileAudio.playClick();
              onNavigateCollection?.('specials');
            }}
          >
            <div className="odd-category-media">
              <img
                src={siteSettings.specialsImage || '/assets/vice-city-front.jpg'}
                alt="ODD ONE Specials — The Vice City Edition hoodie"
              />
            </div>
            <div className="odd-category-copy">
              <div className="flex items-center justify-between odd-micro odd-category-kicker">
                <span>02 / LIMITED EXPRESSION</span>
                <span>DROP 001</span>
              </div>
              <h3>
                <span className="odd-category-prefix">
                  ODD ON
                  <svg
                    viewBox="0 0 100 120"
                    className="inline-block align-baseline ml-[0.14em] mr-[0.04em]"
                    style={{ width: '0.54em', height: '0.7em' }}
                    fill="currentColor"
                    aria-label="E"
                  >
                    <rect x="0" y="0" width="100" height="20" />
                    <rect x="0" y="50" width="100" height="20" />
                    <rect x="0" y="100" width="100" height="20" />
                  </svg>
                </span>{' '}
                SPECIALS.
              </h3>
              <p>
                {siteSettings.specialsCopy ||
                  'Statement drops and limited concepts made to stand apart from the expected.'}
              </p>
              <div className="odd-category-actions">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCategoryRegister('ODD ONE SPECIALS');
                  }}
                >
                  REGISTER INTEREST ↗
                </button>
                {onNavigateCollection && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      tactileAudio.playClick();
                      onNavigateCollection('specials');
                    }}
                  >
                    EXPLORE LINE ↗
                  </button>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Curated Highlights — Most Popular. Most Loved. */}
      <section className="odd-showcase">
        <div className="odd-showcase-head">
          <div>
            <div className="odd-micro">CURATED HIGHLIGHTS / COMMUNITY FAVORITES</div>
            <h3>MOST POPULAR. MOST LOVED.</h3>
          </div>
        </div>

        <div className="odd-showcase-grid">
          {previewPieces.map((piece) => (
            <article
              key={piece.id}
              data-cursor="inspect"
              onClick={() => {
                tactileAudio.playClick();
                onSelectProduct?.(piece);
              }}
              className="odd-showcase-card cursor-pointer group"
            >
              <div>
                <div className="odd-showcase-img">
                  <img
                    src={piece.primaryImage || piece.image}
                    alt={piece.name}
                    loading="eager"
                    decoding="async"
                  />
                  <span className="odd-showcase-tag odd-micro">MOST LOVED ★</span>
                  <span
                    aria-hidden="true"
                    className="odd-card-watermark pointer-events-none select-none absolute top-3 right-3 z-10 p-1.5 rounded-full"
                  >
                    <OddOneMonogram className="w-4 h-4" tone="dark" />
                  </span>
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between odd-micro text-[#77766f]">
                    <span>{piece.edition}</span>
                    <span>{formatPrice(piece)}</span>
                  </div>
                  <h4 className="text-base font-bold tracking-tight text-[#080808]">
                    {piece.name}
                  </h4>
                  <p className="text-xs text-[#5e5d56] leading-relaxed line-clamp-2">
                    {piece.subtitle}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-5 pt-3 border-t border-[#e4e2dc] flex items-center justify-between gap-3">
                <span className="odd-micro text-[#5e5d56] truncate">{piece.mill}</span>
                <span className="odd-micro text-[#080808] inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>BUY NOW</span>
                  <ArrowUpRight size={11} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Material & Craft Study (3-Frame Editorial Strip) */}
      <section className="odd-craft-strip">
        <div className="odd-craft-head">
          <div>
            <div className="odd-micro">TACTILE PROOF / DETAIL STUDY</div>
            <h3>BUILT IN THE DETAILS.</h3>
          </div>
          <p className="odd-micro" style={{ color: '#696861' }}>
            SELECT ANY FRAME TO INSPECT OR PRE-SELECT
          </p>
        </div>

        <div className="odd-craft-grid">
          {CRAFT_STUDIES.map((study) => (
            <button
              key={study.id}
              type="button"
              data-cursor="inspect"
              onClick={() => {
                tactileAudio.playClick();
                setActiveStudy(study);
              }}
              className="odd-craft-card text-left group"
            >
              <div className="odd-craft-img-wrap">
                <img src={study.image} alt={study.title} />
              </div>
              <div className="odd-craft-meta">
                <div className="flex items-center justify-between">
                  <span className="odd-micro" style={{ color: '#77766f' }}>
                    {study.index} / {study.category}
                  </span>
                  <ArrowUpRight
                    size={13}
                    className="text-[#111] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
                <strong>{study.title}</strong>
                <span>{study.subtitle}</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Dark Statement Section */}
      <section className="odd-statement">
        <div>
          <div className="odd-micro" style={{ color: '#aaa69d' }}>
            THE ODD ONE POINT OF VIEW
          </div>
          <h2>
            NOT MADE
            <br />
            TO <em>FIT IN.</em>
          </h2>
        </div>

        <div className="odd-statement-copy">
          <p>{siteSettings.statementPara1}</p>
          <p>{siteSettings.statementPara2}</p>

          <div className="odd-statement-metrics">
            <div>
              <span className="odd-micro">DROP CYCLE</span>
              <strong>001 / INDIA</strong>
            </div>
            <div>
              <span className="odd-micro">PRODUCTION</span>
              <strong>SMALL-BATCH</strong>
            </div>
            <div>
              <span className="odd-micro">REPLENISHMENT</span>
              <strong>NONE</strong>
            </div>
          </div>
        </div>
      </section>

      {/* The Odd Pass Spotlight — Member Key */}
      <section className="odd-card-spotlight">
        <div className="odd-card-spotlight-grid">
          {/* Left: 3D Radial Motion Card Stage */}
          <div
            className="odd-card-stage relative flex items-center justify-center py-6 sm:py-8"
            onMouseMove={handlePassMouseMove}
            onMouseLeave={handlePassMouseLeave}
          >
            {/* Concentric Animated 3D Radial Orbit Rings */}
            <div
              ref={passOrbitRef}
              aria-hidden="true"
              className="odd-radial-orbit-wrap pointer-events-none"
            >
              <span className="odd-radial-ring odd-radial-ring-1" />
              <span className="odd-radial-ring odd-radial-ring-2" />
              <span className="odd-radial-ring odd-radial-ring-3" />
              <span className="odd-radial-glow" />
            </div>

            <div
              ref={passCardRef}
              onClick={() => {
                tactileAudio.playCardFlip();
                onOpenCard?.();
              }}
              data-cursor="inspect"
              className="odd-card-visual cursor-pointer group relative w-full odd-card-idle-float"
            >
              {/* Dynamic Radial Specular Sheen */}
              <div
                ref={passSheenRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{
                  opacity: 0.45,
                  background: 'radial-gradient(circle at 50% 50%, rgba(242, 214, 117, 0.28), rgba(212, 175, 55, 0.06) 38%, transparent 68%)',
                }}
              />

              <div className="relative z-10 flex items-center justify-between odd-micro text-[#b3a487]">
                <span>ODD ON≡ // MEMBER KEY</span>
                <span>PASS № 001</span>
              </div>

              <div
                className="relative z-10 my-8 space-y-2"
                style={{ transform: 'translateZ(26px)' }}
              >
                <div className="flex flex-col items-start gap-1.5 w-8">
                  <span className="block h-[1.5px] w-8 bg-[#f2d675]" />
                  <span className="block h-[1.5px] w-5 bg-[#f2d675] translate-x-3" />
                  <span className="block h-[1.5px] w-8 bg-[#f2d675]" />
                </div>
                <p className="text-xl sm:text-2xl font-bold tracking-[0.18em] uppercase text-[#f7f1e3]">
                  THE ODD PASS
                </p>
              </div>

              <div className="relative z-10 flex items-center justify-between pt-4 border-t border-white/10 odd-micro text-[#9a978e]">
                <span>PRIVATE · INVITATION ONLY</span>
                <span className="text-[#f2d675] group-hover:translate-x-0.5 transition-transform">
                  PREVIEW 3D CARD ↗
                </span>
              </div>
            </div>
          </div>

          {/* Right: Simple, Clear Overview & Actions */}
          <div className="space-y-5">
            <div className="odd-micro" style={{ color: '#77766f' }}>
              INNER CIRCLE / MEMBER CARD
            </div>
            <h3>{siteSettings.passTitle || 'THE ODD PASS.'}</h3>
            <p className="odd-card-copy">
              {siteSettings.passCopy ||
                'Our metal member card for people who want first dibs. Get early access before drops open to everyone else, free sizing adjustments, and priority doorstep delivery.'}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-[var(--line)]">
              <div>
                <span className="odd-micro block" style={{ color: '#77766f' }}>01 / FIRST DIBS</span>
                <strong className="text-xs font-semibold block mt-1">Early Drop Access</strong>
              </div>
              <div>
                <span className="odd-micro block" style={{ color: '#77766f' }}>02 / YOUR FIT</span>
                <strong className="text-xs font-semibold block mt-1">Free Fit Adjustments</strong>
              </div>
              <div>
                <span className="odd-micro block" style={{ color: '#77766f' }}>03 / PRIORITY</span>
                <strong className="text-xs font-semibold block mt-1">Fast Insured Delivery</strong>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <button
                type="button"
                className="odd-btn"
                onClick={() => {
                  tactileAudio.playCardFlip();
                  onOpenCard?.();
                }}
              >
                <span>VIEW THE ODD PASS</span>
                <ArrowUpRight size={13} />
              </button>
              {onNavigateView && (
                <button
                  type="button"
                  className="odd-underlink"
                  onClick={() => {
                    tactileAudio.playClick();
                    onNavigateView('maison');
                  }}
                >
                  HOW IT WORKS ↗
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Pre-order Interest Form Section */}
      <section className="odd-preorder" id="preorder" ref={preorderRef}>
        <div className="odd-preorder-intro">
          <div className="odd-micro">BE FIRST IN LINE / DROP 001</div>
          <h2>
            GET ON
            <br />
            THE LIST.
          </h2>
          <p>
            Interested in ODD ONE? Tell us what you&apos;re looking for. Register your interest for
            Originals, Specials or both. We&apos;ll reach out with launch and pre-order details.
          </p>

          {/* Quick Silhouette Chips */}
          <div className="mt-8 pt-6 border-t border-[var(--t-border,#d1cfc8)]">
            <div className="odd-micro mb-3" style={{ color: 'var(--t-muted, #68675f)' }}>
              QUICK SELECT A SILHOUETTE
            </div>
            <div className="flex flex-wrap gap-2">
              {quickPieces.map((item) => {
                const isActive = product === item.label;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => handleSelectQuickPiece(item)}
                    className={`odd-chip px-3 py-2 text-[9px] font-mono-luxury tracking-[0.14em] uppercase border transition-colors cursor-pointer ${isActive ? 'is-active' : ''
                      }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="odd-form-wrap">
          <div className="odd-form-heading">
            <strong>Pre-order &amp; launch interest</strong>
            <span className="odd-micro">NO PAYMENT NOW</span>
          </div>

          {!submittedPass ? (
            <form onSubmit={handleSubmit}>
              <div className="odd-form-grid">
                <div className="odd-field">
                  <label htmlFor="odd-name">Your name *</label>
                  <input
                    id="odd-name"
                    name="name"
                    autoComplete="name"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="odd-field">
                  <label htmlFor="odd-phone">WhatsApp / phone *</label>
                  <div className="flex items-stretch gap-2">
                    <select
                      aria-label="Country code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="!w-[78px] shrink-0"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      id="odd-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel-national"
                      placeholder="98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1 min-w-0"
                      required
                    />
                  </div>
                </div>

                <div className="odd-field">
                  <label htmlFor="odd-email">Email address</label>
                  <input
                    id="odd-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="odd-field">
                  <label htmlFor="odd-interest">I&apos;m interested in *</label>
                  <select
                    id="odd-interest"
                    name="category"
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    required
                  >
                    <option value="">Choose a category</option>
                    <option value="ODD ONE ORIGINALS">ODD ONE ORIGINALS</option>
                    <option value="ODD ONE SPECIALS">ODD ONE SPECIALS</option>
                    <option value="Both Originals & Specials">Both Originals &amp; Specials</option>
                  </select>
                </div>

                <div className="odd-field">
                  <label htmlFor="odd-item">Product / design (optional)</label>
                  <input
                    id="odd-item"
                    name="product"
                    placeholder="Tell us which piece caught your eye"
                    value={product}
                    onChange={(e) => setProduct(e.target.value)}
                  />
                </div>

                <div className="odd-field">
                  <label>Preferred size (optional)</label>
                  <div className="flex flex-wrap gap-1.5 pt-1.5">
                    {(siteSettings.defaultSizes && siteSettings.defaultSizes.length > 0
                      ? siteSettings.defaultSizes.map((s) => s.split(' (')[0])
                      : SIZES
                    ).map((s) => {
                      const active = size === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          onClick={() => {
                            tactileAudio.playClick();
                            setSize(active ? '' : s);
                          }}
                          className={`odd-chip min-w-[38px] h-9 px-2.5 text-[10px] font-mono-luxury border transition-colors cursor-pointer ${active ? 'is-active' : ''
                            }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="odd-field full">
                  <label htmlFor="odd-message">Anything else? (optional)</label>
                  <textarea
                    id="odd-message"
                    name="message"
                    placeholder="Questions, colour preference, or what you'd like to see next..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
              </div>

              <div className="odd-form-foot">
                <p>
                  Registering is free and does not confirm an order or require payment. We&apos;ll
                  contact you when pre-orders open.
                </p>
                <button className="odd-btn" type="submit">
                  SEND MY INTEREST ↗
                </button>
              </div>
            </form>
          ) : (
            <div className="odd-form-success space-y-4">
              <div className="flex items-center justify-between border-b border-[#c5c2b8] pb-3">
                <div className="flex items-center gap-2">
                  <Check size={14} />
                  <span className="odd-micro">INTEREST REGISTERED</span>
                </div>
                <span className="odd-micro">{submittedPass.passCode}</span>
              </div>

              <p className="text-xs leading-relaxed text-[#111]">
                Thank you<strong>{submittedPass.name ? `, ${submittedPass.name}` : ''}</strong>.
                Your Drop 001 interest pass has been logged. We&apos;ll reach out via{' '}
                <strong>{submittedPass.phone || submittedPass.email}</strong> before public release.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-[10px] font-mono-luxury uppercase tracking-wider text-[#4a4943]">
                <div>
                  <span className="block text-[8px] text-[#77766f]">LINE</span>
                  <span>{submittedPass.category}</span>
                </div>
                <div>
                  <span className="block text-[8px] text-[#77766f]">PIECE</span>
                  <span>{submittedPass.product}</span>
                </div>
                <div>
                  <span className="block text-[8px] text-[#77766f]">SIZE</span>
                  <span>{submittedPass.size}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-5">
                <button
                  type="button"
                  className="odd-underlink"
                  onClick={() => setSubmittedPass(null)}
                >
                  REGISTER ANOTHER PIECE
                </button>
                {onNavigateCollection && (
                  <button
                    type="button"
                    className="odd-underlink"
                    onClick={() => {
                      tactileAudio.playClick();
                      onNavigateCollection(
                        submittedPass.category.includes('SPECIALS') ? 'specials' : 'originals'
                      );
                    }}
                  >
                    BROWSE STORE ↗
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Platform Flow & Benefits Strip */}
      <section className="odd-benefits">
        <div className="odd-benefit">
          <span>01</span>
          <div>
            <b>CHOOSE YOUR LINE</b>
            <span>Originals for everyday · Specials for drops</span>
          </div>
        </div>
        <div className="odd-benefit">
          <span>02</span>
          <div>
            <b>VIEW PRODUCT DETAILS</b>
            <span>Indian loom specs, GSM &amp; cut details</span>
          </div>
        </div>
        <div className="odd-benefit">
          <span>03</span>
          <div>
            <b>ACQUIRE OR REGISTER</b>
            <span>Buy Originals now · Show interest for Specials</span>
          </div>
        </div>
      </section>

      {/* Detail Study Lightbox Modal */}
      {activeStudy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn"
          onClick={() => setActiveStudy(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-[#eeede8] text-[#080808] border border-[#d1cfc8] overflow-hidden grid grid-cols-1 md:grid-cols-2 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close detail"
              onClick={() => setActiveStudy(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 bg-[#eeede8]/90 border border-[#d1cfc8] flex items-center justify-center hover:bg-[#080808] hover:text-white transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>

            <div className="aspect-[4/5] bg-[#dcdad4] overflow-hidden">
              <img
                src={activeStudy.image}
                alt={activeStudy.title}
                className="w-full h-full object-cover grayscale"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="odd-micro flex items-center gap-2" style={{ color: '#77766f' }}>
                  <Sparkles size={11} />
                  <span>
                    {activeStudy.index} / {activeStudy.category}
                  </span>
                </div>
                <h4 className="text-2xl font-bold tracking-tight">{activeStudy.title}</h4>
                <p className="text-xs leading-relaxed text-[#5e5c55]">{activeStudy.detail}</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-[#d1cfc8]">
                <button
                  type="button"
                  onClick={() =>
                    handleCategoryRegister(activeStudy.category, activeStudy.pieceName)
                  }
                  className="odd-btn w-full"
                >
                  REGISTER INTEREST FOR THIS PIECE ↗
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
