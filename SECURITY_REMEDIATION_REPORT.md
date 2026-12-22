# AgriForté V4.0 — Critical Security Remediation Report (AF-SEC-001 & AF-SEC-002)

**Date:** 22 December 2026  
**Branch:** `agriforte-dev` on `https://github.com/oecstrading/Ask-JACS`  
**Production Status:** **UNMODIFIED** (`https://askfordy.web.app/`, Firestore `(default)` `nam5`, and `ask-jacs/main` @ `34ffcc0d` remain untouched pending explicit owner cutover authorization).

---

## 1. AF-SEC-001 — User Profile Privilege Escalation & MFA Spoofing (**REMEDIATED & VERIFIED**)

### Root Cause Confirmed
- `firestore.rules` previously permitted clients to set `role: "ministry_admin" | "extension_officer" | "scientist"` and arbitrary unlisted fields (including `mfaVerified: true`, `tenantId`, `organizationId`) on `users/{userId}` create/update, and referenced client-editable `users/{uid}.role` in `isEncyclopediaAdmin()` / `isVerifiedContributor()`.
- `functions/src/workspaceAuth.ts` previously read `userData.role`, `userData.organizationId`, `userData.tenantId`, and `userData.mfaVerified === true` directly from client-editable `users/{uid}`.

### Code Remediations Applied
1. **`firestore.rules`:**
   - Restricted `isSelfAssignableRole(role)` strictly to public non-privileged roles: `['farmer', 'smallholder_farmer', 'commercial_farmer', 'student', 'buyer']`.
   - Enforced explicit key allowlists (`allowedUserCreateKeys`, `allowedUserUpdateChangedKeys`) on `users/{userId}` so clients can **never** write `mfaVerified`, `tenantId`, `organizationId`, `institutionId`, `status`, `permissions`, `customClaims`, `aiUsage`, or upgrade `subscription`.
   - Replaced client-profile privilege checks with authoritative Firebase Auth Custom Claims (`authClaimRole()`, `authClaimTenantId()`), cryptographic ID token MFA evidence (`hasVerifiedTokenMfa()` checking `request.auth.token.firebase.sign_in_second_factor`), and server-write-only organization memberships (`organizations/{orgId}/memberships/{uid}` with `allow write: if false`).
   - Hardened `encyclopedia/{entryId}`, `supermarketCatalog/{productId}`, `farms/{farmId}/verifications/{verId}`, and `tenants/{tenantId}/{subcol}/{docId}`.
2. **`functions/src/workspaceAuth.ts`, `functions/src/auth.ts`, `functions/src/supermarketCatalog.ts`:**
   - Added `extractVerifiedTokenMfa(decoded)` deriving MFA **exclusively** from `decoded.firebase.sign_in_second_factor` (never `userData.mfaVerified`).
   - Added `resolveAuthoritativeMembership(...)` deriving privileged roles and tenant memberships **exclusively** from server-write-only `organizations/{orgId}/memberships/{uid}` and verified Auth Custom Claims (with `verifyIdToken(token, true)` revocation checking), coercing any tampered `users/{uid}.role` down to non-privileged `farmer` isolated to `farm-{uid}`.
   - Restricted `discoverSupermarketProducts` catalog writes to server-verified admin/extension claims.
3. **`public/js/firebase-service.js`:**
   - Preserved legitimate public farmer/buyer/student registration (`ensureUserProfile`, `updateUserProfile`) while sanitizing any institutional role request into non-privileged informational `requestedRole`.

### Verification Evidence (`16/16` Real Firebase Rules Emulator + Backend Unit Tests)
- Executed real Firestore Emulator via `npx firebase-tools@13.35.1 emulators:exec --only firestore --project demo-askfordy-rules-test "node scripts/test-firestore-rules-emulator.mjs"`:
  - `✔ [1–3]` Legitimate farmer onboarding, safe profile updates (`parish`, `visionFirstEnabled`, `accessibility`, `commercial_farmer`), and own farm/crop-cycle creation **ALLOWED**.
  - `✔ [4–10]` Client create/update attempts for `role: 'ministry_admin'`, `'extension_officer'`, `mfaVerified: true`, `tenantId: 'laborie-demo'`, `organizationId`, and `subscription.plan: 'pro'` **DENIED (`PERMISSION_DENIED`)**.
  - `✔ [11–13]` Client writes to `organizations/laborie-demo/memberships/{uid}`, `encyclopedia`, `supermarketCatalog`, and cross-tenant reads of Laborie CU snapshots/loans **DENIED**.
  - `✔ [14–15]` `ministry_admin` claim **without** token `sign_in_second_factor` **DENIED**; same claim **with** cryptographic token MFA **ALLOWED**.
  - `✔ [16]` Server-seeded Laborie `loan_officer` + token MFA reads own org **ALLOWED**, other Credit Union org **DENIED**.
- Executed `npm --prefix functions test`: **Test #37 PASS** (tampered `users/{uid}` ignored; token MFA & server memberships/claims enforced).

---

## 2. AF-SEC-002 — Staging Backend Isolation (**REMEDIATED & VERIFIED**)

### Root Cause Confirmed
- `public/js/firebase-config.js` unconditionally exported production project `askfordy`, allowing the staging preview (`https://askfordy--agriforte-staging-lxnac1a5.web.app/`) to initialize Firebase SDK against production Auth/Firestore.
- The uploaded CI service account (`firebase projects:list`) has access only to project `askfordy` and cannot create a new GCP billing project automatically.

### Dual-Layer Isolation Architecture Implemented
1. **Frontend Environment-Specific Config & Hard Guard (`public/js/firebase-config.js`, `public/js/firebase-service.js`, `public/js/api-service.js`):**
   - `resolveFirebaseRuntimeConfig()` restricts production project `askfordy` **exclusively** to exact production hostnames (`askfordy.web.app`, `askfordy.firebaseapp.com`).
   - `assertNonProductionCannotTargetProd()` throws `STAGING_TO_PRODUCTION_BLOCKED` if any staging, QA, or localhost environment attempts to target `projectId: "askfordy"`.
   - Staging previews without a dedicated provisioned QA project (`askfordy-qa-staging` in `FIREBASE_ENV_CONFIGS.qa`) run in **`staging_sandbox_isolated`** mode: `initFirebase()` skips Firebase SDK initialization entirely (zero production Auth/Firestore/Storage traffic) and `api-service.js` blocks cloud endpoint calls with `staging_backend_isolated`.
2. **Server-Side Cloud Function Isolation Guard (`functions/src/environmentIsolation.ts`):**
   - Wired `enforceBackendEnvironmentIsolation(req, res)` into all 6 HTTP Cloud Functions (`askFordy`, `verifyWorkspaceAccess`, `createCheckoutSession`, `paymentWebhook`, `redeemVoucher`, `discoverSupermarketProducts`).
   - Any request arriving at production project `askfordy` from a Firebase Hosting preview channel (`*--*.web.app`, `*--*.firebaseapp.com`) or non-production `X-AgriForte-Env` header is immediately rejected with `HTTP 403 STAGING_ORIGIN_BLOCKED_ON_PRODUCTION_BACKEND`.
3. **Separate QA Project Blueprint (`.firebaserc`, `docs/QA_PROJECT_PROVISIONING.md`):**
   - Added `"qa": "askfordy-qa-staging"` alias to `.firebaserc` and documented exact provisioning steps (zero real customer data copied).

### Verification Evidence
- Executed `node scripts/test-staging-isolation.mjs`: **7/7 PASSED** (staging preview resolves to `staging_sandbox_isolated` with `firebaseConfig: null`; passing `askfordy` on staging throws `STAGING_TO_PRODUCTION_BLOCKED`; separate `askfordy-qa-staging` and local `demo-askfordy-qa` emulator resolve cleanly).
- Executed `npm --prefix functions test`: **Test #38 PASS** (`evaluateBackendEnvironmentIsolation` blocks preview origins and staging headers on production `askfordy`).

---

## 3. Additional Release Controls Completed

1. **Git No-Common-Ancestor Investigation & Safe Migration Procedure (`docs/PRODUCTION_MIGRATION_PROCEDURE.md`):**
   - Confirmed `ask-jacs/main` (root `1163431` → snapshot import `4ee7b66` → `34ffcc0`) and `agriforte-dev` (root `7f22afc` → `01a06d4` `pre-agriforte-cutover`) are unrelated git roots.
   - Documented non-destructive merge strategy (`archive-ask-jacs-pre-v4` tag + `release/v4-cutover` using `git merge --allow-unrelated-histories -s ours ask-jacs/main` — zero force-push), Firestore backup export, Admin SDK Custom Claims migration, and instant rollback.
2. **Strict Separation of Simulated/Estimated vs. Operationally Verified Features (`public/js/agriforte-v4-workspaces-ui.js`):**
   - Reclassified `CLM-05` (modeled `<=10 min` onboarding estimate & supplied OCR text) and added `CLM-11` (estimated `1,537`-tenant SaaS economics) strictly as **`"Demonstration only"`**, kept `CLM-07` (mocked payment gateways) as **`"Implemented but awaiting external integration"`**, and registered `CLM-12` (AF-SEC-001 & AF-SEC-002 controls) as **`"Operational and verified"`**.
3. **Complete Automated Test Matrix (All Exit 0):**
   - `node scripts/test-firestore-rules-emulator.mjs` (Firebase Firestore Rules Emulator): **16/16 PASS**
   - `node scripts/test-staging-isolation.mjs` (AF-SEC-002 negative tests): **7/7 PASS**
   - `npm --prefix functions test` (TypeScript compile + server unit suite): **38/38 PASS (0 failed)**
   - `node scripts/reconcile-50-farms.mjs`: **PASS** (`50/50` balanced)
   - `node scripts/reconcile-greenblue-50.mjs`: **PASS** (`50/50` Green+Blue balanced, `9/9` personas)
   - `node scripts/reconcile-v4-commercial.mjs`: **PASS** (`9/9` E2E scenarios, `50/50` support Qs)
   - `node test.cjs`: **PASS**
