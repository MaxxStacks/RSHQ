'use client';
import Link from '@/components/ui/LocaleLink';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Arrow, Close } from '@/components/icons';
import { publicPath } from '@/lib/i18n';

// Appears once the visitor has read most of a service/industry/insight page,
// never on the audit/contact pages, and stays dismissed for the session.
export function ContextCTA() {
  const path = publicPath(usePathname());
  const [show, setShow] = useState(false);
  const eligible = /^\/(fr\/)?(services|industries|insights|solutions)\//.test(path);
  useEffect(() => {
    setShow(false);
    if (!eligible || sessionStorage.getItem('rshq-cta-dismissed')) return;
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? window.scrollY / h : 0;
      setShow(p > 0.45 && p < 0.9);
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [path, eligible]);
  if (!show) return null;
  const fr = /^\/fr\//.test(path);
  const h1 = typeof document !== 'undefined' ? document.querySelector('h1')?.textContent?.trim() : '';
  const topic = (h1 && h1.length < 60 ? h1.replace(/[.!?]$/, '') : '') || path.split('/').filter(Boolean).pop()?.replace(/-/g, ' ');
  return (
    <aside className="context-cta" aria-label={fr ? 'Suggestion d’audit de visibilité' : 'Visibility audit suggestion'}>
      <span>{fr ? 'Voyez comment votre entreprise apparaît actuellement' : 'See how your business currently shows up'}{topic ? <> {fr ? 'pour' : 'for'} <strong style={{ color: '#fff' }}>{topic}</strong></> : null}.</span>
      <Link href="/visibility-audit" className="btn btn-primary btn-sm">{fr ? 'Lancer l’audit gratuit' : 'Run the free audit'} <Arrow /></Link>
      <button className="x" aria-label={fr ? 'Fermer' : 'Dismiss'} onClick={() => { sessionStorage.setItem('rshq-cta-dismissed', '1'); setShow(false); }}><Close /></button>
    </aside>
  );
}
