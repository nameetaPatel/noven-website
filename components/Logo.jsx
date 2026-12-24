import Link from 'next/link';

export default function Logo({ className = 'logo', style }) {
  return (
    <Link className={className} href="/" aria-label="Noven Digital Private Limited, home" style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/noven-logo.webp" alt="Noven Digital Private Limited" width="256" height="61" />
    </Link>
  );
}
