import React, { useState, useMemo } from 'react';
import { Heart, Check } from 'lucide-react';
import { PRODUCTS, SUBCATEGORIES, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';
import ScrollReveal from './ScrollReveal';

export default function ProductCatalog({
  activeCategory = 'all',
  onSelectProduct,
  onAddToCart,
  wishlist = [],
  onToggleWishlist,
  currency = 'INR',
}) {
  const [selectedSubcategory, setSelectedSubcategory] = useState('all');
  const [columns, setColumns] = useState(3); // 3 | 2
  const [sortBy, setSortBy] = useState('featured'); // 'featured' | 'price-asc' | 'price-desc'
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
    if (sortBy === 'price-asc') {
      result.sort((a, b) => getProductPrice(a) - getProductPrice(b));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => getProductPrice(b) - getProductPrice(a));
    }
    return result;
  }, [activeCategory, selectedSubcategory, sortBy, currency]);

  const handleQuickAdd = (product, sizeObj, e) => {
    e.stopPropagation();
    tactileAudio.playClick();
    onAddToCart(product, sizeObj.size, product.swatches?.[0]?.name || 'Natural');
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 1600);
  };

  return (
    <section
      id="catalog-section"
      className="w-full max-w-7xl mx-auto px-5 sm:px-10 py-14 space-y-10"
    >
      {/* ── Architectural Editorial Header ── */}
      <EditorialHeading
        index={activeCategory === 'specials' ? 'I' : activeCategory === 'originals' ? 'II' : '≡'}
        kicker={
          activeCategory === 'specials'
            ? 'ODD ONES · DISCIPLINE I'
            : activeCategory === 'originals'
            ? 'ODD ONES · DISCIPLINE II'
            : 'ODD ON≡ · ARCHIVE'
        }
        title={
          activeCategory === 'specials'
            ? 'Specials'
            : activeCategory === 'originals'
            ? 'Originals'
            : 'Atelier Commissions'
        }
        note={
          activeCategory === 'specials'
            ? 'Double-faced Biella cashmere and raw Habotai silk hoods, cut in single-digit runs.'
            : activeCategory === 'originals'
            ? 'Tubular Giza cotton, unwashed Como silk, and 1940s Wakayama loopwheel essentials.'
            : 'Architectural garments engineered for gravitational drape.'
        }
      />

      {/* ── Clean Filter & Controls Toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left: Category Silhouette Tabs (Originals) or Piece Count (Specials) */}
        {activeCategory === 'originals' ? (
          <div className="flex items-center gap-6 overflow-x-auto pb-1">
            {SUBCATEGORIES.originals.map((sub) => {
              const isSub = selectedSubcategory === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    tactileAudio.playClick();
                    setSelectedSubcategory(sub.id);
                  }}
                  className={`relative py-1.5 font-mono-luxury text-[10.5px] tracking-[0.2em] uppercase whitespace-nowrap transition-colors ${
                    isSub
                      ? 'text-[#111111] font-semibold'
                      : 'text-[#787873] hover:text-[#111111]'
                  }`}
                >
                  <span>{sub.name}</span>
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#111111] transition-transform duration-200 origin-left ${
                      isSub ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        ) : (
          <span className="font-mono-luxury text-[10.5px] tracking-[0.2em] uppercase text-[#787873]">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
          </span>
        )}

        {/* Right: Sort & Grid Density */}
        <div className="flex items-center gap-4 ml-auto">
          <select
            value={sortBy}
            onChange={(e) => {
              tactileAudio.playClick();
              setSortBy(e.target.value);
            }}
            className="bg-transparent border-b border-[#D4D3CE] focus:border-[#111111] py-1 pr-2 font-mono-luxury text-[10.5px] tracking-[0.15em] uppercase text-[#4A4A48] focus:outline-none cursor-pointer"
            aria-label="Sort products"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>

          <div className="hidden lg:flex items-center gap-1 border border-[#E6E5E2] p-0.5 bg-white">
            <button
              onClick={() => {
                tactileAudio.playClick();
                setColumns(3);
              }}
              className={`px-2.5 py-1 font-mono-luxury text-[9.5px] tracking-wider uppercase transition-colors ${
                columns === 3 ? 'bg-[#111111] text-white' : 'text-[#787873] hover:text-[#111111]'
              }`}
              title="3 Columns"
            >
              3 Col
            </button>
            <button
              onClick={() => {
                tactileAudio.playClick();
                setColumns(2);
              }}
              className={`px-2.5 py-1 font-mono-luxury text-[9.5px] tracking-wider uppercase transition-colors ${
                columns === 2 ? 'bg-[#111111] text-white' : 'text-[#787873] hover:text-[#111111]'
              }`}
              title="2 Columns"
            >
              2 Col
            </button>
          </div>
        </div>
      </div>

      {/* ── Uniform Minimalist Gallery Grid ── */}
      {filteredProducts.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <p className="font-serif-luxury text-xl text-[#666662]">
            No pieces found in this selection.
          </p>
        </div>
      ) : (
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-12 ${
            columns === 2 ? 'lg:grid-cols-2 lg:gap-x-12' : 'lg:grid-cols-3'
          }`}
        >
          {filteredProducts.map((product, idx) => {
            const isWishlisted = wishlist.includes(product.id);
            const isRecent = recentlyAddedId === product.id;

            return (
              <ScrollReveal key={product.id} delay={(idx % 3) * 80}>
                <article
                  onClick={() => {
                    tactileAudio.playClick();
                    onSelectProduct(product);
                  }}
                  className="group cursor-pointer flex flex-col space-y-3.5"
                >
                {/* Clean Image Frame */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F7F7F5]">
                  <img
                    src={product.primaryImage}
                    alt={product.name}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  {product.secondaryImage && (
                    <img
                      src={product.secondaryImage}
                      alt=""
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      loading="lazy"
                    />
                  )}

                  {/* Minimal Wishlist Icon */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      tactileAudio.playCardFlip();
                      onToggleWishlist(product.id);
                    }}
                    className={`absolute top-3.5 right-3.5 w-8 h-8 rounded-full flex items-center justify-center transition-all z-10 ${
                      isWishlisted
                        ? 'bg-[#111111] text-white opacity-100'
                        : 'bg-white/90 text-[#4A4A48] hover:text-[#111111] opacity-0 group-hover:opacity-100'
                    }`}
                    title="Save to Wishlist"
                  >
                    <Heart size={13} className={isWishlisted ? 'fill-white' : ''} />
                  </button>

                  {/* Hover Quick-Add Size Bar */}
                  <div className="absolute inset-x-3 bottom-3 px-3 py-2 bg-white/95 backdrop-blur-sm border border-[#E6E5E2] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex items-center justify-between gap-2 z-10">
                    <div className="flex flex-wrap gap-1">
                      {product.sizes?.slice(0, 4).map((s) => (
                        <button
                          key={s.size}
                          onClick={(e) => handleQuickAdd(product, s, e)}
                          className="px-2 py-1 text-[9.5px] font-mono-luxury uppercase tracking-wider text-[#4A4A48] hover:bg-[#111111] hover:text-white transition-colors"
                        >
                          {s.size.replace('Taille ', 'T').replace('Size ', '').split(' ')[0]}
                        </button>
                      ))}
                    </div>

                    {isRecent ? (
                      <span className="font-mono-luxury text-[9.5px] text-emerald-700 flex items-center gap-1">
                        <Check size={11} /> Added
                      </span>
                    ) : (
                      <span className="font-mono-luxury text-[9px] text-[#787873] uppercase tracking-wider">
                        Quick Add
                      </span>
                    )}
                  </div>
                </div>

                {/* Minimal Product Details Below Image */}
                <div className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display-luxury text-base sm:text-lg font-normal text-[#111111] truncate">
                      {product.name}
                    </h3>
                    <span className="font-mono-luxury text-xs sm:text-sm font-medium text-[#111111] shrink-0">
                      {formatPrice(product)}
                    </span>
                  </div>

                  <p className="font-serif-luxury text-sm italic text-[#666662] truncate">
                    {product.subtitle}
                  </p>

                  {/* Subtle Finish Swatches */}
                  {product.swatches && product.swatches.length > 0 && (
                    <div className="flex items-center gap-1.5 pt-1">
                      {product.swatches.map((sw) => (
                        <span
                          key={sw.name}
                          title={sw.name}
                          className="w-2.5 h-2.5 rounded-full border border-black/15"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </article>
              </ScrollReveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
