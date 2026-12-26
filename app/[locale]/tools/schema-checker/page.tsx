import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/ui/Page';
import { SchemaChecker } from '@/components/tools/SchemaChecker';
import { pageMeta } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';

const T = {
  en: { metaTitle: 'JSON-LD Syntax Checker', metaDesc: 'Check JSON-LD structured data for syntax errors, missing @context or @type and common omissions. Free, runs in your browser, nothing is uploaded.', eyebrow: 'Tool · Structured data', title: 'JSON-LD syntax checker.', lede: 'Catch syntax errors and common structural omissions before you publish structured data.', home: 'Home', tools: 'Tools', crumb: 'JSON-LD Syntax Checker' },
  fr: { metaTitle: 'Vérificateur de syntaxe JSON-LD', metaDesc: 'Vérifiez la syntaxe de vos données structurées JSON-LD, l’absence de @context ou de @type et les omissions courantes. Gratuit, fonctionne dans votre navigateur, rien n’est téléversé.', eyebrow: 'Outil · Données structurées', title: 'Vérificateur de syntaxe JSON-LD.', lede: 'Repérez les erreurs de syntaxe et les omissions structurelles courantes avant de publier vos données structurées.', home: 'Accueil', tools: 'Outils', crumb: 'Vérificateur de syntaxe JSON-LD' },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/tools/schema-checker', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const fr = locale === 'fr';
  const t = T[locale]; const P = fr ? '/fr' : '';
  return (<><PageHero short eyebrow={t.eyebrow} title={t.title} lede={t.lede} crumbs={[{ name: t.home, path: P || '/' }, { name: t.tools, path: `${P}/tools` }, { name: t.crumb, path: `${P}/tools/schema-checker` }]} /><section className="section section--tight"><div className="container"><SchemaChecker locale={locale} /></div></section></>);
}
