'use client';
// Interactive service demonstrations. Every demo is labelled illustrative in the UI and
// uses fictional businesses or generated sample data — never presented as measured results.
import { useMemo, useState } from 'react';
import type { HomeCopy } from '@/content/home.en';
import * as I from '@/components/icons';

const Tag = ({ children }: { children: React.ReactNode }) => <span className="demo-tag">{children}</span>;

/* ---------------- ECO: channel explorer ---------------- */
export function ChannelExplorer({ c }: { c: HomeCopy['eco'] }) {
  const [id, setId] = useState(c.channels[0].id);
  const ch = c.channels.find((x) => x.id === id)!;
  const icons: Record<string, (p: React.SVGProps<SVGSVGElement>) => React.ReactElement> = { search: I.IcoSEO, maps: I.IcoCitation, answers: I.IcoAEO, ai: I.Spark, refs: I.IcoShield };
  return (
    <div className="panel panel--accent">
      <div className="tabs" role="tablist" aria-label={c.eyebrow}>
        {c.channels.map((x) => {
          const Icon = icons[x.id];
          return <button key={x.id} role="tab" id={`ch-${x.id}`} aria-selected={x.id === id} aria-controls="ch-panel" className="tab" onClick={() => setId(x.id)} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Icon width={16} height={16} />{x.name}</button>;
        })}
      </div>
      <div id="ch-panel" role="tabpanel" aria-labelledby={`ch-${id}`} className="grid-3" key={id} style={{ animation: 'rise .4s var(--ease)' }}>
        <div><p className="eyebrow" style={{ marginBottom: 10 }}>{c.labels.use}</p><p style={{ margin: 0 }}>{ch.use}</p></div>
        <div><p className="eyebrow" style={{ marginBottom: 10 }}>{c.labels.signals}</p><p style={{ margin: 0 }}>{ch.signals}</p></div>
        <div><p className="eyebrow eyebrow--red" style={{ marginBottom: 10 }}>{c.labels.work}</p><p style={{ margin: 0, color: '#fff' }}>{ch.work}</p></div>
      </div>
    </div>
  );
}

/* ---------------- SEO: fictional SERP before/after ---------------- */
export function SerpDemo({ c }: { c: HomeCopy['seo']['demo'] }) {
  const [after, setAfter] = useState(false);
  const rows = useMemo(() => [...c.results].sort((a, b) => (after ? a.posAfter - b.posAfter : a.posBefore - b.posBefore)), [after, c.results]);
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.92)' }}>
      <div className="panel-title"><Tag>{c.label}</Tag>
        <div className="seg" role="group" aria-label="Toggle example state">
          <button aria-pressed={!after} onClick={() => setAfter(false)}>{c.before}</button>
          <button aria-pressed={after} onClick={() => setAfter(true)}>{c.after}</button>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center', border: '1px solid var(--line-strong)', padding: '10px 14px', marginBottom: 16 }}>
        <I.Search width={16} height={16} /><span style={{ color: '#fff' }}>{c.query}</span>
      </div>
      <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }} aria-live="polite">
        {rows.map((r) => {
          const pos = after ? r.posAfter : r.posBefore;
          const moved = r.posBefore - r.posAfter;
          return (
            <li key={r.name} style={{ display: 'grid', gridTemplateColumns: '38px 1fr auto', gap: 14, alignItems: 'start', padding: '12px 14px', border: `1px solid ${'you' in r && r.you ? 'rgba(240, 0, 14,.6)' : 'var(--line)'}`, background: 'you' in r && r.you ? 'rgba(240, 0, 14,.14)' : 'transparent', transition: 'all .4s var(--ease)' }}>
              <b style={{ font: '800 20px/1 var(--font-display)', color: 'you' in r && r.you ? 'var(--red)' : 'var(--muted)' }}>#{pos}</b>
              <div>
                <span className="small muted">{r.url}</span>
                <p style={{ margin: '2px 0', color: '#9cb5ff', fontWeight: 600, fontSize: 15.5 }}>{after ? r.titleAfter : r.titleBefore}</p>
                <p className="small muted" style={{ margin: 0 }}>{after ? r.descAfter : r.descBefore}</p>
              </div>
              {'you' in r && r.you && after && moved > 0 && <span className="small" style={{ color: 'var(--ok)', whiteSpace: 'nowrap' }}>▲ {moved}</span>}
            </li>
          );
        })}
      </ol>
      <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>{c.note}</p>
    </div>
  );
}

/* ---------------- GEO: illustrative AI answer with sources ---------------- */
export function GeoDemo({ c }: { c: HomeCopy['geo']['demo'] }) {
  const [i, setI] = useState(0);
  const [after, setAfter] = useState(true);
  const a = c.answers[i];
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.92)' }}>
      <div className="panel-title"><Tag>{c.label}</Tag>
        <div className="seg" role="group" aria-label="Toggle example state">{c.toggle.map((t, k) => <button key={t} aria-pressed={after === !!k} onClick={() => setAfter(!!k)}>{t}</button>)}</div>
      </div>
      <label className="field" style={{ marginBottom: 16 }}>
        <span className="sr-only">Example prompt</span>
        <select value={i} onChange={(e) => setI(+e.target.value)}>{c.prompts.map((p, k) => <option key={p} value={k}>{p}</option>)}</select>
      </label>
      <div style={{ display: 'flex', gap: 12 }} aria-live="polite">
        <span style={{ width: 30, height: 30, flex: 'none', display: 'grid', placeItems: 'center', background: 'radial-gradient(circle at 40% 35%,#ff3640,#dd000c 60%,#350508)', borderRadius: '50%' }}><I.Spark width={14} height={14} color="#fff" /></span>
        <div>
          <p style={{ color: '#e8e8e8', marginTop: 4 }}>{after ? a.after : a.before}</p>
          <p className="eyebrow" style={{ margin: '14px 0 8px' }}>{c.sources}</p>
          <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 4 }} className="small">
            {(after ? a.sourcesAfter : a.sourcesBefore).map((s) => <li key={s} style={{ color: s.includes(after ? a.sourcesAfter[0].split('/')[0] : '§') && after ? 'var(--red)' : 'var(--muted)' }}>{s}</li>)}
          </ol>
        </div>
      </div>
      <p className="small muted" style={{ marginTop: 16, marginBottom: 0 }}>{c.note}</p>
    </div>
  );
}

/* ---------------- AEO: buried answer vs answer-first ---------------- */
export function AeoDemo({ c }: { c: HomeCopy['aeo']['demo'] }) {
  const [i, setI] = useState(0);
  const q = c.questions[i];
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.92)' }}>
      <div className="panel-title"><Tag>{c.label}</Tag></div>
      <div className="tabs" role="tablist" aria-label="Questions">{c.questions.map((x, k) => <button key={x.q} role="tab" aria-selected={k === i} className="tab" onClick={() => setI(k)}>Q{k + 1}</button>)}</div>
      <p style={{ font: '700 19px/1.35 var(--font-display)', color: '#fff', display: 'flex', gap: 10 }}><span style={{ color: 'var(--red-text)' }}>Q.</span>{q.q}</p>
      <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
        <div style={{ border: '1px solid var(--line)', padding: 18, opacity: 0.85 }}>
          <p className="eyebrow" style={{ marginBottom: 10 }}>{c.left}</p>
          <p className="small muted" style={{ margin: 0 }}>{q.buried}</p>
        </div>
        <div style={{ border: '1px solid rgba(240, 0, 14,.55)', padding: 18, background: 'rgba(240, 0, 14,.12)' }}>
          <p className="eyebrow eyebrow--red" style={{ marginBottom: 10 }}>{c.right}</p>
          <p className="small" style={{ color: '#fff', fontWeight: 600, margin: '0 0 4px' }}>{c.answerLabel}</p>
          <p className="small" style={{ color: '#e8e8e8' }}>{q.answer}</p>
          <p className="small" style={{ color: '#fff', fontWeight: 600, margin: '0 0 4px' }}>{c.supportLabel}</p>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>{q.support.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}

/* ---------------- AIO: platform selector ---------------- */
const PICON: Record<string, (p: React.SVGProps<SVGSVGElement>) => React.ReactElement> = { overviews: I.POverviews, chatgpt: I.PChat, gemini: I.PGemini, perplexity: I.PPerplexity, copilot: I.PCopilot, claude: I.PClaude };
export function AioDemo({ c }: { c: HomeCopy['aio']['demo'] }) {
  const [id, setId] = useState(c.platforms[0].id);
  const p = c.platforms.find((x) => x.id === id)!;
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.92)' }}>
      <div className="panel-title"><Tag>{c.label}</Tag></div>
      <p className="small muted">{c.intro}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, margin: '14px 0 18px' }} role="radiogroup" aria-label="AI platform">
        {c.platforms.map((x) => { const Icon = PICON[x.id]; return (
          <button key={x.id} role="radio" aria-checked={x.id === id} onClick={() => setId(x.id)} className="platform-label" style={{ position: 'static', transform: 'none', fontSize: 14, minWidth: 0, justifyContent: 'center', borderColor: x.id === id ? 'rgba(240, 0, 14,.85)' : undefined, boxShadow: x.id === id ? '0 0 22px rgba(240, 0, 14,.3)' : undefined }}><Icon />{x.name}</button>
        ); })}
      </div>
      <div key={id} style={{ animation: 'rise .35s var(--ease)' }}>
        <div style={{ border: '1px solid var(--line)', padding: 16, marginBottom: 14 }}>
          <p className="eyebrow" style={{ marginBottom: 8 }}>{c.sampleTitle}</p>
          <p style={{ color: '#fff', margin: '0 0 8px' }}>“{c.samplePrompt}”</p>
          <p className="small muted" style={{ margin: 0 }}>{p.style}</p>
        </div>
        <p className="eyebrow eyebrow--red" style={{ marginBottom: 8 }}>{c.monitorTitle}</p>
        <ul className="checklist" style={{ margin: 0 }}>{p.monitor.map((m) => <li key={m}>{m}</li>)}</ul>
      </div>
    </div>
  );
}

/* ---------------- SCHEMA: entity graph + valid JSON-LD ---------------- */
const SCHEMA_NODES: { id: string; label: string; x: number; y: number; json: object }[] = [
  { id: 'org', label: 'Organization', x: 50, y: 16, json: { '@type': 'Organization', '@id': 'https://www.laurentidervcentre.example/#org', name: 'Laurentide RV Centre', url: 'https://www.laurentidervcentre.example/', logo: 'https://www.laurentidervcentre.example/logo.png', sameAs: ['https://www.facebook.com/laurentidervcentre.example'] } },
  { id: 'local', label: 'LocalBusiness', x: 18, y: 48, json: { '@type': 'AutoDealer', '@id': 'https://www.laurentidervcentre.example/#dealer', name: 'Laurentide RV Centre', parentOrganization: { '@id': 'https://www.laurentidervcentre.example/#org' }, address: { '@type': 'PostalAddress', streetAddress: '100 Example Street', addressLocality: 'Québec', addressRegion: 'QC', postalCode: 'G1A 0A0', addressCountry: 'CA' }, knowsLanguage: ['en-CA', 'fr-CA'], openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' }] } },
  { id: 'service', label: 'Service', x: 82, y: 48, json: { '@type': 'Service', '@id': 'https://www.laurentidervcentre.example/service/#service', serviceType: 'RV maintenance and repair', provider: { '@id': 'https://www.laurentidervcentre.example/#dealer' }, areaServed: { '@type': 'City', name: 'Québec' }, availableLanguage: ['English', 'French'] } },
  { id: 'product', label: 'Product / Offer', x: 30, y: 82, json: { '@type': 'Product', name: 'Example 26-foot travel trailer', brand: { '@type': 'Brand', name: 'Example Brand' }, offers: { '@type': 'Offer', priceCurrency: 'CAD', availability: 'https://schema.org/InStock', seller: { '@id': 'https://www.laurentidervcentre.example/#dealer' } } } },
  { id: 'article', label: 'Article', x: 70, y: 82, json: { '@type': 'Article', headline: 'How to winterize a travel trailer in Québec', author: { '@type': 'Person', name: 'Example Author', jobTitle: 'Certified RV technician' }, publisher: { '@id': 'https://www.laurentidervcentre.example/#org' }, inLanguage: 'en-CA', datePublished: '2026-10-15' } },
];
const EDGES = [['org', 'local'], ['org', 'service'], ['local', 'product'], ['org', 'article'], ['local', 'service']];

export function SchemaDemo({ c }: { c: HomeCopy['schema']['demo'] }) {
  const [sel, setSel] = useState<string | null>('local');
  const node = SCHEMA_NODES.find((n) => n.id === sel);
  const full = { '@context': 'https://schema.org', '@graph': SCHEMA_NODES.map((n) => n.json) };
  const code = JSON.stringify(node ? { '@context': 'https://schema.org', ...node.json } : full, null, 2);
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.92)' }}>
      <div className="panel-title"><Tag>{c.label}</Tag><button className="btn btn-outline btn-sm" aria-pressed={!sel} onClick={() => setSel(null)}>{c.full}</button></div>
      <div className="grid-2">
        <div style={{ position: 'relative', aspectRatio: '1 / .9', border: '1px solid var(--line)' }} role="group" aria-label={c.select}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true">
            {EDGES.map(([a, b]) => { const A = SCHEMA_NODES.find((n) => n.id === a)!, B = SCHEMA_NODES.find((n) => n.id === b)!; const on = sel === a || sel === b; return <line key={a + b} x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={on ? '#ec0010' : 'rgba(255,255,255,.18)'} strokeWidth={on ? 0.6 : 0.35} vectorEffect="non-scaling-stroke" />; })}
          </svg>
          {SCHEMA_NODES.map((n) => (
            <button key={n.id} className={`anchor-chip${sel === n.id ? ' anchor-chip--red' : ''}`} style={{ left: `${n.x}%`, top: `${n.y}%` }} aria-pressed={sel === n.id} onClick={() => setSel(n.id)}>
              <I.IcoEntity /> {n.label}
            </button>
          ))}
        </div>
        <pre className="code" tabIndex={0} aria-label="JSON-LD example"><code>{code}</code></pre>
      </div>
    </div>
  );
}

/* ---------------- CITATIONS: listing audit ---------------- */
const LISTINGS = [
  { src: 'Google Business Profile', name: ['Laurentide RV Centre', 'Laurentide RV Centre'], addr: ['100 Example St, Québec', '100 Example St, Québec'], phone: ['418-555-0100', '418-555-0100'] },
  { src: 'Apple Business Connect', name: ['Laurentide RV', 'Laurentide RV Centre'], addr: ['100 Example Street, Quebec', '100 Example St, Québec'], phone: ['418-555-0100', '418-555-0100'] },
  { src: 'Bing Places', name: ['Laurentide RV Centre', 'Laurentide RV Centre'], addr: ['88 Old Example Rd, Québec', '100 Example St, Québec'], phone: ['418-555-0177', '418-555-0100'] },
  { src: 'Industry directory', name: ['Laurentide Recreational Vehicles', 'Laurentide RV Centre'], addr: ['100 Example St, Québec', '100 Example St, Québec'], phone: ['418-555-0100', '418-555-0100'] },
  { src: 'Local chamber listing', name: ['Laurentide RV Centre', 'Laurentide RV Centre'], addr: ['100 Example St, Québec', '100 Example St, Québec'], phone: ['418-555-0100', '418-555-0100'] },
  { src: 'Maps listing (duplicate)', name: ['Laurentide RV Centre Service', '—'], addr: ['100 Example St, Québec', '—'], phone: ['418-555-0199', '—'], dup: true },
];
export function CitationDemo({ c }: { c: HomeCopy['citations']['demo'] }) {
  const [after, setAfter] = useState(false);
  const canon = LISTINGS[0];
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.92)', overflowX: 'auto' }}>
      <div className="panel-title"><Tag>{c.label}</Tag>
        <div className="seg" role="group" aria-label="Toggle example state">{c.toggle.map((t, k) => <button key={t} aria-pressed={after === !!k} onClick={() => setAfter(!!k)}>{t}</button>)}</div>
      </div>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14, minWidth: 620 }}>
        <caption className="sr-only">{c.label}</caption>
        <thead><tr>{c.cols.map((h) => <th key={h} scope="col" style={{ textAlign: 'left', padding: '10px 8px', borderBottom: '1px solid var(--line-strong)', color: 'var(--titanium)', fontWeight: 600 }}>{h}</th>)}</tr></thead>
        <tbody>
          {LISTINGS.map((l) => {
            const k = after ? 1 : 0;
            if (after && l.dup) return <tr key={l.src}><th scope="row" style={{ textAlign: 'left', padding: '10px 8px', color: 'var(--muted)', fontWeight: 500, textDecoration: 'line-through' }}>{l.src}</th><td colSpan={3} style={{ padding: 8, color: 'var(--muted)' }}>Merged into the primary profile</td><td style={{ padding: 8, color: 'var(--ok)' }}>{c.ok}</td></tr>;
            const bad = (f: 'name' | 'addr' | 'phone') => l[f][k] !== canon[f][0];
            const status = l.dup ? c.dup : bad('name') || bad('addr') || bad('phone') ? c.bad : c.ok;
            const cell = (f: 'name' | 'addr' | 'phone') => <td style={{ padding: '10px 8px', color: bad(f) ? '#ff9298' : 'var(--body)', borderBottom: '1px solid var(--line)' }}>{l[f][k]}{bad(f) && <span className="sr-only"> (inconsistent)</span>}</td>;
            return (
              <tr key={l.src}>
                <th scope="row" style={{ textAlign: 'left', padding: '10px 8px', fontWeight: 500, color: '#fff', borderBottom: '1px solid var(--line)' }}>{l.src}</th>
                {cell('name')}{cell('addr')}{cell('phone')}
                <td style={{ padding: '10px 8px', borderBottom: '1px solid var(--line)', color: status === c.ok ? 'var(--ok)' : '#ff9298', whiteSpace: 'nowrap' }}>{status === c.ok ? <I.Check width={14} height={14} style={{ display: 'inline', verticalAlign: -2 }} /> : <I.Alert width={14} height={14} style={{ display: 'inline', verticalAlign: -2 }} />} {status}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ---------------- LOCAL: geo-grid heatmap ---------------- */
function grid(seed: number, boost: number) {
  let s = seed; const r = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  return Array.from({ length: 49 }, (_, i) => {
    const x = (i % 7) - 3, y = Math.floor(i / 7) - 3, d = Math.hypot(x, y);
    return Math.max(1, Math.round(2 + d * (5.2 - boost * 3) + r() * 6 - boost * 2));
  });
}
export function LocalGrid({ c }: { c: HomeCopy['local']['demo'] }) {
  const kws = ['rv dealer', 'rv repair', 'travel trailer for sale'];
  const [kw, setKw] = useState(0);
  const [m, setM] = useState(0);
  const cells = useMemo(() => grid(17 + kw * 31, m ? 0.75 : 0), [kw, m]);
  const color = (v: number) => (v <= 3 ? '#ec0010' : v <= 10 ? '#dd000c' : v <= 20 ? '#4a1a20' : '#222');
  const top3 = cells.filter((v) => v <= 3).length;
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.9)' }}>
      <div className="panel-title"><Tag>{c.label}</Tag>
        <div className="seg" role="group" aria-label="Period">{c.months.map((t, k) => <button key={t} aria-pressed={m === k} onClick={() => setM(k)}>{t}</button>)}</div>
      </div>
      <label className="field" style={{ marginBottom: 14 }}><span>{c.keyword}</span>
        <select value={kw} onChange={(e) => setKw(+e.target.value)}>{kws.map((k, i) => <option key={k} value={i}>{k}</option>)}</select>
      </label>
      <div role="img" aria-label={`Illustrative grid: ${top3} of 49 locations in the top 3`} style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 5, aspectRatio: '1', maxWidth: 420, margin: '0 auto', position: 'relative' }}>
        {cells.map((v, i) => (
          <div key={i} style={{ background: color(v), display: 'grid', placeItems: 'center', borderRadius: '50%', font: '700 12px/1 var(--font-body)', color: v <= 10 ? '#fff' : 'var(--muted)', transition: 'background .5s var(--ease)', boxShadow: i === 24 ? '0 0 0 2px #fff' : undefined }}>{v > 20 ? '20+' : v}</div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', justifyContent: 'center', marginTop: 14 }} className="small muted">
        {c.legend.map((l, k) => <span key={l} style={{ display: 'flex', gap: 6, alignItems: 'center' }}><i style={{ width: 10, height: 10, borderRadius: '50%', background: ['#ec0010', '#dd000c', '#4a1a20', '#222'][k] }} />{l}</span>)}
      </div>
      <p className="small muted" style={{ marginTop: 12, marginBottom: 0 }}>{c.note}</p>
    </div>
  );
}

/* ---------------- PLATFORM: interactive dashboard demo ---------------- */
function series(seed: number, n: number, base: number, trend: number) {
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  let v = base; return Array.from({ length: n }, () => (v = Math.max(1, v + trend + (r() - 0.5) * base * 0.12)));
}
export function PlatformDemo({ c }: { c: HomeCopy['platform'] }) {
  const [tab, setTab] = useState(0);
  const [range, setRange] = useState(1);
  const n = [30, 90, 52][range];
  const data = useMemo(() => {
    const seed = 11 + tab * 7 + range * 3;
    return { a: series(seed, n, 40, 0.35), b: series(seed + 5, n, 30, 0.1) };
  }, [tab, range, n]);
  const max = Math.max(...data.a, ...data.b);
  const path = (d: number[]) => d.map((v, i) => `${i ? 'L' : 'M'}${(i / (d.length - 1)) * 100},${100 - (v / max) * 88}`).join(' ');
  const kpi = [
    { k: c.kpis.visibility, v: `${Math.round(data.a[n - 1] / 2)}`, d: '/ 50' },
    { k: c.kpis.ai, v: `${Math.round(data.b[n - 1] / 3)}`, d: '/ 24' },
    { k: c.kpis.citations, v: `${Math.min(98, 70 + tab * 4 + range * 3)}%`, d: '' },
    { k: c.kpis.clicks, v: `${Math.round(data.a.reduce((x, y) => x + y, 0) * 3)}`, d: '' },
  ];
  return (
    <div className="panel" style={{ background: 'rgba(10,10,11,.94)', borderColor: 'rgba(255,255,255,.16)', borderRadius: 10 }}>
      <div className="panel-title">
        <span className="demo-tag">{c.demoTag}</span>
        <div className="seg" role="group" aria-label="Date range">{c.ranges.map((r, k) => <button key={r} aria-pressed={range === k} onClick={() => setRange(k)}>{r}</button>)}</div>
      </div>
      <div className="tabs" role="tablist" aria-label="Dashboard views">{c.tabs.map((t, k) => <button key={t} role="tab" aria-selected={tab === k} className="tab" onClick={() => setTab(k)}>{t}</button>)}</div>
      <div className="grid-4" style={{ marginBottom: 18 }}>
        {kpi.map((x) => <div key={x.k} style={{ border: '1px solid var(--line)', padding: 14 }}><p className="small muted" style={{ margin: 0 }}>{x.k}</p><p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: '6px 0 0' }}>{x.v}<span className="small muted"> {x.d}</span></p></div>)}
      </div>
      <figure style={{ margin: 0, border: '1px solid var(--line)', padding: '14px 14px 6px', position: 'relative' }}>
        <figcaption className="small muted" style={{ marginBottom: 6 }}>{c.tabs[tab]} · {c.ranges[range]} · <span style={{ color: '#ffd1d5' }}>sample trend</span></figcaption>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" style={{ width: '100%', height: 200 }} role="img" aria-label="Sample trend chart with generated demo data">
          {[25, 50, 75].map((y) => <line key={y} x1="0" x2="100" y1={y} y2={y} stroke="rgba(255,255,255,.07)" vectorEffect="non-scaling-stroke" />)}
          <path d={`${path(data.a)} L100,100 L0,100 Z`} fill="rgba(240, 0, 14,.14)" />
          <path d={path(data.a)} fill="none" stroke="#ec0010" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          <path d={path(data.b)} fill="none" stroke="#c9ccd2" strokeWidth="1.4" strokeDasharray="4 3" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="small muted" style={{ display: 'flex', gap: 16 }}><span style={{ color: '#ff9298' }}>— Your business (demo)</span><span>- - Comparison set (demo)</span></div>
      </figure>
      <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>{c.note}</p>
    </div>
  );
}

/* ---------------- COMPETITIVE: comparison bars ---------------- */
const COMP = [[78, 64, 52, 41], [62, 71, 40, 33], [41, 55, 36, 22], [88, 74, 69, 51], [35, 82, 47, 29]];
export function CompetitiveDemo({ c }: { c: HomeCopy['competitive'] }) {
  const [d, setD] = useState(0);
  return (
    <div className="panel panel--accent" style={{ background: 'rgba(12,12,13,.9)' }}>
      <div className="panel-title"><span className="demo-tag">{c.label}</span></div>
      <div className="tabs" role="tablist" aria-label="Dimension">{c.dims.map((x, k) => <button key={x} role="tab" aria-selected={d === k} className="tab" onClick={() => setD(k)}>{x}</button>)}</div>
      <div style={{ display: 'grid', gap: 14 }} aria-live="polite">
        {c.names.map((n, k) => (
          <div key={n} style={{ display: 'grid', gridTemplateColumns: '130px 1fr 52px', gap: 14, alignItems: 'center' }}>
            <span style={{ color: k ? 'var(--body)' : '#fff', fontWeight: k ? 400 : 600, fontSize: 14.5 }}>{n}</span>
            <div style={{ height: 10, background: 'rgba(255,255,255,.06)' }}><div style={{ height: '100%', width: `${COMP[d][k]}%`, background: k ? 'linear-gradient(90deg,#5c5e64,#9a9da4)' : 'linear-gradient(90deg,#dd000c,#ec0010)', transition: 'width .6s var(--ease)' }} /></div>
            <b style={{ textAlign: 'right', color: '#fff' }}>{COMP[d][k]}</b>
          </div>
        ))}
      </div>
      <p className="small muted" style={{ marginTop: 16, marginBottom: 0 }}>Index 0–100, fictional values. {c.method}</p>
    </div>
  );
}
