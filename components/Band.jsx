import { stats } from '@/lib/site';

/** Tilted red strip with the moving numbers */
export default function Band() {
  const row = Array.from({ length: 4 }, () => stats).flat();
  return (
    <div className="band" aria-hidden="true">
      <div>{row.flatMap((s, i) => [<span key={i}>{s.value} {s.label}</span>, <span key={`d${i}`}>●</span>])}</div>
    </div>
  );
}
