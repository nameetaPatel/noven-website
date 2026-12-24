'use client';

import { useEffect, useRef, useState } from 'react';

const clamp = (v) => Math.min(1, Math.max(0, v));

/** Sticks to the screen while the text opens one line at a time. */
export default function AboutReader({ text, label = 'A bit about us', stickers = [] }) {
  const sec = useRef(null);
  const pin = useRef(null);
  const p = useRef(null);
  const [lines, setLines] = useState(null);

  // find where the browser breaks the lines
  useEffect(() => {
    let width = 0;
    const split = () => {
      if (!p.current || !pin.current) return;
      width = window.innerWidth;
      const words = text.split(' ');
      const ghost = p.current.cloneNode(false);
      ghost.removeAttribute('id');
      ghost.style.cssText = `position:absolute;visibility:hidden;left:0;top:0;margin:0;width:${p.current.clientWidth}px`;
      ghost.innerHTML = words.map((w) => `<span style="display:inline-block">${w}</span>`).join(' ');
      pin.current.append(ghost);
      const out = [];
      let y = null;
      [...ghost.children].forEach((s, i) => {
        if (y === null || Math.abs(s.offsetTop - y) > 6) { out.push([]); y = s.offsetTop; }
        out.at(-1).push(words[i]);
      });
      ghost.remove();
      setLines(out.map((l) => l.join(' ')));
    };
    split();
    document.fonts?.ready.then(split);
    const onResize = () => { if (window.innerWidth !== width) split(); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [text]);

  // open the lines while scrolling
  useEffect(() => {
    if (!lines) return;
    const calm = window.matchMedia('(prefers-reduced-motion:reduce)').matches;
    const read = () => {
      if (!sec.current || !pin.current || !p.current) return;
      const r = sec.current.getBoundingClientRect();
      const h = window.innerHeight;
      const at = calm ? lines.length : clamp((-r.top + h * 0.18) / (r.height - pin.current.offsetHeight + h * 0.04)) * lines.length;
      [...p.current.children].forEach((el, i) => {
        const o = clamp(at - i);
        el.style.setProperty('--o', o ? 1 : 0);
        el.classList.toggle('done', o >= 1);
        el.style.backgroundSize = o >= 1 ? '' : `calc(${o * 100}% + ${o ? 1.2 : 0}em) 100%,100% 100%`;
      });
    };
    read();
    window.addEventListener('scroll', read, { passive: true });
    window.addEventListener('resize', read);
    return () => { window.removeEventListener('scroll', read); window.removeEventListener('resize', read); };
  }, [lines]);

  return (
    // scroll distance per line: 17vh on phones, 26vh on larger screens (see --per in pages.css)
    <section className="about" ref={sec} style={{ '--read': `calc(${lines?.length ?? 6} * var(--per))` }}>
      <div className="pin" ref={pin}>
        <h2 className="lbl">{label}</h2>
        <p className="stmt" ref={p}>{lines ? lines.map((l, i) => <span className="rl" key={`${i}${l}`}>{l} </span>) : text}</p>
        {stickers.map((s, i) => <span className={`st a${i + 1}`} key={s}>{s}</span>)}
      </div>
    </section>
  );
}
