import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero, englishOnly } from '@/components/ui/Page';
import { Media } from '@/components/ui/Media';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Visibility Solutions by Business Need', description: 'Programmes for single-location businesses, multi-location brands, bilingual EN/FR markets, AI readiness, competitive recovery and managed visibility.', path: '/solutions' });

const SOLUTIONS = [
  { id: 'local', media: 'LOCAL-01', title: 'Local market visibility', who: 'Single-location businesses that win or lose on “near me” and city searches.', problem: 'Your Business Profile, website and listings tell slightly different stories, and competitors with weaker service appear first in the map pack.', plan: ['Google Business Profile optimization and category review', 'Local landing pages tied to real services and service areas', 'Core citation clean-up and monitoring', 'A review programme that follows platform rules'], services: ['local-seo', 'citation-management', 'reputation-management'] },
  { id: 'multi-location', media: 'CIT-01', title: 'Multi-location brands', who: 'Franchises, dealer groups and clinic networks with several sites.', problem: 'Each location drifts: inconsistent hours, duplicate listings, thin location pages and unclear relationships between the brand and its branches.', plan: ['Location data governance: one source of truth for every branch', 'Scalable location-page templates with unique local content', 'Organization and LocalBusiness schema linking brand and branches', 'Per-location visibility reporting'], services: ['citation-management', 'schema', 'local-seo'] },
  { id: 'bilingual', media: 'ECO-01', title: 'Bilingual EN/FR visibility', who: 'Businesses serving Québec and other bilingual Canadian markets.', problem: 'French pages are machine-translated, share URLs with English versions or lack hreflang, so each language competes poorly.', plan: ['Language architecture: separate URLs and correct hreflang', 'French keyword and question research, not translated English lists', 'Québec French content written for French-speaking customers', 'Bilingual Business Profile and listing alignment'], services: ['international-seo', 'content-optimization', 'technical-seo'] },
  { id: 'ai-readiness', media: 'AIO-01', title: 'AI recommendation readiness', who: 'Businesses whose customers increasingly ask AI assistants for shortlists.', problem: 'AI answers describe your business inaccurately, omit it, or rely on outdated third-party pages.', plan: ['Prompt research and an AI visibility baseline', 'Entity clarity across your site, profiles and references', 'Citable, specific content that answers comparison questions', 'Ongoing monitoring of mentions and accuracy'], services: ['geo', 'aio', 'entity-optimization', 'ai-visibility-monitoring'] },
  { id: 'competitive', media: 'COMP-01', title: 'Competitive recovery', who: 'Businesses that have lost ground to a competitor or a platform change.', problem: 'Leads have dropped and it is unclear whether the cause is technical, content, local or a competitor’s investment.', plan: ['Diagnostic across technical, content, local and AI channels', 'Competitor comparison with a documented method', 'A prioritized recovery plan with approvals', 'Monthly progress reporting against the baseline'], services: ['competitive-intelligence', 'technical-seo', 'seo'] },
  { id: 'managed', media: 'PLATFORM-01', title: 'Managed visibility programmes', who: 'Teams that want accountable, ongoing execution rather than one-off projects.', problem: 'Search work happens in bursts, nobody owns the roadmap, and reporting mixes vanity metrics with real outcomes.', plan: ['A named strategist and an approved 90-day roadmap', 'Monthly execution across search, local, AI and authority', 'Plain-language reporting with sources and dates', 'Quarterly strategy reviews'], services: ['seo', 'aio', 'digital-authority'] },
];

export default async function Solutions({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <>
      <PageHero eyebrow="Solutions by need" title="Start from the problem, not the acronym." lede="Most businesses come to us with a situation, not a service in mind. These are the situations we see most often and the programmes we build for each." media="AUTH-01" crumbs={[{ name: 'Home', path: '/' }, { name: 'Solutions', path: '/solutions' }]}>
        <nav aria-label="Solutions on this page" style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>{SOLUTIONS.map((s) => <a key={s.id} href={`#${s.id}`} className="btn btn-outline btn-sm">{s.title}</a>)}</nav>
      </PageHero>
      {SOLUTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className="section" aria-labelledby={`${s.id}-t`}>
          <div className={`container split${i % 2 ? ' split--rev' : ''}`}>
            <div className="reveal">
              <p className="eyebrow eyebrow--red">0{i + 1} · {s.who}</p>
              <h2 className="h2" id={`${s.id}-t`} style={{ margin: '18px 0 22px' }}>{s.title}</h2>
              <p className="lede"><strong style={{ color: '#fff' }}>The situation:</strong> {s.problem}</p>
              <ul className="checklist">{s.plan.map((p) => <li key={p}>{p}</li>)}</ul>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{s.services.map((sv) => <Link key={sv} href={`/services/${sv}`} className="btn btn-outline btn-sm">{sv.replace(/-/g, ' ').replace(/\b(seo|geo|aeo|aio)\b/g, (m) => m.toUpperCase())}</Link>)}</div>
            </div>
            <div className="figure-frame reveal"><Media id={s.media} alt="" sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
