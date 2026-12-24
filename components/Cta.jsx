import Link from 'next/link';
import Walkers from './Walkers';

export default function Cta({ title, text, button = 'Start a project', href = '/contact-us/' }) {
  return (
    <section className="cta">
      <h2 className="d" data-r>{title}</h2>
      <p>{text}</p>
      <Link className="go" href={href}>{button}<i aria-hidden="true">↗</i></Link>
      <Walkers only="cat" className="walk strays" label="Two illustrated cats walking" />
    </section>
  );
}
