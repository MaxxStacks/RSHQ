import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { insightsL, kindL } from '@/content/i18n';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { CtaBand, PageHero } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

const T = {
  en: { title: 'Insights & Guides on Search and AI Visibility', desc: 'Practical, sourced guides on SEO, GEO, AEO, structured data, citations and bilingual search in Canada, written by Rank Sniper HQ strategists.', eyebrow: 'Intelligence centre', h1: 'Insights and guides.', lede: 'Practical explanations of how search and AI discovery work, what is known, what isn’t, and what to do about it. No invented statistics and no case studies we can’t verify.', home: 'Home', ins: 'Insights', articles: 'Articles', min: 'min read', read: (k: string) => `Read the ${k.toLowerCase()}`, date: 'en-CA' },
  fr: { title: 'Analyses et guides sur la visibilité en recherche et en IA', desc: 'Des guides pratiques et sourcés sur le SEO, le GEO, l’AEO, les données structurées, les citations et la recherche bilingue au Canada, par les stratèges de Rank Sniper HQ.', eyebrow: 'Centre d’analyse', h1: 'Analyses et guides.', lede: 'Des explications concrètes sur le fonctionnement de la recherche et de la découverte par l’IA : ce qui est connu, ce qui ne l’est pas et quoi faire. Aucune statistique inventée, aucune étude de cas invérifiable.', home: 'Accueil', ins: 'Analyses', articles: 'Articles', min: 'min de lecture', read: (_k: string) => 'Lire l’article', date: 'fr-CA' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.title, description: t.desc, path: '/insights', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function Insights({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = T[locale]; const fr = locale === 'fr';
  const sorted = [...insightsL(locale)].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.h1} lede={t.lede} crumbs={[{ name: t.home, path: fr ? '/fr' : '/' }, { name: t.ins, path: `${fr ? '/fr' : ''}/insights` }]} />
      <section className="section section--tight" aria-label={t.articles}>
        <div className="container grid-2">
          {sorted.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="card reveal" style={{ padding: 32 }}>
              <span className="eyebrow eyebrow--red">{kindL(a.kind, locale)} · {a.readingMinutes} {t.min} · <time dateTime={a.published}>{new Date(a.published + 'T12:00:00').toLocaleDateString(t.date, { month: 'long', day: 'numeric', year: 'numeric' })}</time></span>
              <h2 className="h3" style={{ fontSize: 24 }}>{a.title}</h2>
              <p>{a.summary}</p>
              <span className="card-more">{t.read(a.kind)} <I.Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
