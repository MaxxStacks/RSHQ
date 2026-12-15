import type { Metadata } from 'next';
import Link from 'next/link';
import { insights } from '@/content/insights';
import { CtaBand, PageHero, englishOnly } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Insights & Guides on Search and AI Visibility', description: 'Practical, sourced guides on SEO, GEO, AEO, structured data, citations and bilingual search in Canada, written by Rank Sniper HQ strategists.', path: '/insights' });

export default async function Insights({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  const sorted = [...insights].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <PageHero eyebrow="Intelligence centre" title="Insights and guides." lede="Practical explanations of how search and AI discovery work, what is known, what isn’t, and what to do about it. No invented statistics and no case studies we can’t verify." crumbs={[{ name: 'Home', path: '/' }, { name: 'Insights', path: '/insights' }]} />
      <section className="section section--tight" aria-label="Articles">
        <div className="container grid-2">
          {sorted.map((a) => (
            <Link key={a.slug} href={`/insights/${a.slug}`} className="card reveal" style={{ padding: 32 }}>
              <span className="eyebrow eyebrow--red">{a.kind} · {a.readingMinutes} min read · <time dateTime={a.published}>{new Date(a.published + 'T12:00:00').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric' })}</time></span>
              <h2 className="h3" style={{ fontSize: 24 }}>{a.title}</h2>
              <p>{a.summary}</p>
              <span className="card-more">Read the {a.kind.toLowerCase()} <I.Arrow /></span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
