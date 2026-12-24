import Title from './Title';
import Loops from './Loops';

export default function PageHero({ lines, sub, stickers = [], children }) {
  return (
    <section className="ph">
      <Loops />
      <Title lines={lines} />
      {sub && <p className="sub">{sub}</p>}
      {stickers.map((s, i) => <span className={`st p${i + 1}`} key={s}>{s}</span>)}
      {children}
    </section>
  );
}
