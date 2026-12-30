import PageHero from '@/components/PageHero';
import Cta from '@/components/Cta';
import { BrandLogo, workId } from '@/components/ClientWork';
import { work } from '@/lib/site';

export const metadata = {
  title: 'Our work',
  description: 'Client work by Noven Digital: clinics, builders, real estate, travel, hospitality, food, retail and solar brands across Hyderabad, Telangana, Andhra Pradesh and Dubai.',
  alternates: { canonical: '/our-work/' },
};

export default function OurWork() {
  return (
    <>
      <PageHero lines={['Our work for', 'real brands']} sub="Clinics, builders, travel, hospitality, food, retail and solar. Here is what we do for each of them." />
      <section className="sec">
        <div className="wrap wide">
          <h2 className="d sh">Client work</h2>
          <div className="wgrid2">
            {work.map((w) => (
              <article className="wkc" id={workId(w)} key={workId(w)}>
                <div className="ihead">
                  <span className="iic" aria-hidden="true"><svg viewBox="0 0 24 24"><path d={w.icon} /></svg></span>
                  <b>{w.category}</b>
                </div>
                <div className="wkc-art"><BrandLogo w={w} /></div>
                <div className="wkc-body">
                  <h3>{w.name}</h3>
                  <p className="wkc-svc">{w.service}</p>
                  <p>{w.about}</p>
                  <p className="wkc-did">{w.text}</p>
                  <div className="wkc-links">
                    {w.handle && (
                      <a className="go" href={`https://www.instagram.com/${w.handle}/`} target="_blank" rel="noopener noreferrer" aria-label={`${w.name} on Instagram (opens in a new tab)`}>
                        @{w.handle}<i aria-hidden="true">↗</i>
                      </a>
                    )}
                    {w.website && (
                      <a className="go lite" href={w.website} target="_blank" rel="noopener noreferrer" aria-label={`${w.name} website (opens in a new tab)`}>
                        Website<i aria-hidden="true">↗</i>
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Cta title="Your brand could be next" text="Share a few details and we’ll come back with ideas." />
    </>
  );
}
