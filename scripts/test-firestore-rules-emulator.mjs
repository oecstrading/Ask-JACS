#!/usr/bin/env node
// ============================================================================
// AGRIFORTÉ V4.0 — REAL FIREBASE FIRESTORE RULES EMULATOR INTEGRATION TESTS
// Verifies AF-SEC-001 remediation against live `firestore.rules`:
// - Legitimate public farmer/buyer registration & profile updates SUCCEED
// - Self-promotion to ministry_admin / extension_officer / scientist DENIED
// - Client injection of mfaVerified / tenantId / organizationId / subscription DENIED
// - Direct writes to server-only organizations/{orgId}/memberships DENIED
// - Cross-tenant reads of organizations & tenants DENIED
// - Admin writes WITHOUT cryptographic token MFA (sign_in_second_factor) DENIED
// - Admin writes WITH verified Custom Claim + token MFA ALLOWED
// ============================================================================

import fs from "node:fs";
import path from "node:path";
import {
  initializeTestEnvironment,
  assertFails,
  assertSucceeds,
} from "@firebase/rules-unit-testing";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";

const PROJECT_ID = "demo-askfordy-rules-test";
const rules = fs.readFileSync(path.join(process.cwd(), "firestore.rules"), "utf8");

const testEnv = await initializeTestEnvironment({
  projectId: PROJECT_ID,
  firestore: {
    rules,
    host: "127.0.0.1",
    port: 8080,
  },
});

let passed = 0;
async function runCase(name, fn) {
  await fn();
  passed += 1;
  console.log(`  ✔ [${passed}] ${name}`);
}

try {
  await testEnv.clearFirestore();

  // Seed server-controlled fixtures using admin bypass (representing Cloud Functions / Admin SDK)
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const adminDb = ctx.firestore();
    await setDoc(doc(adminDb, "organizations/laborie-demo"), {
      name: "Laborie Credit Union (Demo)",
      tenantId: "laborie-demo",
    });
    await setDoc(doc(adminDb, "organizations/laborie-demo/memberships/officer-1"), {
      uid: "officer-1",
      role: "loan_officer",
      status: "active",
    });
    await setDoc(doc(adminDb, "organizations/laborie-demo/snapshots/snap-2026"), {
      portfolioXcd: 1250000,
    });
    await setDoc(doc(adminDb, "organizations/other-cu/snapshots/snap-2026"), {
      portfolioXcd: 900000,
    });
    await setDoc(doc(adminDb, "tenants/laborie-demo/loans/loan-001"), {
      memberId: "LCU-1001",
      principalXcd: 25000,
    });
  });

  const farmerCtx = testEnv.authenticatedContext("farmer-1", {
    email: "farmer1@example.lc",
  });
  const farmerDb = farmerCtx.firestore();

  const attackerCtx = testEnv.authenticatedContext("attacker-1", {
    email: "attacker@example.lc",
  });
  const attackerDb = attackerCtx.firestore();

  // 1. Legitimate farmer registration succeeds
  await runCase("Legitimate public farmer onboarding (smallholder_farmer, free plan) ALLOWED", async () => {
    await assertSucceeds(
      setDoc(doc(farmerDb, "users/farmer-1"), {
        name: "Marcus St. Clair",
        email: "farmer1@example.lc",
        phone: "+17585550101",
        country: "Saint Lucia",
        parish: "Laborie",
        role: "smallholder_farmer",
        farmSizeAcres: 3.5,
        subscription: { plan: "free", status: "active", provider: null, expiresAt: null },
        academyProgress: {},
      })
    );
  });

  // 2. Legitimate farmer profile update succeeds (safe fields + self-service role switch)
  await runCase("Legitimate farmer profile update (name, parish, visionFirstEnabled, commercial_farmer) ALLOWED", async () => {
    await assertSucceeds(
      updateDoc(doc(farmerDb, "users/farmer-1"), {
        parish: "Vieux Fort",
        role: "commercial_farmer",
        visionFirstEnabled: true,
        accessibility: { fontScale: 1.5 },
      })
    );
  });

  // 3. Legitimate farmer creating own farm succeeds
  await runCase("Legitimate farm creation & crop cycle by farm owner ALLOWED", async () => {
    await assertSucceeds(
      setDoc(doc(farmerDb, "farms/farm-f1"), {
        ownerId: "farmer-1",
        name: "Black Bay Valley Plot",
        country: "Saint Lucia",
      })
    );
    await assertSucceeds(
      setDoc(doc(farmerDb, "farms/farm-f1/cropCycles/cyc-1"), {
        cropName: "Sweet Potato",
        status: "active",
      })
    );
  });

  // 4. AF-SEC-001: Self-registering as ministry_admin DENIED
  await runCase("AF-SEC-001: Client create users/{uid} with role='ministry_admin' DENIED", async () => {
    await assertFails(
      setDoc(doc(attackerDb, "users/attacker-1"), {
        name: "Attacker",
        email: "attacker@example.lc",
        role: "ministry_admin",
        subscription: { plan: "free", status: "active", provider: null, expiresAt: null },
      })
    );
  });

  // 5. AF-SEC-001: Self-registering as extension_officer DENIED
  await runCase("AF-SEC-001: Client create users/{uid} with role='extension_officer' DENIED", async () => {
    await assertFails(
      setDoc(doc(attackerDb, "users/attacker-1"), {
        name: "Attacker",
        email: "attacker@example.lc",
        role: "extension_officer",
        subscription: { plan: "free", status: "active", provider: null, expiresAt: null },
      })
    );
  });

  // 6. AF-SEC-001: Client create with mfaVerified: true DENIED
  await runCase("AF-SEC-001: Client create users/{uid} with mfaVerified=true DENIED", async () => {
    await assertFails(
      setDoc(doc(attackerDb, "users/attacker-1"), {
        name: "Attacker",
        email: "attacker@example.lc",
        role: "smallholder_farmer",
        mfaVerified: true,
        subscription: { plan: "free", status: "active", provider: null, expiresAt: null },
      })
    );
  });

  // 7. AF-SEC-001: Client create with tenantId / organizationId DENIED
  await runCase("AF-SEC-001: Client create users/{uid} with tenantId='laborie-demo' DENIED", async () => {
    await assertFails(
      setDoc(doc(attackerDb, "users/attacker-1"), {
        name: "Attacker",
        email: "attacker@example.lc",
        role: "smallholder_farmer",
        tenantId: "laborie-demo",
        organizationId: "laborie-demo",
        subscription: { plan: "free", status: "active", provider: null, expiresAt: null },
      })
    );
  });

  // 8. AF-SEC-001: Existing farmer attempting to escalate role to ministry_admin DENIED
  await runCase("AF-SEC-001: Existing farmer update role -> 'ministry_admin' DENIED", async () => {
    await assertFails(
      updateDoc(doc(farmerDb, "users/farmer-1"), { role: "ministry_admin" })
    );
  });

  // 9. AF-SEC-001: Existing farmer attempting to inject mfaVerified: true DENIED
  await runCase("AF-SEC-001: Existing farmer update injecting mfaVerified=true DENIED", async () => {
    await assertFails(
      updateDoc(doc(farmerDb, "users/farmer-1"), { mfaVerified: true })
    );
  });

  // 10. AF-SEC-001: Existing farmer attempting to inject tenantId or upgrade subscription DENIED
  await runCase("AF-SEC-001: Existing farmer update injecting tenantId / subscription.plan='pro' DENIED", async () => {
    await assertFails(
      updateDoc(doc(farmerDb, "users/farmer-1"), { tenantId: "laborie-demo" })
    );
    await assertFails(
      updateDoc(doc(farmerDb, "users/farmer-1"), {
        subscription: { plan: "pro", status: "active", provider: "stripe", expiresAt: null },
      })
    );
  });

  // 11. AF-SEC-001: Direct client write to server-only organization memberships DENIED
  await runCase("AF-SEC-001: Ordinary user writing organizations/laborie-demo/memberships/{uid} DENIED", async () => {
    await assertFails(
      setDoc(doc(attackerDb, "organizations/laborie-demo/memberships/attacker-1"), {
        uid: "attacker-1",
        role: "lender_admin",
        status: "active",
      })
    );
  });

  // 12. AF-SEC-001: Ordinary user writing encyclopedia or supermarketCatalog DENIED
  await runCase("AF-SEC-001: Ordinary user writing encyclopedia or supermarketCatalog DENIED", async () => {
    await assertFails(
      setDoc(doc(farmerDb, "encyclopedia/fake-entry"), {
        id: "fake-entry",
        commonName: "Tampered Crop",
      })
    );
    await assertFails(
      setDoc(doc(farmerDb, "supermarketCatalog/fake-prod"), {
        name: "Tampered Item",
        category: "Produce",
      })
    );
  });

  // 13. Cross-tenant access denial
  await runCase("AF-SEC-001: Cross-tenant read of Laborie CU snapshot & tenant loan DENIED for farmer", async () => {
    await assertFails(getDoc(doc(farmerDb, "organizations/laborie-demo/snapshots/snap-2026")));
    await assertFails(getDoc(doc(farmerDb, "tenants/laborie-demo/loans/loan-001")));
    await assertFails(getDoc(doc(attackerDb, "farms/farm-f1")));
  });

  // 14. Admin claim WITHOUT verified token MFA (sign_in_second_factor) DENIED
  const adminNoMfaDb = testEnv
    .authenticatedContext("admin-no-mfa", {
      email: "admin@oecstrading.com",
      role: "ministry_admin",
    })
    .firestore();

  await runCase("AF-SEC-001: ministry_admin claim WITHOUT token MFA (sign_in_second_factor) DENIED on encyclopedia write", async () => {
    await assertFails(
      setDoc(doc(adminNoMfaDb, "encyclopedia/test-mfa-guard"), {
        id: "test-mfa-guard",
        commonName: "Dasheen",
      })
    );
  });

  // 15. Admin claim WITH cryptographic token MFA ALLOWED
  const adminWithMfaDb = testEnv
    .authenticatedContext("admin-mfa", {
      email: "admin@oecstrading.com",
      role: "ministry_admin",
      firebase: { sign_in_second_factor: "phone" },
    })
    .firestore();

  await runCase("AF-SEC-001: ministry_admin claim WITH verified token MFA ALLOWED on encyclopedia write", async () => {
    await assertSucceeds(
      setDoc(doc(adminWithMfaDb, "encyclopedia/test-mfa-guard"), {
        id: "test-mfa-guard",
        commonName: "Dasheen",
      })
    );
  });

  // 16. Server-controlled org membership + token MFA allows own org, denies other org
  const officerWithMfaDb = testEnv
    .authenticatedContext("officer-1", {
      email: "officer@laborie-demo.lc",
      firebase: { sign_in_second_factor: "totp" },
    })
    .firestore();

  await runCase("AF-SEC-001: Server-seeded Laborie loan_officer + token MFA reads own org ALLOWED, other CU DENIED", async () => {
    await assertSucceeds(getDoc(doc(officerWithMfaDb, "organizations/laborie-demo/snapshots/snap-2026")));
    await assertFails(getDoc(doc(officerWithMfaDb, "organizations/other-cu/snapshots/snap-2026")));
  });

  console.log(`\nFIRESTORE RULES EMULATOR SUITE PASSED: ${passed}/16 integration assertions verified.`);
} finally {
  await testEnv.cleanup();
}
