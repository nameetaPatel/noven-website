'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { industries } from '@/lib/industryArt';

const STEP = 3500; // ms between automatic moves
const HOLD = 7000; // ms the carousel waits after someone touches or picks a card

/**
 * Row of industry cards that moves on its own.
 * Desktop: the open (dark, wider) card moves along every few seconds.
 * Tablet and phone: the strip slides to the next card.
 * Pointing, touching or focusing pauses it; reduced-motion users get no auto movement.
 */
export default function Industries({ items = industries, title = 'Industries we serve', intro, more, id }) {
  const [on, setOn] = useState(0);
  const row = useRef(null);
  const cur = useRef(0);
  const wait = useRef(0);
  const hover = useRef(false);

  const strip = () => window.matchMedia('(max-width:860px)').matches;

  const go = (i, smooth = true) => {
    const n = (i + items.length) % items.length;
    cur.current = n;
    const g = row.current;
    if (g && strip()) {
      // only scroll here: changing a card's class mid-scroll makes the browser re-snap and cancel the slide.
      // The scroll handler marks the open card once the strip settles.
      const c = g.children[n];
      g.scrollTo({ left: c.offsetLeft - g.children[0].offsetLeft - (g.clientWidth - c.offsetWidth) / 2 + parseFloat(getComputedStyle(g).paddingLeft), behavior: smooth ? 'smooth' : 'auto' });
    } else {
      setOn(n);
    }
  };
  const pick = (i) => { wait.current = Date.now() + HOLD; go(i); };

  useEffect(() => {
    const g = row.current;
    let seen = false, t;
    const hold = () => { wait.current = Date.now() + HOLD; };
    // on the strip, the card nearest the middle is the open one
    const centred = () => {
      const mid = g.getBoundingClientRect().left + g.clientWidth / 2;
      const gap = [...g.children].map((c) => { const r = c.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - mid); });
      return gap.indexOf(Math.min(...gap));
    };
    const onScroll = () => {
      if (!strip()) return;
      clearTimeout(t);
      t = setTimeout(() => { cur.current = centred(); setOn(cur.current); }, 90);
    };
    const io = new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; }, { threshold: 0.2 });
    io.observe(g);
    g.addEventListener('scroll', onScroll, { passive: true });
    g.addEventListener('touchstart', hold, { passive: true });
    g.addEventListener('focusin', hold);
    const calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const auto = calm ? 0 : setInterval(() => {
      if (seen && !hover.current && Date.now() > wait.current && !document.hidden) go((strip() ? centred() : cur.current) + 1);
    }, STEP);
    return () => { clearTimeout(t); clearInterval(auto); io.disconnect(); g.removeEventListener('scroll', onScroll); g.removeEventListener('touchstart', hold); g.removeEventListener('focusin', hold); };
  }, []);

  return (
    <section className="inds" id={id} aria-roledescription="carousel" aria-label={title}>
      <h2 className="d" data-r>{title}</h2>
      {intro && <p className="iintro">{intro}</p>}
      <div
        className="irow"
        ref={row}
        onPointerEnter={(e) => { if (e.pointerType === 'mouse') hover.current = true; }}
        onPointerLeave={() => { hover.current = false; wait.current = Date.now() + 1500; }}
      >
        {items.map((it, i) => (
          <Link
            className={`icard${i === on ? ' on' : ''}`}
            key={i}
            href={it.href}
            aria-roledescription="slide"
            aria-label={`${it.name}: ${it.service}`}
            onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !strip()) { cur.current = i; setOn(i); } }}
            onFocus={() => { cur.current = i; setOn(i); }}
          >
            <div className="ihead">
              <span className="iic" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d={it.icon} /></svg>
              </span>
              <b>{it.name}</b>
            </div>
            {it.svg ? <div className="iart" dangerouslySetInnerHTML={{ __html: it.svg }} /> : <div className="iart">{it.art}</div>}
            <div className="ibody">
              <h3>{it.service}</h3>
              <p>{it.text}</p>
              <i className="iarr" aria-hidden="true">›</i>
            </div>
          </Link>
        ))}
      </div>
      <div className="idots">
        {items.map((it, i) => (
          <button key={i} type="button" aria-label={`Show ${it.name}`} aria-current={i === on} onClick={() => pick(i)} />
        ))}
      </div>
      {more && <div className="imore"><Link className="go" href={more.href}>{more.label}<i aria-hidden="true">↗</i></Link></div>}
    </section>
  );
}
