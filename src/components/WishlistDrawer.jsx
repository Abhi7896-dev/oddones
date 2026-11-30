import React from 'react';
import { X, Heart, ShoppingBag, Trash2, ArrowRight } from 'lucide-react';
import { PRODUCTS, CURRENCIES } from '../data/garments';
import { tactileAudio } from '../utils/audio';

export default function WishlistDrawer({
  isOpen,
  onClose,
  wishlist = [],
  onToggleWishlist,
  onAddToCart,
  onSelectProduct,
  currency = 'INR',
}) {
  if (!isOpen) return null;

  const wishlistedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0a0908] border-l border-white/10 text-[#f2ede4] shadow-2xl flex flex-col">
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart size={20} className="text-[#ddd6cb] fill-[#ddd6cb]" />
              <div>
                <h2 className="font-display-luxury text-lg text-[#f2ede4]">
                  Patron Wishlist
                </h2>
                <p className="text-[10px] font-mono-luxury uppercase tracking-widest text-[#8c867d]">
                  {wishlistedProducts.length} Saved {wishlistedProducts.length === 1 ? 'Garment' : 'Garments'}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-white/10 text-white/60 hover:text-white transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {wishlistedProducts.length === 0 ? (
              <div className="py-24 text-center space-y-4">
                <Heart size={44} className="mx-auto text-white/20" />
                <p className="font-serif-luxury text-lg text-[#9e9587]">
                  Your private wishlist is unoccupied.
                </p>
                <p className="text-xs font-mono-luxury text-[#7a756d] max-w-xs mx-auto">
                  Click the heart icon on any runway silhouette to reserve it in your personal lookbook.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-lg bg-[#ddd6cb] text-[#060607] font-mono-luxury text-xs uppercase tracking-widest font-bold"
                >
                  Explore Masterworks
                </button>
              </div>
            ) : (
              wishlistedProducts.map((product) => (
                <div
                  key={product.id}
                  className="p-3.5 rounded-xl bg-white/[0.02] border border-white/10 flex gap-4 hover:border-white/20 transition-all cursor-pointer group"
                  onClick={() => {
                    tactileAudio.playClick();
                    onSelectProduct(product);
                    onClose();
                  }}
                >
                  {/* Thumbnail */}
                  <div className="w-20 aspect-[3/4] rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                    <img
                      src={product.primaryImage}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  {/* Meta */}
                  <div className="flex-1 flex flex-col justify-between py-0.5">
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display-luxury text-sm text-[#f2ede4] group-hover:text-[#ddd6cb] transition-colors leading-tight">
                          {product.name}
                        </h4>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            tactileAudio.playCardFlip();
                            onToggleWishlist(product.id);
                          }}
                          className="text-white/30 hover:text-red-400 p-1 transition-colors"
                          title="Remove from wishlist"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>

                      <div className="text-[11px] font-serif-luxury text-[#9e9587] line-clamp-1 italic">
                        {product.subtitle}
                      </div>
                      <div className="text-[10px] font-mono-luxury text-[#8c867d]">
                        {product.mill}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="font-mono-luxury text-xs font-semibold text-[#f2ede4]">
                        {formatPrice(product)}
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveToBag(product);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-[#ddd6cb] hover:bg-[#ece6dc] text-[#060607] font-mono-luxury text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors"
                      >
                        <ShoppingBag size={11} />
                        <span>Move to Bag</span>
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
