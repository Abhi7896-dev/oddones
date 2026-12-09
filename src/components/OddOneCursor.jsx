import React, { useEffect, useRef, useState } from 'react';

/**
 * Signature ODD ON≡ Tailor's Registration Cursor & Scroll Thread
 * - Replaces the generic circle cursor with:
 *   1. Instant Tailor's Crosshair (+) with open center registration gap
 *   2. Trailing 3-bar ODD ON≡ mark (≡) that morphs on hover:
 *      - pointer: bars align crisply
 *      - inspect: expands into 4 architectural viewfinder brackets (┌ ┐ └ ┘)
 */
export default function OddOneCursor() {
  const crosshairRef = useRef(null);
  const trailRef = useRef(null);
  const progressRef = useRef(null);
  const [cursorMode, setCursorMode] = useState('default'); // 'default' | 'pointer' | 'inspect'
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let trailX = mouseX;
    let trailY = mouseY;
    let animId = null;
    let currentMode = 'default';

    const tick = () => {
      const dx = mouseX - trailX;
      const dy = mouseY - trailY;
      trailX += dx * 0.22;
      trailY += dy * 0.22;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
      }
      if (Math.abs(dx) > 0.25 || Math.abs(dy) > 0.25) {
        animId = requestAnimationFrame(tick);
      } else {
        animId = null;
      }
    };

    const startLoop = () => {
      if (animId === null) {
        animId = requestAnimationFrame(tick);
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible((prev) => (prev ? prev : true));

      if (crosshairRef.current) {
        crosshairRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
      startLoop();

      const target = e.target;
      if (target instanceof Element) {
        const nextMode = target.closest('article, [data-cursor="inspect"]')
          ? 'inspect'
          : target.closest('a, button, input, select, textarea, [role="button"]')
          ? 'pointer'
          : 'default';
        if (nextMode !== currentMode) {
          currentMode = nextMode;
          setCursorMode(nextMode);
        }
      }
    };

    const onMouseLeave = () => setIsVisible(false);

    let scrollRaf = null;
    const onScroll = () => {
      if (scrollRaf !== null) return;
      scrollRaf = requestAnimationFrame(() => {
        scrollRaf = null;
        if (!progressRef.current) return;
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        progressRef.current.style.width = `${pct}%`;
      });
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointermove', onMouseMove, { passive: true });
    document.addEventListener('mouseenter', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointermove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      if (animId !== null) cancelAnimationFrame(animId);
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  return (
    <>
      {/* Hide default OS cursor on desktop fine pointers only while custom cursor is active */}
      {isVisible && (
        <style>{`
          @media (pointer: fine) and (min-width: 1024px) {
            body, body * { cursor: none !important; }
          }
        `}</style>
      )}

      {/* Top Scroll Progress Thread */}
      <div className="fixed top-0 left-0 right-0 h-[1.5px] z-50 pointer-events-none bg-transparent">
        <div
          ref={progressRef}
          className="h-full bg-[#111111] transition-[width] duration-75 ease-out"
          style={{ width: '0%' }}
        />
      </div>

      {/* Custom ODD ON≡ Registration Cursor */}
      <div
        className={`hidden lg:block fixed inset-0 pointer-events-none z-[9999] mix-blend-difference transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      >
        {/* 1. Instant Tailor's Crosshair (+) */}
        <div
          ref={crosshairRef}
          className="fixed top-0 left-0"
        >
          {/* Horizontal hairlines with center gap */}
          <span
            className={`absolute top-0 -translate-y-1/2 h-px bg-white transition-all duration-200 ${
              cursorMode === 'inspect' ? 'w-0 opacity-0' : 'w-[5px] -left-[8px] opacity-95'
            }`}
          />
          <span
            className={`absolute top-0 -translate-y-1/2 h-px bg-white transition-all duration-200 ${
              cursorMode === 'inspect' ? 'w-0 opacity-0' : 'w-[5px] left-[3px] opacity-95'
            }`}
          />
          {/* Vertical hairlines with center gap */}
          <span
            className={`absolute left-0 -translate-x-1/2 w-px bg-white transition-all duration-200 ${
              cursorMode === 'inspect' ? 'h-0 opacity-0' : 'h-[5px] -top-[8px] opacity-95'
            }`}
          />
          <span
            className={`absolute left-0 -translate-x-1/2 w-px bg-white transition-all duration-200 ${
              cursorMode === 'inspect' ? 'h-0 opacity-0' : 'h-[5px] top-[3px] opacity-95'
            }`}
          />
          {/* Center pinpoint */}
          <span className="absolute top-0 left-0 -ml-[1px] -mt-[1px] w-[2px] h-[2px] bg-white" />
        </div>

        {/* 2. Trailing ODD ON≡ Mark & Viewfinder Brackets */}
        <div
          ref={trailRef}
          className="fixed top-0 left-0"
        >
          {cursorMode === 'inspect' ? (
            /* Four Architectural Viewfinder Crop Brackets framing ≡ */
            <div className="relative -ml-[19px] -mt-[19px] w-[38px] h-[38px] flex items-center justify-center animate-fadeIn">
              <span className="absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-white" />
              <span className="absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-white" />
              <span className="absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-white" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-white" />

              {/* Signature ≡ bars inside crop frame */}
              <div className="flex flex-col gap-[2.5px]">
                <span className="w-3 h-[1.25px] bg-white" />
                <span className="w-2.5 h-[1.25px] bg-white" />
                <span className="w-3 h-[1.25px] bg-white" />
              </div>
            </div>
          ) : (
            /* Subtle trailing ≡ mark offset beside the crosshair */
            <div
              className={`ml-[10px] mt-[10px] flex flex-col gap-[2.5px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                cursorMode === 'pointer' ? 'rotate-90 scale-110' : 'rotate-0 scale-100 opacity-75'
              }`}
            >
              <span className="w-2.5 h-[1.25px] bg-white" />
              <span className="w-2 h-[1.25px] bg-white" />
              <span className="w-2.5 h-[1.25px] bg-white" />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
