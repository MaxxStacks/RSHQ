import { servicesL, industriesL, insightsL, pagesL, plansL, categoryL } from '@/content/i18n';

export interface SearchDoc { href: string; title: string; description: string; category: string; keywords: string; boost: number; featured?: boolean }

export function buildSearchIndex(lang: 'en' | 'fr' = 'en'): SearchDoc[] {
  const fr = lang === 'fr';
  const services = servicesL(lang), industries = industriesL(lang), insights = insightsL(lang), pages = pagesL(lang), plans = plansL(lang);
  const C = (c: string) => categoryL(c, lang);
  const docs: SearchDoc[] = [];
  for (const s of services) docs.push({ href: `/services/${s.slug}`, title: s.name, description: s.metaDescription, category: C('Services'), keywords: [s.short, s.eyebrow, ...s.keywords, s.intent].join(' '), boost: s.flagship ? 6 : 3, featured: s.flagship && ['seo', 'geo', 'aeo', 'local-seo'].includes(s.slug) });
  for (const i of industries) docs.push({ href: `/industries/${i.slug}`, title: i.name, description: i.metaDescription, category: C('Industries'), keywords: [...i.queries.map(q => q.question), i.headline].join(' '), boost: 3, featured: i.slug === 'rv-dealerships' });
  for (const a of insights) docs.push({ href: `/insights/${a.slug}`, title: a.title, description: a.summary, category: C('Insights'), keywords: `${a.kind} ${a.sections.map((x) => x.heading).join(' ')}`, boost: 2 });
  for (const p of pages) docs.push({ href: p.path, title: p.title, description: p.description, category: C(p.category), keywords: p.keywords, boost: p.featured ? 4 : 1, featured: p.featured });
  for (const p of plans) docs.push({ href: `/plans#${p.id}`, title: fr ? `Forfait ${p.name}` : `${p.name} plan`, description: p.for, category: fr ? 'Forfaits' : 'Plans', keywords: `${fr ? 'forfait' : 'plan package'} ${p.includes.join(' ')}`, boost: 1 });
  for (const s of services) s.faqs.forEach((f, n) => docs.push({ href: `/services/${s.slug}#faq-${n}`, title: f.q, description: fr ? `FAQ : ${s.name}` : `${s.name} FAQ`, category: fr ? 'Réponses' : 'Answers', keywords: f.a.slice(0, 240), boost: 0 }));
  return docs;
}

