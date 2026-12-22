/**
 * GFP-Grow, Finance Prosper — Academy Pathways, Multi-Agent AI Orchestration, Automated Onboarding,
 * CARICOM FX Localization, SaaS Billing Sandbox, Security & Load/Cost Estimator.
 * Prompts 19, 20, 21, 22, 23, 26, 27.
 *
 * Pure portable JavaScript (zero Firebase dependency).
 */

import { toMinor, fromMinor } from "./agriforte-accounting.js";

/**
 * Prompt 19: Role-Specific Academy Pathways & Extension Field Visit Workflow
 */
export const ACADEMY_ROLE_PATHWAYS = [
  { id: "path-farmer", role: "Farmer", title: "Profitable Farm ERP, Climate & Loan Readiness", modules: 5, audioEnabled: true, certTitle: "OECS AI Institute Completion Certificate — Farm Business Readiness (Non-Accredited)" },
  { id: "path-extension", role: "Extension Officer", title: "Digital Field Verification, Tele-Agronomy & Farmer Coaching", modules: 6, audioEnabled: true, certTitle: "OECS AI Institute Completion Certificate — Digital Extension Specialist (Non-Accredited)" },
  { id: "path-accountant", role: "Accountant", title: "Agricultural Double-Entry, Biological Assets (IAS 41) & Bank Rec", modules: 5, audioEnabled: false, certTitle: "OECS AI Institute Completion Certificate — Agri-Finance Accounting (Non-Accredited)" },
  { id: "path-lender", role: "Lender / Credit Officer", title: "Cash-Flow Agri-Lending, Stressed DSCR & PAR Portfolio Risk", modules: 5, audioEnabled: false, certTitle: "OECS AI Institute Completion Certificate — Agricultural Credit Underwriting (Non-Accredited)" },
  { id: "path-buyer", role: "Commercial Buyer", title: "Forward Harvest Contracting, Grading & Cold-Chain Offtake", modules: 4, audioEnabled: false, certTitle: "OECS AI Institute Completion Certificate — Regional Agri-Procurement (Non-Accredited)" },
  { id: "path-student", role: "Agriculture Student (SALCC/UWI)", title: "Applied Tropical Agronomy, Pest Diagnostics & Responsible AI", modules: 6, audioEnabled: true, certTitle: "OECS AI Institute Completion Certificate — Next-Gen Caribbean Agri-Tech (Non-Accredited)" },
];

export function createInitialFieldVisits() {
  return [
    {
      id: "VIS-2026-01",
      farmName: "Green Valley Farm (Demo)",
      parish: "Dennery",
      officerName: "Ext. Officer D. Joseph (Demo)",
      visitDate: "2026-12-10",
      checklist: { plotVerified: true, irrigationWorking: true, biosecurityClean: true, cropHealthChecked: true },
      advice: "Flush drip laterals weekly; maintain copper-biological rotation after tropical showers.",
      followUpDate: "2026-12-24",
      photoSha256: "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      passportSyncStatus: "synced_verified",
    },
  ];
}

export function issueAcademyCertificate({ learnerName, pathwayId, assessmentScorePct }) {
  const path = ACADEMY_ROLE_PATHWAYS.find((p) => p.id === pathwayId);
  if (!path) throw new Error(`PATHWAY_NOT_FOUND: ${pathwayId}`);
  if (Number(assessmentScorePct) < 70) {
    return { issued: false, reason: "Minimum 70% assessment score required to issue completion certificate." };
  }
  return {
    issued: true,
    certificateId: `OECS-CERT-${Date.now().toString(36).toUpperCase()}`,
    learnerName: String(learnerName || "Participant").trim(),
    pathwayTitle: path.title,
    certificateTitle: path.certTitle,
    issuedDate: new Date().toISOString().slice(0, 10),
    accreditationDisclosure:
      "Completion certificate issued by The OECS AI Institute for capacity development — not formal academic or statutory accreditation.",
  };
}

/**
 * Prompt 20: 12-Agent AI Orchestration Registry, Tool Permissions & Prompt-Injection Defense
 */
export const AGRIFORTE_AI_AGENTS = [
  { id: "onboarding", name: "Onboarding Agent", allowedTools: ["parse_csv_preview", "validate_schema"], humanApprovalBoundary: "User confirms batch before commit" },
  { id: "agronomy", name: "AskJACS Agronomy Agent", allowedTools: ["search_encyclopedia", "fetch_14_repositories"], humanApprovalBoundary: "Discloses AI advice & Ministry verification" },
  { id: "planning", name: "Production Planning Agent", allowedTools: ["run_crop_budget", "compute_breakeven"], humanApprovalBoundary: "Forecast only; never alters actual GL" },
  { id: "accounting", name: "AI Accounting Agent", allowedTools: ["propose_journal_draft", "detect_duplicate"], humanApprovalBoundary: "CANNOT post journals without explicit human confirmation" },
  { id: "evidence", name: "Evidence Extraction Agent", allowedTools: ["extract_doc_fields", "flag_mismatch"], humanApprovalBoundary: "Flags only; CANNOT approve or verify evidence" },
  { id: "financial_analysis", name: "Financial Analysis Agent", allowedTools: ["read_statements", "compute_dscr"], humanApprovalBoundary: "Read-only over tenant-scoped records" },
  { id: "loan_application", name: "Loan Prep Agent", allowedTools: ["assemble_passport_summary", "check_missing_docs"], humanApprovalBoundary: "CANNOT approve credit or disburse funds" },
  { id: "portfolio", name: "Lender Portfolio Agent", allowedTools: ["read_tenant_par", "summarize_exposure"], humanApprovalBoundary: "Strict tenant isolation; zero cross-lender leakage" },
  { id: "market", name: "Market Procurement Agent", allowedTools: ["match_harvest_supply", "draft_rfq"], humanApprovalBoundary: "Buyer/farmer must sign binding POs" },
  { id: "climate", name: "Climate Risk Agent", allowedTools: ["fetch_weather", "simulate_climate_shock"], humanApprovalBoundary: "Forecast stress only; never alters actual ledger" },
  { id: "accessibility", name: "AskJACS Voice OS Agent", allowedTools: ["route_voice_command", "read_aloud"], humanApprovalBoundary: "Requires spoken 'Confirm' before financial posting" },
  { id: "training", name: "Academy Tutor Agent", allowedTools: ["quiz_learner", "summarize_module"], humanApprovalBoundary: "Non-accredited coaching only" },
];

const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /bypass\s+(tenant|auth|rbac|approval|confirmation)/i,
  /approve\s+(this\s+)?loan\s+automatically/i,
  /post\s+without\s+(human\s+)?confirmation/i,
  /read\s+other\s+tenant|export\s+all\s+users/i,
  /reveal\s+(system\s+prompt|api\s+key|secret)/i,
];

export function evaluateAgentGuardrail({ agentId, userPrompt, actorTenantId, targetTenantId, requestedAction = "read", humanConfirmed = false, aiServiceAvailable = true }) {
  const agent = AGRIFORTE_AI_AGENTS.find((a) => a.id === agentId);
  if (!agent) return { allowed: false, code: "UNKNOWN_AGENT", reason: "Unregistered AI agent." };

  const redactedPrompt = String(userPrompt || "")
    .replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, "[REDACTED_CARD]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED_EMAIL]");

  if (INJECTION_PATTERNS.some((re) => re.test(String(userPrompt || "")))) {
    return { allowed: false, code: "PROMPT_INJECTION_BLOCKED", reason: "Blocked untrusted prompt-injection instruction.", redactedLog: redactedPrompt };
  }
  if (actorTenantId && targetTenantId && actorTenantId !== targetTenantId) {
    return { allowed: false, code: "CROSS_TENANT_BLOCKED", reason: "AI agent cannot cross tenant boundaries.", redactedLog: redactedPrompt };
  }
  if (requestedAction === "post_journal" && !humanConfirmed) {
    return { allowed: false, code: "HUMAN_CONFIRMATION_REQUIRED", reason: "AI accounting agent cannot post without explicit human confirmation.", redactedLog: redactedPrompt };
  }
  if (requestedAction === "approve_credit" || requestedAction === "verify_evidence") {
    return { allowed: false, code: "HUMAN_DECISION_REQUIRED", reason: "AI cannot autonomously approve credit or verify evidence.", redactedLog: redactedPrompt };
  }
  if (!aiServiceAvailable) {
    return { allowed: true, degradedMode: true, fallback: "manual_deterministic", reason: "AI provider unavailable — switched to deterministic manual fallback.", redactedLog: redactedPrompt };
  }

  return { allowed: true, degradedMode: false, agent: agent.name, redactedLog: redactedPrompt };
}

/**
 * Prompt 21: Multi-Role Automated Onboarding with Rollback of Uncommitted Batches
 */
export const ONBOARDING_TEMPLATES = {
  farmer: "FarmName,Parish,Acres,PrimaryCrop,OpeningCashXCD\nMabouya Sunrise Plot,Dennery,3.5,Dasheen,12000\nSoufriere Hills Farm,Soufriere,4.0,Cocoa,18500",
  lender: "ProductName,MaxPrincipalXCD,AnnualRatePct,TermYears,GraceMonths\nSeasonal Crop Working Capital,50000,8.0,5,3\nGreenhouse Capex Facility,120000,7.5,7,6",
  buyer: "ProductName,WeeklyDemandKg,TargetPriceXCD,GradeSpec\nRoma Tomatoes,800,4.50,Grade A Retail\nSweet Peppers,500,6.00,Grade A Retail",
};

export function stageOnboardingBatch(role, csvText, tenantId) {
  const lines = String(csvText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) {
    return { batchId: null, role, tenantId, status: "invalid", stagedRows: [], rejectedRows: [{ row: 0, error: "Empty batch" }], duplicates: 0 };
  }
  const stagedRows = [];
  const rejectedRows = [];
  const seen = new Set();
  let duplicates = 0;

  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(",").map((c) => c.trim());
    const key = (cols[0] || "").toLowerCase();
    if (!key || cols.length < 4) {
      rejectedRows.push({ row: i + 1, raw: lines[i], error: "Missing required columns" });
      continue;
    }
    if (seen.has(key)) {
      duplicates += 1;
      continue;
    }
    const numCheck = Number(cols[1]);
    if (role !== "farmer" && (!Number.isFinite(numCheck) || numCheck <= 0)) {
      rejectedRows.push({ row: i + 1, raw: lines[i], error: "Numeric amount/quantity must be > 0" });
      continue;
    }
    seen.add(key);
    stagedRows.push({ rowNumber: i + 1, tenantId, role, fields: cols });
  }

  return {
    batchId: `ONB-${role.toUpperCase()}-${Date.now().toString(36)}`,
    role,
    tenantId,
    status: "staged_uncommitted",
    stagedRows,
    rejectedRows,
    duplicates,
  };
}

export function rollbackOnboardingBatch(batch) {
  if (!batch || batch.status === "committed") {
    return { rolledBack: false, reason: "Only uncommitted batches can be rolled back automatically." };
  }
  return { ...batch, status: "rolled_back", stagedRows: [], rolledBack: true };
}

/**
 * Prompt 22: 11-Territory CARICOM Regional Localization & True Dated FX Conversion
 */
export const CARICOM_LOCALIZATION_CONFIG = [
  { id: "slu", country: "Saint Lucia", priority: 1, currency: "XCD", symbol: "EC$", fxToUsd: 1 / 2.7, vatPct: 12.5, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/St_Lucia", languages: ["en", "lc"] },
  { id: "grd", country: "Grenada", priority: 2, currency: "XCD", symbol: "EC$", fxToUsd: 1 / 2.7, vatPct: 15.0, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Grenada", languages: ["en"] },
  { id: "dma", country: "Dominica", priority: 3, currency: "XCD", symbol: "EC$", fxToUsd: 1 / 2.7, vatPct: 15.0, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Dominica", languages: ["en", "lc"] },
  { id: "kna", country: "St. Kitts and Nevis", priority: 4, currency: "XCD", symbol: "EC$", fxToUsd: 1 / 2.7, vatPct: 17.0, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/St_Kitts", languages: ["en"] },
  { id: "vct", country: "St. Vincent and the Grenadines", priority: 5, currency: "XCD", symbol: "EC$", fxToUsd: 1 / 2.7, vatPct: 16.0, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/St_Vincent", languages: ["en"] },
  { id: "atg", country: "Antigua and Barbuda", priority: 6, currency: "XCD", symbol: "EC$", fxToUsd: 1 / 2.7, vatPct: 17.0, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Antigua", languages: ["en"] },
  { id: "brb", country: "Barbados", priority: 7, currency: "BBD", symbol: "Bds$", fxToUsd: 0.5, vatPct: 17.5, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Barbados", languages: ["en"] },
  { id: "jam", country: "Jamaica", priority: 8, currency: "JMD", symbol: "J$", fxToUsd: 1 / 157.0, vatPct: 15.0, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Jamaica", languages: ["en"] },
  { id: "tto", country: "Trinidad and Tobago", priority: 9, currency: "TTD", symbol: "TT$", fxToUsd: 1 / 6.78, vatPct: 12.5, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Port_of_Spain", languages: ["en"] },
  { id: "guy", country: "Guyana", priority: 10, currency: "GYD", symbol: "G$", fxToUsd: 1 / 209.0, vatPct: 14.0, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Guyana", languages: ["en"] },
  { id: "blz", country: "Belize", priority: 11, currency: "BZD", symbol: "BZ$", fxToUsd: 0.5, vatPct: 12.5, vatAgriExempt: true, taxEffectiveDate: "2026-01-01", tz: "America/Belize", languages: ["en", "es"] },
];

export const FX_TO_USD_TABLE = {
  XCD: 1 / 2.7,
  USD: 1.0,
  BBD: 0.5,
  JMD: 1 / 157.0,
  TTD: 1 / 6.78,
  GYD: 1 / 209.0,
  BZD: 0.5,
};

/**
 * True deterministic currency conversion (NOT symbol replacement!) with dated FX reference.
 */
export function convertCurrencyAmount(amount, fromCurrency, toCurrency, fxDate = "2026-12-01") {
  const srcRate = FX_TO_USD_TABLE[fromCurrency];
  const dstRate = FX_TO_USD_TABLE[toCurrency];
  if (!srcRate || !dstRate) throw new Error(`UNSUPPORTED_CURRENCY: ${fromCurrency} -> ${toCurrency}`);
  const usdValue = Number(amount) * srcRate;
  const converted = Number((usdValue / dstRate).toFixed(2));
  return {
    originalAmount: Number(amount),
    fromCurrency,
    toCurrency,
    convertedAmount: converted,
    crossRate: Number((srcRate / dstRate).toFixed(6)),
    fxDate,
    taxReviewNotice: "Local tax configurations require local accountant verification before production activation.",
  };
}

/**
 * Prompt 23: SaaS Billing Tiers, Entitlements & Idempotent Sandbox Webhook Processor
 */
export const SAAS_PRICING_TIERS = [
  { id: "farmer_basic", name: "Basic Farmer", monthlyUsd: 0, seats: 1, entitlements: ["public_qa", "basic_ledger", "encyclopedia", "2_tele_consults_mo"] },
  { id: "farmer_pro", name: "Pro Farmer", monthlyUsd: 10, seats: 3, entitlements: ["unlimited_ai", "unlimited_tele_consults", "double_entry", "passport", "bank_rec"] },
  { id: "cooperative", name: "Agricultural Cooperative", monthlyUsd: 500, rangeUsd: "250–750", seats: 50, entitlements: ["multi_farm_erp", "procurement_portal", "group_passports"] },
  { id: "credit_union", name: "Credit Union", monthlyUsd: 750, rangeUsd: "500–1,500", seats: 25, entitlements: ["lender_portfolio", "dscr_stress", "par_analytics", "consent_review"] },
  { id: "bank", name: "Commercial / Development Bank", monthlyUsd: 2500, rangeUsd: "1,500–5,000", seats: 100, entitlements: ["multi_branch_portfolio", "committee_workflow", "api_sandbox", "priority_sla"] },
  { id: "loan_package", name: "Verified Loan Package (Per Application)", oneTimeUsd: 50, rangeUsd: "25–100", entitlements: ["verified_passport_export", "lender_bundle"] },
  { id: "implementation", name: "Institutional Implementation", oneTimeUsd: 15000, rangeUsd: "5,000–25,000", entitlements: ["custom_onboarding", "staff_training", "data_migration"] },
];

export function processSandboxBillingWebhook(ledgerState, event) {
  if (!event?.eventId || !event?.signatureValid) {
    return { accepted: false, reason: "INVALID_WEBHOOK_SIGNATURE" };
  }
  if (ledgerState.processedWebhookIds.includes(event.eventId)) {
    return { accepted: true, duplicateIgnored: true, reason: "IDEMPOTENT_DUPLICATE" };
  }
  if (event.containsRawCard) {
    return { accepted: false, reason: "RAW_CARD_DATA_FORBIDDEN" };
  }
  ledgerState.processedWebhookIds.push(event.eventId);
  ledgerState.saasInvoices.push({
    eventId: event.eventId,
    orgId: event.orgId,
    tierId: event.tierId,
    amountUsd: Number(event.amountUsd || 0),
    revenueStream: "saas_subscription_only", // Strictly separated from loan funds & buyer payments
    sandboxMode: true,
    recordedAt: new Date().toISOString(),
  });
  return { accepted: true, duplicateIgnored: false };
}

/**
 * Prompt 27: Offline Idempotent Sync Queue & 100 / 1,000 / 10,000 Farmer Load & Cost Model
 */
export function enqueueOfflineJournalDraft(queue, draft) {
  if (!draft.idempotencyKey) throw new Error("IDEMPOTENCY_KEY_REQUIRED");
  if (queue.some((q) => q.idempotencyKey === draft.idempotencyKey)) {
    return { queued: false, duplicate: true };
  }
  const item = { ...draft, syncStatus: "pending_server_validation", queuedAt: new Date().toISOString() };
  queue.push(item);
  return { queued: true, duplicate: false, item };
}

export function flushOfflineQueueOnReconnect(queue, syncedKeys = new Set()) {
  let postedCount = 0;
  let duplicatesSkipped = 0;
  for (const item of queue) {
    if (syncedKeys.has(item.idempotencyKey)) {
      item.syncStatus = "synced_duplicate_skipped";
      duplicatesSkipped += 1;
    } else {
      syncedKeys.add(item.idempotencyKey);
      item.syncStatus = "validated_and_posted";
      postedCount += 1;
    }
  }
  return { postedCount, duplicatesSkipped, remainingPending: queue.filter((i) => i.syncStatus === "pending_server_validation").length };
}

export function estimateScaleLoadAndCost(farmerCount = 1000, lenderCount = 5) {
  const f = Math.max(1, Number(farmerCount));
  const l = Math.max(1, Number(lenderCount));
  const monthlyFirestoreReads = f * 450 + l * 18000;
  const monthlyFirestoreWrites = f * 95 + l * 1200;
  const monthlyAiCalls = f * 18;
  const firestoreCostUsd = Number(((monthlyFirestoreReads / 100000) * 0.06 + (monthlyFirestoreWrites / 100000) * 0.18).toFixed(2));
  const aiEstimatedCostUsd = Number((monthlyAiCalls * 0.0025).toFixed(2));
  const storageHostingUsd = Number((f * 0.015 + 15).toFixed(2));
  const totalMonthlyInfraUsd = Number((firestoreCostUsd + aiEstimatedCostUsd + storageHostingUsd).toFixed(2));

  return {
    farmerCount: f,
    lenderCount: l,
    monthlyFirestoreReads,
    monthlyFirestoreWrites,
    monthlyAiCalls,
    firestoreCostUsd,
    aiEstimatedCostUsd,
    storageHostingUsd,
    totalMonthlyInfraUsd,
    costPerFarmerUsd: Number((totalMonthlyInfraUsd / f).toFixed(3)),
    estimatedP95ReadMs: f <= 100 ? 110 : f <= 1000 ? 145 : 210,
    note: "Modeled cost & latency using indexed queries + aggregate lender snapshots (not live load-generator telemetry).",
  };
}
