import PageHero from '@/components/PageHero';
import Walkers from '@/components/Walkers';
import Band from '@/components/Band';
import AboutReader from '@/components/AboutReader';
import Industries from '@/components/Industries';
import Icon from '@/components/Icon';
import Cta from '@/components/Cta';
import { aboutText, stats, values } from '@/lib/site';

export const metadata = {
  title: 'About us',
  description: 'Noven Digital is an AI-powered digital marketing agency in Hyderabad. Meet the way we work: measurable goals, live dashboards and strategists in charge.',
  alternates: { canonical: '/about-us/' },
};

export default function About() {
  return (
    <>
      <PageHero lines={['Marketing you', 'can see working']} sub="Noven Digital is an AI-powered marketing agency in Hyderabad. We pair automation with strategy, and show you every number.">
        <Walkers />
      </PageHero>
      <Band />
      <AboutReader label="Who we are" text={aboutText} stickers={['AI + humans', 'Live dashboards', 'Built for India']} />
      <section className="sec redsec">
        <div className="wrap">
          <h2 className="d sh" data-r>The numbers so far</h2>
          <div className="stats">
            {stats.map((s) => <div className="stat" key={s.label} data-r><b>{s.value}</b><span>{s.label}</span></div>)}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="d sh" data-r>What we stand by</h2>
          <div className="vgrid">
            {values.map((v) => <div className="vc" key={v.title} data-r><Icon d={v.icon} big /><h3>{v.title}</h3><p>{v.text}</p></div>)}
          </div>
        </div>
      </section>
      <Industries />
      <Cta title="Want to meet the team?" text="Tell us about your brand and we’ll set up a discovery call." button="Let’s Talk" />
    </>
  );
}
