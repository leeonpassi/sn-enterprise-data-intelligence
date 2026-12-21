# Enterprise Data Intelligence

[![Verify](https://github.com/leeonpassi/sn-enterprise-data-intelligence/actions/workflows/check.yml/badge.svg)](https://github.com/leeonpassi/sn-enterprise-data-intelligence/actions/workflows/check.yml)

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
