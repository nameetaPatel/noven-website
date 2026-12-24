import Link from 'next/link';
import Band from '@/components/Band';
import Icon from '@/components/Icon';
import Cta from '@/components/Cta';
import EnquireButton from '@/components/EnquireButton';
import { aboutText, purpose, stats, values } from '@/lib/site';

export const metadata = {
  title: 'About us',
  description: 'Noven Digital is an AI-powered digital marketing agency in Hyderabad. Our mission, vision and motto: measurable growth, live dashboards and strategists in charge.',
  alternates: { canonical: '/about-us/' },
};

// Swap this for a photo any time, e.g. '/images/about-hero.jpg'
const HERO_IMAGE = '/images/about-hero.svg';

export default function About() {
  return (
    <>
      <section className="abh" style={{ '--abh-img': `url(${HERO_IMAGE})` }}>
        <div className="abh-in">
          <p className="crumb"><Link href="/">Home</Link><span aria-hidden="true">/</span>About us</p>
          <h1 className="d">Building digital dominance <em>for Indian brands</em></h1>
          <p className="abh-sub">A Hyderabad-based, AI-powered marketing agency. We pair automation with sharp strategy, and show you every number as it happens.</p>
          <div className="abh-btns">
            <EnquireButton className="go alt">Enquire now</EnquireButton>
            <Link className="go lite" href="/services/">Our services<i aria-hidden="true">↗</i></Link>
          </div>
        </div>
      </section>
      <Band />

      <section className="sec abw">
        <div className="wrap abw-in">
          <div>
            <p className="lbl">Who we are</p>
            <h2 className="d sh" data-r>AI speed, human judgement</h2>
          </div>
          <p className="abw-text" data-r>{aboutText}</p>
        </div>
      </section>

      <section className="sec alt">
        <div className="wrap">
          <p className="lbl">What drives us</p>
          <h2 className="d sh" data-r>Mission, vision &amp; motto</h2>
          <div className="pgrid3">
            {purpose.map((p, i) => (
              <article className={`pcard${i === 1 ? ' dark' : ''}`} key={p.label} data-r>
                <div className="pcard-top">
                  <span className="pcard-ic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={p.icon} /></svg></span>
                  <span className="pcard-no" aria-hidden="true">0{i + 1}</span>
                </div>
                <p className="pcard-lbl">{p.label}</p>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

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

      <Cta title="Want to meet the team?" text="Tell us about your brand and we’ll set up a discovery call." button="Let’s Talk" />
    </>
  );
}
