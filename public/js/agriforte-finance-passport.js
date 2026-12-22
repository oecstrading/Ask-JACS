/**
 * GFP-Grow, Finance Prosper — Portable Digital Farm Passport, Independent Verification, Loan Servicing,
 * Explainable Credit Readiness Index & Multi-Borrower Lender Portfolio Engine.
 * Prompts 12, 13, 14, 15, 16.
 *
 * Pure deterministic JavaScript (zero Firebase dependency).
 */

import { toMinor, fromMinor } from "./agriforte-accounting.js";

export const EVIDENCE_STATUSES = [
  { id: "self_reported", label: "Self-Reported", tier: 1, tone: "pending" },
  { id: "document_supported", label: "Document-Supported", tier: 2, tone: "pending" },
  { id: "third_party_confirmed", label: "Third-Party Confirmed", tier: 3, tone: "verified" },
  { id: "bank_reconciled", label: "Bank-Reconciled", tier: 4, tone: "verified" },
  { id: "field_verified", label: "Field-Verified (Extension)", tier: 5, tone: "verified" },
  { id: "accountant_reviewed", label: "Accountant-Reviewed", tier: 6, tone: "verified" },
  { id: "disputed_rejected_expired", label: "Disputed / Rejected / Expired", tier: 0, tone: "alert" },
];

export const LOAN_STAGES = [
  { id: "onboarding", label: "1. Farmer Onboarding & Passport", step: 1 },
  { id: "application", label: "2. Business Plan & Application", step: 2 },
  { id: "evidence_review", label: "3. Independent Evidence Verification", step: 3 },
  { id: "credit_analysis", label: "4. Officer Credit & DSCR Stress Analysis", step: 4 },
  { id: "committee_decision", label: "5. Human Credit Committee Decision", step: 5 },
  { id: "offer_acceptance", label: "6. Loan Offer & Acceptance", step: 6 },
  { id: "disbursed", label: "7. Authorized Disbursement & Utilization", step: 7 },
  { id: "repayment", label: "8. Active Servicing & Repayments", step: 8 },
  { id: "closed", label: "9. Paid Off / Closed", step: 9 },
];

export const CREDIT_READINESS_WEIGHTS = {
  financial: 0.25,
  cashFlow: 0.25,
  production: 0.15,
  evidence: 0.15,
  market: 0.10,
  climate: 0.10,
};

/**
 * Prompt 13: Independent Verification with Strict Segregation of Duties.
 * A farm owner can NEVER verify or approve their own evidence.
 */
export function reviewEvidenceItem(passport, evidenceId, decision) {
  const item = passport.evidenceItems.find((e) => e.id === evidenceId);
  if (!item) throw new Error(`EVIDENCE_NOT_FOUND: ${evidenceId}`);

  if (decision.reviewerUid === passport.farmOwnerId) {
    throw new Error("SELF_VERIFICATION_FORBIDDEN: Farmers cannot verify or approve their own evidence.");
  }
  const allowedReviewerRoles = [
    "verifier",
    "extension_officer",
    "accountant",
    "loan_officer",
    "country_admin",
    "platform_admin",
  ];
  if (!allowedReviewerRoles.includes(decision.reviewerRole)) {
    throw new Error(`REVIEWER_ROLE_UNAUTHORIZED: Role "${decision.reviewerRole}" cannot issue independent verification.`);
  }
  if (!decision.conflictDeclaredFree) {
    throw new Error("CONFLICT_DECLARATION_REQUIRED: Independent reviewer must declare no conflict of interest.");
  }

  const nowIso = decision.nowIso || new Date().toISOString();
  if (item.expiresAt && new Date(item.expiresAt).getTime() < new Date(nowIso).getTime()) {
    item.status = "disputed_rejected_expired";
    throw new Error("EVIDENCE_EXPIRED: Cannot approve expired evidence — request fresh document.");
  }

  item.status = decision.status;
  item.reviewerUid = decision.reviewerUid;
  item.reviewerName = decision.reviewerName || decision.reviewerUid;
  item.reviewerRole = decision.reviewerRole;
  item.method = decision.method || "Document & registry check";
  item.reviewedAt = nowIso;
  item.version = (item.version || 1) + 1;

  passport.auditTrail.unshift({
    id: `AUD-${passport.auditTrail.length + 1}`,
    at: nowIso,
    actor: `${item.reviewerName} (${decision.reviewerRole})`,
    action: `Marked "${item.title}" as ${decision.status}`,
    sha256: item.sha256,
  });

  return item;
}

/**
 * Prompt 12: Time-Bound Revocable Consent Grants.
 * Revoking consent immediately blocks new lender access while preserving audit history.
 */
export function grantPassportConsent(passport, { recipientOrgId, recipientName, purpose, scope = ["passport", "financials"], expiresAt }) {
  const grant = {
    id: `CNS-${passport.consents.length + 1}`,
    recipientOrgId,
    recipientName,
    purpose,
    scope,
    status: "active",
    grantedAt: new Date().toISOString(),
    expiresAt: expiresAt || new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10),
    revokedAt: null,
  };
  passport.consents.push(grant);
  passport.auditTrail.unshift({
    id: `AUD-${passport.auditTrail.length + 1}`,
    at: grant.grantedAt,
    actor: passport.farmerName,
    action: `Granted consent to ${recipientName} (${purpose}) until ${grant.expiresAt}`,
  });
  return grant;
}

export function revokePassportConsent(passport, consentId) {
  const grant = passport.consents.find((c) => c.id === consentId);
  if (!grant) throw new Error(`CONSENT_NOT_FOUND: ${consentId}`);
  grant.status = "revoked";
  grant.revokedAt = new Date().toISOString();
  passport.auditTrail.unshift({
    id: `AUD-${passport.auditTrail.length + 1}`,
    at: grant.revokedAt,
    actor: passport.farmerName,
    action: `Revoked consent for ${grant.recipientName} — new lender access blocked`,
  });
  return grant;
}

export function canLenderAccessPassport(passport, recipientOrgId, nowIso = new Date().toISOString()) {
  const nowMs = new Date(nowIso).getTime();
  return passport.consents.some((c) => {
    if (c.recipientOrgId !== recipientOrgId || c.status !== "active") return false;
    const raw = String(c.expiresAt || "");
    const expMs = new Date(raw.includes("T") ? raw : `${raw}T23:59:59Z`).getTime();
    return Number.isFinite(expMs) && expMs >= nowMs;
  });
}

/**
 * Prompt 14: Deterministic Loan Amortization & Stressed DSCR Calculator (Integer Minor Units).
 */
export function calculateLoanAssessment({
  principalXcd = 50000,
  annualRatePct = 8,
  termYears = 5,
  graceMonths = 0,
  annualNetOperatingIncomeXcd = 35000,
  annualRevenueXcd = 120000,
  revenueShockPct = 0,
  costShockPct = 0,
  rateShockPct = 0,
} = {}) {
  const principalMinor = toMinor(principalXcd);
  const totalMonths = Math.max(1, Math.round(Number(termYears) * 12));
  const amortMonths = Math.max(1, totalMonths - Math.max(0, Math.round(Number(graceMonths))));
  const effectiveAnnualRate = Math.max(0, Number(annualRatePct) + Number(rateShockPct));
  const monthlyRate = effectiveAnnualRate / 100 / 12;

  let monthlyPaymentMinor;
  if (monthlyRate === 0) {
    monthlyPaymentMinor = Math.round(principalMinor / amortMonths);
  } else {
    const factor = Math.pow(1 + monthlyRate, amortMonths);
    monthlyPaymentMinor = Math.round((principalMinor * (monthlyRate * factor)) / (factor - 1));
  }

  let balanceMinor = principalMinor;
  let totalInterestMinor = 0;
  let totalPrincipalPaidMinor = 0;
  const schedule = [];

  for (let m = 1; m <= totalMonths; m += 1) {
    const interestMinor = Math.round(balanceMinor * monthlyRate);
    let principalPayMinor = 0;
    let paymentMinor = interestMinor;

    if (m > graceMonths) {
      if (m === totalMonths) {
        principalPayMinor = balanceMinor;
        paymentMinor = principalPayMinor + interestMinor;
      } else {
        principalPayMinor = Math.min(balanceMinor, Math.max(0, monthlyPaymentMinor - interestMinor));
        paymentMinor = principalPayMinor + interestMinor;
      }
    }

    balanceMinor = Math.max(0, balanceMinor - principalPayMinor);
    totalInterestMinor += interestMinor;
    totalPrincipalPaidMinor += principalPayMinor;

    if (m <= 12 || m === totalMonths) {
      schedule.push({
        month: m,
        paymentMinor,
        principalMinor: principalPayMinor,
        interestMinor,
        endingBalanceMinor: balanceMinor,
      });
    }
  }

  const annualDebtServiceMinor = monthlyPaymentMinor * 12;
  const baseExpenseXcd = Math.max(0, annualRevenueXcd - annualNetOperatingIncomeXcd);
  const stressedRevenueXcd = annualRevenueXcd * (1 - Number(revenueShockPct) / 100);
  const stressedExpenseXcd = baseExpenseXcd * (1 + Number(costShockPct) / 100);
  const stressedNoiMinor = toMinor(stressedRevenueXcd - stressedExpenseXcd);

  const dscr =
    annualDebtServiceMinor > 0 ? Number((stressedNoiMinor / annualDebtServiceMinor).toFixed(2)) : 0;

  return {
    principalMinor,
    effectiveAnnualRate,
    totalMonths,
    graceMonths,
    monthlyPaymentMinor,
    annualDebtServiceMinor,
    totalInterestMinor,
    totalPrincipalPaidMinor,
    totalRepaidMinor: totalPrincipalPaidMinor + totalInterestMinor,
    stressedNoiMinor,
    dscr,
    meetsIllustrativeThreshold: dscr >= 1.25,
    schedulePreview: schedule,
    disclosure:
      "Deterministic repayment schedule for officer analysis. Human credit committee approval required; no live fund disbursement.",
  };
}

/**
 * Prompt 15: Explainable Credit Readiness Index (25/25/15/15/10/10 weights).
 * Explicitly NOT a validated credit score or probability of default; excludes protected traits.
 */
export function calculateCreditReadiness({
  financial = null,
  cashFlow = null,
  production = null,
  evidence = null,
  market = null,
  climate = null,
} = {}) {
  const dimensions = [
    { key: "financial", label: "Financial Performance & Margin", weight: 0.25, value: financial, advice: "Maintain monthly double-entry income & expense journals." },
    { key: "cashFlow", label: "Cash Flow & Stressed DSCR Coverage", weight: 0.25, value: cashFlow, advice: "Keep DSCR >= 1.25x and reconcile bank statements monthly." },
    { key: "production", label: "Production History & Plot Consistency", weight: 0.15, value: production, advice: "Log crop cycles, yields, and extension visit checklists." },
    { key: "evidence", label: "Independent Evidence & Verification Quality", weight: 0.15, value: evidence, advice: "Complete third-party, bank-reconciled, and extension verifications." },
    { key: "market", label: "Buyer Commitments & Market Offtake", weight: 0.10, value: market, advice: "Attach confirmed buyer commitments or delivery histories." },
    { key: "climate", label: "Climate Resilience & Drainage/Irrigation", weight: 0.10, value: climate, advice: "Document drainage, drip irrigation, and storm contingency plans." },
  ];

  let weightedSum = 0;
  let availableWeight = 0;
  const missingDimensions = [];
  const breakdown = [];
  const improvementAdvice = [];

  for (const d of dimensions) {
    if (d.value === null || d.value === undefined || !Number.isFinite(Number(d.value))) {
      missingDimensions.push(d.key);
      breakdown.push({ ...d, score: null, weightedPoints: 0, status: "missing" });
      improvementAdvice.push(`Alternative evidence route for ${d.label}: ${d.advice}`);
      continue;
    }
    const clamped = Math.max(0, Math.min(100, Number(d.value)));
    const pts = Number((clamped * d.weight).toFixed(2));
    weightedSum += pts;
    availableWeight += d.weight;
    breakdown.push({ ...d, score: clamped, weightedPoints: pts, status: "scored" });
    if (clamped < 75) improvementAdvice.push(d.advice);
  }

  const insufficientHistory = availableWeight < 0.5;
  const score = insufficientHistory
    ? null
    : Number(((weightedSum / availableWeight)).toFixed(1));

  const band = insufficientHistory
    ? "Insufficient History — Alternative Evidence Route"
    : score >= 80
      ? "Strong Readiness (Officer Review)"
      : score >= 65
        ? "Moderate Readiness (Conditional Review)"
        : "Developing Readiness (Technical Assistance Recommended)";

  return {
    methodologyVersion: "agriforte-cri-v2.1",
    score,
    band,
    insufficientHistory,
    missingDimensions,
    breakdown,
    improvementAdvice,
    humanReviewRequired: true,
    fairnessGuardrail:
      "Protected personal traits (gender, age, ethnicity, religion, political affiliation) and proxies are strictly excluded.",
    disclosure:
      "Explainable Readiness Index — Not a validated credit score or probability of default. Lender governance validation and human committee review required.",
  };
}

/**
 * Prompt 16: Tenant-Scoped Multi-Borrower Lender Portfolio Metrics (PAR30 / PAR90).
 * PAR = outstanding principal of qualifying overdue loans / total outstanding principal.
 */
export function computeLenderPortfolioMetrics(loans = [], { asOfDate = new Date().toISOString().slice(0, 10) } = {}) {
  let totalOutstandingMinor = 0;
  let par30PrincipalMinor = 0;
  let par90PrincipalMinor = 0;
  let actualArrearsCount = 0;
  let forecastWatchlistCount = 0;
  const cropExposure = {};
  const parishExposure = {};

  for (const loan of loans) {
    const out = Number(loan.outstandingPrincipalMinor || 0);
    totalOutstandingMinor += out;
    const dpd = Number(loan.daysOverdue || 0);
    if (dpd > 0) actualArrearsCount += 1;
    if (dpd >= 30) par30PrincipalMinor += out;
    if (dpd >= 90) par90PrincipalMinor += out;
    if (loan.forecastShortfallFlag) forecastWatchlistCount += 1;

    const crop = loan.primaryCrop || "Mixed";
    cropExposure[crop] = (cropExposure[crop] || 0) + out;
    const parish = loan.parish || "Saint Lucia";
    parishExposure[parish] = (parishExposure[parish] || 0) + out;
  }

  const par30Pct =
    totalOutstandingMinor > 0
      ? Number(((par30PrincipalMinor / totalOutstandingMinor) * 100).toFixed(1))
      : 0;
  const par90Pct =
    totalOutstandingMinor > 0
      ? Number(((par90PrincipalMinor / totalOutstandingMinor) * 100).toFixed(1))
      : 0;

  return {
    asOfDate,
    borrowerCount: loans.length,
    totalOutstandingMinor,
    par30PrincipalMinor,
    par90PrincipalMinor,
    par30Pct,
    par90Pct,
    actualArrearsCount,
    forecastWatchlistCount,
    cropExposure,
    parishExposure,
    definitionNote:
      "PAR30 / PAR90 = Outstanding principal of loans >=30 / >=90 days overdue divided by total outstanding principal (actual arrears separated from climate/market forecasts).",
  };
}
