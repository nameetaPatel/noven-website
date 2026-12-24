'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';
import { mega, pages, site } from '@/lib/site';

export default function Header() {
  const path = usePathname();
  const [mega_, setMega] = useState(false);
  const [menu, setMenu] = useState(false);
  const openBtn = useRef(null);
  const closeBtn = useRef(null);
  const wasOpen = useRef(false);

  // close everything after moving to another page
  useEffect(() => { setMega(false); setMenu(false); }, [path]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { setMega(false); setMenu(false); } };
    const onClick = (e) => { if (!e.target.closest('.nb')) setMega(false); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('click', onClick);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('click', onClick); };
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? 'hidden' : '';
    if (menu) closeBtn.current?.focus();
    else if (wasOpen.current) openBtn.current?.focus({ preventScroll: true });
    wasOpen.current = menu;
  }, [menu]);

  const here = (href) => (path === href || path === href.replace(/\/$/, '') ? 'page' : undefined);

  return (
    <>
      <header className="nav">
        <div className="nb" onMouseLeave={() => setMega(false)}>
          <Logo />
          <ul className="links">
            <li>
              <button className="dd" type="button" aria-expanded={mega_} aria-controls="mega" onMouseEnter={() => setMega(true)} onClick={() => setMega(true)}>
                What we do
                <svg className="chev" width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
              </button>
            </li>
            <li><Link href="/portfolio/" aria-current={here('/portfolio/')}>Work</Link></li>
            <li><Link href="/about-us/" aria-current={here('/about-us/')}>About us</Link></li>
          </ul>
          <div className="rt">
            <Link className="talk" href="/contact-us/">Let’s Talk<i aria-hidden="true">↗</i></Link>
            <button ref={openBtn} className="hb" type="button" aria-label="Open menu" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(true)}><span /><span /></button>
          </div>
          <div className={`mega${mega_ ? ' o' : ''}`} id="mega" onClick={(e) => e.target.closest('a') && setMega(false)}>
            {mega.map((col) => (
              <div key={col.title}>
                <h4><Link href={`/services/#${col.id}`} style={{ padding: 0, border: 0 }}>{col.title}</Link></h4>
                {col.links.map(([label, id]) => <Link key={label} href={`/services/#${id}`}>{label}</Link>)}
              </div>
            ))}
          </div>
        </div>
      </header>

      <div className={`menu${menu ? ' o' : ''}`} id="menu" role="dialog" aria-modal="true" aria-label="Site menu" inert={!menu}>
        <div className="top">
          <Logo style={{ background: 'var(--cream)', borderRadius: 14, padding: '8px 14px' }} />
          <button ref={closeBtn} className="pill" type="button" onClick={() => setMenu(false)}>✕ Close</button>
        </div>
        <nav aria-label="All pages">
          {pages.map((p, i) => (
            <Link key={p.href} href={p.href} className={here(p.href) ? 'here' : undefined} aria-current={here(p.href)} onClick={() => setMenu(false)}>
              <small>{String(i + 1).padStart(2, '0')}</small>{p.label}
            </Link>
          ))}
        </nav>
        <div className="ft">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.phoneHref}>{site.phone}</a>
          {site.social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>)}
        </div>
      </div>
    </>
  );
}
