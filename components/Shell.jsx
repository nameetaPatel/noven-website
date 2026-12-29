'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Header from './Header';
import Footer from './Footer';
import EnquiryPopup from './EnquiryPopup';

const calm = () => window.matchMedia('(prefers-reduced-motion:reduce)').matches;

/** Everything that stays on screen on every page: ND preloader, menu, side tab, cursor, footer. */
export default function Shell({ children }) {
  const path = usePathname();
  const [phase, setPhase] = useState('draw'); // draw -> grow -> out -> done
  const cur = useRef(null);

  // ND preloader: plays once per visit, not on every page change
  useEffect(() => {
    if (calm()) { setPhase('done'); return; }
    document.documentElement.style.overflow = 'hidden';
    const t = [
      setTimeout(() => setPhase('grow'), 1300),
      setTimeout(() => { setPhase('out'); document.documentElement.style.overflow = ''; }, 2200),
      setTimeout(() => setPhase('done'), 3300),
    ];
    return () => { t.forEach(clearTimeout); document.documentElement.style.overflow = ''; };
  }, []);

  // blocks marked data-r slide up when they enter the screen
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    const watch = () => document.querySelectorAll('[data-r]:not(.in)').forEach((el) => {
      // anything already scrolled past is shown straight away
      if (el.getBoundingClientRect().bottom < 0) el.classList.add('in');
      else io.observe(el);
    });
    watch();
    // fast scrolling, jumps and restored scroll positions can skip past a block without the observer seeing it
    let raf = 0;
    const sweep = () => {
      raf = 0;
      document.querySelectorAll('[data-r]:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight * 0.92) el.classList.add('in'); });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(sweep); };
    window.addEventListener('scroll', onScroll, { passive: true });
    // after moving between pages the new page can render after this runs, so also catch blocks added later
    const mo = new MutationObserver(watch);
    mo.observe(document.getElementById('main') || document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, [path]);

  // red dot that follows the mouse
  useEffect(() => {
    if (!window.matchMedia('(hover:hover)').matches || calm()) return;
    const el = cur.current;
    let mx = -50, my = -50, x = -50, y = -50, raf = 0;
    const move = (e) => {
      mx = e.clientX; my = e.clientY;
      el.classList.toggle('h', !!e.target.closest?.('a,button'));
      el.classList.toggle('n', !!e.target.closest?.('.stage'));
    };
    const loop = () => { x += (mx - x) * 0.2; y += (my - y) * 0.2; el.style.transform = `translate(${x - 9}px,${y - 9}px)`; raf = requestAnimationFrame(loop); };
    window.addEventListener('pointermove', move);
    loop();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', move); };
  }, []);

  const loading = phase === 'draw' || phase === 'grow';

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      {phase !== 'done' && (
        <div className={`pre${phase === 'grow' ? ' go' : ''}${phase === 'out' ? ' go out' : ''}`} aria-hidden="true">
          <svg className="pm" viewBox="0 0 208 120">
            <path pathLength="1" d="M22 100C23 74 24 46 25 22C40 46 62 78 79 99C80 74 81 46 82 21" />
            <path pathLength="1" d="M124 24C122 48 122 74 123 98C164 101 188 82 188 59C188 36 160 19 112 23" />
          </svg>
          <i className="pc" />
        </div>
      )}
      <Header />
      <main id="main" className={loading ? 'pl' : undefined}>{children}</main>
      <Footer />
      <EnquiryPopup />
      <i className="cur" ref={cur} aria-hidden="true" />
    </>
  );
}
