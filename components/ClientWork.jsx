import LoopCarousel from './LoopCarousel';
import { work } from '@/lib/site';
import { workArt } from '@/lib/workArt';

/** Card picture: a real photo if `image` is set, else the business illustration, else a poster in the brand's colours. */
export function WorkArt({ w }) {
  if (w.image) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img className="wart-img" src={w.image} alt={w.imageAlt || w.name} loading="lazy" />;
  }
  if (w.handle && workArt[w.handle]) return <div className="wart-svg" dangerouslySetInnerHTML={{ __html: workArt[w.handle] }} />;
  const [bg, mid, accent] = w.art;
  return (
    <div className="wart" style={{ '--a': bg, '--b': mid, '--c': accent }} aria-hidden="true">
      <span className="wart-handle">@{w.handle}</span>
      <svg className="wart-ic" viewBox="0 0 24 24"><path d={w.icon} /></svg>
      <b className="wart-name">{w.name}</b>
      <span className="wart-tag">{w.tagline}</span>
      <span className="wart-feed"><i /><i /><i /></span>
    </div>
  );
}

export const workId = (w) => (w.id || w.handle).replace(/\W/g, '-');

/** Home carousel picture: the brand's logo on a clean tile (its name in type until a logo file is added). */
export function BrandLogo({ w }) {
  return (
    <div className={`blogo${w.logoDark ? ' dark' : ''}`}>
      {w.logo
        // eslint-disable-next-line @next/next/no-img-element
        ? <img src={w.logo} alt={`${w.name} logo`} loading="lazy" />
        : <b>{w.name}</b>}
    </div>
  );
}

const items = work.map((w) => ({
  name: w.category,
  icon: w.icon,
  href: `/our-work/#${workId(w)}`,
  service: w.service,
  text: w.text,
  art: <BrandLogo w={w} />,
}));

/** Home page: endless client work carousel (same card look as "Industries we serve"), one card every 3 seconds */
export default function ClientWork() {
  return (
    <LoopCarousel
      id="client-work"
      items={items}
      title="Brands we’ve grown"
      intro="Whether you’re a clinic, a builder, a travel agency, a restaurant or a solar company, Noven Digital has marketed a business like yours."
      more={{ href: '/our-work/', label: 'Know more' }}
    />
  );
}
