import React, { useState } from 'react';
import { Bell, Check } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';
import { OddOneMonogram } from './BrandLogo';
import ShowInterestModal from './ShowInterestModal';

export default function ComingSoonView({
  upcomingDrops = [],
  products = [],
  onSelectProduct,
  onOpenConcierge,
}) {
  const [notifiedIds, setNotifiedIds] = useState([]);
  const [notifyProduct, setNotifyProduct] = useState(null);

  const upcomingPieces = React.useMemo(() => {
    const activeDrops = upcomingDrops.filter((d) => d.isActive !== false);
    const seenIds = new Set(activeDrops.map((d) => d.id));
    const upcomingProducts = products
      .filter((p) => p.category === 'upcoming' && p.isActive !== false && !seenIds.has(p.id))
      .map((p) => ({
        id: p.id,
        code: p.edition || 'UPCOMING',
        line: 'Upcoming Release',
        title: p.name,
        window: p.badge || 'Upcoming Drop',
        material: p.fabric || p.subtitle || '',
        allocation: `${p.allocationTotal || 10} Pieces Worldwide`,
        image: p.primaryImage,
        isActive: true,
      }));
    return [...activeDrops, ...upcomingProducts];
  }, [upcomingDrops, products]);

  const handleOpenPiece = (piece) => {
    if (!onSelectProduct) return;
    tactileAudio.playClick();
    const matched = products.find((p) => p.id === piece.id);
    if (matched) {
      onSelectProduct({ ...matched, category: 'upcoming' });
      return;
    }
    onSelectProduct({
      id: piece.id,
      name: piece.title,
      subtitle: piece.material || piece.allocation || 'Upcoming Release',
      category: 'upcoming',
      garmentType: 'hoodie',
      collection: 'cycle-v',
      price: 0,
      priceInr: 0,
      edition: piece.code || 'UPCOMING',
      badge: piece.window || 'COMING SOON',
      showTag: true,
      showPrice: false,
      isLocked: false,
      fabric: piece.material || '',
      weight: 'Upcoming Release',
      cut: piece.line || '',
      description: `${piece.title} — ${piece.material || 'In production'}. ${piece.allocation ? `Allocation: ${piece.allocation}.` : ''} Release window: ${piece.window || 'TBA'}.`,
      primaryImage: piece.image,
      secondaryImage: piece.image,
      detailImage: piece.image,
      extraImages: [],
      swatches: [],
      sizes: [
        { size: 'Size I (Chest 40-42)', stock: 0 },
        { size: 'Size II (Chest 44-46)', stock: 0 },
        { size: 'Size III (Chest 48-50)', stock: 0 },
      ],
      sartorialDetails: [],
      allocationTotal: 0,
      allocationRemaining: 0,
      isActive: true,
    });
  };

  const handleOpenNotifyModal = (piece) => {
    tactileAudio.playClick();
    const matched = products.find((p) => p.id === piece.id);
    if (matched) {
      setNotifyProduct({ ...matched, category: 'upcoming' });
      return;
    }
    setNotifyProduct({
      id: piece.id,
      name: piece.title,
      edition: piece.code || 'UPCOMING',
      category: 'upcoming',
      primaryImage: piece.image,
      line: piece.line || 'Upcoming Release',
    });
  };

  return (
    <section className="pt-32 pb-24 px-5 sm:px-10 max-w-7xl mx-auto w-full space-y-14 animate-fadeIn">
      <EditorialHeading
        index="the "
        kicker="ODD ON≡ · IN PRODUCTION"
        title="Coming Soon"
        note="Upcoming limited-run pieces currently in production for the next release."
      />

      {/* Upcoming Commissions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {upcomingPieces.map((piece) => {
          const isNotified = notifiedIds.includes(piece.id);
          return (
            <article
              key={piece.id}
              onClick={() => handleOpenPiece(piece)}
              className="flex flex-col justify-between bg-white border border-[#E6E5E2] overflow-hidden group cursor-pointer"
            >
              <div>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F7F7F5]">
                  <img
                    src={piece.image}
                    alt={piece.title}
                    className="w-full h-full object-cover object-top grayscale-[20%] group-hover:scale-[1.03] transition-transform duration-700"
                    loading="lazy"
                  />
                  <span
                    aria-hidden="true"
                    className="odd-card-watermark pointer-events-none select-none absolute top-3.5 right-3.5 z-10 p-1.5 rounded-full backdrop-blur-sm"
                  >
                    <OddOneMonogram className="w-4 h-4" tone="dark" />
                  </span>
                  <span
                    aria-hidden="true"
                    className="odd-card-watermark pointer-events-none select-none absolute top-3.5 right-3.5 z-10 p-1.5 rounded-full backdrop-blur-sm"
                  >
                    <OddOneMonogram className="w-4 h-4" tone="dark" />
                  </span>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between font-mono-luxury text-[9.5px] tracking-[0.2em] uppercase text-[#787873]">
                    <span>{piece.code}</span>
                    <span>{piece.line}</span>
                  </div>

                  <h2 className="font-display-luxury text-xl font-normal text-[#111111]">
                    {piece.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-[#4A4A48]">
                    {piece.material}
                  </p>

                  <div className="pt-2 flex items-center justify-between gap-2 font-mono-luxury text-[10px] tracking-[0.18em] uppercase text-[#666662]">
                    <span>{piece.allocation}</span>
                    <span>{piece.window}</span>
                  </div>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenNotifyModal(piece);
                  }}
                  className={`w-full py-3 border font-mono-luxury text-[10px] tracking-[0.2em] uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer ${isNotified
                    ? 'bg-[#111111] border-[#111111] text-white'
                    : 'bg-white border-[#D4D3CE] text-[#111111] hover:border-[#111111]'
                    }`}
                >
                  {isNotified ? (
                    <>
                      <Check size={13} />
                      <span>Notification Set</span>
                    </>
                  ) : (
                    <>
                      <Bell size={13} />
                      <span>Notify Me</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          );
        })}
      </div>

      {/* Private Preview Inquiry */}
      <div className="p-8 sm:p-10 bg-[#F7F7F5] border border-[#E6E5E2] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="font-mono-luxury text-[10px] tracking-[0.24em] uppercase text-[#787873] block">
            Early Allocation
          </span>
          <h3 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
            Request Pre-Release Cloth Swatches
          </h3>
          <p className="font-serif-luxury text-sm text-[#666662]">
            Private circle members may request physical fabric cuttings before the cycle opens.
          </p>
        </div>

        <button
          onClick={() => {
            tactileAudio.playClick();
            onOpenConcierge?.();
          }}
          className="px-6 py-3 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-xs uppercase tracking-[0.2em] transition-colors shrink-0"
        >
          Contact Support
        </button>
      </div>

      <ShowInterestModal
        isOpen={Boolean(notifyProduct)}
        onClose={() => setNotifyProduct(null)}
        product={notifyProduct}
        selectedSize="Upcoming Drop"
        selectedSwatch={notifyProduct?.line || 'Release Alert'}
        onSuccess={() => {
          if (notifyProduct?.id) {
            setNotifiedIds((prev) =>
              prev.includes(notifyProduct.id) ? prev : [...prev, notifyProduct.id]
            );
          }
        }}
      />
    </section>
  );
}
