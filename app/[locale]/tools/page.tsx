import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from '@/components/ui/LocaleLink';
import { CtaBand, PageHero } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';

const T = {
  en: {
    metaTitle: 'Free Search & AI Visibility Tools', metaDesc: 'Free tools from Rank Sniper HQ: an automated visibility audit, a JSON-LD syntax checker and a title and meta description checker with snippet preview.',
    eyebrow: 'Tools', title: 'Free tools, honestly labelled.', lede: 'Small utilities we use ourselves. Each one says exactly what it checks and what it can’t tell you.', home: 'Home', open: 'Open tool',
    tools: [
      { title: 'Visibility Audit', body: 'Automated checks of your homepage, robots.txt and XML sitemap: indexability, titles, headings, structured data and crawl files.', tag: 'Server check' },
      { title: 'JSON-LD Syntax Checker', body: 'Paste structured data to check JSON syntax, @context, @type and common omissions. Runs in your browser.', tag: 'In-browser' },
      { title: 'Title & Description Checker', body: 'Draft title tags and meta descriptions with length guidance and an approximate snippet preview.', tag: 'In-browser' },
    ],
    ctaTitle: undefined as string | undefined, ctaBody: undefined as string | undefined,
  },
  fr: {
    metaTitle: 'Outils gratuits de visibilité en recherche et IA', metaDesc: 'Outils gratuits de Rank Sniper HQ : un audit de visibilité automatisé, un vérificateur de syntaxe JSON-LD et un vérificateur de titre et de méta-description avec aperçu de l’extrait.',
    eyebrow: 'Outils', title: 'Des outils gratuits, présentés honnêtement.', lede: 'De petits utilitaires que nous utilisons nous-mêmes. Chacun indique exactement ce qu’il vérifie et ce qu’il ne peut pas vous dire.', home: 'Accueil', open: 'Ouvrir l’outil',
    tools: [
      { title: 'Audit de visibilité', body: 'Vérifications automatisées de votre page d’accueil, de votre fichier robots.txt et de votre plan du site XML : indexabilité, titres, intertitres, données structurées et fichiers d’exploration.', tag: 'Vérification serveur' },
      { title: 'Vérificateur de syntaxe JSON-LD', body: 'Collez vos données structurées pour vérifier la syntaxe JSON, @context, @type et les omissions courantes. Fonctionne dans votre navigateur.', tag: 'Dans le navigateur' },
      { title: 'Vérificateur de titre et de description', body: 'Rédigez vos balises de titre et méta-descriptions avec des repères de longueur et un aperçu approximatif de l’extrait.', tag: 'Dans le navigateur' },
    ],
    ctaTitle: 'Voyez où en est votre entreprise aujourd’hui.', ctaBody: 'Lancez l’audit de visibilité gratuit pour une vérification factuelle et immédiate de votre page d’accueil, ou parlez de votre marché à un stratège.',
  },
};
const META = [
  { href: '/visibility-audit', Icon: I.IcoRadar },
  { href: '/tools/schema-checker', Icon: I.IcoSchema },
  { href: '/tools/snippet-checker', Icon: I.IcoContent },
];

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/tools', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function Tools({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const fr = locale === 'fr';
  const t = T[locale]; const P = fr ? '/fr' : '';
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} media="PLATFORM-01" crumbs={[{ name: t.home, path: P || '/' }, { name: t.eyebrow, path: `${P}/tools` }]} />
      <section className="section section--tight"><div className="container grid-3">{META.map((m, i) => { const x = t.tools[i]; return <Link key={m.href} href={m.href} className="card reveal"><m.Icon className="card-icon" /><span className="eyebrow eyebrow--red">{x.tag}</span><h2 className="h3">{x.title}</h2><p>{x.body}</p><span className="card-more">{t.open} <I.Arrow /></span></Link>; })}</div></section>
      <CtaBand locale={locale} title={t.ctaTitle} body={t.ctaBody} />
    </>
  );
}
