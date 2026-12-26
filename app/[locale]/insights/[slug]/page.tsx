import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { insights } from '@/content/insights';
import { insightL, serviceL, kindL } from '@/content/i18n';
import { isLocale } from '@/lib/i18n';
import { CtaBand, JsonLd, PageHero } from '@/components/ui/Page';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export function generateStaticParams() { return ['en', 'fr'].flatMap((locale) => insights.map((i) => ({ locale, slug: i.slug }))); }
export const dynamicParams = false;
export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = insightL(slug, locale);
  return a ? pageMeta({ title: a.title.length > 58 ? a.title.slice(0, 57) + '…' : a.title, description: a.metaDescription, path: `/insights/${a.slug}`, type: 'article', locale: locale === 'fr' ? 'fr' : 'en' }) : {};
}
const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const T = {
  en: { home: 'Home', ins: 'Insights', min: 'min read', by: 'By the Rank Sniper HQ editorial team · Published', toc: 'In this article', related: 'Related services:', date: 'en-CA', team: 'Rank Sniper HQ editorial team' },
  fr: { home: 'Accueil', ins: 'Analyses', min: 'min de lecture', by: 'Par l’équipe éditoriale de Rank Sniper HQ · Publié le', toc: 'Dans cet article', related: 'Services connexes :', date: 'fr-CA', team: 'Équipe éditoriale de Rank Sniper HQ' },
};

export default async function Article({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const t = T[locale]; const P = locale === 'fr' ? '/fr' : '';
  const a = insightL(slug, locale);
  if (!a) notFound();
  const serviceBySlug = (x: string) => serviceL(x, locale);
  const url = `${site.url}${P}/insights/${a.slug}`;
  return (
    <>
      <JsonLd data={graph({ '@type': 'Article', '@id': `${url}#article`, headline: a.title, description: a.metaDescription, datePublished: a.published, dateModified: a.published, inLanguage: locale === 'fr' ? 'fr-CA' : 'en-CA', mainEntityOfPage: url, author: { '@type': 'Organization', name: t.team, url: site.url }, publisher: { '@id': `${site.url}/#organization` } })} />
      <PageHero eyebrow={`${kindL(a.kind, locale)} · ${a.readingMinutes} ${t.min}`} title={a.title} lede={a.summary} crumbs={[{ name: t.home, path: P || '/' }, { name: t.ins, path: `${P}/insights` }, { name: kindL(a.kind, locale), path: `${P}/insights/${a.slug}` }]}>
        <p className="small muted" style={{ marginTop: 18 }}>{t.by} <time dateTime={a.published}>{new Date(a.published + 'T12:00:00').toLocaleDateString(t.date, { month: 'long', day: 'numeric', year: 'numeric' })}</time></p>
      </PageHero>
      <section className="section section--tight">
        <div className="container" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 260px) minmax(0, 1fr)', gap: 'clamp(24px, 5vw, 80px)' }}>
          <nav aria-label={t.toc} className="toc" style={{ position: 'sticky', top: 120, alignSelf: 'start' }}>
            <p className="eyebrow" style={{ marginBottom: 12 }}>{t.toc}</p>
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
            <p className="small muted">{t.related} {a.related.map((r, i) => { const s = serviceBySlug(r); return s && <span key={r}>{i ? ', ' : ''}<Link href={`/services/${r}`}>{s.name}</Link></span>; })}</p>
          </article>
        </div>
      </section>
      <CtaBand locale={locale} />
    </>
  );
}
