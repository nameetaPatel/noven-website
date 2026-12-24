import Link from 'next/link';

export default function ProjectCard({ p, eager }) {
  return (
    <Link className="pj" href={`/case-studies/#${p.id}`}>
      <div className="pjimg">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt={p.alt} width="720" height="540" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      </div>
      <div className="meta">
        <span className="dot" aria-hidden="true">{p.name[0]}</span>
        <div>{p.name}<small>{p.industry.toUpperCase()} · {p.service.toUpperCase()}</small></div>
        <i aria-hidden="true">↗</i>
      </div>
    </Link>
  );
}
