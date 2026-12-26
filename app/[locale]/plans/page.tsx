import type { Metadata } from 'next';
import Link from 'next/link';
import { plans, planSaving, planAddons, commercialTerms } from '@/content/plans';
import { CtaBand, JsonLd, PageHero, englishOnly } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMeta({ title: 'Visibility Plans & Pricing (CAD)', description: 'Monitor, Foundation, Growth and Authority visibility plans with public starting prices, setup fees, add-ons and what each includes and excludes.', path: '/plans' });

// Capability rows and the plans that include each one.
const ROWS: [string, string[]][] = [
  ['Tracked search positions', ['monitor', 'foundation', 'growth', 'authority']],
  ['AI-answer sampling', ['monitor', 'foundation', 'growth', 'authority']],
  ['Monthly report', ['monitor', 'foundation', 'growth', 'authority']],
  ['Technical SEO audit & fixes', ['foundation', 'growth', 'authority']],
  ['Schema implementation', ['foundation', 'growth', 'authority']],
  ['Citation clean-up', ['foundation', 'growth', 'authority']],
  ['GEO / AEO content programme', ['growth', 'authority']],
  ['Entity optimization', ['growth', 'authority']],
  ['Competitor AI monitoring', ['growth', 'authority']],
  ['Digital authority programme', ['authority']],
  ['Reputation programme', ['authority']],
  ['Dedicated strategist', ['authority']],
];
const $ = (n: number) => '$' + n.toLocaleString('en-CA');

export default async function Plans({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  const show = site.showPlanPrices;
  const ld = graph({
    '@type': 'OfferCatalog', '@id': `${site.url}/plans#catalog`, name: 'Managed visibility plans', url: `${site.url}/plans`,
    itemListElement: plans.map((p) => ({ '@type': 'Offer', name: p.name, description: p.for, url: `${site.url}/plans#${p.id}`, priceCurrency: 'CAD', price: p.monthly, priceSpecification: { '@type': 'UnitPriceSpecification', price: p.monthly, priceCurrency: 'CAD', unitText: 'MONTH', billingDuration: 'P1M', valueAddedTaxIncluded: false }, seller: { '@id': `${site.url}/#organization` } })),
  });
  return (
    <>
      {show && <JsonLd data={ld} />}
      <PageHero eyebrow="Plans & pricing" title="Clear scope. Clear price." lede="Four managed programmes with public starting prices. Each starts with a strategy call and a written proposal that confirms scope, number of locations, languages and the final price before any commitment. Online checkout is intentionally not offered." media="AUTH-01" crumbs={[{ name: 'Home', path: '/' }, { name: 'Plans', path: '/plans' }]} />
      <section className="section section--tight">
        <div className="container grid-4">
          {plans.map((p) => (
            <article key={p.id} id={p.id} className="card" style={p.highlight ? { borderColor: 'rgba(240, 0, 14,.55)', background: 'rgba(40,14,18,.6)' } : undefined}>
              {p.highlight && <span className="demo-tag" style={{ alignSelf: 'flex-start' }}>Most chosen</span>}
              <h2 className="h3">{p.name}</h2>
              {show ? (
                <div>
                  <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: 0 }}>From {$(p.monthly)}<span className="small muted">/month</span></p>
                  <p className="small muted" style={{ margin: '6px 0 0' }}>{p.setup ? `+ ${$(p.setup)} one-time setup` : 'No setup fee'}</p>
                  <p className="small" style={{ margin: '4px 0 0', color: 'var(--titanium)' }}>Worth {$(p.aLaCarte)}/month bought separately · <strong style={{ color: '#fff' }}>save {planSaving(p)}%</strong></p>
                </div>
              ) : <p className="eyebrow" style={{ color: 'var(--titanium)' }}>Pricing confirmed in your proposal</p>}
              <p>{p.for}</p>
              <p className="eyebrow" style={{ marginTop: 10 }}>Includes</p>
              <ul className="checklist small" style={{ margin: 0 }}>{p.includes.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="eyebrow" style={{ marginTop: 10 }}>Not included</p>
              <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>{p.notIncluded.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="small" style={{ color: 'var(--titanium)' }}>{p.cadence}</p>
              <Link href={`/book?plan=${p.id}`} className={`btn ${p.highlight ? 'btn-primary' : 'btn-outline'} btn-sm`} style={{ marginTop: 'auto' }}>Book a call about {p.name.replace('Visibility ', '')} <I.Arrow /></Link>
            </article>
          ))}
        </div>
      </section>

      {show && (
        <section className="section section--tight" aria-labelledby="value-t">
          <div className="container">
            <h2 className="h2" id="value-t" style={{ marginBottom: 12 }}>What each plan is built from.</h2>
            <p className="lede" style={{ marginBottom: 28 }}>Every plan is a defined set of our service tiers, so the saving is real and you can see exactly where it comes from.</p>
            <div className="grid-4">
              {plans.map((p) => (
                <div key={p.id} className="panel" style={{ padding: 22 }}>
                  <p className="eyebrow eyebrow--red">{p.name.replace('Visibility ', '')}</p>
                  <ul style={{ listStyle: 'none', margin: '14px 0 0', padding: 0, display: 'grid', gap: 8 }}>
                    {p.builtFrom.map((b) => <li key={b.label} className="small" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><span className="muted">{b.label}</span><span style={{ whiteSpace: 'nowrap' }}>{$(b.value)}</span></li>)}
                    <li className="small" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderTop: '1px solid var(--line)', paddingTop: 8 }}><span>Bought separately</span><span style={{ whiteSpace: 'nowrap' }}>{$(p.aLaCarte)}/mo</span></li>
                    <li className="small" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><strong style={{ color: '#fff' }}>Plan price</strong><strong style={{ color: '#fff', whiteSpace: 'nowrap' }}>{$(p.monthly)}/mo</strong></li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--tight" aria-labelledby="cmp-t">
        <div className="container" style={{ overflowX: 'auto' }}>
          <h2 className="h2" id="cmp-t" style={{ marginBottom: 28 }}>Compare scope.</h2>
          <table style={{ width: '100%', minWidth: 720, borderCollapse: 'collapse' }}>
            <caption className="sr-only">Plan comparison</caption>
            <thead><tr><th scope="col" style={{ textAlign: 'left', padding: 12 }}>Capability</th>{plans.map((p) => <th key={p.id} scope="col" style={{ padding: 12, color: '#fff', fontFamily: 'var(--font-display)' }}>{p.name.replace('Visibility ', '')}</th>)}</tr></thead>
            <tbody>
              {ROWS.map(([r, inc]) => <tr key={r} style={{ borderTop: '1px solid var(--line)' }}><th scope="row" style={{ textAlign: 'left', padding: 12, fontWeight: 400 }}>{r}</th>{plans.map((p) => <td key={p.id} style={{ textAlign: 'center', padding: 12 }}>{inc.includes(p.id) ? <><I.Check width={18} height={18} style={{ color: 'var(--red-text)', display: 'inline' }} /><span className="sr-only">Included</span></> : <span className="muted" aria-label="Not included">—</span>}</td>)}</tr>)}
              {show && <tr style={{ borderTop: '1px solid var(--line-strong)' }}><th scope="row" style={{ textAlign: 'left', padding: 12, fontWeight: 600, color: '#fff' }}>From, per month</th>{plans.map((p) => <td key={p.id} style={{ textAlign: 'center', padding: 12, color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800 }}>{$(p.monthly)}</td>)}</tr>}
              {show && <tr style={{ borderTop: '1px solid var(--line)' }}><th scope="row" style={{ textAlign: 'left', padding: 12, fontWeight: 400 }}>One-time setup</th>{plans.map((p) => <td key={p.id} style={{ textAlign: 'center', padding: 12 }}>{p.setup ? $(p.setup) : 'None'}</td>)}</tr>}
            </tbody>
          </table>
          <p className="small muted" style={{ marginTop: 18 }}>Multi-location, multi-language and regulated-industry engagements are scoped individually. Paid advertising management is not part of these plans. Every service can also be bought on its own: see the pricing on each <Link href="/services" style={{ color: '#fff', textDecoration: 'underline' }}>service page</Link>.</p>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="padd-t">
        <div className="container">
          <h2 className="h2" id="padd-t" style={{ marginBottom: 28 }}>Add-ons for any plan.</h2>
          <div className="grid-4">
            {planAddons.map((a) => (
              <div key={a.name} className="card">
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
                {show && <p style={{ font: '800 22px/1.1 var(--font-display)', color: '#fff', margin: 'auto 0 0' }}>{a.unit === 'month' ? '+' : ''}{$(a.price)}<span className="small muted">{a.unit === 'month' ? '/month' : ' one-time'}</span></p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="terms-t">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="panel panel--accent">
            <p className="eyebrow eyebrow--red">How engagements start</p>
            <h2 className="h3" id="terms-t" style={{ margin: '12px 0 8px' }}>Call, proposal, onboarding.</h2>
            <ol className="checklist" style={{ listStyle: 'none' }}>
              <li><strong>Strategy call (30 min, free).</strong> We look at your market, competitors and goals.</li>
              <li><strong>Written proposal within 2 business days.</strong> Scope, locations, languages and price, line by line.</li>
              <li><strong>Onboarding.</strong> Delegated access you can revoke, a baseline, and an approved 90-day roadmap.</li>
            </ol>
            <Link href="/book" className="btn btn-primary btn-sm" style={{ marginTop: 8 }}>Book a strategy call <I.Arrow /></Link>
          </div>
          <div className="panel">
            <p className="eyebrow">Commercial terms</p>
            <h2 className="h3" style={{ margin: '12px 0 8px' }}>No surprises.</h2>
            <ul className="checklist small">{commercialTerms.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>
      <CtaBand title="Not sure which plan fits?" body="Book a strategy call and we will recommend a scope based on your market, competitors and goals, or start with the free audit." />
    </>
  );
}
