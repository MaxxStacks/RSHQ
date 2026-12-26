import { auditSchema, fieldErrors, looksAutomated } from '@/lib/schemas';
import { runAudit, AuditError, normalizeUrl } from '@/lib/audit';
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
  const lim = rateLimit(`audit:${ip}`, Number(process.env.AUDIT_HOURLY_LIMIT) || 5, 60 * 60 * 1000);
  if (!lim.ok) return json({ error: `Audit limit reached. Please try again in ${Math.ceil(lim.retryAfter / 60)} minutes.` }, 429, { 'retry-after': String(lim.retryAfter) });
  let body: unknown;
  try { body = await readJson(req); } catch { return json({ error: 'Invalid request.' }, 400); }
  const parsed = auditSchema.safeParse(body);
  if (!parsed.success) return json({ error: 'Please correct the highlighted fields.', fields: fieldErrors(parsed.error) }, 422);
  const v = parsed.data;
  const fr = v.locale === 'fr';
  if (looksAutomated(v)) return json({ error: 'Submission rejected.' }, 400);
  let host: string;
  try { host = normalizeUrl(v.website, fr).hostname; } catch (e) { return json({ error: (e as Error).message, fields: { website: (e as Error).message } }, 422); }
  const dom = rateLimit(`audit-domain:${host}`, Number(process.env.AUDIT_DOMAIN_HOURLY_LIMIT) || 3, 60 * 60 * 1000);
  if (!dom.ok) return json({ error: fr ? 'Ce site a été audité récemment. Veuillez réessayer plus tard.' : 'This website was audited recently. Please try again later.' }, 429);

  try {
    const result = await runAudit(v.website, fr ? 'fr' : 'en');
    const id = await save('audit', {
      businessName: v.businessName, website: result.finalUrl, industry: v.industry, market: v.market,
      email: v.email, reviewRequested: !!v.reviewConsent, locale: v.locale || 'en',
      summary: result.checks.map((c) => `${c.id}:${c.status}`).join(','),
    }, ipHash(ip), v.reviewConsent ? 'review-requested' : 'self-serve');
    const issues = result.checks.filter((c) => c.status === 'fail' || c.status === 'warn');
    await notifyLead(`${v.reviewConsent ? 'Audit review requested' : 'New audit lead'} — ${v.businessName}`, { business: v.businessName, website: result.finalUrl, industry: v.industry, market: v.market, email: v.email, reviewRequested: v.reviewConsent ? 'yes' : 'no', issues: issues.map((c) => c.label).join('; '), ref: id }, v.email);
    await confirmToVisitor(v.email, fr ? `Vos résultats d’audit de visibilité — ${host}` : `Your visibility audit results — ${host}`, [
      fr ? `Résultats de l’audit automatisé pour ${result.finalUrl} :` : `Automated audit results for ${result.finalUrl}:`,
      '',
      ...result.checks.map((c) => `[${fr ? { pass: 'RÉUSSI', warn: 'À REVOIR', fail: 'PROBLÈME', info: 'INFO' }[c.status] : c.status.toUpperCase()}] ${c.label}${fr ? ' :' : ':'} ${c.detail}`),
      '',
      fr ? `Pour passer ces résultats en revue avec un stratège, réservez un appel gratuit de 30 minutes : ${site.url}/fr/book?source=audit&ref=${id}` : `To review these results with a strategist, book a free 30-minute call: ${site.url}/book?source=audit&ref=${id}`,
      '',
      `${fr ? 'Référence :' : 'Reference:'} ${id}`,
      site.name,
    ].join('\n'));
    return json({ id, result });
  } catch (e) {
    if (e instanceof AuditError) return json({ error: e.message, code: e.code }, 422);
    console.error('[audit] unexpected', (e as Error).message);
    return json({ error: fr ? 'L’audit n’a pas pu être terminé. Veuillez réessayer sous peu.' : 'The audit could not be completed. Please try again shortly.' }, 500);
  }
}
