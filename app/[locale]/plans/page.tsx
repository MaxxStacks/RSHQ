import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { plansL, planAddonsL, commercialTermsL, moneyL } from '@/content/i18n';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { CtaBand, JsonLd, PageHero } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { PlanCards } from '@/components/ui/Pricing';
import { graph, pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';

const T = {
  en: { title: 'Visibility Plans & Pricing (CAD)', desc: 'Monitor, Foundation, Growth and Authority visibility plans with public starting prices, setup fees, add-ons and what each includes and excludes.', eyebrow: 'Plans & pricing', h1: 'Clear scope. Clear price.', lede: 'Four managed programmes with public starting prices. Each starts with a strategy call and a written proposal that confirms scope, number of locations, languages and the final price before any commitment. Online checkout is intentionally not offered.', home: 'Home', plans: 'Plans', catalog: 'Managed visibility plans', built: 'What each plan is built from.', builtLede: 'Every plan is a defined set of our service tiers, so the saving is real and you can see exactly where it comes from.', separately: 'Bought separately', planPrice: 'Plan price', mo: '/mo', compare: 'Compare scope.', caption: 'Plan comparison', cap: 'Capability', inc: 'Included', notInc: 'Not included', fromMonth: 'From, per month', setup: 'One-time setup', none: 'None', note1: 'Multi-location, multi-language and regulated-industry engagements are scoped individually. Paid advertising management is not part of these plans. Every service can also be bought on its own: see the pricing on each', note2: 'service page', addons: 'Add-ons for any plan.', month: '/month', oneTime: ' one-time', start: 'How engagements start', cpo: 'Call, proposal, onboarding.', s1: 'Strategy call (30 min, free).', s1b: 'We look at your market, competitors and goals.', s2: 'Written proposal within 2 business days.', s2b: 'Scope, locations, languages and price, line by line.', s3: 'Onboarding.', s3b: 'Delegated access you can revoke, a baseline, and an approved 90-day roadmap.', book: 'Book a strategy call', terms: 'Commercial terms', noSurprises: 'No surprises.', ctaT: 'Not sure which plan fits?', ctaB: 'Book a strategy call and we will recommend a scope based on your market, competitors and goals, or start with the free audit.' },
  fr: { title: 'Forfaits de visibilité et tarifs (CAD)', desc: 'Forfaits Suivi, Fondation, Croissance et Autorité : prix de départ publics, frais de mise en place, options, et ce que chacun comprend ou non.', eyebrow: 'Forfaits et tarifs', h1: 'Une portée claire. Un prix clair.', lede: 'Quatre programmes gérés avec des prix de départ publics. Chacun commence par un appel stratégique et une proposition écrite qui confirme la portée, le nombre d’emplacements, les langues et le prix final avant tout engagement. Aucun paiement en ligne n’est offert, par choix.', home: 'Accueil', plans: 'Forfaits', catalog: 'Forfaits de visibilité gérés', built: 'La composition de chaque forfait.', builtLede: 'Chaque forfait regroupe des niveaux de service précis : l’économie est réelle et vous voyez exactement d’où elle vient.', separately: 'Achetés séparément', planPrice: 'Prix du forfait', mo: '/mois', compare: 'Comparer la portée.', caption: 'Comparaison des forfaits', cap: 'Capacité', inc: 'Inclus', notInc: 'Non inclus', fromMonth: 'À partir de, par mois', setup: 'Mise en place (unique)', none: 'Aucuns', note1: 'Les mandats multisites, multilingues ou dans les secteurs réglementés font l’objet d’une portée sur mesure. La gestion de publicité payante ne fait pas partie de ces forfaits. Chaque service peut aussi être acheté seul : consultez les tarifs sur chaque', note2: 'page de service', addons: 'Options pour tous les forfaits.', month: '/mois', oneTime: ' unique', start: 'Comment commence un mandat', cpo: 'Appel, proposition, intégration.', s1: 'Appel stratégique (30 min, gratuit).', s1b: 'Nous examinons votre marché, vos concurrents et vos objectifs.', s2: 'Proposition écrite en 2 jours ouvrables.', s2b: 'Portée, emplacements, langues et prix, ligne par ligne.', s3: 'Intégration.', s3b: 'Un accès délégué que vous pouvez révoquer, un point de référence et une feuille de route de 90 jours approuvée.', book: 'Réserver un appel stratégique', terms: 'Conditions commerciales', noSurprises: 'Aucune surprise.', ctaT: 'Vous hésitez entre deux forfaits?', ctaB: 'Réservez un appel stratégique : nous vous recommanderons une portée selon votre marché, vos concurrents et vos objectifs. Vous pouvez aussi commencer par l’audit gratuit.' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.title, description: t.desc, path: '/plans', locale: locale === 'fr' ? 'fr' : 'en' });
}

// Capability rows and the plans that include each one.
const ROWS: [string, string, string[]][] = [
  ['Tracked search positions', 'Suivi des positions dans les résultats', ['monitor', 'foundation', 'growth', 'authority']],
  ['AI-answer sampling', 'Échantillonnage des réponses de l’IA', ['monitor', 'foundation', 'growth', 'authority']],
  ['Monthly report', 'Rapport mensuel', ['monitor', 'foundation', 'growth', 'authority']],
  ['Technical SEO audit & fixes', 'Audit et correctifs de SEO technique', ['foundation', 'growth', 'authority']],
  ['Schema implementation', 'Implantation des données structurées', ['foundation', 'growth', 'authority']],
  ['Citation clean-up', 'Nettoyage des citations', ['foundation', 'growth', 'authority']],
  ['GEO / AEO content programme', 'Programme de contenu GEO / AEO', ['growth', 'authority']],
  ['Entity optimization', 'Optimisation des entités', ['growth', 'authority']],
  ['Competitor AI monitoring', 'Suivi des concurrents dans l’IA', ['growth', 'authority']],
  ['Digital authority programme', 'Programme d’autorité numérique', ['authority']],
  ['Reputation programme', 'Programme de réputation', ['authority']],
  ['Dedicated strategist', 'Stratège attitré', ['authority']],
];

export default async function Plans({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = T[locale]; const fr = locale === 'fr'; const P = fr ? '/fr' : '';
  const plans = plansL(locale), planAddons = planAddonsL(locale), commercialTerms = commercialTermsL(locale);
  const $ = (n: number) => moneyL(n, locale);
  const short = (n: string) => n.replace('Visibility ', '').replace('Visibilité ', '');
  const show = site.showPlanPrices;
  const ld = graph({
    '@type': 'OfferCatalog', '@id': `${site.url}${P}/plans#catalog`, name: t.catalog, url: `${site.url}${P}/plans`,
    itemListElement: plans.map((p) => ({ '@type': 'Offer', name: p.name, description: p.for, url: `${site.url}${P}/plans#${p.id}`, priceCurrency: 'CAD', price: p.monthly, priceSpecification: { '@type': 'UnitPriceSpecification', price: p.monthly, priceCurrency: 'CAD', unitText: 'MONTH', billingDuration: 'P1M', valueAddedTaxIncluded: false }, seller: { '@id': `${site.url}/#organization` } })),
  });
  return (
    <>
      {show && <JsonLd data={ld} />}
      <PageHero eyebrow={t.eyebrow} title={t.h1} lede={t.lede} media="AUTH-01" crumbs={[{ name: t.home, path: P || '/' }, { name: t.plans, path: `${P}/plans` }]} />
      <section className="section section--tight">
        <PlanCards plans={plans} show={show} fr={fr} />
      </section>

      {show && (
        <section className="section section--tight" aria-labelledby="value-t">
          <div className="container">
            <h2 className="h2" id="value-t" style={{ marginBottom: 12 }}>{t.built}</h2>
            <p className="lede" style={{ marginBottom: 28 }}>{t.builtLede}</p>
            <div className="grid-4">
              {plans.map((p) => (
                <div key={p.id} className="panel" style={{ padding: 22 }}>
                  <p className="eyebrow eyebrow--red">{short(p.name)}</p>
                  <ul style={{ listStyle: 'none', margin: '14px 0 0', padding: 0, display: 'grid', gap: 8 }}>
                    {p.builtFrom.map((b) => <li key={b.label} className="small" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><span className="muted">{b.label}</span><span style={{ whiteSpace: 'nowrap' }}>{$(b.value)}</span></li>)}
                    <li className="small" style={{ display: 'flex', justifyContent: 'space-between', gap: 12, borderTop: '1px solid var(--line)', paddingTop: 8 }}><span>{t.separately}</span><span style={{ whiteSpace: 'nowrap' }}>{$(p.aLaCarte)}{t.mo}</span></li>
                    <li className="small" style={{ display: 'flex', justifyContent: 'space-between', gap: 12 }}><strong style={{ color: '#fff' }}>{t.planPrice}</strong><strong style={{ color: '#fff', whiteSpace: 'nowrap' }}>{$(p.monthly)}{t.mo}</strong></li>
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section--tight" aria-labelledby="cmp-t">
        <div className="container" style={{ overflowX: 'auto' }}>
          <h2 className="h2" id="cmp-t" style={{ marginBottom: 28 }}>{t.compare}</h2>
          <table style={{ width: '100%', minWidth: 720, borderCollapse: 'collapse' }}>
            <caption className="sr-only">{t.caption}</caption>
            <thead><tr><th scope="col" style={{ textAlign: 'left', padding: 12 }}>{t.cap}</th>{plans.map((p) => <th key={p.id} scope="col" style={{ padding: 12, color: '#fff', fontFamily: 'var(--font-display)' }}>{short(p.name)}</th>)}</tr></thead>
            <tbody>
              {ROWS.map(([en, frl, inc]) => { const r = fr ? frl : en; return  <tr key={r} style={{ borderTop: '1px solid var(--line)' }}><th scope="row" style={{ textAlign: 'left', padding: 12, fontWeight: 400 }}>{r}</th>{plans.map((p) => <td key={p.id} style={{ textAlign: 'center', padding: 12 }}>{inc.includes(p.id) ? <><I.Check width={18} height={18} style={{ color: 'var(--red-text)', display: 'inline' }} /><span className="sr-only">{t.inc}</span></> : <span className="muted" aria-label={t.notInc}>—</span>}</td>)}</tr>; })}
              {show && <tr style={{ borderTop: '1px solid var(--line-strong)' }}><th scope="row" style={{ textAlign: 'left', padding: 12, fontWeight: 600, color: '#fff' }}>{t.fromMonth}</th>{plans.map((p) => <td key={p.id} style={{ textAlign: 'center', padding: 12, color: '#fff', fontFamily: 'var(--font-display)', fontWeight: 800 }}>{$(p.monthly)}</td>)}</tr>}
              {show && <tr style={{ borderTop: '1px solid var(--line)' }}><th scope="row" style={{ textAlign: 'left', padding: 12, fontWeight: 400 }}>{t.setup}</th>{plans.map((p) => <td key={p.id} style={{ textAlign: 'center', padding: 12 }}>{p.setup ? $(p.setup) : t.none}</td>)}</tr>}
            </tbody>
          </table>
          <p className="small muted" style={{ marginTop: 18 }}>{t.note1} <Link href="/services" style={{ color: '#fff', textDecoration: 'underline' }}>{t.note2}</Link>.</p>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="padd-t">
        <div className="container">
          <h2 className="h2" id="padd-t" style={{ marginBottom: 28 }}>{t.addons}</h2>
          <div className="grid-4">
            {planAddons.map((a) => (
              <div key={a.name} className="card">
                <h3>{a.name}</h3>
                <p>{a.desc}</p>
                {show && <p style={{ font: '800 22px/1.1 var(--font-display)', color: '#fff', margin: 'auto 0 0' }}>{a.unit === 'month' ? '+' : ''}{$(a.price)}<span className="small muted">{a.unit === 'month' ? t.month : t.oneTime}</span></p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight" aria-labelledby="terms-t">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div className="panel panel--accent">
            <p className="eyebrow eyebrow--red">{t.start}</p>
            <h2 className="h3" id="terms-t" style={{ margin: '12px 0 8px' }}>{t.cpo}</h2>
            <ol className="checklist" style={{ listStyle: 'none' }}>
              <li><strong>{t.s1}</strong> {t.s1b}</li>
              <li><strong>{t.s2}</strong> {t.s2b}</li>
              <li><strong>{t.s3}</strong> {t.s3b}</li>
            </ol>
            <Link href="/book" className="btn btn-primary btn-sm" style={{ marginTop: 8 }}>{t.book} <I.Arrow /></Link>
          </div>
          <div className="panel">
            <p className="eyebrow">{t.terms}</p>
            <h2 className="h3" style={{ margin: '12px 0 8px' }}>{t.noSurprises}</h2>
            <ul className="checklist small">{commercialTerms.map((c) => <li key={c}>{c}</li>)}</ul>
          </div>
        </div>
      </section>
      <CtaBand locale={locale} title={t.ctaT} body={t.ctaB} />
    </>
  );
}
