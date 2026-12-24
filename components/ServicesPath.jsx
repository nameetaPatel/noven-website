'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import Icon from './Icon';
import { services } from '@/lib/site';

const D = 'M900 40C300 60 200 200 500 300S900 460 400 560 100 760 520 860 900 1060 300 1160 100 1300 450 1380';

/** Winding path that draws itself while you scroll */
export default function ServicesPath() {
  const box = useRef(null);
  const line = useRef(null);
  useEffect(() => {
    const draw = () => {
      if (!box.current || !line.current) return;
      const r = box.current.getBoundingClientRect();
      line.current.style.strokeDashoffset = 1 - Math.min(1, Math.max(0, (window.innerHeight * 0.75 - r.top) / (r.height * 0.95)));
    };
    draw();
    window.addEventListener('scroll', draw, { passive: true });
    window.addEventListener('resize', draw);
    return () => { window.removeEventListener('scroll', draw); window.removeEventListener('resize', draw); };
  }, []);
  return (
    <section className="srv">
      <p className="lbl">Our services</p>
      <h2 className="d" data-r>This is our thing</h2>
      <div className="path" ref={box}>
        <svg viewBox="0 0 1000 1400" preserveAspectRatio="none" aria-hidden="true">
          <path d={D} stroke="#F8C4BE" />
          <path ref={line} pathLength="1" strokeDasharray="1" strokeDashoffset="1" stroke="#C11220" d={D} />
        </svg>
        {services.map((s) => (
          <Link className="item" key={s.id} href={`/services/#${s.id}`} data-r style={s.pos}>
            <div className="row"><Icon d={s.icon} /><h3>{s.name}</h3></div>
            <p>{s.short}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
