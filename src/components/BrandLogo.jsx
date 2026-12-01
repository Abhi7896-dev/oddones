import React, { useId } from 'react';

/**
 * Sculptural O1 Monogram & Wordmark for ODD ON≡
 * Supports both light-canvas (ink) and dark-card (platinum) tones.
 */
export function OddOneMonogram({ className = 'w-10 h-10', glow = false, tone = 'dark' }) {
  const gradId = useId();
  const shadowId = useId();

  const isLightTone = tone === 'light';

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ODD ONE Crest"
    >
      <defs>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          {isLightTone ? (
            <>
              <stop offset="0%" stopColor="#F5F1EA" />
              <stop offset="50%" stopColor="#DDD6CB" />
              <stop offset="100%" stopColor="#E6DFD4" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#111111" />
              <stop offset="50%" stopColor="#2B2B29" />
              <stop offset="100%" stopColor="#111111" />
            </>
          )}
        </linearGradient>
        <filter id={shadowId} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.5" floodColor="#000000" floodOpacity={isLightTone ? '0.45' : '0.12'} />
        </filter>
      </defs>

      <g filter={glow ? `url(#${shadowId})` : undefined}>
        {/* Left Crescent Arc of the Split O */}
        <path
          d="M54 39 C30 39 18 50 18 63 C18 77 31 87 53 84 C39 83 28 74 28 62 C28 50 38 42 54 43 C60 43.5 64 46 66 49 L69 45 C65 40.5 60 39 54 39 Z"
          fill={`url(#${gradId})`}
        />

        {/* Right Crescent Arc of the Split O */}
        <path
          d="M65 41 C86 42 98 52 98 64 C98 77 85 87 64 85 C77 83 87 74 87 63 C87 52 78 44 65 44 Z"
          fill={`url(#${gradId})`}
        />

        {/* Vertical Piercing Chiseled '1' */}
        <path
          d="M44 26 L62 14 L63 14 L63 89 C63 92 65 94 69 94 C61 95 53 98 44 103 C50 97 54 93 54 88 L54 27 L44 29 Z"
          fill={`url(#${gradId})`}
        />
      </g>
    </svg>
  );
}

export default function BrandLogo({
  size = 'md',
  variant = 'horizontal', // 'horizontal' | 'stacked' | 'monogram' | 'wordmark'
  className = '',
  textColor = 'text-[#111111]',
  tone = 'dark', // 'dark' = dark ink on white bg, 'light' = light ink on dark card
  isAcoustic = false,
  subtitle = '',
}) {
  const sizeConfigs = {
    sm: {
      monogram: 'w-6 h-6',
      textClass: 'text-[13px] tracking-[0.34em]',
      svgWidth: 10,
      svgHeight: 11,
      strokeWidth: 1.7,
    },
    md: {
      monogram: 'w-7 h-7',
      textClass: 'text-sm sm:text-base tracking-[0.36em]',
      svgWidth: 12,
      svgHeight: 13,
      strokeWidth: 1.9,
    },
    lg: {
      monogram: 'w-10 h-10',
      textClass: 'text-lg sm:text-xl tracking-[0.38em]',
      svgWidth: 15,
      svgHeight: 16,
      strokeWidth: 2.1,
    },
    card: {
      monogram: 'w-9 h-9',
      textClass: 'text-lg sm:text-xl tracking-[0.34em]',
      svgWidth: 14,
      svgHeight: 15,
      strokeWidth: 2.1,
    },
    hero: {
      monogram: 'w-20 h-20 sm:w-24 sm:h-24',
      textClass: 'text-2xl sm:text-4xl md:text-5xl tracking-[0.44em]',
      svgWidth: 28,
      svgHeight: 30,
      strokeWidth: 3.2,
    },
  };

  const config = sizeConfigs[size] || sizeConfigs.md;

  if (variant === 'monogram') {
    return <OddOneMonogram className={`${config.monogram} ${className}`} tone={tone} />;
  }

  const Wordmark = (
    <div
      className={`font-display-luxury font-medium uppercase ${config.textClass} ${textColor} flex items-center leading-none select-none`}
    >
      <span>ODD&nbsp;&nbsp;ON</span>
      <span
        className="inline-flex items-center ml-1.5 sm:ml-2 align-middle self-center"
        title="ODD ON≡ — For the Odd Ones"
      >
        <svg
          width={config.svgWidth}
          height={config.svgHeight}
          viewBox="0 0 20 22"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="overflow-visible"
        >
          <line
            x1="1"
            y1="3"
            x2="19"
            y2="3"
            stroke="currentColor"
            strokeWidth={config.strokeWidth}
            strokeLinecap="round"
            className={isAcoustic ? 'animate-pulse' : ''}
          />
          <line
            x1="1"
            y1="11"
            x2="17"
            y2="11"
            stroke="currentColor"
            strokeWidth={config.strokeWidth}
            strokeLinecap="round"
            className={isAcoustic ? 'animate-pulse delay-75' : ''}
          />
          <line
            x1="1"
            y1="19"
            x2="19"
            y2="19"
            stroke="currentColor"
            strokeWidth={config.strokeWidth}
            strokeLinecap="round"
            className={isAcoustic ? 'animate-pulse delay-150' : ''}
          />
        </svg>
      </span>
    </div>
  );

  if (variant === 'stacked') {
    return (
      <div className={`inline-flex flex-col items-center text-center ${className}`}>
        <OddOneMonogram className={`${config.monogram} mb-3`} tone={tone} />
        {Wordmark}
        {subtitle && (
          <span
            className={`text-[9px] font-mono-luxury tracking-[0.4em] uppercase mt-2 font-medium ${
              tone === 'light' ? 'text-[#9e978d]' : 'text-[#787873]'
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {variant !== 'wordmark' && <OddOneMonogram className={config.monogram} tone={tone} />}
      <div className="flex flex-col">
        {Wordmark}
        {subtitle && (
          <span
            className={`text-[8.5px] font-mono-luxury tracking-[0.36em] uppercase mt-1 font-medium ${
              tone === 'light' ? 'text-[#9e978d]' : 'text-[#787873]'
            }`}
          >
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
