import { homeEn } from "@/content/home.en";
import { homeFr } from "@/content/home.fr";
import { frAuditLabels } from "@/lib/fr-labels";
import { auditLabelsEn } from "@/components/forms/AuditForm";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
export const metadata = {
  title: { absolute: "Rank Sniper HQ | V2" },
  robots: { index: false, follow: false },
};

export default async function Preview({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === "fr";
  const base: HomeCopy = fr ? homeFr : homeEn;
  const c: HomeCopy = {
    ...base,
    hero: {
      ...base.hero,
      support: fr
        ? "Quand vos clients demandent conseil à Google ou à ChatGPT, quelles entreprises sont recommandées? Comparez votre présence et repérez les améliorations prioritaires."
        : "When customers ask Google or ChatGPT who to hire, does your business make the shortlist? See who appears and what to improve first.",
      primary: fr ? "Audit gratuit du site" : "Free website audit",
      secondary: fr ? "Comparer" : "See a comparison",
    },
    competitive: {
      ...base.competitive,
      title: fr ? "Qui décroche une place?" : "Who makes the shortlist?",
      body: fr
        ? "Comparez les mentions dans les réponses IA, les avis et la visibilité locale. Ces exemples fictifs illustrent les écarts à examiner."
        : "Your strongest competitor on Google Maps might rarely appear in AI answers. Compare the sample businesses below to see where the gap opens up.",
    },
    audit: {
      ...base.audit,
      title: fr
        ? "Votre site est-il accessible?"
        : "Can search engines read your site?",
    },
    platform: {
      ...base.platform,
      title: fr ? "Suivez les résultats." : "What changed this month?",
    },
    industries: {
      ...base.industries,
      title: fr
        ? "Les questions de votre clientèle."
        : "How customers choose in your industry.",
    },
    final: {
      ...base.final,
      title: fr
        ? "Faites le point sur votre visibilité."
        : "Find your first opportunity.",
    },
  };
  return (
    <>
      <PreviewHero copy={c.hero} />
      <PreviewSections
        c={c}
        locale={locale}
        auditLabels={fr ? frAuditLabels() : auditLabelsEn}
      />
    </>
  );
}

import { stripServices } from "@/content/nav";
import { Signals } from "@/components/home/Signals";
import { Motion } from "@/components/home/Motion";
import "@/components/home/cinema.css";
const icons = {
  IcoSEO: I.IcoSEO,
  IcoGEO: I.IcoGEO,
  IcoAEO: I.IcoAEO,
  IcoAIO: I.IcoAIO,
  IcoSchema: I.IcoSchema,
  IcoCitation: I.IcoCitation,
};
function PreviewHero({ copy }: { copy: HomeCopy["hero"]; prefix?: string }) {
  return (
    <section className="cinema" aria-labelledby="hero-title">
      <div className="frame">
        <div className="stage">
          <div className="scene">
            <img
              src="/art/atrium.webp"
              alt=""
              width="1672"
              height="941"
              fetchPriority="high"
            />
            <Motion />
            <Signals copy={copy} />
          </div>
          <div className="copy">
            <div className="trail">
              {copy.eyebrow.map((s, i) => (
                <span key={s}>
                  {i > 0 && <i> / </i>}
                  {s}
                </span>
              ))}
            </div>
            <h1 id="hero-title">
              {copy.lines.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </h1>
            <p>{copy.support}</p>
            <div className="actions">
              <Link href={"#audit"}>
                {copy.primary}
                <span>→</span>
              </Link>
              <a className="watch" href="#competitive">
                <b>▷</b>
                <span>{copy.secondary}</span>
              </a>
            </div>
          </div>
          <nav className="disciplines" aria-label="Services">
            {stripServices.map((s, i) => {
              const Icon = icons[s.icon];
              return (
                <Link key={s.code} href={s.href}>
                  <Icon />
                  <div>
                    <b>{s.code}</b>
                    <small>{copy.strip[i].sub}</small>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}

import { DemoPanel } from "@/components/home/DemoPanel";
import "@/components/home/story.css";
import Link from "@/components/ui/LocaleLink";
import type { HomeCopy } from "@/content/home.en";
import * as I from "@/components/icons";
import { Media } from "@/components/ui/Media";
import { AuditForm, type AuditLabels } from "@/components/forms/AuditForm";
import {
  ChannelExplorer,
  SerpDemo,
  GeoDemo,
  AeoDemo,
  AioDemo,
  SchemaDemo,
  CitationDemo,
  LocalGrid,
  PlatformDemo,
  CompetitiveDemo,
} from "@/components/home/Demos";
import { industriesL, insightsL, homeFaqL, kindL } from "@/content/i18n";

function Head({
  eyebrow,
  title,
  body,
  center = false,
  id,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  center?: boolean;
  id?: string;
}) {
  return (
    <div
      className={`section-head reveal${center ? " section-head--center" : ""}`}
    >
      <p className="eyebrow eyebrow--red">{eyebrow}</p>
      <h2 className="h2" id={id}>
        {title}
      </h2>
      {body && <p className="lede">{body}</p>}
    </div>
  );
}

// Short card titles so all six homepage industry cards stay on one line.
const CARD_NAME: Record<"en" | "fr", Record<string, string>> = {
  en: {
    "rv-dealerships": "RV Dealerships",
    automotive: "Auto Dealers",
    "home-services": "Home Services",
    healthcare: "Healthcare",
    legal: "Legal Services",
    manufacturing: "Manufacturing",
  },
  fr: {
    "rv-dealerships": "Concessions VR",
    automotive: "Automobile",
    "home-services": "Résidentiel",
    healthcare: "Santé",
    legal: "Juridique",
    manufacturing: "Manufacturier",
  },
};

// Short card titles and summaries so the homepage insight cards line up (one-line title, equal-length summary).
const INSIGHT_CARD: Record<"en" | "fr", Record<string, [string, string]>> = {
  en: {
    "seo-geo-aeo-aio-explained": [
      "SEO, GEO, AEO and AIO",
      "What each discipline covers, where the four overlap and which one deserves your attention and budget first.",
    ],
    "how-ai-assistants-choose-businesses": [
      "How AI picks businesses",
      "What AI providers have said publicly about recommendations, what is still unknown and the steps worth taking now.",
    ],
    "structured-data-checklist-local-businesses": [
      "A structured data checklist",
      "The schema types most local businesses need, the properties that matter and how to validate your markup properly.",
    ],
    "citation-consistency-nap-accuracy": [
      "Why NAP accuracy matters",
      "Why consistent business details across directories still matter to search and AI, and how to audit and fix them.",
    ],
    "bilingual-search-canada-english-french": [
      "Bilingual search in Canada",
      "How to get found in both English and French across search engines, maps and AI assistants for Canadian markets.",
    ],
  },
  fr: {
    "seo-geo-aeo-aio-explained": [
      "SEO, GEO, AEO et AIO",
      "Ce que couvre chaque discipline, leurs recoupements et laquelle mérite votre attention et votre budget en premier.",
    ],
    "how-ai-assistants-choose-businesses": [
      "Comment l’IA recommande",
      "Ce que les fournisseurs d’IA ont dit des recommandations, ce qui reste inconnu et les gestes à poser dès maintenant.",
    ],
    "structured-data-checklist-local-businesses": [
      "Les données structurées",
      "Les types de schéma utiles aux entreprises locales, les propriétés qui comptent et comment bien valider le balisage.",
    ],
    "citation-consistency-nap-accuracy": [
      "Pourquoi le NAP compte",
      "Pourquoi la cohérence de vos coordonnées dans les annuaires compte encore pour la recherche, et comment la corriger.",
    ],
    "bilingual-search-canada-english-french": [
      "La recherche bilingue",
      "Comment être trouvé en anglais et en français dans les moteurs, les cartes et les assistants d’IA au Canada.",
    ],
  },
};

function Points({ items }: { items: string[] }) {
  return (
    <ul className="checklist">
      {items.map((p) => (
        <li key={p}>{p}</li>
      ))}
    </ul>
  );
}

/** Full-bleed scene section with copy on one side and a demo on the other. */
function ServiceScene({
  fr,
  id,
  media,
  c,
  demo,
  reverse = false,
  href,
  scrim,
}: {
  fr: boolean;
  id: string;
  media: string;
  c: {
    eyebrow: string;
    title: string;
    body: string;
    points: string[];
    cta: string;
  };
  demo: React.ReactNode;
  reverse?: boolean;
  href: string;
  scrim?: string;
}) {
  return (
    <section
      className={`section chapter ${reverse ? "left-art" : ""}`}
      id={id}
      aria-labelledby={`${id}-t`}
      style={{
        isolation: "isolate",
        ["--scene-scrim" as string]:
          scrim ??
          (reverse
            ? "linear-gradient(270deg, rgba(8,8,8,.95) 0%, rgba(8,8,8,.78) 42%, rgba(8,8,8,.35) 75%)"
            : undefined),
      }}
    >
      <div className="scene-bg" aria-hidden="true">
        <Media id={media} mobileId={`${media}-P`} alt="" sizes="100vw" />
      </div>
      <div className={`container split${reverse ? " split--rev" : ""}`}>
        <div className="reveal">
          <p className="eyebrow eyebrow--red">{c.eyebrow}</p>
          <h2 className="h2" id={`${id}-t`} style={{ margin: "18px 0 22px" }}>
            {c.title}
          </h2>
          <p className="lede">{c.body}</p>
          <Points items={c.points} />
          <div className="chapter-actions">
            <Link href={href} className="btn btn-primary">
              {c.cta} <I.Arrow />
            </Link>
            <DemoPanel fr={fr} title={c.eyebrow}>
              {demo}
            </DemoPanel>
          </div>
        </div>
        <div aria-hidden="true" />
      </div>
    </section>
  );
}

function PreviewSections({
  c,
  auditLabels,
  locale,
}: {
  c: HomeCopy;
  auditLabels?: AuditLabels;
  locale: "en" | "fr";
}) {
  const t = (en: string, fr: string) => (locale === "fr" ? fr : en);
  const L = (p: string) => p; // LocaleLink adds /fr on French pages
  const industries = industriesL(locale),
    insights = insightsL(locale),
    homeFaq = homeFaqL(locale);
  return (
    <div className="story">
      <div
        className="container"
        style={{
          display: "flex",
          gap: "12px 28px",
          justifyContent: "center",
          flexWrap: "wrap",
          paddingBlock: 20,
          fontSize: 14,
        }}
      >
        <Link href="/">← V1</Link>
        <b style={{ color: "#ff4554" }}>V2</b>
        <a href="#competitive">{t("Compare", "Comparer")}</a>
        <a href="#audit">{t("Audit", "Audit")}</a>
        <a href="#work-example">{t("Sample work", "Exemple")}</a>
        <a href="#platform">{t("Dashboard", "Tableau de bord")}</a>
        <a href="#plans">{t("Pricing", "Tarifs")}</a>
      </div>

      {/* 14 — competitive */}
      <section
        className="section"
        id="competitive"
        aria-labelledby="comp-t"
        style={{ isolation: "isolate" }}
      >
        <div className="scene-bg" aria-hidden="true" style={{ opacity: 0.7 }}>
          <Media id="COMP-01" mobileId="COMP-01-P" alt="" sizes="100vw" />
        </div>
        <div className="container split split--rev">
          <div className="reveal">
            <p className="eyebrow eyebrow--red">{c.competitive.eyebrow}</p>
            <h2 className="h2" id="comp-t" style={{ margin: "18px 0 22px" }}>
              {c.competitive.title}
            </h2>
            <p className="lede">{c.competitive.body}</p>
            <Link
              href="/services/competitive-intelligence"
              className="btn btn-primary"
              style={{ marginTop: 18 }}
            >
              {c.competitive.cta} <I.Arrow />
            </Link>
          </div>
          <div className="reveal">
            <CompetitiveDemo c={c.competitive} />
          </div>
        </div>
      </section>

      {/* 4 — free audit */}
      <section className="section" id="audit" aria-labelledby="audit-t">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="reveal" style={{ position: "sticky", top: 120 }}>
            <p className="eyebrow eyebrow--red">{c.audit.eyebrow}</p>
            <h2 className="h2" id="audit-t" style={{ margin: "18px 0 22px" }}>
              {c.audit.title}
            </h2>
            <p className="lede">{c.audit.body}</p>
            <Points items={c.audit.assessed} />
            <p className="small muted ruled">{c.audit.notAssessed}</p>
          </div>
          <div className="reveal">
            <AuditForm labels={auditLabels} locale={locale} />
          </div>
        </div>
      </section>

      {/* 3 — discovery ecosystem */}
      <section
        className="section"
        id="ecosystem"
        aria-labelledby="eco-t"
        style={{
          isolation: "isolate",
          ["--scene-scrim" as string]:
            "linear-gradient(180deg, rgba(8,8,8,.25), rgba(8,8,8,.55) 55%, rgba(8,8,8,.96) 80%)",
        }}
      >
        <div className="scene-bg" aria-hidden="true">
          <Media id="ECO-01" mobileId="ECO-01-P" alt="" sizes="100vw" />
        </div>
        <div className="container">
          <div
            className="split"
            style={{
              alignItems: "end",
              marginBottom: "clamp(160px, 22vw, 380px)",
            }}
          >
            <Head
              eyebrow={c.eco.eyebrow}
              title={c.eco.title}
              body={c.eco.body}
              id="eco-t"
            />
            <p
              className="small muted reveal ruled"
              style={{ maxWidth: "46ch", justifySelf: "end" }}
            >
              {c.eco.note}
            </p>
          </div>
          <div className="reveal">
            <ChannelExplorer c={c.eco} />
          </div>
        </div>
      </section>

      {/* 13 — platform demo */}
      <section
        className="section"
        id="platform"
        aria-labelledby="plat-t"
        style={{
          isolation: "isolate",
          ["--scene-scrim" as string]:
            "linear-gradient(180deg, rgba(8,8,8,.5), rgba(8,8,8,.88))",
        }}
      >
        <div className="scene-bg" aria-hidden="true">
          <Media
            id="PLATFORM-01"
            mobileId="PLATFORM-01-P"
            alt=""
            sizes="100vw"
          />
        </div>
        <div className="container">
          <Head
            eyebrow={c.platform.eyebrow}
            title={c.platform.title}
            body={c.platform.body}
            id="plat-t"
            center
          />
          <div className="reveal" style={{ maxWidth: 1080, margin: "0 auto" }}>
            <PlatformDemo c={c.platform} />
          </div>
          <p style={{ textAlign: "center", marginTop: 28 }}>
            <Link
              href="/services/ai-visibility-monitoring"
              className="btn btn-outline"
            >
              {c.platform.cta} <I.Arrow />
            </Link>
          </p>
        </div>
      </section>

      <section
        className="section"
        id="work-example"
        style={{ isolation: "isolate" }}
      >
        <div className="scene-bg" style={{ opacity: 0.38 }}>
          <Media id="SCHEMA-01" alt="" sizes="100vw" />
        </div>
        <div className="container split">
          <div>
            <Head
              id="work-t"
              eyebrow={t(
                "Inside an optimization · example",
                "Exemple d’optimisation",
              )}
              title={t(
                "From a missed mention to a useful edit.",
                "Une réponse plus précise.",
              )}
              body={t(
                "“Which Toronto dentists take evening appointments?” A clinic offers late visits, but its booking calendar stops at 5 pm. Follow the work from the first check to the next report.",
                "« Quel dentiste à Toronto offre des rendez-vous le soir? » Une clinique en offre, mais son calendrier en ligne s’arrête à 17 h. Voici les étapes proposées.",
              )}
            />
            <a className="btn btn-outline" href="#plans">
              {t("Compare plans", "Comparer les forfaits")} <I.Arrow />
            </a>
          </div>
          <div
            className="card reveal"
            style={{
              background: "rgba(9,9,11,.92)",
              padding: "clamp(20px,3vw,44px)",
              borderTop: "2px solid #ec0010",
            }}
          >
            <p className="eyebrow eyebrow--red">
              {t(
                "Sample work order / Dental clinic",
                "Exemple de mandat / Clinique dentaire",
              )}
            </p>
            {[
              [
                t("Confirm the hours", "Confirmer les heures"),
                t(
                  "Reception confirms that Thursday appointments run until 8 pm and must be booked by phone.",
                  "La réception confirme que les rendez-vous du jeudi soir, jusqu’à 20 h, se réservent par téléphone.",
                ),
              ],
              [
                t("Review the edit", "Réviser le texte"),
                t(
                  "“Need a visit after work? Call reception to book a Thursday appointment until 8 pm. You can book daytime visits online.”",
                  "« Besoin d’un rendez-vous après le travail? Appelez pour réserver le jeudi jusqu’à 20 h. Les visites de jour se réservent en ligne. »",
                ),
              ],
              [
                t("Approve and publish", "Approuver et publier"),
                t(
                  "After approval, add the wording beside the booking button and check that the contact page and listings agree.",
                  "Après approbation, ajouter le texte près du bouton de réservation et vérifier les coordonnées dans les annuaires.",
                ),
              ],
              [
                t(
                  "Verify the next answers",
                  "Vérifier les prochaines réponses",
                ),
                t(
                  "Repeat the same question. Record the answer, date and sources. Flag any listing that still shows a 5 pm closing time.",
                  "Répéter la question et consigner la réponse, la date et les sources. Repérer les fiches qui indiquent toujours 17 h.",
                ),
              ],
            ].map(([title, body], i) => (
              <details
                key={title}
                open={i === 1}
                style={{
                  padding: "20px 0",
                  borderBottom: "1px solid #ffffff26",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                  }}
                >
                  <span style={{ color: "#ff5260" }}>0{i + 1}　</span>
                  {title}
                </summary>
                <p style={{ marginTop: 15, lineHeight: 1.65 }}>{body}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      {/* 16 — methodology */}
      <section className="section" id="how-it-works" aria-labelledby="method-t">
        <div className="container">
          <Head
            eyebrow={c.method.eyebrow}
            title={c.method.title}
            id="method-t"
          />
          <ol className="steps reveal">
            {c.method.steps.map((s) => (
              <li key={s.t}>
                <h3>{s.t}</h3>
                <p>{s.b}</p>
                <p className="small" style={{ color: "var(--titanium)" }}>
                  <I.Check
                    width={14}
                    height={14}
                    style={{
                      display: "inline",
                      color: "var(--red-text)",
                      verticalAlign: -2,
                    }}
                  />{" "}
                  {s.d}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5–8 flagship search & AI disciplines */}
      <ServiceScene
        fr={locale === "fr"}
        id="seo"
        media="SEO-01"
        c={c.seo}
        href="/services/seo"
        demo={<SerpDemo c={c.seo.demo} />}
        reverse
      />
      <ServiceScene
        fr={locale === "fr"}
        id="geo"
        media="GEO-01"
        c={c.geo}
        href="/services/geo"
        demo={<GeoDemo c={c.geo.demo} />}
      />
      <ServiceScene
        fr={locale === "fr"}
        id="aeo"
        media="AEO-01"
        c={c.aeo}
        href="/services/aeo"
        demo={<AeoDemo c={c.aeo.demo} />}
        reverse
      />
      <ServiceScene
        fr={locale === "fr"}
        id="aio"
        media="AIO-01"
        c={c.aio}
        href="/services/aio"
        demo={<AioDemo c={c.aio.demo} />}
      />

      {/* 9 — schema: knowledge graph */}
      <section
        className="section chapter"
        id="schema"
        aria-labelledby="schema-t"
        style={{ isolation: "isolate" }}
      >
        <div className="scene-bg" aria-hidden="true" style={{ opacity: 0.55 }}>
          <Media id="SCHEMA-01" mobileId="SCHEMA-01-P" alt="" sizes="100vw" />
        </div>
        <div className="container">
          <div className="split" style={{ marginBottom: 40 }}>
            <Head
              eyebrow={c.schema.eyebrow}
              title={c.schema.title}
              body={c.schema.body}
              id="schema-t"
            />
            <div className="reveal">
              <Points items={c.schema.points} />
              <p className="small notice">{c.schema.caveat}</p>
              <Link
                href="/services/schema"
                className="btn btn-primary"
                style={{ marginTop: 20 }}
              >
                {c.schema.cta} <I.Arrow />
              </Link>
            </div>
          </div>
          <DemoPanel fr={locale === "fr"} title={c.schema.eyebrow}>
            <SchemaDemo c={c.schema.demo} />
          </DemoPanel>
        </div>
      </section>

      {/* 10 — citations */}
      <ServiceScene
        fr={locale === "fr"}
        id="citations"
        media="CIT-01"
        c={c.citations}
        href="/services/citation-management"
        demo={<CitationDemo c={c.citations.demo} />}
        reverse
      />

      {/* 11 — local */}
      <ServiceScene
        fr={locale === "fr"}
        id="local"
        media="LOCAL-01"
        c={c.local}
        href="/services/local-seo"
        demo={<LocalGrid c={c.local.demo} />}
      />

      {/* 12 — authority: wide scene, two-column principles */}
      <section
        className="section"
        id="authority"
        aria-labelledby="auth-t"
        style={{
          isolation: "isolate",
          ["--scene-scrim" as string]:
            "linear-gradient(90deg, rgba(8,8,8,.15), rgba(8,8,8,.55) 50%, rgba(8,8,8,.95) 75%)",
        }}
      >
        <div className="scene-bg" aria-hidden="true">
          <Media id="AUTH-01" mobileId="AUTH-01-P" alt="" sizes="100vw" />
        </div>
        <div className="container split split--rev">
          <div className="reveal">
            <p className="eyebrow eyebrow--red">{c.authority.eyebrow}</p>
            <h2 className="h2" id="auth-t" style={{ margin: "18px 0 22px" }}>
              {c.authority.title}
            </h2>
            <p className="lede">{c.authority.body}</p>
            <div className="grid-2" style={{ marginTop: 28 }}>
              <div>
                <p className="eyebrow" style={{ marginBottom: 6 }}>
                  {c.authority.doTitle}
                </p>
                <Points items={c.authority.do} />
              </div>
              <div>
                <p className="eyebrow" style={{ marginBottom: 14 }}>
                  {c.authority.dontTitle}
                </p>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "grid",
                    gap: 12,
                  }}
                >
                  {c.authority.dont.map((d) => (
                    <li
                      key={d}
                      style={{
                        display: "flex",
                        gap: 10,
                        color: "var(--muted)",
                      }}
                    >
                      <I.Close
                        width={16}
                        height={16}
                        style={{ color: "#ff3640", flex: "none", marginTop: 4 }}
                      />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <Link
              href="/services/digital-authority"
              className="btn btn-primary"
              style={{ marginTop: 12 }}
            >
              {c.authority.cta} <I.Arrow />
            </Link>
          </div>
          <div aria-hidden="true" />
        </div>
      </section>

      {/* 15 — industries */}
      <section className="section" id="industries" aria-labelledby="ind-t">
        <div className="container">
          <Head
            eyebrow={c.industries.eyebrow}
            title={c.industries.title}
            body={c.industries.body}
            id="ind-t"
          />
          <div className="grid-3">
            {industries.map((ind, k) => {
              const Icon =
                [
                  I.IcoRV,
                  I.IcoCar,
                  I.IcoHome,
                  I.IcoHealth,
                  I.IcoLegal,
                  I.IcoFactory,
                ][k] ?? I.IcoBuilding;
              return (
                <Link
                  key={ind.slug}
                  href={`/industries/${ind.slug}`}
                  className="card reveal"
                  style={{ padding: 0, overflow: "hidden" }}
                >
                  <div
                    className="figure-frame"
                    style={{ aspectRatio: "16/8", border: 0 }}
                  >
                    <Media
                      id={ind.media}
                      alt=""
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </div>
                  <div style={{ padding: 24, display: "grid", gap: 10 }}>
                    <Icon className="card-icon" />
                    <h3>{CARD_NAME[locale][ind.slug] ?? ind.name}</h3>
                    <p>
                      {ind.challenges[0].title}:{" "}
                      {ind.challenges[0].body.split(". ")[0]}.
                    </p>
                    <span className="card-more">
                      {locale === "fr"
                        ? "Voir la solution"
                        : "See the approach"}{" "}
                      <I.Arrow />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" id="plans" aria-labelledby="plans-t">
        <style>{`
        body:has(#plans .tiers) .ai-launcher{padding:5px;right:9px}
        body:has(#plans .tiers) .ai-launcher>span:last-child{display:none}
        #plans{scroll-margin-top:72px;background:radial-gradient(ellipse at 50% 42%,#330e1360,transparent 59%),#09090a}
        #plans .tierHead{text-align:center;max-width:940px;margin:0 auto 42px}
        #plans .tierHead h2{margin:16px 0}
        #plans .tierHead p:last-child{max-width:65ch;margin:auto;color:#bcbcc1}
        #plans .tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
        #plans .tier{border:1px solid #ffffff26;border-radius:14px;background:linear-gradient(135deg,#1b1b1e,#101012 70%);padding:clamp(22px,2.15vw,38px);display:grid;grid-template-rows:subgrid;grid-row:span 6;gap:18px;position:relative}
        #plans .tier.hot{border-color:#fa2339;background:radial-gradient(ellipse at 95% 0,#74111e80,transparent 58%),linear-gradient(140deg,#241217,#100f11 75%);box-shadow:0 0 46px #fa001014}
        #plans .tier h3{font:800 clamp(25px,2vw,34px)/1.15 var(--font-display);letter-spacing:-.035em;display:flex;align-items:center;gap:12px;margin:0}
        #plans .tier h3 svg{color:#ff3947;width:30px;height:30px}
        #plans .tier p,#plans .managed p{margin:0;color:#c6c5cc;line-height:1.55}
        #plans .cost{display:flex;align-items:baseline;gap:9px;flex-wrap:wrap;font-size:14px;color:#bdbcc4}
        #plans .cost strong{font:800 clamp(46px,4.1vw,68px)/1 var(--font-display);letter-spacing:-.055em;color:white}
        #plans .tier ul{list-style:none;display:grid;align-content:start;gap:12px;padding:0;margin:0;color:#e6e4e4;font-size:15px}
        #plans .tier li{display:flex;gap:10px;line-height:1.45}
        #plans .tier li:before{content:'✓';color:#ff4054;font-weight:800}
        #plans .inc{border-top:1px solid #ffffff24;padding-top:22px;font-weight:700;font-size:15px}
        #plans .tier .btn{width:100%;margin-top:8px;white-space:normal;text-align:center}
        #plans .badge{position:absolute;top:-13px;right:22px;background:#df0014;border-radius:5px;padding:6px 12px;font-size:11px;text-transform:uppercase;letter-spacing:.09em;font-weight:700}
        #plans .managed{display:flex;align-items:center;justify-content:space-between;gap:30px;padding:36px 4%;border-radius:14px;border:1px solid #ffffff29;background:linear-gradient(90deg,#0b0b0cec 10%,#0b0b0c9e 60%,#0b0b0cdd),url(/art/cta.webp) 55% 52%/cover;margin-top:24px}
        #plans .managed h3{font:800 32px/1.1 var(--font-display);margin:8px 0}
        #plans .managed p{max-width:56ch}
        #plans .managed strong{font:800 34px var(--font-display);color:white}
        #plans .managed div:last-child{flex:none;display:grid;gap:10px}
        #plans .matrix{margin-top:22px;border-block:1px solid #ffffff28}
        #plans summary{padding:22px 0;cursor:pointer;text-align:center;font-weight:700;list-style:none}
        #plans summary:after{content:'＋';margin-left:12px;color:#ff3547}
        #plans details[open] summary:after{content:'−'}
        #plans table{width:100%;table-layout:fixed;border-collapse:collapse;margin-bottom:24px}
        #plans th,#plans td{padding:14px 10px;border-top:1px solid #ffffff20;text-align:center;font-size:15px}
        #plans th:first-child{text-align:left;width:37%}
        #plans tr>:nth-child(3){background:#ec00100d}
        #plans .enterprise{text-align:center;margin:28px 0 0;display:block}
        @media(max-width:960px){#plans .tiers{grid-template-columns:1fr;gap:28px}#plans .tier{display:flex;flex-direction:column;gap:14px}#plans .managed{flex-direction:column;align-items:start;padding:24px}#plans .managed div:last-child{width:100%}#plans .tierHead{text-align:left}#plans th,#plans td{font-size:clamp(11px,2.75vw,15px);padding:12px 2px;overflow-wrap:anywhere}#plans .tier .btn{padding-inline:10px}}
        `}</style>
        <div className="container">
          <div className="tierHead">
            <p className="eyebrow eyebrow--red">
              {t("Plans & pricing", "Forfaits et tarifs")}
            </p>
            <h2 className="h2" id="plans-t">
              {t("Choose your plan.", "Choisissez votre forfait.")}
            </h2>
            <p>
              {t(
                "Track your visibility, get edits ready for review or publish them with your approval. Proposed monthly prices in USD.",
                "Suivez votre visibilité, révisez les textes proposés ou autorisez leur publication. Tarifs mensuels proposés en dollars américains.",
              )}
            </p>
          </div>
          <div className="tiers">
            {[
              {
                name: "Monitor",
                price: 99,
                Icon: I.IcoSEO,
                desc: t(
                  "For teams that make their own website changes and want to know where to start.",
                  "Pour les équipes qui modifient leur site et veulent savoir par où commencer.",
                ),
                inc: t("Your monthly report", "Votre rapport mensuel"),
                features: [
                  t(
                    "Sampled AI answers and mentions",
                    "Réponses IA et mentions observées",
                  ),
                  t(
                    "Competitor comparisons",
                    "Comparaisons avec la concurrence",
                  ),
                  t("Links to cited sources", "Liens vers les sources citées"),
                  t(
                    "Prioritized website fixes",
                    "Correctifs classés par priorité",
                  ),
                ],
              },
              {
                name: "Optimize",
                price: 199,
                Icon: I.IcoAEO,
                desc: t(
                  "For teams that want finished drafts they can review and publish themselves.",
                  "Pour les équipes qui souhaitent réviser et publier elles-mêmes les textes proposés.",
                ),
                inc: t(
                  "Everything in Monitor, plus",
                  "Tout le forfait Monitor, plus",
                ),
                features: [
                  t(
                    "Service page rewrites",
                    "Réécriture des pages de services",
                  ),
                  t(
                    "Answers to customer questions",
                    "Réponses aux questions des clients",
                  ),
                  t("Structured data drafts", "Modèles de données structurées"),
                  t(
                    "Instructions for your developer",
                    "Consignes pour votre développeur",
                  ),
                ],
              },
              {
                name: "Autopilot",
                price: 399,
                Icon: I.IcoAIO,
                desc: t(
                  "For teams that want approved edits published directly to a supported website.",
                  "Pour publier les modifications approuvées directement sur un site compatible.",
                ),
                inc: t(
                  "Everything in Optimize, plus",
                  "Tout le forfait Optimize, plus",
                ),
                features: [
                  t("Website connection", "Connexion au site Web"),
                  t(
                    "Approval before each update",
                    "Approbation avant chaque mise à jour",
                  ),
                  t(
                    "Publishing on supported sites",
                    "Publication sur les sites compatibles",
                  ),
                  t(
                    "Change history and verification",
                    "Historique et vérification",
                  ),
                ],
              },
            ].map(({ name, price, Icon, desc, inc, features }, i) => (
              <article key={name} className={i === 1 ? "tier hot" : "tier"}>
                {i === 1 && (
                  <span className="badge">
                    {t("Recommended", "Recommandé")}
                  </span>
                )}
                <h3>
                  <Icon />
                  {name}
                </h3>
                <div className="cost">
                  <strong>{t("$" + price, price + " $")}</strong> USD /{" "}
                  {t("month", "mois")}
                </div>
                <p>{desc}</p>
                <div className="inc">{inc}</div>
                <ul>
                  {features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link
                  className={i === 1 ? "btn btn-primary" : "btn btn-outline"}
                  href={"/contact?plan=" + name}
                >
                  {t("Ask about ", "Découvrir ")}
                  {name} <I.Arrow />
                </Link>
              </article>
            ))}
          </div>
          <details className="matrix">
            <summary>
              {t("Compare all three plans", "Comparer les trois forfaits")}
            </summary>
            <table>
              <thead>
                <tr>
                  {[
                    t("Monthly features", "Fonctionnalités"),
                    "Monitor",
                    "Optimize",
                    "Autopilot",
                  ].map((v) => (
                    <th scope="col" key={v}>
                      {v}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
[t("AI answers and sources","Réponses IA et sources"),0],
[t("Competitor comparison","Analyse concurrentielle"),0],
[t("Monthly action list","Priorités mensuelles"),0],
[t("Service page copy","Textes des pages"),1],
[t("Customer FAQs","Questions fréquentes"),1],
[t("Structured data drafts","Données structurées"),1],
[t("Developer instructions","Instructions techniques"),1],
[t("Website connection","Connexion au site"),2],
[t("Approval workflow","Approbations"),2],
[t("Change log and verification","Historique et vérification"),2]
].map(([feature,minimum])=><tr key={String(feature)}><th scope="row">{feature}</th>{[0,1,2].map(level=><td key={level}>{level>=Number(minimum)?t("Yes","Oui"):"—"}</td>)}</tr>)}
<tr><th scope="row">{t("Who writes the edits?","Qui rédige?")}</th><td>{t("Your team","Votre équipe")}</td><td>RSHQ</td><td>RSHQ</td></tr>
<tr><th scope="row">{t("Who publishes?","Qui publie?")}</th><td>{t("Your team","Votre équipe")}</td><td>{t("Your team","Votre équipe")}</td><td>{t("RSHQ after approval","RSHQ après accord")}</td></tr>
</tbody>
            </table>
          </details>
          <div className="managed">
            <div>
              <span className="eyebrow eyebrow--red">
                {t("Managed service", "Service géré")}
              </span>
              <h3>
                {t(
                  "Prefer a dedicated strategist?",
                  "Besoin d’un stratège attitré?",
                )}
              </h3>
              <p>
                {t(
                  "Our team sets priorities, reviews the work and implements approved changes for you.",
                  "Notre équipe établit les priorités, révise le travail et applique les modifications approuvées.",
                )}
              </p>
            </div>
            <div>
              <p>
                {t("From", "Dès")} <strong>{t("$1,499", "1 499 $")}</strong> USD
                / {t("month", "mois")}
              </p>
              <Link href="/book" className="btn btn-outline">
                {t("Book a strategy call", "Planifier un appel")} <I.Arrow />
              </Link>
            </div>
          </div>
          <Link href="/contact" className="enterprise">
            {t(
              "Request enterprise or multi-location pricing →",
              "Demander un tarif pour plusieurs établissements →",
            )}
          </Link>
        </div>
      </section>
      {/* 18 — intelligence centre */}
      <section className="section" id="insights" aria-labelledby="ins-t">
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "end",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <Head
              eyebrow={c.insights.eyebrow}
              title={c.insights.title}
              body={c.insights.body}
              id="ins-t"
            />
            <Link
              href="/insights"
              className="btn btn-outline"
              style={{ marginBottom: 64 }}
            >
              {c.insights.all} <I.Arrow />
            </Link>
          </div>
          <div className="grid-3">
            {insights.slice(0, 3).map((a, idx) => (
              <Link
                key={a.slug}
                href={`/insights/${a.slug}`}
                className="card reveal"
              >
                <div className="figure-frame">
                  <Media
                    id={
                      ["CIT-01", "GEO-01", "LOCAL-01"][insights.indexOf(a)] ||
                      "ECO-01"
                    }
                    alt=""
                  />
                </div>
                <span className="eyebrow eyebrow--red">
                  {kindL(a.kind, locale)} · {a.readingMinutes} min
                </span>
                <h3>{INSIGHT_CARD[locale][a.slug]?.[0] ?? a.title}</h3>
                <p>{INSIGHT_CARD[locale][a.slug]?.[1] ?? a.summary}</p>
                <span className="card-more">
                  {c.insights.read} <I.Arrow />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 19 — FAQ */}
      <section className="section" id="faq" aria-labelledby="faq-t">
        <div className="container split" style={{ alignItems: "start" }}>
          <div className="reveal" style={{ position: "sticky", top: 120 }}>
            <p className="eyebrow eyebrow--red">{c.faq.eyebrow}</p>
            <h2 className="h2" id="faq-t" style={{ margin: "18px 0 22px" }}>
              {c.faq.title}
            </h2>
            <nav
              aria-label={
                locale === "fr" ? "Catégories de la FAQ" : "FAQ categories"
              }
            >
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  display: "grid",
                  gap: 8,
                }}
              >
                {homeFaq.map((g) => (
                  <li key={g.id}>
                    <a
                      href={`#faq-${g.id}`}
                      className="btn-text"
                      style={{ color: "var(--body)" }}
                    >
                      {g.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div>
            {homeFaq.map((g) => (
              <div key={g.id} id={`faq-${g.id}`} style={{ marginBottom: 36 }}>
                <h3 className="eyebrow" style={{ marginBottom: 12 }}>
                  {g.title}
                </h3>
                <div className="faq">
                  {g.items.map((it) => (
                    <details key={it.q}>
                      <summary>{it.q}</summary>
                      <div className="faq-a">
                        <p>{it.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 20 — final conversion environment */}
      <section
        className="section"
        id="start"
        aria-labelledby="final-t"
        style={{
          isolation: "isolate",
          minHeight: "86svh",
          display: "flex",
          alignItems: "center",
          ["--scene-scrim" as string]:
            "linear-gradient(90deg, rgba(8,8,8,.95) 0%, rgba(8,8,8,.75) 38%, rgba(8,8,8,0) 70%)",
        }}
      >
        <div className="scene-bg" aria-hidden="true">
          <Media id="CTA-01" mobileId="CTA-01-P" alt="" sizes="100vw" />
        </div>
        <div className="container">
          <div className="reveal" style={{ maxWidth: 720 }}>
            <p className="eyebrow eyebrow--red">{c.final.eyebrow}</p>
            <h2
              className="display"
              id="final-t"
              style={{ margin: "20px 0 24px" }}
            >
              {c.final.title}
            </h2>
            <p className="lede">{c.final.body}</p>
            <div
              style={{
                display: "flex",
                gap: 18,
                flexWrap: "wrap",
                margin: "30px 0 36px",
              }}
            >
              <Link href={L("/visibility-audit")} className="btn btn-primary">
                {c.final.primary} <I.Arrow />
              </Link>
              <Link href={L("/contact")} className="btn btn-outline">
                {c.final.secondary}
              </Link>
            </div>
            <ul
              className="grid-3"
              style={{ listStyle: "none", padding: 0, margin: 0 }}
            >
              {c.final.options.map((o) => (
                <li key={o.t} className="ruled" style={{ paddingLeft: 16 }}>
                  <b style={{ color: "#fff", display: "block" }}>{o.t}</b>
                  <span className="small muted">{o.b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
