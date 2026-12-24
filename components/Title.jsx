/** Big headline whose letters rise one by one. Pass one string per line. */
export default function Title({ lines, className = 'd' }) {
  let i = 0;
  return (
    <h1 className={className} aria-label={lines.join(' ')}>
      {lines.map((line) => (
        <span className="ln" key={line} aria-hidden="true">
          {line.split(' ').map((word, w, all) => (
            <span className="wd" key={w}>
              {[...word].map((c, k) => <span className="ch" key={k} style={{ '--i': i++ }}>{c}</span>)}
              {w < all.length - 1 ? ' ' : ''}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}
