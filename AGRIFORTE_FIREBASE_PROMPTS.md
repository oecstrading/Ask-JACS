# AgriForté | Firebase implementation prompts

Version 2.1 • 19 December 2026 • Prepared for B. Cuthbert John

Execution companion to Development Bible V2.0 (17 December 2026). All 34 original implementation prompts and acceptance criteria are retained. New execution instructions below are proposed controls, not evidence of completed work.

## PROMPT 00 / Master execution controller

Act as the senior full-stack architect. Transform the existing AskFordy / AskJacs application into AgriForté, not a new disconnected prototype. Inspect https://askfordy.web.app/, https://github.com/oecstrading/Ask-JACS (main and farm-finance-pilot) and https://github.com/oecstrading/AgriForte-Executive-Demo where access is authorized. Use the current workspace as the source of truth; report inaccessible references. Preserve all working features and data, including anonymous agricultural questions, knowledge retrieval, seamless approved AI fallback, Google sign-in, parish/town selection and Fordy voice accessibility. Verify existing Firestore location (previously nam5); do not relocate it or change production authentication. Preserve existing production hosting and use a separate staging project/branch. Keep portable domain models and provider adapters to enable future migration away from Firebase.

Read this entire file, then create AGRIFORTE_PROGRESS.md with requirement IDs 01–34, dependencies, status, tests, blockers, changed files and commit references. Execute in order, starting with 01. Reuse existing code and avoid repeated full-project generation. Run targeted tests after each change and regression tests at milestones. Use emulators and fictional data first. Stop before destructive migration, paid external services, real payments, production deployment or changes to access controls that require owner approval. Never invent credentials or claim unrun tests passed. If context or credits run low, checkpoint the current work and identify the exact next prompt. Do not merely output a plan: implement and test within authorized workspace capabilities.

## How to run on December 20

Place the Markdown file in the workspace root, then paste: “Read AGRIFORTE_FIREBASE_PROMPTS.md in full. Follow Prompt 00, execute Prompt 01, and continue through the numbered prompts in dependency order, applying the delivery gate after each. Stop at approval gates or blockers and update AGRIFORTE_PROGRESS.md.” If file access is unavailable, paste Prompt 00 and then each numbered prompt with the gate. Resume with: “Read AGRIFORTE_PROGRESS.md and the master prompts; continue from the first incomplete requirement without repeating completed work.”

Suggested checkpoints: 01–05 baseline and accessibility; 06–13 farm operations and financial evidence; 14–20 finance, marketplace and AI; 21–27 onboarding, commercial controls and security; 28–34 validation and pilot readiness. Apply security and authorization throughout, not only at Prompt 26. Credits and deployment access are not verified; completion in one session is not guaranteed.

## Mandatory delivery gate (applies to every prompt)

COPY AFTER EVERY PROMPT: Implement rather than describe. Report requirement IDs, files changed, commit SHA, schema/rules/indexes/functions changed, actual tests and results, staging URL, screenshots or reproducible evidence, mock versus live services, blockers, cost/security implications and unresolved defects. Demonstrate persistence and integrated workflows. Resolve critical regressions. Do not advance if a required gate fails; request owner decision for blocked dependencies. Never deploy production without explicit approval.

# PROMPT 01 / Master inventory and reconstruction

Act as chief architect and implement AgriForté using the original Ask-JACS main branch, farm-finance-pilot branch and executive demo source. Inventory routes, functions, collections, rules, integrations, assets, licenses and existing defects. Compare all original and proposed features; create a traceability matrix with owner, dependency, status and test. Back up source and configuration, create a separate development branch, establish emulator and staging environments. Preserve existing URLs and functionality; do not overwrite production. Retain Firebase Auth, Firestore, Functions, Storage, Hosting and supported AI integration. Use the approved business case and this specification as requirements.

## Acceptance evidence required

Baseline commit, recoverable backup, feature matrix, regression suite and approved architecture decision record.

# PROMPT 02 / Brand and role-based UX

Rebrand as AgriForté; slogan Grow. Finance. Prosper.; powered by AskJacs AI. Credit Knowledge Lead Leandre “Fordy” Rufus. Use forest green #103D30, harvest gold #D5B66B, growth green #80AD77, capital blue #173B56, neutral #F4F5EF. Update titles, icons, PWA manifest, metadata, emails, reports and registration. Create Farm, Finance, Capital, Market, Passport, Climate, Academy, Investment and AskJacs AI modules. Public landing offers farmer, lender, buyer, extension officer, investor, public Q&A and demo journeys. Use accessible responsive dashboards and role-scoped navigation.

## Acceptance evidence required

All routes branded, mobile and desktop screenshots, no broken original links.

# PROMPT 03 / Original functionality parity

Preserve and repair existing agricultural Q&A, encyclopedia, crop/livestock advice, pest photo analysis, registration, farm profiles, marketplace, supermarket discovery, training, teleconsultation, extension services, subscriptions, vouchers, payments, voice, multilingual and PWA/offline features wherever present. Public Q&A requires no account; private records require authentication. Use secure AI fallback for unanswered questions, disclose AI-generated answers and never send private data to public fallback. Rate limit anonymous use. Fix registration defects.

## Acceptance evidence required

Feature-by-feature regression results, public question test, successful registration and private-data denial tests.

# PROMPT 04 / Vision-first accessibility

Implement voice navigation, dictation, spoken confirmations, screen-reader labels, keyboard navigation, focus recovery, large touch targets and high contrast. Support commands to record sales and expenses, read statements, tasks and loan balances. Confirm financial drafts before posting. Provide manual alternatives and disclose browser speech processing. Target WCAG 2.2 AA; test VoiceOver, TalkBack and desktop screen readers. Communicate offline and pending sync states.

## Acceptance evidence required

Assistive technology test results; blind-user workflow completed without sight; no unsupported compliance claim.

# PROMPT 05 / Tenant architecture and authorization

Implement organizations, memberships, users, countries and farms with server-controlled roles for farmer, employee, manager, accountant, extension officer, verifier, loan officer, committee, lender admin, buyer, cooperative, investor aggregate access, country admin and platform admin. Use Firebase Auth, privileged MFA, App Check, scoped queries, deny-by-default rules and private Storage. Model plots, cycles, inventory, assets, customers, vendors, contracts, budgets, accounts, periods, journals, invoices, bills, bank transactions, reconciliation, evidence, verifications, passports, consents, applications, loans, repayments, snapshots, notifications, audit and subscriptions. Document indexes, ownership and retention. Never trust self-assigned roles or client tenant IDs.

## Acceptance evidence required

Emulator tests deny cross-tenant reads/writes, role escalation and direct ledger mutation; documented schema and indexes.

# PROMPT 06 / Farm ERP

Implement farm profiles, tenure, plot boundaries, crop cycles, planting/harvest schedules, livestock, inputs, inventory/warehouses, assets, labor/payroll, tasks, irrigation, pests, production forecasts, customers, vendors, purchasing, sales, contracts and budgets. Capture photos and documents. Import CSV/Excel profiles, customers, vendors, stock, opening balances and history with preview, validation and deduplication. Link operational events to accounting, inventory and authorized dashboards through atomic transactions or idempotent outbox. Support multiple farms and crop profitability.

## Acceptance evidence required

Sale updates inventory, receivables and balanced ledger exactly once; import errors do not corrupt records.

# PROMPT 07 / Production economics

Implement crop and livestock budgets with acreage, density, yield, input quantities/costs, labor, irrigation, equipment, packaging, transport, prices, harvest dates, revenue, gross margin, break-even and monthly cash needs. Compare actuals to plan; model yield, price and cost shocks. Link buyer contracts and financing. Date and source assumptions; distinguish forecast from actual. Alert on delayed tasks, shortages and cash deficits.

## Acceptance evidence required

Seasonal cash forecast reconciles to budget; sensitivity scenarios recalculate correctly.

# PROMPT 08 / Double-entry accounting engine

Implement configurable charts of accounts for crop, livestock, mixed, poultry, fisheries, cooperatives and processing. Include GL, AR/AP, cash/bank, invoices, bills, receipts, payments, credit notes, stock costing, assets/depreciation, capital/drawings, principal/interest, grants, opening balances, reconciliation, adjustments and period locks. Use integer minor units, balanced atomic journals, idempotency keys, immutable postings and authorized reversals. Support accrual and cash reporting, country tax effective dates, currency and FX references. Obtain accountant review of biological assets and IAS 41/IFRS for SMEs applicability. Export QuickBooks-compatible data. AI never calculates authoritative postings.

## Acceptance evidence required

Trial balance zero difference; concurrent and duplicate posting tests; locked-period and reversal tests; accountant sign-off pending until obtained.

# PROMPT 09 / Financial reporting

Generate trial balance, GL, income statement, balance sheet, cash flow, changes in equity, AR/AP aging, bank reconciliation, inventory valuation, asset register, loan schedule, budget variance, crop/plot profitability, monthly trends, seasonal forecast, ratios, gross margins, DSCR and lender package. Provide comparative periods, drilldown, PDF/Excel/CSV export, accounting basis, currency, date and review status. Separate actual, budget, forecast and estimates. Do not label statements audited without an auditor report.

## Acceptance evidence required

Reports reconcile to ledger and each other; export totals match screen; period locks enforced.

# PROMPT 10 / Real AI accounting agent

Use supported Gemini or GPT server-side adapter to extract natural language, voice, receipts, invoices, bank statements and spreadsheets into schema-validated drafts: date, party, quantity, price, tax, total, cash received, outstanding, account suggestions, evidence, confidence and missing fields. Example: sold 100 lb tomatoes for 450, received 300; propose cash 300, AR 150, sales 450 before applicable tax/cost adjustments. Ask clarification rather than invent. Confirm and obtain applicable approval before deterministic posting. Record model version, original evidence, corrections and journal ID; detect duplicates; manual fallback.

## Acceptance evidence required

Actual configured model extraction tested; no-key fallback clearly marked; incorrect or unbalanced draft rejected.

# PROMPT 11 / Bank reconciliation

Import authorized bank CSV/Excel/documents; normalize, deduplicate, match one-to-one or one-to-many, handle fees, interest, outstanding deposits/payments and unmatched queues. Validate amounts deterministically; reviewer confirms. Preserve opening/closing balances, differences and history. Use optional consent-based bank API adapters only if available. Never collect banking passwords.

## Acceptance evidence required

Reconciliation difference zero on fixture; duplicate import and unmatched exception tests; bank API dependency documented.

# PROMPT 12 / Digital Farm Passport

Consolidate identity, registration, tenure, boundaries, acreage, production, financial statements, bank reconciliation, contracts, sales, liabilities, insurance, inspections, certifications and evidence. Classify self-reported, document-supported, third-party confirmed, bank-reconciled, field-verified, accountant-reviewed, disputed/rejected/expired. Record reviewer, method, scope, date, expiry and version. Consent grants specify recipient, purpose, scope and expiration; revoke future access subject to retention obligations. Export authenticated snapshots, no public confidential QR data.

## Acceptance evidence required

Passport reflects source versions; revocation blocks new access; no self-verification; evidence quality not credit guarantee.

# PROMPT 13 / Independent verification

Create private evidence submission, hash/version tracking, reviewer assignment, checklists, conflict declarations, review decisions, expiry, rejection, dispute and re-verification. Cover identity, tenure, location, production, invoices, contracts, statements, reconciliation, assets, insurance and field inspection. AI extracts and flags only; authorized independent reviewers or authenticated third parties verify. Segregate duties and preserve immutable decision history.

## Acceptance evidence required

Farmer cannot approve own evidence; reviewer scope enforced; expired/rejected evidence flagged; audit trail reproducible.

# PROMPT 14 / Loan origination and servicing

Implement onboarding, passport, business plan, budget, application, evidence, officer review, credit analysis, committee decision, offer, acceptance, authorized disbursement, utilization, repayments, arrears, restructuring and closure. Configure products, fees, interest, collateral, grace periods and seasonal schedules. Deterministic amortization and DSCR; stress yield, price, cost and rates. Human decisions and payment authorization required; retain reasons and conditions. Integrate only approved lender interfaces; no real fund movement in demo.

## Acceptance evidence required

Complete simulated lifecycle; approval permissions, amortization totals, arrears and closure tests.

# PROMPT 15 / Credit readiness index

Implement explainable configurable readiness weights: financial 25%, cash flow 25%, production 15%, evidence 15%, market 10%, climate 10%. Show source, component calculation, missing data, methodology version and improvement advice. Treat insufficient history separately; alternative evidence routes. Exclude protected traits and inappropriate proxies. Test fairness, allow correction, require human review. Not a validated credit score or probability of default.

## Acceptance evidence required

Reproducible score and explanation; missing-data and fairness test plan; lender governance approval required.

# PROMPT 16 / Live lender portfolio

Implement tenant-scoped multi-borrower dashboards: applications, pending reviews, approvals, disbursements, outstanding principal, scheduled/actual payments, arrears, PAR30/PAR90, institutional NPL definitions, crop/geography/product exposure, collateral/insurance, harvest, contracts, evidence, climate and forecast shortfalls. Define PAR as outstanding principal of qualifying overdue loans divided by total outstanding principal, with policy-specific threshold and as-of date. Separate forecasts from actual arrears. Use indexed queries, scheduled snapshots, drilldown, alerts, assignment and resolution.

## Acceptance evidence required

Multiple borrowers reconcile to loan ledger; consent and institution isolation; alerts distinguish actual from forecast.

# PROMPT 17 / Market and buyer procurement

Implement buyer demand, specifications, forecasts, supplier eligibility, RFQs, commitments, purchase orders, deliveries, quality acceptance, invoices, payment status and supplier performance. Farmers negotiate and plan production. Link confirmed commitments to budgets and applications with consent. Distinguish forecast, nonbinding interest and signed orders. Use fictional supermarket in demo, not Massy as a contracted customer.

## Acceptance evidence required

Demand-to-delivery-to-invoice-to-payment workflow; partial deliveries and rejected goods handled.

# PROMPT 18 / Climate and resilience

Integrate authorized weather, rainfall, drought, flood, storm, irrigation and crop vulnerability information. Map plots; evaluate Sentinel/Landsat and specialist providers with date, resolution, cloud cover and uncertainty. Link scenarios to budgets and lender risk. Do not infer verified yield from imagery alone. Add optional Green Analytics emissions and carbon readiness; no guaranteed credits.

## Acceptance evidence required

Provider metadata and stale-data warnings; climate shock updates forecast without changing actual ledger.

# PROMPT 19 / Academy and extension

Preserve encyclopedia; integrate licensed OECS AI Institute training. Create farmer, manager, extension, accountant, lender, buyer and student pathways in production, finance, loan readiness, climate and responsible AI. Registration, assessments, progress and completion certificates (not accreditation). Extension assignments, visits, checklists, photos, advice, follow-up and scoped field verification. Offline drafts and audio learning.

## Acceptance evidence required

Course completion and field visit workflow; permission and offline sync tests.

# PROMPT 20 / AI orchestration

Implement onboarding, agronomy, planning, accounting, evidence, financial analysis, loan application, portfolio, market, climate, accessibility and training agents. Each has explicit tools, permissions, structured output schema and human approval boundaries. Retrieve approved sources, treat external documents as untrusted, resist prompt injection. Log model/tool activity and approvals; redact sensitive logs. Rate limits, cost budgets, caching and manual fallback.

## Acceptance evidence required

Agent cannot bypass tenant access, post without confirmation or approve credit; injection and outage tests.

# PROMPT 21 / Automated onboarding

Import farmer registration, tenure, production, sales, receipts, statements, customers, vendors, inventory and loans into reviewed drafts. Institution admins configure products, approval hierarchy, evidence and reporting. Buyers import demand, supplier lists, specs and orders. Provide templates, preview, errors, deduplication, history and rollback of uncommitted batches.

## Acceptance evidence required

Three role-specific onboarding journeys; invalid and duplicate rows rejected; no cross-tenant access.

# PROMPT 22 / Regional localization

Configure Saint Lucia first, then Grenada, Dominica, St Kitts and Nevis, SVG, Antigua and Barbuda, Barbados, Jamaica, Trinidad and Tobago, Guyana and Belize. Support XCD, USD, BBD, JMD, TTD, GYD, BZD, original currency and dated FX; units, time zones, tax effective dates and local lending policies. English default; framework for French, Spanish and Kwéyòl with reviewed financial translations. Design for SIDS and Africa.

## Acceptance evidence required

Currency conversion not symbol replacement; local tax configurations reviewed before production activation.

# PROMPT 23 / SaaS billing

Configure free basic farmer, US$10/month professional, cooperative $250–750, credit union $500–1,500, bank $1,500–5,000, implementation $5,000–25,000 and packages $25–100. Editable illustrative prices, sponsorship, trials, vouchers, annual contracts, entitlements, invoices, renewals, cancellation and usage. Preserve supported payment integrations; verified idempotent webhooks, no raw cards. Separate SaaS revenue from loan funds and buyer payments.

## Acceptance evidence required

Billing sandbox tests, entitlement enforcement and recurring revenue report; no real charges without approval.

# PROMPT 24 / Investment and financial model

Build editable three-year USD model: revenue 70k/244k/460k; costs 180k/230k/320k; surplus -110k/14k/140k. Funding envelope $250k separate from lender capital; reconcile overlap with year-one costs to avoid double counting. Year 3 drivers: 5 banks × $2,500 × 12, 10 credit unions × $750 × 12, 1,000 farmers × $10 × 12, 2,000 packages × $50. Model adoption, costs, cash runway and break-even. Distinguish projections from actual and investor returns. Restrict confidential data.

## Acceptance evidence required

Base case $460k revenue, $140k surplus, 30.4% margin; cash model and assumptions visible.

# PROMPT 25 / Public demonstration

Create isolated no-registration demo with 50 fictional farms, five fictional lenders, buyers, cooperatives, extension officers and 24 months internally consistent records. Green Valley Farm: five acres, XCD120k sales, 85k expenses, 35k surplus, 50k loan, 8%, five years. Role tours for farmer, lender, buyer, extension, investor and government. Simulate accounting, evidence, loan, repayment and procurement; reset; no real payments or production access. Keep demo usable without paid AI.

## Acceptance evidence required

Public URL verified in browser; all sample data labeled; reset works; demo cannot access production.

# PROMPT 26 / Security and privacy

Implement privileged MFA, Auth, App Check, server authorization, deny rules, secret manager, private files, upload limits/scanning, rate limits, audit, consent, retention, export/correction/deletion, recovery, backups and incident procedures. Threat model cross-tenant leakage, XSS, injection, IDOR, role escalation, AI attacks and financial integrity. Review local privacy and financial regulations with counsel; independent security review before real institutional data.

## Acceptance evidence required

Security test evidence, restore drill, no secrets in repo, critical findings resolved; no unsupported certification.

# PROMPT 27 / Offline, performance and cost

Optimize PWA for low-bandwidth smartphones: caching, compression, pagination, indexed queries, aggregate snapshots, offline knowledge where licensed, queued drafts, conflicts and idempotent sync. Offline journals pending until server validates. Monitor Firebase/AI costs; budget alerts plus application usage limits. Load test 100/1,000/10,000 farmers and multiple lenders; document measured latency, reads/writes and cost assumptions.

## Acceptance evidence required

Reconnect test posts once; pending status accurate; load and cost report; graceful AI outage.

# PROMPT 28 / End-to-end acceptance

Test original parity and full farmer-to-buyer-to-lender lifecycle: registration, opening balances, crop plan, expense, sale, AI draft, journal, reports, reconciliation, evidence, passport, contract, application, stress, review, approval, disbursement, delivery, invoice, payment, repayment, portfolio and closure. Negative tests: imbalance, duplicates, unauthorized verification, cross-tenant, revoked consent, expired evidence, insufficient cash, invalid terms, outage, webhook failure, concurrent postings. Use emulator, browser automation and assistive technology.

## Acceptance evidence required

Traceability report with passed/failed/blocked/untested; no critical defects; distinguish simulated and live.

# PROMPT 29 / Saint Lucia pilot

Configure 12-month pilot targets: 100 farmers, 3 lenders, 5 extension officers, 10 buyers, EC$1m financing facilitated. No implied commitments. Recruit one lender and buyer first, then expand. Baseline, monthly dashboards, training, manuals, support tickets and escalation. Separate real pilot from demo. Require agreements, security and privacy approval before real data.

## Acceptance evidence required

Pilot onboarding pack, baseline, named accountable owners and signed agreements before activation.

# PROMPT 30 / AgriConnect and marketplace interoperability

Build vendor-neutral marketplace adapter framework for UNCDF Eastern Caribbean Agri-Connect, Trinidad AgriConnect/TTIFC and other authorized systems. First investigate current status, ownership, API/CSV availability, permissions, licensing and commercial terms. Do not assume partnership. Define canonical farmer, buyer, product, order, delivery, invoice and payment-reference schemas; external IDs, mapping, currency/unit normalization, consent, provenance and version. Implement sandbox CSV/JSON adapter and contract tests; authenticated APIs only after agreement. Deduplicate events, reconcile totals, quarantine errors, support retries and export. No scraping private records.

## Acceptance evidence required

Round-trip fictional order/delivery/payment import, duplicate replay and revoked consent tests; partner-specific live connector remains blocked until authorized.

# PROMPT 31 / Vendor-neutral specialist integration layer

Create adapter registry for weather, satellite, maps, AI, QuickBooks, payroll, payments and bank feeds. Evaluate Cropin and open Sentinel/Landsat alternatives; compare resolution, coverage, license, SLA, cost, data residency, export and exit options. Reuse OECS Trading AI Financial Auditor, Caribbean Payroll, IslandBuild ERP, QuickBooks Utility, Green Analytics, Solar Calculator and extension training only after code, license, security and interoperability review. Define canonical schemas, versioned interfaces, timeouts, retry, circuit breaker, cache, provenance and fallback. Keep financial ledger independent of providers.

## Acceptance evidence required

Mock and at least one authorized provider contract test where credentials available; switch adapter without altering ledger; dependency and cost register.

# PROMPT 32 / Institutional pilot impact measurement

Implement baseline and monthly measurement for 100 farmers, 3 institutions, 10 buyers, EC$1m facilitated, ≥70% monthly active, ≥80% of active farmers maintaining monthly records, ≥25% reduction median application preparation time, zero unresolved critical security defects, at least one institutional subscription and one documented financing case. Define denominators, periods, data owners, consent, missing data and attribution limitations. Track procurement fulfillment, repayment, PAR, costs and evidence quality; compare against baseline, not assumed causal impact. Export aggregate reports for CPSO, UNCDF, Massy, CDB and partners with approval.

## Acceptance evidence required

Reproducible KPI calculations from sample records; baseline and target distinguished from actual; no invented impact.

# PROMPT 33 / Partner and competitive governance

Maintain partner register for CPSO, UNCDF, Massy, SLDB, credit unions, CDB, OECS, IICA, FAO, IDB/IDB Invest, FarmCredibly, Cropin and TTIFC. Record discovery, due diligence, integration feasibility, data rights, commercial terms, ownership, procurement, risks and exit plan. Evaluate build versus buy versus partner on cost, time, differentiation, lock-in, security and maintenance. No partner logo or commitment without permission. Prioritize paid institutional pilot and reusable core IP over feature count.

## Acceptance evidence required

Decision records and partner status register; no unapproved live integrations; pilot economics reviewed.

# PROMPT 34 / Final production readiness and publication

Review all prompts, original parity, completed backend, simulated features, third-party dependencies, defects and professional validation. Separate environments, CI/CD, version tags, migrations, backups, rollback and configuration. Preserve original app; maintain or redirect URLs only after approval. Publish public demo separately. Landing links Q&A, farmer registration, institutional/buyer/investor enquiries, approved business case and contact. Deliver source, rules, functions, indexes, schemas, tests, deployment and user manuals. Commit to approved branch; no credentials or private records. Obtain explicit production cutover approval.

## Acceptance evidence required

Release checklist signed by owner, accountant/security reviewers as applicable; live URL smoke test; rollback rehearsed.

# 06 / Commercial roadmap and investment controls

Indicative US$250,000 envelope: farm ERP/accounting 24% ($60,000); passport/lender 20% ($50,000); AI/accessibility 12% ($30,000); security/QA 12% ($30,000); onboarding/pilot 12% ($30,000); partnerships/integration 8% ($20,000); infrastructure/admin 6% ($15,000); contingency 6% ($15,000). Separate loan capital. Validate costs and eliminate overlap with operating projections.

Release priority: P0 core accounting, security, evidence, lender workflow and original parity; P1 buyer portal, AI onboarding, demo and interoperability; P2 advanced satellite, climate and regional scaling. Security and testing apply throughout.

# 07 / Mandatory reusable delivery gate

COPY AFTER EVERY PROMPT: Implement rather than describe. Report requirement IDs, files changed, commit SHA, schema/rules/indexes/functions changed, actual tests and results, staging URL, screenshots or reproducible evidence, mock versus live services, blockers, cost/security implications and unresolved defects. Demonstrate persistence and integrated workflows. Resolve critical regressions. Do not advance if a required gate fails; request owner decision for blocked dependencies. Never deploy production without explicit approval.

# 08 / Change control and outstanding decisions

Owner maintains version, change request, rationale, affected requirements, cost, risk, approval and release. Current open decisions: institutional agreements, provider API access and licensing, security review, tax/accounting policy, credit methodology validation, trademark clearance, actual Firebase deployment status and pilot funding. No live integration or institutional commitment is represented as complete.

This document is a development baseline, not a fresh market research report or proof of implementation. Update it as verified evidence becomes available.
