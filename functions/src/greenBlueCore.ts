/**
 * AgriForté Green & Blue Economy — Server-Side Security & Compliance Guards
 * (Development Bible V3.0 · Prompts 39, 41, 42, 46, 47, 49, 50, 52, 53)
 *
 * Pure TypeScript domain module (ZERO Firebase SDK dependency).
 */

const FORBIDDEN_PUBLIC_QR_KEYS = new Set([
  "phone",
  "email",
  "homeGps",
  "privateOwnerPii",
  "privateProducerPhone",
  "bankBalanceMinor",
  "nationalId",
  "taxId",
]);

/**
 * Prompts 39 & 46: Enforces that NO public Enterprise Passport QR or Traceability QR
 * payload ever leaks personal producer PII or confidential financial balances.
 */
export function validatePublicQrPayload(payload: Record<string, unknown>): {
  safe: boolean;
  leakedKeys: string[];
} {
  const leakedKeys: string[] = [];
  for (const key of Object.keys(payload || {})) {
    if (FORBIDDEN_PUBLIC_QR_KEYS.has(key)) {
      leakedKeys.push(key);
    }
  }
  return { safe: leakedKeys.length === 0, leakedKeys };
}

/**
 * Prompt 42: Blocks binding insurance coverage or collecting premiums without authorized insurer license.
 */
export function authorizeInsuranceAction(params: {
  action: "referral_quote" | "bind_coverage" | "collect_premium";
  authorizedInsurerLicense: boolean;
}): { allowed: boolean; code?: string } {
  if (params.action === "referral_quote") {
    return { allowed: true };
  }
  if (!params.authorizedInsurerLicense) {
    return { allowed: false, code: "INSURANCE_LICENSE_REQUIRED_REFERRAL_ONLY" };
  }
  return { allowed: true };
}

/**
 * Prompt 49: Validates Household Drawings (Account 3100) are strictly separated from Business Expenses (5xxx)
 * and blocks automatic fund transfers.
 */
export function validateHouseholdDrawingEntry(params: {
  isHouseholdDrawing: boolean;
  debitAccountCode: string;
  autoMoveFunds?: boolean;
}): { valid: boolean; code?: string } {
  if (params.autoMoveFunds) {
    return { valid: false, code: "AUTO_FUND_MOVEMENT_FORBIDDEN" };
  }
  if (params.isHouseholdDrawing && !params.debitAccountCode.startsWith("31")) {
    return { valid: false, code: "HOUSEHOLD_DRAWING_MUST_NOT_HIT_BUSINESS_EXPENSE" };
  }
  return { valid: true };
}

/**
 * Prompt 50: Government & Fisheries Officer access guard — geographic aggregates permitted,
 * individual producer/fisher records strictly require active consent.
 */
export function authorizeGovernmentPortalRead(params: {
  officerRole: "country_admin" | "extension_officer" | "fisheries_officer" | "farmer";
  scope: "parish_aggregate" | "individual_record";
  producerConsentActive?: boolean;
}): { allowed: boolean; code?: string } {
  if (params.officerRole === "farmer") {
    return { allowed: false, code: "OFFICER_ROLE_REQUIRED" };
  }
  if (params.scope === "parish_aggregate") {
    return { allowed: true };
  }
  if (!params.producerConsentActive) {
    return { allowed: false, code: "INDIVIDUAL_PRODUCER_CONSENT_REQUIRED" };
  }
  return { allowed: true };
}

/**
 * Prompts 52 & 53: Anti-misrepresentation guard for Grants & Carbon MRV.
 * Blocks claiming an unverified grant as approved or issuing carbon credits without external registry validation.
 */
export function validateGrantAndMrvClaim(params: {
  kind: "grant_status" | "carbon_credit_issuance";
  claimedApprovedOrIssued: boolean;
  externalRegistryVerified: boolean;
}): { allowed: boolean; code?: string } {
  if (params.claimedApprovedOrIssued && !params.externalRegistryVerified) {
    return {
      allowed: false,
      code:
        params.kind === "grant_status"
          ? "UNVERIFIED_GRANT_CANNOT_BE_MARKED_APPROVED"
          : "CARBON_CREDIT_ISSUANCE_REQUIRES_EXTERNAL_VALIDATION",
    };
  }
  return { allowed: true };
}
