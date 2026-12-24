import Link from 'next/link';
import PageHero from '@/components/PageHero';
import ServiceNav from '@/components/ServiceNav';
import Icon from '@/components/Icon';
import Cta from '@/components/Cta';
import { services } from '@/lib/site';

export const metadata = {
  title: 'Services',
  description: 'Digital marketing, SEO, social media, web development, AI automation, brand identity and analytics from one team in Hyderabad.',
  alternates: { canonical: '/services/' },
};

export default function Services() {
  return (
    <>
      <PageHero lines={['Seven services,', 'one team']} sub="Pick one or combine them. The same people plan, build and report on all of it." stickers={['Ads to automation', 'No hand-offs']} />
      <section className="sec">
        <div className="wrap">
          <ServiceNav />
          {services.map((s) => (
            <article className="sv" id={s.id} key={s.id}>
              <Icon d={s.icon} big />
              <div data-r><h2>{s.name}</h2><p>{s.text}</p><Link className="tlink" href="/contact-us/">Ask about {s.name === 'SEO & content' ? 'SEO & content' : s.name === 'AI automation' ? 'AI automation' : s.name.toLowerCase()} ↗</Link></div>
              <ul data-r>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </article>
          ))}
        </div>
      </section>
      <section className="sec redsec split">
        <div className="wrap os">
          <h2 className="d sh" data-r>Not sure where to start?</h2>
          <div data-r>
            <p className="lead">Most clients begin with ads or a website, then add the rest as results come in. You don’t have to buy everything on day one.</p>
            <div className="btns"><Link className="go lite" href="/pricing/">See pricing<i aria-hidden="true">↗</i></Link><Link className="go" href="/our-process/">How we work<i aria-hidden="true">↗</i></Link></div>
          </div>
        </div>
      </section>
      <Cta title="Tell us what you need fixed" text="We’ll suggest the one or two services that will move things first." />
    </>
  );
}
