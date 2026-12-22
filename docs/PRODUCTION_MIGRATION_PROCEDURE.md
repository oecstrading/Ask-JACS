# AgriForté V4.0 — Safe, Non-Destructive Production Migration & Cutover Procedure

**Project:** `askfordy` (`https://askfordy.web.app/`)  
**Source Branch:** `agriforte-dev` (on `https://github.com/oecstrading/Ask-JACS`)  
**Rollback Baseline Tag:** `pre-agriforte-cutover` (`01a06d4f1b8297589d66d044bc3bb3e3e075b2ae`)  
**Status:** **HOLD — DO NOT EXECUTE UNTIL EXPLICIT PROJECT-OWNER CUTOVER APPROVAL**

---

## 1. Git History Investigation: No-Common-Ancestor Between `ask-jacs/main` and `agriforte-dev`

### Root Cause Confirmed
Running `git merge-base ask-jacs/main agriforte-dev` returns **no common ancestor** because the two branches descend from separate initial Git commits:
- **`ask-jacs/main`** starts at `1163431` ("Initial commit") → `4ee7b66` ("Import AskFordy with all 67 public files verified against Firebase Hosting") → `3056d0d` → `967c4fb` → `34ffcc0`.
- **`agriforte-dev`** descends from `oecstrading/AskFordy`'s root commit `7f22afc` ("Add AskFordy index.html") → `01a06d4` (`pre-agriforte-cutover`) → `e9eab11` → ... → latest V4.0 security-remediated commit.

### Safe, Non-Destructive Git Merge Strategy (Zero Force-Push)
Never force-push over `ask-jacs/main`. When explicit owner approval is granted:
1. **Archive `ask-jacs/main` immutably:**
   ```bash
   git fetch ask-jacs main
   git tag -a archive-ask-jacs-pre-v4 ask-jacs/main -m "Archive Ask-JACS main prior to AgriForte V4 cutover"
   git push ask-jacs refs/tags/archive-ask-jacs-pre-v4
   ```
2. **Create a controlled release PR branch preserving BOTH histories:**
   ```bash
   git checkout -b release/v4-cutover agriforte-dev
   git merge --allow-unrelated-histories -s ours ask-jacs/main -m "chore(release): unify Ask-JACS main ancestry with AgriForte V4.0 while preserving full commit history"
   git push ask-jacs release/v4-cutover
   ```
3. Open a GitHub Pull Request from `release/v4-cutover` → `main` for final project-owner review and merge. Both commit graphs remain permanently auditable without overwriting any historical SHA.

---

## 2. Pre-Cutover Production Backup & Non-Destructive Data Preparation

1. **Full Production Firestore Export (Non-Destructive Snapshot):**
   ```bash
   gcloud firestore export gs://askfordy-backups/pre-v4-cutover-$(date +%Y%m%d-%H%M) --project askfordy
   ```
2. **Export Firebase Auth Users (Metadata Snapshot):**
   ```bash
   firebase auth:export auth-backup-pre-v4.json --format=JSON --project askfordy
   ```
   *(Store encrypted offline; never commit to Git.)*
3. **Audit & Migrate Privileged Roles to Authoritative Custom Claims & Server Memberships (AF-SEC-001):**
   - Because the hardened `firestore.rules` and `workspaceAuth.ts` no longer trust client-editable `users/{uid}.role` or `users/{uid}.mfaVerified` for privileged access, run a one-time Admin SDK migration script before deploying rules to production:
     1. Read all existing `users/{uid}` docs in dry-run mode and list any accounts legitimately approved for privileged roles (`ministry_admin`, `extension_officer`, `scientist`, `loan_officer`, `lender_admin`, `country_admin`, `platform_admin`).
     2. Owner manually verifies each privileged UID on an approved roster.
     3. Admin SDK sets verified Custom Claims (`admin.auth().setCustomUserClaims(uid, { role, tenantId })`) AND writes immutable `organizations/{orgId}/memberships/{uid}` (`status: 'active'`).
     4. Verify each privileged administrator has enrolled real Firebase Auth 2FA/MFA (`sign_in_second_factor` present in ID token).
     5. Existing ordinary farmer, buyer, and student profiles (`smallholder_farmer`, `commercial_farmer`, `farmer`, `student`, `buyer`) require **zero migration** and continue operating seamlessly.

---

## 3. Staged Production Cutover Sequence (Only After Explicit Owner Approval)

1. Verify all QA tests pass on the isolated QA project (`askfordy-qa-staging`, see `docs/QA_PROJECT_PROVISIONING.md`) with **zero** production data copied to QA.
2. Deploy `firestore.rules` first (`firebase deploy --only firestore:rules --project askfordy`) and verify existing farmer sign-in + profile reads/writes succeed while privilege escalation fails.
3. Deploy Cloud Functions (`firebase deploy --only functions --project askfordy`) with `GEMINI_API_KEY` secret verified and `enforceBackendEnvironmentIsolation` active.
4. Deploy Firebase Hosting (`firebase deploy --only hosting --project askfordy`) and smoke-test `https://askfordy.web.app/`.

---

## 4. Instant Rollback Procedure

If any defect is observed post-cutover:
```bash
git checkout pre-agriforte-cutover
firebase deploy --only hosting,firestore:rules,functions --project askfordy
```
To restore Firestore data if required (only if authorized):
```bash
gcloud firestore import gs://askfordy-backups/pre-v4-cutover-<TIMESTAMP> --project askfordy
```
