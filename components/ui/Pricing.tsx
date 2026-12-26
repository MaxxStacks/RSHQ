'use client';
import { useMemo, useState } from 'react';
import Link from '@/components/ui/LocaleLink';
import { Arrow } from '@/components/icons';
import { PRICING_NOTE, type ServicePricing, type Tier } from '@/content/pricing';
import { moneyL, unitLabelL, PRICING_NOTE_FR } from '@/content/i18n';

const T = {
  en: { from: 'From', pricing: 'Pricing', title: 'Clear scope. Clear price.', less: 'Show less', more: 'Learn more', bookAbout: 'Book a call about', perMonthOptional: '/month, optional.', alsoIn: 'is also included in the', plan: 'plan', plans: 'plans', cheaper: ', priced below buying each service separately.', addons: 'Add-ons', addTitle: 'Add what your market needs.', addLede: 'Tick any extras to see an estimate. Your strategist confirms the final scope on the call.', fromLower: 'from ', mo: '/mo', h: '/h', estimate: 'Your estimate', monthlyLevel: 'Monthly level', projectSize: 'Project size', planLevel: 'Plan level', add: 'Add', once: 'One-time total', monthly: 'Monthly total', perLoc: ' Prices are per location.', book: 'Book a strategy call', month: '/month', setupFee: 'one-time setup', noSetup: 'No setup fee', worth: 'Worth', separately: '/month bought separately', save: 'save', confirmed: 'Pricing confirmed in your proposal', includes: 'Includes', notIncluded: 'Not included', details: 'Details' },
  fr: { from: 'À partir de', pricing: 'Tarifs', title: 'Une portée claire. Un prix clair.', less: 'Voir moins', more: 'En savoir plus', bookAbout: 'Réserver un appel :', perMonthOptional: '/mois, en option.', alsoIn: 'est aussi inclus dans les forfaits', plan: '', plans: '', cheaper: ', offerts à un prix inférieur à celui des services achetés séparément.', addons: 'Options', addTitle: 'Ajoutez ce dont votre marché a besoin.', addLede: 'Cochez des options pour voir une estimation. Votre stratège confirme la portée finale lors de l’appel.', fromLower: 'à partir de ', mo: '/mois', h: '/h', estimate: 'Votre estimation', monthlyLevel: 'Niveau mensuel', projectSize: 'Taille du projet', planLevel: 'Niveau du forfait', add: 'Ajouter', once: 'Total unique', monthly: 'Total mensuel', perLoc: ' Les prix sont par emplacement.', book: 'Réserver un appel stratégique', month: '/mois', setupFee: 'de mise en place (unique)', noSetup: 'Aucuns frais de mise en place', worth: 'Valeur de', separately: '/mois si achetés séparément', save: 'économie de', confirmed: 'Prix confirmé dans votre proposition', includes: 'Comprend', notIncluded: 'Non compris', details: 'Détails' },
};


function bookHref(slug: string, tier: string, addons: string[] = []) {
  const q = new URLSearchParams({ service: slug, tier });
  if (addons.length) q.set('addons', addons.join(','));
  return `/book?${q.toString()}`;
}

/** Price block reused by tier cards: "From $X /month" with the site's display type. */
function Price({ t, fr }: { t: Pick<Tier, 'price' | 'unit' | 'from'>; fr: boolean }) {
  const L = fr ? 'fr' : 'en';
  return (
    <div>
      {t.from !== false && <span className="eyebrow" style={{ color: 'var(--titanium)' }}>{T[L].from}</span>}
      <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: '4px 0 0' }}>{moneyL(t.price, L)}<span className="small muted"> {unitLabelL(t.unit, L)}</span></p>
    </div>
  );
}

export function ServicePricingSection({ p, serviceName, short, fr = false }: { p: ServicePricing; serviceName: string; short: string; fr?: boolean }) {
  const L = fr ? 'fr' : 'en'; const x = T[L]; const money = (n: number) => moneyL(n, L);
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
            <p className="eyebrow eyebrow--red">{x.pricing}</p>
            <h2 className="h2" id="pricing-t">{x.title}</h2>
            <p className="lede">{p.intro}</p>
          </div>
          <div className="grid-3">
            {p.tiers.map((t) => (
              <article key={t.id} className="card" aria-labelledby={`tier-${t.id}`}>
                <h3 id={`tier-${t.id}`}>{t.name}</h3>
                <p className="small muted" style={{ margin: 0 }}>{t.kind}</p>
                <Price t={t} fr={fr} />
                <ul className="checklist small" style={{ margin: '8px 0 6px' }} id={`tier-items-${t.id}`}>
                  {t.items.map((it) => <li key={it.t}><strong style={{ color: '#fff', fontWeight: 600 }}>{it.t}</strong>{more && <span className="muted" style={{ display: 'block', marginTop: 3 }}>{it.d}</span>}</li>)}
                </ul>
                <p className="small" style={{ color: 'var(--titanium)' }}>{t.meta}</p>
                <button type="button" className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start', minHeight: 32 }} aria-expanded={more} aria-controls={p.tiers.map((y) => `tier-items-${y.id}`).join(' ')} onClick={() => setMore((m) => !m)}>
                  <span className="u">{more ? x.less : x.more}</span>
                </button>
                <Link href={bookHref(p.slug, t.id)} className="btn btn-outline btn-sm" style={{ marginTop: 'auto' }} onClick={() => selectable.some((s) => s.id === t.id) && setTierId(t.id)}>
                  {x.bookAbout} {t.name} <Arrow />
                </Link>
              </article>
            ))}
          </div>
          {p.care && <p className="small muted" style={{ marginTop: 18 }}><strong style={{ color: '#fff' }}>{p.care.name}:</strong> {p.care.desc} · {money(p.care.price)}{x.perMonthOptional}</p>}
          {p.plans.length > 0 && <p className="small muted" style={{ marginTop: p.care ? 6 : 18 }}>{short} {x.alsoIn} <Link href="/plans" style={{ color: '#fff', textDecoration: 'underline' }}>{p.plans.map((id) => fr ? ({ monitor: 'Suivi', foundation: 'Fondation', growth: 'Croissance', authority: 'Autorité' } as Record<string, string>)[id] ?? id : id[0].toUpperCase() + id.slice(1)).join(', ')}{fr ? '' : ` ${p.plans.length > 1 ? x.plans : x.plan}`}</Link>{x.cheaper}</p>}
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="addons-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div>
            <p className="eyebrow eyebrow--red">{x.addons}</p>
            <h2 className="h2" id="addons-t" style={{ margin: '18px 0 22px' }}>{x.addTitle}</h2>
            <p className="lede" style={{ marginBottom: 22 }}>{x.addLede}</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 10 }}>
              {p.addons.map((a) => (
                <li key={a.id} className="panel" style={{ padding: '16px 18px' }}>
                  <label className="check" style={{ alignItems: 'flex-start', cursor: 'pointer', width: '100%' }}>
                    <input type="checkbox" checked={picked.includes(a.id)} onChange={() => toggle(a.id)} />
                    <span style={{ flex: 1 }}>
                      <b style={{ color: '#fff', fontWeight: 600 }}>{a.name}</b>
                      <span className="small muted" style={{ display: 'block' }}>{a.desc}</span>
                    </span>
                    <b style={{ color: '#fff', font: '800 16px/1.4 var(--font-display)', whiteSpace: 'nowrap' }}>{a.from ? x.fromLower : ''}{a.unit === 'month' ? '+' : ''}{money(a.price)}{a.unit === 'month' ? x.mo : a.unit === 'hour' ? x.h : ''}{a.each ? <span className="small muted" style={{ fontWeight: 400 }}> {a.each}</span> : null}</b>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <aside className="panel panel--accent" aria-live="polite" style={{ position: 'sticky', top: 120 }}>
            <p className="eyebrow eyebrow--red">{x.estimate} · {serviceName}</p>
            <div className="field" style={{ marginTop: 16 }}>
              <label htmlFor={`lvl-${p.slug}`}>{p.model === 'setup-monthly' ? x.monthlyLevel : p.model === 'project' ? x.projectSize : x.planLevel}</label>
              <select id={`lvl-${p.slug}`} value={tierId} onChange={(e) => setTierId(e.target.value)}>
                {selectable.map((t) => <option key={t.id} value={t.id}>{t.name} — {money(t.price)}{t.unit === 'month' ? x.mo : ''}</option>)}
              </select>
            </div>
            {p.care && <label className="check" style={{ marginTop: 14 }}><input type="checkbox" checked={care} onChange={(e) => setCare(e.target.checked)} /><span>{x.add} : {p.care.name.toLowerCase()} (+{money(p.care.price)}{x.mo})</span></label>}
            <dl style={{ margin: '18px 0 0', display: 'grid', gridTemplateColumns: '1fr auto', gap: '8px 16px', fontSize: 15 }}>
              {p.model === 'setup-monthly' && <><dt className="muted">{p.tiers[0].name}</dt><dd style={{ margin: 0, textAlign: 'right' }}>{money(p.tiers[0].price)}</dd></>}
              <dt className="muted">{x.once}</dt><dd style={{ margin: 0, textAlign: 'right', color: '#fff' }}>{money(est.once)}</dd>
              <dt className="muted">{x.monthly}</dt><dd style={{ margin: 0, textAlign: 'right', font: '800 28px/1.1 var(--font-display)', color: '#fff' }}>{money(est.monthly)}<span className="small muted">{x.mo}</span></dd>
            </dl>
            <p className="small muted" style={{ margin: '16px 0 18px' }}>{fr ? PRICING_NOTE_FR : PRICING_NOTE}{p.perLocation ? x.perLoc : ''}</p>
            <Link href={bookHref(p.slug, tier.id, [...picked, ...(care ? ['care'] : [])])} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>{x.book} <Arrow /></Link>
          </aside>
        </div>
      </section>
    </>
  );
}

/** Compact "from $X" line for service cards and lists. */
export function FromPrice({ price, unit, fr = false }: { price: number; unit: Tier['unit']; fr?: boolean }) {
  return <span className="small" style={{ color: 'var(--titanium)' }}>{fr ? 'À partir de' : 'From'} <strong style={{ color: '#fff' }}>{moneyL(price, fr ? 'fr' : 'en')}</strong>{unit === 'month' ? (fr ? '/mois' : '/month') : ''}</span>;
}

/** Plan cards for /plans. One "Learn more" toggle expands every card so they stay level. */
export function PlanCards({ plans, show, fr = false }: { plans: import('@/content/plans').Plan[]; show: boolean; fr?: boolean }) {
  const L = fr ? 'fr' : 'en'; const x = T[L]; const money = (n: number) => moneyL(n, L);
  const [more, setMore] = useState(false);
  const pct = (p: { monthly: number; aLaCarte: number }) => Math.round((1 - p.monthly / p.aLaCarte) * 100);
  return (
    <div className="container grid-4">
      {plans.map((p) => (
        <article key={p.id} id={p.id} className="card">
          <h2 className="h3">{p.name}</h2>
          {show ? (
            <div>
              <p style={{ font: '800 28px/1.1 var(--font-display)', color: '#fff', margin: 0 }}>{x.from} {money(p.monthly)}<span className="small muted">{x.month}</span></p>
              <p className="small muted" style={{ margin: '6px 0 0' }}>{p.setup ? `+ ${money(p.setup)} ${x.setupFee}` : x.noSetup}</p>
              <p className="small" style={{ margin: '4px 0 0', color: 'var(--titanium)' }}>{x.worth} {money(p.aLaCarte)}{x.separately} · <strong style={{ color: '#fff' }}>{x.save} {pct(p)}{fr ? ' %' : '%'}</strong></p>
            </div>
          ) : <p className="eyebrow" style={{ color: 'var(--titanium)' }}>{x.confirmed}</p>}
          <p>{p.for}</p>
          <p className="eyebrow" style={{ marginTop: 10 }}>{x.includes}</p>
          <ul className="checklist small" style={{ margin: 0 }} id={`plan-items-${p.id}`}>
            {p.includes.map((inc, i) => (
              <li key={inc}>
                <strong style={{ color: '#fff', fontWeight: 600 }}>{inc}</strong>
                {more && p.details[i] && <span className="muted" style={{ display: 'block', marginTop: 3 }}>{p.details[i].d} <Link href={p.details[i].href} style={{ color: '#fff', textDecoration: 'underline' }}>{x.details}</Link></span>}
              </li>
            ))}
          </ul>
          <p className="eyebrow" style={{ marginTop: 10 }}>{x.notIncluded}</p>
          <ul className="small muted" style={{ margin: 0, paddingLeft: 18 }}>{p.notIncluded.map((n) => <li key={n}>{n}</li>)}</ul>
          <p className="small" style={{ color: 'var(--titanium)' }}>{p.cadence}</p>
          <button type="button" className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start', minHeight: 32 }} aria-expanded={more} aria-controls={plans.map((y) => `plan-items-${y.id}`).join(' ')} onClick={() => setMore((m) => !m)}>
            <span className="u">{more ? x.less : x.more}</span>
          </button>
          <Link href={`/book?plan=${p.id}`} className="btn btn-outline btn-sm" style={{ marginTop: 'auto' }}>{x.bookAbout} {p.name.replace('Visibility ', '').replace('Visibilité ', '')} <Arrow /></Link>
        </article>
      ))}
    </div>
  );
}
