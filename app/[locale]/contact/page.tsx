import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { PageHero } from '@/components/ui/Page';
import { ContactForm, contactLabelsEn, type ContactLabels } from '@/components/forms/ContactForm';
import { pagesFr } from '@/content/ui-pages.fr';
import { pageMeta } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { site } from '@/lib/site';
import * as I from '@/components/icons';

const EN = {
  metaTitle: 'Contact a Search & AI Visibility Strategist', metaDescription: 'Talk to a Rank Sniper HQ strategist about search, local and AI visibility for your business. Replies come by email from a person, in English or French.',
  eyebrow: 'Contact', title: 'Talk to a strategist.', lede: 'Tell us about your business, your market and what you want to be found for. A strategist reads every message and replies personally.',
  expectTitle: 'What happens next', expect: ['A strategist replies by email, usually within two business days.', 'No automated sales sequences. If we are not the right fit, we will say so.', 'Your information is used only to answer your enquiry.'],
  noContactNote: 'Direct phone and email details will be published here once verified. Until then, this form is the fastest way to reach the team.',
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = locale === 'fr' ? pagesFr.contact : EN;
  return pageMeta({ title: t.metaTitle, description: t.metaDescription, path: '/contact', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === 'fr';
  const t = fr ? pagesFr.contact : EN;
  const labels: ContactLabels = fr ? (pagesFr.contact.form as ContactLabels) : contactLabelsEn;
  const hasDirect = site.contact.email || site.contact.phone;
  return (
    <>
      <PageHero short eyebrow={t.eyebrow} title={t.title} lede={t.lede} crumbs={[{ name: fr ? 'Accueil' : 'Home', path: fr ? '/fr' : '/' }, { name: 'Contact', path: fr ? '/fr/contact' : '/contact' }]} />
      <section className="section section--tight">
        <div className="container split" style={{ alignItems: 'start' }}>
          <Suspense fallback={null}><ContactForm labels={labels} locale={locale} /></Suspense>
          <aside className="panel">
            <h2 className="h3" style={{ marginBottom: 14 }}>{t.expectTitle}</h2>
            <ul className="checklist">{t.expect.map((e) => <li key={e}>{e}</li>)}</ul>
            {hasDirect ? (
              <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 10 }}>
                {site.contact.phone && <li><a href={`tel:${site.contact.phone.replace(/[^\d+]/g, '')}`} style={{ display: 'flex', gap: 10 }}><I.Phone width={18} height={18} /> {site.contact.phone}</a></li>}
                {site.contact.email && <li><a href={`mailto:${site.contact.email}`} style={{ display: 'flex', gap: 10 }}><I.Mail width={18} height={18} /> {site.contact.email}</a></li>}
              </ul>
            ) : <p className="small muted ruled">{t.noContactNote}</p>}
          </aside>
        </div>
      </section>
    </>
  );
}
