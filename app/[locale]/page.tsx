import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Hero } from '@/components/home/Hero';
import { HomeSections } from '@/components/home/Sections';
import { homeEn } from '@/content/home.en';
import { homeFr } from '@/content/home.fr';
import { frAuditLabels } from '@/lib/fr-labels';
import { auditLabelsEn } from '@/components/forms/AuditForm';
import { pageMeta, graph } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { homeFaq } from '@/content/faq';
import { site } from '@/lib/site';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const c = locale === 'fr' ? homeFr : homeEn;
  return { ...pageMeta({ title: c.meta.title, description: c.meta.description, path: '/', locale: locale === 'fr' ? 'fr' : 'en' }), title: { absolute: c.meta.title } };
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = locale === 'fr' ? homeFr : homeEn;
  const faqLd = graph({ '@type': 'WebPage', '@id': `${site.url}${locale === 'fr' ? '/fr' : '/'}#webpage`, url: `${site.url}${locale === 'fr' ? '/fr' : '/'}`, name: c.meta.title, description: c.meta.description, inLanguage: locale === 'fr' ? 'fr-CA' : 'en-CA', isPartOf: { '@id': `${site.url}/#website` }, about: { '@id': `${site.url}/#organization` } },
    ...(locale === 'en' ? [{ '@type': 'FAQPage', mainEntity: homeFaq.flatMap((g) => g.items).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }] : []));
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <Hero copy={c.hero} prefix={locale === 'fr' ? '/fr' : ''} />
      <HomeSections c={c} locale={locale} auditLabels={locale === 'fr' ? frAuditLabels() : auditLabelsEn} />
    </>
  );
}

