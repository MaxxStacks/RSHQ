import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { industriesL } from '@/content/i18n';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { CtaBand, PageHero } from '@/components/ui/Page';
import { Media } from '@/components/ui/Media';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

const T = {
  en: { title: 'Industries We Serve', desc: 'Search and AI visibility programmes for RV and automotive dealers, home services, healthcare, legal and professional firms, and manufacturers.', eyebrow: 'Industry solutions', h1: 'Visibility shaped by your industry.', lede: 'Each vertical has its own buying journey, regulations and discovery channels. These programmes start from how your customers actually search, compare and decide.', home: 'Home', ind: 'Industries', see: 'See the approach', ctaT: 'Don’t see your industry?', ctaB: 'The same methodology applies to most local and regional businesses. Tell us about your market and we will be candid about fit.' },
  fr: { title: 'Secteurs desservis', desc: 'Des programmes de visibilité en recherche et en IA pour les concessionnaires de VR et d’automobiles, les services résidentiels, la santé, le juridique et le manufacturier.', eyebrow: 'Solutions sectorielles', h1: 'Une visibilité adaptée à votre secteur.', lede: 'Chaque secteur a son propre parcours d’achat, ses règles et ses canaux de découverte. Ces programmes partent de la façon dont vos clients cherchent, comparent et décident réellement.', home: 'Accueil', ind: 'Secteurs', see: 'Voir l’approche', ctaT: 'Votre secteur n’est pas dans la liste?', ctaB: 'La même méthode s’applique à la plupart des entreprises locales et régionales. Parlez-nous de votre marché : nous vous dirons franchement si nous sommes le bon choix.' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.title, description: t.desc, path: '/industries', locale: locale === 'fr' ? 'fr' : 'en' });
}
const ICONS = [I.IcoRV, I.IcoCar, I.IcoHome, I.IcoHealth, I.IcoLegal, I.IcoFactory];

export default async function Industries({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = T[locale]; const fr = locale === 'fr';
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.h1} lede={t.lede} media="LOCAL-01" crumbs={[{ name: t.home, path: fr ? '/fr' : '/' }, { name: t.ind, path: `${fr ? '/fr' : ''}/industries` }]} />
      <section className="section" aria-label={t.ind}>
        <div className="container grid-2">
          {industriesL(locale).map((ind, k) => { const Icon = ICONS[k] ?? I.IcoBuilding; return (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="card reveal" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="figure-frame" style={{ aspectRatio: '16/7', border: 0 }}><Media id={ind.media} alt="" sizes="(max-width: 640px) 100vw, 50vw" /></div>
              <div style={{ padding: 28, display: 'grid', gap: 12 }}>
                <Icon className="card-icon" /><h2 className="h3">{ind.name}</h2><p>{ind.summary}</p>
                <ul className="checklist small" style={{ margin: '4px 0' }}>{ind.challenges.slice(0, 3).map((c) => <li key={c.title}>{c.title}</li>)}</ul>
                <span className="card-more">{t.see} <I.Arrow /></span>
              </div>
            </Link>
          ); })}
        </div>
      </section>
      <CtaBand locale={locale} title={t.ctaT} body={t.ctaB} />
    </>
  );
}
