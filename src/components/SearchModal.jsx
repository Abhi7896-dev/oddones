import React, { useState, useEffect, useMemo } from 'react';
import { Search, X, Sparkles, ArrowRight, CornerDownLeft } from 'lucide-react';
import { PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function SearchModal({
  isOpen,
  onClose,
  onSelectProduct,
  currency = 'INR',
}) {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');

  const trendingTags = [
    'Specials Hoodies',
    'Originals T-Shirts',
    'Raw Silk Shirt',
    'Biella Cashmere',
    'Wakayama Loopwheel',
  ];

  // Filter products by query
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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex items-start justify-center p-4 sm:p-6 md:p-12 animate-fadeIn">
      {/* Backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Search Container */}
      <div className="relative z-10 w-full max-w-3xl bg-[#0b0b0d] border border-white/10 rounded-2xl shadow-2xl overflow-hidden mt-8">
        {/* Search Input Bar */}
        <div className="p-4 sm:p-6 border-b border-white/10 flex items-center gap-3">
          <Search size={20} className="text-[#ddd6cb] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by mill provenance, fabric, silhouette (e.g. 'Cashmere', 'Gurkha')..."
            className="w-full bg-transparent text-sm sm:text-base font-serif-luxury text-white placeholder:text-white/30 focus:outline-none tracking-wide"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-white/40 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg border border-white/10 text-white/60 hover:text-white text-xs font-mono-luxury px-2"
          >
            ESC
          </button>
        </div>

        {/* Trending Suggestions */}
        <div className="p-4 sm:p-6 border-b border-white/[0.06] bg-[#060607]">
          <span className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#8c867d] block mb-2.5 flex items-center gap-1.5">
            <Sparkles size={11} className="text-[#ddd6cb]" /> Trending Atelier Searches:
          </span>
          <div className="flex flex-wrap gap-2">
            {trendingTags.map((tag) => (
              <button
                key={tag}
                onClick={() => {
                  tactileAudio.playClick();
                  setQuery(tag);
                }}
                className="px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-[#ddd6cb]/15 border border-white/10 hover:border-[#ddd6cb]/40 text-[#b5aea3] hover:text-[#ddd6cb] text-xs font-mono-luxury tracking-wider transition-all"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Results List */}
        <div className="max-h-[55vh] overflow-y-auto p-4 sm:p-6 space-y-3">
          {query.trim() === '' ? (
            <div className="py-8 text-center text-xs font-mono-luxury text-[#7a756d]">
              Type a garment name, Italian mill, or fabric weave to query the atelier archive.
            </div>
          ) : searchResults.length === 0 ? (
            <div className="py-12 text-center space-y-2">
              <p className="font-serif-luxury text-base text-[#9e9587]">
                No silhouettes found matching "{query}".
              </p>
              <p className="text-xs font-mono-luxury text-[#7a756d]">
                Try searching for "Cashmere", "Cowl", "Obsidian", or "Biella".
              </p>
            </div>
          ) : (
            searchResults.map((product) => (
              <div
                key={product.id}
                onClick={() => handleSelect(product)}
                className="group p-3 rounded-xl bg-white/[0.02] border border-white/10 hover:border-[#ddd6cb]/40 flex items-center justify-between gap-4 cursor-pointer transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 aspect-[3/4] rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#ddd6cb]">
                      {product.category} • {product.mill}
                    </span>
                    <h4 className="font-display-luxury text-base text-[#f2ede4] group-hover:text-[#ddd6cb] transition-colors">
                      {product.name}
                    </h4>
                    <p className="text-xs font-serif-luxury text-[#9e9587] line-clamp-1 italic">
                      {product.fabric}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="font-mono-luxury text-sm font-semibold text-[#f2ede4]">
                    {formatPrice(product)}
                  </div>
                  <span className="text-[10px] font-mono-luxury text-[#ddd6cb] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-end gap-1">
                    View Masterwork <ArrowRight size={10} />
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
