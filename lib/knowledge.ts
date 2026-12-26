// Approved knowledge for Rank Sniper AI. Every passage is published site content,
// so both the local navigator and the live model are grounded in the same facts.
import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { insights } from '@/content/insights';
import { plans } from '@/content/plans';
import { pricingBySlug, money, unitLabel } from '@/content/pricing';
import { homeFaq } from '@/content/faq';
import { pages } from '@/content/pages';

export interface Passage { id: string; title: string; href: string; text: string; tags: string }

let cache: Passage[] | null = null;
export function passages(): Passage[] {
  if (cache) return cache;
  const out: Passage[] = [];
  for (const s of services) {
    out.push({ id: `svc-${s.slug}`, title: s.name, href: `/services/${s.slug}`, text: `${s.name} (${s.short}). ${s.summary} Deliverables: ${s.deliverables.map((d) => d.title).join('; ')}. What we report on: ${s.measurement.join('; ')}. Limits: ${s.limits}`, tags: `${s.short} ${s.keywords.join(' ')} ${s.intent}` });
    const pr = pricingBySlug(s.slug);
    if (pr) out.push({ id: `price-${s.slug}`, title: `${s.name} pricing`, href: `/services/${s.slug}#pricing`, text: `${s.name} pricing (CAD, before tax, from): ${pr.tiers.map((t) => `${t.name} ${money(t.price)} ${unitLabel(t.unit)}`).join('; ')}.${pr.care ? ` ${pr.care.name} ${money(pr.care.price)}/month.` : ''} Add-ons: ${pr.addons.map((a) => `${a.name} ${money(a.price)} ${unitLabel(a.unit)}`).join('; ')}. Final price is confirmed in a written proposal. Book a strategy call at /book.`, tags: `${s.short} ${s.name} price pricing cost how much fee monthly` });
    s.faqs.forEach((f, i) => out.push({ id: `svc-${s.slug}-faq${i}`, title: f.q, href: `/services/${s.slug}#faq-${i}`, text: f.a, tags: `${s.short} ${s.name}` }));
  }
  for (const i of industries) out.push({ id: `ind-${i.slug}`, title: i.name, href: `/industries/${i.slug}`, text: `${i.summary} Challenges: ${i.challenges.map((c) => c.title).join('; ')}. Approach: ${i.approach.map((a) => a.title).join('; ')}.`, tags: i.queries.map(q => q.question).join(' ') });
  for (const a of insights) out.push({ id: `ins-${a.slug}`, title: a.title, href: `/insights/${a.slug}`, text: `${a.summary} ${a.sections.map((s) => s.heading + ': ' + s.paragraphs[0]).join(' ')}`.slice(0, 1600), tags: a.kind });
  for (const p of plans) out.push({ id: `plan-${p.id}`, title: `${p.name} plan`, href: `/plans#${p.id}`, text: `${p.name}: ${p.for} Includes: ${p.includes.join('; ')}. Not included: ${p.notIncluded.join('; ')}. From ${money(p.monthly)}/month${p.setup ? ` plus ${money(p.setup)} one-time setup` : ', no setup fee'} (CAD, before tax; final price confirmed in a written proposal). Book a strategy call at /book.`, tags: 'plan plans pricing price cost package compare' });
  for (const g of homeFaq) for (const f of g.items) out.push({ id: `faq-${f.q.slice(0, 24)}`, title: f.q, href: '/#faq', text: f.a, tags: g.title });
  out.push({ id: 'audit', title: 'Free Visibility Audit', href: '/visibility-audit', text: 'The free audit runs automated checks on your homepage HTML, robots.txt and XML sitemap: availability, HTTPS, redirects, indexability, title and description, headings, structured data, social tags and crawl files. It does not measure rankings or AI mentions. You can optionally request a strategist review by email.', tags: 'audit analyze analyse check my website free scan review' });
  for (const p of pages.filter((x) => ['Company', 'Legal'].includes(x.category))) out.push({ id: `page-${p.path}`, title: p.title, href: p.path, text: p.description, tags: p.keywords });
  cache = out;
  return out;
}

const STOP = new Set('a an the and or of to for in on is are what how do does can i my we our you your with me it be about which that this vs versus'.split(' '));
const tokens = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t));

export function retrieve(query: string, k = 5, pagePath?: string): Passage[] {
  const q = tokens(query);
  if (!q.length) return [];
  const scored = passages().map((p) => {
    const title = tokens(p.title), tags = tokens(p.tags), text = tokens(p.text);
    let s = 0;
    for (const t of q) {
      if (title.includes(t)) s += 5;
      if (tags.includes(t)) s += 3;
      s += Math.min(3, text.filter((x) => x === t).length);
    }
    if (pagePath && p.href.split('#')[0] === pagePath) s += 2;
    return { p, s };
  });
  return scored.filter((x) => x.s > 2).sort((a, b) => b.s - a.s).slice(0, k).map((x) => x.p);
}
