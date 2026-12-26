// Optional email via Resend. Silently skipped (and reported by /api/health)
// until RESEND_API_KEY, LEAD_NOTIFY_TO and MAIL_FROM are configured.
async function send(to: string[], subject: string, text: string, replyTo?: string) {
  const key = process.env.RESEND_API_KEY, from = process.env.MAIL_FROM;
  if (!key || !from || !to.length) return { sent: false, reason: 'not-configured' as const };
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from, to, subject, text, ...(replyTo ? { reply_to: replyTo } : {}) }), signal: AbortSignal.timeout(8000),
    });
    return { sent: r.ok, reason: r.ok ? undefined : (`http-${r.status}` as const) };
  } catch { return { sent: false, reason: 'error' as const }; }
}

/** Internal notification to the team inbox(es) in LEAD_NOTIFY_TO. */
export async function notifyLead(subject: string, lines: Record<string, unknown>, replyTo?: string) {
  const to = (process.env.LEAD_NOTIFY_TO || '').split(',').map((s) => s.trim()).filter(Boolean);
  if (!to.length) return { sent: false, reason: 'not-configured' as const };
  const text = Object.entries(lines).filter(([, v]) => v !== undefined && v !== null && v !== '').map(([k, v]) => `${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`).join('\n');
  return send(to, subject, text, replyTo);
}

/** Confirmation to the person who submitted a form. Sent only when notifications are configured. */
export async function confirmToVisitor(email: string, subject: string, text: string) {
  if (!process.env.LEAD_NOTIFY_TO) return { sent: false, reason: 'not-configured' as const };
  const replyTo = (process.env.LEAD_NOTIFY_TO || '').split(',')[0]?.trim();
  return send([email], subject, text, replyTo);
}
