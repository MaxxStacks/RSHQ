import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/ui/Page';
import { SnippetChecker } from '@/components/tools/SnippetChecker';
import { pageMeta } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';

const T = {
  en: { metaTitle: 'Title Tag & Meta Description Checker', metaDesc: 'Draft title tags and meta descriptions with practical length guidance and an approximate search snippet preview. Free and runs entirely in your browser.', eyebrow: 'Tool · On-page', title: 'Title & description checker.', lede: 'Write snippets that are specific, accurate and likely to display in full.', home: 'Home', tools: 'Tools', crumb: 'Title & Description Checker' },
  fr: { metaTitle: 'Vérificateur de balise de titre et méta-description', metaDesc: 'Rédigez vos balises de titre et méta-descriptions avec des repères de longueur pratiques et un aperçu approximatif de l’extrait. Gratuit, entièrement dans votre navigateur.', eyebrow: 'Outil · Sur la page', title: 'Vérificateur de titre et de description.', lede: 'Rédigez des extraits précis, justes et susceptibles de s’afficher en entier.', home: 'Accueil', tools: 'Outils', crumb: 'Vérificateur de titre et de description' },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/tools/snippet-checker', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const fr = locale === 'fr';
  const t = T[locale]; const P = fr ? '/fr' : '';
  return (<><PageHero short eyebrow={t.eyebrow} title={t.title} lede={t.lede} crumbs={[{ name: t.home, path: P || '/' }, { name: t.tools, path: `${P}/tools` }, { name: t.crumb, path: `${P}/tools/snippet-checker` }]} /><section className="section section--tight"><div className="container"><SnippetChecker locale={locale} /></div></section></>);
}
