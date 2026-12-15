import { test } from "node:test";
import assert from "node:assert/strict";
import { change, status, visible } from "../../lib/orders.ts";

test("order lifecycle separates drafts from submissions and requires approval", () => {
  let order = null;
  function run(action, team, data = {}) {
    order = change(
      order,
      { action, workspace: "one", ...data },
      team,
      "Growth",
      ["staff"],
      "id",
      "2026-06-01",
    );
  }
  run("create", false, {
    title: "SEO audit",
    brief: "Check landing pages",
    service: "SEO",
  });
  assert.throws(() =>
    run("schedule", false, { owner: "staff", due: "2026-06-12" }),
  );
  run("schedule", true, { owner: "staff", due: "2026-06-12" });
  run("add", true, { title: "Findings" });
  run("draft", true, {
    task: "id",
    body: "Unpublished",
    url: "https://example.org/private",
  });
  assert.doesNotMatch(
    JSON.stringify(visible(order, false)),
    /Unpublished|private/,
  );
  assert.throws(() => run("close", true));
  run("send", true, { task: "id", body: "First report" });
  assert.throws(() => run("approve", true, { task: "id" }));
  run("revise", false, { task: "id", feedback: "Please include pricing page" });
  assert.equal(status(order), "Changes requested");
  run("send", true, { task: "id", body: "Revised report" });
  run("approve", false, { task: "id" });
  assert.equal(status(order), "Ready to close");
  run("close", true);
  assert.equal(status(order), "Completed");
  assert.equal(order.tasks[0].versions.length, 2);
  assert.throws(() => run("add", true, { title: "Late edit" }));
});
