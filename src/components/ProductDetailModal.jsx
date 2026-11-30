import React, { useState, useEffect } from 'react';
import {
  X,
  Heart,
  ShoppingBag,
  Check,
  Ruler,
  Sparkles,
  ArrowRight,
  Calculator,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ShieldCheck,
} from 'lucide-react';
import { PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function ProductDetailModal({
  isOpen,
  onClose,
  product,
  onAddToCart,
  onOpenConcierge,
  currency = 'INR',
  wishlist = [],
  onToggleWishlist,
  onSelectProduct,
}) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('Standard');
  const [selectedSwatch, setSelectedSwatch] = useState('Standard');
  const [chapter, setChapter] = useState('overview'); // 'overview' | 'craft' | 'fit'
  const [sizeUnit, setSizeUnit] = useState('in');
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Interactive Weave Loupe
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const [calcHeight, setCalcHeight] = useState('180');
  const [calcWeight, setCalcWeight] = useState('78');
  const [fitRecommendation, setFitRecommendation] = useState('');

  useEffect(() => {
    if (!product) return;
    setActiveImageIndex(0);
    setSelectedSize(product.sizes?.[0]?.size || 'Standard');
    setSelectedSwatch(product.swatches?.[0]?.name || 'Standard');
    setAddedSuccess(false);
    setFitRecommendation('');
    setChapter('overview');
    setIsZoomed(false);
  }, [product]);

  // Keyboard plate navigation
  useEffect(() => {
    if (!isOpen || !product) return;
    const imgs = [product.primaryImage, product.secondaryImage, product.detailImage].filter(Boolean);
    const onKey = (e) => {
      if (e.key === 'ArrowRight' && imgs.length > 1) {
        setActiveImageIndex((i) => (i + 1) % imgs.length);
      } else if (e.key === 'ArrowLeft' && imgs.length > 1) {
        setActiveImageIndex((i) => (i - 1 + imgs.length) % imgs.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, product]);

  if (!isOpen || !product) return null;

  const images = [
    product.primaryImage,
    product.secondaryImage,
    product.detailImage,
  ].filter(Boolean);

  const plateLabels = ['SILHOUETTE', 'DRAPE', 'WEAVE'];

  const sameLineProducts = PRODUCTS.filter((p) => p.category === product.category);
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
      setFitRecommendation('Recommended: Taille I (38-40) for a sharp architectural drape.');
    } else if (w <= 85) {
      setFitRecommendation('Recommended: Taille II (42-44) for our signature atelier silhouette.');
    } else {
      setFitRecommendation('Recommended: Taille III (46-48) or Bespoke Fitting with our travelling tailor.');
    }
  };

  const pairedGarments = (product.pairWithIds || [])
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p) => p && p.category === product.category);

  const sizeGuideTable = [
    { size: 'Taille I', chestIn: '38-40"', chestCm: '96-102 cm', shoulderIn: '18.0"', shoulderCm: '45.7 cm', lengthIn: '31.5"', lengthCm: '80 cm' },
    { size: 'Taille II', chestIn: '42-44"', chestCm: '106-112 cm', shoulderIn: '19.0"', shoulderCm: '48.2 cm', lengthIn: '32.5"', lengthCm: '82.5 cm' },
    { size: 'Taille III', chestIn: '46-48"', chestCm: '116-122 cm', shoulderIn: '20.0"', shoulderCm: '50.8 cm', lengthIn: '33.5"', lengthCm: '85 cm' },
    { size: 'Bespoke', chestIn: 'Custom', chestCm: 'Custom', shoulderIn: 'Custom', shoulderCm: 'Custom', lengthIn: 'Custom', lengthCm: 'Custom' },
  ];

  const handleImageMouseMove = (e) => {
    if (!isZoomed) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#060607] text-[#f2ede4] flex flex-col animate-modal-slide">
      {/* ── 1. Unified Top Escort Bar (Identity + Chapters + Actions) ── */}
      <header className="border-b border-white/[0.06] bg-[#060607]/95 backdrop-blur-xl shrink-0">
        <div className="h-16 px-5 sm:px-10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono-luxury text-[10px] tracking-[0.28em] uppercase min-w-0">
            <span className="text-[#ddd6cb] shrink-0">ODD ON≡</span>
            <span className="text-white/20 shrink-0 hidden sm:inline">/</span>
            <span className="text-[#f2ede4] truncate hidden sm:inline">{product.name}</span>
          </div>

          {/* Unified Chapter Navigation (Desktop Center) */}
          <nav className="hidden lg:flex items-center gap-1 border border-white/[0.08] bg-white/[0.02] p-0.5">
            {[
              { id: 'overview', label: '01 · Overview' },
              { id: 'craft', label: '02 · Craft & Origin' },
              { id: 'fit', label: '03 · Fit & Pairings' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  tactileAudio.playClick();
                  setChapter(tab.id);
                }}
                className={`px-4 py-1.5 font-mono-luxury text-[9.5px] tracking-[0.18em] uppercase transition-all ${
                  chapter === tab.id
                    ? 'bg-[#ddd6cb] text-[#060607] font-bold'
                    : 'text-[#8c867d] hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {sameLineProducts.length > 1 && (
              <div className="hidden sm:flex items-center border border-white/10">
                <button
                  onClick={() => handleStepCommission(-1)}
                  className="p-2 text-[#9e9587] hover:text-[#ddd6cb] transition-colors"
                  title="Previous in Line"
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="px-2 font-mono-luxury text-[9.5px] tracking-widest text-[#7a756d]">
                  {String(currentLineIndex + 1).padStart(2, '0')} / {String(sameLineProducts.length).padStart(2, '0')}
                </span>
                <button
                  onClick={() => handleStepCommission(1)}
                  className="p-2 text-[#9e9587] hover:text-[#ddd6cb] transition-colors"
                  title="Next in Line"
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
              className={`px-3 py-2 border font-mono-luxury text-[10px] tracking-[0.2em] uppercase flex items-center gap-2 transition-all ${
                isWishlisted
                  ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-[#ddd6cb]'
                  : 'border-white/10 text-[#9e9587] hover:text-white hover:border-white/25'
              }`}
            >
              <Heart size={12} className={isWishlisted ? 'fill-[#ddd6cb]' : ''} />
              <span className="hidden sm:inline">{isWishlisted ? 'Saved' : 'Save'}</span>
            </button>

            <button
              onClick={onClose}
              className="px-3.5 py-2 border border-white/15 text-[#f2ede4] hover:border-[#ddd6cb] hover:text-[#ddd6cb] font-mono-luxury text-[10px] tracking-[0.22em] uppercase flex items-center gap-2 transition-colors"
            >
              <span>Exit</span>
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Mobile Chapter Bar */}
        <div className="lg:hidden flex items-center border-t border-white/[0.06] divide-x divide-white/[0.06]">
          {[
            { id: 'overview', label: '01 · Overview' },
            { id: 'craft', label: '02 · Craft' },
            { id: 'fit', label: '03 · Fit' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                tactileAudio.playClick();
                setChapter(tab.id);
              }}
              className={`flex-1 py-2.5 font-mono-luxury text-[9.5px] tracking-[0.18em] uppercase transition-all ${
                chapter === tab.id
                  ? 'bg-[#ddd6cb] text-[#060607] font-bold'
                  : 'text-[#8c867d]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* ── 2. Center Interactive Stage (Viewport-Locked, Zero Old-School Scroll Wall) ── */}
      <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-y-auto lg:overflow-hidden">
        {/* LEFT: Vertical Plate Rail + Kinetic Canvas (7 cols) */}
        <div className="lg:col-span-7 flex flex-col sm:flex-row bg-[#070605] border-b lg:border-b-0 lg:border-r border-white/[0.06] min-h-[440px] lg:min-h-0">
          {/* Vertical Plate Filmstrip Rail */}
          {images.length > 1 && (
            <div className="sm:w-24 p-4 sm:py-8 sm:px-4 flex sm:flex-col items-center justify-center gap-3 border-b sm:border-b-0 sm:border-r border-white/[0.06] shrink-0">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    tactileAudio.playClick();
                    setActiveImageIndex(idx);
                    setIsZoomed(false);
                  }}
                  className={`group relative w-14 sm:w-full aspect-[3/4] overflow-hidden border transition-all duration-300 ${
                    activeImageIndex === idx
                      ? 'border-[#ddd6cb] scale-105 shadow-[0_0_20px_rgba(221,214,203,0.25)]'
                      : 'border-white/10 opacity-40 hover:opacity-85'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 right-1 font-mono-luxury text-[8px] px-1 bg-black/80 text-[#ddd6cb]">
                    0{idx + 1}
                  </span>
                </button>
              ))}
            </div>
          )}

          {/* Main Interactive Plate */}
          <div
            onClick={() => {
              tactileAudio.playClick();
              setIsZoomed((z) => !z);
            }}
            onMouseMove={handleImageMouseMove}
            onMouseLeave={() => setIsZoomed(false)}
            className={`relative flex-1 overflow-hidden ${
              isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
            }`}
          >
            <img
              key={images[activeImageIndex]}
              src={images[activeImageIndex] || product.primaryImage}
              alt={product.name}
              className="w-full h-full object-cover object-center transition-transform duration-300 ease-out animate-fadeIn"
              style={{
                transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                transform: isZoomed ? 'scale(1.85)' : 'scale(1)',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060607] via-transparent to-[#060607]/30 pointer-events-none" />

            {/* Floating Plate Badges */}
            <div className="absolute top-6 left-6 right-6 flex items-center justify-between pointer-events-none">
              <span className="px-3 py-1 bg-[#060607]/80 backdrop-blur-md border border-[#ddd6cb]/35 text-[#ddd6cb] font-mono-luxury text-[9.5px] tracking-[0.26em] uppercase">
                {product.edition || 'ATELIER RUN'}
              </span>
              <span className="px-3 py-1 bg-[#060607]/80 backdrop-blur-md border border-white/15 text-[#b5aea3] font-mono-luxury text-[9px] tracking-[0.22em] uppercase flex items-center gap-1.5">
                <ZoomIn size={11} className="text-[#ddd6cb]" />
                {isZoomed ? '1.85x Loupe Active' : 'Click to Inspect Weave'}
              </span>
            </div>

            {/* Bottom Floating Plate Caption */}
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 pointer-events-none">
              <div>
                <span className="font-mono-luxury text-[9px] tracking-[0.3em] uppercase text-[#ddd6cb] block">
                  Plate 0{activeImageIndex + 1} · {plateLabels[activeImageIndex] || 'DETAIL'}
                </span>
                <span className="font-serif-luxury text-sm text-[#b5aea3]">
                  {product.mill}
                </span>
              </div>
              <span className="font-mono-luxury text-[10px] tracking-widest text-[#ddd6cb] uppercase">
                {product.weight}
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT: Kinetic 3-Chapter Dossier Panel (5 cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-10 lg:p-12 overflow-y-auto">
          <div className="space-y-7">
            {/* CHAPTER 1: OVERVIEW & CLAIM */}
            {chapter === 'overview' && (
              <div className="space-y-7 animate-fadeIn">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#ddd6cb]">
                      {product.category === 'specials'
                        ? 'Odd Ones Specials · Hooded'
                        : `Odd Ones Originals · ${product.garmentType}`}
                    </span>
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#8c867d] flex items-center gap-1">
                      <ShieldCheck size={12} className="text-[#ddd6cb]" />
                      Verified
                    </span>
                  </div>

                  <h1 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#f2ede4] leading-[1.12]">
                    {product.name}
                  </h1>
                  <p className="font-serif-luxury text-sm italic text-[#9e9587]">
                    {product.subtitle}
                  </p>
                </div>

                {/* Price + Remaining Units */}
                <div className="flex items-baseline justify-between py-4 border-y border-white/[0.06]">
                  <span className="font-mono-luxury text-2xl font-semibold text-[#f2ede4]">
                    {formatPrice(product)}
                  </span>
                  <span className="font-mono-luxury text-[10px] tracking-[0.2em] uppercase text-[#ddd6cb]">
                    {totalStock > 0 ? `${totalStock} Units Left` : 'Vault Allocation'}
                  </span>
                </div>

                {/* Finish Selector */}
                {product.swatches && (
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between font-mono-luxury text-[10px] tracking-[0.22em] uppercase">
                      <span className="text-[#7a756d]">Finish</span>
                      <span className="text-[#f2ede4]">{selectedSwatch}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.swatches.map((swatch) => (
                        <button
                          key={swatch.name}
                          onClick={() => {
                            tactileAudio.playClick();
                            setSelectedSwatch(swatch.name);
                          }}
                          className={`flex items-center gap-2 px-3 py-2 border font-mono-luxury text-[10px] transition-all ${
                            selectedSwatch === swatch.name
                              ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-white'
                              : 'border-white/10 text-[#9e9587] hover:border-white/25 hover:text-white'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-white/20"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span>{swatch.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Allocation */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono-luxury text-[10px] tracking-[0.22em] uppercase">
                    <span className="text-[#7a756d]">Size Allocation</span>
                    <button
                      onClick={() => {
                        tactileAudio.playClick();
                        setChapter('fit');
                      }}
                      className="text-[#ddd6cb] hover:text-white flex items-center gap-1 transition-colors"
                    >
                      <Ruler size={11} />
                      <span>Fit Guide</span>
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
                          className={`p-3 border text-left transition-all ${
                            isSelected
                              ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-[#f2ede4]'
                              : 'border-white/10 text-[#8c867d] hover:border-white/25 hover:text-white'
                          }`}
                        >
                          <div className="font-mono-luxury text-[11px] font-bold uppercase truncate">
                            {sizeObj.size.replace(' (Chest ', ' · ').replace(')', '')}
                          </div>
                          <div className={`font-mono-luxury text-[9.5px] mt-0.5 ${sizeObj.stock <= 2 ? 'text-[#ddd6cb]' : 'text-white/35'}`}>
                            {sizeObj.stock} available
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {/* CHAPTER 2: CRAFT & ORIGIN */}
            {chapter === 'craft' && (
              <div className="space-y-6 animate-fadeIn">
                <p className="font-serif-luxury text-base text-[#b5aea3] leading-relaxed">
                  {product.description}
                </p>

                <div className="grid grid-cols-1 gap-3 border border-white/[0.08] divide-y divide-white/[0.08]">
                  <div className="p-4 flex justify-between gap-4">
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase text-[#7a756d]">
                      Composition
                    </span>
                    <span className="font-serif-luxury text-sm text-[#f2ede4] text-right">
                      {product.fabric}
                    </span>
                  </div>
                  <div className="p-4 flex justify-between gap-4">
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase text-[#7a756d]">
                      Silhouette
                    </span>
                    <span className="font-serif-luxury text-sm text-[#f2ede4] text-right">
                      {product.cut}
                    </span>
                  </div>
                  <div className="p-4 flex justify-between gap-4">
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase text-[#7a756d]">
                      Presentation
                    </span>
                    <span className="font-serif-luxury text-sm text-[#ddd6cb] text-right">
                      Spanish Cedar Chest · 48h Escort
                    </span>
                  </div>
                </div>

                {product.sartorialDetails && (
                  <div className="space-y-2.5 pt-2">
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.25em] uppercase text-[#ddd6cb] block">
                      Sartorial Architecture
                    </span>
                    <ul className="space-y-2 font-serif-luxury text-sm text-[#a89e90]">
                      {product.sartorialDetails.map((detail, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="text-[#ddd6cb]">·</span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {/* CHAPTER 3: FIT & PAIRINGS */}
            {chapter === 'fit' && (
              <div className="space-y-6 animate-fadeIn">
                {/* Fit Predictor */}
                <div className="p-4 border border-[#ddd6cb]/30 bg-white/[0.02] space-y-3">
                  <span className="font-mono-luxury text-[10px] tracking-[0.22em] uppercase text-[#ddd6cb] flex items-center gap-2">
                    <Calculator size={12} /> Biella Fit Calibration
                  </span>
                  <form onSubmit={handleCalculateFit} className="grid grid-cols-2 gap-3 font-mono-luxury text-xs">
                    <div>
                      <label className="text-[9.5px] text-[#7a756d] block mb-1">Height (cm)</label>
                      <input
                        type="number"
                        value={calcHeight}
                        onChange={(e) => setCalcHeight(e.target.value)}
                        className="w-full p-2 bg-black/50 border border-white/10 text-white"
                      />
                    </div>
                    <div>
                      <label className="text-[9.5px] text-[#7a756d] block mb-1">Weight (kg)</label>
                      <input
                        type="number"
                        value={calcWeight}
                        onChange={(e) => setCalcWeight(e.target.value)}
                        className="w-full p-2 bg-black/50 border border-white/10 text-white"
                      />
                    </div>
                    <button
                      type="submit"
                      className="col-span-2 py-2 bg-[#ddd6cb] text-[#060607] font-bold uppercase tracking-[0.2em] text-[10px]"
                    >
                      Calculate Size
                    </button>
                  </form>
                  {fitRecommendation && (
                    <p className="font-serif-luxury text-xs italic text-emerald-400">
                      {fitRecommendation}
                    </p>
                  )}
                </div>

                {/* Measurements Table */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-luxury text-[10px] tracking-[0.22em] uppercase text-[#8c867d]">
                      Sovereign Cut Matrix
                    </span>
                    <div className="flex gap-1 font-mono-luxury text-[9.5px]">
                      <button
                        onClick={() => setSizeUnit('in')}
                        className={`px-2 py-0.5 border ${sizeUnit === 'in' ? 'border-[#ddd6cb] text-[#ddd6cb]' : 'border-white/10 text-white/50'}`}
                      >
                        IN
                      </button>
                      <button
                        onClick={() => setSizeUnit('cm')}
                        className={`px-2 py-0.5 border ${sizeUnit === 'cm' ? 'border-[#ddd6cb] text-[#ddd6cb]' : 'border-white/10 text-white/50'}`}
                      >
                        CM
                      </button>
                    </div>
                  </div>
                  <table className="w-full text-left font-mono-luxury text-[10.5px]">
                    <thead>
                      <tr className="border-b border-white/10 text-[#7a756d] text-[9px] uppercase">
                        <th className="pb-2">Size</th>
                        <th className="pb-2">Chest</th>
                        <th className="pb-2">Shoulder</th>
                        <th className="pb-2">Length</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.05] text-[#b5aea3]">
                      {sizeGuideTable.map((row) => (
                        <tr key={row.size}>
                          <td className="py-2 text-[#f2ede4]">{row.size}</td>
                          <td className="py-2">{sizeUnit === 'in' ? row.chestIn : row.chestCm}</td>
                          <td className="py-2">{sizeUnit === 'in' ? row.shoulderIn : row.shoulderCm}</td>
                          <td className="py-2">{sizeUnit === 'in' ? row.lengthIn : row.lengthCm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Paired Same-Line Commissions */}
                {pairedGarments.length > 0 && (
                  <div className="space-y-3 pt-2">
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.26em] uppercase text-[#ddd6cb] block">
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
                          className="group cursor-pointer flex items-center gap-3 p-2 border border-white/[0.08] hover:border-[#ddd6cb]/40 transition-colors"
                        >
                          <img
                            src={pair.primaryImage}
                            alt={pair.name}
                            className="w-12 aspect-[3/4] object-cover shrink-0"
                          />
                          <div className="min-w-0">
                            <div className="font-display-luxury text-xs text-[#f2ede4] truncate group-hover:text-[#ddd6cb]">
                              {pair.name}
                            </div>
                            <div className="font-mono-luxury text-[10px] text-[#7a756d]">
                              {formatPrice(pair)}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Persistent Bottom Action Dock */}
          <div className="pt-6 mt-6 border-t border-white/[0.06] space-y-2.5 shrink-0">
            <button
              onClick={handleAdd}
              className={`w-full py-4 font-mono-luxury text-[11px] font-bold tracking-[0.24em] uppercase transition-all flex items-center justify-center gap-3 ${
                addedSuccess
                  ? 'bg-emerald-500 text-[#060607]'
                  : 'bg-[#ddd6cb] hover:bg-[#ece6dc] text-[#060607]'
              }`}
            >
              {addedSuccess ? (
                <>
                  <Check size={15} />
                  <span>Allocated to Atelier Bag</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={15} />
                  <span>Claim Allocation · {selectedSize}</span>
                </>
              )}
            </button>

            <button
              onClick={() => {
                tactileAudio.playCardFlip();
                onOpenConcierge();
              }}
              className="w-full py-3 border border-white/15 hover:border-[#ddd6cb]/60 text-[#e0a96d] font-mono-luxury text-[10px] tracking-[0.22em] uppercase transition-colors flex items-center justify-center gap-2"
            >
              <Sparkles size={12} />
              <span>Request Private Fitting Escort</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
