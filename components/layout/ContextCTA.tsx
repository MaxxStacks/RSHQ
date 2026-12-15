'use client';
import Link from 'next/link';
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
  const topic = path.split('/').filter(Boolean).pop()?.replace(/-/g, ' ');
  return (
    <aside className="context-cta" aria-label="Visibility audit suggestion">
      <span>See how your business currently shows up{topic ? <> for <strong style={{ color: '#fff' }}>{topic}</strong></> : null}.</span>
      <Link href="/visibility-audit" className="btn btn-primary btn-sm">Run the free audit <Arrow /></Link>
      <button className="x" aria-label="Dismiss" onClick={() => { sessionStorage.setItem('rshq-cta-dismissed', '1'); setShow(false); }}><Close /></button>
    </aside>
  );
}
