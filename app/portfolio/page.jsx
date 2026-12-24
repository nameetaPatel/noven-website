import PageHero from '@/components/PageHero';
import PortfolioGrid from '@/components/PortfolioGrid';
import Cta from '@/components/Cta';

export const metadata = {
  title: 'Portfolio',
  description: 'Campaigns, funnels, reels and dashboards Noven Digital has made for brands in fashion, real estate, lifestyle, food, fitness and education.',
  alternates: { canonical: '/portfolio/' },
};

export default function Portfolio() {
  return (
    <>
      <PageHero lines={['Brands we’ve', 'helped grow']} sub="Fashion, real estate, lifestyle, food, fitness and education. Open any project to read the full story." />
      <section className="sec"><div className="wrap wide"><h2 className="d sh">Selected works</h2><PortfolioGrid /></div></section>
      <Cta title="Your brand could be next" text="Share a few details and we’ll come back with ideas." />
    </>
  );
}
