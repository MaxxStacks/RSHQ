import { Orders } from "@/components/Orders";
import { visible, status, type Order } from "@/lib/orders";
import { plansL, servicesL } from "@/content/i18n";
import { isLocale } from "@/lib/i18n";
import Link from "@/components/ui/LocaleLink";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { db, user } from "@/lib/portal";
import { Arrow } from "@/components/icons";
import "./portal.css";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    title:
      locale === "fr"
        ? "Tableau de bord | Rank Sniper HQ"
        : "Dashboard | Rank Sniper HQ",
    robots: { index: false, follow: false },
  };
}
const sample = (fr: boolean) =>
  [52, 57, 55, 61, 68, 64, 73, 78]
    .map((score, i) => ({
      id: String(i),
      kind: "performance",
      created: new Date(Date.UTC(2026, i, 1)),
      title: fr ? "Rapport mensuel de visibilité" : "Monthly visibility report",
      body: fr
        ? "Visibilité en recherche et en IA sur quatre canaux."
        : "Search and AI visibility across four channels.",
      metrics: {
        seo: score + 8,
        geo: score - 5,
        aeo: score + 2,
        aio: score - 5,
        mentions: 142,
        citations: 87,
        keyword: fr
          ? "VR concessionnaires près de Québec"
          : "RV dealerships near Québec City",
        rank: 2,
        competitor: fr ? "Concessionnaire B" : "Dealer B",
        competitorRank: 5,
      },
    }))
    .reverse();
const T = {
  en: {
    labels: {
      seo: "SEO",
      geo: "GEO",
      aeo: "AEO",
      aio: "AIO",
      mentions: "AI mentions",
      citations: "Citations",
      keyword: "Tracked keyword",
      rank: "Your rank",
      competitor: "Competitor",
      competitorRank: "Competitor rank",
    } as Record<string, string>,
    tabs: {
      queue: "All orders",
      orders: "orders",
      performance: "performance",
      reports: "reports",
      messages: "messages",
      billing: "Plan & billing",
      accounts: "accounts",
      leads: "leads",
    } as Record<string, string>,
    stages: {} as Record<string, string>,
    states: {} as Record<string, string>,
    roles: {} as Record<string, string>,
    kinds: {} as Record<string, string>,
    sampleEyebrow: "Sample dashboard · Illustrative data",
    admin: "Administration",
    team: "Strategy team",
    client: "Client dashboard",
    queueTitle: "Order queue",
    workspaces: "Client workspaces",
    login: "Client login",
    signOut: "Sign out ↗",
    newClient: "+ New client",
    bizName: "Business name",
    createWs: "Create workspace",
    dashboard: "Dashboard",
    formError:
      "Check the details and try again. Each account requires a unique email address.",
    noWs: "No client workspaces yet.",
    allClients: "All clients",
    allWork: "All work",
    mine: "Assigned to me",
    late: "Overdue",
    queueHelp:
      "Open an order to assign work, publish a deliverable or check approval.",
    showingMine: "Showing work assigned to",
    showingLate: "Showing open orders past their due date.",
    noOrders: "No orders yet. Select a client above to create one.",
    unassigned: "Unassigned",
    overdue: "Overdue · ",
    setDeadline: "Set deadline",
    sampleOrders: "← Sample orders",
    samplePerf: "See sample performance metrics →",
    visScore: "Visibility score",
    avgOf: " · Average of SEO, GEO, AEO and AIO",
    firstReport: "Your first performance report will appear here.",
    recentScores: "Recent visibility scores ",
    chanPerf: "Channel performance",
    mentions: "AI mentions",
    citations: "Citations",
    kwPos: "Keyword position",
    compPos: "Competitor position",
    publishPerf: "Publish performance data",
    publishReport: "Publish report",
    needsAttn: "Needs your attention",
    pending: "pending approvals →",
    servicePlan: "Service plan",
    noServices: "No services assigned yet.",
    accountCodeFor: "Account code for ",
    apiKeyFor: "Private API key for ",
    shareCode:
      "Share privately with the verified recipient. Use Activate your account on the login page within 24 hours.",
    saveKey:
      "Save this key in your reporting system. Keep it private. Replacing it disconnects the old key.",
    copyNow: "Copy now before leaving this page.",
    invite: "Invite a member",
    email: "Email",
    access: "Access",
    clientOnly: (n: string) => `Client · ${n} only`,
    staffAll: "Staff · all clients",
    genInvite: "Generate invitation",
    perfInteg: "Performance integration",
    connectedKey: "Connected key",
    noKey: "No active key",
    publishMetrics: "Publish metrics for",
    fromSystem: "from your reporting system.",
    replaceKey: "Replace API key",
    createKey: "Create API key",
    disconnect: "Disconnect",
    disabled: "Disabled",
    active: "Active",
    awaiting: "Awaiting activation",
    resetCode: "Reset password and issue code",
    disable: "Disable account",
    enable: "Enable account",
    leadsTitle: "Bookings, enquiries and audits",
    noLeads: "No enquiries or audits recorded yet.",
    clientWs: "Client workspace",
    prepare: "Prepare order →",
    reopen: "Reopen lead",
    close: "Close lead",
    subscription: "Subscription",
    renewal: "Renewal",
    outside: "Outside scope · ",
    editSub: "Edit subscription",
    planName: "Plan name",
    price: "Agreed price and currency",
    cycle: "Billing frequency",
    nextRenewal: "Next renewal",
    services: "Services",
    saveSub: "Save subscription",
    reqChange: "Request a plan change →",
    newMessage: "New message",
    reqApproval: "Request approval",
    addInvoice: "Add invoice",
    invoiceNum: "Invoice number and amount",
    deliverable: "Deliverable",
    secureLink: "Secure document link (optional)",
    message: "Message",
    details: "Details",
    sendMessage: "Send message",
    publish: "Publish",
    noInvoices: "No invoices yet.",
    noReports: "No reports yet.",
    noMessages: "No messages yet.",
    viewDoc: "View document ↗",
    approve: "Approve",
    reqChanges: "Request changes",
    markPaid: "Mark paid",
    audit: "Visibility audit",
  },
  fr: {
    labels: {
      seo: "SEO",
      geo: "GEO",
      aeo: "AEO",
      aio: "AIO",
      mentions: "Mentions en IA",
      citations: "Citations",
      keyword: "Mot-clé suivi",
      rank: "Votre rang",
      competitor: "Concurrent",
      competitorRank: "Rang du concurrent",
    } as Record<string, string>,
    tabs: {
      queue: "Toutes les commandes",
      orders: "commandes",
      performance: "performance",
      reports: "rapports",
      messages: "messages",
      billing: "Forfait et facturation",
      accounts: "comptes",
      leads: "demandes",
    } as Record<string, string>,
    stages: {
      Requested: "Demandée",
      "Changes requested": "Modifications demandées",
      "In progress": "En cours",
      "In review": "En révision",
      "Ready to close": "Prête à clôturer",
      Completed: "Terminée",
      Cancelled: "Annulée",
    } as Record<string, string>,
    states: {
      Pending: "En attente",
      Approved: "Approuvé",
      Changes: "Modifications demandées",
      "Changes requested": "Modifications demandées",
      Due: "À payer",
      Paid: "Payée",
    } as Record<string, string>,
    roles: {
      client: "client",
      staff: "équipe",
      admin: "administrateur",
    } as Record<string, string>,
    kinds: {
      audit: "audit",
      contact: "contact",
      booking: "réservation",
    } as Record<string, string>,
    sampleEyebrow: "Exemple de tableau de bord · Données illustratives",
    admin: "Administration",
    team: "Équipe stratégique",
    client: "Tableau de bord client",
    queueTitle: "File des commandes",
    workspaces: "Espaces clients",
    login: "Connexion client",
    signOut: "Se déconnecter ↗",
    newClient: "+ Nouveau client",
    bizName: "Nom de l’entreprise",
    createWs: "Créer l’espace",
    dashboard: "Tableau de bord",
    formError:
      "Vérifiez les renseignements et réessayez. Chaque compte exige une adresse courriel unique.",
    noWs: "Aucun espace client pour le moment.",
    allClients: "Tous les clients",
    allWork: "Tout le travail",
    mine: "Attribuées à moi",
    late: "En retard",
    queueHelp:
      "Ouvrez une commande pour attribuer le travail, publier un livrable ou vérifier l’approbation.",
    showingMine: "Travail attribué à",
    showingLate: "Commandes ouvertes dont l’échéance est dépassée.",
    noOrders:
      "Aucune commande pour le moment. Sélectionnez un client ci-dessus pour en créer une.",
    unassigned: "Non attribuée",
    overdue: "En retard · ",
    setDeadline: "Fixer l’échéance",
    sampleOrders: "← Exemples de commandes",
    samplePerf: "Voir des exemples de mesures de performance →",
    visScore: "Score de visibilité",
    avgOf: " · Moyenne du SEO, GEO, AEO et AIO",
    firstReport: "Votre premier rapport de performance apparaîtra ici.",
    recentScores: "Scores de visibilité récents ",
    chanPerf: "Performance par canal",
    mentions: "Mentions en IA",
    citations: "Citations",
    kwPos: "Position du mot-clé",
    compPos: "Position du concurrent",
    publishPerf: "Publier les données de performance",
    publishReport: "Publier le rapport",
    needsAttn: "Requiert votre attention",
    pending: "approbations en attente →",
    servicePlan: "Forfait de service",
    noServices: "Aucun service attribué pour le moment.",
    accountCodeFor: "Code de compte pour ",
    apiKeyFor: "Clé d’API privée pour ",
    shareCode:
      "Transmettez-le en privé au destinataire vérifié. Il doit utiliser « Activer votre compte » sur la page de connexion dans les 24 heures.",
    saveKey:
      "Conservez cette clé dans votre système de rapports. Gardez-la confidentielle. Son remplacement déconnecte l’ancienne clé.",
    copyNow: "Copiez-la maintenant avant de quitter cette page.",
    invite: "Inviter un membre",
    email: "Courriel",
    access: "Accès",
    clientOnly: (n: string) => `Client · ${n} seulement`,
    staffAll: "Équipe · tous les clients",
    genInvite: "Générer l’invitation",
    perfInteg: "Intégration de la performance",
    connectedKey: "Clé connectée",
    noKey: "Aucune clé active",
    publishMetrics: "Publiez les mesures de",
    fromSystem: "depuis votre système de rapports.",
    replaceKey: "Remplacer la clé d’API",
    createKey: "Créer une clé d’API",
    disconnect: "Déconnecter",
    disabled: "Désactivé",
    active: "Actif",
    awaiting: "En attente d’activation",
    resetCode: "Réinitialiser le mot de passe et émettre un code",
    disable: "Désactiver le compte",
    enable: "Activer le compte",
    leadsTitle: "Réservations, demandes et audits",
    noLeads: "Aucune demande ni aucun audit enregistré pour le moment.",
    clientWs: "Espace client",
    prepare: "Préparer la commande →",
    reopen: "Rouvrir la demande",
    close: "Fermer la demande",
    subscription: "Abonnement",
    renewal: "Renouvellement",
    outside: "Hors portée · ",
    editSub: "Modifier l’abonnement",
    planName: "Nom du forfait",
    price: "Prix convenu et devise",
    cycle: "Fréquence de facturation",
    nextRenewal: "Prochain renouvellement",
    services: "Services",
    saveSub: "Enregistrer l’abonnement",
    reqChange: "Demander un changement de forfait →",
    newMessage: "Nouveau message",
    reqApproval: "Demander une approbation",
    addInvoice: "Ajouter une facture",
    invoiceNum: "Numéro et montant de la facture",
    deliverable: "Livrable",
    secureLink: "Lien sécurisé vers le document (facultatif)",
    message: "Message",
    details: "Détails",
    sendMessage: "Envoyer le message",
    publish: "Publier",
    noInvoices: "Aucune facture pour le moment.",
    noReports: "Aucun rapport pour le moment.",
    noMessages: "Aucun message pour le moment.",
    viewDoc: "Voir le document ↗",
    approve: "Approuver",
    reqChanges: "Demander des modifications",
    markPaid: "Marquer comme payée",
    audit: "Audit de visibilité",
  },
};
const channels = ["seo", "geo", "aeo", "aio"];
const average = (v: Record<string, number>) =>
  Math.round(channels.reduce((a, k) => a + v[k], 0) / 4);
export default async function Dashboard({
  searchParams,
  params,
}: {
  searchParams: Promise<Record<string, string>>;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const fr = locale === "fr";
  const t = T[locale];
  const P = fr ? "/fr" : "";
  const sampleData = sample(fr);
  const labels = t.labels;
  const planOf = (v: string) => {
    const en = plansL("en").find((p) => p.name === v || p.id === v);
    return en ? plansL(locale).find((p) => p.id === en.id) : undefined;
  };
  const date = (v: Date) =>
    v.toLocaleDateString(fr ? "fr-CA" : "en-CA", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    });
  const q = await searchParams,
    preview = q.preview === "1";
  const me = preview ? null : await user();
  if (!preview && !me) redirect(P + "/client-access");
  const admin = me?.role === "admin",
    team = admin || me?.role === "staff";
  const pool = preview ? null : await db();
  const spaces = preview
    ? [
        {
          id: "demo",
          name: "Northline RV",
          plan: "Visibility Growth",
          services: fr
            ? "SEO, GEO, AEO, visibilité en IA"
            : "SEO, GEO, AEO, AI visibility",
        },
      ]
    : (
        await pool!.query(
          "select id,name,plan,services,terms,integration is not null as connected from workspaces where ($1::boolean or id=$2) order by name",
          [team, me.workspace],
        )
      ).rows;
  const w = spaces.find((s) => s.id === q.workspace) || spaces[0];
  const tabs = [
    ...(team ? ["queue"] : []),
    "orders",
    "performance",
    "reports",
    "messages",
    "billing",
    ...(admin ? ["accounts", "leads"] : []),
  ];
  const tab = tabs.includes(q.tab)
    ? q.tab
    : team && !q.workspace
      ? "queue"
      : "orders";
  const queue = team && tab === "queue";
  const today = new Date().toISOString().slice(0, 10);
  const work: Order[] =
    !preview && w && (queue || tab === "orders")
      ? (
          await pool!.query(
            "select payload from service_orders where ($1::boolean or workspace=$2) order by payload->>'updated' desc",
            [queue, w.id],
          )
        ).rows.map((r) => visible(r.payload, team))
      : [];
  const owners =
    team && tab === "orders"
      ? (
          await pool!.query(
            "select email from members where role in ('admin','staff') and enabled and password is not null order by email",
          )
        ).rows.map((r) => r.email)
      : [];
  const lead =
    admin && tab === "orders" && q.lead
      ? (
          await pool!.query(
            "select data from submissions where id::text=$1 and kind in ('contact','audit','booking')",
            [q.lead],
          )
        ).rows[0]?.data
      : null;
  const history = preview
    ? sampleData
    : w
      ? (
          await pool!.query(
            "select * from activity where workspace=$1 order by created desc",
            [w.id],
          )
        ).rows
      : [];
  const reports = history.filter((r) => r.kind === "performance");
  const latest = reports[0]?.metrics;
  const trend = reports.slice(0, 12).reverse();
  const display =
    admin && tab === "accounts"
      ? (await cookies()).get("portal_secret")?.value
      : null;
  const [scope, raw, encoded] = display?.split(".") ?? [];
  const secret = scope === w?.id ? raw : null;
  const recipient = encoded ? Buffer.from(encoded, "base64url").toString() : "";
  const accounts =
    admin && w && tab === "accounts"
      ? (
          await pool!.query(
            "select id,email,role,enabled,password is not null as active from members where workspace=$1 or role='staff' order by email",
            [w.id],
          )
        ).rows
      : [];
  const leads =
    admin && tab === "leads"
      ? (
          await pool!.query(
            "select * from submissions where kind in ('audit','contact','booking') order by created_at desc",
          )
        ).rows
      : [];
  const stateOf = (v: string) => (fr ? (t.states[v] ?? v) : v);
  function form(action: string, children: React.ReactNode, item = "") {
    return (
      <form method="post" action="/api/portal">
        <input type="hidden" name="action" value={action} />
        <input type="hidden" name="workspace" value={w?.id || ""} />
        <input type="hidden" name="item" value={item} />
        {children}
      </form>
    );
  }
  const submit = (text: string) => (
    <button className="btn btn-primary">
      {text}
      <Arrow />
    </button>
  );
  const list = history.filter((r) =>
    tab === "billing"
      ? r.kind === "invoice"
      : tab === "messages"
        ? r.kind === "message"
        : ["report", "performance"].includes(r.kind),
  );
  return (
    <section className="portal desk">
      <div className="container">
        <div className="desk-head">
          <div>
            <p className="eyebrow eyebrow--red">
              {preview
                ? t.sampleEyebrow
                : admin
                  ? t.admin
                  : team
                    ? t.team
                    : t.client}
            </p>
            <h1>{queue ? t.queueTitle : w?.name || t.workspaces}</h1>
          </div>
          {preview ? (
            <Link className="btn btn-primary" href="/client-access">
              {t.login} <Arrow />
            </Link>
          ) : (
            form("logout", <button>{t.signOut}</button>)
          )}
        </div>
        {team && (
          <div className="switcher">
            {spaces.map((s) => (
              <Link
                key={s.id}
                aria-current={!queue && s.id === w.id}
                href={"/dashboard?tab=orders&workspace=" + s.id}
              >
                {s.name}
              </Link>
            ))}
            {admin && (
              <details open={!w}>
                <summary>{t.newClient}</summary>
                {form(
                  "create",
                  <>
                    <label>
                      {t.bizName}
                      <input name="name" maxLength={100} required />
                    </label>
                    {submit(t.createWs)}
                  </>,
                )}
              </details>
            )}
          </div>
        )}
        {!preview && (
          <nav aria-label={t.dashboard}>
            {tabs.map((k) => (
              <Link
                key={k}
                aria-current={k === tab ? "page" : undefined}
                href={"/dashboard?tab=" + k + "&workspace=" + (w?.id || "")}
              >
                {t.tabs[k] ?? k}
              </Link>
            ))}
          </nav>
        )}
        {q.error && <p role="alert">{t.formError}</p>}
        {!w && tab !== "leads" && <p>{t.noWs}</p>}
        {queue && w && (
          <>
            <div className="work-line">
              <h2>{t.allClients}</h2>
              <div className="row">
                <a href="?tab=queue">{t.allWork}</a>
                <a href="?tab=queue&scope=mine">{t.mine}</a>
                <a href="?tab=queue&scope=late">{t.late}</a>
              </div>
            </div>
            <p>{t.queueHelp}</p>
            {q.scope === "mine" && (
              <p>
                {t.showingMine} {me.email}.
              </p>
            )}
            {q.scope === "late" && <p>{t.showingLate}</p>}
            {!work.length && <p>{t.noOrders}</p>}
            {[
              "Requested",
              "Changes requested",
              "In progress",
              "In review",
              "Ready to close",
              "Completed",
              "Cancelled",
            ].map((stage) => {
              const items = work
                .filter(
                  (o) =>
                    status(o) === stage &&
                    (q.scope === "mine"
                      ? o.owner === me.email
                      : q.scope === "late"
                        ? o.due &&
                          o.due < today &&
                          !["Completed", "Cancelled"].includes(o.phase)
                        : true),
                )
                .sort((a, b) =>
                  (a.due || "9999").localeCompare(b.due || "9999"),
                );
              return items.length ? (
                <article key={stage}>
                  <h3>
                    {t.stages[stage] ?? stage} · {items.length}
                  </h3>
                  {items.map((o) => (
                    <a
                      className="queue-item"
                      href={
                        "?tab=orders&workspace=" +
                        o.workspace +
                        "&order=" +
                        o.id
                      }
                      key={o.id}
                    >
                      <b>{spaces.find((s) => s.id === o.workspace)?.name}</b>
                      <span>
                        #{o.number} · {o.title}
                      </span>
                      <span>{o.owner || t.unassigned}</span>
                      <span>
                        {o.due &&
                        o.due < today &&
                        !["Completed", "Cancelled"].includes(o.phase)
                          ? t.overdue
                          : ""}
                        {o.due || t.setDeadline} →
                      </span>
                    </a>
                  ))}
                </article>
              ) : null;
            })}
          </>
        )}
        {w && tab === "orders" && (
          <Orders
            key={w.id}
            orders={work}
            space={{
              id: w.id,
              name: w.name,
              plan: w.plan,
              services: w.services,
              terms: w.terms,
            }}
            services={servicesL("en").map((s) => s.name)}
            serviceNames={servicesL(locale).map((s) => s.name)}
            fr={fr}
            owners={owners}
            team={team}
            preview={preview}
            selected={q.order}
            lead={
              lead
                ? {
                    title: lead.topic || t.audit,
                    brief: lead.message || lead.website || "",
                  }
                : undefined
            }
          />
        )}

        {preview && (
          <Link
            className="preview-link"
            href={
              tab === "performance"
                ? "/client-access/preview"
                : "/client-access/preview?tab=performance"
            }
          >
            {tab === "performance" ? t.sampleOrders : t.samplePerf}
          </Link>
        )}
        {w && tab === "performance" && (
          <>
            <div className="desk-grid">
              <article className="chart">
                <p className="eyebrow">{t.visScore}</p>
                <strong>
                  {latest ? average(latest) : "—"}
                  <small> / 100</small>
                </strong>
                <p>
                  {latest ? date(reports[0].created) + t.avgOf : t.firstReport}
                </p>
                {trend.length > 1 && (
                  <svg
                    viewBox="0 0 600 148"
                    role="img"
                    aria-label={
                      t.recentScores +
                      trend.map((r) => average(r.metrics)).join(", ")
                    }
                  >
                    {[10, 50, 90, 130].map((y) => (
                      <path key={y} d={`M0 ${y}H600`} stroke="#ffffff20" />
                    ))}
                    <polyline
                      points={trend
                        .map((r, i) =>
                          [
                            6 + (588 * i) / (trend.length - 1),
                            140 - average(r.metrics) * 1.3,
                          ].join(","),
                        )
                        .join(" ")}
                      fill="none"
                      stroke="var(--red)"
                      strokeWidth="4"
                    />
                    {trend.map((r, i) => (
                      <circle
                        key={r.id}
                        cx={6 + (588 * i) / (trend.length - 1)}
                        cy={140 - average(r.metrics) * 1.3}
                        r="5"
                        fill="white"
                      >
                        <title>
                          {date(r.created)} · {average(r.metrics)}
                        </title>
                      </circle>
                    ))}
                  </svg>
                )}
              </article>
              <article>
                <h2>{t.chanPerf}</h2>
                {channels.map((c) => (
                  <div key={c} className="channel">
                    <strong>{c.toUpperCase()}</strong>
                    <span>
                      <i style={{ width: (latest?.[c] ?? 0) + "%" }} />
                    </span>
                    {latest?.[c] ?? "—"}
                  </div>
                ))}
              </article>
            </div>
            <div className="tiles">
              {[
                [t.mentions, latest?.mentions],
                [t.citations, latest?.citations],
                [t.kwPos, latest ? "#" + latest.rank : null, latest?.keyword],
                [
                  t.compPos,
                  latest ? "#" + latest.competitorRank : null,
                  latest?.competitor,
                ],
              ].map(([k, v, sub]) => (
                <article key={k}>
                  <p>{k}</p>
                  <h2>{v ?? "—"}</h2>
                  <small>{sub}</small>
                </article>
              ))}
            </div>
            {team && (
              <details>
                <summary>{t.publishPerf}</summary>
                {form(
                  "performance",
                  <>
                    <div className="tiles">
                      {Object.entries(labels).map(([k, v]) => (
                        <label key={k}>
                          {v}
                          <input
                            name={k}
                            type={
                              ["keyword", "competitor"].includes(k)
                                ? "text"
                                : "number"
                            }
                            min={k.toLowerCase().includes("rank") ? 1 : 0}
                            max={channels.includes(k) ? 100 : undefined}
                            required
                          />
                        </label>
                      ))}
                    </div>
                    {submit(t.publishReport)}
                  </>,
                )}
              </details>
            )}
            {!preview && (
              <div className="desk-grid">
                <article>
                  <h2>{t.needsAttn}</h2>
                  <a href={"?tab=reports&workspace=" + w.id}>
                    {history.filter((r) => r.state === "Pending").length}{" "}
                    {t.pending}
                  </a>
                </article>
                <article>
                  <h2>{planOf(w.plan)?.name || w.plan || t.servicePlan}</h2>
                  <p>{w.services || t.noServices}</p>
                </article>
              </div>
            )}
          </>
        )}
        {w && tab === "accounts" && admin && (
          <>
            {secret && (
              <article>
                <h2>
                  {recipient
                    ? t.accountCodeFor + recipient
                    : t.apiKeyFor + w.name}
                </h2>
                <p>
                  {recipient ? t.shareCode : t.saveKey} {t.copyNow}
                </p>
                <code>{secret}</code>
              </article>
            )}
            <div className="desk-grid">
              <article>
                <h2>{t.invite}</h2>
                {form(
                  "invite",
                  <>
                    <label>
                      {t.email}
                      <input type="email" required name="email" />
                    </label>
                    <label>
                      {t.access}
                      <select name="role">
                        <option value="client">{t.clientOnly(w.name)}</option>
                        <option value="staff">{t.staffAll}</option>
                      </select>
                    </label>
                    {submit(t.genInvite)}
                  </>,
                )}
              </article>
              <article>
                <h2>{t.perfInteg}</h2>
                <p>
                  {w.connected ? t.connectedKey : t.noKey} · {t.publishMetrics}{" "}
                  {w.name} {t.fromSystem}
                </p>
                {form(
                  "integration",
                  <>
                    {submit(w.connected ? t.replaceKey : t.createKey)}
                    {w.connected && (
                      <button name="off" value="1">
                        {t.disconnect}
                      </button>
                    )}
                  </>,
                )}
              </article>
            </div>
            {accounts.map((a) => (
              <article key={a.id}>
                <h3>{a.email}</h3>
                <p>
                  {fr ? (t.roles[a.role] ?? a.role) : a.role} ·{" "}
                  {!a.enabled ? t.disabled : a.active ? t.active : t.awaiting}
                </p>
                <div className="row">
                  {a.enabled &&
                    form("reset", <button>{t.resetCode}</button>, a.id)}
                  {form(
                    "toggle",
                    <button>{a.enabled ? t.disable : t.enable}</button>,
                    a.id,
                  )}
                </div>
              </article>
            ))}
          </>
        )}
        {tab === "leads" && admin && (
          <>
            <h2>{t.leadsTitle}</h2>
            {!leads.length && <p>{t.noLeads}</p>}
            {leads.map((l) => (
              <article key={l.id}>
                <small>
                  {date(l.created_at)} ·{" "}
                  {fr ? (t.kinds[l.kind] ?? l.kind) : l.kind} · {l.status}
                </small>
                <h3>{l.data.businessName || l.data.name}</h3>
                {Object.entries(l.data).map(([k, v]) =>
                  v ? (
                    <p key={k}>
                      {k} · {String(v)}
                    </p>
                  ) : null,
                )}
                {w && (
                  <form method="get" action={P + "/dashboard"}>
                    <input type="hidden" name="tab" value="orders" />
                    <input type="hidden" name="lead" value={l.id} />
                    <label>
                      {t.clientWs}
                      <select name="workspace" defaultValue={w.id}>
                        {spaces.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button className="btn btn-outline">{t.prepare}</button>
                  </form>
                )}
                {form(
                  "lead",
                  <button>{l.status === "closed" ? t.reopen : t.close}</button>,
                  l.id,
                )}
              </article>
            ))}
          </>
        )}
        {w && ["billing", "reports", "messages"].includes(tab) && (
          <>
            {tab === "billing" && (
              <article>
                <h2>{planOf(w.plan)?.name || w.plan || t.subscription}</h2>
                <p>{w.services || t.noServices}</p>
                <p>
                  {w.terms?.price} {w.terms?.cycle}{" "}
                  {w.terms?.renewal && ` · ${t.renewal} ` + w.terms.renewal}
                </p>
                {[planOf(w.plan)]
                  .filter((p) => !!p)
                  .map((p) => (
                    <div key={p.id}>
                      <h3>{p.cadence}</h3>
                      <ul>
                        {p.includes.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <p>
                        {t.outside}
                        {p.notIncluded.join(", ")}
                      </p>
                    </div>
                  ))}
                {admin ? (
                  <details>
                    <summary>{t.editSub}</summary>
                    {form(
                      "plan",
                      <>
                        <label>
                          {t.planName}
                          <input
                            name="plan"
                            list="plans"
                            defaultValue={w.plan}
                          />
                          <datalist id="plans">
                            {plansL("en").map((p) => (
                              <option key={p.id} value={p.name} />
                            ))}
                          </datalist>
                        </label>
                        <label>
                          {t.price}
                          <input name="price" defaultValue={w.terms?.price} />
                        </label>
                        <label>
                          {t.cycle}
                          <input name="cycle" defaultValue={w.terms?.cycle} />
                        </label>
                        <label>
                          {t.nextRenewal}
                          <input
                            type="date"
                            name="renewal"
                            defaultValue={w.terms?.renewal}
                          />
                        </label>
                        <label>
                          {t.services}
                          <input name="services" defaultValue={w.services} />
                        </label>
                        {submit(t.saveSub)}
                      </>,
                    )}
                  </details>
                ) : (
                  <a href={"?tab=messages&workspace=" + w.id}>{t.reqChange}</a>
                )}
              </article>
            )}
            {(tab === "messages" || (tab === "billing" ? admin : team)) && (
              <article>
                <h2>
                  {tab === "messages"
                    ? t.newMessage
                    : tab === "reports"
                      ? t.reqApproval
                      : t.addInvoice}
                </h2>
                {form(
                  tab === "messages"
                    ? "message"
                    : tab === "reports"
                      ? "report"
                      : "invoice",
                  <>
                    {tab !== "messages" && (
                      <>
                        <label>
                          {tab === "billing" ? t.invoiceNum : t.deliverable}
                          <input required name="title" />
                        </label>
                        <label>
                          {t.secureLink}
                          <input name="url" type="url" placeholder="https://" />
                        </label>
                      </>
                    )}
                    <label>
                      {tab === "messages" ? t.message : t.details}
                      <textarea required name="body" maxLength={4000} />
                    </label>
                    {submit(tab === "messages" ? t.sendMessage : t.publish)}
                  </>,
                )}
              </article>
            )}
            {!list.length && (
              <p>
                {tab === "billing"
                  ? t.noInvoices
                  : tab === "messages"
                    ? t.noMessages
                    : t.noReports}
              </p>
            )}
            {list.map((r) => (
              <article key={r.id}>
                <small>
                  {date(r.created)} · {r.author}{" "}
                  {r.state && " · " + stateOf(r.state)}
                </small>
                <h2>{r.title}</h2>
                <p>{r.body}</p>
                {r.metrics && (
                  <p>
                    {channels
                      .map((c) => c.toUpperCase() + " " + r.metrics[c])
                      .join(" · ")}
                  </p>
                )}
                {r.url && (
                  <a target="_blank" rel="noreferrer" href={r.url}>
                    {t.viewDoc}
                  </a>
                )}
                {!team &&
                  r.state === "Pending" &&
                  form(
                    "review",
                    <div className="row">
                      <button
                        className="btn btn-primary"
                        name="decision"
                        value="Approve"
                      >
                        {t.approve}
                      </button>
                      <button name="decision" value="Changes">
                        {t.reqChanges}
                      </button>
                    </div>,
                    r.id,
                  )}
                {admin &&
                  r.state === "Due" &&
                  form("paid", <button>{t.markPaid}</button>, r.id)}
              </article>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
