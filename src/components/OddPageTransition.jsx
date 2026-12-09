import React from 'react';

const VIEW_LABELS = {
  home: { index: '00', title: 'SANCTUARY' },
  collection: { index: '01', title: 'COLLECTION' },
  'coming-soon': { index: '02', title: 'COMING SOON' },
  maison: { index: '03', title: 'THE HOUSE' },
  tracking: { index: '04', title: 'DISPATCH' },
  account: { index: '05', title: 'ACCOUNT' },
  privacy: { index: '06', title: 'PRIVACY' },
};

const CATEGORY_LABELS = {
  specials: { index: '01', title: 'ODD ON≡S SPECIALS' },
  originals: { index: '02', title: 'ODD ON≡S ORIGINALS' },
  all: { index: '01', title: 'ALL COMMISSIONS' },
};

function RenderOddTitle({ text }) {
  const parts = text.split('≡');
  if (parts.length === 1) return text;
  return parts.map((part, idx) => (
    <React.Fragment key={idx}>
      {part}
      {idx < parts.length - 1 && (
        <svg
          viewBox="0 0 100 120"
          className="inline-block align-baseline mx-[0.04em]"
          style={{ width: '0.58em', height: '0.72em' }}
          fill="currentColor"
          aria-label="E"
        >
          <rect x="0" y="0" width="100" height="22" />
          <rect x="0" y="49" width="100" height="22" />
          <rect x="0" y="98" width="100" height="22" />
        </svg>
      )}
    </React.Fragment>
  ));
}

export default function OddPageTransition({ phase, targetView, targetCategory }) {
  if (phase === 'idle') return null;

  const meta =
    targetView === 'collection' && targetCategory && CATEGORY_LABELS[targetCategory]
      ? CATEGORY_LABELS[targetCategory]
      : VIEW_LABELS[targetView] || { index: '00', title: 'ODD ON≡' };

  const isCovering = phase === 'in';
  const isExiting = phase === 'out';

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-screen h-[100dvh] z-[110] pointer-events-none overflow-hidden"
    >
      {/* 3-Band Architectural Shear (Exact same choreography across mobile & desktop) */}
      <div className="grid grid-rows-[29fr_42fr_29fr] w-full h-full">
        {/* Top Band — Glides Left -> Center -> Right */}
        <div
          className="odd-transition-top w-full h-full bg-[#F7F4EF] border-b border-[#111111]/15 transition-transform duration-[540ms] sm:duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform flex items-end justify-between px-5 sm:px-12 pb-3 sm:pb-4"
          style={{
            transform: isCovering
              ? 'translate3d(0%, 0, 0)'
              : isExiting
              ? 'translate3d(102%, 0, 0)'
              : 'translate3d(-102%, 0, 0)',
          }}
        >
          <span className="font-mono-luxury text-[8.5px] sm:text-[9px] tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[#8A8A85]">
            ODD ON≡ // {meta.index}
          </span>
          <span className="font-mono-luxury text-[8.5px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#8A8A85]">
            INDIA
          </span>
        </div>

        {/* Middle "ODD" Band — Counter-phase: Glides Right -> Center -> Left */}
        <div
          className="odd-transition-mid w-full h-full bg-[#111111] text-[#F7F4EF] transition-transform duration-[580ms] sm:duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform flex items-center justify-center px-4 sm:px-6 relative"
          style={{
            transform: isCovering
              ? 'translate3d(0%, 0, 0)'
              : isExiting
              ? 'translate3d(-102%, 0, 0)'
              : 'translate3d(102%, 0, 0)',
          }}
        >
          {/* Asymmetric Odd-Bar Motif */}
          <div className="flex flex-col items-center gap-2.5 sm:gap-3 text-center max-w-full">
            <div className="flex flex-col items-start gap-1.5 w-8 sm:w-10">
              <span className="block h-[1.5px] w-8 sm:w-10 bg-[#F7F4EF]" />
              <span className="block h-[1.5px] w-5 sm:w-7 bg-[#F7F4EF] translate-x-3" />
              <span className="block h-[1.5px] w-8 sm:w-10 bg-[#F7F4EF]" />
            </div>
            <p className="font-display-luxury text-[clamp(16px,4.6vw,30px)] tracking-[0.16em] sm:tracking-[0.24em] uppercase text-[#F7F4EF] whitespace-nowrap">
              <RenderOddTitle text={meta.title} />
            </p>
            <span className="font-mono-luxury text-[8px] sm:text-[9px] tracking-[0.22em] sm:tracking-[0.3em] uppercase text-[#A0A09B]">
              SINGULAR ARCHITECTURAL CUT
            </span>
          </div>
        </div>

        {/* Bottom Band — Glides Left -> Center -> Right (gracefully staggered) */}
        <div
          className="odd-transition-bot w-full h-full bg-[#EFECE7] border-t border-[#111111]/15 transition-transform duration-[620ms] sm:duration-[840ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform flex items-start justify-between px-5 sm:px-12 pt-3 sm:pt-4"
          style={{
            transform: isCovering
              ? 'translate3d(0%, 0, 0)'
              : isExiting
              ? 'translate3d(102%, 0, 0)'
              : 'translate3d(-102%, 0, 0)',
          }}
        >
          <span className="font-mono-luxury text-[8.5px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#8A8A85]">
            {meta.index} / SHIFT
          </span>
          <span className="font-mono-luxury text-[8.5px] sm:text-[9px] tracking-[0.2em] sm:tracking-[0.24em] uppercase text-[#8A8A85]">
            BREAK SYMMETRY
          </span>
        </div>
      </div>
    </div>
  );
}
