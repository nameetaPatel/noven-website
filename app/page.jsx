import Title from '@/components/Title';
import Loops from '@/components/Loops';
import Walkers from '@/components/Walkers';
import Band from '@/components/Band';
import AboutReader from '@/components/AboutReader';
import Industries from '@/components/Industries';
import SelectedWorks from '@/components/SelectedWorks';
import ServicesPath from '@/components/ServicesPath';
import Testimonials from '@/components/Testimonials';
import Faq from '@/components/Faq';
import ClientWork from '@/components/ClientWork';
import { aboutText } from '@/lib/site';

export const metadata = { alternates: { canonical: '/' } };

export default function Home() {
  return (
    <>
      <section className="hero">
        <Loops />
        <Title lines={['We scale impact', 'with intelligence']} />
        <span className="st s1">AI-powered agency</span>
        <span className="st s2">Ads, SEO &amp; automation</span>
        <span className="st s3">Hyderabad, India</span>
        <Walkers />
      </section>
      <Band />
      <AboutReader text={aboutText} stickers={['AI + humans', 'Live dashboards', 'Built for India']} />
      <Industries />
      <SelectedWorks />
      <ServicesPath />
      <ClientWork />
      <Testimonials />
      <Faq />
    </>
  );
}
