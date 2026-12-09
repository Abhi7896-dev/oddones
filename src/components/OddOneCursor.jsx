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
    let animId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible((prev) => (prev ? prev : true));

      if (crosshairRef.current) {
        crosshairRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }

      const target = e.target;
      if (target instanceof Element) {
        if (target.closest('article, [data-cursor="inspect"]')) {
          setCursorMode('inspect');
        } else if (target.closest('a, button, input, select, textarea, [role="button"]')) {
          setCursorMode('pointer');
        } else {
          setCursorMode('default');
        }
      }
    };

    const onMouseLeave = () => setIsVisible(false);

    const onScroll = () => {
      if (!progressRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressRef.current.style.width = `${pct}%`;
    };

    const tick = () => {
      trailX += (mouseX - trailX) * 0.18;
      trailY += (mouseY - trailY) * 0.18;
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX}px, ${trailY}px, 0)`;
      }
      animId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointermove', onMouseMove, { passive: true });
    document.addEventListener('mouseenter', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    animId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointermove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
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

      {/* Custom ODD ON≡ Registration Cursor — crisp on light, dark, and photo surfaces */}
      <div
        className={`hidden lg:block fixed inset-0 pointer-events-none z-[9999] transition-opacity duration-150 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ filter: 'drop-shadow(0 0 1.5px rgba(255,255,255,0.92))' }}
        aria-hidden="true"
      >
        {/* 1. Instant Tailor's Crosshair (+) */}
        <div
          ref={crosshairRef}
          className="fixed top-0 left-0"
        >
          {/* Horizontal hairlines with center gap */}
          <span
            className={`absolute top-0 -translate-y-1/2 h-[1.5px] bg-[#111111] transition-all duration-200 ${
              cursorMode === 'inspect' ? 'w-0 opacity-0' : 'w-[6px] -left-[9px] opacity-100'
            }`}
          />
          <span
            className={`absolute top-0 -translate-y-1/2 h-[1.5px] bg-[#111111] transition-all duration-200 ${
              cursorMode === 'inspect' ? 'w-0 opacity-0' : 'w-[6px] left-[3px] opacity-100'
            }`}
          />
          {/* Vertical hairlines with center gap */}
          <span
            className={`absolute left-0 -translate-x-1/2 w-[1.5px] bg-[#111111] transition-all duration-200 ${
              cursorMode === 'inspect' ? 'h-0 opacity-0' : 'h-[6px] -top-[9px] opacity-100'
            }`}
          />
          <span
            className={`absolute left-0 -translate-x-1/2 w-[1.5px] bg-[#111111] transition-all duration-200 ${
              cursorMode === 'inspect' ? 'h-0 opacity-0' : 'h-[6px] top-[3px] opacity-100'
            }`}
          />
          {/* Center pinpoint */}
          <span className="absolute top-0 left-0 -ml-[1.5px] -mt-[1.5px] w-[3px] h-[3px] bg-[#111111]" />
        </div>

        {/* 2. Trailing ODD ON≡ Mark & Viewfinder Brackets */}
        <div
          ref={trailRef}
          className="fixed top-0 left-0"
        >
          {cursorMode === 'inspect' ? (
            /* Four Architectural Viewfinder Crop Brackets framing ≡ */
            <div className="relative -ml-[19px] -mt-[19px] w-[38px] h-[38px] flex items-center justify-center animate-fadeIn">
              <span className="absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px] border-[#111111]" />
              <span className="absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px] border-[#111111]" />
              <span className="absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px] border-[#111111]" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px] border-[#111111]" />

              {/* Signature ≡ bars inside crop frame */}
              <div className="flex flex-col gap-[2.5px]">
                <span className="w-3 h-[1.5px] bg-[#111111]" />
                <span className="w-2.5 h-[1.5px] bg-[#111111]" />
                <span className="w-3 h-[1.5px] bg-[#111111]" />
              </div>
            </div>
          ) : (
            /* Subtle trailing ≡ mark offset beside the crosshair */
            <div
              className={`ml-[10px] mt-[10px] flex flex-col gap-[2.5px] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                cursorMode === 'pointer' ? 'rotate-90 scale-110' : 'rotate-0 scale-100 opacity-85'
              }`}
            >
              <span className="w-2.5 h-[1.5px] bg-[#111111]" />
              <span className="w-2 h-[1.5px] bg-[#111111]" />
              <span className="w-2.5 h-[1.5px] bg-[#111111]" />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
