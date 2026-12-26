import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { industries } from '@/content/industries';
import { industryL, serviceL, starterForIndustryL, moneyL } from '@/content/i18n';
import { isLocale } from '@/lib/i18n';
import { CtaBand, JsonLd, PageHero } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export function generateStaticParams() { return ['en', 'fr'].flatMap((locale) => industries.map((i) => ({ locale, slug: i.slug }))); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const i = industryL(slug, locale);
  return i ? pageMeta({ title: i.metaTitle, description: i.metaDescription, path: `/industries/${i.slug}`, locale: locale === 'fr' ? 'fr' : 'en' }) : {};
}
const T = {
  en: { eyebrow: 'Industry solutions', home: 'Home', ind: 'Industries', audit: 'Request a Visibility Audit', see: (n: string) => `See the ${n}`, challenge: 'The challenge', overlooked: (n: string) => `How ${n.toLowerCase()} get overlooked.`, real: 'Real questions', ask: 'What your customers ask search and AI.', askLede: 'Examples of the questions we research and build content around. Your programme starts with your own market’s data.', explore: 'Explore', approach: 'Our approach', what: 'What we do about it.', relevant: 'Relevant services', starter: 'Starter package · fixed price', starterLede: 'A one-time package with a fixed scope, so you can start small and see the work before committing to a plan.', oneTime: 'one-time', note: 'CAD, before tax. Scope confirmed on a short call. No guaranteed rankings or placements.', book: 'Book a call about this package', compare: 'Compare monthly plans', common: 'Common questions.', cta: (n: string) => `Visibility built for ${n.toLowerCase()}.` },
  fr: { eyebrow: 'Solutions sectorielles', home: 'Accueil', ind: 'Secteurs', audit: 'Demander un audit de visibilité', see: (n: string) => `Voir le forfait ${n}`, challenge: 'Le défi', overlooked: (n: string) => `Pourquoi le secteur « ${n} » passe inaperçu.`, real: 'Vraies questions', ask: 'Ce que vos clients demandent aux moteurs de recherche et à l’IA.', askLede: 'Des exemples de questions que nous analysons et autour desquelles nous bâtissons du contenu. Votre programme part des données de votre propre marché.', explore: 'Découvrir', approach: 'Notre approche', what: 'Ce que nous faisons.', relevant: 'Services pertinents', starter: 'Forfait de départ · prix fixe', starterLede: 'Un forfait unique à portée fixe, pour commencer petit et voir le travail avant de vous engager dans un forfait mensuel.', oneTime: 'unique', note: 'En dollars canadiens, taxes en sus. Portée confirmée lors d’un court appel. Aucun classement ni aucun positionnement garanti.', book: 'Réserver un appel au sujet de ce forfait', compare: 'Comparer les forfaits mensuels', common: 'Questions fréquentes.', cta: (n: string) => `Une visibilité pensée pour le secteur « ${n} ».` },
};

export default async function IndustryPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === 'fr'; const t = T[locale]; const P = fr ? '/fr' : '';
  const ind = industryL(slug, locale);
  if (!ind) notFound();
  const serviceBySlug = (x: string) => serviceL(x, locale);
  const url = `${site.url}${P}/industries/${ind.slug}`;
  const st = starterForIndustryL(ind.slug, locale);
  return (
    <>
      <JsonLd data={graph({ '@type': 'WebPage', '@id': `${url}#webpage`, url, name: ind.metaTitle, description: ind.metaDescription, about: { '@type': 'Thing', name: ind.name }, publisher: { '@id': `${site.url}/#organization` }, ...(st ? { offers: { '@type': 'Offer', name: st.name, description: st.summary, url: `${url}#starter`, price: st.price, priceCurrency: 'CAD', priceSpecification: { '@type': 'PriceSpecification', price: st.price, priceCurrency: 'CAD', valueAddedTaxIncluded: false }, seller: { '@id': `${site.url}/#organization` } } } : {}) }, { '@type': 'FAQPage', mainEntity: ind.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })} />
      <PageHero eyebrow={`${t.eyebrow} · ${ind.name}`} title={ind.headline} lede={ind.summary} media={ind.media} crumbs={[{ name: t.home, path: P || '/' }, { name: t.ind, path: `${P}/industries` }, { name: ind.name, path: `${P}/industries/${ind.slug}` }]}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 30 }}><Link href="/visibility-audit" className="btn btn-primary">{t.audit} <I.Arrow /></Link>{st && <Link href="#starter" className="btn btn-outline">{t.see(st.name)}</Link>}</div>
      </PageHero>
      <section className="section" aria-labelledby="ch-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">{t.challenge}</p><h2 className="h2" id="ch-t">{t.overlooked(ind.name)}</h2></div>
          <div className="grid-2">{ind.challenges.map((c) => <article key={c.title} className="card reveal"><h3>{c.title}</h3><p>{c.body}</p></article>)}</div>
        </div>
      </section>
      <section className="section" aria-labelledby="q-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal"><p className="eyebrow eyebrow--red">{t.real}</p><h2 className="h2" id="q-t" style={{ margin: '18px 0 22px' }}>{t.ask}</h2><p className="lede">{t.askLede}</p></div>
          <div className="faq query-guide reveal">
            {ind.queries.map(({ question, guide, service }) => (
              <details key={question}>
                <summary>{question}</summary>
                <div className="faq-a">
                  <p>{guide}</p>
                  <Link href={`/services/${service}`}>{t.explore} : {serviceBySlug(service)?.name} →</Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="ap-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">{t.approach}</p><h2 className="h2" id="ap-t">{t.what}</h2></div>
          <ol className="steps reveal" style={{ ['--cols' as string]: ind.approach.length }}>{ind.approach.map((a) => <li key={a.title}><h3>{a.title}</h3><p>{a.body}</p></li>)}</ol>
          <h3 className="eyebrow" style={{ margin: '48px 0 16px' }}>{t.relevant}</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{ind.services.map((s) => { const sv = serviceBySlug(s); return sv && <Link key={s} href={`/services/${s}`} className="btn btn-outline btn-sm">{sv.name}</Link>; })}</div>
        </div>
      </section>
      {st && (
        <section className="section section--tight" id="starter" aria-labelledby="st-t">
          <div className="container split" style={{ alignItems: 'start' }}>
            <div className="reveal">
              <p className="eyebrow eyebrow--red">{t.starter}</p>
              <h2 className="h2" id="st-t" style={{ margin: '18px 0 22px' }}>{st.name}.</h2>
              <p className="lede">{st.summary} {t.starterLede}</p>
            </div>
            <div className="panel panel--accent reveal">
              <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: 0 }}>{moneyL(st.price, locale)}<span className="small muted"> {t.oneTime}</span></p>
              <ul className="checklist" style={{ margin: '16px 0' }}>{st.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="small muted">{t.note}</p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 8 }}>
                <Link href={`/book?plan=${st.id}`} className="btn btn-primary btn-sm">{t.book} <I.Arrow /></Link>
                <Link href="/plans" className="btn btn-outline btn-sm">{t.compare}</Link>
              </div>
            </div>
          </div>
        </section>
      )}
      <section className="section" aria-labelledby="ifaq-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div><p className="eyebrow eyebrow--red">FAQ</p><h2 className="h2" id="ifaq-t" style={{ marginTop: 18 }}>{t.common}</h2></div>
          <div className="faq">{ind.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><div className="faq-a"><p>{f.a}</p></div></details>)}</div>
        </div>
      </section>
      <CtaBand locale={locale} title={t.cta(ind.name)} />
    </>
  );
}
