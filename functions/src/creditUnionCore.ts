/**
 * AgriForté Credit Union Edition — Server-Side Core Controls (Checkpoint 36.3 & 36.5)
 * Pure TypeScript domain guards enforcing Credit Union tenant isolation,
 * Maker-Checker Credit Committee approvals, Auditor read-only rules,
 * Consent enforcement, and Mock Emortelle idempotency/dead-letter recovery.
 */

export type CreditUnionActorRole =
  | "farmer"
  | "credit_officer"
  | "approver"
  | "admin"
  | "auditor";

export interface CreditUnionAuthorizationRequest {
  actorUid: string;
  actorRole: CreditUnionActorRole;
  actorTenantId: string;
  targetTenantId: string;
  action:
    | "view_portfolio"
    | "map_member"
    | "submit_application"
    | "appraise_application"
    | "committee_decision"
    | "disburse_loan"
    | "post_repayment"
    | "modify_products"
    | "retry_gateway"
    | "read_audit";
  appraisedByUid?: string | null;
  memberConsentActive?: boolean;
  independentVerificationPassed?: boolean;
}

export function authorizeCreditUnionAction(
  req: CreditUnionAuthorizationRequest
): { allowed: boolean; code?: string } {
  if (!req.actorTenantId || req.actorTenantId !== req.targetTenantId) {
    return { allowed: false, code: "CROSS_TENANT_DENIED" };
  }

  // Auditors are strictly read-only across all mutating endpoints
  if (
    req.actorRole === "auditor" &&
    req.action !== "view_portfolio" &&
    req.action !== "read_audit"
  ) {
    return { allowed: false, code: "AUDITOR_READ_ONLY" };
  }

  if (req.action === "map_member" && !["credit_officer", "admin"].includes(req.actorRole)) {
    return { allowed: false, code: "ROLE_FORBIDDEN" };
  }

  if (req.action === "appraise_application") {
    if (!["credit_officer", "admin"].includes(req.actorRole)) {
      return { allowed: false, code: "CREDIT_OFFICER_REQUIRED" };
    }
    if (req.memberConsentActive === false) {
      return { allowed: false, code: "MEMBER_CONSENT_REVOKED" };
    }
  }

  if (req.action === "committee_decision") {
    if (req.actorRole !== "approver") {
      return { allowed: false, code: "INDEPENDENT_APPROVER_REQUIRED" };
    }
    if (req.appraisedByUid && req.appraisedByUid === req.actorUid) {
      return { allowed: false, code: "MAKER_CHECKER_VIOLATION_SELF_APPROVAL" };
    }
    if (req.memberConsentActive === false) {
      return { allowed: false, code: "MEMBER_CONSENT_REVOKED" };
    }
    if (req.independentVerificationPassed === false) {
      return { allowed: false, code: "INDEPENDENT_VERIFICATION_REQUIRED" };
    }
  }

  if (req.action === "disburse_loan") {
    if (!["approver", "admin"].includes(req.actorRole)) {
      return { allowed: false, code: "APPROVER_OR_ADMIN_REQUIRED" };
    }
    if (req.memberConsentActive === false) {
      return { allowed: false, code: "MEMBER_CONSENT_REVOKED" };
    }
  }

  if (
    (req.action === "modify_products" || req.action === "retry_gateway") &&
    req.actorRole !== "admin"
  ) {
    return { allowed: false, code: "ADMIN_REQUIRED" };
  }

  return { allowed: true };
}

export function evaluateMockEmortelleTransfer(params: {
  idempotencyKey: string;
  processedKeys: ReadonlySet<string>;
  amountMinor: number;
  memberConsentActive: boolean;
  simulateOutage?: boolean;
}): {
  status: "settled_mock" | "duplicate_rejected" | "blocked_consent" | "queued_dlq" | "invalid_amount";
} {
  if (!Number.isInteger(params.amountMinor) || params.amountMinor <= 0) {
    return { status: "invalid_amount" };
  }
  if (!params.memberConsentActive) {
    return { status: "blocked_consent" };
  }
  if (params.processedKeys.has(params.idempotencyKey)) {
    return { status: "duplicate_rejected" };
  }
  if (params.simulateOutage) {
    return { status: "queued_dlq" };
  }
  return { status: "settled_mock" };
}
