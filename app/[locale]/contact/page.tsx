import type { Metadata } from 'next';
import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import './contact.css';
import { ContactForm, contactLabelsEn, type ContactLabels } from '@/components/forms/ContactForm';
import { pagesFr } from '@/content/ui-pages.fr';
import { pageMeta } from '@/lib/seo';
import { isLocale } from '@/lib/i18n';
import { site } from '@/lib/site';
import * as I from '@/components/icons';

const EN = {
  metaTitle: 'Contact a Search & AI Visibility Strategist', metaDescription: 'Talk to a Rank Sniper HQ strategist about search, local and AI visibility for your business. Replies come by email from a person, in English or French.',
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
  const labels: ContactLabels = fr ? (pagesFr.contact.form as ContactLabels) : contactLabelsEn;
  return (
    <section className="contact-stage" aria-labelledby="contact-title">
      <div className="container contact-layout">
        <div className="contact-intro">
          <p className="eyebrow eyebrow--red">Contact</p>
          <h1 id="contact-title">{fr ? 'Parlez à' : 'Talk to a'}<br />{fr ? 'un stratège.' : 'strategist.'}</h1>
          <p>{fr ? 'Où voulez-vous que vos clients vous trouvent? Décrivez votre marché et ce que vous souhaitez améliorer.' : 'Where do you want customers to find you? Tell us which markets you serve and what you want to improve.'}</p>
          <div className="contact-scene" aria-hidden="true" />
          <div className="contact-response">
            <I.Mail width={23} height={23} />
            <p>{fr ? 'Un stratège vous répondra par courriel, généralement dans les deux jours ouvrables.' : 'A strategist will reply by email, usually within two business days.'}</p>
          </div>
          {site.contact.phone && <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, '')}`}>{site.contact.phone}</a>}
          {site.contact.email && <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}
        </div>
        <Suspense fallback={null}><ContactForm labels={labels} locale={locale} /></Suspense>
      </div>
    </section>
  );
}
