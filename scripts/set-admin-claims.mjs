#!/usr/bin/env node
/**
 * GFP-Grow, Finance Prosper — Server-Side Authoritative Admin Custom-Claims & Org Membership Bootstrapper (AF-SEC-001 · OG3/OG6)
 * Powered by The OECS AI Institute
 *
 * Usage:
 *   GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account.json \
 *     node scripts/set-admin-claims.mjs --uid <FIREBASE_UID> --role country_admin --tenant slu-ministry [--dry-run]
 *
 * Allowed privileged roles:
 *   platform_admin | country_admin | ministry_admin | lender_admin | loan_officer | extension_officer | fisheries_officer | verifier | auditor
 */

import process from "node:process";

const ALLOWED_ROLES = new Set([
  "platform_admin",
  "country_admin",
  "ministry_admin",
  "lender_admin",
  "loan_officer",
  "extension_officer",
  "fisheries_officer",
  "verifier",
  "auditor",
]);

function parseArgs(argv) {
  const out = { uid: "", role: "", tenant: "slu-national", dryRun: false };
  for (let i = 2; i < argv.length; i += 1) {
    if (argv[i] === "--uid") out.uid = argv[++i] || "";
    else if (argv[i] === "--role") out.role = argv[++i] || "";
    else if (argv[i] === "--tenant") out.tenant = argv[++i] || "slu-national";
    else if (argv[i] === "--dry-run") out.dryRun = true;
  }
  return out;
}

async function main() {
  const args = parseArgs(process.argv);
  if (!args.uid || !args.role) {
    console.error("Usage: node scripts/set-admin-claims.mjs --uid <UID> --role <ROLE> --tenant <TENANT_ID> [--dry-run]");
    process.exit(1);
  }
  if (!ALLOWED_ROLES.has(args.role)) {
    console.error(`Invalid role '${args.role}'. Allowed: ${[...ALLOWED_ROLES].join(", ")}`);
    process.exit(1);
  }

  const claimsPayload = {
    role: args.role,
    tenantId: args.tenant,
    mfaRequired: true,
    assignedAt: new Date().toISOString(),
  };

  if (args.dryRun) {
    console.log("DRY-RUN OK — Would assign authoritative Firebase Auth Custom Claims & orgMembership:", {
      uid: args.uid,
      claims: claimsPayload,
      firestoreDoc: `orgMemberships/${args.uid}`,
    });
    return;
  }

  const { createRequire } = await import("node:module");
  const require = createRequire(import.meta.url);
  const admin = require("../functions/node_modules/firebase-admin");

  if (!admin.apps.length) {
    admin.initializeApp();
  }

  await admin.auth().setCustomUserClaims(args.uid, claimsPayload);
  await admin.firestore().collection("orgMemberships").doc(args.uid).set(
    {
      uid: args.uid,
      organizationId: args.tenant,
      role: args.role,
      status: "active",
      mfaRequired: true,
      updatedAt: admin.firestore.FieldValue.serverTimestamp(),
    },
    { merge: true }
  );

  console.log(`✅ Assigned authoritative role '${args.role}' (tenant: ${args.tenant}) to UID ${args.uid}. User must sign out and sign in with MFA to activate token claims.`);
}

main().catch((err) => {
  console.error("Failed to assign custom claims:", err.message || err);
  process.exit(1);
});
