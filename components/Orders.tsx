"use client";
import { useState, type FormEvent } from "react";
import {
  change,
  status,
  taskStatus,
  type Order,
  type Fields,
} from "@/lib/orders";
import { plansL } from "@/content/i18n";
import { Arrow } from "@/components/icons";

type Space = {
  id: string;
  name: string;
  plan: string;
  services: string;
  terms?: { price?: string; renewal?: string; cycle?: string };
};
type Props = {
  orders: Order[];
  space: Space;
  owners: string[];
  services: string[];
  serviceNames?: string[];
  fr?: boolean;
  team: boolean;
  preview: boolean;
  selected?: string;
  lead?: { title: string; brief: string };
};
const STATUS_FR: Record<string, string> = {
  Requested: "Demandée",
  "Changes requested": "Modifications demandées",
  "In progress": "En cours",
  "In review": "En révision",
  "Ready to close": "Prête à clôturer",
  Completed: "Terminée",
  Cancelled: "Annulée",
  Approved: "Approuvé",
};
const T = {
  en: {
    unscheduled: "Unscheduled",
    sampleTitles: [
      "Local landing page",
      "AI visibility audit",
      "Directory cleanup",
    ],
    sampleServices: ["Local SEO", "AI visibility", "Citations"],
    sampleBriefs: [
      "Create a French landing page for our Québec City showroom. Include service hours and financing options.",
      "Compare our mentions in AI answers with two local dealerships.",
      "Verify opening hours and phone numbers across our business listings.",
    ],
    taskTitles: [
      "Listing inventory",
      "French page copy",
      "Corrected listings",
      "Local business schema",
    ],
    taskBody: [
      "Reviewed 12 directory entries. Three need updated hours.",
      "Découvrez nos roulottes à Québec. Visitez notre salle de montre pour comparer les modèles et discuter des options de financement.",
    ],
    logReceived: "2026-08-01 · Order received",
    couldNot: "Could not update this order.",
    draftSaved: "Private draft saved.",
    sent: "Sent for client review.",
    received: "Order received.",
    updated: "Order updated.",
    preview: "Interactive preview · Changes reset on reload",
    switchTo: (staff: boolean) =>
      `Switch to ${staff ? "client" : "staff"} view →`,
    servicePlan: "Service plan",
    noPlan: "No plan assigned",
    renewal: "Renewal",
    planDetails: "Plan details",
    scopePending: "Scope pending confirmation",
    planInvoices: "Plan and invoices →",
    orders: "Orders",
    newOrderBtn: "+ New order",
    findOrder: "Find an order…",
    searchOrders: "Search orders",
    orderStatus: "Order status",
    allStatuses: "All statuses",
    due: "Due",
    awaiting: "Awaiting assignment",
    noMatch: "No matching orders.",
    createFirst: "Create your first order to start tracking work.",
    fromEnquiry: "Create order from enquiry",
    newOrder: "New order",
    planPending: "Plan pending",
    orderTitle: "Order title",
    service: "Service",
    selectService: "Select service",
    other: "Other",
    brief: "Brief",
    briefPh:
      "What should we deliver? Include the site, goals and any deadlines.",
    createOrder: "Create order",
    submitReq: "Submit request",
    cancel: "Cancel",
    order: "ORDER",
    noPlanAtSub: "No plan at submission",
    unassigned: "Unassigned",
    dueDot: "Due",
    editAssign: "Edit assignment",
    process: "Process order",
    assignedTo: "Assigned to",
    dueDate: "Due date",
    updateAssign: "Update assignment",
    acceptStart: "Accept and start",
    cancelOrder: "Cancel this order",
    reason: "Reason",
    confirmCancel: "Confirm cancellation",
    deliverables: "Deliverables",
    approvedCount: "approved",
    version: "Version",
    openDeliv: "Open deliverable ↗",
    clientFeedback: "Client feedback",
    editDraft: "Edit private draft",
    workOn: "Work on deliverable",
    notes: "Content or delivery notes",
    privLink: "Private document link (optional)",
    saveDraft: "Save draft",
    sendReview: "Send for review",
    feedbackRev: "Feedback for revisions",
    approve: "Approve",
    reqChanges: "Request changes",
    newDeliv: "New deliverable",
    delivPh: "e.g. Local SEO audit",
    addDeliv: "Add deliverable",
    complete: "Complete order",
    history: "Order history",
    selectOrCreate: "Select an order or create one to get started.",
    staff: "staff",
    client: "client",
  },
  fr: {
    unscheduled: "Non planifiée",
    sampleTitles: [
      "Page de destination locale",
      "Audit de visibilité en IA",
      "Nettoyage des répertoires",
    ],
    sampleServices: ["SEO local", "Visibilité en IA", "Citations"],
    sampleBriefs: [
      "Créer une page de destination en français pour notre salle de montre de Québec. Inclure les heures de service et les options de financement.",
      "Comparer nos mentions dans les réponses d’IA avec celles de deux concessionnaires locaux.",
      "Vérifier les heures d’ouverture et les numéros de téléphone dans nos fiches d’entreprise.",
    ],
    taskTitles: [
      "Inventaire des fiches",
      "Texte de la page en français",
      "Fiches corrigées",
      "Schéma d’entreprise locale",
    ],
    taskBody: [
      "12 entrées de répertoire passées en revue. Trois nécessitent une mise à jour des heures.",
      "Découvrez nos roulottes à Québec. Visitez notre salle de montre pour comparer les modèles et discuter des options de financement.",
    ],
    logReceived: "2026-08-01 · Commande reçue",
    couldNot: "Impossible de mettre à jour cette commande.",
    draftSaved: "Brouillon privé enregistré.",
    sent: "Envoyé pour révision par le client.",
    received: "Commande reçue.",
    updated: "Commande mise à jour.",
    preview:
      "Aperçu interactif · Les modifications sont réinitialisées au rechargement",
    switchTo: (staff: boolean) =>
      `Passer à la vue ${staff ? "client" : "équipe"} →`,
    servicePlan: "Forfait de service",
    noPlan: "Aucun forfait attribué",
    renewal: "Renouvellement",
    planDetails: "Détails du forfait",
    scopePending: "Portée en attente de confirmation",
    planInvoices: "Forfait et factures →",
    orders: "Commandes",
    newOrderBtn: "+ Nouvelle commande",
    findOrder: "Rechercher une commande…",
    searchOrders: "Rechercher des commandes",
    orderStatus: "Statut de la commande",
    allStatuses: "Tous les statuts",
    due: "Échéance",
    awaiting: "En attente d’attribution",
    noMatch: "Aucune commande correspondante.",
    createFirst:
      "Créez votre première commande pour commencer le suivi du travail.",
    fromEnquiry: "Créer une commande à partir de la demande",
    newOrder: "Nouvelle commande",
    planPending: "Forfait en attente",
    orderTitle: "Titre de la commande",
    service: "Service",
    selectService: "Choisir un service",
    other: "Autre",
    brief: "Description",
    briefPh:
      "Que devons-nous livrer ? Indiquez le site, les objectifs et les échéances.",
    createOrder: "Créer la commande",
    submitReq: "Soumettre la demande",
    cancel: "Annuler",
    order: "COMMANDE",
    noPlanAtSub: "Aucun forfait à la soumission",
    unassigned: "Non attribuée",
    dueDot: "Échéance",
    editAssign: "Modifier l’attribution",
    process: "Traiter la commande",
    assignedTo: "Attribuée à",
    dueDate: "Date d’échéance",
    updateAssign: "Mettre à jour l’attribution",
    acceptStart: "Accepter et commencer",
    cancelOrder: "Annuler cette commande",
    reason: "Raison",
    confirmCancel: "Confirmer l’annulation",
    deliverables: "Livrables",
    approvedCount: "approuvés",
    version: "Version",
    openDeliv: "Ouvrir le livrable ↗",
    clientFeedback: "Commentaires du client",
    editDraft: "Modifier le brouillon privé",
    workOn: "Travailler sur le livrable",
    notes: "Contenu ou notes de livraison",
    privLink: "Lien privé vers le document (facultatif)",
    saveDraft: "Enregistrer le brouillon",
    sendReview: "Envoyer pour révision",
    feedbackRev: "Commentaires pour les révisions",
    approve: "Approuver",
    reqChanges: "Demander des modifications",
    newDeliv: "Nouveau livrable",
    delivPh: "p. ex. Audit SEO local",
    addDeliv: "Ajouter un livrable",
    complete: "Terminer la commande",
    history: "Historique de la commande",
    selectOrCreate: "Sélectionnez une commande ou créez-en une pour commencer.",
    staff: "équipe",
    client: "client",
  },
};
const makeDemo = (t: (typeof T)["en"]): Order[] =>
  t.sampleTitles.map((title, i) => ({
    id: "sample" + i,
    number: String(1048 - i),
    workspace: "demo",
    title,
    version: 1,
    plan: "Visibility Growth",
    service: t.sampleServices[i],
    owner: i === 1 ? "" : "Alex Morgan",
    due: i === 1 ? "" : "2026-08-24",
    phase: i === 1 ? "Requested" : "In progress",
    created: "2026-08-01",
    updated: "2026-08-02",
    brief: t.sampleBriefs[i],
    tasks:
      i === 1
        ? []
        : [
            {
              id: "a",
              title: i ? t.taskTitles[0] : t.taskTitles[1],
              versions: [
                {
                  body: i ? t.taskBody[0] : t.taskBody[1],
                  url: "",
                  submitted: "2026-08-02",
                },
              ],
            },
            {
              id: "b",
              title: i ? t.taskTitles[2] : t.taskTitles[3],
              versions: [],
            },
          ],
    log: [t.logReceived],
  }));
export function Orders({
  orders,
  space: w,
  team,
  preview,
  services,
  serviceNames,
  fr = false,
  owners,
  selected,
  lead,
}: Props) {
  const t = T[fr ? "fr" : "en"];
  const st = (v: string) => (fr ? (STATUS_FR[v] ?? v) : v);
  const date = (v: string) =>
    v
      ? new Date(v).toLocaleDateString(fr ? "fr-CA" : "en-CA", {
          month: "short",
          day: "numeric",
          year: "numeric",
          timeZone: "UTC",
        })
      : t.unscheduled;
  const [rows, setRows] = useState(preview ? makeDemo(t) : orders);
  const [staff, setStaff] = useState(team || preview);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(selected || rows[0]?.id);
  const [creating, setCreating] = useState(!!lead);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const planEn = plansL("en").find((p) => p.name === w.plan || p.id === w.plan);
  const plan =
    planEn && plansL(fr ? "fr" : "en").find((p) => p.id === planEn.id);
  const planName = plan?.name || w.plan;
  const shown = rows.filter(
    (r) =>
      (!filter || status(r) === filter) &&
      [r.title, r.number, r.service, r.owner]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const o = shown.find((r) => r.id === active) || shown[0];
  const people = preview ? ["Alex Morgan", "Sam Lee"] : owners;
  function select(id: string) {
    setActive(id);
    setCreating(false);
    setNotice("");
    setError("");
  }
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget,
      button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement;
    const f: Fields = {
      ...(Object.fromEntries(new FormData(form)) as Fields),
      workspace: w.id,
      id: o?.id || "",
      version: String(o?.version),
      action: button?.value || form.dataset.action || "",
    };
    setBusy(true);
    setError("");
    setNotice("");
    try {
      let next: Order;
      if (preview)
        next = change(
          f.action === "create" ? null : o,
          f,
          staff,
          w.plan,
          people,
          crypto.randomUUID(),
          new Date().toISOString(),
        );
      else {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(f),
        });
        const data = await res.json();
        if (!res.ok) throw Error(data.error || t.couldNot);
        next = data.order;
      }
      setRows([next, ...rows.filter((r) => r.id !== next.id)]);
      setFilter("");
      setSearch("");
      select(next.id);
      setNotice(
        f.action === "draft"
          ? t.draftSaved
          : f.action === "send"
            ? t.sent
            : f.action === "create"
              ? t.received
              : t.updated,
      );
      if (f.action === "add") form.reset();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  const btn = (a: string, label: string, primary = true) => (
    <button
      type="submit"
      disabled={busy}
      value={a}
      className={primary ? "btn btn-primary" : "btn btn-outline"}
    >
      {label}
      {primary && <Arrow />}
    </button>
  );
  return (
    <div className="orders">
      {preview && (
        <div className="simulation">
          <span>{t.preview}</span>
          <button
            onClick={() => {
              setStaff(!staff);
              select(o?.id);
            }}
          >
            {t.switchTo(staff)}
          </button>
        </div>
      )}
      <div className="order-plan">
        <div>
          <small>{t.servicePlan}</small>
          <h2>{planName || t.noPlan}</h2>
          <p>
            {w.terms?.price} {w.terms?.cycle}{" "}
            {w.terms?.renewal && ` · ${t.renewal} ` + date(w.terms.renewal)}
          </p>
          <details>
            <summary>{t.planDetails}</summary>
            <p>{w.services || plan?.cadence || t.scopePending}</p>
            {plan && (
              <ul>
                {plan.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            {!preview && (
              <a href={"?tab=billing&workspace=" + w.id}>{t.planInvoices}</a>
            )}
          </details>
        </div>
        {["Requested", "In progress", "In review", "Changes requested"].map(
          (s) => (
            <button
              key={s}
              aria-pressed={filter === s}
              onClick={() => {
                setFilter(filter === s ? "" : s);
                setCreating(false);
                setSearch("");
              }}
            >
              <strong>{rows.filter((r) => status(r) === s).length}</strong>
              {st(s)}
            </button>
          ),
        )}
      </div>
      <div className="work-grid">
        <div className="work-list">
          <div className="work-line">
            <h2>{t.orders}</h2>
            <button
              className="btn btn-primary"
              onClick={() => {
                setCreating(true);
                setNotice("");
                setError("");
              }}
            >
              {t.newOrderBtn}
            </button>
          </div>
          <input
            type="search"
            placeholder={t.findOrder}
            aria-label={t.searchOrders}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            aria-label={t.orderStatus}
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">{t.allStatuses}</option>
            {[
              "Requested",
              "In progress",
              "In review",
              "Changes requested",
              "Ready to close",
              "Completed",
              "Cancelled",
            ].map((s) => (
              <option key={s} value={s}>
                {st(s)}
              </option>
            ))}
          </select>
          <div className="order-scroll">
            {shown.map((r) => (
              <button
                className="order-row"
                key={r.id}
                aria-current={!creating && r.id === o?.id}
                onClick={() => select(r.id)}
              >
                <small>
                  #{r.number} · {r.service}
                </small>
                <b>{r.title}</b>
                <span>
                  {st(status(r))} ·{" "}
                  {r.due ? t.due + " " + date(r.due) : t.awaiting}
                </span>
              </button>
            ))}
          </div>
          {!shown.length && <p>{rows.length ? t.noMatch : t.createFirst}</p>}
        </div>
        <div
          className="work-detail"
          key={(creating ? "new" : o?.id) + String(staff)}
        >
          {notice && <p role="status">{notice}</p>}
          {creating ? (
            <>
              <h2>{lead ? t.fromEnquiry : t.newOrder}</h2>
              <p>
                {w.name} · {planName || t.planPending}
              </p>
              <form onSubmit={save} data-action="create">
                <label>
                  {t.orderTitle}
                  <input
                    name="title"
                    required
                    maxLength={160}
                    defaultValue={lead?.title}
                  />
                </label>
                <label>
                  {t.service}
                  <select name="service" required defaultValue="">
                    <option disabled value="">
                      {t.selectService}
                    </option>
                    {services.map((s, i) => (
                      <option key={s} value={s}>
                        {serviceNames?.[i] ?? s}
                      </option>
                    ))}
                    <option value="Other">{t.other}</option>
                  </select>
                </label>
                <label>
                  {t.brief}
                  <textarea
                    required
                    name="brief"
                    defaultValue={lead?.brief}
                    maxLength={5000}
                    placeholder={t.briefPh}
                  />
                </label>
                <div className="row">
                  {btn("create", staff ? t.createOrder : t.submitReq)}
                  <button type="button" onClick={() => setCreating(false)}>
                    {t.cancel}
                  </button>
                </div>
              </form>
            </>
          ) : o ? (
            <>
              <div className="work-line">
                <small>
                  {t.order} #{o.number} · {date(o.created)}
                </small>
                <b>{st(status(o))}</b>
              </div>
              <h2>{o.title}</h2>
              <p>
                {o.service} · {o.plan || t.noPlanAtSub}
              </p>
              <p className="brief">{o.brief}</p>
              <div className="work-line">
                <span>{o.owner || t.unassigned}</span>
                <span>
                  {t.dueDot} · {date(o.due)}
                </span>
              </div>
              {staff && ["Requested", "In progress"].includes(o.phase) && (
                <details open={o.phase === "Requested"}>
                  <summary>{o.owner ? t.editAssign : t.process}</summary>
                  <form onSubmit={save} data-action="schedule">
                    <label>
                      {t.assignedTo}
                      <select
                        name="owner"
                        defaultValue={o.owner || people[0]}
                        required
                      >
                        {people.map((p) => (
                          <option key={p}>{p}</option>
                        ))}
                      </select>
                    </label>
                    <label>
                      {t.dueDate}
                      <input
                        type="date"
                        name="due"
                        defaultValue={o.due}
                        required
                      />
                    </label>
                    {btn("schedule", o.owner ? t.updateAssign : t.acceptStart)}
                  </form>
                  {!o.tasks.length && (
                    <details>
                      <summary>{t.cancelOrder}</summary>
                      <form onSubmit={save}>
                        <label>
                          {t.reason}
                          <input required name="reason" maxLength={500} />
                        </label>
                        {btn("cancel", t.confirmCancel, false)}
                      </form>
                    </details>
                  )}
                </details>
              )}
              <div className="work-line">
                <h3>{t.deliverables}</h3>
                <span>
                  {o.tasks.filter((k) => taskStatus(k) === "Approved").length} /{" "}
                  {o.tasks.length} {t.approvedCount}
                </span>
              </div>
              {o.tasks.map((k) => (
                <article key={k.id}>
                  <div className="work-line">
                    <strong>{k.title}</strong>
                    <small>{st(taskStatus(k))}</small>
                  </div>
                  {k.versions.map((v, i) => (
                    <details key={i} open={i === k.versions.length - 1}>
                      <summary>
                        {t.version} {i + 1} · {date(v.submitted)}
                      </summary>
                      <p>{v.body}</p>
                      {v.url && (
                        <a href={v.url} target="_blank" rel="noreferrer">
                          {t.openDeliv}
                        </a>
                      )}
                      {v.feedback && (
                        <p>
                          <strong>{t.clientFeedback}</strong> · {v.feedback}
                        </p>
                      )}
                    </details>
                  ))}
                  {staff &&
                    ["In progress", "Changes requested"].includes(
                      taskStatus(k),
                    ) && (
                      <details>
                        <summary>{k.draft ? t.editDraft : t.workOn}</summary>
                        <form onSubmit={save} data-action="draft">
                          <input type="hidden" name="task" value={k.id} />
                          <label>
                            {t.notes}
                            <textarea
                              name="body"
                              defaultValue={k.draft ?? k.versions.at(-1)?.body}
                              required
                              maxLength={15000}
                            />
                          </label>
                          <label>
                            {t.privLink}
                            <input
                              name="url"
                              type="url"
                              pattern="https://.*"
                              defaultValue={k.link ?? k.versions.at(-1)?.url}
                            />
                          </label>
                          <div className="row">
                            {btn("draft", t.saveDraft, false)}
                            {btn("send", t.sendReview)}
                          </div>
                        </form>
                      </details>
                    )}
                  {!staff && taskStatus(k) === "In review" && (
                    <form onSubmit={save}>
                      <input type="hidden" name="task" value={k.id} />
                      <label>
                        {t.feedbackRev}
                        <textarea name="feedback" maxLength={2000} />
                      </label>
                      <div className="row">
                        {btn("approve", t.approve)}
                        {btn("revise", t.reqChanges, false)}
                      </div>
                    </form>
                  )}
                </article>
              ))}
              {staff && o.phase === "In progress" && (
                <form onSubmit={save} data-action="add">
                  <label>
                    {t.newDeliv}
                    <input
                      name="title"
                      placeholder={t.delivPh}
                      required
                      maxLength={160}
                    />
                  </label>
                  {btn("add", t.addDeliv, false)}
                </form>
              )}
              {staff && status(o) === "Ready to close" && (
                <form onSubmit={save}>{btn("close", t.complete)}</form>
              )}
              <details>
                <summary>{t.history}</summary>
                {o.log.map((entry, i) => (
                  <p key={i}>{entry}</p>
                ))}
              </details>
            </>
          ) : (
            <p>{t.selectOrCreate}</p>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
    </div>
  );
}
