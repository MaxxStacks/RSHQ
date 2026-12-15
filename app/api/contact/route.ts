import { contactSchema, fieldErrors, looksAutomated } from '@/lib/schemas';
import { clientIp, ipHash, json, readJson, sameOrigin } from '@/lib/request';
import { rateLimit } from '@/lib/rate-limit';
import { save } from '@/lib/storage';
import { notifyLead } from '@/lib/notify';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: 'Cross-origin request rejected.' }, 403);
  const ip = clientIp(req);
  const lim = rateLimit(`contact:${ip}`, 6, 60 * 60 * 1000);
  if (!lim.ok) return json({ error: 'Too many messages. Please try again later.' }, 429, { 'retry-after': String(lim.retryAfter) });
  let body: unknown;
  try { body = await readJson(req); } catch { return json({ error: 'Invalid request.' }, 400); }
  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Please correct the highlighted fields.', fields: fieldErrors(parsed.error) }, 422);
  const v = parsed.data;
  if (looksAutomated(v)) return json({ error: 'Submission rejected.' }, 400);
  const id = await save('contact', {
    name: v.name, email: v.email, company: v.company || null, website: v.website || null, topic: v.topic, message: v.message,
    consent: { given: true, at: new Date().toISOString(), wording: 'Rank Sniper HQ may contact me about this enquiry.' }, locale: v.locale || 'en',
  }, ipHash(ip));
  const n = await notifyLead(`New enquiry — ${v.topic}`, { name: v.name, email: v.email, company: v.company, website: v.website, message: v.message, ref: id });
  return json({ id, notified: n.sent });
}
