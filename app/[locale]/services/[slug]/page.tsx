import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { services } from '@/content/services';
import { serviceL, pricingForL } from '@/content/i18n';
import { isLocale, type Locale } from '@/lib/i18n';
import { CtaBand, JsonLd, PageHero } from '@/components/ui/Page';
import { Media } from '@/components/ui/Media';
import * as I from '@/components/icons';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { ServicePricingSection } from '@/components/ui/Pricing';

export function generateStaticParams() { return ['en', 'fr'].flatMap((locale) => services.map((s) => ({ locale, slug: s.slug }))); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = serviceL(slug, locale);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, locale: locale === 'fr' ? 'fr' : 'en', image: `/media/${s.media.toLowerCase()}/${s.media.toLowerCase()}-1600.webp` });
}

const T = {
  en: { group: { 'search-ai': 'Search & AI Optimization', authority: 'Authority & Visibility', intelligence: 'Intelligence' }, home: 'Home', audit: 'Request a Visibility Audit', see: (s: string) => `See ${s} pricing`, discuss: (s: string) => `Discuss ${s}`, why: 'Why it matters', problems: (s: string) => `The problems ${s} solves.`, deliv: 'Deliverables', receive: 'What you receive.', delivLede: 'Concrete outputs, documented in a change log and reviewed with you before anything goes live on your properties.', process: 'Process', runs: 'How the work runs.', meas: 'Measurement', report: 'What we report on', source: 'Every figure is labelled with its source and date.', limits: 'Honest limits', cant: 'What we can’t promise', faqT: (s: string) => `${s} questions.`, related: 'Related services', explore: 'Explore', cta: (s: string) => `Ready to improve your ${s.toLowerCase() === 'seo' ? 'search' : s} visibility?`, lang: ['English', 'French'] },
  fr: { group: { 'search-ai': 'Recherche et IA', authority: 'Autorité et visibilité', intelligence: 'Veille' }, home: 'Accueil', audit: 'Demander un audit de visibilité', see: (s: string) => `Voir les tarifs ${s}`, discuss: (s: string) => `Discuter de ${s}`, why: 'Pourquoi c’est important', problems: (s: string) => `Les problèmes que règle ${s === 'SEO' ? 'le SEO' : s}.`, deliv: 'Livrables', receive: 'Ce que vous recevez.', delivLede: 'Des livrables concrets, consignés dans un journal des modifications et revus avec vous avant toute mise en ligne sur vos propriétés.', process: 'Processus', runs: 'Le déroulement du travail.', meas: 'Mesure', report: 'Ce que nous mesurons', source: 'Chaque chiffre indique sa source et sa date.', limits: 'Limites honnêtes', cant: 'Ce que nous ne pouvons pas promettre', faqT: (s: string) => `Questions sur ${s}.`, related: 'Services connexes', explore: 'Découvrir', cta: (s: string) => `Prêt à améliorer votre visibilité ${s}?`, lang: ['anglais', 'français'] },
};

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale: lc, slug } = await params;
  if (!isLocale(lc)) notFound();
  const locale: Locale = lc; const fr = locale === 'fr'; const x = T[locale];
  const s = serviceL(slug, locale);
  if (!s) notFound();
  const url = `${site.url}${fr ? '/fr' : ''}/services/${s.slug}`;
  const related = s.related.map((r) => serviceL(r, locale)).filter(Boolean);
  const pr = pricingForL(s.slug, locale);
  const offers = pr?.tiers.map((t) => ({ '@type': 'Offer', name: `${s.name}: ${t.name}`, url: `${url}#pricing`, priceCurrency: 'CAD', price: t.price, priceSpecification: { '@type': 'UnitPriceSpecification', price: t.price, priceCurrency: 'CAD', valueAddedTaxIncluded: false, ...(t.unit === 'month' ? { unitText: 'MONTH', billingDuration: 'P1M' } : {}) }, availability: 'https://schema.org/InStock', seller: { '@id': `${site.url}/#organization` } }));
  const ld = graph(
    { '@type': 'Service', '@id': `${url}#service`, name: s.name, alternateName: s.short, serviceType: s.name, description: s.summary, url, provider: { '@id': `${site.url}/#organization` }, areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })), inLanguage: fr ? 'fr-CA' : 'en-CA', availableLanguage: ['English', 'French'], ...(offers ? { offers } : {}) },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  );
  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={s.eyebrow} title={s.headline} lede={s.summary} media={s.media} crumbs={[{ name: x.home, path: fr ? '/fr' : '/' }, { name: 'Services', path: `${fr ? '/fr' : ''}/services` }, { name: s.name, path: `${fr ? '/fr' : ''}/services/${s.slug}` }]}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 30 }}>
          <Link href="/visibility-audit" className="btn btn-primary">{x.audit} <I.Arrow /></Link>
          <Link href={pr ? '#pricing' : `/contact?topic=service&service=${s.slug}`} className="btn btn-outline">{pr ? x.see(s.short) : x.discuss(s.short)}</Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="problems-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">{x.why}</p><h2 className="h2" id="problems-t">{x.problems(s.short)}</h2></div>
          <div className="grid-3">{s.problems.map((p, i) => <article key={p.title} className="card reveal"><span className="eyebrow eyebrow--red">0{i + 1}</span><h3>{p.title}</h3><p>{p.body}</p></article>)}</div>
        </div>
      </section>

      <section className="section" aria-labelledby="deliv-t" style={{ isolation: 'isolate', ['--scene-scrim' as string]: 'linear-gradient(90deg, rgba(8,8,8,.97), rgba(8,8,8,.88) 55%, rgba(8,8,8,.6))' }}>
        <div className="scene-bg" aria-hidden="true"><Media id={s.media} mobileId={`${s.media}-P`} alt="" sizes="100vw" /></div>
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal" style={{ position: 'sticky', top: 120 }}>
            <p className="eyebrow eyebrow--red">{x.deliv}</p>
            <h2 className="h2" id="deliv-t" style={{ margin: '18px 0 22px' }}>{x.receive}</h2>
            <p className="lede">{x.delivLede}</p>
          </div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 12 }}>
            {s.deliverables.map((d) => <li key={d.title} className="panel reveal" style={{ padding: 22 }}><h3 className="h3" style={{ fontSize: 19, display: 'flex', gap: 10 }}><I.Check width={20} height={20} style={{ color: 'var(--red-text)', flex: 'none', marginTop: 2 }} />{d.title}</h3><p className="muted" style={{ margin: '8px 0 0 30px', fontSize: 15.5 }}>{d.body}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="proc-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">{x.process}</p><h2 className="h2" id="proc-t">{x.runs}</h2></div>
          <ol className="steps reveal" style={{ ['--cols' as string]: s.process.length }}>{s.process.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.body}</p></li>)}</ol>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="meas-t">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="panel panel--accent reveal"><p className="eyebrow eyebrow--red">{x.meas}</p><h2 className="h3" id="meas-t" style={{ margin: '12px 0 8px' }}>{x.report}</h2><ul className="checklist">{s.measurement.map((m) => <li key={m}>{m}</li>)}</ul><p className="small muted" style={{ margin: 0 }}>{x.source}</p></div>
          <div className="panel reveal"><p className="eyebrow">{x.limits}</p><h2 className="h3" style={{ margin: '12px 0 8px' }}>{x.cant}</h2><p className="muted">{s.limits}</p></div>
        </div>
      </section>

      {pr && <ServicePricingSection p={pr} serviceName={s.name} short={s.short} fr={fr} />}

      <section className="section" aria-labelledby="faq-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal"><p className="eyebrow eyebrow--red">FAQ</p><h2 className="h2" id="faq-t" style={{ marginTop: 18 }}>{x.faqT(s.short)}</h2></div>
          <div className="faq">{s.faqs.map((f, i) => <details key={f.q} id={`faq-${i}`}><summary>{f.q}</summary><div className="faq-a"><p>{f.a}</p></div></details>)}</div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="rel-t">
        <div className="container">
          <h2 className="eyebrow" id="rel-t" style={{ marginBottom: 20 }}>{x.related} · {x.group[s.group]}</h2>
          <div className="grid-4">{related.map((r) => r && <Link key={r.slug} href={`/services/${r.slug}`} className="card"><span className="eyebrow eyebrow--red">{r.short}</span><h3>{r.name}</h3><p>{r.metaDescription}</p><span className="card-more">{x.explore} <I.Arrow /></span></Link>)}</div>
        </div>
      </section>
      <CtaBand locale={locale} title={x.cta(s.short)} />
    </>
  );
}
