export default function Icon({ d, big }) {
  return <span className={`ic${big ? ' big' : ''}`} aria-hidden="true"><svg viewBox="0 0 24 24"><path d={d} /></svg></span>;
}
