/**
 * GFP-Grow, Finance Prosper — Saint Lucia Pilot, AgriConnect Marketplace Interoperability,
 * Vendor-Neutral Specialist Integration Registry, Pilot Impact KPIs,
 * Partner Governance Register & Release Readiness Checklist.
 * Prompts 29, 30, 31, 32, 33, 34.
 *
 * Pure portable JavaScript (zero Firebase dependency).
 */

/**
 * Prompt 29: Saint Lucia 12-Month Pilot Configuration (Targets — NOT implied commitments)
 */
export const SAINT_LUCIA_PILOT_CONFIG = {
  pilotName: "Saint Lucia 12-Month Institutional Agri-Finance Pilot",
  durationMonths: 12,
  targets: {
    farmers: 100,
    lenders: 3,
    extensionOfficers: 5,
    buyers: 10,
    financingFacilitatedXcd: 1000000,
  },
  recruitmentSequence: "Recruit 1 anchor lender + 1 anchor commercial buyer first, validate baseline & legal/privacy agreements, then expand to 100 farmers.",
  accountableOwners: [
    { role: "Program Sponsor & Pilot Lead", owner: "B. Cuthbert John (OECS Trading & Investment Co. LLC)" },
    { role: "Agricultural Extension Knowledge Lead", owner: "The OECS AI Institute" },
    { role: "Security & Data Protection Reviewer", owner: "Independent External Security & Legal Counsel (Pending Engagement)" },
    { role: "Accounting Policy Reviewer (IAS 41 / IFRS for SMEs)", owner: "Chartered Accountant Reviewer (Pending Sign-off)" },
  ],
  activationGates: [
    { id: "gate-agreements", label: "Signed Pilot & Data-Sharing Agreements with Anchor Lender & Buyer", status: "pending_owner" },
    { id: "gate-security", label: "Independent Security Review + Firestore Delete Protection & PITR Enabled", status: "pending_owner" },
    { id: "gate-privacy", label: "Saint Lucia Data Protection & Financial Privacy Legal Review", status: "pending_owner" },
    { id: "gate-separation", label: "Strict Environment Separation (Isolated Demo vs. Staging vs. Production)", status: "ready" },
  ],
  disclosure: "Pilot targets are planning objectives — not implied institutional commitments. Real pilot data remains strictly separated from public demo.",
};

/**
 * Prompt 30: Vendor-Neutral AgriConnect & Marketplace Interoperability Adapter Framework
 * Supports UNCDF Eastern Caribbean Agri-Connect & Trinidad AgriConnect / TTIFC in SANDBOX CSV/JSON mode.
 * Partner-specific live API connectors remain BLOCKED until written authorization & commercial agreement.
 */
export const INTEROP_PARTNER_ADAPTERS = [
  {
    id: "uncdf-ec-agriconnect",
    name: "UNCDF Eastern Caribbean Agri-Connect",
    mode: "sandbox_csv_json_only",
    liveConnectorStatus: "BLOCKED — Pending partnership investigation, API/CSV authorization & licensing",
    scrapingAllowed: false,
  },
  {
    id: "ttifc-agriconnect",
    name: "Trinidad AgriConnect / TTIFC",
    mode: "sandbox_csv_json_only",
    liveConnectorStatus: "BLOCKED — Pending formal institutional agreement & API credentials",
    scrapingAllowed: false,
  },
  {
    id: "canonical-json-sandbox",
    name: "GFP-Grow, Finance Prosper Canonical Interop Sandbox (CSV/JSON)",
    mode: "active_sandbox",
    liveConnectorStatus: "READY (Fictional Sandbox Testing Only)",
    scrapingAllowed: false,
  },
];

export const CANONICAL_INTEROP_SAMPLE_EVENT = {
  schemaVersion: "agriforte-interop-v1.0",
  eventId: "EXT-EVT-2026-1001",
  sourceSystem: "canonical-json-sandbox",
  externalOrderId: "AC-ORD-8891",
  farmerExternalId: "SLU-FRM-001",
  buyerExternalId: "IFM-BUY-01",
  consentActive: true,
  product: "Grade A Roma Tomatoes",
  quantity: 200,
  unit: "kg",
  currency: "XCD",
  unitPrice: 5.0,
  totalAmount: 1000.0,
  deliveryStatus: "delivered",
  invoiceRef: "INV-AC-8891",
  paymentRef: "PAY-SIM-8891",
};

export function processInteropSandboxEvent(interopState, rawEvent) {
  if (!rawEvent || !rawEvent.eventId || !rawEvent.schemaVersion) {
    interopState.quarantined.push({ rawEvent, error: "INVALID_CANONICAL_SCHEMA", at: new Date().toISOString() });
    return { status: "quarantined", reason: "INVALID_CANONICAL_SCHEMA" };
  }
  if (!rawEvent.consentActive) {
    interopState.quarantined.push({ rawEvent, error: "CONSENT_REVOKED_OR_MISSING", at: new Date().toISOString() });
    return { status: "blocked_consent", reason: "CONSENT_REVOKED_OR_MISSING" };
  }
  if (interopState.processedEventIds.includes(rawEvent.eventId)) {
    return { status: "duplicate_replayed_ignored", eventId: rawEvent.eventId };
  }
  const computedTotal = Number((Number(rawEvent.quantity) * Number(rawEvent.unitPrice)).toFixed(2));
  if (Math.abs(computedTotal - Number(rawEvent.totalAmount)) > 0.01) {
    interopState.quarantined.push({ rawEvent, error: `TOTAL_MISMATCH: expected ${computedTotal}, got ${rawEvent.totalAmount}`, at: new Date().toISOString() });
    return { status: "quarantined", reason: "TOTAL_MISMATCH" };
  }

  // Normalize kg -> lb if requested while preserving original provenance
  const normalizedQtyLb = rawEvent.unit === "kg" ? Number((rawEvent.quantity * 2.20462).toFixed(2)) : Number(rawEvent.quantity);
  const canonicalRecord = {
    ...rawEvent,
    normalizedQtyLb,
    provenance: `${rawEvent.sourceSystem} (${rawEvent.schemaVersion})`,
    importedAt: new Date().toISOString(),
  };

  interopState.processedEventIds.push(rawEvent.eventId);
  interopState.importedEvents.unshift(canonicalRecord);
  return { status: "imported", record: canonicalRecord };
}

/**
 * Prompt 31: Vendor-Neutral Specialist Integration Registry (Swappable Without Altering Ledger)
 */
export const SPECIALIST_ADAPTER_REGISTRY = [
  { domain: "Weather", activeAdapter: "Open-Meteo Public API", alternatives: ["CIMH Caribbean Drought Bulletin", "Tomorrow.io"], circuitBreaker: "3 failures / 60s -> cached fallback", ledgerCoupling: "None (forecast only)" },
  { domain: "Satellite / Remote Sensing", activeAdapter: "ESA Sentinel-2 / USGS Landsat-9 (Open Evaluation)", alternatives: ["Cropin (Commercial — Requires SLA, licensing & lock-in review)"], circuitBreaker: "Stale-date warning > 15 days", ledgerCoupling: "None (imagery never verifies yield)" },
  { domain: "Maps & Parcel GIS", activeAdapter: "OpenStreetMap / Google Maps & Earth Deep Links", alternatives: ["Mapbox", "QGIS GeoJSON Export"], circuitBreaker: "Offline coordinate cache", ledgerCoupling: "None" },
  { domain: "AI Reasoning", activeAdapter: "Gemini Server-Side Adapter (via Secret Manager)", alternatives: ["OpenAI GPT Adapter", "Deterministic Offline Rule Fallback"], circuitBreaker: "Timeout 15s + automatic offline fallback", ledgerCoupling: "Proposals only; never posts autonomously" },
  { domain: "Accounting Export", activeAdapter: "GFP-Grow, Finance Prosper QuickBooks CSV / IIF Adapter", alternatives: ["OECS Trading QuickBooks Utility (pending code/license review)"], circuitBreaker: "Deterministic local export", ledgerCoupling: "Read-only export from canonical minor-unit ledger" },
  { domain: "Payroll & ERP Reuse", activeAdapter: "Built-in Farm Labor Accrual", alternatives: ["Caribbean Payroll / IslandBuild ERP (gated on code, license & security review)"], circuitBreaker: "Manual accrual fallback", ledgerCoupling: "Posts via canonical idempotent journal interface" },
  { domain: "Payments & Bank Feeds", activeAdapter: "Authorized CSV Bank Rec + WiPay/Stripe Sandbox", alternatives: ["Consent-based Open Banking APIs (pending bank agreement)"], circuitBreaker: "Idempotent webhook queue; never stores raw cards/passwords", ledgerCoupling: "Strictly separated from SaaS billing" },
];

export function switchSpecialistAdapter(registry, domain, newAdapterName) {
  const entry = registry.find((r) => r.domain === domain);
  if (!entry) throw new Error(`UNKNOWN_ADAPTER_DOMAIN: ${domain}`);
  const previous = entry.activeAdapter;
  entry.activeAdapter = newAdapterName;
  return { domain, previous, activeAdapter: newAdapterName, financialLedgerAltered: false };
}

/**
 * Prompt 32: Reproducible Institutional Pilot Impact KPI Calculator
 */
export function computePilotImpactKpis(sample = {}) {
  const enrolledFarmers = Math.max(1, Number(sample.enrolledFarmers ?? 100));
  const monthlyActiveFarmers = Number(sample.monthlyActiveFarmers ?? 76);
  const farmersMaintainingRecords = Number(sample.farmersMaintainingRecords ?? 64);
  const baselinePrepDays = Number(sample.baselineLoanPrepDays ?? 28);
  const currentPrepDays = Number(sample.currentLoanPrepDays ?? 18);
  const unresolvedCriticalSecurityDefects = Number(sample.unresolvedCriticalSecurityDefects ?? 0);
  const institutionalSubscriptions = Number(sample.institutionalSubscriptions ?? 1);
  const documentedFinancingCases = Number(sample.documentedFinancingCases ?? 1);
  const financingFacilitatedXcd = Number(sample.financingFacilitatedXcd ?? 185000);

  const monthlyActivePct = Number(((monthlyActiveFarmers / enrolledFarmers) * 100).toFixed(1));
  const monthlyRecordsPct =
    monthlyActiveFarmers > 0 ? Number(((farmersMaintainingRecords / monthlyActiveFarmers) * 100).toFixed(1)) : 0;
  const prepTimeReductionPct =
    baselinePrepDays > 0 ? Number((((baselinePrepDays - currentPrepDays) / baselinePrepDays) * 100).toFixed(1)) : 0;

  return {
    mode: "Simulated Baseline & Target Model (Not Live Pilot Actuals)",
    metrics: [
      { id: "active_rate", label: "Monthly Active Farmers", actualPct: monthlyActivePct, targetPct: 70, denominator: `${enrolledFarmers} enrolled farmers`, meetsTarget: monthlyActivePct >= 70 },
      { id: "records_rate", label: "Active Farmers Maintaining Monthly Records", actualPct: monthlyRecordsPct, targetPct: 80, denominator: `${monthlyActiveFarmers} monthly active farmers`, meetsTarget: monthlyRecordsPct >= 80 },
      { id: "prep_time", label: "Median Loan Prep-Time Reduction", actualPct: prepTimeReductionPct, targetPct: 25, denominator: `Baseline ${baselinePrepDays}d -> ${currentPrepDays}d`, meetsTarget: prepTimeReductionPct >= 25 },
      { id: "security", label: "Unresolved Critical Security Defects", actualCount: unresolvedCriticalSecurityDefects, targetCount: 0, denominator: "Security audit scope", meetsTarget: unresolvedCriticalSecurityDefects === 0 },
      { id: "inst_sub", label: "Paid Institutional Subscriptions", actualCount: institutionalSubscriptions, targetCount: 1, denominator: "Pilot target >= 1", meetsTarget: institutionalSubscriptions >= 1 },
      { id: "fin_cases", label: "Documented Financing Cases", actualCount: documentedFinancingCases, targetCount: 1, denominator: `EC$${financingFacilitatedXcd.toLocaleString()} vs EC$1,000,000 12m target`, meetsTarget: documentedFinancingCases >= 1 },
    ],
    attributionDisclaimer:
      "KPI comparisons measure change against recorded baseline — they do not assume sole causal attribution without controlled evaluation. Export to CPSO, UNCDF, CDB, or buyers requires owner approval.",
  };
}

/**
 * Prompt 33: Partner & Competitive Governance Register (No Logos or Implied Commitments)
 */
export const PARTNER_GOVERNANCE_REGISTER = [
  { partner: "SLDB (Saint Lucia Development Bank)", category: "Anchor Lender", posture: "Partner (Pilot Priority)", status: "Discovery / Outreach", logoPermitted: false, riskNote: "Requires credit committee validation & data-sharing NDA." },
  { partner: "Saint Lucia Credit Unions", category: "Anchor Lender", posture: "Partner (Pilot Priority)", status: "Discovery / Outreach", logoPermitted: false, riskNote: "Strong smallholder reach; SaaS pricing $500–$1,500/mo." },
  { partner: "UNCDF Eastern Caribbean Agri-Connect", category: "Ecosystem / Interop", posture: "Partner (Vendor-Neutral Adapter)", status: "Investigate API/CSV Terms", logoPermitted: false, riskNote: "No live connector until written authorization." },
  { partner: "Trinidad AgriConnect / TTIFC", category: "Ecosystem / Interop", posture: "Partner (Sandbox Adapter)", status: "Investigate API/CSV Terms", logoPermitted: false, riskNote: "Keep canonical schema vendor-neutral." },
  { partner: "CPSO (CARICOM Private Sector Org.)", category: "Regional Trade / 25-by-25", posture: "Aggregate Reporting Partner", status: "Proposal Stage", logoPermitted: false, riskNote: "Share anonymized aggregate KPIs only with approval." },
  { partner: "Massy Stores / Regional Supermarkets", category: "Commercial Buyer", posture: "Commercial Buyer Prospect", status: "Prospect (Fictional Buyer in Demo)", logoPermitted: false, riskNote: "NEVER represent as contracted customer without signed agreement." },
  { partner: "CDB / IDB / IDB Invest", category: "Development Finance", posture: "Pilot Co-Funding / Scale", status: "Concept Alignment", logoPermitted: false, riskNote: "Separate grant/pilot envelope from commercial loan capital." },
  { partner: "OECS Commission / IICA / FAO", category: "Technical Extension", posture: "Knowledge & Extension Partner", status: "Open Repository Grounding", logoPermitted: false, riskNote: "Cite public extension sources accurately." },
  { partner: "FarmCredibly", category: "Regional Agri-Fintech Peer", posture: "Monitor / Differentiate", status: "Competitive Watch", logoPermitted: false, riskNote: "Differentiate via integrated Double-Entry + AskJACS Voice OS + OECS AI Extension." },
  { partner: "Cropin", category: "Global Agri-Intelligence Vendor", posture: "Evaluate Buy vs. Open Sentinel-2", status: "Cost & Lock-In Review", logoPermitted: false, riskNote: "Prefer open Sentinel-2/Landsat first to protect pilot margins & avoid vendor lock-in." },
];

/**
 * Prompt 34: Final Production Readiness & Cutover Checklist
 */
export const PRODUCTION_RELEASE_CHECKLIST = [
  { id: "rel-01", item: "Baseline snapshot & recoverable backup archived (`01a06d4` + `.tar.gz`)", status: "done" },
  { id: "rel-02", item: "Separate `agriforte-dev` branch; production hosting (`askfordy.web.app`) untouched", status: "done" },
  { id: "rel-03", item: "Automated unit, negative security & parity suite (`npm test`) green", status: "done" },
  { id: "rel-04", item: "Firestore `nam5` verified; Delete Protection & PITR enabled in Console", status: "pending_owner" },
  { id: "rel-05", item: "External Chartered Accountant sign-off on IAS 41 / IFRS for SMEs & local tax dates", status: "pending_owner" },
  { id: "rel-06", item: "Independent security/privacy review + Privileged MFA & App Check enforced", status: "pending_owner" },
  { id: "rel-07", item: "Explicit owner production cutover approval & rehearsed rollback tag", status: "pending_owner" },
];
