import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { insights, insightBySlug } from '@/content/insights';
import { serviceBySlug } from '@/content/services';
import { CtaBand, JsonLd, PageHero, englishOnly } from '@/components/ui/Page';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export function generateStaticParams() { return insights.map((i) => ({ locale: 'en', slug: i.slug })); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = insightBySlug((await params).slug);
  return a ? pageMeta({ title: a.title.length > 58 ? a.title.slice(0, 57) + '…' : a.title, description: a.metaDescription, path: `/insights/${a.slug}`, type: 'article' }) : {};
}
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default async function Article({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  await englishOnly(params);
  const a = insightBySlug((await params).slug);
  if (!a) notFound();
  const url = `${site.url}/insights/${a.slug}`;
  return (
    <>
      <JsonLd data={graph({ '@type': 'Article', '@id': `${url}#article`, headline: a.title, description: a.metaDescription, datePublished: a.published, dateModified: a.published, inLanguage: 'en-CA', mainEntityOfPage: url, author: { '@type': 'Organization', name: 'Rank Sniper HQ editorial team', url: site.url }, publisher: { '@id': `${site.url}/#organization` } })} />
      <PageHero eyebrow={`${a.kind} · ${a.readingMinutes} min read`} title={a.title} lede={a.summary} crumbs={[{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }, { name: a.kind, path: `/insights/${a.slug}` }]}>
        <p className="small muted" style={{ marginTop: 18 }}>By the Rank Sniper HQ editorial team · Published <time dateTime={a.published}>{new Date(a.published + 'T12:00:00').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric' })}</time></p>
      </PageHero>
      <section className="section section--tight">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 260px) minmax(0, 1fr)', gap: 'clamp(24px, 5vw, 80px)' }}>
          <nav aria-label="In this article" className="toc" style={{ position: 'sticky', top: 120, alignSelf: 'start' }}>
            <p className="eyebrow" style={{ marginBottom: 12 }}>In this article</p>
            <ol style={{ paddingLeft: 18, display: 'grid', gap: 8 }} className="small">{a.sections.map((s) => <li key={s.heading}><a href={`#${slugify(s.heading)}`} className="muted">{s.heading}</a></li>)}</ol>
          </nav>
          <article className="prose">
            {a.sections.map((s) => (
              <section key={s.heading} aria-labelledby={slugify(s.heading)}>
                <h2 id={slugify(s.heading)}>{s.heading}</h2>
                {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
                {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
              </section>
            ))}
            <hr style={{ border: 0, borderTop: '1px solid var(--line)', margin: '48px 0 24px' }} />
            <p className="small muted">Related services: {a.related.map((r, i) => { const s = serviceBySlug(r); return s && <span key={r}>{i ? ', ' : ''}<Link href={`/services/${r}`}>{s.name}</Link></span>; })}</p>
          </article>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
