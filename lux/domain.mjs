import {
  list,
  label,
  number,
  percentile,
  report,
  requireValue,
} from "./core.mjs";
export const title = "Enterprise Data Intelligence",
  port = 4822;
export const purpose =
  "Reconcile support entitlements across CRM and billing before promising a response tier.";
export const guide =
  "Use one record per tenant and contract in each source. Timestamps must be UTC to the second. Records expire after 24 hours.";
const row = {
  tenant: "T1",
  contract: "C1",
  tier: "priority",
  observed: "2026-10-12T08:00:00Z",
};
export const example = {
  asOf: "2026-10-12T09:00:00Z",
  crm: [row],
  billing: [{ ...row, tier: "standard" }],
};
function date(value) {
  const time = Date.parse(label(value, "UTC timestamp"));
  requireValue(
    Number.isFinite(time) &&
      new Date(time).toISOString().replace(".000Z", "Z") === value &&
      value.length === 20,
    "UTC timestamp",
  );
  return time;
}
export function analyze(data) {
  const asOf = date(data.asOf),
    rows = new Map(),
    issues = [];
  const checks = { freshness: true, unique: true, coverage: true, tier: true };
  for (const source of ["crm", "billing"]) {
    for (const [i, r] of list(data[source], source, 0).entries()) {
      const key = JSON.stringify([
        label(r.tenant, "tenant"),
        label(r.contract, "contract"),
      ]);
      const pair = rows.get(key) || {};
      const ref = source + " row " + (i + 1);
      const age = asOf - date(r.observed);
      if (age < 0 || age > 86400000) {
        checks.freshness = false;
        issues.push(ref + " · Refresh stale or future observation");
      }
      if (pair[source]) {
        checks.unique = false;
        issues.push(ref + " · Resolve duplicate contract");
      }
      pair[source] = { tier: label(r.tier, "tier"), ref };
      rows.set(key, pair);
    }
  }
  requireValue(rows.size > 0, "missing contracts");
  for (const { crm, billing } of rows.values()) {
    if (!crm || !billing) {
      checks.coverage = false;
      issues.push(
        (crm || billing).ref +
          " · Missing " +
          (crm ? "billing" : "CRM") +
          " record",
      );
    } else if (crm.tier !== billing.tier) {
      checks.tier = false;
      issues.push(crm.ref + " · Reconcile tier with " + billing.ref);
    }
  }
  return report(
    {
      Contracts: rows.size,
      "CRM rows": data.crm.length,
      "Billing rows": data.billing.length,
    },
    checks,
    issues,
  );
}
