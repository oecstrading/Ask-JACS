#!/usr/bin/env bash
# GFP-Grow, Finance Prosper — One-Command Isolated Firebase Blaze Backend Provisioner (v4.5.0 · OG1/OG3)
# Powered by The OECS AI Institute · The OECS Trading & Investment Company LLC
# Usage:
#   ./scripts/provision-gfp-backend.sh --project <FIREBASE_QA_OR_PROD_PROJECT_ID> [--allow-production-cutover]

set -euo pipefail

PROJECT_ID=""
ALLOW_PROD="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --project)
      PROJECT_ID="$2"
      shift 2
      ;;
    --allow-production-cutover)
      ALLOW_PROD="true"
      shift
      ;;
    *)
      echo "Unknown option: $1"
      exit 1
      ;;
  esac
done

if [[ -z "$PROJECT_ID" ]]; then
  echo "ERROR: --project <FIREBASE_PROJECT_ID> is required."
  echo "Example (Dedicated QA Project): ./scripts/provision-gfp-backend.sh --project gfp-oecs-qa"
  exit 1
fi

# AF-SEC-002 Protection: Never accidentally deploy to legacy askfordy production without explicit cutover flag
if [[ "$PROJECT_ID" == "askfordy" && "$ALLOW_PROD" != "true" ]]; then
  echo "BLOCKED (AF-SEC-002): Refusing to mutate legacy production project 'askfordy' without --allow-production-cutover."
  exit 1
fi

echo "==> 1. Running all local automated tests before backend deployment..."
node test.cjs
node scripts/test-staging-isolation.mjs
node scripts/verify-links.mjs
npm --prefix functions test

echo "==> 2. Verifying GEMINI_API_KEY secret on project '$PROJECT_ID'..."
if ! npx firebase-tools functions:secrets:access GEMINI_API_KEY --project "$PROJECT_ID" >/dev/null 2>&1; then
  echo "GEMINI_API_KEY secret not found on '$PROJECT_ID'. Setting it interactively now..."
  npx firebase-tools functions:secrets:set GEMINI_API_KEY --project "$PROJECT_ID"
fi

echo "==> 3. Deploying Firestore Rules & Indexes to '$PROJECT_ID'..."
npx firebase-tools deploy --only firestore:rules,firestore:indexes --project "$PROJECT_ID" --non-interactive

echo "==> 4. Building & Deploying Cloud Functions (askJacs, RBAC, Monetization, IoT Bridge, Market Price Feed)..."
npx firebase-tools deploy --only functions --project "$PROJECT_ID" --non-interactive

echo "==> 5. Deploying GFP Hosting Target..."
npx firebase-tools deploy --only hosting:gfp --project "$PROJECT_ID" --non-interactive

echo "✅ GFP Backend Provisioning COMPLETE for project: $PROJECT_ID"
echo "Next step: Run 'node scripts/set-admin-claims.mjs --uid <ADMIN_UID> --role country_admin --tenant slu-ministry' to bootstrap MFA admin claims."
