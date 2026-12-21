import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { evaluate, maxBytes } from "./analyze.mjs";
import { example, analyze } from "./domain.mjs";
const file = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const good = () => JSON.parse(file("pass.json"));
test("Build Agent policy source matches scoped version", () => {
  assert.ok(
    file("score.mjs").includes(
      file("../servicenow/src/server/scorecard.server.js").trim(),
    ),
  );
});
test("example needs review and independent fixture passes", () => {
  assert.ok(analyze(example).failedIds.length);
  assert.equal(analyze(good()).percent, 100);
});
test("reject malformed or oversized evidence", () => {
  for (const input of ["{", "{}", "null", " ".repeat(maxBytes + 1)])
    assert.throws(() => evaluate(input));
});
test("detect cross-tenant, future and duplicate observations", () => {
  const x = good();
  x.crm[0].tenant = "different";
  x.billing[0].observed = "2030-01-01T00:00:00Z";
  x.crm.push(x.crm[0]);
  assert.deepEqual(analyze(x).failedIds, ["freshness", "unique", "coverage"]);
});
