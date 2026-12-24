import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Faq from '@/components/Faq';
import Cta from '@/components/Cta';
import { plans } from '@/lib/site';

export const metadata = {
  title: 'Pricing',
  description: 'Noven Digital plans start from ₹75,000 per month. Compare Lite, Growth and Scale.',
  alternates: { canonical: '/pricing/' },
};

const every = [['Agency OS access', 'Live dashboards, tasks and invoices in one portal.'], ['A dedicated strategist', 'One person who knows your account.'], ['Goals agreed up front', 'You know what we’re aiming for before we start.']];

export default function Pricing() {
  return (
    <>
      <PageHero lines={['Three plans,', 'from ₹75,000']} sub="Per month. Start small, move up when the results justify it." />
      <section className="sec pr">
        <div className="wrap">
          <div className="plans">
            {plans.map((p) => (
              <div className={`plan${p.featured ? ' f' : ''}`} key={p.name}>
                {p.featured && <span className="badge">Most popular</span>}
                <h2>{p.name}</h2>
                <p className="for">{p.who}</p>
                <p className="amt">{p.price}</p>
                <p className="per">{p.per}</p>
                <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <Link className="go" href="/contact-us/">{p.cta}<i aria-hidden="true">↗</i></Link>
              </div>
            ))}
          </div>
          <p className="note">Prices are indicative and can change with scope. We confirm the final price after a discovery call.</p>
        </div>
      </section>
      <section className="sec redsec">
        <div className="wrap">
          <h2 className="d sh" data-r>In every plan</h2>
          <div className="days">{every.map(([t, d]) => <div className="day in3" key={t} data-r><h3>{t}</h3><p>{d}</p></div>)}</div>
        </div>
      </section>
      <Faq title="Before you decide" />
      <Cta title="Not sure which plan fits?" text="Tell us your goal and budget. We’ll point you to the right one, even if it’s the smallest." button="Ask us" />
    </>
  );
}
