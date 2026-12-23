# Enterprise Data Intelligence · Now Assist

**Data steward** — A data steward is reviewing inconsistencies. Scan the ledger for missing account links and date gaps, then ask which field to check against the linked contract.

[Download the update set](https://github.com/leeonpassi/sn-enterprise-data-intelligence/releases/download/agentic-v2.0.0/x_snc_ai_intel.xml) · [SHA-256](https://github.com/leeonpassi/sn-enterprise-data-intelligence/releases/download/agentic-v2.0.0/SHA256SUMS)

## Your workflow

Open **Enterprise Data Intelligence AI → Agent workspace**. Diagnose a contract or coverage data quality issue. Identify which missing or inconsistent field to correct first. The native AI agent reads evidence from ServiceNow and stores a briefing for human review.

[Install and run](agentic/README.md) · [Agent and tools](agentic/src/fluent/workflow.now.ts) · [Workspace](agentic/src/client/page.js)

**Required data** — Service entitlements linked to contracts. The latest update set uses its own scope and replaces the manual assessment experience for new installations. Earlier versions remain separate.
