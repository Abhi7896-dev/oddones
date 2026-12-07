import React, { useState, useEffect } from 'react';
import {
  X,
  ArrowLeft,
  Heart,
  ShoppingBag,
  Check,
  Ruler,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  ZoomIn,
  Bell,
} from 'lucide-react';
import { CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import ShowInterestModal from './ShowInterestModal';

export default function ProductDetailModal({
  isOpen,
  onClose,
  product,
  products = [],
  onAddToCart,
  onOpenConcierge,
  currency = 'INR',
  wishlist = [],
  onToggleWishlist,
  onSelectProduct,
  onNavigateCategory,
}) {
  const [selectedSize, setSelectedSize] = useState('Standard');
  const [selectedSwatch, setSelectedSwatch] = useState('Standard');
  const [sizeUnit, setSizeUnit] = useState('in');
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [openSection, setOpenSection] = useState('craft'); // 'craft' | 'fit' | null
  const [zoomedIdx, setZoomedIdx] = useState(null);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const [calcHeight, setCalcHeight] = useState('180');
  const [calcWeight, setCalcWeight] = useState('78');
  const [fitRecommendation, setFitRecommendation] = useState('');
  const [showInterestOpen, setShowInterestOpen] = useState(false);
  const [interestEmail, setInterestEmail] = useState('');
  const [interestSubmitted, setInterestSubmitted] = useState(false);

  useEffect(() => {
    if (!product) return;
    setSelectedSize(product.sizes?.[0]?.size || 'Standard');
    setSelectedSwatch(product.swatches?.[0]?.name || 'Standard');
    setAddedSuccess(false);
    setFitRecommendation('');
    setOpenSection('craft');
    setZoomedIdx(null);
    setShowInterestOpen(false);
    setInterestSubmitted(false);
  }, [product]);

  // Support browser/trackpad Back navigation while dossier is open
  useEffect(() => {
    if (!isOpen) return;
    window.history.pushState({ oddoneDossier: true }, '');
    const handlePopState = () => {
      onClose?.();
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const isUpcoming = product.category === 'upcoming';

  const activeSwatchObj = (product.swatches || []).find((s) => s.name === selectedSwatch);
  const effectivePrimaryImage = activeSwatchObj?.primaryImage || product.primaryImage;
  const effectiveSecondaryImage = activeSwatchObj?.secondaryImage || product.secondaryImage;
  const effectiveDetailImage = activeSwatchObj?.detailImage || product.detailImage;

  const images = [
    effectivePrimaryImage,
    effectiveSecondaryImage,
    effectiveDetailImage,
    ...(Array.isArray(product.extraImages) ? product.extraImages : []),
  ].filter(Boolean);

  const plateLabels = ['Silhouette', 'Drape', 'Weave Detail'];

  const sameLineProducts = products.filter((p) => p.category === product.category);
  const currentLineIndex = sameLineProducts.findIndex((p) => p.id === product.id);

  const handleStepCommission = (dir) => {
    if (sameLineProducts.length <= 1 || currentLineIndex === -1) return;
    tactileAudio.playClick();
    const nextIdx = (currentLineIndex + dir + sameLineProducts.length) % sameLineProducts.length;
    onSelectProduct(sameLineProducts[nextIdx]);
  };

  const isWishlisted = wishlist.includes(product.id);
  const totalStock = (product.sizes || []).reduce((acc, s) => acc + (s.stock || 0), 0);

  const getProductPrice = (p) => {
    if (currency === 'USD') return p.price;
    if (currency === 'EUR') return p.priceEur || Math.round(p.price * 0.92);
    if (currency === 'GBP') return p.priceGbp || Math.round(p.price * 0.78);
    return p.priceInr;
  };

  const formatPrice = (p) => {
    const curr = CURRENCIES[currency] || CURRENCIES.INR;
    const amount = getProductPrice(p);
    return `${curr.symbol}${amount.toLocaleString(curr.locale)}`;
  };

  const handleAdd = () => {
    tactileAudio.playClick();
    onAddToCart(product, selectedSize, selectedSwatch);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2400);
  };

  const handleCalculateFit = (e) => {
    e.preventDefault();
    tactileAudio.playClick();
    const w = parseFloat(calcWeight) || 75;
    if (w < 70) {
      setFitRecommendation('Recommended: Size I (38-40) for a sharp architectural drape.');
    } else if (w <= 85) {
      setFitRecommendation('Recommended: Size II (42-44) for our signature silhouette.');
    } else {
      setFitRecommendation('Recommended: Size III (46-48) or Custom Fit.');
    }
  };

  const pairedGarments = (product.pairWithIds || [])
    .map((id) => products.find((p) => p.id === id))
    .filter((p) => p && p.category === product.category);

  const sizeGuideTable = [
    { size: 'Size I', chestIn: '38-40"', chestCm: '96-102 cm', chestMm: '965-1016 mm', chestIntl: 'S · 38-40', shoulderIn: '18.0"', shoulderCm: '45.7 cm', shoulderMm: '457 mm', shoulderIntl: '46 IT/EU', lengthIn: '31.5"', lengthCm: '80 cm', lengthMm: '800 mm', lengthIntl: 'Regular' },
    { size: 'Size II', chestIn: '42-44"', chestCm: '106-112 cm', chestMm: '1067-1118 mm', chestIntl: 'M/L · 42-44', shoulderIn: '19.0"', shoulderCm: '48.2 cm', shoulderMm: '483 mm', shoulderIntl: '50 IT/EU', lengthIn: '32.5"', lengthCm: '82.5 cm', lengthMm: '826 mm', lengthIntl: 'Relaxed' },
    { size: 'Size III', chestIn: '46-48"', chestCm: '116-122 cm', chestMm: '1168-1219 mm', chestIntl: 'XL · 46-48', shoulderIn: '20.0"', shoulderCm: '50.8 cm', shoulderMm: '508 mm', shoulderIntl: '54 IT/EU', lengthIn: '33.5"', lengthCm: '85 cm', lengthMm: '851 mm', lengthIntl: 'Long' },
    { size: 'Bespoke', chestIn: 'Custom', chestCm: 'Custom', chestMm: 'Custom', chestIntl: 'Custom', shoulderIn: 'Custom', shoulderCm: 'Custom', shoulderMm: 'Custom', shoulderIntl: 'Custom', lengthIn: 'Custom', lengthCm: 'Custom', lengthMm: 'Custom', lengthIntl: 'Tailored' },
  ];

  const handleImageMouseMove = (idx, e) => {
    if (zoomedIdx !== idx) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="fixed inset-0 z-50 bg-white text-[#111111] overflow-y-auto animate-modal-slide">
      {/* ── Minimal Sticky Top Bar ── */}
      <header className="sticky top-0 z-20 h-16 px-5 sm:px-10 bg-white/95 backdrop-blur-md border-b border-[#E6E5E2] flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => {
              tactileAudio.playClick();
              onClose();
            }}
            className="px-3 py-1.5 border border-[#D4D3CE] hover:border-[#111111] text-[#111111] font-sans font-medium text-[11px] tracking-[0.14em] uppercase flex items-center gap-1.5 transition-colors shrink-0"
          >
            <ArrowLeft size={13} />
            <span>Back</span>
          </button>

          <div className="flex items-center gap-2 font-mono-luxury text-[10.5px] tracking-[0.18em] uppercase min-w-0">
            <button
              type="button"
              onClick={() => {
                tactileAudio.playClick();
                if (onNavigateCategory) {
                  onNavigateCategory(product.category);
                } else {
                  onClose();
                }
              }}
              className="px-2.5 py-1.5 border border-[#D4D3CE] hover:border-[#111111] hover:bg-[#111111] hover:text-white text-[#111111] transition-colors shrink-0 cursor-pointer"
              title={`View all ${product.category === 'specials' ? 'Specials' : 'Originals'}`}
            >
              {product.category === 'specials' ? 'Specials' : 'Originals'}
            </button>
            <span className="text-[#D4D3CE] hidden md:inline">/</span>
            <span className="text-[#111111] truncate hidden md:inline">{product.name}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {sameLineProducts.length > 1 && (
            <div className="hidden sm:flex items-center border border-[#E6E5E2]">
              <button
                onClick={() => handleStepCommission(-1)}
                className="p-2 text-[#666662] hover:text-[#111111] transition-colors"
                title="Previous Piece"
              >
                <ChevronLeft size={14} />
              </button>
              <span className="px-2 font-mono-luxury text-[9.5px] tracking-widest text-[#787873]">
                {String(currentLineIndex + 1).padStart(2, '0')} / {String(sameLineProducts.length).padStart(2, '0')}
              </span>
              <button
                onClick={() => handleStepCommission(1)}
                className="p-2 text-[#666662] hover:text-[#111111] transition-colors"
                title="Next Piece"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          )}

          <button
            onClick={() => {
              tactileAudio.playCardFlip();
              onToggleWishlist(product.id);
            }}
            className={`px-3 py-2 border font-mono-luxury text-[10px] tracking-[0.18em] uppercase flex items-center gap-2 transition-colors ${
              isWishlisted
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#D4D3CE] text-[#4A4A48] hover:text-[#111111] hover:border-[#111111]'
            }`}
          >
            <Heart size={12} className={isWishlisted ? 'fill-white' : ''} />
            <span className="hidden sm:inline">{isWishlisted ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </header>

      {/* ── Main Two-Column Editorial Dossier ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-10 py-6 lg:py-14 pb-28 lg:pb-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-start">
        {/* LEFT: Swipeable Snap Gallery on Mobile, Vertical Stack on Desktop (7 cols) */}
        <div className="lg:col-span-7 flex lg:block overflow-x-auto snap-x snap-mandatory gap-4 lg:space-y-6 pb-2 lg:pb-0 -mx-5 px-5 lg:mx-0 lg:px-0">
          {images.map((img, idx) => {
            const isZoomed = zoomedIdx === idx;
            return (
              <div key={`${selectedSwatch}-${idx}-${img}`} className="shrink-0 w-[85vw] sm:w-[70vw] lg:w-full snap-center space-y-2">
                <div
                  onClick={() => {
                    tactileAudio.playClick();
                    setZoomedIdx(isZoomed ? null : idx);
                  }}
                  onMouseMove={(e) => handleImageMouseMove(idx, e)}
                  onMouseLeave={() => setZoomedIdx(null)}
                  className={`relative aspect-[4/5] w-full overflow-hidden bg-[#F7F7F5] ${
                    isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} — ${plateLabels[idx] || 'Plate'}`}
                    className="w-full h-full object-contain transition-transform duration-300 ease-out"
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: isZoomed ? 'scale(1.85)' : 'scale(1)',
                    }}
                  />

                  <span className="absolute top-4 right-4 px-2.5 py-1 bg-white/90 border border-[#E6E5E2] text-[#4A4A48] font-mono-luxury text-[9px] tracking-[0.18em] uppercase flex items-center gap-1.5 pointer-events-none">
                    <ZoomIn size={11} className="text-[#111111]" />
                    {isZoomed ? '1.85x Zoom' : 'Inspect'}
                  </span>
                </div>

                <div className="flex items-center justify-between font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#787873] pt-0.5">
                  <span>
                    Plate 0{idx + 1} · {plateLabels[idx] || 'Detail'}
                  </span>
                  {idx === 0 && <span>{product.edition || 'Atelier Run'}</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT: Sticky Minimalist Dossier & Purchase Column (5 cols) */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-7 pb-12">
          {/* Title & Price */}
          <div className="space-y-3 pb-6 border-b border-[#E6E5E2]">
            <div className="flex items-center justify-between font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#787873]">
              <span>
                {product.category === 'specials'
                  ? 'Odd Ones Specials'
                  : isUpcoming
                  ? `Upcoming Release · ${product.garmentType || 'Drop'}`
                  : `Odd Ones Originals · ${product.garmentType}`}
              </span>
              <span>
                {product.category === 'specials'
                  ? 'By Interest'
                  : isUpcoming
                  ? 'Coming Soon'
                  : totalStock > 0
                  ? `${totalStock} Available`
                  : 'On Request'}
              </span>
            </div>

            <h1 className="font-display-luxury text-3xl sm:text-4xl font-normal text-[#111111] leading-[1.12]">
              {product.name}
            </h1>

            <p className="text-sm sm:text-base text-[#4A4A48]">
              {product.subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
              {product.showPrice !== false && (
                <div className="font-mono-luxury text-xl font-medium text-[#111111]">
                  {formatPrice(product)}
                </div>
              )}
              {!isUpcoming && (
                <span className="font-mono-luxury text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 border border-[#D4D3CE] text-[#4A4A48]">
                  {(() => {
                    const left =
                      Array.isArray(product.sizes) && product.sizes.length > 0
                        ? totalStock
                        : Number(product.allocationRemaining ?? 0);
                    return left > 0
                      ? `${left} ${left === 1 ? 'Piece' : 'Pieces'} Left`
                      : 'Sold Out';
                  })()}
                </span>
              )}
            </div>
          </div>

          {/* Finish Swatches */}
          {product.swatches && (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between font-mono-luxury text-[10px] tracking-[0.2em] uppercase">
                <span className="text-[#787873]">Finish</span>
                <span className="text-[#111111] font-medium">{selectedSwatch}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.swatches.map((swatch) => (
                  <button
                    key={swatch.name}
                    onClick={() => {
                      tactileAudio.playClick();
                      setSelectedSwatch(swatch.name);
                      setZoomedIdx(null);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 border font-mono-luxury text-[10px] transition-colors cursor-pointer ${
                      selectedSwatch === swatch.name
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#D4D3CE] text-[#4A4A48] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    {swatch.primaryImage ? (
                      <img
                        src={swatch.primaryImage}
                        alt=""
                        className="w-4 h-5 object-cover border border-black/15 shrink-0"
                      />
                    ) : (
                      <span
                        className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                        style={{ backgroundColor: swatch.hex }}
                      />
                    )}
                    <span>{swatch.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Size Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between font-mono-luxury text-[10px] tracking-[0.2em] uppercase">
              <span className="text-[#787873]">Size</span>
              <button
                onClick={() => {
                  tactileAudio.playClick();
                  setOpenSection(openSection === 'fit' ? null : 'fit');
                }}
                className="text-[#111111] hover:opacity-70 flex items-center gap-1 underline underline-offset-4"
              >
                <Ruler size={11} />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {product.sizes?.map((sizeObj) => {
                const isSelected = selectedSize === sizeObj.size;
                return (
                  <button
                    key={sizeObj.size}
                    onClick={() => {
                      tactileAudio.playClick();
                      setSelectedSize(sizeObj.size);
                    }}
                    className={`p-3 border text-left transition-colors ${
                      isSelected
                        ? 'border-[#111111] bg-[#111111] text-white'
                        : 'border-[#D4D3CE] text-[#4A4A48] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                  >
                    <div className="font-mono-luxury text-[11px] font-medium uppercase truncate">
                      {sizeObj.size.replace(' (Chest ', ' · ').replace(')', '')}
                    </div>
                    {!isUpcoming && (
                      <div
                        className={`font-mono-luxury text-[9.5px] mt-0.5 ${
                          isSelected ? 'text-white/75' : 'text-[#787873]'
                        }`}
                      >
                        {Number(sizeObj.stock || 0) > 0
                          ? `${sizeObj.stock} ${Number(sizeObj.stock) === 1 ? 'piece' : 'pieces'} left`
                          : 'Sold out'}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary Actions */}
          <div className="space-y-2.5 pt-1">
            {product.category !== 'specials' && !isUpcoming && (
              <button
                onClick={handleAdd}
                className={`w-full py-4 font-mono-luxury text-[11px] font-medium tracking-[0.22em] uppercase transition-colors flex items-center justify-center gap-3 ${
                  addedSuccess
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#111111] hover:bg-[#2B2B29] text-white'
                }`}
              >
                {addedSuccess ? (
                  <>
                    <Check size={15} />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={15} />
                    <span>Add to Bag · {selectedSize}</span>
                  </>
                )}
              </button>
            )}

            {isUpcoming && (
              <button
                onClick={() => {
                  tactileAudio.playCardFlip();
                  setShowInterestOpen(true);
                }}
                className={`w-full py-4 font-mono-luxury text-[11px] font-medium tracking-[0.22em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  interestSubmitted
                    ? 'bg-emerald-700 text-white'
                    : 'bg-[#111111] hover:bg-[#2B2B29] text-white'
                }`}
              >
                {interestSubmitted ? (
                  <>
                    <Check size={15} />
                    <span>Notification Set</span>
                  </>
                ) : (
                  <>
                    <Bell size={15} />
                    <span>Notify Me</span>
                  </>
                )}
              </button>
            )}

            {product.category === 'specials' && (
              <button
                onClick={() => {
                  tactileAudio.playCardFlip();
                  setShowInterestOpen(true);
                }}
                className={`w-full py-3.5 border font-mono-luxury text-[10.5px] tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer ${
                  interestSubmitted
                    ? 'border-emerald-700 bg-emerald-700/10 text-emerald-800 font-medium'
                    : 'border-[#111111] bg-[#111111] text-white hover:opacity-90'
                }`}
              >
                {interestSubmitted ? (
                  <>
                    <Check size={13} />
                    <span>Interest Recorded · {selectedSize}</span>
                  </>
                ) : (
                  <span>Show Interest</span>
                )}
              </button>
            )}
          </div>

          {/* Clean Accordion Dossier Sections */}
          <div className="border-t border-[#E6E5E2] divide-y divide-[#E6E5E2]">
            {/* 1. Craft & Provenance */}
            <div>
              <button
                onClick={() => setOpenSection(openSection === 'craft' ? null : 'craft')}
                className="w-full py-4 flex items-center justify-between font-mono-luxury text-[10.5px] tracking-[0.2em] uppercase text-[#111111]"
              >
                <span>Fabric &amp; Details</span>
                {openSection === 'craft' ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {openSection === 'craft' && (
                <div className="pb-5 space-y-4 animate-fadeIn">
                  <p className="text-sm text-[#3D3D3A] leading-relaxed">
                    {product.description}
                  </p>

                  <div className="border border-[#E6E5E2] divide-y divide-[#E6E5E2] text-xs">
                    <div className="p-3 flex justify-between gap-4">
                      <span className="font-mono-luxury text-[9.5px] uppercase tracking-wider text-[#787873]">
                        Composition
                      </span>
                      <span className="font-serif-luxury text-[#111111] text-right">
                        {product.fabric}
                      </span>
                    </div>
                    <div className="p-3 flex justify-between gap-4">
                      <span className="font-mono-luxury text-[9.5px] uppercase tracking-wider text-[#787873]">
                        Silhouette
                      </span>
                      <span className="font-serif-luxury text-[#111111] text-right">
                        {product.cut}
                      </span>
                    </div>
                    <div className="p-3 flex justify-between gap-4">
                      <span className="font-mono-luxury text-[9.5px] uppercase tracking-wider text-[#787873]">
                        Weight
                      </span>
                      <span className="font-serif-luxury text-[#111111] text-right">
                        {product.weight}
                      </span>
                    </div>
                  </div>

                  {product.sartorialDetails && product.sartorialDetails.length > 0 && (
                    <div className="space-y-2 pt-1">
                      <div className="font-mono-luxury text-[9.5px] uppercase tracking-[0.18em] text-[#787873]">
                        Fabric &amp; Usage Details
                      </div>
                      <ul className="space-y-1.5 text-sm text-[#3D3D3A]">
                        {product.sartorialDetails.map((detail, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-[#111111]">·</span>
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 2. Size Guide & Fit Calibration */}
            <div>
              <button
                onClick={() => setOpenSection(openSection === 'fit' ? null : 'fit')}
                className="w-full py-4 flex items-center justify-between font-mono-luxury text-[10.5px] tracking-[0.2em] uppercase text-[#111111]"
              >
                <span>Fit &amp; Measurements</span>
                {openSection === 'fit' ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
              </button>

              {openSection === 'fit' && (
                <div className="pb-5 space-y-5 animate-fadeIn">
                  <div className="p-4 bg-[#F7F7F5] border border-[#E6E5E2] space-y-3">
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#111111] block">
                      Fit Calibration
                    </span>
                    <form onSubmit={handleCalculateFit} className="grid grid-cols-2 gap-2.5 font-mono-luxury text-xs">
                      <div>
                        <label className="text-[9px] text-[#787873] block mb-1">Height (cm)</label>
                        <input
                          type="number"
                          value={calcHeight}
                          onChange={(e) => setCalcHeight(e.target.value)}
                          className="w-full p-2 bg-white border border-[#D4D3CE] text-[#111111]"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] text-[#787873] block mb-1">Weight (kg)</label>
                        <input
                          type="number"
                          value={calcWeight}
                          onChange={(e) => setCalcWeight(e.target.value)}
                          className="w-full p-2 bg-white border border-[#D4D3CE] text-[#111111]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="col-span-2 py-2 bg-[#111111] text-white uppercase tracking-[0.2em] text-[10px]"
                      >
                        Calculate Size
                      </button>
                    </form>
                    {fitRecommendation && (
                      <p className="font-serif-luxury text-xs italic text-emerald-700">
                        {fitRecommendation}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#787873]">
                        Cut Matrix
                      </span>
                      <div className="flex gap-1 font-mono-luxury text-[9px]">
                        {[
                          { id: 'in', label: 'IN' },
                          { id: 'cm', label: 'CM' },
                          { id: 'mm', label: 'MM' },
                          { id: 'intl', label: 'INTL' },
                        ].map((u) => (
                          <button
                            key={u.id}
                            onClick={() => setSizeUnit(u.id)}
                            className={`px-2 py-0.5 border ${
                              sizeUnit === u.id
                                ? 'border-[#111111] bg-[#111111] text-white'
                                : 'border-[#D4D3CE] text-[#666662]'
                            }`}
                          >
                            {u.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <table className="w-full text-left font-mono-luxury text-[10px]">
                      <thead>
                        <tr className="border-b border-[#E6E5E2] text-[#787873] text-[9px] uppercase">
                          <th className="pb-2">Size</th>
                          <th className="pb-2">Chest</th>
                          <th className="pb-2">Shoulder</th>
                          <th className="pb-2">Length</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#F0EFEC] text-[#4A4A48]">
                        {sizeGuideTable.map((row) => (
                          <tr key={row.size}>
                            <td className="py-2 text-[#111111] font-medium">{row.size}</td>
                            <td className="py-2">
                              {sizeUnit === 'in'
                                ? row.chestIn
                                : sizeUnit === 'cm'
                                ? row.chestCm
                                : sizeUnit === 'mm'
                                ? row.chestMm
                                : row.chestIntl}
                            </td>
                            <td className="py-2">
                              {sizeUnit === 'in'
                                ? row.shoulderIn
                                : sizeUnit === 'cm'
                                ? row.shoulderCm
                                : sizeUnit === 'mm'
                                ? row.shoulderMm
                                : row.shoulderIntl}
                            </td>
                            <td className="py-2">
                              {sizeUnit === 'in'
                                ? row.lengthIn
                                : sizeUnit === 'cm'
                                ? row.lengthCm
                                : sizeUnit === 'mm'
                                ? row.lengthMm
                                : row.lengthIntl}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Paired Pieces */}
          {pairedGarments.length > 0 && (
            <div className="space-y-3 pt-2">
              <span className="font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase text-[#787873] block">
                Pair Within {product.category === 'specials' ? 'Specials' : 'Originals'}
              </span>
              <div className="grid grid-cols-2 gap-3">
                {pairedGarments.slice(0, 2).map((pair) => (
                  <div
                    key={pair.id}
                    onClick={() => {
                      tactileAudio.playClick();
                      onSelectProduct(pair);
                    }}
                    className="group cursor-pointer flex items-center gap-3 p-2.5 border border-[#E6E5E2] hover:border-[#111111] transition-colors"
                  >
                    <img
                      src={pair.primaryImage}
                      alt={pair.name}
                      className="w-12 aspect-[3/4] object-cover shrink-0 bg-[#F7F7F5]"
                    />
                    <div className="min-w-0">
                      <div className="font-display-luxury text-xs text-[#111111] truncate">
                        {pair.name}
                      </div>
                      <div className="font-mono-luxury text-[10px] text-[#666662]">
                        {formatPrice(pair)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sticky Mobile Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E6E5E2] px-5 py-3 flex items-center justify-between gap-4 shadow-[0_-8px_24px_rgba(17,17,17,0.06)]">
        <div>
          <span className="font-mono-luxury text-[9px] uppercase tracking-wider text-[#787873] block">
            {selectedSize.split(' (')[0]}
          </span>
          {product.showPrice !== false && (
            <span className="font-mono-luxury text-sm font-semibold text-[#111111]">
              {formatPrice(product)}
            </span>
          )}
        </div>

        {product.category === 'specials' || isUpcoming ? (
          <button
            onClick={() => {
              tactileAudio.playClick();
              setShowInterestOpen(true);
            }}
            className={`flex-1 max-w-[220px] py-3 font-mono-luxury text-[10.5px] font-medium tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 ${
              interestSubmitted
                ? 'bg-emerald-700 text-white'
                : 'bg-[#111111] text-white'
            }`}
          >
            {interestSubmitted ? (
              <>
                <Check size={14} />
                <span>{isUpcoming ? 'Notification Set' : 'Recorded'}</span>
              </>
            ) : (
              <span>{isUpcoming ? 'Notify Me' : 'Show Interest'}</span>
            )}
          </button>
        ) : (
          <button
            onClick={handleAdd}
            className={`flex-1 max-w-[220px] py-3 font-mono-luxury text-[10.5px] font-medium tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 ${
              addedSuccess
                ? 'bg-emerald-700 text-white'
                : 'bg-[#111111] text-white'
            }`}
          >
            {addedSuccess ? (
              <>
                <Check size={14} />
                <span>Added</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>Add to Bag</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* 3D Theme-Based Show Interest Modal */}
      <ShowInterestModal
        isOpen={showInterestOpen}
        onClose={() => setShowInterestOpen(false)}
        product={{ ...product, primaryImage: effectivePrimaryImage }}
        selectedSize={selectedSize}
        selectedSwatch={selectedSwatch}
        onSuccess={() => setInterestSubmitted(true)}
      />
    </div>
  );
}
