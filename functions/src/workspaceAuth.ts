import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import {
  AgriForteModuleId,
  AgriForteRole,
  RoleDashboardId,
  TenantMembership,
  authorizeModuleAccess,
  resolveRegistrationRole,
} from "./agriforteCore";
import { enforceBackendEnvironmentIsolation } from "./environmentIsolation";

const AUTHORITATIVE_PRIVILEGED_ROLES = new Set<AgriForteRole>([
  "manager",
  "accountant",
  "extension_officer",
  "verifier",
  "loan_officer",
  "committee",
  "lender_admin",
  "investor_aggregate",
  "country_admin",
  "platform_admin",
]);

const SELF_SERVICE_ROLES = new Set<AgriForteRole>(["farmer", "buyer"]);

export interface VerifiedIdTokenClaims {
  uid: string;
  role?: string;
  tenantId?: string;
  organizationId?: string;
  firebase?: {
    sign_in_second_factor?: string;
    sign_in_provider?: string;
  };
}

export interface ServerOrgMembershipRecord {
  organizationId: string;
  role?: string;
  status?: string;
}

/**
 * AF-SEC-001: Extract MFA verification status STRICTLY from verified Firebase
 * Authentication ID token cryptographic evidence. NEVER trusts client-writable
 * user profile fields (such as users/{uid}.mfaVerified).
 */
export function extractVerifiedTokenMfa(decoded: VerifiedIdTokenClaims): boolean {
  const secondFactor = decoded?.firebase?.sign_in_second_factor;
  return typeof secondFactor === "string" && secondFactor.trim().length > 0;
}

/**
 * AF-SEC-001: Resolve authoritative TenantMembership ONLY from verified Firebase
 * Auth Custom Claims and/or immutable server-write-only organization memberships.
 * Client-editable `users/{uid}` fields (`role`, `mfaVerified`, `tenantId`,
 * `organizationId`, `status`) are NEVER trusted for privileged access.
 */
export function resolveAuthoritativeMembership(input: {
  decoded: VerifiedIdTokenClaims;
  orgMembership?: ServerOrgMembershipRecord | null;
  requestedOrgId?: string | null;
  userProfileSelfRole?: string | null;
}): TenantMembership {
  const { decoded, orgMembership, userProfileSelfRole } = input;
  const mfaVerified = extractVerifiedTokenMfa(decoded);

  // 1. Server-write-only `organizations/{orgId}/memberships/{uid}` takes highest precedence for org-scoped access
  if (orgMembership && orgMembership.organizationId) {
    const memberStatus =
      orgMembership.status === "suspended" || orgMembership.status === "revoked"
        ? orgMembership.status
        : "active";
    const memberRole = String(orgMembership.role || "").trim() as AgriForteRole;
    const validOrgRole: AgriForteRole =
      AUTHORITATIVE_PRIVILEGED_ROLES.has(memberRole) || SELF_SERVICE_ROLES.has(memberRole)
        ? memberRole
        : "farmer";
    return {
      uid: decoded.uid,
      organizationId: orgMembership.organizationId,
      role: validOrgRole,
      status: memberStatus,
      mfaVerified,
    };
  }

  // 2. Verified Firebase Auth Custom Claims (set strictly by Admin SDK)
  const claimRole = String(decoded.role || "").trim() as AgriForteRole;
  const claimOrgId = String(decoded.organizationId || decoded.tenantId || "").trim();
  if (AUTHORITATIVE_PRIVILEGED_ROLES.has(claimRole)) {
    return {
      uid: decoded.uid,
      organizationId: claimOrgId || `tenant-${decoded.uid}`,
      role: claimRole,
      status: "active",
      mfaVerified,
    };
  }

  // 3. Fallback for ordinary self-registered users: strictly limited to non-privileged roles
  // Even if `users/{uid}.role` was tampered with, resolveRegistrationRole coerces any
  // privileged value down to "farmer" and isolates the user to their own personal farm org.
  const safeSelfRole = resolveRegistrationRole(userProfileSelfRole || undefined).assignedRole;
  return {
    uid: decoded.uid,
    organizationId: `farm-${decoded.uid}`,
    role: safeSelfRole,
    status: "active",
    mfaVerified,
  };
}

/**
 * Server-Side Workspace & Role Dashboard Authorization Endpoint (AF-SEC-001 + AF-SEC-002).
 * Verifies the caller's Firebase ID token, enforces staging-to-production isolation,
 * and derives role, tenant membership, and MFA status EXCLUSIVELY from verified
 * Firebase Auth token claims and server-write-only organization memberships.
 */
export const verifyWorkspaceAccess = onRequest({ cors: true }, async (req, res) => {
  if (!enforceBackendEnvironmentIsolation(req, res)) {
    return;
  }

  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const body = (req.body || {}) as {
    moduleId?: AgriForteModuleId;
    dashboardRole?: RoleDashboardId;
    action?: "read" | "write" | "approve" | "admin";
    targetOrgId?: string;
    consentActive?: boolean;
  };

  const moduleId = body.moduleId || "dashboard";
  const action = body.action || "read";
  const authHeader = String(req.headers.authorization || "");
  let membership: TenantMembership | null = null;

  if (authHeader.startsWith("Bearer ")) {
    try {
      const idToken = authHeader.slice(7).trim();
      const decoded = (await admin.auth().verifyIdToken(idToken, true)) as unknown as VerifiedIdTokenClaims;

      // Look up server-write-only membership doc for the target or claim organization
      const lookupOrgId = String(body.targetOrgId || decoded.organizationId || decoded.tenantId || "").trim();
      let orgMembership: ServerOrgMembershipRecord | null = null;
      if (lookupOrgId) {
        const memSnap = await admin
          .firestore()
          .doc(`organizations/${lookupOrgId}/memberships/${decoded.uid}`)
          .get();
        if (memSnap.exists) {
          const memData = memSnap.data() || {};
          orgMembership = {
            organizationId: lookupOrgId,
            role: typeof memData.role === "string" ? memData.role : undefined,
            status: typeof memData.status === "string" ? memData.status : undefined,
          };
        }
      }

      // Only read users/{uid} for non-privileged display/self role (buyer vs farmer), NEVER for privileges or MFA
      const userSnap = await admin.firestore().doc(`users/${decoded.uid}`).get();
      const userData = userSnap.data() || {};

      membership = resolveAuthoritativeMembership({
        decoded,
        orgMembership,
        requestedOrgId: body.targetOrgId || null,
        userProfileSelfRole: typeof userData.role === "string" ? userData.role : null,
      });
    } catch {
      res.status(401).json({ allowed: false, reason: "INVALID_AUTH_TOKEN" });
      return;
    }
  }

  const decision = authorizeModuleAccess({
    membership,
    moduleId,
    dashboardRole: body.dashboardRole,
    action,
    targetOrgId: body.targetOrgId,
    consentActive: Boolean(body.consentActive),
  });

  if (!decision.allowed) {
    res.status(membership ? 403 : 401).json(decision);
    return;
  }

  res.status(200).json({
    allowed: true,
    serverRole: membership?.role || "anonymous_public",
    organizationId: membership?.organizationId || null,
    mfaVerifiedFromToken: Boolean(membership?.mfaVerified),
  });
});
