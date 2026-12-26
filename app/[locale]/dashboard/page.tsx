import { Orders } from "@/components/Orders";
import { visible, status, type Order } from "@/lib/orders";
import { plans } from "@/content/plans";
import { services } from "@/content/services";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db, user } from "@/lib/portal";
import { Arrow } from "@/components/icons";
import "./portal.css";
export const metadata = {
  title: "Dashboard | Rank Sniper HQ",
  robots: { index: false, follow: false },
};
const sample = [52, 57, 55, 61, 68, 64, 73, 78]
  .map((score, i) => ({
    id: String(i),
    kind: "performance",
    created: new Date(Date.UTC(2026, i, 1)),
    title: "Monthly visibility report",
    body: "Search and AI visibility across four channels.",
    metrics: {
      seo: score + 8,
      geo: score - 5,
      aeo: score + 2,
      aio: score - 5,
      mentions: 142,
      citations: 87,
      keyword: "RV dealerships near Québec City",
      rank: 2,
      competitor: "Dealer B",
      competitorRank: 5,
    },
  }))
  .reverse();
const labels = {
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
};
const channels = ["seo", "geo", "aeo", "aio"];
const date = (v: Date) =>
  v.toLocaleDateString("en-CA", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
const average = (v: Record<string, number>) =>
  Math.round(channels.reduce((a, k) => a + v[k], 0) / 4);
export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const q = await searchParams,
    preview = q.preview === "1";
  const me = preview ? null : await user();
  if (!preview && !me) redirect("/client-access");
  const admin = me?.role === "admin",
    team = admin || me?.role === "staff";
  const pool = preview ? null : await db();
  const spaces = preview
    ? [
        {
          id: "demo",
          name: "Northline RV",
          plan: "Visibility Growth",
          services: "SEO, GEO, AEO, AI visibility",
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
    ? sample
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
                ? "Sample dashboard · Illustrative data"
                : admin
                  ? "Administration"
                  : team
                    ? "Strategy team"
                    : "Client dashboard"}
            </p>
            <h1>{queue ? "Order queue" : w?.name || "Client workspaces"}</h1>
          </div>
          {preview ? (
            <a className="btn btn-primary" href="/client-access">
              Client login <Arrow />
            </a>
          ) : (
            form("logout", <button>Sign out ↗</button>)
          )}
        </div>
        {team && (
          <div className="switcher">
            {spaces.map((s) => (
              <a
                key={s.id}
                aria-current={!queue && s.id === w.id}
                href={"/dashboard?tab=orders&workspace=" + s.id}
              >
                {s.name}
              </a>
            ))}
            {admin && (
              <details open={!w}>
                <summary>+ New client</summary>
                {form(
                  "create",
                  <>
                    <label>
                      Business name
                      <input name="name" maxLength={100} required />
                    </label>
                    {submit("Create workspace")}
                  </>,
                )}
              </details>
            )}
          </div>
        )}
        {!preview && (
          <nav aria-label="Dashboard">
            {tabs.map((t) => (
              <a
                key={t}
                aria-current={t === tab ? "page" : undefined}
                href={"/dashboard?tab=" + t + "&workspace=" + (w?.id || "")}
              >
                {t === "billing"
                  ? "Plan & billing"
                  : t === "queue"
                    ? "All orders"
                    : t}
              </a>
            ))}
          </nav>
        )}
        {q.error && (
          <p role="alert">
            Check the details and try again. Each account requires a unique
            email address.
          </p>
        )}
        {!w && tab !== "leads" && <p>No client workspaces yet.</p>}
        {queue && w && (
          <>
            <div className="work-line">
              <h2>All clients</h2>
              <div className="row">
                <a href="?tab=queue">All work</a>
                <a href="?tab=queue&scope=mine">Assigned to me</a>
                <a href="?tab=queue&scope=late">Overdue</a>
              </div>
            </div>
            <p>
              Open an order to assign work, publish a deliverable or check
              approval.
            </p>
            {q.scope === "mine" && <p>Showing work assigned to {me.email}.</p>}
            {q.scope === "late" && (
              <p>Showing open orders past their due date.</p>
            )}
            {!work.length && (
              <p>No orders yet. Select a client above to create one.</p>
            )}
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
                    {stage} · {items.length}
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
                      <span>{o.owner || "Unassigned"}</span>
                      <span>
                        {o.due &&
                        o.due < today &&
                        !["Completed", "Cancelled"].includes(o.phase)
                          ? "Overdue · "
                          : ""}
                        {o.due || "Set deadline"} →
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
            services={services.map((s) => s.name)}
            owners={owners}
            team={team}
            preview={preview}
            selected={q.order}
            lead={
              lead
                ? {
                    title: lead.topic || "Visibility audit",
                    brief: lead.message || lead.website || "",
                  }
                : undefined
            }
          />
        )}

        {preview && (
          <a
            className="preview-link"
            href={
              tab === "performance"
                ? "/client-access/preview"
                : "/client-access/preview?tab=performance"
            }
          >
            {tab === "performance"
              ? "← Sample orders"
              : "See sample performance metrics →"}
          </a>
        )}
        {w && tab === "performance" && (
          <>
            <div className="desk-grid">
              <article className="chart">
                <p className="eyebrow">Visibility score</p>
                <strong>
                  {latest ? average(latest) : "—"}
                  <small> / 100</small>
                </strong>
                <p>
                  {latest
                    ? date(reports[0].created) +
                      " · Average of SEO, GEO, AEO and AIO"
                    : "Your first performance report will appear here."}
                </p>
                {trend.length > 1 && (
                  <svg
                    viewBox="0 0 600 148"
                    role="img"
                    aria-label={
                      "Recent visibility scores " +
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
                <h2>Channel performance</h2>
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
                ["AI mentions", latest?.mentions],
                ["Citations", latest?.citations],
                [
                  "Keyword position",
                  latest ? "#" + latest.rank : null,
                  latest?.keyword,
                ],
                [
                  "Competitor position",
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
                <summary>Publish performance data</summary>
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
                    {submit("Publish report")}
                  </>,
                )}
              </details>
            )}
            {!preview && (
              <div className="desk-grid">
                <article>
                  <h2>Needs your attention</h2>
                  <a href={"?tab=reports&workspace=" + w.id}>
                    {history.filter((r) => r.state === "Pending").length}{" "}
                    pending approvals →
                  </a>
                </article>
                <article>
                  <h2>{w.plan || "Service plan"}</h2>
                  <p>{w.services || "No services assigned yet."}</p>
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
                    ? "Account code for " + recipient
                    : "Private API key for " + w.name}
                </h2>
                <p>
                  {recipient
                    ? "Share privately with the verified recipient. Use Activate your account on the login page within 24 hours."
                    : "Save this key in your reporting system. Keep it private. Replacing it disconnects the old key."}{" "}
                  Copy now before leaving this page.
                </p>
                <code>{secret}</code>
              </article>
            )}
            <div className="desk-grid">
              <article>
                <h2>Invite a member</h2>
                {form(
                  "invite",
                  <>
                    <label>
                      Email
                      <input type="email" required name="email" />
                    </label>
                    <label>
                      Access
                      <select name="role">
                        <option value="client">Client · {w.name} only</option>
                        <option value="staff">Staff · all clients</option>
                      </select>
                    </label>
                    {submit("Generate invitation")}
                  </>,
                )}
              </article>
              <article>
                <h2>Performance integration</h2>
                <p>
                  {w.connected ? "Connected key" : "No active key"} · Publish
                  metrics for {w.name} from your reporting system.
                </p>
                {form(
                  "integration",
                  <>
                    {submit(w.connected ? "Replace API key" : "Create API key")}
                    {w.connected && (
                      <button name="off" value="1">
                        Disconnect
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
                  {a.role} ·{" "}
                  {!a.enabled
                    ? "Disabled"
                    : a.active
                      ? "Active"
                      : "Awaiting activation"}
                </p>
                <div className="row">
                  {a.enabled &&
                    form(
                      "reset",
                      <button>Reset password and issue code</button>,
                      a.id,
                    )}
                  {form(
                    "toggle",
                    <button>{a.enabled ? "Disable" : "Enable"} account</button>,
                    a.id,
                  )}
                </div>
              </article>
            ))}
          </>
        )}
        {tab === "leads" && admin && (
          <>
            <h2>Bookings, enquiries and audits</h2>
            {!leads.length && <p>No enquiries or audits recorded yet.</p>}
            {leads.map((l) => (
              <article key={l.id}>
                <small>
                  {date(l.created_at)} · {l.kind} · {l.status}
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
                  <form method="get" action="/dashboard">
                    <input type="hidden" name="tab" value="orders" />
                    <input type="hidden" name="lead" value={l.id} />
                    <label>
                      Client workspace
                      <select name="workspace" defaultValue={w.id}>
                        {spaces.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                    </label>
                    <button className="btn btn-outline">Prepare order →</button>
                  </form>
                )}
                {form(
                  "lead",
                  <button>
                    {l.status === "closed" ? "Reopen" : "Close"} lead
                  </button>,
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
                <h2>{w.plan || "Subscription"}</h2>
                <p>{w.services || "No services assigned yet."}</p>
                <p>
                  {w.terms?.price} {w.terms?.cycle}{" "}
                  {w.terms?.renewal && " · Renewal " + w.terms.renewal}
                </p>
                {plans
                  .filter((p) => p.name === w.plan || p.id === w.plan)
                  .map((p) => (
                    <div key={p.id}>
                      <h3>{p.cadence}</h3>
                      <ul>
                        {p.includes.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                      <p>Outside scope · {p.notIncluded.join(", ")}</p>
                    </div>
                  ))}
                {admin ? (
                  <details>
                    <summary>Edit subscription</summary>
                    {form(
                      "plan",
                      <>
                        <label>
                          Plan name
                          <input
                            name="plan"
                            list="plans"
                            defaultValue={w.plan}
                          />
                          <datalist id="plans">
                            {plans.map((p) => (
                              <option key={p.id} value={p.name} />
                            ))}
                          </datalist>
                        </label>
                        <label>
                          Agreed price and currency
                          <input name="price" defaultValue={w.terms?.price} />
                        </label>
                        <label>
                          Billing frequency
                          <input name="cycle" defaultValue={w.terms?.cycle} />
                        </label>
                        <label>
                          Next renewal
                          <input
                            type="date"
                            name="renewal"
                            defaultValue={w.terms?.renewal}
                          />
                        </label>
                        <label>
                          Services
                          <input name="services" defaultValue={w.services} />
                        </label>
                        {submit("Save subscription")}
                      </>,
                    )}
                  </details>
                ) : (
                  <a href={"?tab=messages&workspace=" + w.id}>
                    Request a plan change →
                  </a>
                )}
              </article>
            )}
            {(tab === "messages" || (tab === "billing" ? admin : team)) && (
              <article>
                <h2>
                  {tab === "messages"
                    ? "New message"
                    : tab === "reports"
                      ? "Request approval"
                      : "Add invoice"}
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
                          {tab === "billing"
                            ? "Invoice number and amount"
                            : "Deliverable"}
                          <input required name="title" />
                        </label>
                        <label>
                          Secure document link (optional)
                          <input name="url" type="url" placeholder="https://" />
                        </label>
                      </>
                    )}
                    <label>
                      {tab === "messages" ? "Message" : "Details"}
                      <textarea required name="body" maxLength={4000} />
                    </label>
                    {submit(tab === "messages" ? "Send message" : "Publish")}
                  </>,
                )}
              </article>
            )}
            {!list.length && (
              <p>No {tab === "billing" ? "invoices" : tab} yet.</p>
            )}
            {list.map((r) => (
              <article key={r.id}>
                <small>
                  {date(r.created)} · {r.author} {r.state && " · " + r.state}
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
                    View document ↗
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
                        Approve
                      </button>
                      <button name="decision" value="Changes">
                        Request changes
                      </button>
                    </div>,
                    r.id,
                  )}
                {admin &&
                  r.state === "Due" &&
                  form("paid", <button>Mark paid</button>, r.id)}
              </article>
            ))}
          </>
        )}
      </div>
    </section>
  );
}
