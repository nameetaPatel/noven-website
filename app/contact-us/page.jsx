import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import Walkers from '@/components/Walkers';
import Faq from '@/components/Faq';
import { site } from '@/lib/site';

export const metadata = {
  title: 'Contact us',
  description: 'Start a project with Noven Digital, Hyderabad. Call +91 72072 76333, email hello@novendigital.com or message us on WhatsApp.',
  alternates: { canonical: '/contact-us/' },
};

export default function Contact() {
  return (
    <>
      <PageHero lines={['Start a project']} sub="Tell us what you want to grow. The first call is free." />
      <section className="sec contact">
        <div className="wrap">
          <Walkers only="cat" className="walk oncard" label="Two illustrated cats walking along the top of the form" />
          <div className="cg">
            <ContactForm />
            <aside className="ci">
              <h2>Or reach us directly</h2>
              <div><small>Call</small><a href={site.phoneHref}>{site.phone}</a></div>
              <div><small>WhatsApp</small><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer">Chat with us ↗</a></div>
              <div><small>Email</small><a href={`mailto:${site.email}`}>{site.email}</a></div>
              <div><small>Office</small><b>{site.city}</b></div>
              <div className="soc"><small>Follow</small>{site.social.map((s) => <a key={s.label} href={s.href} target="_blank" rel="noreferrer">{s.label} ↗</a>)}</div>
            </aside>
          </div>
        </div>
      </section>
      <Faq />
    </>
  );
}
