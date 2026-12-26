'use client';
import { useState } from 'react';

// Character limits are practical guidance; search engines truncate by pixel width and may rewrite snippets.
const M = {
  en: { title: 'Title tag', desc: 'Meta description', chars: 'chars', url: 'Page URL', guide: 'Guidance: titles around 30–60 characters and descriptions around 70–160 characters usually display in full. Search engines measure in pixels and may rewrite either.', preview: 'Approximate preview', missing: 'Missing title', noDesc: 'No description: the search engine will choose text from the page.', note: 'A simplified preview for drafting. It is not a rendering of any search engine’s actual result.' },
  fr: { title: 'Balise de titre', desc: 'Méta-description', chars: 'car.', url: 'URL de la page', guide : 'Repères : les titres d’environ 30 à 60 caractères et les descriptions d’environ 70 à 160 caractères s’affichent généralement en entier. Les moteurs de recherche mesurent en pixels et peuvent réécrire l’un ou l’autre.', preview: 'Aperçu approximatif', missing: 'Titre manquant', noDesc: 'Aucune description : le moteur de recherche choisira du texte dans la page.', note: 'Un aperçu simplifié pour la rédaction. Il ne reproduit pas le résultat réel d’un moteur de recherche.' },
};

export function SnippetChecker({ locale = 'en' }: { locale?: 'en' | 'fr' }) {
  const m8 = M[locale];
  const [title, setTitle] = useState(locale === 'fr' ? 'Concessionnaire de VR à Québec | VR neufs et usagés | Exemple VR' : 'RV Dealership in Québec City | New & Used RVs | Example RV');
  const [desc, setDesc] = useState(locale === 'fr' ? 'Roulottes, roulottes à sellette et autocaravanes en stock, financement en français ou en anglais et centre de service certifié à Québec.' : 'Travel trailers, fifth wheels and motorhomes in stock, financing in English or French, and a certified service centre in Québec City.');
  const [url, setUrl] = useState(locale === 'fr' ? 'https://www.example.com/fr/concessionnaire-vr-quebec' : 'https://www.example.com/rv-dealership-quebec-city');
  const tState = title.length === 0 ? 'error' : title.length < 30 ? 'warn' : title.length > 60 ? 'warn' : 'ok';
  const dState = desc.length === 0 ? 'warn' : desc.length < 70 ? 'warn' : desc.length > 160 ? 'warn' : 'ok';
  const C = { ok: 'var(--ok)', warn: 'var(--warn)', error: '#ff3640' } as const;
  let host = url; try { const u = new URL(url); host = u.hostname + u.pathname.replace(/\/$/, '').replace(/\//g, ' › '); } catch { /* keep raw */ }
  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="panel panel--accent" style={{ display: 'grid', gap: 16 }}>
        <label className="field"><span>{m8.title} <b style={{ color: C[tState] }}>{title.length} {m8.chars}</b></span><input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} /></label>
        <label className="field"><span>{m8.desc} <b style={{ color: C[dState] }}>{desc.length} {m8.chars}</b></span><textarea value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={400} /></label>
        <label className="field"><span>{m8.url}</span><input value={url} onChange={(e) => setUrl(e.target.value)} maxLength={300} /></label>
        <p className="small muted" style={{ margin: 0 }}>{m8.guide}</p>
      </div>
      <div className="panel" aria-live="polite">
        <p className="eyebrow" style={{ marginBottom: 14 }}>{m8.preview}</p>
        <div style={{ background: '#fff', color: '#202124', padding: 20, fontFamily: 'Arial, sans-serif' }}>
          <div style={{ fontSize: 13, color: '#4d5156', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{host}</div>
          <div style={{ fontSize: 20, color: '#1a0dab', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 600 }}>{title || m8.missing}</div>
          <div style={{ fontSize: 14, color: '#4d5156', lineHeight: 1.58, marginTop: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', maxWidth: 600 }}>{desc || m8.noDesc}</div>
        </div>
        <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>{m8.note}</p>
      </div>
    </div>
  );
}
