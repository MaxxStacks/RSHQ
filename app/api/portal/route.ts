import { cookies } from "next/headers";
import { z } from "zod";
import { clientIp, json, readJson, sameOrigin } from "@/lib/request";
import { rateLimit } from "@/lib/rate-limit";
import {
  db,
  user,
  password,
  hash,
  matches,
  token,
  stats,
  publish,
} from "@/lib/portal";

function goTo(path: string) {
  return new Response(null, {
    status: 303,
    headers: { Location: path, "Cache-Control": "no-store" },
  });
}
export async function POST(req: Request) {
  // Keep French visitors in French: redirects follow the language of the page that posted.
  let fr = false;
  try { fr = /^\/fr(\/|$)/.test(new URL(req.headers.get('referer') || '').pathname); } catch { /* no referer */ }
  const go = (path: string) => goTo(fr && path.startsWith('/') ? `/fr${path}` : path);
  if (!sameOrigin(req)) return json({}, 403);
  const api = req.headers.get("authorization");
  if (api) {
    if (
      !api.startsWith("Bearer ") ||
      !rateLimit("feed" + clientIp(req), 100, 60000).ok
    )
      return json({}, 403);
    const p = await db();
    const w = (
      await p.query("select id from workspaces where integration=$1", [
        hash(api.slice(7)),
      ])
    ).rows[0];
    if (!w) return json({}, 403);
    const data = stats.safeParse(await readJson(req).catch(() => null));
    if (!data.success) return json({ error: "Invalid performance data" }, 422);
    await publish(w.id, "Integration", data.data);
    return json({ published: true });
  }
  if (
    !req.headers.get("origin") ||
    !req.headers
      .get("content-type")
      ?.startsWith("application/x-www-form-urlencoded")
  )
    return json({}, 403);
  const f = await req.formData();
  const val = (key: string) => String(f.get(key) ?? "").trim();
  const action = val("action"),
    email = val("email").toLowerCase();
  const jar = await cookies();
  const opts = {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
  };
  const member = await user();
  const p = await db();
  const end = async () => {
    await p.query(
      "delete from portal_sessions where token=$1 or expires<=now()",
      [hash(jar.get("rshq_session")?.value || "")],
    );
    jar.delete("rshq_session");
    jar.delete("portal_secret");
  };
  if (action === "logout") {
    await end();
    return go("/client-access");
  }
  if (["login", "activate", "owner"].includes(action)) {
    const bad = () => go("/client-access?error=1&mode=" + action);
    const pass = String(f.get("password") ?? "");
    const code = val("code");
    if (
      !rateLimit("auth" + clientIp(req), 30, 600000).ok ||
      !rateLimit("account" + email, 12, 600000).ok ||
      !z.email().max(254).safeParse(email).success ||
      pass.length < 12 ||
      pass.length > 200
    )
      return bad();
    if (action === "owner") {
      if (
        !process.env.PORTAL_OWNER_CODE ||
        !matches(code, process.env.PORTAL_OWNER_CODE)
      )
        return bad();
      const c = await p.connect();
      try {
        await c.query("begin");
        await c.query("lock table members in exclusive mode");
        const r = await c.query(
          "insert into members(email,password,role) select $1,$2,'admin' where not exists(select 1 from members)",
          [email, await password(pass)],
        );
        await c.query("commit");
        if (!r.rowCount) return bad();
      } catch (e) {
        await c.query("rollback");
        throw e;
      } finally {
        c.release();
      }
    }
    if (action === "activate") {
      if (!code) return bad();
      const r = await p.query(
        "update members set password=$1,code=null,expires=null where email=$2 and code=$3 and expires>now() and enabled",
        [await password(pass), email, hash(code)],
      );
      if (!r.rowCount) return bad();
    }
    const account = (
      await p.query(
        "select id,password from members where email=$1 and enabled",
        [email],
      )
    ).rows[0];
    const candidate = await password(
      pass,
      account?.password?.split(".")[0] || token(),
    );
    if (!account?.password || !matches(account.password, candidate))
      return bad();
    await end();
    const raw = token();
    await p.query(
      "insert into portal_sessions values($1,$2,$3,now()+interval '12 hours')",
      [hash(raw), account.id, account.password],
    );
    jar.set("rshq_session", raw, { ...opts, maxAge: 43200 });
    return go("/dashboard");
  }
  if (!member) return go("/client-access");
  const admin = member.role === "admin",
    team = member.role !== "client";
  const id = member.workspace || val("workspace");
  const uuid = (v: string) => z.uuid().safeParse(v).success;
  const invalid = () =>
    go("/dashboard?error=1" + (uuid(id) ? "&workspace=" + id : ""));
  const flash = (secret: string, recipient: string) =>
    jar.set(
      "portal_secret",
      [id, secret, Buffer.from(recipient).toString("base64url")].join("."),
      { ...opts, maxAge: 300 },
    );
  jar.delete("portal_secret");
  if (
    action === "create" &&
    admin &&
    val("name") &&
    val("name").length <= 100
  ) {
    const w = await p.query(
      "insert into workspaces(name) values($1) returning id",
      [val("name")],
    );
    return go("/dashboard?workspace=" + w.rows[0].id + "&tab=accounts");
  }
  if (admin && action === "lead" && uuid(val("item"))) {
    await p.query(
      "update submissions set status=case when status='closed' then 'new' else 'closed' end where id=$1",
      [val("item")],
    );
    return go("/dashboard?tab=leads");
  }
  if (!uuid(id)) return invalid();
  const back = (tab: string) =>
    go("/dashboard?workspace=" + id + "&tab=" + tab);
  if (
    admin &&
    action === "invite" &&
    z.email().max(254).safeParse(email).success
  ) {
    const staff = val("role") === "staff";
    const code = token();
    const r = await p.query(
      "insert into members(email,workspace,role,code,expires) values($1,$2,$3,$4,now()+interval '24 hours') on conflict do nothing",
      [email, staff ? null : id, staff ? "staff" : "client", hash(code)],
    );
    if (!r.rowCount) return invalid();
    flash(code, email);
    return back("accounts");
  }
  if (admin && ["reset", "toggle"].includes(action) && uuid(val("item"))) {
    const code = token();
    const q =
      action === "reset"
        ? "password=null,code=$1,expires=now()+interval '24 hours',enabled=true"
        : "enabled=not enabled,code=$1,expires=null";
    const r = await p.query(
      "update members set " +
        q +
        " where id=$2 and (workspace=$3 or role='staff') returning id,email",
      [action === "reset" ? hash(code) : null, val("item"), id],
    );
    if (!r.rowCount) return invalid();
    await p.query("delete from portal_sessions where member=$1", [val("item")]);
    if (action === "reset") flash(code, r.rows[0].email);
    return back("accounts");
  }
  if (admin && action === "integration") {
    const key = token();
    await p.query("update workspaces set integration=$1 where id=$2", [
      val("off") ? null : hash(key),
      id,
    ]);
    if (!val("off")) flash(key, "");
    return back("accounts");
  }
  if (admin && action === "plan") {
    await p.query(
      "update workspaces set plan=$1, services=$2, terms=$4 where id=$3",
      [
        val("plan").slice(0, 120),
        val("services").slice(0, 500),
        id,
        {
          price: val("price").slice(0, 80),
          cycle: val("cycle").slice(0, 80),
          renewal: val("renewal").slice(0, 10),
        },
      ],
    );
    return back("billing");
  }
  if (team && action === "performance") {
    const m = stats.safeParse(
      Object.fromEntries(
        Object.keys(stats.shape).map((k) => [
          k,
          ["keyword", "competitor"].includes(k)
            ? val(k)
            : val(k)
              ? Number(val(k))
              : NaN,
        ]),
      ),
    );
    if (!m.success) return invalid();
    await publish(id, member.role, m.data);
    return back("performance");
  }
  if (!team && action === "review" && uuid(val("item"))) {
    await p.query(
      "update activity set state=$1 where workspace=$2 and id=$3 and kind='report' and state='Pending'",
      [
        val("decision") === "Approve" ? "Approved" : "Changes requested",
        id,
        val("item"),
      ],
    );
    return back("reports");
  }
  if (admin && action === "paid" && uuid(val("item"))) {
    await p.query(
      "update activity set state='Paid' where workspace=$1 and id=$2 and kind='invoice'",
      [id, val("item")],
    );
    return back("billing");
  }
  if (
    action === "message" ||
    (team && action === "report") ||
    (admin && action === "invoice")
  ) {
    const url = action === "message" ? "" : val("url");
    if (
      !val("body") ||
      val("body").length > 4000 ||
      url.length > 1500 ||
      (url && !z.url({ protocol: /^https$/ }).safeParse(url).success)
    )
      return invalid();
    await p.query(
      "insert into activity(workspace,kind,title,body,url,state,author) values($1,$2,$3,$4,$5,$6,$7)",
      [
        id,
        action,
        val("title").slice(0, 150),
        val("body"),
        url,
        action === "report" ? "Pending" : action === "invoice" ? "Due" : "",
        team ? "Rank Sniper HQ" : "Client",
      ],
    );
    return back(
      action === "message"
        ? "messages"
        : action === "invoice"
          ? "billing"
          : "reports",
    );
  }
  return invalid();
}
