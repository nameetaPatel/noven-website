'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { pages, site } from '@/lib/site';

export default function Footer() {
  const big = useRef(null);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver((e) => e[0].isIntersecting && setSeen(true), { threshold: 0.2 });
    io.observe(big.current);
    return () => io.disconnect();
  }, []);

  return (
    <footer>
      <svg viewBox="0 0 1000 400" preserveAspectRatio="none" aria-hidden="true"><path d="M0 200C100 0 200 400 300 200S500 0 600 200 800 400 1000 150M-50 320C150 260 250 380 450 300" /></svg>
      <div className="fg">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <span className="flogo"><img src="/images/noven-logo.webp" alt={site.legalName} width="256" height="61" /></span>
          <h2>Okay, that’s enough website</h2>
          <Link className="go" href="/contact-us/" style={{ display: 'inline-flex' }}>Let’s Talk<i aria-hidden="true">↗</i></Link>
          <p style={{ marginTop: 28 }}>
            <small>Email us</small>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <a href={site.phoneHref}>{site.phone}</a>
          </p>
        </div>
        <div>
          <small>Main menu</small>
          {pages.map((p) => <Link key={p.href} href={p.href}>{p.label}</Link>)}
        </div>
        <div>
          {site.social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>)}
          <p className="fnote">Handmade by humans.<br />Well, digitally.</p>
          <p className="fnote">© 2026 Noven Digital, Hyderabad</p>
        </div>
      </div>
      <div className={`big${seen ? ' in' : ''}`} ref={big} aria-hidden="true">
        {[...'NOVEN'].map((c, i) => <span key={i} style={{ '--i': i }}>{c}</span>)}
      </div>
    </footer>
  );
}
