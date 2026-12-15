// Optional lead notification via Resend. Silently skipped (and reported by /api/health)
// until RESEND_API_KEY, LEAD_NOTIFY_TO and MAIL_FROM are configured.
export async function notifyLead(subject: string, lines: Record<string, unknown>) {
  const key = process.env.RESEND_API_KEY, to = process.env.LEAD_NOTIFY_TO, from = process.env.MAIL_FROM;
  if (!key || !to || !from) return { sent: false, reason: 'not-configured' as const };
  const text = Object.entries(lines).map(([k, v]) => `${k}: ${typeof v === 'string' ? v : JSON.stringify(v)}`).join('\n');
  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
      body: JSON.stringify({ from, to: to.split(','), subject, text }), signal: AbortSignal.timeout(8000),
    });
    return { sent: r.ok, reason: r.ok ? undefined : (`http-${r.status}` as const) };
  } catch { return { sent: false, reason: 'error' as const }; }
}
