'use client';

import { useEffect, useState } from 'react';
import { testimonials as list } from '@/lib/site';

export default function Testimonials() {
  const [cur, setCur] = useState(0);
  const next = () => setCur((c) => (c + 1) % list.length);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [cur]);
  return (
    <section className="tm">
      <p className="lbl">Testimonials</p>
      <h2 className="d" data-r>Apparently, they like us</h2>
      <div className="stage" role="button" tabIndex={0} aria-label="Show next testimonial" onClick={next} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } }}>
        {list.map((t, i) => (
          <div className="q" key={t.name} data-p={(i - cur + list.length) % list.length} aria-hidden={i !== cur}>
            <h3>{t.title}</h3>
            <div className="r">
              <div className="who"><div className="av" aria-hidden="true">{t.name[0]}</div>{t.name}<br /><span style={{ fontWeight: 600 }}>{t.role}</span></div>
              <p>{t.text}</p>
            </div>
          </div>
        ))}
        <div className="bars" aria-hidden="true">{list.map((t, i) => <i key={t.name} className={i === cur ? 'on' : ''} />)}</div>
      </div>
    </section>
  );
}
