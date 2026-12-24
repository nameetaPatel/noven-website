'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ProjectCard from './ProjectCard';
import { projects } from '@/lib/site';

/** 3 per line on desktop, 2 on tablet, carousel on phones. */
export default function SelectedWorks() {
  const grid = useRef(null);
  const [cur, setCur] = useState(0);
  const now = useRef(0);
  const wait = useRef(0);

  const go = (i) => {
    const g = grid.current;
    if (!g) return;
    const n = (i + g.children.length) % g.children.length;
    const card = g.children[n];
    g.scrollTo({ left: card.offsetLeft - g.children[0].offsetLeft - (n ? (g.clientWidth - card.offsetWidth) / 2 - 20 : 0), behavior: 'smooth' });
    now.current = n;
    setCur(n);
  };
  const pick = (i) => { wait.current = Date.now() + 7000; go(i); };

  useEffect(() => {
    const g = grid.current;
    let seen = false, t;
    const hold = () => { wait.current = Date.now() + 7000; };
    const onScroll = () => {
      clearTimeout(t);
      t = setTimeout(() => {
        const mid = g.getBoundingClientRect().left + g.clientWidth / 2;
        const gap = [...g.children].map((c) => { const r = c.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - mid); });
        now.current = gap.indexOf(Math.min(...gap));
        setCur(now.current);
      }, 90);
    };
    const io = new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; }, { threshold: 0.5 });
    io.observe(g);
    g.addEventListener('scroll', onScroll, { passive: true });
    g.addEventListener('touchstart', hold, { passive: true });
    g.addEventListener('focusin', hold);
    const phone = window.matchMedia('(max-width:700px)');
    const calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const auto = calm ? 0 : setInterval(() => { if (phone.matches && seen && Date.now() > wait.current) go(now.current + 1); }, 3500);
    return () => { clearTimeout(t); clearInterval(auto); io.disconnect(); g.removeEventListener('scroll', onScroll); g.removeEventListener('touchstart', hold); g.removeEventListener('focusin', hold); };
  }, []);

  return (
    <section className="work">
      <div className="hd"><p className="lbl">Featured projects</p><h2 className="d" data-r>Selected works</h2></div>
      <div className="wgrid" ref={grid}>{projects.map((p) => <ProjectCard key={p.id} p={p} />)}</div>
      <div className="wnav">
        <button type="button" aria-label="Previous project" onClick={() => pick(cur - 1)}>←</button>
        <div className="wdots">{projects.map((p, i) => <button key={p.id} type="button" aria-label={`Project ${i + 1} of ${projects.length}`} aria-current={i === cur} onClick={() => pick(i)} />)}</div>
        <button type="button" aria-label="Next project" onClick={() => pick(cur + 1)}>→</button>
      </div>
      <div className="more">
        <h2 className="d" data-r>We could keep going, but there’s a whole page for that.</h2>
        <span className="st m1">The plot thickens</span><span className="st m2">Very convenient</span><span className="st m3">There’s more</span>
        <Link className="go" href="/portfolio/">See all projects<i aria-hidden="true">↗</i></Link>
      </div>
    </section>
  );
}
