import PageHero from '@/components/PageHero';
import Cta from '@/components/Cta';
import { days, steps } from '@/lib/site';

export const metadata = {
  title: 'Our process',
  description: 'How a project with Noven Digital runs: discover, strategy, build, launch, optimise. What you get at each step and what to expect in the first 90 days.',
  alternates: { canonical: '/our-process/' },
};

const panel = [['Meta Ads', '82%'], ['Google Ads', '64%'], ['SEO', '48%'], ['Tasks done', '91%']];

export default function Process() {
  return (
    <>
      <PageHero lines={['From first call', 'to live results']} sub="Five steps. You know what happens in each one, and what you get at the end of it." stickers={['No surprises', '90-day roadmap']} />
      <section className="sec">
        <ol className="wrap steps">
          {steps.map((s, i) => (
            <li className="step" key={s.name}>
              <div className="no" aria-hidden="true">{i + 1}</div>
              <div data-r><h2>{s.name}</h2><p>{s.text}</p></div>
              <div className="get" data-r><b>What you get</b><ul>{s.get.map((g) => <li key={g}>{g}</li>)}</ul></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="sec redsec">
        <div className="wrap">
          <h2 className="d sh" data-r>Your first 90 days</h2>
          <ol className="days line">{days.map((d) => <li className="day" key={d.day} data-r><b>{d.day}</b><p>{d.text}</p></li>)}</ol>
        </div>
      </section>
      <section className="sec">
        <div className="wrap os">
          <div data-r>
            <h2 className="d sh">Watch it all in Agency OS</h2>
            <p className="lead">Your client portal. Ads, tasks, meetings and invoices in one place, with a direct line to your team. It replaces the monthly PDF.</p>
          </div>
          <div className="panel" data-r>
            <h3>Agency OS</h3>
            {panel.map(([n, w]) => <div className="orow" key={n}><span>{n}</span><div className="bar" aria-hidden="true"><i style={{ '--w': w }} /></div></div>)}
            <small>Illustration only, not client data.</small>
          </div>
        </div>
      </section>
      <Cta title="Step one is a call" text="The discovery call costs nothing, and you leave it with a plan." button="Book a discovery call" />
    </>
  );
}
