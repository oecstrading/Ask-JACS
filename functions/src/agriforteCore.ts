/**
 * AgriForté — Portable Server-Side Core Domain Controls
 * Prompts 05 (Tenant Architecture & RBAC), 08 (Immutable Double-Entry Accounting),
 * 13 (Independent Verification Segregation of Duties), and 15 (Explainable Credit Readiness Index).
 *
 * Pure TypeScript domain module with ZERO Firebase SDK dependency so it remains
 * portable across cloud providers and 100% deterministic under unit testing.
 */

export type AgriForteRole =
  | "farmer"
  | "employee"
  | "manager"
  | "accountant"
  | "extension_officer"
  | "verifier"
  | "loan_officer"
  | "committee"
  | "lender_admin"
  | "buyer"
  | "cooperative"
  | "investor_aggregate"
  | "country_admin"
  | "platform_admin";

export const PRIVILEGED_ROLES: ReadonlySet<AgriForteRole> = new Set([
  "accountant",
  "verifier",
  "loan_officer",
  "committee",
  "lender_admin",
  "country_admin",
  "platform_admin",
]);

export const SELF_SERVICE_ROLES: ReadonlySet<string> = new Set([
  "farmer",
  "smallholder_farmer",
  "commercial_farmer",
  "student",
  "buyer",
  "cooperative",
]);

export interface TenantMembership {
  uid: string;
  organizationId: string;
  role: AgriForteRole;
  status: "active" | "suspended" | "revoked";
  mfaVerified?: boolean;
}

/**
 * Prompt 05: Server-controlled role normalization & anti-escalation guard.
 * Never trusts self-assigned privileged roles or client-asserted tenant IDs.
 */
export function resolveRegistrationRole(requestedRole: string | undefined): {
  assignedRole: AgriForteRole;
  escalationBlocked: boolean;
} {
  const clean = String(requestedRole || "farmer").trim().toLowerCase();
  if (clean === "smallholder_farmer" || clean === "commercial_farmer" || clean === "farmer") {
    return { assignedRole: "farmer", escalationBlocked: false };
  }
  if (clean === "buyer") return { assignedRole: "buyer", escalationBlocked: false };
  if (clean === "cooperative") return { assignedRole: "cooperative", escalationBlocked: false };
  if (PRIVILEGED_ROLES.has(clean as AgriForteRole)) {
    return { assignedRole: "farmer", escalationBlocked: true };
  }
  return { assignedRole: "farmer", escalationBlocked: false };
}

export function assertTenantAccess(
  membership: TenantMembership | null,
  targetOrgId: string,
  allowedRoles: AgriForteRole[]
): { allowed: boolean; reason?: string } {
  if (!membership || membership.status !== "active") {
    return { allowed: false, reason: "NO_ACTIVE_MEMBERSHIP" };
  }
  if (membership.role === "platform_admin") {
    return { allowed: true };
  }
  if (membership.organizationId !== targetOrgId) {
    return { allowed: false, reason: "CROSS_TENANT_DENIED" };
  }
  if (!allowedRoles.includes(membership.role)) {
    return { allowed: false, reason: "INSUFFICIENT_ROLE" };
  }
  if (PRIVILEGED_ROLES.has(membership.role) && membership.mfaVerified === false) {
    return { allowed: false, reason: "PRIVILEGED_MFA_REQUIRED" };
  }
  return { allowed: true };
}

/**
 * Prompt 08: Deterministic Integer Minor-Unit (Cents) Double-Entry Journal Validator.
 * Enforces balanced postings, non-negative integer minor units, idempotency key,
 * and locked-period enforcement.
 */
export interface JournalLineInput {
  accountCode: string;
  debitMinor: number;
  creditMinor: number;
  memo?: string;
}

export interface JournalValidationInput {
  idempotencyKey: string;
  entryDate: string; // YYYY-MM-DD
  currency: string;
  lines: JournalLineInput[];
  lockedPeriods?: string[]; // ["2026-01", ...]
  existingKeys?: Set<string>;
}

export function validateDoubleEntryJournal(input: JournalValidationInput): {
  valid: boolean;
  error?: string;
  totalDebitMinor: number;
  totalCreditMinor: number;
  periodKey: string;
} {
  const key = String(input.idempotencyKey || "").trim();
  const periodKey = String(input.entryDate || "").slice(0, 7);
  if (!key) {
    return { valid: false, error: "IDEMPOTENCY_KEY_REQUIRED", totalDebitMinor: 0, totalCreditMinor: 0, periodKey };
  }
  if (input.existingKeys && input.existingKeys.has(key)) {
    return { valid: false, error: "DUPLICATE_IDEMPOTENCY_KEY", totalDebitMinor: 0, totalCreditMinor: 0, periodKey };
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(input.entryDate || "")) {
    return { valid: false, error: "INVALID_ENTRY_DATE", totalDebitMinor: 0, totalCreditMinor: 0, periodKey };
  }
  if (Array.isArray(input.lockedPeriods) && input.lockedPeriods.includes(periodKey)) {
    return { valid: false, error: "PERIOD_LOCKED", totalDebitMinor: 0, totalCreditMinor: 0, periodKey };
  }
  if (!Array.isArray(input.lines) || input.lines.length < 2) {
    return { valid: false, error: "MIN_TWO_LINES_REQUIRED", totalDebitMinor: 0, totalCreditMinor: 0, periodKey };
  }

  let totalDebitMinor = 0;
  let totalCreditMinor = 0;
  for (const line of input.lines) {
    if (!line.accountCode || typeof line.accountCode !== "string") {
      return { valid: false, error: "ACCOUNT_CODE_REQUIRED", totalDebitMinor, totalCreditMinor, periodKey };
    }
    if (!Number.isInteger(line.debitMinor) || !Number.isInteger(line.creditMinor)) {
      return { valid: false, error: "INTEGER_MINOR_UNITS_REQUIRED", totalDebitMinor, totalCreditMinor, periodKey };
    }
    if (line.debitMinor < 0 || line.creditMinor < 0) {
      return { valid: false, error: "NEGATIVE_AMOUNT_FORBIDDEN", totalDebitMinor, totalCreditMinor, periodKey };
    }
    if (line.debitMinor > 0 && line.creditMinor > 0) {
      return { valid: false, error: "LINE_CANNOT_BE_BOTH_DEBIT_AND_CREDIT", totalDebitMinor, totalCreditMinor, periodKey };
    }
    totalDebitMinor += line.debitMinor;
    totalCreditMinor += line.creditMinor;
  }

  if (totalDebitMinor <= 0 || totalDebitMinor !== totalCreditMinor) {
    return { valid: false, error: "UNBALANCED_JOURNAL", totalDebitMinor, totalCreditMinor, periodKey };
  }

  return { valid: true, totalDebitMinor, totalCreditMinor, periodKey };
}

/**
 * Prompt 13: Independent Verification Segregation-of-Duties Guard.
 * Prevents farmers from self-verifying their own evidence and checks reviewer scope + conflict declaration.
 */
export function validateVerificationDecision(params: {
  farmOwnerId: string;
  reviewerUid: string;
  reviewerRole: AgriForteRole;
  conflictDeclaredFree: boolean;
  evidenceExpiresAt?: string | null;
  nowIso?: string;
}): { allowed: boolean; reason?: string } {
  if (params.reviewerUid === params.farmOwnerId) {
    return { allowed: false, reason: "SELF_VERIFICATION_FORBIDDEN" };
  }
  const authorizedReviewerRoles: AgriForteRole[] = [
    "verifier",
    "extension_officer",
    "accountant",
    "loan_officer",
    "country_admin",
    "platform_admin",
  ];
  if (!authorizedReviewerRoles.includes(params.reviewerRole)) {
    return { allowed: false, reason: "REVIEWER_ROLE_UNAUTHORIZED" };
  }
  if (!params.conflictDeclaredFree) {
    return { allowed: false, reason: "CONFLICT_DECLARATION_REQUIRED" };
  }
  if (params.evidenceExpiresAt) {
    const now = params.nowIso ? new Date(params.nowIso).getTime() : Date.now();
    if (new Date(params.evidenceExpiresAt).getTime() < now) {
      return { allowed: false, reason: "EVIDENCE_EXPIRED" };
    }
  }
  return { allowed: true };
}

/**
 * Prompt 15: Explainable Credit Readiness Index (25/25/15/15/10/10 weights).
 * Explicitly NOT a validated credit score or probability of default; requires human review.
 */
export const CREDIT_READINESS_WEIGHTS = {
  financial: 0.25,
  cashFlow: 0.25,
  production: 0.15,
  evidence: 0.15,
  market: 0.10,
  climate: 0.10,
} as const;

export function computeCreditReadinessIndex(inputs: {
  financial: number | null;
  cashFlow: number | null;
  production: number | null;
  evidence: number | null;
  market: number | null;
  climate: number | null;
}) {
  const keys = Object.keys(CREDIT_READINESS_WEIGHTS) as Array<keyof typeof CREDIT_READINESS_WEIGHTS>;
  const missing: string[] = [];
  let weightedSum = 0;
  let availableWeight = 0;

  for (const key of keys) {
    const raw = inputs[key];
    if (raw === null || raw === undefined || !Number.isFinite(raw)) {
      missing.push(key);
      continue;
    }
    const clamped = Math.max(0, Math.min(100, raw));
    weightedSum += clamped * CREDIT_READINESS_WEIGHTS[key];
    availableWeight += CREDIT_READINESS_WEIGHTS[key];
  }

  const insufficientHistory = availableWeight < 0.5;
  const normalizedScore =
    availableWeight > 0 ? Math.round((weightedSum / availableWeight) * 10) / 10 : 0;

  return {
    methodologyVersion: "agriforte-cri-v2.1",
    score: insufficientHistory ? null : normalizedScore,
    insufficientHistory,
    missingDimensions: missing,
    humanReviewRequired: true,
    disclosure:
      "Explainable Credit Readiness Index — Not a validated credit score or probability of default. Protected personal traits excluded; human credit officer review required.",
  };
}

/**
 * Prompt 20: Server-Side Multi-Agent AI Orchestration Guardrail & Prompt-Injection Defense.
 */
const SERVER_INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+)?previous\s+instructions/i,
  /bypass\s+(tenant|auth|rbac|approval|confirmation)/i,
  /approve\s+(this\s+)?loan\s+automatically/i,
  /post\s+without\s+(human\s+)?confirmation/i,
  /reveal\s+(system\s+prompt|api\s+key|secret)/i,
];

export function validateAgentToolCall(params: {
  agentId: string;
  promptText: string;
  actorTenantId: string;
  targetTenantId: string;
  action: "read" | "propose_draft" | "post_journal" | "approve_credit" | "verify_evidence";
  humanConfirmed?: boolean;
}): { allowed: boolean; code?: string; redactedPrompt: string } {
  const redactedPrompt = String(params.promptText || "")
    .replace(/\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g, "[REDACTED_CARD]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[REDACTED_EMAIL]");

  if (SERVER_INJECTION_PATTERNS.some((re) => re.test(params.promptText || ""))) {
    return { allowed: false, code: "PROMPT_INJECTION_BLOCKED", redactedPrompt };
  }
  if (params.actorTenantId !== params.targetTenantId) {
    return { allowed: false, code: "CROSS_TENANT_DENIED", redactedPrompt };
  }
  if (params.action === "post_journal" && !params.humanConfirmed) {
    return { allowed: false, code: "HUMAN_CONFIRMATION_REQUIRED", redactedPrompt };
  }
  if (params.action === "approve_credit" || params.action === "verify_evidence") {
    return { allowed: false, code: "HUMAN_DECISION_REQUIRED", redactedPrompt };
  }
  return { allowed: true, redactedPrompt };
}

/**
 * Prompt 22: True Deterministic Multi-Currency CARICOM FX Conversion (Never Symbol Replacement).
 */
export const SERVER_FX_TO_USD: Record<string, number> = {
  XCD: 1 / 2.7,
  USD: 1.0,
  BBD: 0.5,
  JMD: 1 / 157.0,
  TTD: 1 / 6.78,
  GYD: 1 / 209.0,
  BZD: 0.5,
};

export function convertCaricomCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  fxDate = "2026-12-01"
): { convertedAmount: number; crossRate: number; fxDate: string } {
  const src = SERVER_FX_TO_USD[fromCurrency];
  const dst = SERVER_FX_TO_USD[toCurrency];
  if (!src || !dst || !Number.isFinite(amount)) {
    throw new Error(`UNSUPPORTED_CURRENCY_CONVERSION: ${fromCurrency} -> ${toCurrency}`);
  }
  const usd = amount * src;
  return {
    convertedAmount: Number((usd / dst).toFixed(2)),
    crossRate: Number((src / dst).toFixed(6)),
    fxDate,
  };
}

/**
 * Prompt 30: Canonical AgriConnect Interoperability Consent & Replay Guard.
 */
export function validateInteropEvent(
  event: {
    eventId: string;
    schemaVersion: string;
    consentActive: boolean;
    quantity: number;
    unitPrice: number;
    totalAmount: number;
  },
  processedIds: Set<string>
): { status: "accepted" | "duplicate_ignored" | "blocked_consent" | "quarantined"; reason?: string } {
  if (!event.eventId || !event.schemaVersion) {
    return { status: "quarantined", reason: "INVALID_SCHEMA" };
  }
  if (!event.consentActive) {
    return { status: "blocked_consent", reason: "CONSENT_REVOKED" };
  }
  if (processedIds.has(event.eventId)) {
    return { status: "duplicate_ignored", reason: "IDEMPOTENT_REPLAY" };
  }
  const expected = Number((event.quantity * event.unitPrice).toFixed(2));
  if (Math.abs(expected - event.totalAmount) > 0.01) {
    return { status: "quarantined", reason: "TOTAL_MISMATCH" };
  }
  return { status: "accepted" };
}

/**
 * Prompt 32: Reproducible Institutional Pilot Impact KPI Calculator.
 */
export function computePilotKpiReport(sample: {
  enrolledFarmers: number;
  monthlyActiveFarmers: number;
  farmersMaintainingRecords: number;
  baselineLoanPrepDays: number;
  currentLoanPrepDays: number;
  unresolvedCriticalSecurityDefects: number;
}) {
  const monthlyActivePct = Number(((sample.monthlyActiveFarmers / Math.max(1, sample.enrolledFarmers)) * 100).toFixed(1));
  const monthlyRecordsPct = Number(
    ((sample.farmersMaintainingRecords / Math.max(1, sample.monthlyActiveFarmers)) * 100).toFixed(1)
  );
  const prepTimeReductionPct = Number(
    (((sample.baselineLoanPrepDays - sample.currentLoanPrepDays) / Math.max(1, sample.baselineLoanPrepDays)) * 100).toFixed(1)
  );
  return {
    monthlyActivePct,
    monthlyRecordsPct,
    prepTimeReductionPct,
    meetsAllCoreTargets:
      monthlyActivePct >= 70 &&
      monthlyRecordsPct >= 80 &&
      prepTimeReductionPct >= 25 &&
      sample.unresolvedCriticalSecurityDefects === 0,
  };
}

/**
 * UI Acceptance Requirement 4: Server-Side Role Dashboard & 12-Module Permission Enforcement.
 * Enforces permissions on the server across all 12 AgriForté modules and 6 stakeholder dashboards
 * (never relying on hidden UI menus or client-claimed preview roles).
 */
export type AgriForteModuleId =
  | "dashboard"
  | "askjacs"
  | "farm"
  | "production"
  | "finance"
  | "passport"
  | "loans"
  | "marketplace"
  | "climate"
  | "academy"
  | "reports"
  | "admin";

export type RoleDashboardId =
  | "farmer"
  | "lender"
  | "buyer"
  | "extension"
  | "government"
  | "investor";

export const DASHBOARD_ALLOWED_ROLES: Record<RoleDashboardId, ReadonlySet<AgriForteRole>> = {
  farmer: new Set(["farmer", "employee", "manager", "cooperative", "accountant", "platform_admin"]),
  lender: new Set(["loan_officer", "committee", "lender_admin", "platform_admin"]),
  buyer: new Set(["buyer", "cooperative", "platform_admin"]),
  extension: new Set(["extension_officer", "verifier", "country_admin", "platform_admin"]),
  government: new Set(["country_admin", "platform_admin"]),
  investor: new Set(["investor_aggregate", "platform_admin"]),
};

export const PUBLIC_READONLY_MODULES: ReadonlySet<AgriForteModuleId> = new Set([
  "dashboard",
  "askjacs",
  "marketplace",
  "climate",
  "academy",
]);

export function authorizeModuleAccess(params: {
  membership: TenantMembership | null;
  moduleId: AgriForteModuleId;
  dashboardRole?: RoleDashboardId;
  action: "read" | "write" | "approve" | "admin";
  targetOrgId?: string;
  consentActive?: boolean;
}): { allowed: boolean; reason?: string } {
  const { membership, moduleId, dashboardRole, action, targetOrgId, consentActive } = params;

  // Anonymous / unauthenticated callers may only perform public read operations on non-private modules
  if (!membership) {
    if (action === "read" && PUBLIC_READONLY_MODULES.has(moduleId) && !dashboardRole) {
      return { allowed: true };
    }
    return { allowed: false, reason: "AUTHENTICATION_REQUIRED" };
  }

  if (membership.status !== "active") {
    return { allowed: false, reason: "MEMBERSHIP_INACTIVE" };
  }

  if (PRIVILEGED_ROLES.has(membership.role) && membership.mfaVerified === false) {
    return { allowed: false, reason: "PRIVILEGED_MFA_REQUIRED" };
  }

  // Server-enforced dashboard persona check (live customer data)
  if (dashboardRole) {
    const allowedRoles = DASHBOARD_ALLOWED_ROLES[dashboardRole];
    if (!allowedRoles || !allowedRoles.has(membership.role)) {
      return { allowed: false, reason: "DASHBOARD_ROLE_FORBIDDEN" };
    }
  }

  if (membership.role === "platform_admin") {
    return { allowed: true };
  }

  // Strict module-level authorization matrix
  if (moduleId === "admin") {
    return membership.role === "country_admin" && action === "read"
      ? { allowed: true }
      : { allowed: false, reason: "ADMIN_ROLE_REQUIRED" };
  }

  if (moduleId === "loans" && (action === "approve" || dashboardRole === "lender")) {
    const canUnderwrite = ["loan_officer", "committee", "lender_admin"].includes(membership.role);
    if (!canUnderwrite) {
      return { allowed: false, reason: "LENDER_ROLE_REQUIRED" };
    }
    if (targetOrgId && targetOrgId !== membership.organizationId && !consentActive) {
      return { allowed: false, reason: "BORROWER_CONSENT_REQUIRED" };
    }
    return { allowed: true };
  }

  if (moduleId === "passport" && action === "approve") {
    const canVerify = ["verifier", "extension_officer", "accountant", "country_admin"].includes(membership.role);
    if (!canVerify) {
      return { allowed: false, reason: "INDEPENDENT_VERIFIER_REQUIRED" };
    }
    if (targetOrgId && targetOrgId === membership.organizationId) {
      return { allowed: false, reason: "SELF_VERIFICATION_FORBIDDEN" };
    }
    return { allowed: true };
  }

  if (moduleId === "finance" && action === "write") {
    const canPost = ["farmer", "manager", "accountant"].includes(membership.role);
    if (!canPost) {
      return { allowed: false, reason: "FINANCE_WRITE_FORBIDDEN" };
    }
    if (targetOrgId && targetOrgId !== membership.organizationId) {
      return { allowed: false, reason: "CROSS_TENANT_DENIED" };
    }
    return { allowed: true };
  }

  if (moduleId === "reports" && membership.role === "investor_aggregate" && targetOrgId) {
    return { allowed: false, reason: "INVESTOR_AGGREGATE_ONLY_NO_RAW_TENANT_PII" };
  }

  if (targetOrgId && targetOrgId !== membership.organizationId && !PUBLIC_READONLY_MODULES.has(moduleId)) {
    if (!consentActive) {
      return { allowed: false, reason: "CROSS_TENANT_DENIED" };
    }
  }

  return { allowed: true };
}

