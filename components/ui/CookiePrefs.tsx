'use client';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { isFrPath } from '@/components/ui/LocaleLink';
export function CookiePrefs() {
  const [done, setDone] = useState(false);
  const fr = isFrPath(usePathname());
  return (
    <div className="panel" style={{ marginTop: 24 }}>
      <p style={{ marginTop: 0 }}><strong>{fr ? 'Effacer les données stockées' : 'Clear stored data'}</strong></p>
      <p className="small muted">{fr ? 'Supprime la conversation avec l’assistant et les préférences des invites fermées dans ce navigateur.' : 'Removes the assistant conversation and dismissed-prompt preferences from this browser.'}</p>
      <button className="btn btn-outline btn-sm" onClick={() => { try { sessionStorage.removeItem('rshq-ai'); sessionStorage.removeItem('rshq-cta-dismissed'); } catch { /* ignore */ } setDone(true); }}>{fr ? 'Effacer maintenant' : 'Clear now'}</button>
      {done && <p className="small" role="status" style={{ color: 'var(--ok)', marginBottom: 0 }}>{fr ? 'Données effacées.' : 'Cleared.'}</p>}
    </div>
  );
}
