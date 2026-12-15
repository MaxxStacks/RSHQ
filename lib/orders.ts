export type Version = {
  body: string;
  url: string;
  submitted: string;
  feedback?: string;
  approved?: boolean;
};
export type Task = {
  id: string;
  title: string;
  draft?: string;
  link?: string;
  versions: Version[];
};
export type Order = {
  id: string;
  workspace: string;
  number: string;
  version: number;
  title: string;
  brief: string;
  service: string;
  plan: string;
  owner: string;
  due: string;
  created: string;
  updated: string;
  phase: "Requested" | "In progress" | "Completed" | "Cancelled";
  tasks: Task[];
  log: string[];
};
export function taskStatus(t: Task) {
  const last = t.versions.at(-1);
  return last?.approved
    ? "Approved"
    : last?.feedback
      ? "Changes requested"
      : last
        ? "In review"
        : "In progress";
}
export function status(o: Order) {
  if (o.phase !== "In progress") return o.phase;
  const states = o.tasks.map(taskStatus);
  if (states.includes("Changes requested")) return "Changes requested";
  if (states.includes("In review")) return "In review";
  if (states.length && states.every((s) => s === "Approved"))
    return "Ready to close";
  return o.phase;
}
export function visible(o: Order, team: boolean): Order {
  if (team) return o;
  return {
    ...o,
    tasks: o.tasks.map(({ id, title, versions }) => ({ id, title, versions })),
  };
}
export type Fields = Record<string, string>;
export function change(
  current: Order | null,
  f: Fields,
  team: boolean,
  plan: string,
  owners: string[],
  id: string,
  now: string,
): Order {
  const field = (key: string, limit = 160, required = true) => {
    const v = f[key]?.trim() || "";
    if ((required && !v) || v.length > limit)
      throw Error("Check " + key + " (maximum " + limit + " characters).");
    return v;
  };
  const action = f.action;
  if (!current) {
    if (action !== "create") throw Error("Order not found.");
    return {
      id,
      workspace: f.workspace,
      number: id.slice(0, 8).toUpperCase(),
      version: 1,
      title: field("title"),
      service: field("service"),
      brief: field("brief", 5000),
      plan,
      owner: "",
      due: "",
      phase: "Requested",
      tasks: [],
      created: now,
      updated: now,
      log: [now + " · Order requested by " + (team ? "team" : "client")],
    };
  }
  const o = structuredClone(current);
  if (o.phase === "Completed" || o.phase === "Cancelled")
    throw Error("This order is closed.");
  let note = "";
  if (team && action === "schedule") {
    const due = field("due", 10),
      owner = field("owner", 254);
    if (
      !owners.includes(owner) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(due) ||
      !Number.isFinite(Date.parse(due)) ||
      new Date(due).toISOString().slice(0, 10) !== due
    )
      throw Error("Choose a valid team member and deadline.");
    o.due = due;
    o.owner = owner;
    o.phase = "In progress";
    note = "Assigned to " + owner + " · Due " + due;
  } else if (team && action === "cancel" && o.tasks.length === 0) {
    o.phase = "Cancelled";
    note = "Cancelled · " + field("reason", 500);
  } else if (o.phase !== "In progress") {
    throw Error("Assign this order first.");
  } else if (team && action === "add") {
    const title = field("title");
    o.tasks.push({ id, title, versions: [] });
    note = "Deliverable added · " + title;
  } else if (team && action === "close" && status(o) === "Ready to close") {
    o.phase = "Completed";
    note = "Order completed";
  } else {
    const t = o.tasks.find((t) => t.id === f.task);
    if (!t) throw Error("Deliverable not found.");
    const state = taskStatus(t);
    if (
      team &&
      ["draft", "send"].includes(action) &&
      ["In progress", "Changes requested"].includes(state)
    ) {
      const body = field("body", 15000),
        url = field("url", 1500, false);
      if (url && !/^https:\/\//i.test(url)) throw Error("Use an HTTPS link.");
      if (url) {
        try {
          new URL(url);
        } catch {
          throw Error("Check the document link.");
        }
      }
      if (action === "draft") {
        t.draft = body;
        t.link = url;
      } else {
        t.versions.push({ body, url, submitted: now });
        delete t.draft;
        delete t.link;
        note = "Sent for review · " + t.title + " v" + t.versions.length;
      }
    } else if (
      !team &&
      state === "In review" &&
      ["approve", "revise"].includes(action)
    ) {
      const v = t.versions.at(-1)!;
      if (action === "approve") {
        v.approved = true;
        note = "Client approved · " + t.title;
      } else {
        v.feedback = field("feedback", 2000);
        note = "Changes requested · " + t.title;
      }
    } else throw Error("This action is unavailable.");
  }
  if (note) o.log.unshift(now + " · " + note);
  o.version++;
  o.updated = now;
  return o;
}
