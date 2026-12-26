import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { services } from '@/content/services';
import { pagesFr } from '@/content/ui-pages.fr';
import { CtaBand, PageHero } from '@/components/ui/Page';
import { Media } from '@/components/ui/Media';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { startingPrice } from '@/content/pricing';
import { pricingForL } from '@/content/i18n';
import { FromPrice } from '@/components/ui/Pricing';

const EN = {
  metaTitle: 'Search, AI & Local Visibility Services', metaDescription: 'SEO, GEO, AEO, AIO, schema, citations, local SEO, authority and intelligence services from Rank Sniper HQ, planned as one accountable programme.',
  eyebrow: 'Our services', title: 'A complete visibility ecosystem.', lede: 'Integrated search, AI and digital authority services that help your business be found, cited and recommended. Each service has a defined scope and deliverables, and none of them promises a ranking: we commit to the quality of the work and the transparency of the reporting.',
  groups: { 'search-ai': 'Search & AI Optimization', authority: 'Authority & Visibility', intelligence: 'Intelligence' },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === 'fr' ? pagesFr.services : EN;
  return pageMeta({ title: t.metaTitle, description: t.metaDescription, path: '/services', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === 'fr';
  const t = fr ? pagesFr.services : EN;
  const blurbs = pagesFr.services.serviceBlurbs as Record<string, { name: string; blurb: string }>;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} media="ECO-01" crumbs={[{ name: fr ? 'Accueil' : 'Home', path: fr ? '/fr' : '/' }, { name: 'Services', path: fr ? '/fr/services' : '/services' }]} />
      {(['search-ai', 'authority', 'intelligence'] as const).map((g) => (
        <section key={g} className="section section--tight" aria-labelledby={`g-${g}`}>
          <div className="container">
            <h2 className="h2 reveal" id={`g-${g}`} style={{ marginBottom: 34 }}>{t.groups[g]}</h2>
            <div className="grid-3">
              {services.filter((s) => s.group === g).map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} className="card reveal" style={{ padding: 0, overflow: 'hidden' }}>
                  <div className="figure-frame" style={{ aspectRatio: '16/7', border: 0 }}><Media id={s.media} alt="" sizes="(max-width: 900px) 100vw, 33vw" /></div>
                  <div style={{ padding: 24, display: 'grid', gap: 10 }}>
                    <span className="eyebrow eyebrow--red">{s.short}{s.flagship ? (fr ? ' · Phare' : ' · Flagship') : ''}</span>
                    <h3>{fr ? blurbs[s.slug]?.name ?? s.name : s.name}</h3>
                    <p>{fr ? blurbs[s.slug]?.blurb ?? s.summary : s.summary}</p>
                    {(() => { const pr = pricingForL(s.slug, locale); return pr ? <FromPrice {...startingPrice(pr)} fr={fr} /> : null; })()}
                    <span className="card-more">{fr ? 'Découvrir' : 'Explore'} <I.Arrow /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}
      <CtaBand locale={locale} title={fr ? 'Voyez où se situe votre entreprise.' : undefined} body={fr ? 'Lancez l’audit de visibilité gratuit pour une vérification factuelle de votre page d’accueil, ou parlez à un stratège de votre marché.' : undefined} />
    </>
  );
}
