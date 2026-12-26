import type { Metadata } from 'next';
import { homeEn } from '@/content/home.en';
import { homeFr } from '@/content/home.fr';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { CtaBand, PageHero } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

const PRINCIPLES_EN = [
  { t: 'No guaranteed placements', b: 'Search engines and AI providers decide what they show. We commit to the quality of the work and the honesty of the reporting, never to a ranking or a mention.' },
  { t: 'Evidence before opinion', b: 'Recommendations come with the observation that supports them: crawl data, Search Console figures, sampled AI answers, or a documented platform guideline.' },
  { t: 'Your assets stay yours', b: 'Content, data, markup and accounts belong to your business. We work through delegated access you can revoke.' },
  { t: 'Within the rules', b: 'No purchased links, fake reviews or undisclosed sponsorships. For regulated professions, work respects advertising rules set by your professional order.' },
  { t: 'Bilingual by design', b: 'English and French visibility are planned together for Canadian markets, with French written for French-speaking customers.' },
  { t: 'Plain-language reporting', b: 'Every figure is labelled with its source and date; anything sampled or illustrative is marked as such.' },
];

const PRINCIPLES_FR = [
  { t: 'Aucun positionnement garanti', b: 'Les moteurs de recherche et les fournisseurs d’IA décident de ce qu’ils affichent. Nous nous engageons envers la qualité du travail et l’honnêteté des rapports, jamais envers un classement ou une mention.' },
  { t: 'Des faits avant les opinions', b: 'Chaque recommandation s’appuie sur l’observation qui la justifie : données d’exploration, chiffres de Search Console, réponses d’IA échantillonnées ou ligne directrice documentée d’une plateforme.' },
  { t: 'Vos actifs restent les vôtres', b: 'Le contenu, les données, le balisage et les comptes appartiennent à votre entreprise. Nous travaillons avec un accès délégué que vous pouvez révoquer.' },
  { t: 'Dans le respect des règles', b: 'Aucun lien acheté, aucun faux avis, aucune commandite non divulguée. Pour les professions réglementées, le travail respecte les règles de publicité de votre ordre professionnel.' },
  { t: 'Bilingue par conception', b: 'La visibilité en anglais et en français est planifiée de pair pour les marchés canadiens, avec un français rédigé pour la clientèle francophone.' },
  { t: 'Des rapports en langage clair', b: 'Chaque chiffre indique sa source et sa date; tout ce qui est échantillonné ou illustratif est identifié comme tel.' },
];
const T = {
  en: { metaTitle: 'About Rank Sniper HQ — Search Intelligence Group', metaDesc: 'Rank Sniper HQ is a Québec-based search intelligence and AI visibility firm. Learn how we work, our methodology and the principles behind every engagement.', eyebrow: 'About Rank Sniper HQ', title: 'Search intelligence, not guesswork.', lede: 'Rank Sniper HQ is a search intelligence and AI visibility firm based in Québec. We help businesses be found in search results, cited in answers and recommended by AI assistants, through technical work, useful content and accurate information across the web.', home: 'Home', about: 'About', mLede: 'Five phases, with approvals before anything changes on your properties and measurement agreed up front.', deliverable: 'Deliverable:', pEyebrow: 'Principles', pTitle: 'What we will and won’t do.' },
  fr: { metaTitle: 'À propos de Rank Sniper HQ', metaDesc: 'Rank Sniper HQ est une firme québécoise d’intelligence de recherche et de visibilité IA. Découvrez notre façon de travailler, notre méthodologie et les principes de chaque mandat.', eyebrow: 'À propos de Rank Sniper HQ', title: 'De l’intelligence de recherche, pas des conjectures.', lede: 'Rank Sniper HQ est une firme d’intelligence de recherche et de visibilité IA établie au Québec. Nous aidons les entreprises à être trouvées dans les résultats de recherche, citées dans les réponses et recommandées par les assistants IA, grâce au travail technique, à du contenu utile et à une information exacte partout sur le Web.', home: 'Accueil', about: 'À propos', mLede: 'Cinq phases, avec des approbations avant toute modification de vos propriétés et une mesure convenue dès le départ.', deliverable: 'Livrable :', pEyebrow: 'Principes', pTitle: 'Ce que nous ferons et ne ferons pas.' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/about', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const fr = locale === 'fr'; const t = T[locale]; const P = fr ? '/fr' : '';
  const home = fr ? homeFr : homeEn; const PRINCIPLES = fr ? PRINCIPLES_FR : PRINCIPLES_EN;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} media="CTA-01" crumbs={[{ name: t.home, path: P || '/' }, { name: t.about, path: `${P}/about` }]} />
      <section className="section" id="methodology" aria-labelledby="m-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">{home.method.eyebrow}</p><h2 className="h2" id="m-t">{home.method.title}</h2><p className="lede">{t.mLede}</p></div>
          <ol className="steps reveal">{home.method.steps.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.b}</p><p className="small" style={{ color: 'var(--titanium)' }}>{t.deliverable} {s.d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section" id="principles" aria-labelledby="p-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">{t.pEyebrow}</p><h2 className="h2" id="p-t">{t.pTitle}</h2></div>
          <div className="grid-3">{PRINCIPLES.map((p) => <article key={p.t} className="card reveal"><I.IcoShield className="card-icon" /><h3>{p.t}</h3><p>{p.b}</p></article>)}</div>
        </div>
      </section>
      <CtaBand locale={locale} title={fr ? 'Voyez où en est votre entreprise aujourd’hui.' : undefined} body={fr ? 'Lancez l’audit de visibilité gratuit pour une vérification factuelle et immédiate de votre page d’accueil, ou parlez de votre marché avec un stratège.' : undefined} />
    </>
  );
}
