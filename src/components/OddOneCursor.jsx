import React, { useEffect, useRef } from 'react';

/**
 * Minimal Top Scroll Progress Thread (uses normal OS cursor everywhere)
 */
export default function OddOneCursor() {
  const progressRef = useRef(null);

  useEffect(() => {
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

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (scrollRaf !== null) cancelAnimationFrame(scrollRaf);
    };
  }, []);

  return (
    <div className="fixed top-0 left-0 right-0 h-[1.5px] z-50 pointer-events-none bg-transparent">
      <div
        ref={progressRef}
        className="h-full bg-[#111111] transition-[width] duration-75 ease-out"
        style={{ width: '0%' }}
      />
    </div>
  );
}
