import Link from 'next/link';
import PageHero from '@/components/PageHero';
import Walkers from '@/components/Walkers';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <PageHero lines={['This page', 'walked off']} sub="The link is old or mistyped.">
      <Link className="go" href="/">Back to home<i aria-hidden="true">↗</i></Link>
      <Walkers only="cat" className="walk strays" label="Two illustrated cats walking" />
    </PageHero>
  );
}
