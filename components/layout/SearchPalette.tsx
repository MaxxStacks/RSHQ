'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { isFrPath, localizeHref } from '@/components/ui/LocaleLink';
import {sceneFor} from './sceneFor';
import { Search, Arrow, Close } from '@/components/icons';
import { useGlobalUI } from '@/components/ui/GlobalUI';
import { useDialog } from '@/components/ui/useDialog';
import type { SearchDoc } from '@/lib/search-index';

const SUGGEST = ['GEO', 'local SEO', 'schema', 'RV dealerships', 'audit', 'bilingual', 'citations', 'plans'];
const SUGGEST_FR = ['GEO', 'SEO local', 'schéma', 'VR', 'audit', 'bilingue', 'citations', 'forfaits'];

function score(doc: SearchDoc, terms: string[]) {
  let s = 0;
  const t = doc.title.toLowerCase(), k = doc.keywords.toLowerCase(), d = doc.description.toLowerCase();
  for (const term of terms) {
    if (t === term) s += 30;
    if (t.startsWith(term)) s += 14;
    if (t.includes(term)) s += 10;
    if (k.includes(term)) s += 6;
    if (d.includes(term)) s += 3;
    if (!t.includes(term) && !k.includes(term) && !d.includes(term)) return 0; // all terms must match
  }
  return s + doc.boost;
}

function hl(text: string, terms: string[]) {
  if (!terms.length) return text;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
  return text.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p));
}

export function SearchPalette() {
  const { surface, close } = useGlobalUI();
  const open = surface === 'search';
  const ref = useRef<HTMLDivElement>(null);
  const [docs, setDocs] = useState<SearchDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const router = useRouter();
  const fr = isFrPath(usePathname());
  const [lang, setLang] = useState<'en' | 'fr' | null>(null);
  const t = fr
    ? { label: 'Rechercher dans le site', ph: 'Rechercher des services, secteurs, guides, outils…', close: 'Fermer la recherche', results: 'Résultats', loading: 'Chargement de l’index…', failed: 'L’index de recherche n’a pas pu être chargé. Essayez le', sitemap: 'plan du site', popular: 'Destinations populaires', none: (q: string) => `Aucune page ne correspond à « ${q} ». Essayez plutôt :`, nav: 'naviguer', open: 'ouvrir', indexed: (n: number) => `${n} pages indexées`, sug: SUGGEST_FR }
    : { label: 'Search the site', ph: 'Search services, industries, guides, tools…', close: 'Close search', results: 'Results', loading: 'Loading index…', failed: 'The search index could not be loaded. Try the', sitemap: 'HTML sitemap', popular: 'Popular destinations', none: (q: string) => `No pages match “${q}”. Try one of these:`, nav: 'navigate', open: 'open', indexed: (n: number) => `${n} pages indexed`, sug: SUGGEST };
  useDialog(ref, open, close, { initial: 'input' });

  useEffect(() => {
    const want = fr ? 'fr' : 'en';
    if (!open || (docs && lang === want)) return;
    fetch(fr ? '/search-index-fr.json' : '/search-index.json').then((r) => r.json()).then((d: SearchDoc[]) => { setDocs(d.map((x) => ({ ...x, href: localizeHref(x.href, fr) }))); setLang(want); }).catch(() => setFailed(true));
  }, [open, docs, fr, lang]);
  useEffect(() => { if (!open) { setQ(''); setActive(0); } }, [open]);

  const terms = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q]);
  const results = useMemo(() => {
    if (!docs) return [];
    if (!terms.length) return docs.filter((d) => d.featured).slice(0, 8);
    return docs.map((d) => [d, score(d, terms)] as const).filter(([, s]) => s > 0).sort((a, b) => b[1] - a[1]).slice(0, 24).map(([d]) => d);
  }, [docs, terms]);
  const groups = useMemo(() => {
    const g = new Map<string, SearchDoc[]>();
    for (const r of results) g.set(r.category, [...(g.get(r.category) || []), r]);
    return [...g.entries()];
  }, [results]);
  const flat = groups.flatMap(([, v]) => v);
  useEffect(() => { setActive(0); }, [q]);
  useEffect(() => { document.getElementById(`sr-${active}`)?.scrollIntoView({ block: 'nearest' }); }, [active]);

  if (!open) return null;
  const go = (d?: SearchDoc) => { if (!d) return; close(); router.push(d.href); };
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.max(0, Math.min(flat.length - 1, a + 1))); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    if (e.key === 'Enter') { e.preventDefault(); go(flat[active]); }
  };
  const selected=flat[active];
  let idx = -1;
  return (
    <div className="palette-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) close(); }}>
      <div ref={ref} className="palette" role="dialog" aria-modal="true" aria-label={t.label}>
        <div className="palette-input">
          <Search />
          <input
            value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey}
            placeholder={t.ph} aria-label={t.label}
            role="combobox" aria-expanded="true" aria-controls="sr-list" aria-activedescendant={flat.length ? `sr-${active}` : undefined} aria-autocomplete="list"
          />
          <button className="icon-btn" aria-label={t.close} onClick={close}><Close/></button>
        </div>
        <div className="finder">
        <div className="palette-results" id="sr-list" role="listbox" aria-label={t.results}>
          {!docs && !failed && <div className="palette-empty">{t.loading}</div>}
          {failed && <div className="palette-empty">{t.failed} <a href={fr ? '/fr/sitemap' : '/sitemap'} style={{ textDecoration: 'underline' }}>{t.sitemap}</a>.</div>}
          {docs && !terms.length && <div className="palette-group">{t.popular}</div>}
          {docs && terms.length > 0 && !flat.length && (
            <div className="palette-empty">
              {t.none(q)}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>
                {t.sug.map((s) => <button key={s} className="btn btn-outline btn-sm" onClick={() => setQ(s)}>{s}</button>)}
              </div>
            </div>
          )}
          {groups.map(([cat, items]) => (
            <div key={cat} role="group" aria-label={cat}>
              {terms.length > 0 && <div className="palette-group">{cat}</div>}
              {items.map((d) => {
                idx += 1;
                const i = idx;
                return (
                  <a key={d.href} id={`sr-${i}`} href={d.href} role="option" aria-selected={i === active} className="palette-item"
                    onMouseMove={() => setActive(i)} onClick={(e) => { e.preventDefault(); go(d); }}>
                    <div><b>{hl(d.title, terms)}</b><span>{d.description}</span></div><Arrow/>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
        {selected && <a className="destination" href={selected.href} onClick={e=>{e.preventDefault();go(selected)}}>
          <img key={sceneFor(selected.href)} src={sceneFor(selected.href)} alt=""/>
          <div><span>{selected.category}</span><strong>{selected.title}</strong></div><Arrow/>
        </a>}
        </div>
        <div className="palette-foot"><span><kbd className="kbd">↑</kbd> <kbd className="kbd">↓</kbd> {t.nav}</span><span><kbd className="kbd">Enter</kbd> {t.open}</span><span>{docs ? t.indexed(docs.length) : ''}</span></div>
      </div>
    </div>
  );
}

