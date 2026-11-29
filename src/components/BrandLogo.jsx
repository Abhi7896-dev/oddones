import React from 'react';

/**
 * Custom BrandLogo for ODD ONE.
 * The letter 'E' is rendered without a connecting vertical stem —
 * styled as three floating acoustic / seeping lines with precision optical cap-height.
 * Tagline: "For the Odd Ones"
 */
export default function BrandLogo({
  size = 'md',
  className = '',
  textColor = 'text-[#f5f2eb]',
  accentColor = 'text-[#c99a45]',
  isAcoustic = false,
  subtitle = "For the Odd Ones",
}) {
  const sizeConfigs = {
    sm: {
      textClass: 'text-sm tracking-[0.3em]',
      svgWidth: 10,
      svgHeight: 12,
      strokeWidth: 1.8,
    },
    md: {
      textClass: 'text-xl sm:text-2xl tracking-[0.35em]',
      svgWidth: 14,
      svgHeight: 17,
      strokeWidth: 2.2,
    },
    lg: {
      textClass: 'text-2xl sm:text-3xl tracking-[0.35em]',
      svgWidth: 17,
      svgHeight: 20,
      strokeWidth: 2.5,
    },
    card: {
      textClass: 'text-xl sm:text-2xl tracking-[0.3em]',
      svgWidth: 14,
      svgHeight: 17,
      strokeWidth: 2.2,
    },
    hero: {
      textClass: 'text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.16em]',
      svgWidth: 42,
      svgHeight: 56,
      strokeWidth: 6,
    },
  };

  const config = sizeConfigs[size] || sizeConfigs.md;

  return (
    <div className={`inline-flex flex-col ${className}`}>
      <div className={`font-display-luxury font-semibold uppercase ${config.textClass} ${textColor} flex items-center leading-none select-none`}>
        {/* ODD ON */}
        <span>ODD&nbsp;ON</span>

        {/* Acoustic 'E' without connecting vertical stem — 3 floating seeping lines */}
        <span
          className="inline-flex items-center ml-1 sm:ml-1.5 align-middle self-center relative group"
          title="ODD ONE — For the Odd Ones"
        >
          <svg
            width={config.svgWidth}
            height={config.svgHeight}
            viewBox="0 0 20 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="overflow-visible"
          >
            {/* Top Line */}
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
            {/* Middle Line — subtly shorter acoustic resonance bar */}
            <line
              x1="1"
              y1="12"
              x2="15.5"
              y2="12"
              stroke="currentColor"
              strokeWidth={config.strokeWidth}
              strokeLinecap="round"
              className={isAcoustic ? 'animate-pulse delay-75' : ''}
            />
            {/* Bottom Line */}
            <line
              x1="1"
              y1="21"
              x2="19"
              y2="21"
              stroke="currentColor"
              strokeWidth={config.strokeWidth}
              strokeLinecap="round"
              className={isAcoustic ? 'animate-pulse delay-150' : ''}
            />
          </svg>
        </span>
      </div>

      {subtitle && (
        <span className="text-[9px] font-mono-luxury tracking-[0.4em] text-[#c99a45] uppercase mt-1 font-medium">
          {subtitle}
        </span>
      )}
    </div>
  );
}
