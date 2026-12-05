import React, { useEffect, useRef, useState } from 'react';
import { OddOneMonogram } from './BrandLogo';

/**
 * 3D Camera Fly-Through Promo Burst for ODD ON≡
 * A continuous 60fps virtual camera trajectory (Z = 0 → -2450) walking past
 * floating real garments in 3D space with depth-of-field focus, banking,
 * volumetric cloud burst, and a final arrival at the ODD ON≡ crest & tagline.
 */
export default function PromoBurstIntro({ onComplete }) {
  const canvasRef = useRef(null);
  const itemRefs = useRef([]);
  const logoRef = useRef(null);
  const flashRef = useRef(null);
  const onCompleteRef = useRef(onComplete);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // 3D Waypoints along the camera corridor
  const waypoints = [
    {
      src: '/odd-specials.jpeg',
      alt: 'Odd Ones Specials Hoodie',
      imgPos: 'object-[18%_center]',
      x: -170,
      y: -15,
      z: -560,
      baseRotY: 16,
      baseRotZ: -5,
    },
    {
      src: '/odd-originals.jpeg',
      alt: 'Odd Ones Originals Embroidered Shirt',
      imgPos: 'object-top',
      x: 185,
      y: 10,
      z: -1160,
      baseRotY: -18,
      baseRotZ: 5,
    },
    {
      src: '/odd-piece-3.jpeg',
      alt: 'Odd Ones Hooded Commission',
      imgPos: 'object-[18%_center]',
      x: -155,
      y: 25,
      z: -1740,
      baseRotY: 15,
      baseRotZ: -4,
    },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    // Volumetric cloud puffs in 3D space
    const clouds = Array.from({ length: 42 }, (_, i) => {
      const angle = (i * 137.5 * Math.PI) / 180;
      const rad = 110 + (i % 7) * 55;
      return {
        x: Math.cos(angle) * rad,
        y: Math.sin(angle) * rad * 0.65,
        z: -200 - (i / 42) * 2400,
        size: 160 + (i % 5) * 45,
        alpha: 0.06 + (i % 4) * 0.025,
        tone: i % 3 === 0 ? '235,229,218' : i % 3 === 1 ? '185,179,170' : '135,130,124',
      };
    });

    const motes = Array.from({ length: 85 }, (_, i) => {
      const a = (i * 137.5 * Math.PI) / 180;
      const dist = 70 + (i % 14) * 42;
      return {
        x: Math.cos(a) * dist,
        y: Math.sin(a) * dist * 0.75,
        z: -100 - ((i * 31) % 2500),
        size: 1.2 + (i % 3) * 0.8,
      };
    });

    const TOTAL_MS = 6200;
    const startTime = performance.now();
    const fov = 560;

    // Smooth cubic/sine easing helpers
    const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

    const render = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / TOTAL_MS);

      // Camera Z travels from 0 to -2420
      const travelT = Math.min(1, progress / 0.88);
      const camZ = -2420 * easeInOut(travelT);

      // Smooth camera X/Y banking toward each floating garment waypoint, then centering on logo
      let camX = 0;
      let camY = 0;
      let camRoll = 0;

      if (progress < 0.28) {
        const k = Math.sin((progress / 0.28) * Math.PI);
        camX = -110 * k;
        camY = -10 * k;
        camRoll = -2.2 * k;
      } else if (progress < 0.56) {
        const k = Math.sin(((progress - 0.28) / 0.28) * Math.PI);
        camX = 120 * k;
        camY = 8 * k;
        camRoll = 2.4 * k;
      } else if (progress < 0.78) {
        const k = Math.sin(((progress - 0.56) / 0.22) * Math.PI);
        camX = -95 * k;
        camY = 16 * k;
        camRoll = -1.8 * k;
      }

      // 1. Render 3D Volumetric Cloud Burst & Depth Motes
      ctx.clearRect(0, 0, width, height);

      // Central atmospheric glow
      const bgGrad = ctx.createRadialGradient(
        width * 0.5 - camX * 0.2,
        height * 0.5 - camY * 0.2,
        15,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.65
      );
      bgGrad.addColorStop(0, 'rgba(225, 219, 209, 0.18)');
      bgGrad.addColorStop(0.5, 'rgba(90, 86, 80, 0.06)');
      bgGrad.addColorStop(1, 'rgba(6, 6, 7, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      for (const c of clouds) {
        const relZ = camZ - c.z; // positive when in front of camera
        if (relZ <= 40 || relZ > 1900) continue;
        const scale = fov / relZ;
        const sx = width * 0.5 + (c.x - camX) * scale;
        const sy = height * 0.5 + (c.y - camY) * scale;
        const sr = c.size * scale;
        const fade = Math.min(1, (1900 - relZ) / 600) * Math.min(1, (relZ - 40) / 180);
        const g = ctx.createRadialGradient(sx, sy, sr * 0.1, sx, sy, sr);
        g.addColorStop(0, `rgba(${c.tone}, ${(c.alpha * fade).toFixed(3)})`);
        g.addColorStop(1, 'rgba(6, 6, 7, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, sr, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const m of motes) {
        const relZ = camZ - m.z;
        if (relZ <= 30 || relZ > 1800) continue;
        const scale = fov / relZ;
        const sx = width * 0.5 + (m.x - camX) * scale;
        const sy = height * 0.5 + (m.y - camY) * scale;
        const alpha = Math.min(0.45, (1800 - relZ) / 2400);
        ctx.fillStyle = `rgba(242, 237, 228, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, m.size * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Position each floating garment in 3D along the camera trajectory
      const isMobile = width < 640;
      const spreadFactor = Math.min(1, width / 960);

      waypoints.forEach((wp, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        const relZ = camZ - wp.z; // > 0 when ahead of camera
        if (relZ <= 55 || relZ > 1850) {
          el.style.opacity = '0';
          return;
        }

        const scale = fov / relZ;
        const floatY = Math.sin(elapsed * 0.0022 + idx * 1.9) * 12;
        const floatRot = Math.cos(elapsed * 0.0018 + idx) * 2.5;

        const screenX = (wp.x * spreadFactor - camX * spreadFactor) * scale;
        const screenY = (wp.y + floatY - camY) * scale;

        // Skip expensive per-frame blur filter on mobile GPUs for 60fps smoothness
        const focalDist = Math.abs(relZ - 420);
        const blurPx = isMobile ? 0 : Math.min(8, Math.max(0, (focalDist - 120) / 140));

        const nearFade = Math.min(1, (relZ - 55) / 160);
        const farFade = Math.min(1, (1850 - relZ) / 500);
        const opacity = Math.max(0, Math.min(1, nearFade * farFade));

        el.style.opacity = opacity.toFixed(3);
        if (!isMobile) el.style.filter = `blur(${blurPx.toFixed(1)}px)`;
        el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(1)}px, 0) scale(${(scale * (isMobile ? 0.85 : 1.15)).toFixed(3)}) rotateY(${(wp.baseRotY - camRoll * 1.5).toFixed(1)}deg) rotateZ(${(wp.baseRotZ + floatRot + camRoll).toFixed(2)}deg)`;
      });

      // 3. Center ODD ON≡ 3D Sculpted Crest & Title at the end of the corridor (Z = -2680)
      if (logoRef.current) {
        const logoZ = -2680;
        const relZ = camZ - logoZ;
        const scale = Math.max(0.28, Math.min(1.55, fov / Math.max(150, relZ)));
        const logoFade = progress < 0.42 ? 0 : Math.min(1, (progress - 0.42) / 0.24);
        const logoBlur = relZ > 540 ? Math.min(6, (relZ - 540) / 150) : 0;
        // Gentle 3D sculptural turn as camera settles dead-center
        const logoRotY = (1 - Math.min(1, Math.max(0, (progress - 0.55) / 0.3))) * -14;
        const logoRotX = (1 - Math.min(1, Math.max(0, (progress - 0.55) / 0.3))) * 6;

        logoRef.current.style.opacity = logoFade.toFixed(3);
        logoRef.current.style.filter = `blur(${logoBlur.toFixed(1)}px)`;
        logoRef.current.style.transform = `translate3d(${(-camX * 0.25).toFixed(1)}px, ${(-camY * 0.25).toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${logoRotY.toFixed(2)}deg) rotateX(${logoRotX.toFixed(2)}deg)`;
      }

      // 4. Final Luminous Out-Burst (t = 0.88 -> 1.0)
      if (flashRef.current) {
        const flashT = progress > 0.88 ? (progress - 0.88) / 0.12 : 0;
        flashRef.current.style.opacity = Math.min(1, flashT).toFixed(3);
      }

      if (progress < 1) {
        animId = requestAnimationFrame(render);
      } else {
        setIsDone(true);
        onCompleteRef.current?.();
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  if (isDone) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#060607] overflow-hidden flex items-center justify-center"
      style={{ perspective: '1200px' }}
    >
      {/* 3D Volumetric Cloud & Particle Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none" />

      {/* 3D Floating Real Garment Elements along the Camera Path */}
      <div className="fixed inset-0 pointer-events-none flex items-center justify-center">
        {waypoints.map((wp, idx) => (
          <div
            key={idx}
            ref={(el) => (itemRefs.current[idx] = el)}
            className="absolute w-56 sm:w-64 md:w-72 opacity-0 will-change-transform"
          >
            <div
              className="relative aspect-[3/4] w-full overflow-hidden shadow-[0_35px_90px_rgba(0,0,0,0.9)]"
              style={{
                WebkitMaskImage:
                  'radial-gradient(ellipse 72% 76% at 50% 48%, #000 58%, transparent 100%)',
                maskImage:
                  'radial-gradient(ellipse 72% 76% at 50% 48%, #000 58%, transparent 100%)',
              }}
            >
              <img
                src={wp.src}
                alt={wp.alt}
                className={`w-full h-full object-cover ${wp.imgPos}`}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Destination: 3D Extruded Sculptural ODD ON≡ Crest, Title & Tagline */}
      <div
        ref={logoRef}
        className="relative z-20 flex flex-col items-center text-center px-6 opacity-0 will-change-transform pointer-events-none"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <div
          className="relative px-12 py-10 rounded-full flex flex-col items-center"
          style={{
            background:
              'radial-gradient(circle, rgba(221,214,203,0.16) 0%, rgba(6,6,7,0.72) 48%, transparent 78%)',
          }}
        >
          {/* Architectural Rim Halo behind Crest */}
          <div className="relative mb-6 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
            <div className="absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border border-[#ddd6cb]/25 animate-pulse" />
            <div className="absolute w-28 h-28 sm:w-36 sm:h-36 rounded-full border border-[#f2ede4]/15" />

            {/* Multi-layer 3D Extruded Depth Stack for the O1 Monogram */}
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 sheen-effect rounded-full flex items-center justify-center">
              <OddOneMonogram
                className="absolute inset-0 w-full h-full opacity-20 translate-y-[5px] scale-[0.98] blur-[1px]"
                tone="light"
              />
              <OddOneMonogram
                className="absolute inset-0 w-full h-full opacity-40 translate-y-[2.5px] scale-[0.99]"
                tone="light"
              />
              <OddOneMonogram
                className="relative w-full h-full drop-shadow-[0_12px_32px_rgba(0,0,0,0.95)]"
                tone="light"
                glow
              />
            </div>
          </div>

          {/* Brushed Metallic Platinum Wordmark */}
          <div className="relative font-display-luxury font-semibold uppercase text-2xl sm:text-5xl tracking-[0.26em] sm:tracking-[0.44em] flex items-center leading-none select-none drop-shadow-[0_6px_28px_rgba(0,0,0,0.95)]">
            <span
              style={{
                background: 'linear-gradient(135deg, #ffffff 0%, #ddd6cb 45%, #a8a196 75%, #f6f2eb 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              ODD&nbsp;&nbsp;ON
            </span>
            <span className="inline-flex items-center ml-2.5">
              <svg width="28" height="30" viewBox="0 0 20 22" fill="none" className="overflow-visible">
                <line x1="1" y1="3" x2="19" y2="3" stroke="#f6f2eb" strokeWidth="3.2" strokeLinecap="round" />
                <line x1="1" y1="11" x2="17" y2="11" stroke="#ddd6cb" strokeWidth="3.2" strokeLinecap="round" />
                <line x1="1" y1="19" x2="19" y2="19" stroke="#f6f2eb" strokeWidth="3.2" strokeLinecap="round" />
              </svg>
            </span>
          </div>

          {/* Hairline Divider + Crisp Tagline */}
          <div className="mt-5 flex items-center gap-3">
            <span className="w-8 h-px bg-[#ddd6cb]/50" />
            <span className="font-crest-luxury text-xs sm:text-sm tracking-[0.44em] text-[#ffffff] uppercase font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
              FOR THE ODD ONES · INDIA
            </span>
            <span className="w-8 h-px bg-[#ddd6cb]/50" />
          </div>

          <p className="mt-3 font-serif-luxury italic text-sm sm:text-base text-[#e8e1d5] tracking-wide drop-shadow-[0_2px_12px_rgba(0,0,0,1)]">
            Never Multiplied. Built for Tactile Permanence.
          </p>
        </div>
      </div>

      {/* Final Luminous Out-Burst into White Gallery */}
      <div
        ref={flashRef}
        className="fixed inset-0 z-30 pointer-events-none bg-white opacity-0"
      />

      {/* Skip Intro Button */}
      <button
        onClick={() => {
          setIsDone(true);
          onComplete?.();
        }}
        className="fixed bottom-6 right-6 z-40 px-4 py-2 border border-[#ddd6cb]/40 bg-[#060607]/80 backdrop-blur-md text-[#ffffff] hover:border-[#ffffff] font-mono-luxury text-[10px] tracking-[0.24em] uppercase transition-colors"
      >
        Skip Intro →
      </button>
    </div>
  );
}
