# AgriForté — Architecture Decision Record & Baseline Inventory (Prompt 01)

**Date:** 20 December 2026
**Branch:** `agriforte-dev` (Baseline Commit: `01a06d4` on `main`)
**Owner:** B. Cuthbert John · OECS Trading & Investment Company LLC · The OECS AI Institute
**Knowledge Lead:** Leandre "Fordy" Rufus

---

## 1. Baseline Inventory (Pre-Transformation State)

### 1.1 Source Repositories Audited
| Repository / URL | Access Status | Branch / Commit | Summary of Assets |
|---|---|---|---|
| Workspace `/home/antigravity/AskFordy` (Source of Truth) | Full R/W | `main` @ `01a06d4` | Full Firebase SaaS (`public/` + `functions/` + `firestore.rules` + `firestore.indexes.json` + `test.cjs`) |
| `https://askfordy.web.app` | Live Prod (Read-Only / Preserved) | Deployed baseline | Live AskFordy Caribbean Farm OS hosting (NOT overwritten) |
| `https://github.com/oecstrading/Ask-JACS` | Public Read (HTTP 200) | `main` (`34ffcc0`), `farm-finance-pilot` (`3105dc7`) | Earlier Ask-JACS / AskFordy modules including `locations.js`, `public-questions.js`, `voice-farm.js` |
| `https://github.com/oecstrading/AgriForte-Executive-Demo` | Public Read (HTTP 200) | `main` (`1c8a38e`) | Single-file Executive Demo (`index.html`) showing Green Valley Farm (5 ac, EC$120k sales, EC$85k exp, EC$35k surplus, EC$50k loan @ 8%/5yr), 6-check Passport, 9-stage Capital lifecycle, PAR30 portfolio, fictional buyer, and 3-yr USD Investment Case |

### 1.2 Firebase Configuration & Infrastructure Inventory
- **Firebase Project:** `askfordy` (`.firebaserc`)
- **Cloud Firestore `(default)`:** Verified `nam5` (`FIRESTORE_NATIVE`, `STANDARD`). **Do not relocate.**
  - *Security finding recorded for Prompt 26:* `DELETE_PROTECTION_DISABLED` and `POINT_IN_TIME_RECOVERY_DISABLED` on `(default)` — owner should enable both in Firebase Console before real institutional pilot data.
- **Cloud Functions (`functions/src/`, Region `us-central1`):**
  1. `askFordy` — Gemini AI agronomy/veterinary/tele-consult engine with daily & monthly quota enforcement and 14-repository grounding
  2. `createCheckoutSession` — WiPay Caribbean (XCD) & Stripe (USD) checkout scaffold
  3. `paymentWebhook` — Verified idempotent billing webhook
  4. `redeemVoucher` — Ministry/Cooperative sponsorship voucher redemption
  5. `discoverSupermarketProducts` — Supermarket produce catalog sync
- **Existing Firestore Collections:**
  - `users/{userId}` (+ `usage/{YYYY-MM}`)
  - `farms/{farmId}` (+ `cropCycles/{cycleId}`, `ledgerEntries/{entryId}`, `aiConsultations/{chatId}`, `teleConsultations/{consultId}`)
  - `encyclopedia/{entryId}`, `encyclopediaSubmissions/{subId}`
  - `marketplaceListings/{listingId}`, `marketplaceOrders/{orderId}`, `supermarketCatalog/{productId}`
  - `vouchers/{code}`, `payments/{orderId}`
- **Existing Frontend Routes & Query Deep-Links (100% Preserved):**
  - `/?view=encyclopedia`, `/?view=marketplace`, `/?view=workflow`, `/?view=ledger`, `/?view=tasks`, `/?view=gis`, `/?view=academy`, `/?view=consult`, `/?disease=<id>`, `/?listing=<id>`, `/?invite=1`, `/?voucher=<code>`, `/?lang=en|fr|es|lc`.

### 1.3 Existing Defects & Gaps Identified vs. AgriForté V2.1 Spec
1. **Brand & Role Taxonomy:** Previously branded as AskFordy with 4 roles; AgriForté V2.1 requires **AgriForté · Grow. Finance. Prosper.** (powered by **AskJacs AI**, crediting Knowledge Lead **Leandre "Fordy" Rufus**) with 14 server-controlled roles and official color tokens (`#103D30`, `#D5B66B`, `#80AD77`, `#173B56`, `#F4F5EF`).
2. **Accounting Engine:** Legacy farm ledger was single-entry floating point. Prompt 08–11 require **integer minor-unit (cents) double-entry accounting**, immutable balanced journals, idempotency keys, period locks, reversing entries, Trial Balance/Income Statement/Balance Sheet/Cash Flow reconciliation, AI accounting draft confirmation (e.g., partial cash + AR split), and bank reconciliation.
3. **Digital Farm Passport, Verification & Capital/Lender Suite:** Previously absent. Prompts 12–16 require 7-tier evidence classification, SHA-256 hashes, strict reviewer segregation of duties (no farmer self-verification), time-bound revocable consents, 9-stage loan origination/servicing with deterministic amortization & stressed DSCR, explainable weighted Credit Readiness Index (`25/25/15/15/10/10`), and multi-borrower PAR30/PAR90 lender portfolio.
4. **Tenant Isolation & Server-Controlled Roles:** `firestore.rules` needed deny-by-default multi-tenant organization & membership scoping, immutable `journals`, segregation-of-duties `verifications`, and consent-checked `passports`/`loans`.
5. **Commercial Demo & Investment Case:** Marketplace previously referenced real supermarket brands without a clear fictional-demo buyer separation for procurement commitments; Prompt 17 & 25 require fictional demo buyers (never claiming Massy as a contracted customer), 50 internally consistent fictional farms (anchored by Green Valley Farm), 5 fictional lenders, and the editable 3-year USD investment model (`$70k/$244k/$460k` revenue, `$140k` surplus, `30.4%` margin, `$250k` funding envelope reconciled separately from lender capital).

---

## 2. Architecture Decisions (ADR-001 through ADR-005)

### ADR-001: Preserve Production Hosting & Firestore `nam5`
- All transformation work is committed exclusively to branch **`agriforte-dev`**.
- Existing production hosting (`https://askfordy.web.app`) and Firestore `(default)` (`nam5`) are NOT modified or deployed until explicit owner cutover approval (Prompt 34).
- Local staging & browser verification run on an isolated local server / Firebase emulators.

### ADR-002: Portable Domain Models & Provider Adapter Boundaries
- Pure domain engines are decoupled from Firebase SDKs so AgriForté can migrate cleanly to PostgreSQL/Supabase/custom cloud APIs in the future:
  - `public/js/agriforte-accounting.js` — Pure deterministic integer-cents double-entry ledger, statements, AI draft parser, bank reconciliation & QuickBooks export (zero Firebase dependency).
  - `public/js/agriforte-finance-passport.js` — Pure Digital Farm Passport, verification segregation-of-duties engine, consent manager, deterministic loan amortization/DSCR engine, Credit Readiness Index (`25/25/15/15/10/10`), and PAR30/PAR90 portfolio aggregator (zero Firebase dependency).
  - `public/js/agriforte-demo.js` — Pure isolated 50-farm / 5-lender / 24-month fictional dataset (Green Valley Farm) & 3-year USD investment model (zero Firebase dependency).
  - `functions/src/agriforteCore.ts` — Server-side TypeScript mirror enforcing canonical RBAC, balanced immutable journals, segregation of duties, and readiness scoring independent of transport.
- Firebase persistence remains isolated inside adapter modules (`public/js/firebase-service.js`, `public/js/api-service.js`, `functions/src/askFordy.ts`).

### ADR-003: Server-Controlled Roles & Immutable Financial Ledger
- Client profile writes can NEVER self-assign privileged roles (`accountant`, `verifier`, `loan_officer`, `committee`, `lender_admin`, `country_admin`, `platform_admin`) or alter `organizationId`/`tenantId` or `subscription`.
- `journals/{journalId}` are immutable (`allow update, delete: if false;`) and reversals are posted as new linked reversing journals with idempotency keys.
- `verifications/{verId}` enforce `request.auth.uid != resource.data.farmOwnerId` so farmers can never self-verify evidence.

### ADR-004: Honest Disclosures & Compliance Hygiene
- Financial statements generated inside the app are explicitly labeled **"Unaudited · Management Draft"** and distinguish **Actual**, **Budget**, and **Forecast**.
- Credit Readiness Index is explicitly labeled **"Explainable Readiness Index — Not a validated credit score or probability of default; human credit committee review required."**
- Demo procurement buyers use fictional entities (**Island Fresh Markets (Demo)**) and never claim Massy or any real institution as a contracted customer.
- Accessibility features disclose browser-level speech processing (`Web Speech API`) and do not make unsupported certification claims.

### ADR-005: 100% Original Feature Parity
- All existing AskFordy modules (AskJacs/AskFordy Q&A, anonymous public Q&A without private-data leakage, 36-species Encyclopedia + 14 global repositories, Field Calculators, Tele-Consult, Vision-First Accessibility & Voice OS, 4-language i18n, Digital Scale, GIS, Academy, Contributor Portal, Admin Seeder, Marketplace, QR/Share Hub) remain fully operational and reachable via their original URLs and navigation.
