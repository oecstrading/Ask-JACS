/**
 * AgriForté Environment-Specific Firebase Configuration (AF-SEC-002 Remediation).
 *
 * SECURITY INVARIANT:
 * - Production project `askfordy` is ONLY selectable on exact production hostnames
 *   (`askfordy.web.app` / `askfordy.firebaseapp.com`).
 * - Staging previews (`askfordy--*.web.app`, `*staging*`, `*qa*`) and localhost
 *   MUST NEVER connect to, read from, or write to production project `askfordy`.
 * - Until a separate QA Firebase project (`askfordy-qa-staging`) is provisioned and
 *   populated in `FIREBASE_ENV_CONFIGS.qa` (or `window.__AGRIFORTE_QA_FIREBASE_CONFIG__`),
 *   staging previews run in strict `staging_sandbox_isolated` mode (zero cloud calls to `askfordy`).
 */

export const PRODUCTION_PROJECT_ID = "askfordy";

export const PRODUCTION_HOSTNAMES = Object.freeze([
  "askfordy.web.app",
  "askfordy.firebaseapp.com",
]);

export const FIREBASE_ENV_CONFIGS = {
  production: {
    apiKey: "AIzaSyA5SPKRoNvqC1F8O51oPL6eeXDROhjN-Hc",
    authDomain: "askfordy.firebaseapp.com",
    projectId: "askfordy",
    storageBucket: "askfordy.firebasestorage.app",
    messagingSenderId: "511100188350",
    appId: "1:511100188350:web:5384af4c79161271e650ef",
  },
  // Populate with the dedicated isolated QA Firebase project web config once provisioned
  // (see docs/QA_PROJECT_PROVISIONING.md). Must NEVER share projectId "askfordy".
  qa: {
    apiKey: "REPLACE_WITH_QA_API_KEY",
    authDomain: "askfordy-qa-staging.firebaseapp.com",
    projectId: "askfordy-qa-staging",
    storageBucket: "askfordy-qa-staging.firebasestorage.app",
    messagingSenderId: "REPLACE_WITH_QA_SENDER_ID",
    appId: "REPLACE_WITH_QA_APP_ID",
  },
  emulator: {
    apiKey: "demo-agriforte-emulator-key",
    authDomain: "localhost",
    projectId: "demo-askfordy-qa",
    storageBucket: "demo-askfordy-qa.appspot.com",
    messagingSenderId: "000000000000",
    appId: "1:000000000000:web:emulatorqa",
  },
};

export function detectRuntimeEnvironment(hostnameInput, searchInput = "") {
  const hostname = String(
    hostnameInput ?? (typeof window !== "undefined" ? window.location.hostname : "")
  )
    .trim()
    .toLowerCase();
  const search = String(
    searchInput ?? (typeof window !== "undefined" ? window.location.search : "")
  );
  const params = new URLSearchParams(search);

  if (hostname === "localhost" || hostname === "127.0.0.1") {
    return params.get("emulator") === "1" ? "emulator" : "local_sandbox_isolated";
  }

  // Exact production hostnames ONLY
  if (PRODUCTION_HOSTNAMES.includes(hostname)) {
    return "production";
  }

  // Firebase Hosting preview channels (<site>--<channel>-<hash>.web.app) or QA hosts
  if (
    hostname.includes("--") ||
    hostname.includes("staging") ||
    hostname.includes("qa") ||
    hostname.endsWith(".web.app") ||
    hostname.endsWith(".firebaseapp.com")
  ) {
    return "staging";
  }

  return "staging_sandbox_isolated";
}

export function isValidFirebaseWebConfig(cfg) {
  return Boolean(
    cfg &&
      typeof cfg.apiKey === "string" &&
      cfg.apiKey.length > 0 &&
      !cfg.apiKey.startsWith("REPLACE_WITH_") &&
      typeof cfg.projectId === "string" &&
      cfg.projectId.length > 0 &&
      !cfg.projectId.startsWith("your-askfordy-")
  );
}

/**
 * Hard security guard: Non-production environments MUST NEVER target production `askfordy`.
 */
export function assertNonProductionCannotTargetProd(envName, cfg) {
  if (envName !== "production" && cfg && String(cfg.projectId || "").toLowerCase() === PRODUCTION_PROJECT_ID) {
    throw new Error(
      `STAGING_TO_PRODUCTION_BLOCKED: Environment "${envName}" is forbidden from connecting to production Firebase project "${PRODUCTION_PROJECT_ID}".`
    );
  }
}

export function resolveFirebaseRuntimeConfig({
  hostname,
  search,
  qaConfigOverride,
} = {}) {
  const env = detectRuntimeEnvironment(hostname, search);

  if (env === "production") {
    return {
      environment: "production",
      configured: isValidFirebaseWebConfig(FIREBASE_ENV_CONFIGS.production),
      isolatedFromProduction: false,
      useEmulators: false,
      allowCloudFunctions: true,
      functionsBaseUrl: "",
      firebaseConfig: FIREBASE_ENV_CONFIGS.production,
    };
  }

  if (env === "emulator") {
    assertNonProductionCannotTargetProd(env, FIREBASE_ENV_CONFIGS.emulator);
    return {
      environment: "emulator",
      configured: true,
      isolatedFromProduction: true,
      useEmulators: true,
      allowCloudFunctions: true,
      functionsBaseUrl: "http://127.0.0.1:5001/demo-askfordy-qa/us-central1",
      firebaseConfig: FIREBASE_ENV_CONFIGS.emulator,
    };
  }

  // Staging / QA / local non-emulator host: check for an isolated non-production QA Firebase project
  const runtimeQa =
    qaConfigOverride ||
    (typeof window !== "undefined" ? window.__AGRIFORTE_QA_FIREBASE_CONFIG__ : null) ||
    FIREBASE_ENV_CONFIGS.qa;

  if (isValidFirebaseWebConfig(runtimeQa)) {
    assertNonProductionCannotTargetProd(env, runtimeQa);
    return {
      environment: "qa_project",
      configured: true,
      isolatedFromProduction: true,
      useEmulators: false,
      allowCloudFunctions: true,
      functionsBaseUrl: `https://us-central1-${runtimeQa.projectId}.cloudfunctions.net`,
      firebaseConfig: runtimeQa,
    };
  }

  // Default for staging previews without a provisioned QA project:
  // 100% isolated sandbox mode — ZERO Firebase SDK initialization against production `askfordy`!
  return {
    environment: "staging_sandbox_isolated",
    configured: false,
    isolatedFromProduction: true,
    useEmulators: false,
    allowCloudFunctions: false,
    functionsBaseUrl: "",
    firebaseConfig: null,
  };
}

// Backwards-compatible named exports resolved safely for the current runtime host
const _initialRuntime = resolveFirebaseRuntimeConfig();
export const firebaseConfig = _initialRuntime.firebaseConfig;
export const FUNCTIONS_BASE_URL = _initialRuntime.functionsBaseUrl;

export function isFirebaseConfigured(cfg) {
  if (cfg !== undefined) {
    const env = detectRuntimeEnvironment();
    if (env !== "production" && cfg && String(cfg.projectId || "").toLowerCase() === PRODUCTION_PROJECT_ID) {
      return false;
    }
    return isValidFirebaseWebConfig(cfg);
  }
  return resolveFirebaseRuntimeConfig().configured;
}

export function shouldUseEmulators() {
  return resolveFirebaseRuntimeConfig().useEmulators;
}
