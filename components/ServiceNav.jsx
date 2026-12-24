'use client';

import { useEffect, useRef, useState } from 'react';
import { services } from '@/lib/site';

/** Row of pills that sticks under the menu and marks the service you are reading */
export default function ServiceNav() {
  const [cur, setCur] = useState(services[0].id);
  const bar = useRef(null);
  useEffect(() => {
    const io = new IntersectionObserver((list) => list.forEach((e) => e.isIntersecting && setCur(e.target.id)), { rootMargin: '-35% 0px -60% 0px' });
    services.forEach((s) => io.observe(document.getElementById(s.id)));
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const b = bar.current;
    const a = b.querySelector('[aria-current]');
    if (a) b.scrollTo({ left: a.offsetLeft - (b.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
  }, [cur]);
  return (
    <nav className="snav" aria-label="Services on this page" ref={bar}>
      {services.map((s) => <a key={s.id} href={`#${s.id}`} aria-current={cur === s.id ? 'true' : undefined}>{s.name}</a>)}
    </nav>
  );
}
