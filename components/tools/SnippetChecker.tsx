'use client';
import { useState } from 'react';

// Character limits are practical guidance; search engines truncate by pixel width and may rewrite snippets.
export function SnippetChecker() {
  const [title, setTitle] = useState('RV Dealership in Québec City | New & Used RVs | Example RV');
  const [desc, setDesc] = useState('Travel trailers, fifth wheels and motorhomes in stock, financing in English or French, and a certified service centre in Québec City.');
  const [url, setUrl] = useState('https://www.example.com/rv-dealership-quebec-city');
  const tState = title.length === 0 ? 'error' : title.length < 30 ? 'warn' : title.length > 60 ? 'warn' : 'ok';
  const dState = desc.length === 0 ? 'warn' : desc.length < 70 ? 'warn' : desc.length > 160 ? 'warn' : 'ok';
  const C = { ok: 'var(--ok)', warn: 'var(--warn)', error: '#ff3640' } as const;
  let host = url; try { const u = new URL(url); host = u.hostname + u.pathname.replace(/\/$/, '').replace(/\//g, ' › '); } catch { /* keep raw */ }
  return (
    <div className="grid-2" style={{ alignItems: 'start' }}>
      <div className="panel panel--accent" style={{ display: 'grid', gap: 16 }}>
        <label className="field"><span>Title tag <b style={{ color: C[tState] }}>{title.length} chars</b></span><input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} /></label>
        <label className="field"><span>Meta description <b style={{ color: C[dState] }}>{desc.length} chars</b></span><textarea value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={400} /></label>
        <label className="field"><span>Page URL</span><input value={url} onChange={(e) => setUrl(e.target.value)} maxLength={300} /></label>
        <p className="small muted" style={{ margin: 0 }}>Guidance: titles around 30–60 characters and descriptions around 70–160 characters usually display in full. Search engines measure in pixels and may rewrite either.</p>
      </div>
      <div className="panel" aria-live="polite">
        <p className="eyebrow" style={{ marginBottom: 14 }}>Approximate preview</p>
        <div style={{ background: '#fff', color: '#202124', padding: 20, fontFamily: 'Arial, sans-serif' }}>
          <div style={{ fontSize: 13, color: '#4d5156', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{host}</div>
          <div style={{ fontSize: 20, color: '#1a0dab', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 600 }}>{title || 'Missing title'}</div>
          <div style={{ fontSize: 14, color: '#4d5156', lineHeight: 1.58, marginTop: 4, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', maxWidth: 600 }}>{desc || 'No description: the search engine will choose text from the page.'}</div>
        </div>
        <p className="small muted" style={{ marginTop: 14, marginBottom: 0 }}>A simplified preview for drafting. It is not a rendering of any search engine’s actual result.</p>
      </div>
    </div>
  );
}
