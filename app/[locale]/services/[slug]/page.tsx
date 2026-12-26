import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { services, serviceBySlug } from '@/content/services';
import { CtaBand, JsonLd, PageHero, englishOnly } from '@/components/ui/Page';
import { Media } from '@/components/ui/Media';
import * as I from '@/components/icons';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { pricingBySlug } from '@/content/pricing';
import { ServicePricingSection } from '@/components/ui/Pricing';

export function generateStaticParams() { return services.map((s) => ({ locale: 'en', slug: s.slug })); }
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMeta({ title: s.metaTitle, description: s.metaDescription, path: `/services/${s.slug}`, image: `/media/${s.media.toLowerCase()}/${s.media.toLowerCase()}-1600.webp` });
}

const GROUP = { 'search-ai': 'Search & AI Optimization', authority: 'Authority & Visibility', intelligence: 'Intelligence' };

export default async function ServicePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  await englishOnly(params);
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const url = `${site.url}/services/${s.slug}`;
  const related = s.related.map(serviceBySlug).filter(Boolean);
  const pr = pricingBySlug(s.slug);
  const offers = pr?.tiers.map((t) => ({ '@type': 'Offer', name: `${s.name}: ${t.name}`, url: `${url}#pricing`, priceCurrency: 'CAD', price: t.price, priceSpecification: { '@type': 'UnitPriceSpecification', price: t.price, priceCurrency: 'CAD', valueAddedTaxIncluded: false, ...(t.unit === 'month' ? { unitText: 'MONTH', billingDuration: 'P1M' } : {}) }, availability: 'https://schema.org/InStock', seller: { '@id': `${site.url}/#organization` } }));
  const ld = graph(
    { '@type': 'Service', '@id': `${url}#service`, name: s.name, alternateName: s.short, serviceType: s.name, description: s.summary, url, provider: { '@id': `${site.url}/#organization` }, areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })), availableLanguage: ['English', 'French'], ...(offers ? { offers } : {}) },
    { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: s.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  );
  return (
    <>
      <JsonLd data={ld} />
      <PageHero eyebrow={s.eyebrow} title={s.headline} lede={s.summary} media={s.media} crumbs={[{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: s.name, path: `/services/${s.slug}` }]}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 30 }}>
          <Link href="/visibility-audit" className="btn btn-primary">Request a Visibility Audit <I.Arrow /></Link>
          <Link href={pr ? '#pricing' : `/contact?topic=service&service=${s.slug}`} className="btn btn-outline">{pr ? `See ${s.short} pricing` : `Discuss ${s.short}`}</Link>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="problems-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">Why it matters</p><h2 className="h2" id="problems-t">The problems {s.short} solves.</h2></div>
          <div className="grid-3">{s.problems.map((p, i) => <article key={p.title} className="card reveal"><span className="eyebrow eyebrow--red">0{i + 1}</span><h3>{p.title}</h3><p>{p.body}</p></article>)}</div>
        </div>
      </section>

      <section className="section" aria-labelledby="deliv-t" style={{ isolation: 'isolate', ['--scene-scrim' as string]: 'linear-gradient(90deg, rgba(8,8,8,.97), rgba(8,8,8,.88) 55%, rgba(8,8,8,.6))' }}>
        <div className="scene-bg" aria-hidden="true"><Media id={s.media} mobileId={`${s.media}-P`} alt="" sizes="100vw" /></div>
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal" style={{ position: 'sticky', top: 120 }}>
            <p className="eyebrow eyebrow--red">Deliverables</p>
            <h2 className="h2" id="deliv-t" style={{ margin: '18px 0 22px' }}>What you receive.</h2>
            <p className="lede">Concrete outputs, documented in a change log and reviewed with you before anything goes live on your properties.</p>
          </div>
          <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 12 }}>
            {s.deliverables.map((d) => <li key={d.title} className="panel reveal" style={{ padding: 22 }}><h3 className="h3" style={{ fontSize: 19, display: 'flex', gap: 10 }}><I.Check width={20} height={20} style={{ color: 'var(--red-text)', flex: 'none', marginTop: 2 }} />{d.title}</h3><p className="muted" style={{ margin: '8px 0 0 30px', fontSize: 15.5 }}>{d.body}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="proc-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">Process</p><h2 className="h2" id="proc-t">How the work runs.</h2></div>
          <ol className="steps reveal" style={{ ['--cols' as string]: s.process.length }}>{s.process.map((p) => <li key={p.title}><h3>{p.title}</h3><p>{p.body}</p></li>)}</ol>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="meas-t">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="panel panel--accent reveal"><p className="eyebrow eyebrow--red">Measurement</p><h2 className="h3" id="meas-t" style={{ margin: '12px 0 8px' }}>What we report on</h2><ul className="checklist">{s.measurement.map((m) => <li key={m}>{m}</li>)}</ul><p className="small muted" style={{ margin: 0 }}>Every figure is labelled with its source and date.</p></div>
          <div className="panel reveal"><p className="eyebrow">Honest limits</p><h2 className="h3" style={{ margin: '12px 0 8px' }}>What we can’t promise</h2><p className="muted">{s.limits}</p></div>
        </div>
      </section>

      {pr && <ServicePricingSection p={pr} serviceName={s.name} short={s.short} />}

      <section className="section" aria-labelledby="faq-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal"><p className="eyebrow eyebrow--red">FAQ</p><h2 className="h2" id="faq-t" style={{ marginTop: 18 }}>{s.short} questions.</h2></div>
          <div className="faq">{s.faqs.map((f, i) => <details key={f.q} id={`faq-${i}`}><summary>{f.q}</summary><div className="faq-a"><p>{f.a}</p></div></details>)}</div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="rel-t">
        <div className="container">
          <h2 className="eyebrow" id="rel-t" style={{ marginBottom: 20 }}>Related services · {GROUP[s.group]}</h2>
          <div className="grid-4">{related.map((r) => r && <Link key={r.slug} href={`/services/${r.slug}`} className="card"><span className="eyebrow eyebrow--red">{r.short}</span><h3>{r.name}</h3><p>{r.metaDescription}</p><span className="card-more">Explore <I.Arrow /></span></Link>)}</div>
        </div>
      </section>
      <CtaBand title={`Ready to improve your ${s.short.toLowerCase() === 'seo' ? 'search' : s.short} visibility?`} />
    </>
  );
}
