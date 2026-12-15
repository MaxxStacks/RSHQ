'use client';
import { useState } from 'react';

const SAMPLE = `{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Example Business",
  "url": "https://www.example.com/",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Québec",
    "addressRegion": "QC",
    "addressCountry": "CA"
  }
}`;
type Finding = { level: 'ok' | 'warn' | 'error'; text: string };

function analyse(src: string): Finding[] {
  const out: Finding[] = [];
  let text = src.trim();
  const m = text.match(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/i);
  if (m) { text = m[1].trim(); out.push({ level: 'ok', text: 'Extracted JSON-LD from a <script type="application/ld+json"> block.' }); }
  if (!text) return [{ level: 'error', text: 'Paste JSON-LD to check.' }];
  let data: unknown;
  try { data = JSON.parse(text); } catch (e) {
    const msg = (e as Error).message;
    return [...out, { level: 'error', text: `Not valid JSON: ${msg}. Common causes are trailing commas, single quotes or unescaped characters.` }];
  }
  out.push({ level: 'ok', text: 'Valid JSON syntax.' });
  const nodes: Record<string, unknown>[] = [];
  const walk = (n: unknown, depth: number) => {
    if (Array.isArray(n)) return n.forEach((x) => walk(x, depth));
    if (n && typeof n === 'object') {
      const o = n as Record<string, unknown>;
      if (o['@type']) nodes.push(o);
      for (const [k, v] of Object.entries(o)) if (k !== '@context') walk(v, depth + 1);
    }
  };
  walk(data, 0);
  const roots = Array.isArray(data) ? data : [data];
  for (const r of roots) {
    const ctx = r && typeof r === 'object' ? (r as Record<string, unknown>)['@context'] : undefined;
    if (!ctx) out.push({ level: 'warn', text: 'A top-level item has no @context. Use "https://schema.org".' });
    else if (typeof ctx === 'string' && !/^https?:\/\/schema\.org\/?$/.test(ctx)) out.push({ level: 'warn', text: `@context is "${ctx}". Most consumers expect "https://schema.org".` });
    else out.push({ level: 'ok', text: '@context points to schema.org.' });
  }
  if (!nodes.length) out.push({ level: 'error', text: 'No @type found. Every entity needs a type, such as Organization or LocalBusiness.' });
  else out.push({ level: 'ok', text: `${nodes.length} typed entit${nodes.length === 1 ? 'y' : 'ies'}: ${[...new Set(nodes.map((n) => String(n['@type'])))].join(', ')}.` });
  for (const n of nodes) {
    const t = String(n['@type']);
    if (/Organization|LocalBusiness|Store|Dealer|Clinic|Restaurant/.test(t) && !n.name) out.push({ level: 'warn', text: `${t} has no "name".` });
    if (/LocalBusiness|Store|Dealer|Clinic|Restaurant/.test(t) && !n.address) out.push({ level: 'warn', text: `${t} has no "address". Local entities are much clearer with a PostalAddress.` });
    for (const k of ['url', 'logo', 'image', 'sameAs'] as const) {
      const v = n[k]; const vals = Array.isArray(v) ? v : v ? [v] : [];
      for (const x of vals) if (typeof x === 'string' && !/^https?:\/\//.test(x)) out.push({ level: 'warn', text: `${t}.${k} "${x}" is not an absolute URL.` });
    }
  }
  return out;
}

export function SchemaChecker() {
  const [src, setSrc] = useState(SAMPLE);
  const [res, setRes] = useState<Finding[] | null>(null);
  const C = { ok: 'var(--ok)', warn: 'var(--warn)', error: '#ff3640' };
  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="panel panel--accent">
        <label className="field"><span style={{ font: '600 13px var(--font-body)', color: 'var(--titanium)' }}>JSON-LD or a &lt;script&gt; block</span>
          <textarea value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} style={{ minHeight: 360, fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 13 }} /></label>
        <div style={{ display: 'flex', gap: 12, marginTop: 14 }}><button className="btn btn-primary" onClick={() => setRes(analyse(src))}>Check syntax</button><button className="btn btn-outline" onClick={() => { setSrc(''); setRes(null); }}>Clear</button></div>
        <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>Runs entirely in your browser. Nothing you paste is sent to our servers.</p>
      </div>
      <div className="panel" aria-live="polite">
        <p className="eyebrow" style={{ marginBottom: 14 }}>Findings</p>
        {!res && <p className="muted">Paste markup and select “Check syntax”.</p>}
        {res && <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>{res.map((f, i) => <li key={i} style={{ borderLeft: `3px solid ${C[f.level]}`, padding: '8px 12px', background: 'rgba(255,255,255,.02)' }}><b style={{ color: C[f.level], fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase' }}>{f.level === 'ok' ? 'OK' : f.level === 'warn' ? 'Review' : 'Error'}</b><p className="small" style={{ margin: '2px 0 0' }}>{f.text}</p></li>)}</ul>}
        <p className="small notice" style={{ marginTop: 18 }}>This is a syntax and structure check only. Use Google’s Rich Results Test and the Schema Markup Validator for full validation. Valid markup does not guarantee rich results.</p>
      </div>
    </div>
  );
}
