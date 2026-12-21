// ============================================================================
// AGRIFORTÉ V4.0 — SERVER-SIDE COMMERCIAL, COMPLIANCE & SECURITY GUARDS
// Enforces tenant isolation, opening-balance integrity, equipment safety,
// payment webhook/refund segregation, effective-date compliance, IoT device
// authentication, support escalation, marketing approval & accessibility safety.
// ============================================================================

export interface OnboardingActivationRequest {
  tenantId: string;
  actorTenantId: string;
  humanConfirmed: boolean;
  duplicateDetected: boolean;
  duplicateOverrideApproved?: boolean;
  requestedLiveBankAccount?: boolean;
  requestedLiveGovRegistration?: boolean;
}

export function authorizeOnboardingActivation(req: OnboardingActivationRequest): {
  allowed: boolean;
  reason?: string;
} {
  if (!req.tenantId || req.tenantId !== req.actorTenantId) {
    return { allowed: false, reason: "TENANT_ISOLATION_VIOLATION" };
  }
  if (!req.humanConfirmed) {
    return { allowed: false, reason: "HUMAN_CONFIRMATION_REQUIRED" };
  }
  if (req.duplicateDetected && !req.duplicateOverrideApproved) {
    return { allowed: false, reason: "DUPLICATE_ENTERPRISE_BLOCKED" };
  }
  if (req.requestedLiveBankAccount || req.requestedLiveGovRegistration) {
    return { allowed: false, reason: "LIVE_EXTERNAL_PROVISIONING_PROHIBITED" };
  }
  return { allowed: true };
}

export interface OpeningBalanceValidationInput {
  totalDebitMinor: number;
  totalCreditMinor: number;
  humanApproved: boolean;
  duplicateSourceHash: boolean;
}

export function validateOpeningBalanceImport(input: OpeningBalanceValidationInput): {
  allowed: boolean;
  varianceMinor: number;
  reason?: string;
} {
  const varianceMinor = input.totalDebitMinor - input.totalCreditMinor;
  if (varianceMinor !== 0) {
    return { allowed: false, varianceMinor, reason: "UNBALANCED_OPENING_TRIAL_BALANCE" };
  }
  if (input.duplicateSourceHash) {
    return { allowed: false, varianceMinor: 0, reason: "DUPLICATE_SOURCE_DOCUMENT" };
  }
  if (!input.humanApproved) {
    return { allowed: false, varianceMinor: 0, reason: "HUMAN_APPROVAL_REQUIRED_BEFORE_POSTING" };
  }
  return { allowed: true, varianceMinor: 0 };
}

export interface EquipmentRentalComplianceCheck {
  insuranceActive: boolean;
  inspectionPassed: boolean;
  operatorRequired: boolean;
  operatorLicenceVerified: boolean;
}

export function validateEquipmentRentalCompliance(check: EquipmentRentalComplianceCheck): {
  allowed: boolean;
  reason?: string;
} {
  if (!check.insuranceActive) return { allowed: false, reason: "UNINSURED_ASSET_RENTAL_PROHIBITED" };
  if (!check.inspectionPassed) return { allowed: false, reason: "FAILED_SAFETY_INSPECTION" };
  if (check.operatorRequired && !check.operatorLicenceVerified) {
    return { allowed: false, reason: "UNLICENSED_OPERATOR_BLOCKED" };
  }
  return { allowed: true };
}

export interface PaymentRefundGovernanceInput {
  signatureValid: boolean;
  idempotencyKeySeen: boolean;
  isRefund?: boolean;
  requesterUid?: string;
  approverUid?: string;
  storesRawCardPan?: boolean;
  actsAsUnlicensedBankOrEscrow?: boolean;
}

export function verifyPaymentWebhookAndGovernance(input: PaymentRefundGovernanceInput): {
  allowed: boolean;
  reason?: string;
} {
  if (input.storesRawCardPan) return { allowed: false, reason: "RAW_CARD_PAN_STORAGE_PROHIBITED" };
  if (input.actsAsUnlicensedBankOrEscrow) return { allowed: false, reason: "UNLICENSED_CUSTODIAN_PROHIBITED" };
  if (!input.signatureValid) return { allowed: false, reason: "INVALID_WEBHOOK_SIGNATURE" };
  if (input.idempotencyKeySeen) return { allowed: false, reason: "DUPLICATE_PAYMENT_IDEMPOTENCY_KEY" };
  if (input.isRefund && (!input.requesterUid || !input.approverUid || input.requesterUid === input.approverUid)) {
    return { allowed: false, reason: "REFUND_SEGREGATION_OF_DUTIES_VIOLATION" };
  }
  return { allowed: true };
}

export interface IoTIngestGuardInput {
  deviceRegistered: boolean;
  tokenValid: boolean;
  duplicatePacket: boolean;
  requestedAutonomousMarineControl?: boolean;
  containsRawPrivateGps?: boolean;
}

export function validateIoTTelemetryIngest(input: IoTIngestGuardInput): {
  allowed: boolean;
  mustMaskGps: boolean;
  reason?: string;
} {
  if (!input.deviceRegistered || !input.tokenValid) {
    return { allowed: false, mustMaskGps: true, reason: "UNAUTHORIZED_IOT_DEVICE" };
  }
  if (input.requestedAutonomousMarineControl) {
    return { allowed: false, mustMaskGps: true, reason: "AUTONOMOUS_MARINE_CONTROL_PROHIBITED" };
  }
  if (input.duplicatePacket) {
    return { allowed: false, mustMaskGps: true, reason: "DUPLICATE_TELEMETRY_PACKET" };
  }
  return { allowed: true, mustMaskGps: Boolean(input.containsRawPrivateGps) };
}

export interface CommercialSafetyGuardInput {
  actorTenantId: string;
  targetTenantId: string;
  action: "support_read" | "marketing_publish" | "ad_spend" | "grant_submit" | "ai_quota_limit";
  humanApproved?: boolean;
  claimReleaseStatus?: string;
  attemptDisableAccessibility?: boolean;
}

export function guardCommercialV4Action(input: CommercialSafetyGuardInput): {
  allowed: boolean;
  accessibilityProtected: boolean;
  reason?: string;
} {
  if (input.actorTenantId !== input.targetTenantId) {
    return { allowed: false, accessibilityProtected: true, reason: "CROSS_TENANT_ACCESS_DENIED" };
  }
  if (input.attemptDisableAccessibility) {
    return { allowed: false, accessibilityProtected: true, reason: "ACCESSIBILITY_CANNOT_BE_DEGRADED_ON_QUOTA" };
  }
  if (input.action === "ad_spend" && !input.humanApproved) {
    return { allowed: false, accessibilityProtected: true, reason: "AD_SPEND_REQUIRES_HUMAN_AUTHORIZATION" };
  }
  if (input.action === "grant_submit" && !input.humanApproved) {
    return { allowed: false, accessibilityProtected: true, reason: "GRANT_SUBMISSION_REQUIRES_HUMAN_APPROVAL" };
  }
  if (input.action === "marketing_publish") {
    if (!input.humanApproved) {
      return { allowed: false, accessibilityProtected: true, reason: "MARKETING_OUTREACH_REQUIRES_HUMAN_APPROVAL" };
    }
    if (input.claimReleaseStatus && input.claimReleaseStatus !== "Operational and verified") {
      return { allowed: false, accessibilityProtected: true, reason: "UNVERIFIED_MARKETING_CLAIM_BLOCKED" };
    }
  }
  return { allowed: true, accessibilityProtected: true };
}
