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

const M = {
  en: {
    extracted: 'Extracted JSON-LD from a <script type="application/ld+json"> block.', empty: 'Paste JSON-LD to check.',
    invalid: (m: string) => `Not valid JSON: ${m}. Common causes are trailing commas, single quotes or unescaped characters.`, valid: 'Valid JSON syntax.',
    noCtx: 'A top-level item has no @context. Use "https://schema.org".', ctx: (c: string) => `@context is "${c}". Most consumers expect "https://schema.org".`, ctxOk: '@context points to schema.org.',
    noType: 'No @type found. Every entity needs a type, such as Organization or LocalBusiness.', typed: (n: number, l: string) => `${n} typed entit${n === 1 ? 'y' : 'ies'}: ${l}.`,
    noName: (t: string) => `${t} has no "name".`, noAddr: (t: string) => `${t} has no "address". Local entities are much clearer with a PostalAddress.`, abs: (t: string, k: string, x: string) => `${t}.${k} "${x}" is not an absolute URL.`,
    label: 'JSON-LD or a <script> block', check: 'Check syntax', clear: 'Clear', local: 'Runs entirely in your browser. Nothing you paste is sent to our servers.', findings: 'Findings', hint: 'Paste markup and select “Check syntax”.',
    ok: 'OK', warn: 'Review', error: 'Error', note: 'This is a syntax and structure check only. Use Google’s Rich Results Test and the Schema Markup Validator for full validation. Valid markup does not guarantee rich results.',
  },
  fr: {
    extracted: 'JSON-LD extrait d’un bloc <script type="application/ld+json">.', empty: 'Collez du JSON-LD à vérifier.',
    invalid: (m: string) => `JSON non valide : ${m}. Les causes courantes sont les virgules finales, les apostrophes simples ou les caractères non échappés.`, valid: 'Syntaxe JSON valide.',
    noCtx: 'Un élément de premier niveau n’a pas de @context. Utilisez « https://schema.org ».', ctx: (c: string) => `@context est « ${c} ». La plupart des consommateurs attendent « https://schema.org ».`, ctxOk: '@context pointe vers schema.org.',
    noType: 'Aucun @type trouvé. Chaque entité doit avoir un type, par exemple Organization ou LocalBusiness.', typed: (n: number, l: string) => `${n} entité${n === 1 ? '' : 's'} typée${n === 1 ? '' : 's'} : ${l}.`,
    noName: (t: string) => `${t} n’a pas de « name ».`, noAddr: (t: string) => `${t} n’a pas de « address ». Les entités locales sont beaucoup plus claires avec une PostalAddress.`, abs: (t: string, k: string, x: string) => `${t}.${k} « ${x} » n’est pas une URL absolue.`,
    label: 'JSON-LD ou un bloc <script>', check: 'Vérifier la syntaxe', clear: 'Effacer', local: 'Fonctionne entièrement dans votre navigateur. Rien de ce que vous collez n’est envoyé à nos serveurs.', findings: 'Résultats', hint: 'Collez le balisage et sélectionnez « Vérifier la syntaxe ».',
    ok: 'OK', warn: 'À revoir', error: 'Erreur', note: 'Il s’agit uniquement d’une vérification de la syntaxe et de la structure. Utilisez le test des résultats enrichis de Google et le Schema Markup Validator pour une validation complète. Un balisage valide ne garantit pas l’obtention de résultats enrichis.',
  },
};
type Msg = (typeof M)['en'];

function analyse(src: string, m8: Msg): Finding[] {
  const out: Finding[] = [];
  let text = src.trim();
  const m = text.match(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/i);
  if (m) { text = m[1].trim(); out.push({ level: 'ok', text: m8.extracted }); }
  if (!text) return [{ level: 'error', text: m8.empty }];
  let data: unknown;
  try { data = JSON.parse(text); } catch (e) {
    const msg = (e as Error).message;
    return [...out, { level: 'error', text: m8.invalid(msg) }];
  }
  out.push({ level: 'ok', text: m8.valid });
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
    if (!ctx) out.push({ level: 'warn', text: m8.noCtx });
    else if (typeof ctx === 'string' && !/^https?:\/\/schema\.org\/?$/.test(ctx)) out.push({ level: 'warn', text: m8.ctx(ctx) });
    else out.push({ level: 'ok', text: m8.ctxOk });
  }
  if (!nodes.length) out.push({ level: 'error', text: m8.noType });
  else out.push({ level: 'ok', text: m8.typed(nodes.length, [...new Set(nodes.map((n) => String(n['@type'])))].join(', ')) });
  for (const n of nodes) {
    const t = String(n['@type']);
    if (/Organization|LocalBusiness|Store|Dealer|Clinic|Restaurant/.test(t) && !n.name) out.push({ level: 'warn', text: m8.noName(t) });
    if (/LocalBusiness|Store|Dealer|Clinic|Restaurant/.test(t) && !n.address) out.push({ level: 'warn', text: m8.noAddr(t) });
    for (const k of ['url', 'logo', 'image', 'sameAs'] as const) {
      const v = n[k]; const vals = Array.isArray(v) ? v : v ? [v] : [];
      for (const x of vals) if (typeof x === 'string' && !/^https?:\/\//.test(x)) out.push({ level: 'warn', text: m8.abs(t, k, x) });
    }
  }
  return out;
}

export function SchemaChecker({ locale = 'en' }: { locale?: 'en' | 'fr' }) {
  const m8 = M[locale];
  const [src, setSrc] = useState(SAMPLE);
  const [res, setRes] = useState<Finding[] | null>(null);
  const C = { ok: 'var(--ok)', warn: 'var(--warn)', error: '#ff3640' };
  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="panel panel--accent">
        <label className="field"><span style={{ font: '600 13px var(--font-body)', color: 'var(--titanium)' }}>{m8.label}</span>
          <textarea value={src} onChange={(e) => setSrc(e.target.value)} spellCheck={false} style={{ minHeight: 360, fontFamily: 'ui-monospace, Consolas, monospace', fontSize: 13 }} /></label>
        <div style={{ display: 'flex', gap: 12, marginTop: 14 }}><button className="btn btn-primary" onClick={() => setRes(analyse(src, m8))}>{m8.check}</button><button className="btn btn-outline" onClick={() => { setSrc(''); setRes(null); }}>{m8.clear}</button></div>
        <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>{m8.local}</p>
      </div>
      <div className="panel" aria-live="polite">
        <p className="eyebrow" style={{ marginBottom: 14 }}>{m8.findings}</p>
        {!res && <p className="muted">{m8.hint}</p>}
        {res && <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>{res.map((f, i) => <li key={i} style={{ borderLeft: `3px solid ${C[f.level]}`, padding: '8px 12px', background: 'rgba(255,255,255,.02)' }}><b style={{ color: C[f.level], fontSize: 12, letterSpacing: '.12em', textTransform: 'uppercase' }}>{m8[f.level]}</b><p className="small" style={{ margin: '2px 0 0' }}>{f.text}</p></li>)}</ul>}
        <p className="small notice" style={{ marginTop: 18 }}>{m8.note}</p>
      </div>
    </div>
  );
}
