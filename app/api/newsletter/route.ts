import { newsletterSchema, fieldErrors, looksAutomated } from '@/lib/schemas';
import { clientIp, ipHash, json, readJson, sameOrigin } from '@/lib/request';
import { rateLimit } from '@/lib/rate-limit';
import { save } from '@/lib/storage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// CASL: we record express consent (wording, timestamp, source). Subscriptions are stored as
// "pending-confirmation"; nothing is sent until an email provider with a confirmation
// (double opt-in) message and unsubscribe mechanism is configured and approved.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: 'Cross-origin request rejected.' }, 403);
  const ip = clientIp(req);
  const lim = rateLimit(`nl:${ip}`, 5, 60 * 60 * 1000);
  if (!lim.ok) return json({ error: 'Too many attempts. Please try again later.' }, 429);
  let body: unknown;
  try { body = await readJson(req); } catch { return json({ error: 'Invalid request.' }, 400); }
  const parsed = newsletterSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Please check the form.', fields: fieldErrors(parsed.error) }, 422);
  if (looksAutomated(parsed.data)) return json({ error: 'Submission rejected.' }, 400);
  await save('newsletter', {
    email: parsed.data.email.toLowerCase(), locale: parsed.data.locale || 'en',
    consent: { type: 'express', at: new Date().toISOString(), source: 'website footer', wording: 'I agree to receive the Rank Sniper HQ newsletter by email. I can unsubscribe at any time.' },
  }, ipHash(ip), 'pending-confirmation');
  return json({ ok: true });
}
