import type { Metadata } from 'next';
import { homeEn } from '@/content/home.en';
import { CtaBand, PageHero, englishOnly } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'About Rank Sniper HQ — Search Intelligence Group', description: 'Rank Sniper HQ is a Québec-based search intelligence and AI visibility firm. Learn how we work, our methodology and the principles behind every engagement.', path: '/about' });
const PRINCIPLES = [
  { t: 'No guaranteed placements', b: 'Search engines and AI providers decide what they show. We commit to the quality of the work and the honesty of the reporting, never to a ranking or a mention.' },
  { t: 'Evidence before opinion', b: 'Recommendations come with the observation that supports them: crawl data, Search Console figures, sampled AI answers, or a documented platform guideline.' },
  { t: 'Your assets stay yours', b: 'Content, data, markup and accounts belong to your business. We work through delegated access you can revoke.' },
  { t: 'Within the rules', b: 'No purchased links, fake reviews or undisclosed sponsorships. For regulated professions, work respects advertising rules set by your professional order.' },
  { t: 'Bilingual by design', b: 'English and French visibility are planned together for Canadian markets, with French written for French-speaking customers.' },
  { t: 'Plain-language reporting', b: 'Every figure is labelled with its source and date; anything sampled or illustrative is marked as such.' },
];

export default async function About({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <>
      <PageHero eyebrow="About Rank Sniper HQ" title="Search intelligence, not guesswork." lede="Rank Sniper HQ is a search intelligence and AI visibility firm based in Québec. We help businesses be found in search results, cited in answers and recommended by AI assistants, through technical work, useful content and accurate information across the web." media="CTA-01" crumbs={[{ name: 'Home', path: '/' }, { name: 'About', path: '/about' }]} />
      <section className="section" id="methodology" aria-labelledby="m-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">{homeEn.method.eyebrow}</p><h2 className="h2" id="m-t">{homeEn.method.title}</h2><p className="lede">Five phases, with approvals before anything changes on your properties and measurement agreed up front.</p></div>
          <ol className="steps reveal">{homeEn.method.steps.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.b}</p><p className="small" style={{ color: 'var(--titanium)' }}>Deliverable: {s.d}</p></li>)}</ol>
        </div>
      </section>
      <section className="section" id="principles" aria-labelledby="p-t">
        <div className="container">
          <div className="section-head reveal"><p className="eyebrow eyebrow--red">Principles</p><h2 className="h2" id="p-t">What we will and won’t do.</h2></div>
          <div className="grid-3">{PRINCIPLES.map((p) => <article key={p.t} className="card reveal"><I.IcoShield className="card-icon" /><h3>{p.t}</h3><p>{p.b}</p></article>)}</div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
