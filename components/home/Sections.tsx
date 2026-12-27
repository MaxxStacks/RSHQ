import {DemoPanel} from './DemoPanel'
import './story.css'
import Link from '@/components/ui/LocaleLink';
import type { HomeCopy } from '@/content/home.en';
import * as I from '@/components/icons';
import { Media } from '@/components/ui/Media';
import { AuditForm, type AuditLabels } from '@/components/forms/AuditForm';
import { ChannelExplorer, SerpDemo, GeoDemo, AeoDemo, AioDemo, SchemaDemo, CitationDemo, LocalGrid, PlatformDemo, CompetitiveDemo } from './Demos';
import { industriesL, insightsL, plansL, homeFaqL, moneyL, kindL } from '@/content/i18n';
import { site } from '@/lib/site';

function Head({ eyebrow, title, body, center = false, id }: { eyebrow: string; title: string; body?: string; center?: boolean; id?: string }) {
  return (
    <div className={`section-head reveal${center ? ' section-head--center' : ''}`}>
      <p className="eyebrow eyebrow--red">{eyebrow}</p>
      <h2 className="h2" id={id}>{title}</h2>
      {body && <p className="lede">{body}</p>}
    </div>
  );
}

// Short card titles so all six homepage industry cards stay on one line.
const CARD_NAME: Record<'en' | 'fr', Record<string, string>> = {
  en: { 'rv-dealerships': 'RV Dealerships', automotive: 'Auto Dealers', 'home-services': 'Home Services', healthcare: 'Healthcare', legal: 'Legal Services', manufacturing: 'Manufacturing' },
  fr: { 'rv-dealerships': 'Concessions VR', automotive: 'Automobile', 'home-services': 'Résidentiel', healthcare: 'Santé', legal: 'Juridique', manufacturing: 'Manufacturier' },
};

// Short card titles and summaries so the homepage insight cards line up (one-line title, equal-length summary).
const INSIGHT_CARD: Record<'en' | 'fr', Record<string, [string, string]>> = {
  en: {
    'seo-geo-aeo-aio-explained': ['SEO, GEO, AEO and AIO', 'What each discipline covers, where the four overlap and which one deserves your attention and budget first.'],
    'how-ai-assistants-choose-businesses': ['How AI picks businesses', 'What AI providers have said publicly about recommendations, what is still unknown and the steps worth taking now.'],
    'structured-data-checklist-local-businesses': ['A structured data checklist', 'The schema types most local businesses need, the properties that matter and how to validate your markup properly.'],
    'citation-consistency-nap-accuracy': ['Why NAP accuracy matters', 'Why consistent business details across directories still matter to search and AI, and how to audit and fix them.'],
    'bilingual-search-canada-english-french': ['Bilingual search in Canada', 'How to get found in both English and French across search engines, maps and AI assistants for Canadian markets.'],
  },
  fr: {
    'seo-geo-aeo-aio-explained': ['SEO, GEO, AEO et AIO', 'Ce que couvre chaque discipline, leurs recoupements et laquelle mérite votre attention et votre budget en premier.'],
    'how-ai-assistants-choose-businesses': ['Comment l’IA recommande', 'Ce que les fournisseurs d’IA ont dit des recommandations, ce qui reste inconnu et les gestes à poser dès maintenant.'],
    'structured-data-checklist-local-businesses': ['Les données structurées', 'Les types de schéma utiles aux entreprises locales, les propriétés qui comptent et comment bien valider le balisage.'],
    'citation-consistency-nap-accuracy': ['Pourquoi le NAP compte', 'Pourquoi la cohérence de vos coordonnées dans les annuaires compte encore pour la recherche, et comment la corriger.'],
    'bilingual-search-canada-english-french': ['La recherche bilingue', 'Comment être trouvé en anglais et en français dans les moteurs, les cartes et les assistants d’IA au Canada.'],
  },
};

function Points({ items }: { items: string[] }) {
  return <ul className="checklist">{items.map((p) => <li key={p}>{p}</li>)}</ul>;
}

/** Full-bleed scene section with copy on one side and a demo on the other. */
function ServiceScene({ fr, id, media, c, demo, reverse = false, href, scrim }: { fr: boolean; id: string; media: string; c: { eyebrow: string; title: string; body: string; points: string[]; cta: string }; demo: React.ReactNode; reverse?: boolean; href: string; scrim?: string }) {
  return (
    <section className={`section chapter ${reverse?'left-art':''}`} id={id} aria-labelledby={`${id}-t`} style={{ isolation: 'isolate', ['--scene-scrim' as string]: scrim ?? (reverse ? 'linear-gradient(270deg, rgba(8,8,8,.95) 0%, rgba(8,8,8,.78) 42%, rgba(8,8,8,.35) 75%)' : undefined) }}>
      <div className="scene-bg" aria-hidden="true"><Media id={media} mobileId={`${media}-P`} alt="" sizes="100vw" /></div>
      <div className={`container split${reverse ? ' split--rev' : ''}`}>
        <div className="reveal">
          <p className="eyebrow eyebrow--red">{c.eyebrow}</p>
          <h2 className="h2" id={`${id}-t`} style={{ margin: '18px 0 22px' }}>{c.title}</h2>
          <p className="lede">{c.body}</p>
          <Points items={c.points} />
          <div className="chapter-actions"><Link href={href} className="btn btn-primary">{c.cta} <I.Arrow /></Link><DemoPanel fr={fr} title={c.eyebrow}>{demo}</DemoPanel></div>
        </div>
        <div aria-hidden="true"/>
      </div>
    </section>
  );
}

export function HomeSections({ c, auditLabels, locale }: { c: HomeCopy; auditLabels?: AuditLabels; locale: 'en' | 'fr' }) {
  const L = (p: string) => p; // LocaleLink adds /fr on French pages
  const industries = industriesL(locale), insights = insightsL(locale), plans = plansL(locale), homeFaq = homeFaqL(locale);
  return (
    <div className="story">
      {/* 3 — discovery ecosystem */}
      <section className="section" id="ecosystem" aria-labelledby="eco-t" style={{ isolation: 'isolate', ['--scene-scrim' as string]: 'linear-gradient(180deg, rgba(8,8,8,.25), rgba(8,8,8,.55) 55%, rgba(8,8,8,.96) 80%)' }}>
        <div className="scene-bg" aria-hidden="true"><Media id="ECO-01" mobileId="ECO-01-P" alt="" sizes="100vw" /></div>
        <div className="container">
          <div className="split" style={{ alignItems: 'end', marginBottom: 'clamp(160px, 22vw, 380px)' }}>
            <Head eyebrow={c.eco.eyebrow} title={c.eco.title} body={c.eco.body} id="eco-t" />
            <p className="small muted reveal ruled" style={{ maxWidth: '46ch', justifySelf: 'end' }}>{c.eco.note}</p>
          </div>
          <div className="reveal"><ChannelExplorer c={c.eco} /></div>
        </div>
      </section>

      {/* 4 — free audit */}
      <section className="section" id="audit" aria-labelledby="audit-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal" style={{ position: 'sticky', top: 120 }}>
            <p className="eyebrow eyebrow--red">{c.audit.eyebrow}</p>
            <h2 className="h2" id="audit-t" style={{ margin: '18px 0 22px' }}>{c.audit.title}</h2>
            <p className="lede">{c.audit.body}</p>
            <Points items={c.audit.assessed} />
            <p className="small muted ruled">{c.audit.notAssessed}</p>
          </div>
          <div className="reveal"><AuditForm labels={auditLabels} locale={locale} /></div>
        </div>
      </section>

      {/* 5–8 flagship search & AI disciplines */}
      <ServiceScene fr={locale==='fr'} id="seo" media="SEO-01" c={c.seo} href="/services/seo" demo={<SerpDemo c={c.seo.demo} />} reverse />
      <ServiceScene fr={locale==='fr'} id="geo" media="GEO-01" c={c.geo} href="/services/geo" demo={<GeoDemo c={c.geo.demo} />} />
      <ServiceScene fr={locale==='fr'} id="aeo" media="AEO-01" c={c.aeo} href="/services/aeo" demo={<AeoDemo c={c.aeo.demo} />} reverse />
      <ServiceScene fr={locale==='fr'} id="aio" media="AIO-01" c={c.aio} href="/services/aio" demo={<AioDemo c={c.aio.demo} />} />

      {/* 9 — schema: knowledge graph */}
      <section className="section chapter" id="schema" aria-labelledby="schema-t" style={{ isolation: 'isolate' }}>
        <div className="scene-bg" aria-hidden="true" style={{ opacity: 0.55 }}><Media id="SCHEMA-01" mobileId="SCHEMA-01-P" alt="" sizes="100vw" /></div>
        <div className="container">
          <div className="split" style={{ marginBottom: 40 }}>
            <Head eyebrow={c.schema.eyebrow} title={c.schema.title} body={c.schema.body} id="schema-t" />
            <div className="reveal"><Points items={c.schema.points} /><p className="small notice">{c.schema.caveat}</p><Link href="/services/schema" className="btn btn-primary" style={{ marginTop: 20 }}>{c.schema.cta} <I.Arrow /></Link></div>
          </div>
          <DemoPanel fr={locale==='fr'} title={c.schema.eyebrow}><SchemaDemo c={c.schema.demo} /></DemoPanel>
        </div>
      </section>

      {/* 10 — citations */}
      <ServiceScene fr={locale==='fr'} id="citations" media="CIT-01" c={c.citations} href="/services/citation-management" demo={<CitationDemo c={c.citations.demo} />} reverse />

      {/* 11 — local */}
      <ServiceScene fr={locale==='fr'} id="local" media="LOCAL-01" c={c.local} href="/services/local-seo" demo={<LocalGrid c={c.local.demo} />} />

      {/* 12 — authority: wide scene, two-column principles */}
      <section className="section" id="authority" aria-labelledby="auth-t" style={{ isolation: 'isolate', ['--scene-scrim' as string]: 'linear-gradient(90deg, rgba(8,8,8,.15), rgba(8,8,8,.55) 50%, rgba(8,8,8,.95) 75%)' }}>
        <div className="scene-bg" aria-hidden="true"><Media id="AUTH-01" mobileId="AUTH-01-P" alt="" sizes="100vw" /></div>
        <div className="container split split--rev">
          <div className="reveal">
            <p className="eyebrow eyebrow--red">{c.authority.eyebrow}</p>
            <h2 className="h2" id="auth-t" style={{ margin: '18px 0 22px' }}>{c.authority.title}</h2>
            <p className="lede">{c.authority.body}</p>
            <div className="grid-2" style={{ marginTop: 28 }}>
              <div><p className="eyebrow" style={{ marginBottom: 6 }}>{c.authority.doTitle}</p><Points items={c.authority.do} /></div>
              <div><p className="eyebrow" style={{ marginBottom: 14 }}>{c.authority.dontTitle}</p><ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 12 }}>{c.authority.dont.map((d) => <li key={d} style={{ display: 'flex', gap: 10, color: 'var(--muted)' }}><I.Close width={16} height={16} style={{ color: '#ff3640', flex: 'none', marginTop: 4 }} />{d}</li>)}</ul></div>
            </div>
            <Link href="/services/digital-authority" className="btn btn-primary" style={{ marginTop: 12 }}>{c.authority.cta} <I.Arrow /></Link>
          </div>
          <div aria-hidden="true" />
        </div>
      </section>

      {/* 13 — platform demo */}
      <section className="section" id="platform" aria-labelledby="plat-t" style={{ isolation: 'isolate', ['--scene-scrim' as string]: 'linear-gradient(180deg, rgba(8,8,8,.5), rgba(8,8,8,.88))' }}>
        <div className="scene-bg" aria-hidden="true"><Media id="PLATFORM-01" mobileId="PLATFORM-01-P" alt="" sizes="100vw" /></div>
        <div className="container">
          <Head eyebrow={c.platform.eyebrow} title={c.platform.title} body={c.platform.body} id="plat-t" center />
          <div className="reveal" style={{ maxWidth: 1080, margin: '0 auto' }}><PlatformDemo c={c.platform} /></div>
          <p style={{ textAlign: 'center', marginTop: 28 }}><Link href="/services/ai-visibility-monitoring" className="btn btn-outline">{c.platform.cta} <I.Arrow /></Link></p>
        </div>
      </section>

      {/* 14 — competitive */}
      <section className="section" id="competitive" aria-labelledby="comp-t" style={{ isolation: 'isolate' }}>
        <div className="scene-bg" aria-hidden="true" style={{ opacity: 0.7 }}><Media id="COMP-01" mobileId="COMP-01-P" alt="" sizes="100vw" /></div>
        <div className="container split split--rev">
          <div className="reveal">
            <p className="eyebrow eyebrow--red">{c.competitive.eyebrow}</p>
            <h2 className="h2" id="comp-t" style={{ margin: '18px 0 22px' }}>{c.competitive.title}</h2>
            <p className="lede">{c.competitive.body}</p>
            <Link href="/services/competitive-intelligence" className="btn btn-primary" style={{ marginTop: 18 }}>{c.competitive.cta} <I.Arrow /></Link>
          </div>
          <div className="reveal"><CompetitiveDemo c={c.competitive} /></div>
        </div>
      </section>

      {/* 15 — industries */}
      <section className="section" id="industries" aria-labelledby="ind-t">
        <div className="container">
                    <Head eyebrow={c.industries.eyebrow} title={c.industries.title} body={c.industries.body} id="ind-t" />
          <div className="grid-3">
            {industries.map((ind, k) => {
              const Icon = [I.IcoRV, I.IcoCar, I.IcoHome, I.IcoHealth, I.IcoLegal, I.IcoFactory][k] ?? I.IcoBuilding;
              return (
                <Link key={ind.slug} href={`/industries/${ind.slug}`} className="card reveal" style={{ padding: 0, overflow: 'hidden' }}>
                  <div className="figure-frame" style={{ aspectRatio: '16/8', border: 0 }}><Media id={ind.media} alt="" sizes="(max-width: 900px) 100vw, 33vw" /></div>
                  <div style={{ padding: 24, display: 'grid', gap: 10 }}>
                    <Icon className="card-icon" />
                    <h3>{CARD_NAME[locale][ind.slug] ?? ind.name}</h3>
                    <p>{ind.challenges[0].title}: {ind.challenges[0].body.split('. ')[0]}.</p>
                    <span className="card-more">{locale === 'fr' ? 'Voir la solution' : 'See the approach'} <I.Arrow /></span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 16 — methodology */}
      <section className="section" id="how-it-works" aria-labelledby="method-t">
        <div className="container">
          <Head eyebrow={c.method.eyebrow} title={c.method.title} id="method-t" />
          <ol className="steps reveal">
            {c.method.steps.map((s) => <li key={s.t}><h3>{s.t}</h3><p>{s.b}</p><p className="small" style={{ color: 'var(--titanium)' }}><I.Check width={14} height={14} style={{ display: 'inline', color: 'var(--red-text)', verticalAlign: -2 }} /> {s.d}</p></li>)}
          </ol>
        </div>
      </section>

      {/* 17 — plans */}
      <section className="section" id="plans" aria-labelledby="plans-t">
        <div className="container">
                    <Head eyebrow={c.plans.eyebrow} title={c.plans.title} body={c.plans.body} id="plans-t" />
          <div className="grid-4">
            {plans.map((p) => (
              <article key={p.id} className="card reveal" aria-labelledby={`plan-${p.id}`}>
                <h3 id={`plan-${p.id}`}>{p.name}</h3>
                {site.showPlanPrices ? <p style={{ font: '800 26px/1.1 var(--font-display)', color: '#fff', margin: '4px 0' }}>{c.plans.from} {moneyL(p.monthly, locale)}<span className="small muted">{c.plans.perMonth}</span></p> : <p className="eyebrow" style={{ color: 'var(--titanium)', margin: '2px 0 4px' }}>{p.cadence} · {c.plans.priceNote}</p>}
                {site.showPlanPrices && <span className="small muted">{p.setup ? `+ ${moneyL(p.setup, locale)} ${c.plans.setup}` : c.plans.noSetup}</span>}
                <p>{p.for}</p>
                <ul className="checklist small" style={{ margin: '8px 0 6px' }}>{p.includes.slice(0, 4).map((x) => <li key={x}>{x}</li>)}</ul>
                <Link href={`/plans#${p.id}`} className="btn btn-text btn-sm" style={{ alignSelf: 'flex-start', minHeight: 32, marginBottom: 10 }}><span className="u">{locale === 'fr' ? 'En savoir plus' : 'Learn more'}</span></Link>
                <Link href={`/book?plan=${p.id}`} className="btn btn-outline btn-sm" style={{ marginTop: 'auto' }}>{c.plans.cta} <I.Arrow /></Link>
              </article>
            ))}
          </div>
          <p style={{ marginTop: 26 }}><Link href="/plans" className="btn btn-text"><span className="u">{c.plans.compare}</span> <I.Arrow /></Link></p>
        </div>
      </section>

      {/* 18 — intelligence centre */}
      <section className="section" id="insights" aria-labelledby="ins-t">
        <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 24, flexWrap: 'wrap' }}>
            <Head eyebrow={c.insights.eyebrow} title={c.insights.title} body={c.insights.body} id="ins-t" />
            <Link href="/insights" className="btn btn-outline" style={{ marginBottom: 64 }}>{c.insights.all} <I.Arrow /></Link>
          </div>
          <div className="grid-3">
            {insights.slice(0, 3).map((a,idx) => (
              <Link key={a.slug} href={`/insights/${a.slug}`} className="card reveal">
                <div className="figure-frame"><Media id={['CIT-01','GEO-01','LOCAL-01'][insights.indexOf(a)]||'ECO-01'} alt=""/></div><span className="eyebrow eyebrow--red">{kindL(a.kind, locale)} · {a.readingMinutes} min</span>
                <h3>{INSIGHT_CARD[locale][a.slug]?.[0] ?? a.title}</h3>
                <p>{INSIGHT_CARD[locale][a.slug]?.[1] ?? a.summary}</p>
                <span className="card-more">{c.insights.read} <I.Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 19 — FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-t">
        <div className="container split" style={{ alignItems: 'start' }}>
          <div className="reveal" style={{ position: 'sticky', top: 120 }}>
                        <p className="eyebrow eyebrow--red">{c.faq.eyebrow}</p>
            <h2 className="h2" id="faq-t" style={{ margin: '18px 0 22px' }}>{c.faq.title}</h2>
            <nav aria-label={locale === 'fr' ? 'Catégories de la FAQ' : 'FAQ categories'}><ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 8 }}>{homeFaq.map((g) => <li key={g.id}><a href={`#faq-${g.id}`} className="btn-text" style={{ color: 'var(--body)' }}>{g.title}</a></li>)}</ul></nav>
          </div>
          <div>
            {homeFaq.map((g) => (
              <div key={g.id} id={`faq-${g.id}`} style={{ marginBottom: 36 }}>
                <h3 className="eyebrow" style={{ marginBottom: 12 }}>{g.title}</h3>
                <div className="faq">{g.items.map((it) => <details key={it.q}><summary>{it.q}</summary><div className="faq-a"><p>{it.a}</p></div></details>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 20 — final conversion environment */}
      <section className="section" id="start" aria-labelledby="final-t" style={{ isolation: 'isolate', minHeight: '86svh', display: 'flex', alignItems: 'center', ['--scene-scrim' as string]: 'linear-gradient(90deg, rgba(8,8,8,.95) 0%, rgba(8,8,8,.75) 38%, rgba(8,8,8,0) 70%)' }}>
        <div className="scene-bg" aria-hidden="true"><Media id="CTA-01" mobileId="CTA-01-P" alt="" sizes="100vw" /></div>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 720 }}>
            <p className="eyebrow eyebrow--red">{c.final.eyebrow}</p>
            <h2 className="display" id="final-t" style={{ margin: '20px 0 24px' }}>{c.final.title}</h2>
            <p className="lede">{c.final.body}</p>
            <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', margin: '30px 0 36px' }}>
              <Link href={L('/visibility-audit')} className="btn btn-primary">{c.final.primary} <I.Arrow /></Link>
              <Link href={L('/contact')} className="btn btn-outline">{c.final.secondary}</Link>
            </div>
            <ul className="grid-3" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {c.final.options.map((o) => <li key={o.t} className="ruled" style={{ paddingLeft: 16 }}><b style={{ color: '#fff', display: 'block' }}>{o.t}</b><span className="small muted">{o.b}</span></li>)}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
