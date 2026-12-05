import React, { useState, useRef, useEffect } from 'react';
import { ShieldCheck, Crown, Feather, ArrowRight, Plus, Minus, Clock, Percent, Sparkles, RotateCw } from 'lucide-react';
import { tactileAudio } from '../utils/audio';
import EditorialHeading from './EditorialHeading';
import BrandLogo from './BrandLogo';

/**
 * 60fps 8D Multi-Dimensional Mandala & Scarcity Motion Canvas
 * Renders 8 interlocking dimensional rings, a 3D Ashtadal (8-pointed Indian lotus-star),
 * and 8 orbiting faceted Navaratna scarcity prisms behind The Odd One Card.
 */
function CardScarcityCanvas({ tilt }) {
  const canvasRef = useRef(null);
  const tiltRef = useRef(tilt);

  useEffect(() => {
    tiltRef.current = tilt;
  }, [tilt]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let width = 480;
    let height = 440;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth || 480;
      height = parent.clientHeight || 440;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const project = (x, y, z, rx, ry, rz) => {
      const cosY = Math.cos(ry), sinY = Math.sin(ry);
      const x1 = x * cosY - z * sinY;
      const z1 = x * sinY + z * cosY;

      const cosX = Math.cos(rx), sinX = Math.sin(rx);
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;

      const cosZ = Math.cos(rz), sinZ = Math.sin(rz);
      const x3 = x1 * cosZ - y2 * sinZ;
      const y3 = x1 * sinZ + y2 * cosZ;

      const fov = 430;
      const dz = z2 + 450;
      if (dz <= 40) return null;
      const scale = fov / dz;
      return {
        x: width * 0.5 + x3 * scale,
        y: height * 0.5 + y3 * scale,
        z: z2,
        scale,
      };
    };

    const drawRing8D = (radius, rx, ry, rz, baseColor, lwBase = 0.8) => {
      const segs = 72;
      for (let i = 0; i < segs; i++) {
        const a1 = (i / segs) * Math.PI * 2;
        const a2 = ((i + 1) / segs) * Math.PI * 2;
        const p1 = project(Math.cos(a1) * radius, Math.sin(a1) * radius, 0, rx, ry, rz);
        const p2 = project(Math.cos(a2) * radius, Math.sin(a2) * radius, 0, rx, ry, rz);
        if (!p1 || !p2) continue;
        const depthNorm = Math.max(0, Math.min(1, (200 - p1.z) / 400));
        const alpha = 0.04 + depthNorm * 0.22;
        ctx.strokeStyle = `rgba(${baseColor}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = lwBase + depthNorm * 0.85;
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
    };

    // Sacred Indian 8-Pointed Ashtadal Mandala Star in 3D
    const drawAshtadal3D = (radius, rx, ry, rz) => {
      const pts = [];
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI * 2;
        const r = i % 2 === 0 ? radius : radius * 0.48;
        pts.push(project(Math.cos(angle) * r, Math.sin(angle) * r, 0, rx, ry, rz));
      }
      if (pts.some((p) => !p)) return;
      ctx.strokeStyle = 'rgba(138, 106, 68, 0.18)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      pts.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      });
      ctx.closePath();
      ctx.stroke();
    };

    const drawPrism = (cx, cy, cz, size, rx, ry) => {
      const pts = [
        [0, -size * 1.45, 0],
        [size, 0, 0],
        [0, 0, size],
        [-size, 0, 0],
        [0, 0, -size],
        [0, size * 1.45, 0],
      ].map(([vx, vy, vz]) => project(cx + vx, cy + vy, cz + vz, rx, ry, 0));

      if (pts.some((p) => !p)) return;
      const depthNorm = Math.max(0.15, Math.min(1, (240 - cz) / 480));
      ctx.strokeStyle = `rgba(17, 17, 17, ${(0.16 + depthNorm * 0.28).toFixed(3)})`;
      ctx.fillStyle = `rgba(218, 188, 152, ${(0.14 + depthNorm * 0.26).toFixed(3)})`;
      ctx.lineWidth = 0.85;

      const faces = [[0, 1, 2], [0, 2, 3], [5, 1, 2], [5, 2, 3]];
      for (const [a, b, c] of faces) {
        ctx.beginPath();
        ctx.moveTo(pts[a].x, pts[a].y);
        ctx.lineTo(pts[b].x, pts[b].y);
        ctx.lineTo(pts[c].x, pts[c].y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
    };

    let t = 0;
    const render = () => {
      t += 0.0075;
      const tx = (tiltRef.current?.x || 0) * 0.75;
      const ty = (tiltRef.current?.y || 0) * 0.75;

      ctx.clearRect(0, 0, width, height);

      // Warm Peach-Saffron & Dove-Grey Ambient Caustic Glow
      const grad = ctx.createRadialGradient(
        width * 0.5 + tx * 85,
        height * 0.5 + ty * 85,
        10,
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.5
      );
      grad.addColorStop(0, 'rgba(246, 222, 200, 0.62)');
      grad.addColorStop(0.52, 'rgba(224, 221, 216, 0.32)');
      grad.addColorStop(1, 'rgba(250, 248, 244, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // 8 Interlocking Dimensional Rings (8D Phase Matrix)
      for (let d = 0; d < 8; d++) {
        const radius = 112 + d * 13;
        const speed = (d % 2 === 0 ? 1 : -1) * (0.22 + d * 0.06);
        const rx = 0.35 + d * 0.28 + ty;
        const ry = t * speed + d * 0.4 + tx;
        const rz = d * 0.35 + Math.sin(t * 0.5 + d) * 0.25;
        const col = d % 2 === 0 ? '17, 17, 17' : '138, 106, 68';
        drawRing8D(radius, rx, ry, rz, col, d === 3 ? 1.0 : 0.7);
      }

      // Rotating 3D Ashtadal (8-Pointed Indian Mandala Star)
      drawAshtadal3D(184, 0.45 + ty, t * 0.25 + tx, t * 0.15);

      // 8 Orbiting Navaratna Scarcity Prisms
      for (let i = 0; i < 8; i++) {
        const angle = t * 0.48 + (i * Math.PI * 2) / 8;
        const r = 158 + (i % 3) * 18;
        const ox = Math.cos(angle) * r;
        const oz = Math.sin(angle) * r;
        const oy = Math.sin(t * 1.15 + i * 0.9) * 54;
        drawPrism(ox, oy, oz, 6.5 + (i % 2) * 2.2, t * 0.9 + ty, t * 1.2 + tx);
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 pointer-events-none" />;
}

export default function MaisonView({ onExploreCollection, onOpenConcierge, onOpenCard }) {
  const [activePrinciple, setActivePrinciple] = useState(0);
  const [openQuestion, setOpenQuestion] = useState(0);
  const [activeCardPrivilege, setActiveCardPrivilege] = useState(0);
  const [activeEligibility, setActiveEligibility] = useState(0);
  const [cardTilt, setCardTilt] = useState({ x: 0, y: 0 });
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const cardBoxRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveCardPrivilege((prev) => (prev + 1) % 3);
    }, 3600);
    return () => clearInterval(timer);
  }, []);

  const handleCardMouseMove = (e) => {
    if (!cardBoxRef.current) return;
    const rect = cardBoxRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCardTilt({ x, y });
  };

  const eligibilityCategories = [
    {
      code: '01 · KĀRĪGAR MEMBER',
      title: 'Collection Threshold',
      criteria: 'Ordering 2 or more Specials Drops or ₹3,50,000+ total spend.',
      grant: 'Unlocks The Odd Pass (24h Early Access + 10% Privilege)',
    },
    {
      code: '02 · SŪTRA COMMISSIONER',
      title: 'Custom Order',
      criteria: 'Ordering a numbered limited-run piece.',
      grant: 'Unlocks Founding Odd Pass & 48h Early Access',
    },
    {
      code: '03 · SABHĀ NOMINATION',
      title: 'Inner-Circle Referral',
      criteria: 'Personal invitation by an existing Odd One Cardholder in Mumbai, Delhi, or Jaipur.',
      grant: 'Unlocks Founding Odd Pass & Pre-Release Loom Swatches',
    },
  ];

  const cardPrivileges = [
    {
      num: '01',
      icon: Clock,
      badge: 'T-24H',
      title: '24-Hour Early Access',
      detail: 'Cardholders enter every new cycle and limited drop a full day before public release.',
    },
    {
      num: '02',
      icon: Percent,
      badge: '10–15% OFF',
      title: 'Special Member Discounts',
      detail: 'Standing 10%–15% member discount across Specials, Originals, and custom orders.',
    },
    {
      num: '03',
      icon: Sparkles,
      badge: 'MUDRĀ KEY',
      title: 'Early Access & Fit Help',
      detail: 'Priority access to upcoming limited releases and complimentary sizing adjustments.',
    },
  ];

  const questionnaire = [
    {
      num: '01',
      q: 'Why "Odd Ones"?',
      a: 'Because permanence is never found in the crowd. Every piece is cut in odd, unrepeated quantities—1, 3, 5, or 7—for individuals who dress for weight, silence, and touch rather than seasonal approval.',
    },
    {
      num: '02',
      q: 'Why Small-Batch Natural Fabrics?',
      a: 'We focus on heavyweight combed cotton, brushed fleece, and breathable natural blends built to hold structure and age well. Every piece is made in small batches with traceable quality.',
    },
    {
      num: '03',
      q: 'Why Zero Synthetics?',
      a: 'Polyester, nylon, and elastane age poorly and trap heat. Pure natural fibers breathe, soften over decades, and hold a clean architectural drape without chemical stiffening.',
    },
    {
      num: '04',
      q: 'Why Are Patterns Retired After Each Run?',
      a: 'Mass production dilutes quality and uniqueness. Once a small batch sells out, that exact fabric and cut are retired.',
    },
    {
      num: '05',
      q: 'How Do Private Residence Fittings Work?',
      a: 'We operate no public retail stores. Upon request, a master tailor visits your residence or suite for personal measurements and complimentary adjustments.',
    },
  ];

  const origins = [
    {
      region: 'Mumbai & Surat · India',
      craft: 'Heavyweight Brushed Fleece',
      detail: 'Hand-spun and slow-woven on wooden looms for dense, self-supporting drape.',
    },
    {
      region: 'Coimbatore & Tiruppur · India',
      craft: 'Unwashed Raw Silk',
      detail: 'Raw 32-momme mulberry silk with natural slub texture and zero chemical finish.',
    },
    {
      region: 'Coimbatore · Tamil Nadu',
      craft: 'Organic Suvin Loop-Knit',
      detail: 'Extra-long staple Suvin cotton knitted at low tension for enduring structure.',
    },
  ];

  const principles = [
    {
      num: '01',
      title: 'The Touch Over Logo',
      summary:
        'Priced not for visibility, but for the physical weight of unspun natural fibers against the skin.',
      detail:
        'Zero cheap synthetics. Only heavyweight combed cotton, brushed fleece, and structured natural blends.',
      icon: Feather,
    },
    {
      num: '02',
      title: 'Radical Scarcity',
      summary:
        'We reject mass production. When a loom cutting is assigned, the pattern is permanently retired.',
      detail:
        'Two distinct disciplines: Specials (Singular Hooded Sculptures) and Originals (Foundational Geometry). Single-digit allocations worldwide.',
      icon: Crown,
    },
    {
      num: '03',
      title: 'Protective Gift Box',
      summary:
        'Every piece arrives sealed in protective gift packaging with a numbered member nameplate.',
      detail:
        'Aromatic wood naturally regulates humidity and preserves fiber integrity for generations. Delivered via insured courier.',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="pt-32 pb-24 px-5 sm:px-10 max-w-6xl mx-auto space-y-20 animate-fadeIn">
      {/* Architectural About Header */}
      <EditorialHeading
        index="≡"
        kicker="ABOUT · ODD ON≡ INDIA"
        title="For the Odd Ones"
        note="Founded in India on a single premise: true luxury is quiet, heavy in hand, and never multiplied."
      />

      {/* 2. Two-Column Manifesto & Atelier Plate */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pt-6 border-t border-[#E6E5E2]">
        <div className="lg:col-span-6 relative aspect-[4/5] bg-[#F7F7F5] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1570570134010-818fa41ebfeb?auto=format&fit=crop&w=1200&q=95"
            alt="ODD ON≡ House"
            className="w-full h-full object-cover object-top"
          />
        </div>

        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-4">
            <span className="font-mono-luxury text-[10px] tracking-[0.28em] uppercase text-[#787873] block">
              The House Philosophy
            </span>
            <h2 className="font-serif-luxury italic font-light text-3xl sm:text-4xl text-[#111111] leading-snug">
              Quiet Luxury, Gravitational Weight.
            </h2>
            <p className="text-sm sm:text-base text-[#3D3D3A] leading-relaxed">
              ODD ON≡ does not publish seasonal catalogs of hundreds of garments. We design focused, small-batch pieces—cut from heavyweight fleece, combed cotton, and natural blends—made for people who care about fit and quality over noise.
            </p>
          </div>

          {/* Provenance Ledger */}
          <div className="divide-y divide-[#E6E5E2] border-t border-b border-[#E6E5E2]">
            {origins.map((item) => (
              <div key={item.region} className="py-4 space-y-1">
                <div className="flex items-baseline justify-between gap-4">
                  <span className="font-mono-luxury text-[10.5px] uppercase tracking-[0.18em] text-[#111111] font-medium">
                    {item.craft}
                  </span>
                  <span className="font-mono-luxury text-[10px] text-[#787873]">
                    {item.region}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#4A4A48]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>

          <button
            onClick={() => {
              tactileAudio.playClick();
              onExploreCollection?.('specials');
            }}
            className="px-7 py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-mono-luxury text-[11px] uppercase tracking-[0.2em] transition-colors inline-flex items-center gap-2.5"
          >
            <span>View Specials</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </div>

      {/* 3. The Three Tenets */}
      <div className="space-y-8 pt-6 border-t border-[#E6E5E2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono-luxury uppercase tracking-[0.28em] text-[#787873] block mb-1">
              The Three Tenets
            </span>
            <h3 className="font-serif-luxury italic font-light text-3xl text-[#111111]">
              Discipline of the Hand
            </h3>
          </div>
          <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873]">
            0% Synthetics · 100% Natural Origin
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {principles.map((pr, idx) => {
            const isActive = activePrinciple === idx;
            const Icon = pr.icon;
            return (
              <div
                key={pr.num}
                onClick={() => {
                  tactileAudio.playCardFlip();
                  setActivePrinciple(idx);
                }}
                className={`p-6 sm:p-7 cursor-pointer transition-colors space-y-3 border ${
                  isActive
                    ? 'bg-[#F7F7F5] border-[#111111]'
                    : 'bg-white border-[#E6E5E2] hover:border-[#D4D3CE]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono-luxury text-base font-semibold ${
                      isActive ? 'text-[#111111]' : 'text-[#8A8A85]'
                    }`}
                  >
                    {pr.num}
                  </span>
                  <Icon size={16} className={isActive ? 'text-[#111111]' : 'text-[#8A8A85]'} />
                </div>

                <h4 className="font-display-luxury text-lg text-[#111111] font-normal">
                  {pr.title}
                </h4>

                <p className="text-sm text-[#3D3D3A] leading-relaxed">
                  "{pr.summary}"
                </p>

                <p className="text-xs text-[#555552] leading-relaxed pt-1">
                  {pr.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3B. THE ODD ONE MUDRĀ CARD & ELIGIBILITY (Below Discipline of the Hand) */}
      <div className="space-y-10">
        {/* Card Eligibility Categories (Indian Heritage Tiers) */}
        <div className="space-y-4">
          <div className="flex items-baseline justify-between">
            <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.22em] text-[#4A4A48]">
              Member Eligibility
            </span>
            <span className="font-mono-luxury text-[10px] uppercase tracking-wider text-[#787873]">
              3 Paths to Membership
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {eligibilityCategories.map((cat, idx) => {
              const isSelected = activeEligibility === idx;
              return (
                <div
                  key={cat.code}
                  onMouseEnter={() => setActiveEligibility(idx)}
                  onClick={() => {
                    tactileAudio.playClick();
                    setActiveEligibility(idx);
                  }}
                  className={`odd-maison-elig p-5 border cursor-pointer transition-all duration-300 space-y-2.5 ${
                    isSelected
                      ? 'is-active bg-white border-[#111111] shadow-[0_10px_28px_rgba(17,17,17,0.06)] -translate-y-0.5'
                      : 'bg-[#FAF8F4] border-[#E3DDD5] hover:border-[#BDB6AC]'
                  }`}
                >
                  <span className="font-mono-luxury text-[10px] tracking-[0.2em] uppercase text-[#787873] block">
                    {cat.code}
                  </span>
                  <h5 className="font-display-luxury text-lg text-[#111111]">
                    {cat.title}
                  </h5>
                  <p className="text-xs sm:text-sm text-[#3D3D3A] leading-relaxed">
                    {cat.criteria}
                  </p>
                  <div className="pt-2 border-t border-[#E3DDD5] font-mono-luxury text-[10px] text-[#111111]">
                    {cat.grant}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 8D Scarcity Motion Canvas + Interactive Card + Dynamic Privileges */}
        <div className="odd-maison-panel grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center bg-[#FAF8F4] border border-[#E3DDD5] p-6 sm:p-10">
          {/* Left: 3D Floating Interactive Card with 8D Mandala Scarcity Canvas (6 cols) */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center py-12 min-h-[400px]">
            <CardScarcityCanvas tilt={cardTilt} />

            {/* Interactive 3D Odd Pass */}
            <div
              ref={cardBoxRef}
              onMouseMove={handleCardMouseMove}
              onMouseLeave={() => setCardTilt({ x: 0, y: 0 })}
              onClick={() => {
                tactileAudio.playCardFlip();
                setIsCardFlipped((f) => !f);
              }}
              data-cursor="inspect"
              className="relative z-10 w-full max-w-[380px] aspect-[1.586/1] cursor-pointer select-none animate-float-gentle"
              style={{ perspective: '1100px' }}
            >
              <div
                className="w-full h-full rounded-2xl relative transition-transform duration-200 ease-out shadow-[0_28px_60px_rgba(17,17,17,0.25)] border border-[#3d3428] overflow-hidden sheen-effect"
                style={{
                  transformStyle: 'preserve-3d',
                  transform: `rotateX(${cardTilt.y * -18}deg) rotateY(${cardTilt.x * 22 + (isCardFlipped ? 180 : 0)}deg)`,
                  background: 'radial-gradient(circle at 35% 15%, #2f2820 0%, #141210 60%, #090807 100%)',
                }}
              >
                {/* Front */}
                <div
                  className={`absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-300 ${
                    isCardFlipped ? 'opacity-0 pointer-events-none' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <BrandLogo size="sm" subtitle="The Odd Pass · India" tone="light" textColor="text-[#f2ede4]" />
                    <div className="w-9 h-7 rounded bg-gradient-to-tr from-amber-200 via-[#ddd6cb] to-amber-600 border border-yellow-200/40 p-1 flex flex-col justify-between">
                      <div className="w-full h-0.5 bg-black/25" />
                      <div className="w-full h-0.5 bg-black/25" />
                    </div>
                  </div>

                  <div className="my-auto">
                    <span className="font-mono-luxury text-xs sm:text-sm tracking-[0.32em] text-[#f2ede4] block">
                      ODD ON≡ · MEMBER PASS
                    </span>
                    <span className="font-mono-luxury text-[8.5px] uppercase tracking-[0.24em] text-[#ddd6cb]/80 block mt-1">
                      24H EARLY ACCESS · KĀRĪGAR PRIVILEGE
                    </span>
                  </div>

                  <div className="flex items-end justify-between border-t border-white/10 pt-2.5">
                    <div>
                      <span className="font-mono-luxury text-[7px] uppercase tracking-[0.26em] text-[#9e978d] block">
                        CARDHOLDER
                      </span>
                      <span className="font-serif-luxury text-sm text-[#f2ede4] tracking-widest uppercase">
                        ODD ONE MEMBER
                      </span>
                    </div>
                    <span className="font-mono-luxury text-[9px] text-[#ddd6cb] tracking-widest uppercase">
                      BHARAT · INDIA
                    </span>
                  </div>
                </div>

                {/* Back */}
                <div
                  className={`absolute inset-0 p-6 flex flex-col justify-between transition-opacity duration-300 ${
                    isCardFlipped ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                  style={{ transform: 'rotateY(180deg)' }}
                >
                  <div className="w-full h-8 bg-[#060607] border-y border-white/10 -mx-6 px-6 flex items-center">
                    <span className="font-mono-luxury text-[8px] text-[#9e978d] tracking-[0.3em] uppercase">
                      ODD ON≡ · MUDRĀ TITANIUM PASS
                    </span>
                  </div>

                  <div className="bg-[#f2ede4] rounded px-3.5 py-2 flex items-center justify-between text-[#060607]">
                    <span className="font-serif-luxury italic text-xs">Day-Before Access &amp; Private Fitting</span>
                    <span className="font-mono-luxury text-[10px] font-bold">084</span>
                  </div>

                  <p className="font-mono-luxury text-[8.5px] text-[#b5aea3] tracking-wider">
                    PRIVILEGE CIPHER: PRIVE10 / ODDONEVIP
                  </p>
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-5 flex items-center gap-2 text-[11px] font-mono-luxury text-[#666662]">
              <RotateCw size={12} />
              <span>8D Scarcity Matrix · Click Card to Flip</span>
            </div>
          </div>

          {/* Right: Interactive Animated Card Benefits & Privileges (6 cols) */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2 animate-fadeIn">
              <div className="inline-flex items-center gap-2 font-mono-luxury text-[10px] uppercase tracking-[0.22em] text-[#787873]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#111111] animate-pulse" />
                <span>The Odd Pass</span>
              </div>
              <h4 className="font-display-luxury text-2xl sm:text-3xl text-[#111111]">
                Built for Inner-Circle Members
              </h4>
              <p className="text-sm text-[#4A4A48] leading-relaxed">
                A physical symbol of scarcity. The Odd One Card unlocks priority entry across every seasonal cycle, direct member pricing, and private tailoring across India.
              </p>
            </div>

            <div className="space-y-2.5">
              {cardPrivileges.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeCardPrivilege === idx;
                return (
                  <div
                    key={item.num}
                    onMouseEnter={() => setActiveCardPrivilege(idx)}
                    onClick={() => {
                      tactileAudio.playClick();
                      setActiveCardPrivilege(idx);
                    }}
                    className={`odd-maison-step relative p-4 border cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
                      isActive
                        ? 'is-active bg-white border-[#111111] shadow-[0_12px_32px_rgba(17,17,17,0.06)] translate-x-1'
                        : 'bg-white/50 border-[#E3DDD5] hover:border-[#BDB6AC]'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`odd-maison-step-icon w-9 h-9 border flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isActive
                            ? 'is-active bg-[#111111] border-[#111111] text-white'
                            : 'bg-white border-[#DCD5CC] text-[#4A4A48]'
                        }`}
                      >
                        <Icon size={14} />
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span className="font-mono-luxury text-[10px] text-[#787873]">{item.num}</span>
                            <h5 className="font-display-luxury text-base text-[#111111]">{item.title}</h5>
                          </div>
                          <span
                            className={`odd-maison-step-badge font-mono-luxury text-[9px] px-2 py-0.5 uppercase tracking-wider transition-colors ${
                              isActive
                                ? 'is-active bg-[#111111] text-white'
                                : 'bg-[#EFECE6] text-[#666662]'
                            }`}
                          >
                            {item.badge}
                          </span>
                        </div>

                        <p
                          className={`text-xs sm:text-sm leading-relaxed transition-all duration-500 ${
                            isActive ? 'text-[#111111] opacity-100' : 'text-[#666662] opacity-80'
                          }`}
                        >
                          {item.detail}
                        </p>
                      </div>
                    </div>

                    <div
                      className={`absolute bottom-0 left-0 h-[1.5px] bg-[#111111] transition-all duration-700 ease-out ${
                        isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            {onOpenCard && (
              <button
                onClick={() => {
                  tactileAudio.playCardFlip();
                  onOpenCard();
                }}
                className="px-6 py-3.5 bg-[#111111] hover:bg-[#2B2B29] text-white font-sans font-medium text-xs uppercase tracking-[0.18em] transition-colors inline-flex items-center gap-2.5"
              >
                <span>Personalize Your Card</span>
                <ArrowRight size={13} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 4. Editorial Questionnaire: Why Odd Ones? */}
      <div className="space-y-8 pt-6 border-t border-[#E6E5E2]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="text-[10px] font-mono-luxury uppercase tracking-[0.28em] text-[#787873] block mb-1">
              The House Questionnaire
            </span>
            <h3 className="font-serif-luxury italic font-light text-3xl text-[#111111]">
              Why Odd Ones?
            </h3>
          </div>
          <span className="font-mono-luxury text-[10px] uppercase tracking-widest text-[#787873]">
            {questionnaire.length} Inquiries
          </span>
        </div>

        <div className="divide-y divide-[#E6E5E2] border-t border-b border-[#E6E5E2]">
          {questionnaire.map((item, idx) => {
            const isOpen = openQuestion === idx;
            return (
              <div
                key={item.num}
                onClick={() => {
                  tactileAudio.playClick();
                  setOpenQuestion(isOpen ? null : idx);
                }}
                className="py-5 cursor-pointer group"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="font-mono-luxury text-[11px] text-[#8A8A85] shrink-0">
                      {item.num}
                    </span>
                    <h4 className="font-serif-luxury text-lg sm:text-xl text-[#111111] group-hover:opacity-75 transition-opacity">
                      {item.q}
                    </h4>
                  </div>

                  <span className="text-[#111111] shrink-0">
                    {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                  </span>
                </div>

                {isOpen && (
                  <p className="pl-8 sm:pl-11 pr-8 pt-3 text-sm text-[#3D3D3A] leading-relaxed max-w-3xl animate-fadeIn">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Direct Customer Support */}
      <div className="p-8 sm:p-10 bg-[#F7F7F5] border border-[#E6E5E2] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1.5 text-center md:text-left">
          <span className="text-[10px] font-mono-luxury tracking-[0.24em] uppercase text-[#787873] block">
            Zero Public Retail Stores
          </span>
          <h4 className="font-display-luxury text-xl sm:text-2xl text-[#111111]">
            Direct Customer Support
          </h4>
          <p className="text-xs sm:text-sm text-[#4A4A48] max-w-xl">
            Every question is handled one-on-one by our team for sizing guidance, Drop 001 updates, and order help.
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
    </div>
  );
}
