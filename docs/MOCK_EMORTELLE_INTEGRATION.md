# AgriForté Credit Union Edition — Mock Emortelle & Core Banking Integration Guide

**Document Status:** Architectural Sandbox & Pilot Specification (Prompt 35 / Checkpoint 36.3)  
**OpenAPI 3.1 Contract:** [`docs/MOCK_EMORTELLE_OPENAPI.yaml`](./MOCK_EMORTELLE_OPENAPI.yaml)  
**Portable Engine:** [`public/js/agriforte-credit-union.js`](../public/js/agriforte-credit-union.js) · [`functions/src/creditUnionCore.ts`](../functions/src/creditUnionCore.ts)

> **CRITICAL HONESTY & COMPLIANCE NOTICE:**  
> AgriForté ships with a **Mock Emortelle Adapter (`mock_emortelle`)** and a **Vendor-Neutral Canonical CSV/JSON Adapter (`canonical_batch`)** strictly for sandbox demonstrations and institutional architecture review. **No live Emortelle endpoints are invented, probed, or accessed.** Live connectivity requires a formal Credit Union integration agreement, vendor API documentation from Emortelle/MC Systems, mTLS/VPN whitelisting, and dedicated non-production test credentials provided by the Credit Union.

---

## 1. Vendor-Neutral Gateway Architecture

AgriForté separates its core double-entry farm ledger (`agriforte-accounting.js`) and institutional loan origination engine (`agriforte-credit-union.js`) from core banking transport via a swappable gateway boundary:

1. **Adapter 1 — `mock_emortelle` (Sandbox Only):** Implements the OpenAPI 3.1 contract (`members/sync`, `members/{id}/balances`, `loans/disbursements`, `loans/repayments`, `gl/reconciliation-batches`) with integer minor units (`XCD` cents), mandatory `Idempotency-Key`, consent checks, and simulated outage recovery.
2. **Adapter 2 — `canonical_batch` (Zero-Vendor Lock-In):** Supports signed CSV/JSON batch export/import for Credit Unions running alternative core banking systems or starting with manual daily GL batch reconciliation during Phase 1 of a pilot.

---

## 2. Security, Segregation of Duties & Idempotency Controls

| Control | Enforcement Mechanism |
|---|---|
| **Tenant Isolation** | Every call validates `X-Tenant-Id === membership.organizationId`. Cross-tenant requests are denied (`CROSS_TENANT_DENIED`) and logged to the hash-chained audit trail. |
| **Maker-Checker Approval** | Credit Officers can appraise applications (`appraiseCuLoanApplication`), but **cannot** approve them (`INDEPENDENT_APPROVER_REQUIRED` / `MAKER_CHECKER_VIOLATION_SELF_APPROVAL`). Only an Independent Approver (`approver`) can record a Credit Committee approval. |
| **Consent Gating** | Member consent (`consentActive`) is verified before appraisal, committee review, and disbursement. Revoking consent immediately blocks subsequent lender/gateway operations (`MEMBER_CONSENT_REVOKED`). |
| **Auditor Read-Only** | Auditors (`auditor`) may inspect portfolios and verify the SHA-256/deterministic hash-chained audit trail (`verifyAuditHashChain`), and are strictly blocked (`AUDITOR_READ_ONLY`) from mutating loans, products, or gateway transfers. |
| **Idempotency & Replay Safety** | Every disbursement and repayment requires a unique `Idempotency-Key`. Replayed keys return `DUPLICATE_TRANSACTION_REJECTED` (`HTTP 409`) without double-posting principal or GL lines. |
| **Outage Recovery (DLQ)** | When a core banking endpoint returns `503` / timeout, the gateway enqueues the payload in `deadLetterQueue` without losing state. Admin recovery (`retryFailedGatewayEvents`) replays each queued item idempotently once connectivity returns. |

---

## 3. Credit Union GL Control Account Mapping (Illustrative)

| AgriForté Product ID | Agricultural Sub-Sector | Credit Union GL Control Code |
|---|---|---|
| `CU-CROP-WC` | Crop Production | `1310-CROP` |
| `CU-LIVE-EXP` | Livestock & Poultry | `1320-LIVE` |
| `CU-FISH-GEAR` | Fisheries | `1330-FISH` |
| `CU-EQUIP-IRR` | Agricultural Equipment | `1340-EQUIP` |
| `CU-CLIM-CSA` | Climate-Smart Agriculture | `1350-CLIM` |
| `CU-AGRO-PROC` | Agro-Processing | `1360-PROC` |

---

## 4. Prerequisites Before Live Credit Union Production Cutover

1. Signed Pilot & Data Processing Agreement (DPA) with the participating Credit Union (e.g., Laborie Co-operative Credit Union).
2. Official Emortelle / vendor sandbox credentials, schema verification, and dedicated VPN/mTLS egress configured in Google Cloud.
3. Credit Union Chartered Accountant sign-off on GL control account mappings, provisioning/IFRS 9 staging, and ECCB/FSRA regulatory reporting.
4. Independent penetration test & privileged MFA enforcement for all `approver` and `admin` seats.
