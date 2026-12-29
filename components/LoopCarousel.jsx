'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Link from 'next/link';

const STEP_MS = 3000; // one card every 3 seconds
const HOLD_MS = 6000; // pause after a swipe or a dot click

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/**
 * Endless carousel using the same card look as "Industries we serve".
 * The whole row slides as one piece (transform), so timing is exact. Cards are repeated three times;
 * whenever the row drifts out of the middle set it jumps, without animation, to the same card in the middle set,
 * so visitors only ever see it moving forward.
 */
export default function LoopCarousel({ items, title, intro, more, id }) {
  const N = items.length;
  const list = [...items, ...items, ...items];
  const view = useRef(null);
  const track = useRef(null);
  const [idx, setIdx] = useState(N);
  const idxRef = useRef(N);
  const [anim, setAnim] = useState(false);
  const [geo, setGeo] = useState(null); // { viewW, cardW, step }
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const hold = useRef(0);
  const seen = useRef(false);
  const calm = useRef(false);
  const touchX = useRef(null);

  const moveTo = (i, animate = true) => {
    idxRef.current = i;
    setAnim(animate && !calm.current);
    setIdx(i);
  };
  // bring the row back into the middle set (no animation)
  const normalise = () => {
    const i = idxRef.current;
    if (i >= 2 * N) moveTo(i - N, false);
    else if (i < N) moveTo(i + N, false);
  };
  const step = (d) => {
    const i = idxRef.current;
    if (i >= 2 * N || i < N) normalise();
    // wait one frame so the jump is drawn before the next slide starts
    requestAnimationFrame(() => requestAnimationFrame(() => {
      const next = idxRef.current + d;
      moveTo(next);
      if (calm.current) normalise();
    }));
  };

  // measure card size and gap
  useIsoLayout(() => {
    const measure = () => {
      const v = view.current, t = track.current;
      if (!v || !t || !t.children[0]) return;
      const cardW = t.children[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
      setGeo({ viewW: v.clientWidth, cardW, step: cardW + gap });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(view.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    calm.current = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const io = new IntersectionObserver((e) => { seen.current = e.at(-1).isIntersecting; }, { threshold: 0.2 });
    io.observe(view.current);
    const timer = setInterval(() => {
      if (!seen.current || pausedRef.current || document.hidden || Date.now() < hold.current) return;
      step(1);
    }, STEP_MS);
    return () => { clearInterval(timer); io.disconnect(); };
  }, []);

  const onEnd = (e) => { if (e.target === track.current) normalise(); };
  const pick = (i) => { hold.current = Date.now() + HOLD_MS; moveTo(N + i); };
  const togglePause = () => { pausedRef.current = !pausedRef.current; setPaused(pausedRef.current); };

  const x = geo ? geo.viewW / 2 - (idx * geo.step + geo.cardW / 2) : 0;
  const active = ((idx % N) + N) % N;

  return (
    <section className="inds many" id={id} aria-roledescription="carousel" aria-label={title}>
      <h2 className="d">{title}</h2>
      {intro && <p className="iintro">{intro}</p>}
      <div
        className="lc-view"
        ref={view}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; hold.current = Date.now() + HOLD_MS; }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(dx) > 40) { hold.current = Date.now() + HOLD_MS; step(dx < 0 ? 1 : -1); }
        }}
      >
        <div
          className={`lc-track${anim ? '' : ' still'}${geo ? '' : ' unset'}`}
          ref={track}
          style={{ transform: `translate3d(${x}px,0,0)` }}
          onTransitionEnd={onEnd}
        >
          {list.map((it, i) => {
            const copy = i < N || i >= 2 * N;
            return (
              <Link
                className={`icard${i === idx ? ' on' : ''}`}
                key={i}
                href={it.href}
                aria-roledescription="slide"
                aria-label={`${it.name}: ${it.service}`}
                aria-hidden={copy || undefined}
                tabIndex={copy ? -1 : undefined}
                draggable={false}
              >
                <div className="ihead">
                  <span className="iic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={it.icon} /></svg></span>
                  <b>{it.name}</b>
                </div>
                {it.svg ? <div className="iart" dangerouslySetInnerHTML={{ __html: it.svg }} /> : <div className="iart">{it.art}</div>}
                <div className="ibody">
                  <h3>{it.service}</h3>
                  <p>{it.text}</p>
                  <i className="iarr" aria-hidden="true">›</i>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      <div className="idots">
        {items.map((it, i) => (
          <button key={i} type="button" aria-label={`Show card ${i + 1}: ${it.name}`} aria-current={i === active} onClick={() => pick(i)} />
        ))}
        <button type="button" className="ipause" aria-pressed={paused} onClick={togglePause}>
          {paused ? '▶ Play' : '❚❚ Pause'}
        </button>
      </div>
      {more && <div className="imore"><Link className="go" href={more.href}>{more.label}<i aria-hidden="true">↗</i></Link></div>}
    </section>
  );
}
