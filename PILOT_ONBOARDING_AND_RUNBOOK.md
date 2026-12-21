# AgriForté — Security Threat Model, Scale Cost Report, Saint Lucia Pilot Pack & Production Cutover Runbook
*(Covers Prompts 26, 27, 29, 34)*

---

## 1. Security & Privacy Threat Model (Prompt 26)

| Threat Vector | Implemented Controls | Remaining Owner / External Gate |
|---|---|---|
| **Cross-Tenant Data Leakage / IDOR** | Deny-by-default `firestore.rules` scoped by `organizations/{orgId}/memberships/{uid}`, `isFarmOwner(farmId)`, and active `consents/{consentId}`. Server `assertTenantAccess()` blocks cross-tenant queries. | Independent penetration test prior to live lender onboarding. |
| **Role Escalation** | Client profile writes cannot assign privileged roles or mutate `memberships`; server `resolveRegistrationRole()` forces self-service signups to `farmer`/`buyer`/`cooperative`. | Enforce Firebase Auth MFA for privileged roles (`lender_admin`, `committee`, `accountant`, `platform_admin`) + App Check in Firebase Console. |
| **Financial Ledger Tampering** | `farms/{farmId}/journals/{journalId}` forbids client `create/update/delete`; integer minor-unit balanced postings, idempotency keys, locked periods, and non-destructive reversals enforced deterministically. | Chartered Accountant sign-off on IAS 41 / IFRS for SMEs & local tax dates. |
| **Self-Verification Fraud** | `farms/{farmId}/verifications/{verId}` & `validateVerificationDecision()` block `reviewerUid == farmOwnerId`, require conflict-free declaration, and reject expired evidence. | Independent reviewer credential onboarding process. |
| **AI Prompt Injection & Data Leakage** | `validateAgentToolCall()` & `evaluateAgentGuardrail()` reject prompt-injection phrases, block autonomous credit approval or unconfirmed journal postings, redact cards/emails from logs, and never send private user records to public Q&A fallback. | Configure server-side `GEMINI_API_KEY` via Firebase Secret Manager (`firebase functions:secrets:set GEMINI_API_KEY`). |
| **Backup, Restore & Data Loss** | Recoverable baseline archive `/home/antigravity/AskFordy-baseline-backup-20261220.tar.gz` + baseline git commit `01a06d4`. | Enable Firestore `(default)` **Delete Protection** and **Point-In-Time Recovery (PITR)** in Firebase Console (`nam5`). |

---

## 2. Modeled Scale, Performance & Firebase/AI Cost Report (Prompt 27)

Generated deterministically by `estimateScaleLoadAndCost()` using indexed queries (`firestore.indexes.json`), aggregate lender snapshots, compressed uploads, and offline IndexedDB caching:

| Scale Tier | Lenders | Est. Monthly Reads | Est. Monthly Writes | Est. Monthly AI Calls | Est. Monthly Infra + AI (USD) | Cost / Farmer / Mo | Modeled P95 Read |
|---|---:|---:|---:|---:|---:|---:|---:|
| **100 Farmers (Saint Lucia Pilot)** | 3–5 | 135,000 | 15,500 | 1,800 | **~$21.11** | $0.211 | ~110 ms |
| **1,000 Farmers (Year 3 Base)** | 5 | 540,000 | 101,000 | 18,000 | **~$75.51** | $0.076 | ~145 ms |
| **10,000 Farmers (Regional CARICOM)** | 15 | 4,770,000 | 968,000 | 180,000 | **~$620.02** | $0.062 | ~210 ms |

*Note: Modeled projections assume indexed queries and scheduled portfolio snapshots; configure Google Cloud Budget Alerts ($50 / $150 / $500 thresholds) before live traffic.*

---

## 3. Saint Lucia 12-Month Institutional Pilot Onboarding Pack (Prompt 29)

- **Targets (Planning Objectives — Not Implied Commitments):** `100` farmers · `3` lenders · `5` extension officers · `10` commercial buyers · `EC$1,000,000` financing facilitated.
- **Phased Recruitment:** Anchor **1 lender** (e.g., SLDB or Credit Union) and **1 commercial buyer** first, complete legal/privacy & baseline onboarding, then scale to 100 farmers across Dennery, Mabouya Valley, Vieux Fort, Micoud, Soufrière, and Babonneau.
- **Support & Escalation SLA:** Tier 1 (Extension Officer WhatsApp/App Ticket → 24h) · Tier 2 (AgriForté Ops & Accountant Review → 48h) · Tier 3 (Security / Data Incident → Immediate containment & owner notification).
- **Strict Environment Separation:** Real pilot users must NEVER share tenants or collections with the isolated public demo (`Green Valley Farm`).

---

## 4. Production Cutover & Rehearsed Rollback Runbook (Prompt 34)

**DO NOT RUN PRODUCTION DEPLOYMENT UNTIL OWNER SIGN-OFF IS RECORDED.**

### Pre-Cutover Checklist
1. Confirm `npm test` passes (`test.cjs` + 19/19 Cloud Function tests).
2. Enable Firestore Delete Protection & PITR in Firebase Console (`projects/askfordy/databases/(default)`, location `nam5`).
3. Verify `GEMINI_API_KEY` secret is set in Firebase Secret Manager.
4. Tag pre-release production state: `git tag pre-agriforte-cutover 01a06d4`.

### Staging Preview Deployment (Safe — Does NOT Touch Production)
```bash
firebase hosting:channel:deploy agriforte-staging --project askfordy --expires 14d
```

### Approved Production Cutover (Only After Explicit Owner Approval)
```bash
git checkout main && git merge --no-ff agriforte-dev
firebase deploy --only firestore:rules,firestore:indexes,functions,hosting --project askfordy
```

### Rehearsed Rollback Procedure (< 2 Minutes)
1. **Hosting Rollback:** `firebase hosting:rollback --project askfordy` (or redeploy from baseline commit `01a06d4`).
2. **Rules & Code Rollback:** `git checkout pre-agriforte-cutover && firebase deploy --only firestore:rules,functions,hosting --project askfordy`.
3. **Archive Recovery:** Extract `/home/antigravity/AskFordy-baseline-backup-20261220.tar.gz` if local workspace recovery is needed.
