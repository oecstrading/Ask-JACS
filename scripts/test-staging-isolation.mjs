#!/usr/bin/env node
// ============================================================================
// AGRIFORTÉ V4.0 — AF-SEC-002 NEGATIVE STAGING ISOLATION TEST SUITE
// Proves that staging preview hosts and local environments NEVER select or
// connect to production Firebase project `askfordy`, and that api-service
// refuses to invoke production endpoints from isolated staging sandboxes.
// ============================================================================

import assert from "node:assert/strict";
import {
  PRODUCTION_PROJECT_ID,
  detectRuntimeEnvironment,
  resolveFirebaseRuntimeConfig,
  assertNonProductionCannotTargetProd,
} from "../public/js/firebase-config.js";

// 1. Staging preview channel MUST NOT target production project `askfordy`
const stagingRuntime = resolveFirebaseRuntimeConfig({
  hostname: "askfordy--agriforte-staging-lxnac1a5.web.app",
  search: "",
});
assert.equal(stagingRuntime.environment, "staging_sandbox_isolated");
assert.equal(stagingRuntime.configured, false);
assert.equal(stagingRuntime.isolatedFromProduction, true);
assert.equal(stagingRuntime.allowCloudFunctions, false);
assert.equal(stagingRuntime.firebaseConfig, null);

// 2. New GFP Hosting site (gfp-oecs.web.app) & any preview channel are strictly isolated from legacy prod askfordy
const gfpSiteRuntime = resolveFirebaseRuntimeConfig({
  hostname: "gfp-oecs.web.app",
  search: "?view=mobile",
});
assert.equal(gfpSiteRuntime.environment, "staging_sandbox_isolated");
assert.equal(gfpSiteRuntime.isolatedFromProduction, true);
assert.equal(gfpSiteRuntime.firebaseConfig, null);

const otherPreview = resolveFirebaseRuntimeConfig({
  hostname: "askfordy--pr-42-abc123.web.app",
  search: "",
});
assert.equal(otherPreview.isolatedFromProduction, true);
assert.equal(otherPreview.firebaseConfig, null);

// 3. Negative test: Explicitly attempting to pass production `askfordy` on staging MUST THROW
assert.throws(
  () =>
    resolveFirebaseRuntimeConfig({
      hostname: "askfordy--agriforte-staging-lxnac1a5.web.app",
      qaConfigOverride: {
        apiKey: "AIzaSyFakeProdAttemptKey",
        projectId: PRODUCTION_PROJECT_ID,
      },
    }),
  /STAGING_TO_PRODUCTION_BLOCKED/
);

assert.throws(
  () => assertNonProductionCannotTargetProd("staging", { projectId: "askfordy" }),
  /STAGING_TO_PRODUCTION_BLOCKED/
);
assert.throws(
  () => assertNonProductionCannotTargetProd("qa_project", { projectId: "askfordy" }),
  /STAGING_TO_PRODUCTION_BLOCKED/
);
assert.throws(
  () => assertNonProductionCannotTargetProd("emulator", { projectId: "askfordy" }),
  /STAGING_TO_PRODUCTION_BLOCKED/
);

// 4. Separate QA Firebase project (non-production projectId) is cleanly accepted on staging
const qaRuntime = resolveFirebaseRuntimeConfig({
  hostname: "askfordy--agriforte-staging-lxnac1a5.web.app",
  qaConfigOverride: {
    apiKey: "AIzaSyIsolatedQaWebKey123",
    authDomain: "askfordy-qa-staging.firebaseapp.com",
    projectId: "askfordy-qa-staging",
  },
});
assert.equal(qaRuntime.environment, "qa_project");
assert.equal(qaRuntime.configured, true);
assert.equal(qaRuntime.isolatedFromProduction, true);
assert.equal(qaRuntime.firebaseConfig.projectId, "askfordy-qa-staging");
assert.equal(qaRuntime.functionsBaseUrl, "https://us-central1-askfordy-qa-staging.cloudfunctions.net");

// 5. Localhost with ?emulator=1 uses demo-askfordy-qa emulator, NEVER production askfordy
const emuRuntime = resolveFirebaseRuntimeConfig({
  hostname: "127.0.0.1",
  search: "?emulator=1",
});
assert.equal(emuRuntime.environment, "emulator");
assert.equal(emuRuntime.useEmulators, true);
assert.equal(emuRuntime.isolatedFromProduction, true);
assert.notEqual(emuRuntime.firebaseConfig.projectId, PRODUCTION_PROJECT_ID);

// 6. Localhost without ?emulator=1 stays in local isolated sandbox (NEVER hits prod askfordy)
const localPlain = resolveFirebaseRuntimeConfig({
  hostname: "localhost",
  search: "",
});
assert.equal(localPlain.isolatedFromProduction, true);
assert.equal(localPlain.configured, false);
assert.equal(localPlain.firebaseConfig, null);

// 7. ONLY exact production hostnames resolve to production project `askfordy`
assert.equal(detectRuntimeEnvironment("askfordy.web.app"), "production");
assert.equal(detectRuntimeEnvironment("askfordy.firebaseapp.com"), "production");
const prodRuntime = resolveFirebaseRuntimeConfig({ hostname: "askfordy.web.app" });
assert.equal(prodRuntime.environment, "production");
assert.equal(prodRuntime.firebaseConfig.projectId, "askfordy");

console.log("STAGING ISOLATION NEGATIVE TESTS PASSED: 7/7 isolation invariants verified (staging cannot target production askfordy).");
