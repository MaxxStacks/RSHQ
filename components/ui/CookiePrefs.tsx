'use client';
import { useState } from 'react';
export function CookiePrefs() {
  const [done, setDone] = useState(false);
  return (
    <div className="panel" style={{ marginTop: 24 }}>
      <p style={{ marginTop: 0 }}><strong>Clear stored data</strong></p>
      <p className="small muted">Removes the assistant conversation and dismissed-prompt preferences from this browser.</p>
      <button className="btn btn-outline btn-sm" onClick={() => { try { sessionStorage.removeItem('rshq-ai'); sessionStorage.removeItem('rshq-cta-dismissed'); } catch { /* ignore */ } setDone(true); }}>Clear now</button>
      {done && <p className="small" role="status" style={{ color: 'var(--ok)', marginBottom: 0 }}>Cleared.</p>}
    </div>
  );
}
