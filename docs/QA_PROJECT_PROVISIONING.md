# AgriForté V4.0 — Isolated Firebase QA Project Provisioning Guide (AF-SEC-002)

**Security Requirement:** Staging and QA environments must **never** read from, authenticate against, or write to production Firebase project `askfordy`.

---

## 1. Current Verified Isolation Architecture (Active Immediately)

Until a separate GCP/Firebase QA project (`askfordy-qa-staging`) is created in the project owner's Google Cloud Console, AgriForté enforces **two layers of hard isolation**:

1. **Client Runtime Guard (`public/js/firebase-config.js`, `public/js/firebase-service.js`, `public/js/api-service.js`):**
   - `resolveFirebaseRuntimeConfig()` allows `projectId: "askfordy"` **ONLY** on exact production hostnames (`askfordy.web.app`, `askfordy.firebaseapp.com`).
   - On staging preview hosts (`https://askfordy--agriforte-staging-*.web.app`), localhost, or QA domains, `projectId === "askfordy"` is strictly blocked (`STAGING_TO_PRODUCTION_BLOCKED`).
   - Without a provisioned non-production QA project in `FIREBASE_ENV_CONFIGS.qa`, staging runs in **`staging_sandbox_isolated`** mode: zero Firebase SDK initialization, zero production Firestore listeners/writes, zero production Auth calls, and zero production Cloud Function requests.
2. **Server-Side Cloud Function Guard (`functions/src/environmentIsolation.ts`):**
   - Every HTTP Cloud Function (`askFordy`, `verifyWorkspaceAccess`, `createCheckoutSession`, `paymentWebhook`, `redeemVoucher`, `discoverSupermarketProducts`) rejects requests originating from Firebase Hosting preview channels (`*--*.web.app`, `*--*.firebaseapp.com`) or carrying non-production `X-AgriForte-Env` headers when executing inside production project `askfordy` (`HTTP 403 STAGING_ORIGIN_BLOCKED_ON_PRODUCTION_BACKEND`).

---

## 2. Provisioning the Dedicated QA Firebase Project (`askfordy-qa-staging`)

Because the current CI service account is scoped exclusively to project `askfordy`, the project owner provisions the separate QA project once:

1. **Create Isolated Project (Zero Production Data Copied):**
   ```bash
   firebase projects:create askfordy-qa-staging --display-name "AgriForte QA Staging"
   ```
2. **Enable Isolated Services in Firebase Console (`askfordy-qa-staging`):**
   - Enable **Authentication** (Email/Password, Google Sign-In, and SMS/TOTP Multi-Factor Authentication).
   - Create a fresh **Cloud Firestore** database (empty; seed ONLY fictional test data).
   - Enable **Cloud Storage** and upgrade project to **Blaze** for isolated Cloud Functions.
3. **Register Web App & Populate `FIREBASE_ENV_CONFIGS.qa`:**
   - Copy the QA Web App SDK config (with `projectId: "askfordy-qa-staging"`) into `FIREBASE_ENV_CONFIGS.qa` in `public/js/firebase-config.js`.
4. **Deploy Rules, Functions & Hosting Strictly to QA Alias (`qa` in `.firebaserc`):**
   ```bash
   firebase use qa
   firebase functions:secrets:set GEMINI_API_KEY
   firebase deploy --only firestore:rules,functions,hosting
   ```
5. **Seed Fictional QA Data Only:**
   - Never run `gcloud firestore export/import` from `askfordy` into `askfordy-qa-staging`. Use only fictional test datasets (`Laborie Demo`, `Saint Lucia 50-Enterprise Fictional Pilot`).
