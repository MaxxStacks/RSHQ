import paths from './logo-paths.json';

export function Logo({ title = 'Rank Sniper HQ — Search Intelligence Group' }: { title?: string }) {
  const p = paths as { W: number; slash: string; rank: string; sniper: string; hq: string; hqBar: { x: number; w: number; o: number }; tag: string };
  return (
    <svg viewBox={`0 0 ${p.W} 72`} role="img" aria-label={title}>
      <path d={p.slash} fill="#ec0010" />
      <path d={p.rank} fill="#f4f1ec" />
      <path d={p.sniper} fill="#ec0010" />
      <path d={p.hq} fill="#f4f1ec" />
      <rect x={p.hqBar.x} y={34} width={p.hqBar.w} height={3} fill="#ec0010" transform={`skewX(-12)`} style={{ transformOrigin: `${p.hqBar.o}px 35px` }} />
      <path d={p.tag} fill="#f4f1ec" opacity={0.86} />
    </svg>
  );
}

