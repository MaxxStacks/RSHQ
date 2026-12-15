"use client";
import { useState, type FormEvent } from "react";
import {
  change,
  status,
  taskStatus,
  type Order,
  type Fields,
} from "@/lib/orders";
import { plans } from "@/content/plans";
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
  team: boolean;
  preview: boolean;
  selected?: string;
  lead?: { title: string; brief: string };
};
const date = (s: string) =>
  s
    ? new Date(s).toLocaleDateString("en-CA", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      })
    : "Unscheduled";
const demo: Order[] = [
  "Local landing page",
  "AI visibility audit",
  "Directory cleanup",
].map((title, i) => ({
  id: "sample" + i,
  number: String(1048 - i),
  workspace: "demo",
  title,
  version: 1,
  plan: "Visibility Growth",
  service: ["Local SEO", "AI visibility", "Citations"][i],
  owner: i === 1 ? "" : "Alex Morgan",
  due: i === 1 ? "" : "2026-08-24",
  phase: i === 1 ? "Requested" : "In progress",
  created: "2026-08-01",
  updated: "2026-08-02",
  brief: [
    "Create a French landing page for our Québec City showroom. Include service hours and financing options.",
    "Compare our mentions in AI answers with two local dealerships.",
    "Verify opening hours and phone numbers across our business listings.",
  ][i],
  tasks:
    i === 1
      ? []
      : [
          {
            id: "a",
            title: i ? "Listing inventory" : "French page copy",
            versions: [
              {
                body: i
                  ? "Reviewed 12 directory entries. Three need updated hours."
                  : "Découvrez nos roulottes à Québec. Visitez notre salle de montre pour comparer les modèles et discuter des options de financement.",
                url: "",
                submitted: "2026-08-02",
              },
            ],
          },
          {
            id: "b",
            title: i ? "Corrected listings" : "Local business schema",
            versions: [],
          },
        ],
  log: ["2026-08-01 · Order received"],
}));
export function Orders({
  orders,
  space: w,
  team,
  preview,
  services,
  owners,
  selected,
  lead,
}: Props) {
  const [rows, setRows] = useState(preview ? demo : orders);
  const [staff, setStaff] = useState(team || preview);
  const [filter, setFilter] = useState("");
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(selected || rows[0]?.id);
  const [creating, setCreating] = useState(!!lead);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const plan = plans.find((p) => p.name === w.plan || p.id === w.plan);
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
        if (!res.ok) throw Error(data.error || "Could not update this order.");
        next = data.order;
      }
      setRows([next, ...rows.filter((r) => r.id !== next.id)]);
      setFilter("");
      setSearch("");
      select(next.id);
      setNotice(
        f.action === "draft"
          ? "Private draft saved."
          : f.action === "send"
            ? "Sent for client review."
            : f.action === "create"
              ? "Order received."
              : "Order updated.",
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
          <span>Interactive preview · Changes reset on reload</span>
          <button
            onClick={() => {
              setStaff(!staff);
              select(o?.id);
            }}
          >
            Switch to {staff ? "client" : "staff"} view →
          </button>
        </div>
      )}
      <div className="order-plan">
        <div>
          <small>Service plan</small>
          <h2>{w.plan || "No plan assigned"}</h2>
          <p>
            {w.terms?.price} {w.terms?.cycle}{" "}
            {w.terms?.renewal && " · Renewal " + date(w.terms.renewal)}
          </p>
          <details>
            <summary>Plan details</summary>
            <p>{w.services || plan?.cadence || "Scope pending confirmation"}</p>
            {plan && (
              <ul>
                {plan.includes.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            )}
            {!preview && (
              <a href={"?tab=billing&workspace=" + w.id}>Plan and invoices →</a>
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
              {s}
            </button>
          ),
        )}
      </div>
      <div className="work-grid">
        <div className="work-list">
          <div className="work-line">
            <h2>Orders</h2>
            <button
              className="btn btn-primary"
              onClick={() => {
                setCreating(true);
                setNotice("");
                setError("");
              }}
            >
              + New order
            </button>
          </div>
          <input
            type="search"
            placeholder="Find an order…"
            aria-label="Search orders"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            aria-label="Order status"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All statuses</option>
            {[
              "Requested",
              "In progress",
              "In review",
              "Changes requested",
              "Ready to close",
              "Completed",
              "Cancelled",
            ].map((s) => (
              <option key={s}>{s}</option>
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
                  {status(r)} ·{" "}
                  {r.due ? "Due " + date(r.due) : "Awaiting assignment"}
                </span>
              </button>
            ))}
          </div>
          {!shown.length && (
            <p>
              {rows.length
                ? "No matching orders."
                : "Create your first order to start tracking work."}
            </p>
          )}
        </div>
        <div
          className="work-detail"
          key={(creating ? "new" : o?.id) + String(staff)}
        >
          {notice && <p role="status">{notice}</p>}
          {creating ? (
            <>
              <h2>{lead ? "Create order from enquiry" : "New order"}</h2>
              <p>
                {w.name} · {w.plan || "Plan pending"}
              </p>
              <form onSubmit={save} data-action="create">
                <label>
                  Order title
                  <input
                    name="title"
                    required
                    maxLength={160}
                    defaultValue={lead?.title}
                  />
                </label>
                <label>
                  Service
                  <select name="service" required defaultValue="">
                    <option disabled value="">
                      Select service
                    </option>
                    {services.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Brief
                  <textarea
                    required
                    name="brief"
                    defaultValue={lead?.brief}
                    maxLength={5000}
                    placeholder="What should we deliver? Include the site, goals and any deadlines."
                  />
                </label>
                <div className="row">
                  {btn("create", staff ? "Create order" : "Submit request")}
                  <button type="button" onClick={() => setCreating(false)}>
                    Cancel
                  </button>
                </div>
              </form>
            </>
          ) : o ? (
            <>
              <div className="work-line">
                <small>
                  ORDER #{o.number} · {date(o.created)}
                </small>
                <b>{status(o)}</b>
              </div>
              <h2>{o.title}</h2>
              <p>
                {o.service} · {o.plan || "No plan at submission"}
              </p>
              <p className="brief">{o.brief}</p>
              <div className="work-line">
                <span>{o.owner || "Unassigned"}</span>
                <span>Due · {date(o.due)}</span>
              </div>
              {staff && ["Requested", "In progress"].includes(o.phase) && (
                <details open={o.phase === "Requested"}>
                  <summary>
                    {o.owner ? "Edit assignment" : "Process order"}
                  </summary>
                  <form onSubmit={save} data-action="schedule">
                    <label>
                      Assigned to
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
                      Due date
                      <input
                        type="date"
                        name="due"
                        defaultValue={o.due}
                        required
                      />
                    </label>
                    {btn(
                      "schedule",
                      o.owner ? "Update assignment" : "Accept and start",
                    )}
                  </form>
                  {!o.tasks.length && (
                    <details>
                      <summary>Cancel this order</summary>
                      <form onSubmit={save}>
                        <label>
                          Reason
                          <input required name="reason" maxLength={500} />
                        </label>
                        {btn("cancel", "Confirm cancellation", false)}
                      </form>
                    </details>
                  )}
                </details>
              )}
              <div className="work-line">
                <h3>Deliverables</h3>
                <span>
                  {o.tasks.filter((t) => taskStatus(t) === "Approved").length} /{" "}
                  {o.tasks.length} approved
                </span>
              </div>
              {o.tasks.map((t) => (
                <article key={t.id}>
                  <div className="work-line">
                    <strong>{t.title}</strong>
                    <small>{taskStatus(t)}</small>
                  </div>
                  {t.versions.map((v, i) => (
                    <details key={i} open={i === t.versions.length - 1}>
                      <summary>
                        Version {i + 1} · {date(v.submitted)}
                      </summary>
                      <p>{v.body}</p>
                      {v.url && (
                        <a href={v.url} target="_blank" rel="noreferrer">
                          Open deliverable ↗
                        </a>
                      )}
                      {v.feedback && (
                        <p>
                          <strong>Client feedback</strong> · {v.feedback}
                        </p>
                      )}
                    </details>
                  ))}
                  {staff &&
                    ["In progress", "Changes requested"].includes(
                      taskStatus(t),
                    ) && (
                      <details>
                        <summary>
                          {t.draft
                            ? "Edit private draft"
                            : "Work on deliverable"}
                        </summary>
                        <form onSubmit={save} data-action="draft">
                          <input type="hidden" name="task" value={t.id} />
                          <label>
                            Content or delivery notes
                            <textarea
                              name="body"
                              defaultValue={t.draft ?? t.versions.at(-1)?.body}
                              required
                              maxLength={15000}
                            />
                          </label>
                          <label>
                            Private document link (optional)
                            <input
                              name="url"
                              type="url"
                              pattern="https://.*"
                              defaultValue={t.link ?? t.versions.at(-1)?.url}
                            />
                          </label>
                          <div className="row">
                            {btn("draft", "Save draft", false)}
                            {btn("send", "Send for review")}
                          </div>
                        </form>
                      </details>
                    )}
                  {!staff && taskStatus(t) === "In review" && (
                    <form onSubmit={save}>
                      <input type="hidden" name="task" value={t.id} />
                      <label>
                        Feedback for revisions
                        <textarea name="feedback" maxLength={2000} />
                      </label>
                      <div className="row">
                        {btn("approve", "Approve")}
                        {btn("revise", "Request changes", false)}
                      </div>
                    </form>
                  )}
                </article>
              ))}
              {staff && o.phase === "In progress" && (
                <form onSubmit={save} data-action="add">
                  <label>
                    New deliverable
                    <input
                      name="title"
                      placeholder="e.g. Local SEO audit"
                      required
                      maxLength={160}
                    />
                  </label>
                  {btn("add", "Add deliverable", false)}
                </form>
              )}
              {staff && status(o) === "Ready to close" && (
                <form onSubmit={save}>{btn("close", "Complete order")}</form>
              )}
              <details>
                <summary>Order history</summary>
                {o.log.map((entry, i) => (
                  <p key={i}>{entry}</p>
                ))}
              </details>
            </>
          ) : (
            <p>Select an order or create one to get started.</p>
          )}
          {error && <p role="alert">{error}</p>}
        </div>
      </div>
    </div>
  );
}
