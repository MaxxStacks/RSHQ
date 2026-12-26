'use client';
import Link from '@/components/ui/LocaleLink';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Arrow, Close, Collapse, Expand, Minus, Send, Spark, User } from '@/components/icons';
import { useGlobalUI } from '@/components/ui/GlobalUI';
import { publicPath } from '@/lib/i18n';

type Msg = { role: 'user' | 'assistant'; content: string; links?: { label: string; href: string }[] };
type Mode = 'unknown' | 'local' | 'live';

function starters(path: string): string[] {
  if (/^\/fr(\/|$)/.test(path)) {
    const q = path.slice(3) || '/';
    if (q.startsWith('/services/geo') || q.startsWith('/services/aeo')) return ['Quelle différence entre le GEO et l’AEO?', 'Que livre concrètement le GEO?', 'Pouvez-vous garantir des recommandations de l’IA?', 'Quel forfait comprend le GEO?'];
    if (q.startsWith('/services/local-seo') || q.startsWith('/industries')) return ['Comment fonctionne le SEO local dans mon secteur?', 'Pourquoi les citations sont-elles importantes?', 'Que vérifie l’audit?', 'Travaillez-vous en français?'];
    if (q.startsWith('/plans')) return ['Comparer les forfaits Fondation et Croissance', 'Qu’est-ce qui n’est pas inclus dans les forfaits?', 'Comment présentez-vous les résultats?', 'À qui appartient le travail produit?'];
    return ['Que vérifie l’audit de visibilité?', 'Comment apparaître dans Google Maps?', 'Quelle différence entre le GEO et l’AEO?', 'Que comprend chaque forfait?'];
  }
  if (path.startsWith('/services/geo') || path.startsWith('/services/aeo')) return ['How do GEO and AEO differ?', 'What does GEO work actually deliver?', 'Can you guarantee AI recommendations?', 'Which plan includes GEO?'];
  if (path.startsWith('/services/local-seo') || path.startsWith('/industries')) return ['How does local SEO work for my industry?', 'Why do citations matter?', 'What will the audit check?', 'Do you work in French?'];
  if (path.startsWith('/plans')) return ['Compare the Foundation and Growth plans', 'What is not included in the plans?', 'How do you report results?', 'Who owns the work you produce?'];
  return ['What does the visibility audit check?', 'How can I show up on Google Maps?', 'How do GEO and AEO differ?', 'What’s included in each plan?'];
}

/** Renders plain text with markdown links, allowing only internal site paths. */
function renderText(t: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]{1,80})\]\(([^)\s]{1,200})\)/g;
  let last = 0; let m: RegExpExecArray | null; let k = 0;
  while ((m = re.exec(t))) {
    parts.push(t.slice(last, m.index));
    const href = m[2];
    parts.push(/^\/(?!\/)[\w\-/#?=&.%]*$/.test(href) ? <Link key={k++} href={href}>{m[1]}</Link> : m[1]);
    last = m.index + m[0].length;
  }
  parts.push(t.slice(last));
  return parts;
}

export function Assistant() {
  const { assistantOpen: open, setAssistantOpen: setOpen, assistantSeed } = useGlobalUI();
  const [expanded, setExpanded] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [mode, setMode] = useState<Mode>('unknown');
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const path = publicPath(usePathname());
  const fr = /^\/fr(\/|$)/.test(path);
  const t = fr
    ? { err: 'Une erreur est survenue. Réessayez ou communiquez avec un stratège.', contact: 'Nous joindre', unreachable: 'Le guide n’a pas pu être joint. Vous pouvez parcourir nos services ou communiquer avec un stratège.', services: 'Services', open: 'Ouvrir le guide du site', name: 'Guide du site', tag: 'Trouvez ce qu’il vous faut', sub: 'Services, tarifs et prochaines étapes', label: 'Guide du site', shrink: 'Réduire le panneau', expand: 'Agrandir le panneau', min: 'Réduire le guide du site', close: 'Fermer et effacer la conversation', where: 'Où voulez-vous aller?', typing: 'Le guide répond', talk: 'Parler à un stratège', ask: 'Poser une question', ph: 'Cherchez ou demandez, p. ex. prix du SEO local', send: 'Envoyer', live: 'L’IA peut faire des erreurs. Évitez de partager des renseignements personnels.', local: 'Les réponses proviennent de nos pages publiées.', privacy: 'Confidentialité' }
    : { err: 'Something went wrong. Please try again, or contact a strategist.', contact: 'Contact', unreachable: 'The assistant could not be reached. You can browse our services or contact a strategist.', services: 'Services', open: 'Open the site guide', name: 'Site Guide', tag: 'Find what you need', sub: 'Services, pricing and next steps', label: 'Site guide', shrink: 'Shrink panel', expand: 'Expand panel', min: 'Minimize the site guide', close: 'Close and clear conversation', where: 'Where would you like to go?', typing: 'Assistant is responding', talk: 'Talk to a strategist', ask: 'Ask a question', ph: 'Search or ask, e.g. local SEO pricing', send: 'Send', live: 'AI can make mistakes. Avoid sharing private details.', local: 'Answers come from our published pages.', privacy: 'Privacy' };
  const [compact, setCompact] = useState(true);
  useEffect(() => { const on = () => setCompact(window.scrollY < 320); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on); }, []);

  useEffect(() => { try { const s = sessionStorage.getItem('rshq-ai'); if (s) setMsgs(JSON.parse(s)); } catch { /* ignore */ } }, []);
  useEffect(() => { try { sessionStorage.setItem('rshq-ai', JSON.stringify(msgs.slice(-20))); } catch { /* ignore */ }
  }, [msgs]);
  useEffect(() => {
    const log = logRef.current;
    if (!open || !log) return;
    const questions = log.querySelectorAll<HTMLElement>('.ai-msg.user');
    const latest = questions[questions.length - 1];
    if (latest) log.scrollTop += latest.getBoundingClientRect().top - log.getBoundingClientRect().top - 16;
  }, [open, msgs.length]);
  useEffect(() => { if (open) window.setTimeout(() => inputRef.current?.focus(), 60); }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); launcherRef.current?.focus(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);
  useEffect(() => { if (assistantSeed) void ask(assistantSeed.split('\u0000')[0]); }, [assistantSeed]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { fetch('/api/health').then((r) => r.json()).then((h) => setMode(h.assistant === 'live' ? 'live' : 'local')).catch(() => setMode('local')); }, []);

  async function ask(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    const next: Msg[] = [...msgs, { role: 'user', content: question }];
    setMsgs(next); setInput(''); setBusy(true);
    try {
      const res = await fetch('/api/assistant', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ messages: next.slice(-12).map(({ role, content }) => ({ role, content })), page: path }) });
      const ct = res.headers.get('content-type') || '';
      if (!res.ok) {
        const e = ct.includes('json') ? await res.json() : {};
        setMsgs((m) => [...m, { role: 'assistant', content: e.error || t.err, links: [{ label: t.contact, href: '/contact' }] }]);
      } else if (ct.includes('application/json')) {
        const d = await res.json();
        setMode('local');
        setMsgs((m) => [...m, { role: 'assistant', content: d.text, links: d.links }]);
      } else if (res.body) {
        setMode('live');
        const reader = res.body.getReader(); const dec = new TextDecoder();
        setMsgs((m) => [...m, { role: 'assistant', content: '' }]);
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          const chunk = dec.decode(value, { stream: true });
          setMsgs((m) => { const c = [...m]; c[c.length - 1] = { ...c[c.length - 1], content: c[c.length - 1].content + chunk }; return c; });
        }
      }
    } catch {
      setMsgs((m) => [...m, { role: 'assistant', content: t.unreachable, links: [{ label: t.services, href: '/services' }, { label: t.contact, href: '/contact' }] }]);
    } finally { setBusy(false); }
  }

  if (!open) {
    return (
      <button ref={launcherRef} className={`ai-launcher${compact ? ' is-compact' : ''}`} onClick={() => setOpen(true)} aria-label={t.open} aria-haspopup="dialog">
        <span className="ai-orb"><Spark /></span>
        <span><b>{t.name}</b><small>{t.tag}</small></span>
      </button>
    );
  }
  return (
    <section className={`ai-panel${expanded ? ' is-expanded' : ''}`} role="dialog" aria-label={t.label} aria-modal="false">
      <div className="ai-head">
        <span className="ai-orb"><Spark /></span>
        <div>
          <b>{t.name}</b>
          <small>{t.sub}</small>
        </div>
        <span className="spacer" />
        <button className="icon-btn" onClick={() => setExpanded((v) => !v)} aria-label={expanded ? t.shrink : t.expand}>{expanded ? <Collapse /> : <Expand />}</button>
        <button className="icon-btn" onClick={() => { setOpen(false); }} aria-label={t.min}><Minus /></button>
        <button className="icon-btn" onClick={() => { setMsgs([]); setOpen(false); }} aria-label={t.close}><Close /></button>
      </div>
      <div className="ai-log" ref={logRef} aria-live="polite">
        {!msgs.length && (
          <>
            <div className="ai-scene" aria-hidden="true" />
            <h2>{t.where}</h2>
            <div className="ai-starters">{starters(path).map((s) => <button key={s} onClick={() => ask(s)}>{s}<Arrow width={16} height={16} /></button>)}</div>
          </>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`ai-msg${m.role === 'user' ? ' user' : ''}`}>
            {m.role === 'assistant' ? renderText(m.content) : m.content}
            {!!m.links?.length && <div className="ai-links">{m.links.map((l) => <Link key={l.href + l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}<Arrow width={15} height={15} /></Link>)}</div>}
          </div>
        ))}
        {busy && msgs[msgs.length - 1]?.role === 'user' && <div className="ai-msg" aria-label={t.typing}><span className="ai-typing"><i /><i /><i /></span></div>}
        {msgs.length > 0 && !busy && (
          <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start', gap: 8 }}><User width={15} height={15} /> {t.talk}</Link>
        )}
      </div>
      <form className="ai-form" onSubmit={(e) => { e.preventDefault(); void ask(input); }}>
        <label className="sr-only" htmlFor="ai-input">{t.ask}</label>
        <input id="ai-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder={t.ph} maxLength={1500} autoComplete="off" />
        <button type="submit" disabled={busy || !input.trim()} aria-label={t.send}><Send /></button>
      </form>
      <p className="ai-notice">
        {mode === 'live' ? t.live : t.local}
        {' '}<Link href="/privacy" onClick={() => setOpen(false)}>{t.privacy}</Link>
      </p>
    </section>
  );
}
