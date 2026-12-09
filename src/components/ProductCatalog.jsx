import React, { useState, useMemo } from 'react';
import { Heart, Lock } from 'lucide-react';
import { SUBCATEGORIES, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import { preloadProductImages, getOptimizedImageUrl } from '../utils/imagePreloader';
import EditorialHeading from './EditorialHeading';
import { OddOneMonogram } from './BrandLogo';

export default function ProductCatalog({
  products = [],
  activeCategory = 'all',
  onSelectProduct,
  onAddToCart,
  wishlist = [],
  onToggleWishlist,
  currency = 'INR',
}) {
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [selectedSpecialFilter, setSelectedSpecialFilter] = useState('all');
  const [columns, setColumns] = useState(2); // 2 | 3
  const [sortBy, setSortBy] = useState('featured'); // 'featured' | 'price-asc' | 'price-desc'
  const [selectedSwatches, setSelectedSwatches] = useState({});

  const SPECIALS_TABS = useMemo(() => {
    const labelMap = {
      tshirt: 'T-Shirts',
      shirt: 'Shirts',
      hoodie: 'Hoodies',
    };
    const specialTypes = new Set(
      products.filter((p) => p.category === 'specials').map((p) => p.garmentType)
    );
    const tabs = [{ id: 'all', name: 'All Specials' }];
    ['tshirt', 'shirt', 'hoodie'].forEach((type) => {
      if (specialTypes.has(type)) {
        tabs.push({ id: type, name: labelMap[type] });
      }
    });
    return tabs;
  }, [products]);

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
    let result = products.filter((p) => p.category !== 'upcoming');
    if (activeCategory && activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }
    if (activeCategory === 'originals' && selectedSubcategory !== 'all') {
      result = result.filter((p) => p.garmentType === selectedSubcategory);
    }
    if (activeCategory === 'specials' && selectedSpecialFilter !== 'all') {
      result = result.filter((p) => p.garmentType === selectedSpecialFilter);
    }
    if (sortBy === 'price-asc') {
      result.sort((a, b) => getProductPrice(a) - getProductPrice(b));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => getProductPrice(b) - getProductPrice(a));
    }
    return result;
  }, [products, activeCategory, selectedSubcategory, selectedSpecialFilter, sortBy, currency]);

  return (
    <section
      id="catalog-section"
      className="w-full max-w-7xl mx-auto px-4 sm:px-10 py-8 sm:py-14 space-y-7 sm:space-y-10"
    >
      {/* ── Architectural Editorial Header ── */}
      <EditorialHeading
        index={activeCategory === 'specials' ? 'I' : activeCategory === 'originals' ? 'II' : '≡'}
        kicker={
          activeCategory === 'specials'
            ? 'ODD ONES · DISCIPLINE I'
            : activeCategory === 'originals'
              ? 'ODD ONES · DISCIPLINE II'
              : 'ODD ON≡ · COLLECTION'
        }
        title={
          activeCategory === 'specials'
            ? 'Specials'
            : activeCategory === 'originals'
              ? 'Originals'
              : 'All Pieces'
        }
        note={
          activeCategory === 'specials'
            ? 'Statement drops and limited-run hoodies built with heavyweight fleece.'
            : activeCategory === 'originals'
              ? 'Core tees, shirts, and everyday hoodies made for daily wear.'
              : 'Heavyweight garments engineered for clean, structured drape.'
        }
      />

      {/* ── Architectural Filter & Sort Toolbar ── */}
      {activeCategory === 'originals' ? (
        /* ORIGINALS: Sculptural Monolith Chips (hidden for now) + Segmented Pill Sort */
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {false && (
          <div className="flex flex-wrap items-center gap-2.5">
            {SUBCATEGORIES.originals.map((sub, idx) => {
              const isSub = selectedSubcategory === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    tactileAudio.playClick();
                    setSelectedSubcategory(sub.id);
                  }}
                  className={`group relative px-4 py-2.5 font-mono-luxury text-[10px] tracking-[0.2em] uppercase border transition-all duration-200 flex items-center gap-2 cursor-pointer ${isSub
                    ? 'bg-[#111111] text-white border-[#111111] -translate-y-0.5 shadow-[4px_4px_0_rgba(17,17,17,0.16)]'
                    : 'bg-white text-[#4A4A48] border-[#D4D3CE] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                >
                  <span className="text-[8.5px] opacity-60">
                    {idx === 0 ? '≡' : `0${idx}`}
                  </span>
                  <span>{sub.name}</span>
                </button>
              );
            })}
          </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 w-full">
            <div className="flex items-center gap-1.5">
              <span className="font-mono-luxury text-[9px] tracking-[0.2em] uppercase text-[#787873] mr-1 hidden sm:inline">
                Order
              </span>
              {[
                { id: 'featured', label: 'Featured' },
                { id: 'price-asc', label: 'Low → High' },
                { id: 'price-desc', label: 'High → Low' },
              ].map((opt) => {
                const active = sortBy === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      setSortBy(opt.id);
                    }}
                    className={`px-3 py-1.5 font-mono-luxury text-[9.5px] tracking-[0.16em] uppercase border transition-all cursor-pointer ${active
                      ? 'bg-[#111111] text-white border-[#111111]'
                      : 'border-[#D4D3CE] text-[#666662] hover:border-[#111111] hover:text-[#111111]'
                      }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-1 ml-auto">
              {[2, 3].map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => {
                    tactileAudio.playClick();
                    setColumns(col);
                  }}
                  className={`px-2.5 py-1.5 font-mono-luxury text-[9.5px] tracking-wider uppercase border transition-colors cursor-pointer ${columns === col
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'border-transparent text-[#787873] hover:text-[#111111]'
                    }`}
                >
                  {col} Col
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : activeCategory === 'specials' ? (
        /* SPECIALS: Sculptural Bracketed Monolith Chips + Edition Sort Rail */
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {false && (
          <div className="flex flex-wrap items-center gap-2.5">
            {SPECIALS_TABS.map((tab, idx) => {
              const isActiveTab = selectedSpecialFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    tactileAudio.playClick();
                    setSelectedSpecialFilter(tab.id);
                  }}
                  className={`group relative px-4 py-2.5 font-mono-luxury text-[10px] tracking-[0.2em] uppercase border transition-all duration-200 flex items-center gap-2 cursor-pointer ${isActiveTab
                    ? 'bg-[#111111] text-white border-[#111111] -translate-y-0.5 shadow-[4px_4px_0_rgba(17,17,17,0.16)]'
                    : 'bg-white text-[#4A4A48] border-[#D4D3CE] hover:border-[#111111] hover:text-[#111111]'
                    }`}
                >
                  <span className="text-[8.5px] opacity-60">
                    {idx === 0 ? '≡' : `0${idx}`}
                  </span>
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2.5 w-full">
            <div className="flex items-center gap-1 border border-[#D4D3CE] bg-white p-1">
              {[
                { id: 'featured', label: 'Featured' },
                { id: 'price-asc', label: 'Low → High' },
                { id: 'price-desc', label: 'High → Low' },
              ].map((opt) => {
                const active = sortBy === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      tactileAudio.playClick();
                      setSortBy(opt.id);
                    }}
                    className={`px-3 py-1.5 font-mono-luxury text-[9.5px] tracking-[0.16em] uppercase transition-colors cursor-pointer ${active
                      ? 'bg-[#111111] text-white'
                      : 'text-[#666662] hover:text-[#111111]'
                      }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <div className="hidden lg:flex items-center gap-1 border border-[#D4D3CE] p-1 bg-white ml-auto">
              {[2, 3].map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => {
                    tactileAudio.playClick();
                    setColumns(col);
                  }}
                  className={`px-2.5 py-1.5 font-mono-luxury text-[9.5px] tracking-wider uppercase transition-colors cursor-pointer ${columns === col
                    ? 'bg-[#111111] text-white'
                    : 'text-[#787873] hover:text-[#111111]'
                    }`}
                >
                  {col} Col
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-4 border-b border-[#E6E5E2] pb-3">
          <span className="font-mono-luxury text-[10.5px] tracking-[0.2em] uppercase text-[#787873]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>
          <div className="flex items-center gap-1.5">
            {[
              { id: 'featured', label: 'Featured' },
              { id: 'price-asc', label: 'Low → High' },
              { id: 'price-desc', label: 'High → Low' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  tactileAudio.playClick();
                  setSortBy(opt.id);
                }}
                className={`px-3 py-1.5 font-mono-luxury text-[9.5px] tracking-[0.16em] uppercase border transition-colors cursor-pointer ${sortBy === opt.id
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'border-[#D4D3CE] text-[#666662] hover:border-[#111111]'
                  }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Uniform Minimalist Gallery Grid ── */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <p className="font-serif-luxury text-xl text-[#666662]">
            No pieces found in this selection.
          </p>
        </div>
      ) : (
        <div
          className={`grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-8 sm:gap-y-12 ${columns === 2 ? 'lg:grid-cols-2 lg:gap-x-12' : 'lg:grid-cols-3'
            }`}
        >
          {filteredProducts.map((product, idx) => {
            const isWishlisted = wishlist.includes(product.id);
            const activeSwatchName = selectedSwatches[product.id];
            const activeSwatch = (product.swatches || []).find((s) => s.name === activeSwatchName);
            const displayPrimary = activeSwatch?.primaryImage || product.primaryImage;
            const displaySecondary = activeSwatch?.secondaryImage || product.secondaryImage;

            return (
              <article
                key={product.id}
                onMouseEnter={() => preloadProductImages(product)}
                onClick={() => {
                  tactileAudio.playClick();
                  onSelectProduct(product);
                }}
                className="odd-product-card group cursor-pointer flex flex-col space-y-2.5 sm:space-y-3.5 animate-fadeIn active:scale-[0.985] transition-transform duration-200"
              >
                {/* Clean Image Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F7F5]">
                  <img
                    src={getOptimizedImageUrl(displayPrimary, 640)}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading={idx < 4 ? 'eager' : 'lazy'}
                    decoding="async"
                    fetchPriority={idx < 2 ? 'high' : 'auto'}
                  />
                  {displaySecondary && displaySecondary !== displayPrimary && (
                    <img
                      src={getOptimizedImageUrl(displaySecondary, 640)}
                      alt=""
                      className="hidden lg:block absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      loading="lazy"
                      decoding="async"
                    />
                  )}

                  {/* Admin-Controlled Product Tag or Lock Indicator */}
                  {(product.isLocked || (product.showTag !== false && product.badge)) && (
                    <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5">
                      {product.isLocked && (
                        <span className="px-2.5 py-1 bg-[#111111]/90 text-[#F4F3EE] border border-white/15 font-mono-luxury text-[8.5px] tracking-[0.18em] uppercase inline-flex items-center gap-1">
                          <Lock size={10} />
                          <span>Locked</span>
                        </span>
                      )}
                      {product.showTag !== false && product.badge && (
                        <span className="px-2.5 py-1 bg-[#111111]/85 text-[#F4F3EE] border border-white/15 font-mono-luxury text-[8.5px] tracking-[0.18em] uppercase">
                          {product.badge}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Top-Right Brand Logo Watermark */}
                  <span
                    aria-hidden="true"
                    className="odd-card-watermark pointer-events-none select-none absolute top-3.5 right-3.5 z-10 p-1.5 rounded-full"
                  >
                    <OddOneMonogram className="w-4 h-4" tone="dark" />
                  </span>

                  {/* Minimal Wishlist Icon (always visible on touch devices) */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      tactileAudio.playCardFlip();
                      onToggleWishlist(product.id);
                    }}
                    className={`absolute bottom-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center transition-all z-10 ${isWishlisted
                      ? 'bg-[#111111] text-white opacity-100'
                      : 'bg-white/95 text-[#4A4A48] hover:text-[#111111] opacity-100 sm:opacity-0 sm:group-hover:opacity-100 shadow-sm'
                      }`}
                    title="Save to Wishlist"
                  >
                    <Heart size={14} className={isWishlisted ? 'fill-white' : ''} />
                  </button>
                </div>

                {/* Minimal Product Details Below Image */}
                <div className="space-y-1 sm:space-y-1.5">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-3">
                    <h3 className="font-display-luxury text-sm sm:text-lg font-normal text-[#111111] truncate">
                      {product.name}
                    </h3>
                    {product.showPrice !== false && (
                      <span className="font-mono-luxury text-[11px] sm:text-sm font-medium text-[#111111] shrink-0">
                        {formatPrice(product)}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] sm:text-sm text-[#555552] truncate">
                    {product.subtitle}
                  </p>

                  {/* Subtle Finish Swatches & Pieces Left */}
                  <div className="flex items-center justify-between gap-2 pt-1">
                    {product.swatches && product.swatches.length > 0 ? (
                      <div className="flex items-center gap-1.5">
                        {product.swatches.map((sw) => {
                          const isSwActive = activeSwatchName === sw.name;
                          return (
                            <button
                              key={sw.name}
                              type="button"
                              title={sw.name}
                              onClick={(e) => {
                                e.stopPropagation();
                                tactileAudio.playClick();
                                setSelectedSwatches((prev) => ({
                                  ...prev,
                                  [product.id]: sw.name,
                                }));
                              }}
                              className={`w-3 h-3 rounded-full border transition-transform cursor-pointer ${isSwActive
                                ? 'border-[#111111] ring-1 ring-[#111111] ring-offset-1 scale-110'
                                : 'border-black/20 hover:scale-110'
                                }`}
                              style={{ backgroundColor: sw.hex }}
                            />
                          );
                        })}
                      </div>
                    ) : (
                      <span />
                    )}
                    <span className="font-mono-luxury text-[9.5px] uppercase tracking-[0.16em] text-[#787873]">
                      {(() => {
                        const sizeSum = Array.isArray(product.sizes)
                          ? product.sizes.reduce((acc, s) => acc + Number(s.stock || 0), 0)
                          : 0;
                        const left =
                          Array.isArray(product.sizes) && product.sizes.length > 0
                            ? sizeSum
                            : Number(product.allocationRemaining ?? 0);
                        return left > 0
                          ? `${left} ${left === 1 ? 'piece' : 'pieces'} left`
                          : 'Sold out';
                      })()}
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
