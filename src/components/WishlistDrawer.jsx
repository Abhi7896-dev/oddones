import React from 'react';
import { X, Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlist = [],
  products = [],
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  currency = 'INR',
}) {
  if (!isOpen) return null;

  const wishlistedProducts = products.filter((p) => wishlist.includes(p.id));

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

  const handleMoveToBag = (product) => {
    tactileAudio.playClick();
    const defaultSize = product.sizes?.[0]?.size || 'Standard';
    const defaultSwatch = product.swatches?.[0]?.name || 'Standard';
    onAddToCart(product, defaultSize, defaultSwatch);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="fixed inset-0 bg-black/25 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white border-l border-[#E6E5E2] text-[#111111] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-[#E6E5E2] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart size={18} className="text-[#111111] fill-[#111111]" />
              <div>
                <h2 className="font-display-luxury text-lg text-[#111111]">
                  Saved Pieces
                </h2>
                <p className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#787873]">
                  {wishlistedProducts.length} Saved {wishlistedProducts.length === 1 ? 'Garment' : 'Garments'}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#666662] hover:text-[#111111] transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedProducts.length === 0 ? (
              <div className="py-24 text-center space-y-4">
                <Heart size={36} className="mx-auto text-[#D4D3CE]" />
                <p className="font-serif-luxury text-lg text-[#4A4A48]">
                  Your saved list is empty.
                </p>
                <p className="text-xs font-mono-luxury text-[#787873] max-w-xs mx-auto">
                  Select the heart icon on any piece to save it here.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-[#111111] text-white font-mono-luxury text-xs uppercase tracking-widest"
                >
                  Explore Collection
                </button>
              </div>
            ) : (
              wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3.5 bg-[#F7F7F5] border border-[#E6E5E2] flex gap-4 hover:border-[#111111]/40 transition-colors cursor-pointer group"
                  onClick={() => {
                    tactileAudio.playClick();
                    onSelectProduct(product);
                    onClose();
                  }}
                >
                  <div className="w-20 aspect-[3/4] overflow-hidden bg-white shrink-0">
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display-luxury text-sm text-[#111111] leading-tight">
                          {product.name}
                        </h4>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            tactileAudio.playCardFlip();
                            onToggleWishlist(product.id);
                          }}
                          className="text-[#8A8A85] hover:text-red-600 p-1 transition-colors"
                          title="Remove"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="text-[11px] font-serif-luxury text-[#666662] line-clamp-1 italic">
                        {product.subtitle}
                      </div>
                      <div className="text-[10px] font-mono-luxury text-[#787873]">
                        {product.mill}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="font-mono-luxury text-xs font-medium text-[#111111]">
                        {formatPrice(product)}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveToBag(product);
                        }}
                        className="px-3 py-1.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-[10px] uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                      >
                        <ShoppingBag size={11} />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
