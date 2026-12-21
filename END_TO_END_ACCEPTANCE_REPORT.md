# AgriForté — End-to-End Acceptance & Traceability Report (Prompt 28)

**Date:** 21 December 2026
**Branch:** `agriforte-dev` (Baseline on `main`: `01a06d4`)
**Production Hosting Status:** `https://askfordy.web.app` and Firestore `(default)` (`nam5`) **UNTOUCHED** pending explicit owner cutover approval (Prompt 34).

---

## 1. Test Coverage Summary (Simulated vs. Live Boundary)

| Verification Layer | Suite / Target | Status | Scope & Distinction |
|---|---|---|---|
| Frontend & Portable Domain Unit/Negative Tests | `node test.cjs` | **PASSED** | Deterministic unit & negative tests covering Prompts `01–34` + AskFordy parity + security hygiene |
| Server-Side TypeScript Domain & RBAC Tests | `npm --prefix functions test` (19 tests) | **PASSED (19/19)** | RBAC anti-escalation, cross-tenant denial, privileged MFA, immutable integer-cents journals, verification segregation of duties, Credit Readiness Index, AI prompt-injection/boundaries, CARICOM FX, Interop replay/consent, Pilot KPIs |
| Isolated Local Staging Browser Verification | `http://localhost:5055` | **PASSED** | End-to-end interactive UI verification across Home, Market/Procurement, Farm ERP & Economics, Finance/Double-Entry/Statements/Bank Rec, Climate/GIS, Academy, Investment Model, Digital Passport, Capital/Lender Portfolio, and Pilot & Governance |
| Live External APIs & Real Money Movement | WiPay/Stripe live, Open Banking APIs, UNCDF/TTIFC live APIs | **GATED / SANDBOX ONLY** | Intentionally blocked until written partner agreements, credentials, and owner approval |

---

## 2. Full Lifecycle & Negative Test Matrix (Prompt 28)

| Test Case | Requirement(s) | Result | Environment |
|---|---|---|---|
| Baseline backup, branch isolation (`agriforte-dev`) & Firestore `nam5` check | 01 | **PASS** | Live Read-Only + Git |
| AgriForté brand (`#103D30`, `#D5B66B`, `#80AD77`, `#173B56`, `#F4F5EF`), slogan & role journeys | 02 | **PASS** | Staging Browser + Unit |
| AskFordy parity (36-species Encyclopedia, 14 repos, Tele-Consult, Vision-First, 4 languages, Public Q&A without private data) | 03, 04 | **PASS** | Staging Browser + Unit |
| Voice commands for income statement, balance sheet, tasks, loan balance & speech disclosure | 04 | **PASS** | Unit + Staging UI |
| Negative: Self-assigned privileged role (`platform_admin`, `lender_admin`) escalation blocked | 05 | **PASS** | Backend Test #13 |
| Negative: Cross-tenant lender access & missing privileged MFA denied | 05 | **PASS** | Backend Test #13 + Rules |
| Atomic ERP sale updates inventory, AR, and balanced GL exactly once; duplicate/over-stock rejected | 06 | **PASS** | Unit + Staging UI |
| Negative: Corrupt ERP CSV row quarantined without mutating existing records | 06 | **PASS** | Unit (`test.cjs` 14j) |
| Production economics 6-month seasonal cash plan, break-even & yield/price/cost sensitivity shocks | 07 | **PASS** | Unit + Staging UI |
| Integer minor-unit double-entry: zero-diff Trial Balance, `A = L + E` Balance Sheet, Cash Flow | 08, 09 | **PASS** | Unit + Staging Browser |
| Negative: Unbalanced journal, duplicate idempotency key, and locked-period backdating rejected | 08 | **PASS** | Unit + Backend Test #14 |
| Authorized non-destructive journal reversal offsets revenue while preserving original immutable journal | 08 | **PASS** | Unit (`test.cjs` 14i) |
| AskJacs AI accounting draft splits tomato sale (`EC$450` → `EC$300 cash + EC$150 AR / EC$450 sales`) with human confirmation | 10 | **PASS** | Unit + Staging Browser |
| Bank CSV deduplication + deterministic GL matching reconciles to `EC$0.00` difference | 11 | **PASS** | Unit + Staging UI |
| Digital Farm Passport SHA-256 register & revocable consent (revocation immediately blocks lender access) | 12 | **PASS** | Unit + Staging Browser |
| Negative: Farmer self-verification blocked (`SELF_VERIFICATION_FORBIDDEN`) & expired evidence rejected | 13 | **PASS** | Unit + Backend Test #15 |
| Deterministic 5-year `EC$50k @ 8%` amortization repays exact principal (`5,000,000` cents) + Stressed DSCR | 14 | **PASS** | Unit + Staging Browser |
| Explainable Credit Readiness Index (`25/25/15/15/10/10`) + missing-history route + non-score disclosure | 15 | **PASS** | Unit + Backend Test #15 |
| 50-farm / 5-lender portfolio PAR30 (`11.3%`) & PAR90 (`3.3%`) with Actual vs. Forecast separation | 16 | **PASS** | Unit + Staging Browser |
| Commercial procurement partial delivery (`200 lb delivered, 20 lb rejected → EC$810 invoice`) using fictional buyer | 17 | **PASS** | Unit + Staging UI |
| Climate shock stresses forecast DSCR **without altering actual posted ledger** + Sentinel-2 stale warning | 18 | **PASS** | Unit + Staging UI |
| Role-specific Academy pathways, non-accredited completion certificate (`>=70%`) & scoped field visits | 19 | **PASS** | Unit + Staging UI |
| Negative: AI prompt injection, cross-tenant, unconfirmed posting & autonomous credit approval blocked + AI outage fallback | 20 | **PASS** | Unit + Backend Test #16 |
| 3-role automated onboarding rejects invalid/duplicate rows & rolls back uncommitted batch cleanly | 21 | **PASS** | Unit + Staging UI |
| 11 CARICOM territories (Saint Lucia #1) + true 7-currency FX conversion (`270 XCD -> 100 USD`, `100 USD -> 15,700 JMD`) | 22 | **PASS** | Unit + Backend Test #17 |
| SaaS billing sandbox rejects invalid webhook signature & raw card data, ignores duplicate replay | 23 | **PASS** | Unit (`test.cjs` 14j) |
| 3-Year USD Investment Model base case (`US$460k` rev, `US$140k` surplus, `30.4%` margin, `US$250k` separate envelope) | 24 | **PASS** | Unit + Staging Browser |
| Isolated 50-farm / Green Valley Farm demo (`5 ac, 120k/85k/35k, 50k @ 8%/5yr`) + 1-click Reset | 25 | **PASS** | Unit + Staging Browser |
| Offline pending queue posts exactly once on reconnect + 100/1,000/10,000 farmer cost/load model | 27 | **PASS** | Unit + Staging UI |
| AgriConnect Interop sandbox: round-trip import, duplicate replay ignored, revoked consent blocked, total mismatch quarantined | 30 | **PASS** | Unit + Backend Test #18 |
| Specialist adapter swap (Weather/Satellite/AI/Payments) leaves financial ledger completely unaltered | 31 | **PASS** | Unit + Staging UI |
| Reproducible Pilot Impact KPIs (`76%` active, `84.2%` records, `35.7%` prep-time reduction, `0` critical defects) | 32 | **PASS** | Unit + Backend Test #19 |
| Partner Governance Register enforces `logoPermitted: false` across all 10 partners until written approval | 33 | **PASS** | Unit + Staging UI |
| Production cutover checklist explicitly retains owner/accountant/security sign-off gates | 34 | **PASS** | Unit + Staging UI |

---

## 3. Unresolved Defects & Owner-Gated Items
- **Unresolved Critical Defects:** `0`
- **Owner-Gated External Dependencies (Non-Code):**
  1. Enable Firestore `(default)` Delete Protection and Point-In-Time Recovery (PITR) in Firebase Console (`nam5`).
  2. Enforce Firebase Auth privileged MFA and App Check before onboarding institutional lenders.
  3. Obtain Chartered Accountant sign-off on IAS 41 / IFRS for SMEs biological-asset treatment and local VAT effective dates.
  4. Obtain independent security/privacy legal review and signed pilot agreements before real institutional data.
  5. Issue explicit owner approval before merging `agriforte-dev` to `main` and deploying to production hosting (`https://askfordy.web.app`).
