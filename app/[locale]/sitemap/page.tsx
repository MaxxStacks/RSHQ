import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { PageHero } from '@/components/ui/Page';
import { pagesL, servicesL, industriesL, insightsL, categoryL } from '@/content/i18n';
import { pageMeta } from '@/lib/seo';

const T = {
  en: { metaTitle: 'Sitemap', metaDesc: 'Every page on the Rank Sniper HQ website: services, industries, solutions, insights, tools, company and legal pages, plus French-language pages.', eyebrow: 'Sitemap', title: 'Every page, in one place.', home: 'Home' },
  fr: { metaTitle: 'Plan du site', metaDesc: 'Toutes les pages du site Web de Rank Sniper HQ : services, industries, solutions, analyses, outils, pages sur l’entreprise et pages juridiques, en français et en anglais.', eyebrow: 'Plan du site', title: 'Toutes les pages, au même endroit.', home: 'Accueil' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/sitemap', locale: locale === 'fr' ? 'fr' : 'en' });
}
export default async function SitemapPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const t = T[locale]; const P = locale === 'fr' ? '/fr' : '';
  const routes = [
    ...pagesL(locale).map((p) => ({ path: p.path, title: p.title, group: categoryL(p.category as string, locale) })),
    ...servicesL(locale).map((s) => ({ path: `/services/${s.slug}`, title: s.name, group: categoryL('Services', locale) })),
    ...industriesL(locale).map((i) => ({ path: `/industries/${i.slug}`, title: i.name, group: categoryL('Industries', locale) })),
    ...insightsL(locale).map((a) => ({ path: `/insights/${a.slug}`, title: a.title, group: categoryL('Insights', locale) })),
  ];
  const groups = [...new Set(routes.map((r) => r.group))];
  return (
    <>
      <PageHero short eyebrow={t.eyebrow} title={t.title} crumbs={[{ name: t.home, path: P || '/' }, { name: t.eyebrow, path: `${P}/sitemap` }]} />
      <section className="section section--tight"><div className="container grid-3">
        {groups.map((g) => <nav key={g} aria-label={g}><h2 className="eyebrow eyebrow--red" style={{ marginBottom: 14 }}>{g}</h2><ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>{routes.filter((r) => r.group === g).map((r) => <li key={r.path}><Link href={r.path}>{r.title}</Link></li>)}</ul></nav>)}
      </div></section>
    </>
  );
}
