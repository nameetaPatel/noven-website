'use client';

import { useEffect, useRef } from 'react';

const D = 'M10 200C150 -20 280 240 130 290S-40 120 70 40';

/** Red loops on the left and right edge, drifting slowly on scroll. */
export default function Loops() {
  const a = useRef(null);
  const b = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const move = () => { if (!a.current || !b.current) return; a.current.style.translate = `0 ${scrollY * 0.12}px`; b.current.style.translate = `0 ${scrollY * 0.08}px`; };
    window.addEventListener('scroll', move, { passive: true });
    return () => window.removeEventListener('scroll', move);
  }, []);
  return (
    <>
      <svg ref={a} className="loop la" viewBox="0 0 300 300" aria-hidden="true"><path pathLength="1" d={D} /></svg>
      <svg ref={b} className="loop lb" viewBox="0 0 300 300" aria-hidden="true"><path pathLength="1" d={D} /></svg>
    </>
  );
}
