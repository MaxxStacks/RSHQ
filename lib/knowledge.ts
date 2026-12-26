// Approved knowledge for Rank Sniper AI. Every passage is published site content,
// so both the local navigator and the live model are grounded in the same facts.
import { servicesL, industriesL, insightsL, plansL, pricingForL, moneyL, unitLabelL, homeFaqL, pagesL } from '@/content/i18n';
type Lang = 'en' | 'fr';

export interface Passage { id: string; title: string; href: string; text: string; tags: string }

const cache: Partial<Record<Lang, Passage[]>> = {};
export function passages(lang: Lang = 'en'): Passage[] {
  if (cache[lang]) return cache[lang]!;
  const fr = lang === 'fr';
  const services = servicesL(lang), industries = industriesL(lang), insights = insightsL(lang), plans = plansL(lang), homeFaq = homeFaqL(lang), pages = pagesL(lang);
  const pricingBySlug = (s: string) => pricingForL(s, lang);
  const money = (n: number) => moneyL(n, lang);
  const unitLabel = (u: Parameters<typeof unitLabelL>[0]) => unitLabelL(u, lang);
  const out: Passage[] = [];
  for (const s of services) {
    out.push({ id: `svc-${s.slug}`, title: s.name, href: `/services/${s.slug}`, text: fr ? `${s.name} (${s.short}). ${s.summary} Livrables : ${s.deliverables.map((d) => d.title).join('; ')}. Ce que nous mesurons : ${s.measurement.join('; ')}. Limites : ${s.limits}` : `${s.name} (${s.short}). ${s.summary} Deliverables: ${s.deliverables.map((d) => d.title).join('; ')}. What we report on: ${s.measurement.join('; ')}. Limits: ${s.limits}`, tags: `${s.short} ${s.keywords.join(' ')} ${s.intent}` });
    const pr = pricingBySlug(s.slug);
    if (pr) out.push(fr
      ? { id: `price-${s.slug}`, title: `Tarifs : ${s.name}`, href: `/services/${s.slug}#pricing`, text: `Tarifs ${s.name} (CAD, taxes en sus, à partir de) : ${pr.tiers.map((t) => `${t.name} ${money(t.price)} ${unitLabel(t.unit)}`).join('; ')}.${pr.care ? ` ${pr.care.name} ${money(pr.care.price)}/mois.` : ''} Options : ${pr.addons.map((a) => `${a.name} ${money(a.price)} ${unitLabel(a.unit)}`).join('; ')}. Le prix final est confirmé dans une proposition écrite. Réservez un appel stratégique à /book.`, tags: `${s.short} ${s.name} prix tarif tarifs coût combien frais mensuel` }
      : { id: `price-${s.slug}`, title: `${s.name} pricing`, href: `/services/${s.slug}#pricing`, text: `${s.name} pricing (CAD, before tax, from): ${pr.tiers.map((t) => `${t.name} ${money(t.price)} ${unitLabel(t.unit)}`).join('; ')}.${pr.care ? ` ${pr.care.name} ${money(pr.care.price)}/month.` : ''} Add-ons: ${pr.addons.map((a) => `${a.name} ${money(a.price)} ${unitLabel(a.unit)}`).join('; ')}. Final price is confirmed in a written proposal. Book a strategy call at /book.`, tags: `${s.short} ${s.name} price pricing cost how much fee monthly` });
    s.faqs.forEach((f, i) => out.push({ id: `svc-${s.slug}-faq${i}`, title: f.q, href: `/services/${s.slug}#faq-${i}`, text: f.a, tags: `${s.short} ${s.name}` }));
  }
  for (const i of industries) out.push({ id: `ind-${i.slug}`, title: i.name, href: `/industries/${i.slug}`, text: `${i.summary} ${fr ? 'Défis :' : 'Challenges:'} ${i.challenges.map((c) => c.title).join('; ')}. ${fr ? 'Approche :' : 'Approach:'} ${i.approach.map((a) => a.title).join('; ')}.`, tags: i.queries.map(q => q.question).join(' ') });
  for (const a of insights) out.push({ id: `ins-${a.slug}`, title: a.title, href: `/insights/${a.slug}`, text: `${a.summary} ${a.sections.map((s) => s.heading + ': ' + s.paragraphs[0]).join(' ')}`.slice(0, 1600), tags: a.kind });
  if (fr) for (const p of plans) out.push({ id: `plan-${p.id}`, title: `Forfait ${p.name}`, href: `/plans#${p.id}`, text: `${p.name} : ${p.for} Comprend : ${p.includes.join('; ')}. Non compris : ${p.notIncluded.join('; ')}. À partir de ${money(p.monthly)}/mois${p.setup ? `, plus ${money(p.setup)} de mise en place (unique)` : ', sans frais de mise en place'} (CAD, taxes en sus; prix final confirmé dans une proposition écrite). Réservez un appel stratégique à /book.`, tags: 'forfait forfaits prix tarif coût comparer plan' });
  else for (const p of plans) out.push({ id: `plan-${p.id}`, title: `${p.name} plan`, href: `/plans#${p.id}`, text: `${p.name}: ${p.for} Includes: ${p.includes.join('; ')}. Not included: ${p.notIncluded.join('; ')}. From ${money(p.monthly)}/month${p.setup ? ` plus ${money(p.setup)} one-time setup` : ', no setup fee'} (CAD, before tax; final price confirmed in a written proposal). Book a strategy call at /book.`, tags: 'plan plans pricing price cost package compare' });
  for (const g of homeFaq) for (const f of g.items) out.push({ id: `faq-${f.q.slice(0, 24)}`, title: f.q, href: '/#faq', text: f.a, tags: g.title });
  if (fr) out.push({ id: 'audit', title: 'Audit de visibilité gratuit', href: '/visibility-audit', text: 'L’audit gratuit effectue des vérifications automatisées sur le HTML de votre page d’accueil, votre fichier robots.txt et votre plan de site XML : disponibilité, HTTPS, redirections, indexabilité, titre et description, titres, données structurées, balises sociales et fichiers d’exploration. Il ne mesure ni les classements ni les mentions par l’IA. Vous recevez une copie des résultats par courriel et pouvez en discuter lors d’un appel gratuit.', tags: 'audit analyser analyse vérifier mon site gratuit examen' });
  else out.push({ id: 'audit', title: 'Free Visibility Audit', href: '/visibility-audit', text: 'The free audit runs automated checks on your homepage HTML, robots.txt and XML sitemap: availability, HTTPS, redirects, indexability, title and description, headings, structured data, social tags and crawl files. It does not measure rankings or AI mentions. You can optionally request a strategist review by email.', tags: 'audit analyze analyse check my website free scan review' });
  for (const p of pages.filter((x) => ['Company', 'Legal'].includes(x.category))) out.push({ id: `page-${p.path}`, title: p.title, href: p.path, text: p.description, tags: p.keywords });
  cache[lang] = out;
  return out;
}

const STOP = new Set('a an the and or of to for in on is are what how do does can i my we our you your with me it be about which that this vs versus le la les un une des de du et ou en au aux est sont quoi que qui comment pour par sur dans mon ma mes nous notre vous votre vos ce cette avec je il elle on se ne pas plus quel quelle quels quelles'.split(' '));
const tokens = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t));

export function retrieve(query: string, k = 5, pagePath?: string, lang: Lang = 'en'): Passage[] {
  const q = tokens(query);
  if (!q.length) return [];
  const scored = passages(lang).map((p) => {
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
