import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import {
  AgriForteModuleId,
  AgriForteRole,
  RoleDashboardId,
  authorizeModuleAccess,
  resolveRegistrationRole,
} from "./agriforteCore";

/**
 * Server-Side Workspace & Role Dashboard Authorization Endpoint (UI Acceptance Req #4).
 * Verifies the caller's Firebase ID token and reads their server-controlled role & tenant
 * directly from Firestore `users/{uid}` (never trusting client-asserted roles).
 */
export const verifyWorkspaceAccess = onRequest({ cors: true }, async (req, res) => {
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
  let membership = null;

  if (authHeader.startsWith("Bearer ")) {
    try {
      const idToken = authHeader.slice(7).trim();
      const decoded = await admin.auth().verifyIdToken(idToken);
      const userSnap = await admin.firestore().doc(`users/${decoded.uid}`).get();
      const userData = userSnap.data() || {};
      const serverRole = (userData.role ||
        decoded.role ||
        resolveRegistrationRole(undefined).assignedRole) as AgriForteRole;
      membership = {
        uid: decoded.uid,
        organizationId: String(userData.organizationId || userData.tenantId || `farm-${decoded.uid}`),
        role: serverRole,
        status: (userData.status === "suspended" || userData.status === "revoked"
          ? userData.status
          : "active") as "active" | "suspended" | "revoked",
        mfaVerified: Boolean(decoded.firebase?.sign_in_second_factor || userData.mfaVerified === true),
      };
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
  });
});
