'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Arrow } from '@/components/icons';
import { money, unitLabel, PRICING_NOTE, type ServicePricing, type Tier } from '@/content/pricing';

const HL = { borderColor: 'rgba(240, 0, 14,.55)', background: 'rgba(40,14,18,.6)' };

function bookHref(slug: string, tier: string, addons: string[] = []) {
  const q = new URLSearchParams({ service: slug, tier });
  if (addons.length) q.set('addons', addons.join(','));
  return `/book?${q.toString()}`;
}

/** Price block reused by tier cards: "From $X /month" with the site's display type. */
function Price({ t }: { t: Pick<Tier, 'price' | 'unit' | 'from'> }) {
  return (
    <div>
      {t.from !== false && <span className="eyebrow" style={{ color: 'var(--titanium)' }}>From</span>}
      <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: '4px 0 0' }}>{money(t.price)}<span className="small muted"> {unitLabel(t.unit)}</span></p>
    </div>
  );
}

export function ServicePricingSection({ p, serviceName, short }: { p: ServicePricing; serviceName: string; short: string }) {
  // Which tier the estimate is built on. setup-monthly: setup is always included, the
  // visitor picks a monthly tier; project / monthly: the visitor picks one tier.
  const selectable = p.model === 'setup-monthly' ? p.tiers.slice(1) : p.tiers;
  const [tierId, setTierId] = useState(selectable.find((t) => t.featured)?.id ?? selectable[0].id);
  const [care, setCare] = useState(false);
  const [picked, setPicked] = useState<string[]>([]);
  const [more, setMore] = useState(false); // one toggle for the whole table keeps the cards level
  const tier = selectable.find((t) => t.id === tierId) ?? selectable[0];

  const est = useMemo(() => {
    let once = 0, monthly = 0;
    if (p.model === 'setup-monthly') once += p.tiers[0].price;
    if (tier.unit === 'month') monthly += tier.price; else once += tier.price;
    if (care && p.care) monthly += p.care.price;
    for (const a of p.addons) if (picked.includes(a.id)) { if (a.unit === 'month') monthly += a.price; else once += a.price; }
    return { once, monthly };
  }, [p, tier, care, picked]);

  const toggle = (id: string) => setPicked((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));

  return (
    <>
      <section className="section" id="pricing" aria-labelledby="pricing-t">
        <div className="container">
          <div className="section-head reveal">
            <p className="eyebrow eyebrow--red">Pricing</p>
            <h2 className="h2" id="pricing-t">Clear scope. Clear price.</h2>
            <p className="lede">{p.intro}</p>
          </div>
          <div className="grid-3">
            {p.tiers.map((t) => (
              <article key={t.id} className="card" style={t.featured ? HL : undefined} aria-labelledby={`tier-${t.id}`}>
                <h3 id={`tier-${t.id}`}>{t.name}</h3>
                <p className="small muted" style={{ margin: 0 }}>{t.kind}</p>
                <Price t={t} />
                <ul className="checklist small" style={{ margin: '8px 0 6px' }} id={`tier-items-${t.id}`}>
                  {t.items.map((x) => <li key={x.t}><strong style={{ color: '#fff', fontWeight: 600 }}>{x.t}</strong>{more && <span className="muted" style={{ display: 'block', marginTop: 3 }}>{x.d}</span>}</li>)}
                </ul>
                <p className="small" style={{ color: 'var(--titanium)' }}>{t.meta}</p>
                <button type="button" className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start', minHeight: 32 }} aria-expanded={more} aria-controls={p.tiers.map((x) => `tier-items-${x.id}`).join(' ')} onClick={() => setMore((m) => !m)}>
                  <span className="u">{more ? 'Show less' : 'Learn more'}</span>
                </button>
                <Link href={bookHref(p.slug, t.id)} className={`btn ${t.featured ? 'btn-primary' : 'btn-outline'} btn-sm`} style={{ marginTop: 'auto' }} onClick={() => selectable.some((s) => s.id === t.id) && setTierId(t.id)}>
                  Book a call about {t.name} <Arrow />
                </Link>
              </article>
            ))}
          </div>
          {p.care && <p className="small muted" style={{ marginTop: 18 }}><strong style={{ color: '#fff' }}>{p.care.name}:</strong> {p.care.desc} · {money(p.care.price)}/month, optional.</p>}
          {p.plans.length > 0 && <p className="small muted" style={{ marginTop: p.care ? 6 : 18 }}>{short} is also included in the <Link href="/plans" style={{ color: '#fff', textDecoration: 'underline' }}>{p.plans.map((id) => id[0].toUpperCase() + id.slice(1)).join(', ')} plan{p.plans.length > 1 ? 's' : ''}</Link>, priced below buying each service separately.</p>}
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="addons-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <p className="eyebrow eyebrow--red">Add-ons</p>
            <h2 className="h2" id="addons-t" style={{ margin: '18px 0 22px' }}>Add what your market needs.</h2>
            <p className="lede" style={{ marginBottom: 22 }}>Tick any extras to see an estimate. Your strategist confirms the final scope on the call.</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
              {p.addons.map((a) => (
                <li key={a.id} className="panel" style={{ padding: '16px 18px' }}>
                  <label className="check" style={{ alignItems: 'flex-start', cursor: 'pointer', width: '100%' }}>
                    <input type="checkbox" checked={picked.includes(a.id)} onChange={() => toggle(a.id)} />
                    <span style={{ flex: 1 }}>
                      <b style={{ color: '#fff', fontWeight: 600 }}>{a.name}</b>
                      <span className="small muted" style={{ display: 'block' }}>{a.desc}</span>
                    </span>
                    <b style={{ color: '#fff', font: '800 16px/1.4 var(--font-display)', whiteSpace: 'nowrap' }}>{a.from ? 'from ' : ''}{a.unit === 'month' ? '+' : ''}{money(a.price)}{a.unit === 'month' ? '/mo' : a.unit === 'hour' ? '/h' : ''}{a.each ? <span className="small muted" style={{ fontWeight: 400 }}> {a.each}</span> : null}</b>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <aside className="panel panel--accent" aria-live="polite" style={{ position: 'sticky', top: 120 }}>
            <p className="eyebrow eyebrow--red">Your estimate · {serviceName}</p>
            <div className="field" style={{ marginTop: 16 }}>
              <label htmlFor={`lvl-${p.slug}`}>{p.model === 'setup-monthly' ? 'Monthly level' : p.model === 'project' ? 'Project size' : 'Plan level'}</label>
              <select id={`lvl-${p.slug}`} value={tierId} onChange={(e) => setTierId(e.target.value)}>
                {selectable.map((t) => <option key={t.id} value={t.id}>{t.name} — {money(t.price)}{t.unit === 'month' ? '/mo' : ''}</option>)}
              </select>
            </div>
            {p.care && <label className="check" style={{ marginTop: 14 }}><input type="checkbox" checked={care} onChange={(e) => setCare(e.target.checked)} /><span>Add {p.care.name.toLowerCase()} (+{money(p.care.price)}/mo)</span></label>}
            <dl style={{ margin: '18px 0 0', display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px 16px', fontSize: 15 }}>
              {p.model === 'setup-monthly' && <><dt className="muted">{p.tiers[0].name}</dt><dd style={{ margin: 0, textAlign: 'right' }}>{money(p.tiers[0].price)}</dd></>}
              <dt className="muted">One-time total</dt><dd style={{ margin: 0, textAlign: 'right', color: '#fff' }}>{money(est.once)}</dd>
              <dt className="muted">Monthly total</dt><dd style={{ margin: 0, textAlign: 'right', font: '800 28px/1.1 var(--font-display)', color: '#fff' }}>{money(est.monthly)}<span className="small muted">/mo</span></dd>
            </dl>
            <p className="small muted" style={{ margin: '16px 0 18px' }}>{PRICING_NOTE}{p.perLocation ? ' Prices are per location.' : ''}</p>
            <Link href={bookHref(p.slug, tier.id, [...picked, ...(care ? ['care'] : [])])} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Book a strategy call <Arrow /></Link>
          </aside>
        </div>
      </section>
    </>
  );
}

/** Compact "from $X" line for service cards and lists. */
export function FromPrice({ price, unit, fr = false }: { price: number; unit: Tier['unit']; fr?: boolean }) {
  return <span className="small" style={{ color: 'var(--titanium)' }}>{fr ? 'À partir de' : 'From'} <strong style={{ color: '#fff' }}>{fr ? `${price.toLocaleString('fr-CA')} $` : money(price)}</strong>{unit === 'month' ? (fr ? '/mois' : '/month') : ''}</span>;
}

/** Plan cards for /plans. One "Learn more" toggle expands every card so they stay level. */
export function PlanCards({ plans, show }: { plans: import('@/content/plans').Plan[]; show: boolean }) {
  const [more, setMore] = useState(false);
  const pct = (p: { monthly: number; aLaCarte: number }) => Math.round((1 - p.monthly / p.aLaCarte) * 100);
  return (
    <div className="container grid-4">
      {plans.map((p) => (
        <article key={p.id} id={p.id} className="card" style={p.highlight ? HL : undefined}>
          <h2 className="h3">{p.name}</h2>
          {show ? (
            <div>
              <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: 0 }}>From {money(p.monthly)}<span className="small muted">/month</span></p>
              <p className="small muted" style={{ margin: '6px 0 0' }}>{p.setup ? `+ ${money(p.setup)} one-time setup` : 'No setup fee'}</p>
              <p className="small" style={{ margin: '4px 0 0', color: 'var(--titanium)' }}>Worth {money(p.aLaCarte)}/month bought separately · <strong style={{ color: '#fff' }}>save {pct(p)}%</strong></p>
            </div>
          ) : <p className="eyebrow" style={{ color: 'var(--titanium)' }}>Pricing confirmed in your proposal</p>}
          <p>{p.for}</p>
          <p className="eyebrow" style={{ marginTop: 10 }}>Includes</p>
          <ul className="checklist small" style={{ margin: 0 }} id={`plan-items-${p.id}`}>
            {p.includes.map((x, i) => (
              <li key={x}>
                <strong style={{ color: '#fff', fontWeight: 600 }}>{x}</strong>
                {more && p.details[i] && <span className="muted" style={{ display: 'block', marginTop: 3 }}>{p.details[i].d} <Link href={p.details[i].href} style={{ color: '#fff', textDecoration: 'underline' }}>Details</Link></span>}
              </li>
            ))}
          </ul>
          <p className="eyebrow" style={{ marginTop: 10 }}>Not included</p>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>{p.notIncluded.map((x) => <li key={x}>{x}</li>)}</ul>
          <p className="small" style={{ color: 'var(--titanium)' }}>{p.cadence}</p>
          <button type="button" className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start', minHeight: 32 }} aria-expanded={more} aria-controls={plans.map((x) => `plan-items-${x.id}`).join(' ')} onClick={() => setMore((m) => !m)}>
            <span className="u">{more ? 'Show less' : 'Learn more'}</span>
          </button>
          <Link href={`/book?plan=${p.id}`} className={`btn ${p.highlight ? 'btn-primary' : 'btn-outline'} btn-sm`} style={{ marginTop: 'auto' }}>Book a call about {p.name.replace('Visibility ', '')} <Arrow /></Link>
        </article>
      ))}
    </div>
  );
}
