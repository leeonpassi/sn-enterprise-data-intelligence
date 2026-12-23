# Enterprise Data Intelligence Live

Reconcile contract coverage and tier across two independent exports.

**[Download ServiceNow update set](https://github.com/leeonpassi/sn-enterprise-data-intelligence/releases/download/live-v1.0.0/x_snc_wf_intel.xml)** · [Installation and workflow guide](live/README.md) · [Source](live/)

Import the XML in a development instance, preview and commit, then open **Enterprise Data Intelligence → Live workspace**. The scoped app runs on ServiceNow and saves review outcomes. The earlier project below is separate and is not required for this release.

---

# Enterprise Data Intelligence

[![Verify](https://github.com/leeonpassi/sn-enterprise-data-intelligence/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-enterprise-data-intelligence/actions/workflows/check.yml)

Join CRM and billing exports by the exact tenant and contract pair. Reject missing counterparts, duplicate keys, tier differences and observations outside the 24 hours ending at asOf. Supply UTC times to the second. Use the same snapshot time for both exports.

## Analyze your own evidence

Use Node 24 and pnpm 10.34.6. Start from the repository root. The command line needs no dependencies. Replace [pass.json](lux/pass.json) with a normalized export that follows the same structure. Use pseudonymous identifiers and keep sensitive input outside the repository.

```sh
node lux/cli.mjs lux/pass.json
node --test lux/domain.test.mjs
cd lux
pnpm install --frozen-lockfile --ignore-scripts
pnpm build
pnpm start
```

Open [the local LUX app](http://127.0.0.1:4822). Select **Open JSON file**, then **Run checks**. Review each flagged item at its one-based source position. Correct the source and rerun. **Export report** downloads the decision and findings. Editing input clears stale results. **Load example** provides a separate practice case.

![Example review in the standalone LUX app](lux/preview.png)

### Automation and deployment

Pipe JSON to `node lux/cli.mjs` or pass one file path. Exit 0 means every check passed, 1 means the input could not be processed and 2 means human review. The limit is 1 MiB, with up to 5,000 rows per list. Reports show up to 100 findings per analysis. Percentages count passing rules, so use the decision and failed IDs for gating. A passing result never triggers a write or approval.

Run the standalone UI in Docker from the repository root. Keep the loopback binding and port shown.

```sh
docker build -t sn-enterprise-data-intelligence-lux lux
docker run --rm --read-only --cap-drop ALL -p 127.0.0.1:4822:4822 sn-enterprise-data-intelligence-lux
```

### Architecture and limits

The [LUX page](lux/src/lux/pages/home/page.js) uses ServiceNow AIUXElement and the native alert component. The pinned browser build uses the package's versioned modules, disables remote theme lookup and uses its no-op telemetry module. Recheck those internal paths when upgrading. Installation needs registry access. Runtime needs no instance, model key or remote API. The HTTP server serves static assets only. Review files stay in the browser. Keep exported reports private because method labels and operational metrics may be sensitive.

The browser and CLI share [validation](lux/analyze.mjs), [domain rules](lux/domain.mjs) and the [Build Agent scorecard](lux/score.mjs). A test compares the scoring source with the scoped app. Checks are deterministic. Use human review for meaning, authenticity and final authorization. This local single-user tool has no authentication or durable audit log. For shared hosting, add identity, access control, audit retention and approved data handling first.

## Separate ServiceNow simulation

The original scoped app and root Compose service below exercise policy and approval scenarios. They use a different input contract from the standalone analyzer. Keep simulation records separate from operational evidence.

**Can we commit to a priority response?** A reseller requests priority support. Follow the account from CRM to billing, then verify the service tier and freshness of each observation.

**For Service operations • Contract desk** · [Architecture and operations](OPERATIONS.md) · [Policy](policy.mjs) · [Instance tests](instance_test.py)

## Five-minute partner demo

Open `/x_snc_lp_intel_workbench.do` on an installed instance with the requester role.

1. Start with **Conflicting sources**. The policy reports **HOLD**. Explain the failed check to the business owner.
2. Choose **Reconciled records** to get **MATCH**. Edit a value to isolate its effect on the score.
3. Select **Save simulation**, then **Verify saved result**. The server independently recomputes the decision. The preview never authorizes a business action.
4. Return to the original example, save it and use **Run AI workflow** as an administrator in a demo instance. This consumes platform capacity. Submission is asynchronous. The integration test verifies both plan completion and the actual tool result.

Change Billing to Premium and verify MATCH. Change its account to South to break the join despite agreement on tier. A record 25 hours old fails the freshness check. The concrete join key is account plus contract. The two inputs represent observations, not the user's entitlement.

The admin order diagnostic uses GlideRecordSecure to read one df_orders_sf row and compare df_orders_dbx by order_id. It returns an aggregate status and always sets eligible false. No result can mean absent rows, denied visibility or an unavailable connector. Investigate access and source keys independently. Never infer an entitlement from an order.

For steward-controlled evidence, set x_snc_lp_intel.fabric_table to a restricted projection with subject_id, evidence_key, observed_at (UTC date/time) and payload_json matching sample.json. Submit action submit, source fabric and key only. Filtering is by caller and key with a two-row ambiguity check and a 24-hour age limit. Only a minimized snapshot should be retained. Fabric results are deliberately ineligible for approval. Unset the property to disable this path.

## Decision rules

All checks must pass. The percentage is descriptive. A single failed rule holds the decision.

| Check | Response to failure |
|---|---|
| Both sources present | Request the missing CRM or billing record. |
| Same account and contract | Resolve the customer key mismatch before joining. |
| Fresh within 24 hours | Refresh stale source observations. |
| Priority entitlement | Confirm premium coverage with both system owners. |

## Input contract

The root object has one rows array. The first field below is a unique row identifier. Additional fields and empty batches fail validation. Compare [initial input](sample.json) and [corrected input](passing.json).

| Key | Meaning | Accepted values |
|---|---|---|
| source | Source | CRM, Billing |
| account | Account | North, South |
| contract | Contract | C1, C2 |
| tier | Tier | Premium, Standard, Expired |
| age | Age (h) | Integer from 0 to 720 |

## Run locally

Use Node 24 and run commands at the repository root.

```sh
node --test test.mjs
node init.mjs
docker compose up --build --wait
node smoke.mjs
docker compose down
```

The container listens on loopback port 8331. The Docker ledger is independent of ServiceNow. Use the [installation and rollback guide](OPERATIONS.md) for the native app.

## Scope

The evidence graph is an application join. A separate Workflow Data Fabric probe compares order status only. It never certifies a contract or provisions Knowledge Graph. The API, UI and tests use synthetic data. No customer data, provider credentials or installed application ZIP is checked into the repository. This independent partner example is not an official ServiceNow product.
