import { db, user } from "@/lib/portal";
import { readJson, sameOrigin, json } from "@/lib/request";
import { change, visible } from "@/lib/orders";
import { z } from "zod";
import { randomUUID } from "node:crypto";
export async function POST(req: Request) {
  if (
    !req.headers.get("origin") ||
    !sameOrigin(req) ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return json({}, 403);
  const me = await user();
  if (!me) return json({ error: "Please sign in again." }, 401);
  const data = z
    .record(z.string(), z.string())
    .safeParse(await readJson(req, 90000).catch(() => null));
  if (!data.success) return json({ error: "Check the order details." }, 400);
  const f = data.data,
    team = me.role !== "client";
  if (
    !z.uuid().safeParse(f.workspace).success ||
    (!team && f.workspace !== me.workspace)
  )
    return json({}, 403);
  const p = await db();
  const w = (
    await p.query("select plan from workspaces where id=$1", [f.workspace])
  ).rows[0];
  if (!w) return json({}, 404);
  const existing = f.action !== "create";
  const current =
    existing && z.uuid().safeParse(f.id).success
      ? (
          await p.query(
            "select payload from service_orders where id=$1 and workspace=$2",
            [f.id, f.workspace],
          )
        ).rows[0]?.payload
      : null;
  if (existing && !current) return json({}, 404);
  const conflict = () =>
    json(
      {
        error:
          "This order changed. Copy any unsaved text and reload before continuing.",
      },
      409,
    );
  if (current && current.version !== Number(f.version)) return conflict();
  const owners =
    team && f.action === "schedule"
      ? (
          await p.query(
            "select email from members where role in ('admin','staff') and enabled and password is not null",
          )
        ).rows.map((r) => r.email)
      : [];
  let order;
  try {
    order = change(
      current,
      f,
      team,
      w.plan,
      owners,
      randomUUID(),
      new Date().toISOString(),
    );
  } catch (e) {
    return json({ error: (e as Error).message }, 422);
  }
  const args = [order.id, order.workspace, order.version, order];
  const result = existing
    ? await p.query(
        "update service_orders set version=$3,payload=$4 where id=$1 and workspace=$2 and version=$5",
        [...args, current.version],
      )
    : await p.query(
        "insert into service_orders(id,workspace,version,payload) values($1,$2,$3,$4)",
        args,
      );
  if (!result.rowCount) return conflict();
  return json({ order: visible(order, team) });
}
