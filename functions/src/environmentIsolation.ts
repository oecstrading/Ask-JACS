import type { Request, Response } from "express";

/**
 * AF-SEC-002: Server-Side Environment Isolation Guard.
 * Ensures that staging preview channels (`https://askfordy--*.web.app`,
 * `https://askfordy--*.firebaseapp.com`) or QA/staging request headers
 * can NEVER read/write or mutate the production `askfordy` backend.
 */
export const PRODUCTION_FIREBASE_PROJECT_ID = "askfordy";

export interface BackendIsolationCheckInput {
  runtimeProjectId: string;
  origin?: string;
  referer?: string;
  envHeader?: string;
  isEmulator?: boolean;
}

export interface BackendIsolationDecision {
  allowed: boolean;
  code?: string;
  reason?: string;
}

function isStagingPreviewUrl(rawUrl: string): boolean {
  const value = String(rawUrl || "").trim().toLowerCase();
  if (!value) return false;
  try {
    const parsed = new URL(value);
    const host = parsed.hostname;
    // Firebase Hosting preview channel pattern: <site>--<channel>-<hash>.web.app / .firebaseapp.com
    if (host.includes("--") && (host.endsWith(".web.app") || host.endsWith(".firebaseapp.com"))) {
      return true;
    }
    if (host.includes("staging") || host.includes("qa") || host === "gfp-oecs.web.app" || host === "gfp-oecs.firebaseapp.com") {
      return true;
    }
    return false;
  } catch {
    return value.includes("--agriforte-staging") || value.includes("--staging") || value.includes("gfp-oecs.web.app");
  }
}

export function evaluateBackendEnvironmentIsolation(
  input: BackendIsolationCheckInput
): BackendIsolationDecision {
  if (input.isEmulator) {
    return { allowed: true };
  }

  const runtimeProject = String(input.runtimeProjectId || "").trim().toLowerCase();
  const isProdProject = runtimeProject === PRODUCTION_FIREBASE_PROJECT_ID;
  if (!isProdProject) {
    return { allowed: true };
  }

  const envHeader = String(input.envHeader || "").trim().toLowerCase();
  if (["staging", "staging_sandbox_isolated", "qa", "qa_project", "emulator"].includes(envHeader)) {
    return {
      allowed: false,
      code: "STAGING_ORIGIN_BLOCKED_ON_PRODUCTION_BACKEND",
      reason: `Request declared non-production environment (${envHeader}) against production project ${PRODUCTION_FIREBASE_PROJECT_ID}.`,
    };
  }

  if (isStagingPreviewUrl(input.origin || "") || isStagingPreviewUrl(input.referer || "")) {
    return {
      allowed: false,
      code: "STAGING_ORIGIN_BLOCKED_ON_PRODUCTION_BACKEND",
      reason: `Staging preview origin cannot mutate or invoke production backend (${PRODUCTION_FIREBASE_PROJECT_ID}).`,
    };
  }

  return { allowed: true };
}

export function enforceBackendEnvironmentIsolation(req: Request, res: Response): boolean {
  const runtimeProjectId =
    process.env.GCLOUD_PROJECT ||
    process.env.GCP_PROJECT ||
    (() => {
      try {
        const cfg = JSON.parse(process.env.FIREBASE_CONFIG || "{}");
        return String(cfg.projectId || "");
      } catch {
        return "";
      }
    })();

  const isEmulator =
    process.env.FUNCTIONS_EMULATOR === "true" ||
    Boolean(process.env.FIRESTORE_EMULATOR_HOST);

  const decision = evaluateBackendEnvironmentIsolation({
    runtimeProjectId,
    origin: String(req.headers.origin || ""),
    referer: String(req.headers.referer || ""),
    envHeader: String(req.headers["x-agriforte-env"] || ""),
    isEmulator,
  });

  if (!decision.allowed) {
    res.status(403).json({
      error: {
        code: decision.code || "STAGING_ORIGIN_BLOCKED_ON_PRODUCTION_BACKEND",
        message: decision.reason || "Staging requests are blocked on the production backend.",
      },
    });
    return false;
  }

  return true;
}
