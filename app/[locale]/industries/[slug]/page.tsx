import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { industries, industryBySlug } from '@/content/industries';
import { serviceBySlug } from '@/content/services';
import { CtaBand, JsonLd, PageHero, englishOnly } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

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
  return (
    <>
      <JsonLd data={graph({ '@type': 'WebPage', '@id': `${url}#webpage`, url, name: ind.metaTitle, description: ind.metaDescription, about: { '@type': 'Thing', name: ind.name }, publisher: { '@id': `${site.url}/#organization` } }, { '@type': 'FAQPage', mainEntity: ind.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) })} />
      <PageHero eyebrow={`Industry solutions · ${ind.name}`} title={ind.headline} lede={ind.summary} media={ind.media} crumbs={[{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: ind.name, path: `/industries/${ind.slug}` }]}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 30 }}><Link href="/visibility-audit" className="btn btn-primary">Request a Visibility Audit <I.Arrow /></Link></div>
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
