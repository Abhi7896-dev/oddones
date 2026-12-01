import React, { useState, useMemo } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function SearchModal({
  isOpen,
  onClose,
  onSelectProduct,
  currency = 'INR',
}) {
  const [query, setQuery] = useState('');

  const trendingTags = [
    'Specials Hoodies',
    'Originals T-Shirts',
    'Raw Silk Shirt',
    'Biella Cashmere',
    'Wakayama Loopwheel',
  ];

  const searchResults = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return PRODUCTS.filter((p) => {
      return (
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.mill.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.garmentType?.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      );
    });
  }, [query]);

  if (!isOpen) return null;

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

  const handleSelect = (product) => {
    tactileAudio.playClick();
    onSelectProduct(product);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/25 backdrop-blur-sm flex items-start justify-center p-4 sm:p-6 md:p-12 animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      {/* Search Container */}
      <div className="relative z-10 w-full max-w-2xl bg-white border border-[#E6E5E2] shadow-[0_24px_60px_rgba(0,0,0,0.12)] overflow-hidden mt-8">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-5 border-b border-[#E6E5E2] flex items-center gap-3">
          <Search size={18} className="text-[#4A4A48] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by garment, fabric, or mill (e.g. 'Cashmere', 'Silk')..."
            className="w-full bg-transparent text-sm sm:text-base font-serif-luxury text-[#111111] placeholder:text-[#8A8A85] focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 text-[#787873] hover:text-[#111111]"
            >
              <X size={16} />
            </button>
          )}
          <button
            onClick={onClose}
            className="border border-[#D4D3CE] text-[#666662] hover:text-[#111111] text-[10px] font-mono-luxury px-2 py-1"
          >
            ESC
          </button>
        </div>

        {/* Trending Suggestions */}
        <div className="p-4 sm:p-5 border-b border-[#E6E5E2] bg-[#F7F7F5]">
          <span className="text-[10px] font-mono-luxury uppercase tracking-[0.2em] text-[#787873] block mb-2.5">
            Suggested Queries
          </span>
          <div className="flex flex-wrap gap-2">
            {trendingTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  tactileAudio.playClick();
                  setQuery(tag);
                }}
                className="px-3 py-1 bg-white hover:bg-[#111111] border border-[#D4D3CE] hover:border-[#111111] text-[#4A4A48] hover:text-white text-[11px] font-mono-luxury transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] overflow-y-auto p-4 sm:p-5 space-y-2.5">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-xs font-mono-luxury text-[#787873]">
              Type a garment name, mill, or fabric weave to search the archive.
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-serif-luxury text-base text-[#4A4A48]">
                No pieces found matching "{query}".
              </p>
              <p className="text-xs font-mono-luxury text-[#787873]">
                Try searching for "Cashmere", "Cowl", "Silk", or "Biella".
              </p>
            </div>
          ) : (
            searchResults.map((product) => (
              <div
                key={product.id}
                onClick={() => handleSelect(product)}
                className="group p-3 bg-white border border-[#E6E5E2] hover:border-[#111111] flex items-center justify-between gap-4 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 aspect-[3/4] overflow-hidden bg-[#F7F7F5] shrink-0">
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-luxury uppercase tracking-[0.2em] text-[#787873]">
                      {product.category} · {product.mill}
                    </span>
                    <h4 className="font-display-luxury text-base text-[#111111]">
                      {product.name}
                    </h4>
                    <p className="text-xs font-serif-luxury text-[#666662] line-clamp-1 italic">
                      {product.fabric}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="font-mono-luxury text-sm font-medium text-[#111111]">
                    {formatPrice(product)}
                  </div>
                  <span className="text-[10px] font-mono-luxury text-[#666662] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end gap-1">
                    View <ArrowRight size={10} />
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
