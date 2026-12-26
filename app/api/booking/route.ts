import { bookingSchema, fieldErrors, looksAutomated } from '@/lib/schemas';
import { clientIp, ipHash, json, readJson, sameOrigin } from '@/lib/request';
import { rateLimit } from '@/lib/rate-limit';
import { save } from '@/lib/storage';
import { notifyLead, confirmToVisitor } from '@/lib/notify';
import { site } from '@/lib/site';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return json({ error: 'Cross-origin request rejected.' }, 403);
  const ip = clientIp(req);
  const lim = rateLimit(`booking:${ip}`, 5, 60 * 60 * 1000);
  if (!lim.ok) return json({ error: 'Too many requests. Please try again later.' }, 429, { 'retry-after': String(lim.retryAfter) });
  let body: unknown;
  try { body = await readJson(req); } catch { return json({ error: 'Invalid request.' }, 400); }
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Please correct the highlighted fields.', fields: fieldErrors(parsed.error) }, 422);
  const v = parsed.data;
  if (looksAutomated(v)) return json({ error: 'Submission rejected.' }, 400);
  const c = v.context || {};
  // Stored flat so the admin leads view can list every field.
  const record = {
    name: v.name, email: v.email, phone: v.phone || null, businessName: v.company, website: v.website,
    industry: v.industry, locations: v.locations, languages: v.languages, interest: v.interest, budget: v.budget,
    preferredDate: v.preferredDate || null, preferredTime: v.preferredTime, message: v.message || null,
    service: c.service || null, tier: c.tier || null, plan: c.plan || null, addons: c.addons || null, source: c.source || null, auditRef: c.ref || null,
    consent: { given: true, at: new Date().toISOString(), wording: `${site.name} may contact me to schedule and confirm this call.` }, locale: v.locale || 'en',
  };
  const id = await save('booking', record, ipHash(ip), 'new');
  const when = [v.preferredDate, v.preferredTime].filter(Boolean).join(' · ');
  const n = await notifyLead(`Strategy call request — ${v.company} (${v.interest})`, { ...record, consent: undefined, ref: id }, v.email);
  await confirmToVisitor(v.email, `We received your strategy call request — ${site.name}`, [
    `Hi ${v.name},`,
    '',
    `Thanks for requesting a strategy call about ${v.interest}. A strategist will email you within one business day to confirm a time${when ? ` (you asked for ${when})` : ''}.`,
    '',
    'To make the call useful, it helps to have ready:',
    '- the two or three competitors you see most often',
    '- the services and areas that matter most to you',
    '- any recent changes to your website or listings',
    '',
    'You do not need to share any passwords or account access before the call.',
    '',
    `Reference: ${id}`,
    site.name,
  ].join('\n'));
  return json({ id, notified: n.sent });
}
