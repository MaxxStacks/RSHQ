import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero, JsonLd } from '@/components/ui/Page';
import { AuditForm, auditLabelsEn } from '@/components/forms/AuditForm';
import { pagesFr } from '@/content/ui-pages.fr';
import { homeEn } from '@/content/home.en';
import { frAuditLabels } from '@/lib/fr-labels';
import { graph, pageMeta } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { site } from '@/lib/site';

const EN = {
  metaTitle: 'Free Website Visibility Audit', metaDescription: 'Run a free, automated visibility audit of your homepage, robots.txt and XML sitemap, with an optional strategist review of your search, local and AI presence.',
  eyebrow: 'Free visibility audit', title: homeEn.audit.title, lede: homeEn.audit.body, assessedTitle: 'What the automated audit checks', assessed: homeEn.audit.assessed, notAssessed: homeEn.audit.notAssessed,
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === 'fr' ? pagesFr.audit : EN;
  return pageMeta({ title: t.metaTitle, description: t.metaDescription, path: '/visibility-audit', locale: locale === 'fr' ? 'fr' : 'en', image: '/media/platform-01/platform-01-1600.webp' });
}

export default async function AuditPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === 'fr';
  const t = fr ? pagesFr.audit : EN;
  return (
    <>
      <JsonLd data={graph({ '@type': 'WebApplication', name: fr ? 'Audit de visibilité Rank Sniper HQ' : 'Rank Sniper HQ Visibility Audit', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', isAccessibleForFree: true, url: `${site.url}${fr ? '/fr' : ''}/visibility-audit`, provider: { '@id': `${site.url}/#organization` } })} />
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} media="PLATFORM-01" crumbs={[{ name: fr ? 'Accueil' : 'Home', path: fr ? '/fr' : '/' }, { name: t.eyebrow, path: `${fr ? '/fr' : ''}/visibility-audit` }]} />
      <section className="section section--tight" id="run">
        <div className="container split" style={{ alignItems: 'start' }}>
          <AuditForm labels={fr ? frAuditLabels() : auditLabelsEn} locale={locale} />
          <aside className="panel">
            <h2 className="h3" style={{ marginBottom: 12 }}>{t.assessedTitle}</h2>
            <ul className="checklist">{t.assessed.map((a) => <li key={a}>{a}</li>)}</ul>
            <p className="small muted ruled">{t.notAssessed}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
