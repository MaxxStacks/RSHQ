import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero, englishOnly } from '@/components/ui/Page';
import { allRoutes } from '@/lib/routes';
import { frenchRoutes } from '@/lib/i18n';
import { pageMeta } from '@/lib/seo';
export const metadata: Metadata = pageMeta({ title: 'Sitemap', description: 'Every page on the Rank Sniper HQ website: services, industries, solutions, insights, tools, company and legal pages, plus French-language pages.', path: '/sitemap' });
export default async function SitemapPage({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  const routes = allRoutes();
  const groups = [...new Set(routes.map((r) => r.group))];
  return (
    <>
      <PageHero short eyebrow="Sitemap" title="Every page, in one place." crumbs={[{ name: 'Home', path: '/' }, { name: 'Sitemap', path: '/sitemap' }]} />
      <section className="section section--tight"><div className="container grid-3">
        {groups.map((g) => <nav key={g} aria-label={g}><h2 className="eyebrow eyebrow--red" style={{ marginBottom: 14 }}>{g}</h2><ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>{routes.filter((r) => r.group === g).map((r) => <li key={r.path}><Link href={r.path}>{r.title}</Link></li>)}</ul></nav>)}
        <nav aria-label="Français" lang="fr"><h2 className="eyebrow eyebrow--red" style={{ marginBottom: 14 }}>Français</h2><ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>{[...frenchRoutes].map((p) => <li key={p}><Link href={`/fr${p === '/' ? '' : p}`} hrefLang="fr-CA">{{ '/': 'Accueil', '/services': 'Services', '/visibility-audit': 'Audit de visibilité', '/contact': 'Contact' }[p] ?? p}</Link></li>)}</ul></nav>
      </div></section>
    </>
  );
}
