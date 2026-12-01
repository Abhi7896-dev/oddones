import React from 'react';

/**
 * Architectural Editorial Heading for ODD ON≡
 * Combines an oversized ghosted Roman/numeric index, wide-tracked Cinzel crest kicker,
 * and sculptural Cormorant Garamond display typography.
 */
export default function EditorialHeading({
  index = 'I',
  kicker = 'ODD ON≡',
  title = '',
  note = '',
  rightSlot = null,
}) {
  return (
    <div className="relative pb-8 border-b border-[#E6E5E2] flex flex-col md:flex-row md:items-end justify-between gap-6">
      <div className="relative flex items-end gap-5 sm:gap-7">
        {/* Oversized Sculptural Index */}
        <span
          aria-hidden="true"
          className="font-serif-luxury font-light text-6xl sm:text-7xl lg:text-8xl leading-[0.78] text-[#111111]/[0.07] select-none shrink-0"
        >
          {index}
        </span>

        {/* Two-Tier Lockup */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <span className="font-crest-luxury text-[10.5px] sm:text-[11px] tracking-[0.42em] uppercase text-[#787873]">
              {kicker}
            </span>
            <span className="w-8 h-px bg-[#D4D3CE]" />
          </div>

          <h2 className="font-serif-luxury italic font-light text-4xl sm:text-5xl lg:text-[3.75rem] text-[#111111] leading-[0.98] tracking-[-0.02em]">
            {title}
          </h2>
        </div>
      </div>

      {/* Right Margin Note or Controls */}
      <div className="flex flex-col md:items-end gap-3 shrink-0">
        {note && (
          <p className="font-serif-luxury text-sm sm:text-base italic text-[#666662] md:text-right max-w-xs leading-relaxed">
            {note}
          </p>
        )}
        {rightSlot}
      </div>
    </div>
  );
}
