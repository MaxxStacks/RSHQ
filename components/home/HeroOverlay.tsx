'use client';
import { useEffect, useRef, useState } from 'react';
import * as I from '@/components/icons';
import anchors from '@/content/hero-anchors.json';
import type { HomeCopy } from '@/content/home.en';

const W = 1672, H = 941;
// Label centres measured from the approved master (px in a 1672×941 frame).
const PLATFORMS = [
  { id: 'google', x: 826, y: 177, side: 'l', Icon: I.PGoogle, big: true },
  { id: 'maps', x: 760, y: 264, side: 'l', Icon: I.PMaps },
  { id: 'overviews', x: 737, y: 347, side: 'l', Icon: I.POverviews },
  { id: 'chatgpt', x: 1518, y: 130, side: 'r', Icon: I.PChat, big: true },
  { id: 'gemini', x: 1558, y: 199, side: 'r', Icon: I.PGemini, big: true },
  { id: 'perplexity', x: 1572, y: 281, side: 'r', Icon: I.PPerplexity },
  { id: 'copilot', x: 1560, y: 359, side: 'r', Icon: I.PCopilot, big: true },
  { id: 'claude', x: 1542, y: 435, side: 'r', Icon: I.PClaude, big: true },
] as const;
const ENTITY_ICONS = { websites: I.IcoWebsite, citations: I.IcoLayers, business: I.IcoBuilding, schema: I.IcoSchema, entities: I.IcoEntity } as const;

type Key = keyof HomeCopy['hero']['platforms'] | keyof HomeCopy['hero']['entities'];

export function HeroOverlay({ copy }: { copy: HomeCopy['hero'] }) {
  const [active, setActive] = useState<Key | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!active) return;
    const onDoc = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setActive(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null); };
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [active]);

  const g = anchors.desktop.globe;
  const gc = { x: g.center.x * W, y: g.center.y * H }, gr = g.radiusY * H;
  const cable = (x: number, y: number, side: string) => {
    const sx = side === 'l' ? x + 78 : x - 86;
    const dx = sx - gc.x, dy = y - gc.y, d = Math.hypot(dx, dy);
    const ex = gc.x + (dx / d) * gr * 0.9, ey = gc.y + (dy / d) * gr * 0.9;
    const mx = (sx + ex) / 2, my = (y + ey) / 2 + 10;
    return `M${sx},${y} Q${mx},${my} ${ex},${ey}`;
  };
  const toggle = (k: Key) => setActive((a) => (a === k ? null : k));

  return (
    <div ref={ref} className="hero-overlay" style={{ position: 'absolute', inset: 0, containerType: 'inline-size' }}>
      <svg className="hero-connectors" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="cable" x1="0" x2="1"><stop offset="0" stopColor="#c9ccd2" stopOpacity=".55" /><stop offset=".6" stopColor="#ff3640" stopOpacity=".55" /><stop offset="1" stopColor="#ec0010" stopOpacity=".9" /></linearGradient>
        </defs>
        {PLATFORMS.map((p, i) => (
          <g key={p.id}>
            <path d={cable(p.x, p.y, p.side)} />
            <path className="pulse" d={cable(p.x, p.y, p.side)} style={{ animationDelay: `${i * 0.45}s` }} />
          </g>
        ))}
      </svg>
      {PLATFORMS.map((p) => {
        const c = copy.platforms[p.id];
        const open = active === p.id;
        return (
          <div key={p.id} style={{ position: 'absolute', left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}>
            <button className={`platform-label${'big' in p && p.big ? ' is-big' : ''}`} style={{ ['--ry' as string]: p.side === 'l' ? '16deg' : '-16deg', left: 0, top: 0 }}
              aria-expanded={open} aria-controls={`tip-${p.id}`} onClick={() => toggle(p.id)} onMouseEnter={() => setActive(p.id)} onMouseLeave={() => setActive((a) => (a === p.id ? null : a))}>
              <p.Icon /> {c.name}
            </button>
            {open && <div id={`tip-${p.id}`} role="tooltip" className="scene-tip" style={{ top: '2.4em', [p.side === 'l' ? 'left' : 'right']: '-4em' }}><strong>{c.name}</strong>{c.tip}<span className="tip-note">Discovery channel description. Not an affiliation.</span></div>}
          </div>
        );
      })}
      {(Object.keys(copy.entities) as (keyof HomeCopy['hero']['entities'])[]).map((k) => {
        const b = anchors.desktop.panels[k];
        const c = copy.entities[k];
        const Icon = ENTITY_ICONS[k];
        const open = active === k;
        const hero = k === 'business';
        return (
          <div key={k} style={{ position: 'absolute', left: `${b.x0 * 100}%`, top: `${b.y0 * 100}%`, width: `${(b.x1 - b.x0) * 100}%`, height: `${(b.y1 - b.y0) * 0.86 * 100}%`, display: 'grid' }}>
            <button className={`entity-label${hero ? ' is-hero' : ''}`} aria-expanded={open} aria-controls={`tip-${k}`} onClick={() => toggle(k)} onMouseEnter={() => setActive(k)} onMouseLeave={() => setActive((a) => (a === k ? null : a))}>
              <Icon /> {c.name}
            </button>
            {open && <div id={`tip-${k}`} role="tooltip" className="scene-tip" style={{ bottom: '105%', left: '50%', transform: 'translateX(-50%)' }}><strong>{c.name}</strong>{c.tip}</div>}
          </div>
        );
      })}
    </div>
  );
}

export function MobilePlatforms({ copy }: { copy: HomeCopy['hero'] }) {
  const [active, setActive] = useState<string | null>(null);
  return (
    <div className="hero-mobile-platforms" role="group" aria-label="Discovery channels">
      {PLATFORMS.map((p) => (
        <button key={p.id} className="platform-label chip" aria-expanded={active === p.id} onClick={() => setActive(active === p.id ? null : p.id)}><p.Icon /> {copy.platforms[p.id].name}</button>
      ))}
      {active && <p className="scene-tip" role="status" style={{ position: 'static', width: '100%' }}><strong>{copy.platforms[active as keyof typeof copy.platforms].name}</strong>{copy.platforms[active as keyof typeof copy.platforms].tip}</p>}
    </div>
  );
}

