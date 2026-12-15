'use client';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { Close, Collapse, Expand, Minus, Send, Spark, User } from '@/components/icons';
import { useGlobalUI } from '@/components/ui/GlobalUI';
import { publicPath } from '@/lib/i18n';

type Msg = { role: 'user' | 'assistant'; content: string; links?: { label: string; href: string }[] };
type Mode = 'unknown' | 'local' | 'live';

function starters(path: string): string[] {
  if (path.startsWith('/services/geo') || path.startsWith('/services/aeo')) return ['How do GEO and AEO differ?', 'What does GEO work actually deliver?', 'Can you guarantee AI recommendations?', 'Which plan includes GEO?'];
  if (path.startsWith('/services/local-seo') || path.startsWith('/industries')) return ['How does local SEO work for my industry?', 'Why do citations matter?', 'What will the audit check?', 'Do you work in French?'];
  if (path.startsWith('/plans')) return ['Compare the Foundation and Growth plans', 'What is not included in the plans?', 'How do you report results?', 'Who owns the work you produce?'];
  return ['Which service is right for my business?', 'How do GEO and AEO differ?', 'Can you analyze my website visibility?', 'What are your managed service plans?'];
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
  const [compact, setCompact] = useState(true);
  useEffect(() => { const on = () => setCompact(window.scrollY < 320); on(); window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on); }, []);

  useEffect(() => { try { const s = sessionStorage.getItem('rshq-ai'); if (s) setMsgs(JSON.parse(s)); } catch { /* ignore */ } }, []);
  useEffect(() => { try { sessionStorage.setItem('rshq-ai', JSON.stringify(msgs.slice(-20))); } catch { /* ignore */ } logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [msgs]);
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
        setMsgs((m) => [...m, { role: 'assistant', content: e.error || 'Something went wrong. Please try again, or contact a strategist.', links: [{ label: 'Contact', href: '/contact' }] }]);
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
      setMsgs((m) => [...m, { role: 'assistant', content: 'The assistant could not be reached. You can browse our services or contact a strategist.', links: [{ label: 'Services', href: '/services' }, { label: 'Contact', href: '/contact' }] }]);
    } finally { setBusy(false); }
  }

  if (!open) {
    return (
      <button ref={launcherRef} className={`ai-launcher${compact ? ' is-compact' : ''}`} onClick={() => setOpen(true)} aria-label="Open Rank Sniper AI assistant" aria-haspopup="dialog">
        <span className="ai-orb"><Spark /></span>
        <span><b>Rank Sniper AI</b><small>Ask a question</small></span>
      </button>
    );
  }
  return (
    <section className={`ai-panel${expanded ? ' is-expanded' : ''}`} role="dialog" aria-label="Rank Sniper AI assistant" aria-modal="false">
      <div className="ai-head">
        <span className="ai-orb"><Spark /></span>
        <div>
          <b>Rank Sniper AI</b>
          <small><i className={mode === 'live' ? 'live' : ''} />{mode === 'live' ? 'Live AI · grounded in our published content' : 'Knowledge navigator · answers from our published pages'}</small>
        </div>
        <span className="spacer" />
        <button className="icon-btn" onClick={() => setExpanded((v) => !v)} aria-label={expanded ? 'Shrink panel' : 'Expand panel'}>{expanded ? <Collapse /> : <Expand />}</button>
        <button className="icon-btn" onClick={() => { setOpen(false); }} aria-label="Minimize assistant"><Minus /></button>
        <button className="icon-btn" onClick={() => { setMsgs([]); setOpen(false); }} aria-label="Close and clear conversation"><Close /></button>
      </div>
      <p className="ai-notice">
        {mode === 'live'
          ? 'Responses are generated by an AI model from our published content and may contain errors. Don’t share personal or confidential information. Conversations are not stored on our servers.'
          : 'Live generative chat is not enabled on this deployment. This navigator searches our published pages and quotes them directly. Conversations stay in your browser.'}{' '}
        <Link href="/privacy">Privacy</Link>
      </p>
      <div className="ai-log" ref={logRef} aria-live="polite">
        {!msgs.length && (
          <>
            <div className="ai-msg">Hello. I can explain our services, compare plans, and help you start a visibility audit. What would you like to know?</div>
            <div className="ai-starters">{starters(path).map((s) => <button key={s} onClick={() => ask(s)}>{s}</button>)}</div>
          </>
        )}
        {msgs.map((m, i) => (
          <div key={i} className={`ai-msg${m.role === 'user' ? ' user' : ''}`}>
            {m.role === 'assistant' ? renderText(m.content) : m.content}
            {!!m.links?.length && <div className="ai-links">{m.links.map((l) => <Link key={l.href + l.label} href={l.href}>{l.label}</Link>)}</div>}
          </div>
        ))}
        {busy && msgs[msgs.length - 1]?.role === 'user' && <div className="ai-msg" aria-label="Assistant is responding"><span className="ai-typing"><i /><i /><i /></span></div>}
        {msgs.length > 0 && !busy && (
          <Link href="/contact" className="btn btn-outline btn-sm" style={{ alignSelf: 'flex-start', gap: 8 }}><User width={15} height={15} /> Talk to a strategist</Link>
        )}
      </div>
      <form className="ai-form" onSubmit={(e) => { e.preventDefault(); void ask(input); }}>
        <label className="sr-only" htmlFor="ai-input">Ask a question</label>
        <input id="ai-input" ref={inputRef} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about SEO, AI visibility or our plans…" maxLength={1500} autoComplete="off" />
        <button type="submit" disabled={busy || !input.trim()} aria-label="Send"><Send /></button>
      </form>
    </section>
  );
}
