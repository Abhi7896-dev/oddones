import React, { useEffect, useRef } from 'react';

/**
 * Serene Atelier Daylight & Linen-Wash Background for ODD ON≡
 * Replaces geometric wireframes with subtle, natural-daylight motion
 * inspired by sunlight drifting across sheer linen in a quiet atelier.
 */
export default function DimensionalBackground({
  mousePos = { x: 600, y: 300 },
}) {
  const canvasRef = useRef(null);
  const mouseRef = useRef(mousePos);

  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let animId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let smoothMx = 0.5;
    let smoothMy = 0.5;

    const isMobileOrTouch =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      window.innerWidth < 1024;

    const resize = () => {
      const dpr = isMobileOrTouch ? 1 : Math.min(window.devicePixelRatio || 1, 2);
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

    let t = 0;

    const render = () => {
      t += 0.0035;

      const targetMx = (mouseRef.current?.x ?? width * 0.5) / Math.max(width, 1);
      const targetMy = (mouseRef.current?.y ?? height * 0.5) / Math.max(height, 1);
      smoothMx += (targetMx - smoothMx) * 0.03;
      smoothMy += (targetMy - smoothMy) * 0.03;

      ctx.clearRect(0, 0, width, height);

      // 1. Soft Warm Cream-Peach Daylight Wash (slowly drifting)
      const x1 = width * (0.28 + Math.sin(t * 0.7) * 0.08) + (smoothMx - 0.5) * 40;
      const y1 = height * (0.25 + Math.cos(t * 0.5) * 0.08) + (smoothMy - 0.5) * 30;
      const r1 = Math.max(width, height) * 0.58;

      const grad1 = ctx.createRadialGradient(x1, y1, 0, x1, y1, r1);
      grad1.addColorStop(0, 'rgba(246, 224, 207, 0.62)');
      grad1.addColorStop(0.5, 'rgba(249, 236, 225, 0.34)');
      grad1.addColorStop(1, 'rgba(246, 243, 238, 0)');
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      // 2. Secondary Light Dove-Grey Stone Wash (counter-drifting)
      const x2 = width * (0.75 + Math.cos(t * 0.6) * 0.08) - (smoothMx - 0.5) * 30;
      const y2 = height * (0.72 + Math.sin(t * 0.8) * 0.08) - (smoothMy - 0.5) * 25;
      const r2 = Math.max(width, height) * 0.54;

      const grad2 = ctx.createRadialGradient(x2, y2, 0, x2, y2, r2);
      grad2.addColorStop(0, 'rgba(222, 222, 220, 0.65)');
      grad2.addColorStop(0.55, 'rgba(235, 233, 229, 0.32)');
      grad2.addColorStop(1, 'rgba(246, 243, 238, 0)');
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 3. Whisper-quiet Architectural Pattern-Paper Column Guides
      const containerMax = Math.min(1280, width - 80);
      const leftEdge = (width - containerMax) * 0.5;
      const cols = 4;
      ctx.strokeStyle = 'rgba(17, 17, 17, 0.032)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= cols; i++) {
        const lx = Math.round(leftEdge + (containerMax / cols) * i) + 0.5;
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx, height);
        ctx.stroke();
      }

      // 4. Subtle Scroll-Parallax ODD ON≡ Monogram Bars (≡)
      const scrollShift = (window.scrollY || 0) * 0.08;
      const barCenterX = width * 0.86 + (smoothMx - 0.5) * 18;
      const barBaseY = (height * 0.52 - (scrollShift % (height * 0.45)));
      ctx.strokeStyle = 'rgba(17, 17, 17, 0.04)';
      ctx.lineWidth = 1.25;
      [-18, 0, 18].forEach((dy, idx) => {
        const bw = idx === 1 ? 38 : 48;
        ctx.beginPath();
        ctx.moveTo(barCenterX - bw * 0.5, barBaseY + dy);
        ctx.lineTo(barCenterX + bw * 0.5, barBaseY + dy);
        ctx.stroke();
      });

      if (!isMobileOrTouch) {
        animId = requestAnimationFrame(render);
      }
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 opacity-100"
    />
  );
}
