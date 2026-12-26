import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { industries, industryBySlug } from '@/content/industries';
import { serviceBySlug } from '@/content/services';
import { CtaBand, JsonLd, PageHero, englishOnly } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import { starterForIndustry } from '@/content/starters';

export function generateStaticParams() { return industries.map((i) => ({ locale: 'en', slug: i.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = industryBySlug((await params).slug);
  return i ? pageMeta({ title: i.metaTitle, description: i.metaDescription, path: `/industries/${i.slug}` }) : {};
}

export default async function IndustryPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  await englishOnly(params);
  const ind = industryBySlug((await params).slug);
  if (!ind) notFound();
  const url = `${site.url}/industries/${ind.slug}`;
  const st = starterForIndustry(ind.slug);
  return (
    <>
      <JsonLd data={graph({ '@type': 'WebPage', '@id': `${url}#webpage`, url, name: ind.metaTitle, description: ind.metaDescription, about: { '@type': 'Thing', name: ind.name }, publisher: { '@id': `${site.url}/#organization` }, ...(st ? { offers: { '@type': 'Offer', name: st.name, description: st.summary, url: `${url}#starter`, price: st.price, priceCurrency: 'CAD', priceSpecification: { '@type': 'PriceSpecification', price: st.price, priceCurrency: 'CAD', valueAddedTaxIncluded: false }, seller: { '@id': `${site.url}/#organization` } } } : {}) }, { '@type': 'FAQPage', mainEntity: ind.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })} />
      <PageHero eyebrow={`Industry solutions · ${ind.name}`} title={ind.headline} lede={ind.summary} media={ind.media} crumbs={[{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: ind.name, path: `/industries/${ind.slug}` }]}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 30 }}><Link href="/visibility-audit" className="btn btn-primary">Request a Visibility Audit <I.Arrow /></Link>{st && <Link href="#starter" className="btn btn-outline">See the {st.name}</Link>}</div>
      </PageHero>
      <section className="section" aria-labelledby="ch-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">The challenge</p><h2 className="h2" id="ch-t">How {ind.name.toLowerCase()} get overlooked.</h2></div>
          <div className="grid-2">{ind.challenges.map((c) => <article key={c.title} className="card reveal"><h3>{c.title}</h3><p>{c.body}</p></article>)}</div>
        </div>
      </section>
      <section className="section" aria-labelledby="q-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal"><p className="eyebrow eyebrow--red">Real questions</p><h2 className="h2" id="q-t" style={{ margin: '18px 0 22px' }}>What your customers ask search and AI.</h2><p className="lede">Examples of the questions we research and build content around. Your programme starts with your own market’s data.</p></div>
          <div className="faq query-guide reveal">
            {ind.queries.map(({ question, guide, service }) => (
              <details key={question}>
                <summary>{question}</summary>
                <div className="faq-a">
                  <p>{guide}</p>
                  <Link href={`/services/${service}`}>Explore {serviceBySlug(service)?.name} →</Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="section" aria-labelledby="ap-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">Our approach</p><h2 className="h2" id="ap-t">What we do about it.</h2></div>
          <ol className="steps reveal" style={{ ['--cols' as string]: ind.approach.length }}>{ind.approach.map((a) => <li key={a.title}><h3>{a.title}</h3><p>{a.body}</p></li>)}</ol>
          <h3 className="eyebrow" style={{ margin: '48px 0 16px' }}>Relevant services</h3>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{ind.services.map((s) => { const sv = serviceBySlug(s); return sv && <Link key={s} href={`/services/${s}`} className="btn btn-outline btn-sm">{sv.name}</Link>; })}</div>
        </div>
      </section>
      {st && (
        <section className="section section--tight" id="starter" aria-labelledby="st-t">
          <div className="container split" style={{ alignItems: 'start' }}>
            <div className="reveal">
              <p className="eyebrow eyebrow--red">Starter package · fixed price</p>
              <h2 className="h2" id="st-t" style={{ margin: '18px 0 22px' }}>{st.name}.</h2>
              <p className="lede">{st.summary} A one-time package with a fixed scope, so you can start small and see the work before committing to a plan.</p>
            </div>
            <div className="panel panel--accent reveal">
              <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: 0 }}>${st.price.toLocaleString('en-CA')}<span className="small muted"> one-time</span></p>
              <ul className="checklist" style={{ margin: '16px 0' }}>{st.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="small muted">CAD, before tax. Scope confirmed on a short call. No guaranteed rankings or placements.</p>
              <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginTop: 8 }}>
                <Link href={`/book?plan=${st.id}`} className="btn btn-primary btn-sm">Book a call about this package <I.Arrow /></Link>
                <Link href="/plans" className="btn btn-outline btn-sm">Compare monthly plans</Link>
              </div>
            </div>
          </div>
        </section>
      )}
      <section className="section" aria-labelledby="ifaq-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div><p className="eyebrow eyebrow--red">FAQ</p><h2 className="h2" id="ifaq-t" style={{ marginTop: 18 }}>Common questions.</h2></div>
          <div className="faq">{ind.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><div className="faq-a"><p>{f.a}</p></div></details>)}</div>
        </div>
      </section>
      <CtaBand title={`Visibility built for ${ind.name.toLowerCase()}.`} />
    </>
  );
}
