import type { Metadata } from 'next';
import { Suspense } from 'react';
import '../contact/contact.css';
import { BookingForm, type InterestOption, type InterestLookup } from '@/components/forms/BookingForm';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { plansL, startersL, servicesL, pricingForL, moneyL } from '@/content/i18n';
import { services } from '@/content/services';
import { plans } from '@/content/plans';
import { pricing } from '@/content/pricing';
import { starters } from '@/content/starters';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import * as I from '@/components/icons';

const T = {
  en: {
    metaTitle: 'Book a Free Strategy Call', metaDesc: 'Book a free 30-minute strategy call about search, local and AI visibility. A strategist reviews your market and sends a written proposal within two business days.',
    eyebrow: 'Free strategy call · 30 minutes', intro: 'We look at how your business appears in search, maps and AI answers, compare you with the competitors you name, and recommend a scope. No obligation, and no passwords needed.',
    l1: 'Before the call:', l1b: ' we review your website and listings.', l2: 'On the call:', l2b: ' your market, competitors, goals and budget.', l3: 'Within 2 business days:', l3b: ' a written proposal with line-by-line pricing.',
    resp: 'A strategist confirms your time by email, usually within one business day.', iframe: 'Choose a time for your strategy call',
    plan: 'plan', plans: 'Plans', starters: 'Starter packages', services: 'Services', oneTime: 'one-time',
  },
  fr: {
    metaTitle: 'Réserver un appel stratégique gratuit', metaDesc: 'Réservez un appel stratégique gratuit de 30 minutes sur la visibilité en recherche, locale et IA. Un stratège étudie votre marché et vous envoie une proposition écrite en deux jours ouvrables.',
    eyebrow: 'Appel stratégique gratuit · 30 minutes', intro: 'Nous examinons la façon dont votre entreprise apparaît dans les recherches, les cartes et les réponses IA, nous vous comparons aux concurrents que vous nommez et nous recommandons un mandat. Sans obligation, et aucun mot de passe n’est requis.',
    l1: 'Avant l’appel :', l1b: ' nous examinons votre site Web et vos fiches.', l2: 'Pendant l’appel :', l2b: ' votre marché, vos concurrents, vos objectifs et votre budget.', l3: 'En moins de 2 jours ouvrables :', l3b: ' une proposition écrite avec des prix détaillés ligne par ligne.',
    resp: 'Un stratège confirme votre rendez-vous par courriel, habituellement en moins d’un jour ouvrable.', iframe: 'Choisissez un moment pour votre appel stratégique',
    plan: 'plan', plans: 'Plans', starters: 'Forfaits de départ', services: 'Services', oneTime: 'unique',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/book', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function Book({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound();
  const t = T[locale]; const fr = locale === 'fr';
  const plansX = plansL(locale), startersX = startersL(locale), servicesX = servicesL(locale);
  const starterVal = (s: { name: string; price: number }) => `${s.name} ($${s.price.toLocaleString('en-CA')})`;
  const options: InterestOption[] = [
    ...plans.map((p) => ({ value: `${p.name} plan`, label: fr ? `${plansX.find((x) => x.id === p.id)?.name ?? p.name}` : `${p.name} plan`, group: t.plans })),
    ...starters.map((s) => { const x = startersX.find((y) => y.id === s.id) ?? s; return { value: starterVal(s), label: fr ? `${x.name} (${moneyL(x.price, locale)}, ${t.oneTime})` : `${s.name} ($${s.price.toLocaleString('en-CA')} one-time)`, group: t.starters }; }),
    ...services.map((s) => ({ value: s.name, label: fr ? (servicesX.find((x) => x.slug === s.slug)?.name ?? s.name) : s.name, group: t.services })),
  ];
  const lookup: InterestLookup = {
    plans: Object.fromEntries([...plans.map((p) => [p.id, `${p.name} plan`]), ...starters.map((s) => [s.id, starterVal(s)])]),
    services: Object.fromEntries(services.map((s) => {
      const tiersEn = pricing.find((x) => x.slug === s.slug)?.tiers ?? [];
      const tiersL = pricingForL(s.slug, locale)?.tiers ?? tiersEn;
      return [s.slug, { name: s.name, label: servicesX.find((x) => x.slug === s.slug)?.name ?? s.name, tiers: Object.fromEntries(tiersEn.map((tt) => [tt.id, tiersL.find((u) => u.id === tt.id)?.name ?? tt.name])) }];
    })),
  };
  return (
    <section className="contact-stage" aria-labelledby="book-title">
      <div className="container contact-layout">
        <div className="contact-intro">
          <p className="eyebrow eyebrow--red">{t.eyebrow}</p>
          <h1 id="book-title">{fr ? <>Réserver un<br />appel stratégique.</> : <>Book a<br />strategy call.</>}</h1>
          <p>{t.intro}</p>
          <ul className="checklist" style={{ marginTop: 22, maxWidth: '49ch' }}>
            <li><strong>{t.l1}</strong>{t.l1b}</li>
            <li><strong>{t.l2}</strong>{t.l2b}</li>
            <li><strong>{t.l3}</strong>{t.l3b}</li>
          </ul>
          <div className="contact-scene" aria-hidden="true" />
          <div className="contact-response">
            <I.Mail width={23} height={23} />
            <p>{t.resp}</p>
          </div>
          {site.contact.phone && <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, '')}`}>{site.contact.phone}</a>}
          {site.contact.email && <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}
        </div>
        <div>
          {site.bookingUrl && (
            <div className="panel" style={{ padding: 0, overflow: 'hidden', marginBottom: 28 }}>
              <iframe src={site.bookingUrl} title={t.iframe} loading="lazy" style={{ width: '100%', height: 640, border: 0, display: 'block' }} />
            </div>
          )}
          <Suspense fallback={null}><BookingForm options={options} lookup={lookup} locale={locale} /></Suspense>
        </div>
      </div>
    </section>
  );
}
