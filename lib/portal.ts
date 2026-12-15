import { cookies } from "next/headers";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { pg } from "./storage";
import { z } from "zod";

let ready: Promise<unknown> | undefined;
export async function db() {
  const p = await pg();
  if (!p) throw Error("Postgres required");
  ready ??= p
    .query(
      `
 create table if not exists workspaces(
 id uuid primary key default gen_random_uuid(), name text not null, plan text default '',services text default '', integration text unique);
 create table if not exists members(
 id uuid primary key default gen_random_uuid(),email text unique not null, role text not null check(role in ('admin','staff','client')),
 workspace uuid references workspaces, password text, code text unique, expires timestamptz, enabled boolean default true,
 check((role='client')=(workspace is not null)));
 create table if not exists portal_sessions(
 token text primary key, member uuid references members, credential text not null, expires timestamptz not null);
 create table if not exists activity(
 id uuid primary key default gen_random_uuid(),workspace uuid not null references workspaces,kind text not null,
 title text not null,body text default '',url text default '',state text default '',author text not null,
 metrics jsonb,created timestamptz default now());
 create index if not exists activity_scope on activity(workspace,created desc);
 create table if not exists service_orders(id uuid primary key,workspace uuid not null references workspaces,version integer not null,payload jsonb not null);
 create index if not exists orders_workspace on service_orders(workspace);
 alter table workspaces add column if not exists terms jsonb not null default '{}'::jsonb;
 `,
    )
    .catch((e) => {
      ready = undefined;
      throw e;
    });
  await ready;
  return p;
}
export const token = () => randomBytes(32).toString("base64url");
export const hash = (s: string) => createHash("sha256").update(s).digest("hex");
export const matches = (a: string, b: string) =>
  timingSafeEqual(Buffer.from(hash(a)), Buffer.from(hash(b)));
export async function password(value: string, salt = token()) {
  const key = await new Promise<Buffer>((resolve, reject) =>
    scrypt(
      value,
      salt,
      64,
      { N: 65536, r: 8, p: 2, maxmem: 100663296 },
      (e, b) => (e ? reject(e) : resolve(b)),
    ),
  );
  return salt + "." + key.toString("hex");
}
export async function user() {
  const raw = (await cookies()).get("rshq_session")?.value;
  if (!raw) return null;
  const { rows } = await (
    await db()
  ).query(
    `select m.id,m.email,m.workspace,m.role from portal_sessions s join members m on m.id=s.member where s.token=$1 and s.expires>now() and m.enabled and m.password=s.credential`,
    [hash(raw)],
  );
  return rows[0] ?? null;
}
const score = z.number().min(0).max(100);
export const stats = z.object({
  seo: score,
  geo: score,
  aeo: score,
  aio: score,
  mentions: z.number().int().nonnegative(),
  citations: z.number().int().nonnegative(),
  keyword: z.string().trim().min(1).max(180),
  rank: z.number().int().positive(),
  competitor: z.string().trim().min(1).max(150),
  competitorRank: z.number().int().positive(),
});
export async function publish(
  workspace: string,
  author: string,
  m: z.infer<typeof stats>,
) {
  await (
    await db()
  ).query(
    "insert into activity(workspace,author,kind,title,metrics,body) values($1,$2,'performance','Visibility report',$3,$4)",
    [
      workspace,
      author,
      m,
      `Average visibility across four channels: ${Math.round((m.seo + m.geo + m.aeo + m.aio) / 4)}%. You rank #${m.rank} for “${m.keyword}”. ${m.competitor} ranks #${m.competitorRank}. ${m.mentions} AI mentions and ${m.citations} citations recorded.`,
    ],
  );
}
