import React, { useState, useMemo, useEffect } from 'react';
import { Heart, Check, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS, SUBCATEGORIES, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

const toRoman = (n) => {
  const map = [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  let num = n;
  let r = '';
  map.forEach(([v, s]) => {
    while (num >= v) {
      r += s;
      num -= v;
    }
  });
  return r;
};

export default function ProductCatalog({
  activeCategory = 'all',
  setActiveCategory,
  onSelectProduct,
  onAddToCart,
  wishlist = [],
  onToggleWishlist,
  currency = 'INR',
}) {
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [viewMode, setViewMode] = useState('salon'); // 'salon' | 'strip'
  const [activeIndex, setActiveIndex] = useState(0);
  const [stageImageIdx, setStageImageIdx] = useState(0);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);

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

  const filteredProducts = useMemo(() => {
    let result = [...PRODUCTS];
    if (activeCategory && activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (activeCategory === 'originals' && selectedSubcategory !== 'all') {
      result = result.filter((p) => p.garmentType === selectedSubcategory);
    }
    return result;
  }, [activeCategory, selectedSubcategory]);

  useEffect(() => {
    setActiveIndex(0);
    setStageImageIdx(0);
  }, [activeCategory, selectedSubcategory]);

  const activeProduct = filteredProducts[activeIndex] || filteredProducts[0] || null;

  const activeImages = useMemo(() => {
    if (!activeProduct) return [];
    return [
      activeProduct.primaryImage,
      activeProduct.secondaryImage,
      activeProduct.detailImage,
    ].filter(Boolean);
  }, [activeProduct]);

  const handleQuickAdd = (product, sizeObj, e) => {
    e.stopPropagation();
    tactileAudio.playClick();
    onAddToCart(product, sizeObj.size, product.swatches?.[0]?.name || 'Natural');
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 1800);
  };

  const handleStep = (dir) => {
    if (filteredProducts.length <= 1) return;
    tactileAudio.playClick();
    setStageImageIdx(0);
    setActiveIndex((prev) => (prev + dir + filteredProducts.length) % filteredProducts.length);
  };

  return (
    <section
      id="catalog-section"
      className="w-full max-w-7xl mx-auto px-5 sm:px-10 py-16 space-y-10"
    >
      {/* ── Minimal Header ── */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/[0.06]">
        <div className="space-y-2">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ddd6cb]" />
            <span className="font-mono-luxury text-[10px] tracking-[0.32em] uppercase text-[#ddd6cb]">
              {activeCategory === 'specials'
                ? 'ODD ON≡ · Hooded Sculptures'
                : activeCategory === 'originals'
                ? 'ODD ON≡ · T-Shirts · Shirts · Hoodies'
                : 'Private Viewing Room'}
            </span>
          </div>
          <h2 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#f2ede4] tracking-tight">
            {activeCategory === 'specials'
              ? 'Odd Ones Specials'
              : activeCategory === 'originals'
              ? 'Odd Ones Originals'
              : 'The Atelier Commissions'}
          </h2>
        </div>

        {/* Orientation Toggle + Count */}
        <div className="flex items-center gap-4">
          <div className="flex items-center border border-white/[0.08] bg-white/[0.02] p-0.5">
            <button
              onClick={() => {
                tactileAudio.playClick();
                setViewMode('salon');
              }}
              className={`px-3.5 py-1.5 font-mono-luxury text-[10px] tracking-[0.2em] uppercase transition-all ${
                viewMode === 'salon'
                  ? 'bg-[#ddd6cb] text-[#060607] font-bold'
                  : 'text-[#9e9587] hover:text-white'
              }`}
            >
              Salon Escort
            </button>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setViewMode('strip');
              }}
              className={`px-3.5 py-1.5 font-mono-luxury text-[10px] tracking-[0.2em] uppercase transition-all ${
                viewMode === 'strip'
                  ? 'bg-[#ddd6cb] text-[#060607] font-bold'
                  : 'text-[#9e9587] hover:text-white'
              }`}
            >
              Editorial Zig-Zag
            </button>
          </div>
          <span className="font-mono-luxury text-[10px] tracking-widest uppercase text-[#7a756d] hidden sm:inline">
            {filteredProducts.length} / {PRODUCTS.length}
          </span>
        </div>
      </div>

      {/* ── Discipline Switcher & Originals Silhouette Filter ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {[
            { id: 'all', label: 'All Commissions' },
            { id: 'specials', label: 'Odd Ones Specials' },
            { id: 'originals', label: 'Odd Ones Originals' },
          ].map((cat) => {
            const isActiveCat = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  tactileAudio.playClick();
                  setActiveCategory(cat.id);
                  setSelectedSubcategory('all');
                }}
                className={`px-4 py-1.5 font-mono-luxury text-[10px] tracking-[0.2em] uppercase whitespace-nowrap border transition-all ${
                  isActiveCat
                    ? 'border-[#ddd6cb] bg-[#ddd6cb] text-[#060607] font-bold'
                    : 'border-[#ddd6cb]/12 text-[#8c867d] hover:text-[#f2ede4] hover:border-[#ddd6cb]/35'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {activeCategory === 'originals' && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1 animate-fadeIn">
            <span className="font-mono-luxury text-[9px] tracking-widest uppercase text-[#7a756d] mr-1 shrink-0">
              Silhouette:
            </span>
            {SUBCATEGORIES.originals.map((sub) => {
              const isSub = selectedSubcategory === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    tactileAudio.playClick();
                    setSelectedSubcategory(sub.id);
                  }}
                  className={`px-3.5 py-1.5 font-mono-luxury text-[10px] tracking-wider uppercase whitespace-nowrap border transition-all ${
                    isSub
                      ? 'border-[#ddd6cb] bg-[#ddd6cb]/15 text-[#f2ede4] font-bold'
                      : 'border-white/[0.08] text-white/45 hover:text-white hover:border-white/25'
                  }`}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* ── Empty State ── */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center space-y-5">
          <p className="font-serif-luxury text-xl text-[#9e9587]">
            No commissions active in this selection.
          </p>
          <button
            onClick={() => {
              tactileAudio.playClick();
              setActiveCategory('all');
              setSelectedSubcategory('all');
            }}
            className="px-7 py-3 bg-[#ddd6cb] text-[#060607] font-mono-luxury text-[11px] tracking-[0.22em] uppercase font-semibold"
          >
            View All Commissions
          </button>
        </div>
      ) : viewMode === 'salon' && activeProduct ? (
        /* ═══════════════════════════════════════════════════════
           MODE 1: PRIVATE SALON ESCORT (LEDGER + LIVE STAGE)
        ═══════════════════════════════════════════════════════ */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Commission Ledger (5 cols) */}
          <div className="lg:col-span-5 divide-y divide-white/[0.06] border-t border-b border-white/[0.06]">
            {filteredProducts.map((product, idx) => {
              const isSelected = idx === activeIndex;
              const serial = `ODD-${toRoman(idx + 1)}`;
              return (
                <div
                  key={product.id}
                  onMouseEnter={() => {
                    if (activeIndex !== idx) {
                      setActiveIndex(idx);
                      setStageImageIdx(0);
                    }
                  }}
                  onClick={() => {
                    tactileAudio.playClick();
                    setActiveIndex(idx);
                    setStageImageIdx(0);
                    onSelectProduct(product);
                  }}
                  className={`group py-4 px-3 cursor-pointer transition-all duration-300 flex items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-white/[0.035] border-l-2 border-l-[#ddd6cb]'
                      : 'hover:bg-white/[0.015] border-l-2 border-l-transparent'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-mono-luxury text-[10px] tracking-[0.22em] shrink-0 transition-colors ${
                        isSelected ? 'text-[#ddd6cb]' : 'text-[#5e584f]'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3
                        className={`font-display-luxury text-base sm:text-lg font-light truncate transition-colors ${
                          isSelected ? 'text-[#f2ede4]' : 'text-[#a89e90] group-hover:text-[#f2ede4]'
                        }`}
                      >
                        {product.name}
                      </h3>
                      <div className="flex items-center gap-2 mt-0.5 font-mono-luxury text-[9.5px] tracking-[0.18em] uppercase text-[#7a756d]">
                        <span className={product.category === 'specials' ? 'text-[#ddd6cb]/80' : ''}>
                          {product.category === 'specials' ? 'Specials' : 'Originals'}
                        </span>
                        <span>·</span>
                        <span className="truncate">{serial}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className={`font-mono-luxury text-xs transition-colors ${
                        isSelected ? 'text-[#f2ede4]' : 'text-[#7a756d]'
                      }`}
                    >
                      {formatPrice(product)}
                    </span>
                    <ArrowRight
                      size={13}
                      className={`transition-all duration-300 ${
                        isSelected
                          ? 'text-[#ddd6cb] translate-x-0 opacity-100'
                          : 'text-[#7a756d] -translate-x-1 opacity-0 group-hover:opacity-60 group-hover:translate-x-0'
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* RIGHT: Live Escort Stage (7 cols) */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div
              key={activeProduct.id}
              className="grid grid-cols-1 md:grid-cols-12 border border-white/[0.08] bg-[#0b0b0d] animate-fadeIn"
            >
              {/* Stage Visual (7 cols inside stage) */}
              <div
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct(activeProduct);
                }}
                className="md:col-span-7 relative aspect-[3/4] overflow-hidden bg-[#0e0e11] cursor-pointer group"
              >
                <img
                  src={activeImages[stageImageIdx] || activeProduct.primaryImage}
                  alt={activeProduct.name}
                  className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/80 via-transparent to-[#060607]/20 pointer-events-none" />

                {/* Top Meta */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                  <span className="font-mono-luxury text-[9.5px] tracking-[0.28em] uppercase px-2.5 py-1 bg-[#060607]/80 border border-[#ddd6cb]/30 text-[#ddd6cb]">
                    {activeProduct.edition || `ODD-${toRoman(activeIndex + 1)}`}
                  </span>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      tactileAudio.playCardFlip();
                      onToggleWishlist(activeProduct.id);
                    }}
                    className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                      wishlist.includes(activeProduct.id)
                        ? 'bg-[#ddd6cb] border-[#ddd6cb] text-[#060607]'
                        : 'bg-[#060607]/70 border-white/15 text-white/75 hover:text-white'
                    }`}
                    title="Save to Wishlist"
                  >
                    <Heart
                      size={14}
                      className={wishlist.includes(activeProduct.id) ? 'fill-[#060607]' : ''}
                    />
                  </button>
                </div>

                {/* Image Switcher Dots (01 / 02 / 03) */}
                {activeImages.length > 1 && (
                  <div className="absolute bottom-4 left-4 flex items-center gap-1.5 z-10">
                    {activeImages.map((_, i) => (
                      <button
                        key={i}
                        onClick={(e) => {
                          e.stopPropagation();
                          tactileAudio.playClick();
                          setStageImageIdx(i);
                        }}
                        className={`px-2 py-0.5 font-mono-luxury text-[9px] tracking-widest border transition-all ${
                          stageImageIdx === i
                            ? 'bg-[#ddd6cb] text-[#060607] border-[#ddd6cb] font-bold'
                            : 'bg-[#060607]/75 text-white/60 border-white/15 hover:text-white'
                        }`}
                      >
                        0{i + 1}
                      </button>
                    ))}
                  </div>
                )}

                {/* Stepper Arrows */}
                <div className="absolute bottom-4 right-4 flex items-center gap-1 z-10">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStep(-1);
                    }}
                    className="w-8 h-8 flex items-center justify-center bg-[#060607]/80 border border-white/15 text-white/75 hover:text-[#ddd6cb] hover:border-[#ddd6cb]/40 transition-colors"
                    title="Previous Commission"
                  >
                    <ChevronLeft size={14} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleStep(1);
                    }}
                    className="w-8 h-8 flex items-center justify-center bg-[#060607]/80 border border-white/15 text-white/75 hover:text-[#ddd6cb] hover:border-[#ddd6cb]/40 transition-colors"
                    title="Next Commission"
                  >
                    <ChevronRight size={14} />
                  </button>
                </div>
              </div>

              {/* Stage Dossier (5 cols inside stage) */}
              <div className="md:col-span-5 p-6 sm:p-7 flex flex-col justify-between space-y-6 border-t md:border-t-0 md:border-l border-white/[0.06]">
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono-luxury text-[9.5px] tracking-[0.25em] uppercase">
                    <span className="text-[#ddd6cb]">
                      {activeProduct.category === 'specials' ? 'Specials' : 'Originals'} · {activeProduct.garmentType}
                    </span>
                    <span className="text-[#7a756d]">
                      {String(activeIndex + 1).padStart(2, '0')} / {String(filteredProducts.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display-luxury text-2xl font-light text-[#f2ede4] leading-snug">
                      {activeProduct.name}
                    </h3>
                    <p className="mt-1.5 font-serif-luxury text-sm italic text-[#9e9587] leading-relaxed">
                      {activeProduct.subtitle}
                    </p>
                  </div>

                  <div className="font-mono-luxury text-lg font-semibold text-[#f2ede4]">
                    {formatPrice(activeProduct)}
                  </div>

                  <p className="font-serif-luxury text-xs text-[#a89e90] leading-relaxed line-clamp-3">
                    {activeProduct.description}
                  </p>

                  {/* Provenance Spec */}
                  <div className="pt-3 border-t border-white/[0.06] space-y-2 font-mono-luxury text-[10px]">
                    <div className="flex justify-between gap-2">
                      <span className="text-[#7a756d] uppercase tracking-wider">Origin</span>
                      <span className="text-[#b5aea3] text-right truncate">{activeProduct.mill}</span>
                    </div>
                    <div className="flex justify-between gap-2">
                      <span className="text-[#7a756d] uppercase tracking-wider">Fabric</span>
                      <span className="text-[#b5aea3] text-right truncate">{activeProduct.fabric}</span>
                    </div>
                  </div>
                </div>

                {/* Quick Reserve + Enter Private Viewing */}
                <div className="space-y-4 pt-2">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono-luxury text-[9px] tracking-[0.22em] uppercase text-[#7a756d]">
                        Quick Allocation
                      </span>
                      {recentlyAddedId === activeProduct.id && (
                        <span className="font-mono-luxury text-[9.5px] text-emerald-400 flex items-center gap-1">
                          <Check size={11} /> Claimed
                        </span>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProduct.sizes?.map((s) => (
                        <button
                          key={s.size}
                          onClick={(e) => handleQuickAdd(activeProduct, s, e)}
                          className="px-2.5 py-1.5 border border-white/15 text-[#b5aea3] hover:bg-[#ddd6cb] hover:text-[#060607] hover:border-[#ddd6cb] font-mono-luxury text-[10px] tracking-wider uppercase transition-colors"
                          title={`Stock: ${s.stock} left`}
                        >
                          {s.size.replace('Taille ', 'T').replace('Size ', '')}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      tactileAudio.playClick();
                      onSelectProduct(activeProduct);
                    }}
                    className="w-full py-3.5 bg-[#ddd6cb] hover:bg-[#ece6dc] text-[#060607] font-mono-luxury text-[10.5px] font-bold tracking-[0.22em] uppercase transition-all flex items-center justify-center gap-2"
                  >
                    <span>Inspect Dossier</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ═══════════════════════════════════════════════════════
           MODE 2: EDITORIAL ZIG-ZAG RUNWAY SPREADS
        ═══════════════════════════════════════════════════════ */
        <div className="space-y-24 pt-6">
          {filteredProducts.map((product, idx) => {
            const isWishlisted = wishlist.includes(product.id);
            const isRecent = recentlyAddedId === product.id;
            const isReversed = idx % 2 === 1;
            const serial = `ODD-${toRoman(idx + 1)}-${String(idx + 1).padStart(3, '0')}`;

            return (
              <article
                key={product.id}
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct(product);
                }}
                className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center cursor-pointer"
              >
                {/* Ghosted Architectural Index Number */}
                <div
                  className={`pointer-events-none select-none hidden lg:block absolute -top-10 font-display-luxury text-[110px] leading-none font-light text-white/[0.025] group-hover:text-[#ddd6cb]/[0.06] transition-colors duration-700 ${
                    isReversed ? 'left-4' : 'right-4'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </div>

                {/* Image Plate (6 cols, alternates Left / Right) */}
                <div
                  className={`lg:col-span-6 relative ${
                    isReversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0e0e11] border border-white/[0.08] group-hover:border-[#ddd6cb]/45 transition-all duration-700 shadow-[0_30px_80px_rgba(0,0,0,0.65)] group-hover:-translate-y-1.5">
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    {product.secondaryImage && (
                      <img
                        src={product.secondaryImage}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        loading="lazy"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060607]/80 via-transparent to-[#060607]/20 pointer-events-none" />

                    {/* Top Serial & Wishlist */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                      <span className="font-mono-luxury text-[9.5px] tracking-[0.28em] uppercase px-2.5 py-1 bg-[#060607]/80 border border-[#ddd6cb]/30 text-[#ddd6cb]">
                        {serial}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          tactileAudio.playCardFlip();
                          onToggleWishlist(product.id);
                        }}
                        className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                          isWishlisted
                            ? 'bg-[#ddd6cb] border-[#ddd6cb] text-[#060607]'
                            : 'bg-[#060607]/70 border-white/15 text-white/75 hover:text-white'
                        }`}
                      >
                        <Heart size={13} className={isWishlisted ? 'fill-[#060607]' : ''} />
                      </button>
                    </div>

                    {/* Bottom Mill Provenance Strip */}
                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between font-mono-luxury text-[9.5px] tracking-widest text-[#b5aea3]/80">
                      <span className="truncate">{product.mill}</span>
                      <span className="text-[#ddd6cb] shrink-0 ml-3">{product.weight}</span>
                    </div>
                  </div>
                </div>

                {/* Editorial Dossier Block (6 cols, alternates Right / Left) */}
                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isReversed ? 'lg:order-1 lg:text-right lg:items-end' : 'lg:order-2'
                  } flex flex-col`}
                >
                  <div className={`flex items-center gap-3 ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                    <span className="w-8 h-px bg-[#ddd6cb]/60" />
                    <span className="font-mono-luxury text-[10px] tracking-[0.3em] uppercase text-[#ddd6cb]">
                      {String(idx + 1).padStart(2, '0')} · {product.category === 'specials' ? 'Odd Ones Specials' : 'Odd Ones Originals'}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display-luxury text-3xl sm:text-4xl font-light text-[#f2ede4] group-hover:text-[#ddd6cb] transition-colors leading-[1.15]">
                      {product.name}
                    </h3>
                    <p className="font-serif-luxury text-base italic text-[#9e9587]">
                      {product.subtitle}
                    </p>
                  </div>

                  <div className="font-mono-luxury text-xl font-semibold text-[#f2ede4]">
                    {formatPrice(product)}
                  </div>

                  <p className="font-serif-luxury text-sm text-[#a89e90] max-w-lg leading-relaxed">
                    {product.description}
                  </p>

                  {/* Quick Size Chips */}
                  <div className={`flex flex-wrap items-center gap-2 pt-1 ${isReversed ? 'lg:justify-end' : ''}`}>
                    {product.sizes?.map((s) => (
                      <button
                        key={s.size}
                        onClick={(e) => handleQuickAdd(product, s, e)}
                        className="px-3 py-1.5 border border-white/15 text-[#b5aea3] hover:bg-[#ddd6cb] hover:text-[#060607] hover:border-[#ddd6cb] font-mono-luxury text-[10px] tracking-wider uppercase transition-colors"
                      >
                        {s.size.replace('Taille ', 'T').replace('Size ', '')}
                      </button>
                    ))}
                    {isRecent && (
                      <span className="ml-2 font-mono-luxury text-[10px] text-emerald-400 flex items-center gap-1">
                        <Check size={11} /> Claimed
                      </span>
                    )}
                  </div>

                  <div className={`pt-3 border-t border-white/[0.06] w-full flex items-center justify-between ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                    <span className="font-mono-luxury text-[9.5px] tracking-[0.22em] uppercase text-[#7a756d]">
                      {product.fabric}
                    </span>
                    <span className="font-mono-luxury text-[10.5px] tracking-[0.22em] uppercase text-[#ddd6cb] flex items-center gap-2 group-hover:gap-3 transition-all">
                      Enter Dossier <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
