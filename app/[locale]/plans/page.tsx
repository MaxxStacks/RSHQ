import type { Metadata } from 'next';
import Link from 'next/link';
import { plans } from '@/content/plans';
import { CtaBand, PageHero, englishOnly } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({ title: 'Managed Visibility Plans & Scope', description: 'Compare the Monitor, Foundation, Growth and Authority visibility programmes: what each includes, what it excludes and how engagements are scoped and priced.', path: '/plans' });
const ROWS = ['Tracked search positions', 'AI-answer sampling', 'Monthly report', 'Technical SEO audit & fixes', 'Schema implementation', 'Citation clean-up', 'GEO / AEO content programme', 'Entity optimization', 'Competitor AI monitoring', 'Bilingual EN/FR optimization', 'Digital authority programme', 'Reputation programme', 'Dedicated strategist'];
const MATRIX: Record<string, number> = { monitor: 3, foundation: 6, growth: 10, authority: 13 };

export default async function Plans({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <>
      <PageHero eyebrow="Plans & services" title="Clear scope. No surprises." lede="Four managed programmes. Each starts with discovery and a written proposal that confirms scope, number of locations, languages and price before any commitment. Online checkout is intentionally not offered." media="AUTH-01" crumbs={[{ name: 'Home', path: '/' }, { name: 'Plans', path: '/plans' }]} />
      <section className="section section--tight">
        <div className="container grid-4">
          {plans.map((p) => (
            <article key={p.id} id={p.id} className="card" style={p.highlight ? { borderColor: 'rgba(240, 0, 14,.55)', background: 'rgba(40,14,18,.6)' } : undefined}>
              <h2 className="h3">{p.name}</h2>
              {site.showPlanPrices ? <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff' }}>From ${p.provisionalMonthly.toLocaleString('en-CA')}<span className="small muted">/month</span></p> : <p className="eyebrow" style={{ color: 'var(--titanium)' }}>Pricing confirmed in your proposal</p>}
              <p>{p.for}</p>
              <p className="eyebrow" style={{ marginTop: 10 }}>Includes</p>
              <ul className="checklist small" style={{ margin: 0 }}>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="eyebrow" style={{ marginTop: 10 }}>Not included</p>
              <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>{p.notIncluded.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="small" style={{ color: 'var(--titanium)' }}>{p.cadence}</p>
              <Link href={`/contact?topic=plans&plan=${p.id}`} className={`btn ${p.highlight ? 'btn-primary' : 'btn-outline'} btn-sm`} style={{ marginTop: 'auto' }}>Request a proposal <I.Arrow /></Link>
            </article>
          ))}
        </div>
      </section>
      <section className="section section--tight" aria-labelledby="cmp-t">
        <div className="container" style={{ overflowX: 'auto' }}>
          <h2 className="h2" id="cmp-t" style={{ marginBottom: 28 }}>Compare scope.</h2>
          <table style={{ width: '100%', minWidth: 720, borderCollapse: 'collapse' }}>
            <caption className="sr-only">Plan comparison</caption>
            <thead><tr><th scope="col" style={{ textAlign: 'left', padding: 12 }}>Capability</th>{plans.map((p) => <th key={p.id} scope="col" style={{ padding: 12, color: '#fff', fontFamily: 'var(--font-display)' }}>{p.name.replace('Visibility ', '')}</th>)}</tr></thead>
            <tbody>{ROWS.map((r, i) => <tr key={r} style={{ borderTop: '1px solid var(--line)' }}><th scope="row" style={{ textAlign: 'left', padding: 12, fontWeight: 400 }}>{r}</th>{plans.map((p) => <td key={p.id} style={{ textAlign: 'center', padding: 12 }}>{i < MATRIX[p.id] ? <><I.Check width={18} height={18} style={{ color: 'var(--red-text)', display: 'inline' }} /><span className="sr-only">Included</span></> : <span className="muted" aria-label="Not included">—</span>}</td>)}</tr>)}</tbody>
          </table>
          <p className="small muted" style={{ marginTop: 18 }}>Multi-location, multi-language and regulated-industry engagements are scoped individually. Paid advertising management is not part of these plans.</p>
        </div>
      </section>
      <CtaBand title="Not sure which plan fits?" body="Start with the free audit, then a strategist will recommend a scope based on your market, competitors and goals." />
    </>
  );
}
