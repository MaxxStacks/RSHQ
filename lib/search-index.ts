import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { insights } from '@/content/insights';
import { pages } from '@/content/pages';
import { plans } from '@/content/plans';

export interface SearchDoc { href: string; title: string; description: string; category: string; keywords: string; boost: number; featured?: boolean }

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];
  for (const s of services) docs.push({ href: `/services/${s.slug}`, title: s.name, description: s.metaDescription, category: 'Services', keywords: [s.short, s.eyebrow, ...s.keywords, s.intent].join(' '), boost: s.flagship ? 6 : 3, featured: s.flagship && ['seo', 'geo', 'aeo', 'local-seo'].includes(s.slug) });
  for (const i of industries) docs.push({ href: `/industries/${i.slug}`, title: i.name, description: i.metaDescription, category: 'Industries', keywords: [...i.queries.map(q => q.question), i.headline].join(' '), boost: 3, featured: i.slug === 'rv-dealerships' });
  for (const a of insights) docs.push({ href: `/insights/${a.slug}`, title: a.title, description: a.summary, category: 'Insights', keywords: `${a.kind} ${a.sections.map((x) => x.heading).join(' ')}`, boost: 2 });
  for (const p of pages) docs.push({ href: p.path, title: p.title, description: p.description, category: p.category, keywords: p.keywords, boost: p.featured ? 4 : 1, featured: p.featured });
  for (const p of plans) docs.push({ href: `/plans#${p.id}`, title: `${p.name} plan`, description: p.for, category: 'Plans', keywords: `plan package ${p.includes.join(' ')}`, boost: 1 });
  for (const s of services) s.faqs.forEach((f, n) => docs.push({ href: `/services/${s.slug}#faq-${n}`, title: f.q, description: `${s.name} FAQ`, category: 'Answers', keywords: f.a.slice(0, 240), boost: 0 }));
  return docs;
}

