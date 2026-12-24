import PageHero from '@/components/PageHero';
import Testimonials from '@/components/Testimonials';
import Cta from '@/components/Cta';
import { projects } from '@/lib/site';

export const metadata = {
  title: 'Case studies',
  description: 'What six clients needed, what Noven Digital did, and what came out of it. Fashion, real estate, lifestyle, food, fitness and education.',
  alternates: { canonical: '/case-studies/' },
};

export default function CaseStudies() {
  return (
    <>
      <PageHero lines={['Six briefs,', 'six results']} sub="Each client is in a different industry. Here is what they needed and what we did about it." />
      <section className="sec">
        <div className="wrap">
          {projects.map((p, i) => (
            <article className="cs" id={p.id} key={p.id}>
              <div className="pjimg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={p.alt} width="720" height="540" loading={i ? 'lazy' : 'eager'} />
              </div>
              <div data-r>
                <p className="tag">{p.industry} · {p.service}</p>
                <h2>{p.name}</h2>
                <p className="rs">{p.result[0]}<small>{p.result[1]}</small></p>
                <dl><div><dt>The challenge</dt><dd>{p.challenge}</dd></div><div><dt>What we did</dt><dd>{p.work}</dd></div></dl>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Testimonials />
      <Cta title="Your brand could be next" text="Tell us the problem. We’ll tell you honestly if we can fix it." />
    </>
  );
}
