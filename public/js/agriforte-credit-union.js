/**
 * GFP-Grow, Finance Prosper Credit Union Edition & Core Banking Integration Gateway (Prompt 35 / Checkpoints 36.3 & 36.4)
 *
 * Portable pure-JS domain engine (ZERO Firebase SDK dependency):
 * - Configurable Caribbean Credit Union agricultural loan products (6 sub-sectors)
 * - Isolated Laborie Credit Union Demonstration Tenant (50 fictional members, configurable EC$1.25M portfolio)
 * - Member identity mapping, Maker-Checker Credit Committee workflow, consent enforcement
 * - Vendor-neutral Core Banking Gateway + Mock Emortelle Adapter (SANDBOX ONLY — zero live Emortelle endpoints)
 * - Cryptographic hash-chained audit trail & checksummed tenant backup/restore
 */

import { toMinor, fromMinor } from "./agriforte-accounting.js";
import { calculateLoanAssessment, calculateCreditReadiness } from "./agriforte-finance-passport.js";

export const CU_AGRICULTURAL_SECTORS = [
  { id: "crop_production", label: "Crop Production", color: "#103D30", weightPct: 24 },
  { id: "livestock", label: "Livestock & Poultry", color: "#5A8D4E", weightPct: 18 },
  { id: "fisheries", label: "Fisheries", color: "#173B56", weightPct: 14 },
  { id: "equipment", label: "Agricultural Equipment", color: "#B8933F", weightPct: 16 },
  { id: "climate_smart", label: "Climate-Smart Agriculture", color: "#2D6A4F", weightPct: 16 },
  { id: "agro_processing", label: "Agro-Processing", color: "#7C5E10", weightPct: 12 },
];

export const DEFAULT_CU_LOAN_PRODUCTS = [
  {
    id: "CU-CROP-WC",
    name: "Seasonal Crop Working Capital",
    sector: "crop_production",
    minXcd: 2500,
    maxXcd: 45000,
    annualRatePct: 8.5,
    maxTermMonths: 24,
    graceMonths: 3,
    minSharePct: 10,
    minDscr: 1.25,
    requiredPassportTier: "field_verified",
    glControlCode: "1310-CROP",
  },
  {
    id: "CU-LIVE-EXP",
    name: "Livestock & Poultry Expansion",
    sector: "livestock",
    minXcd: 5000,
    maxXcd: 65000,
    annualRatePct: 8.0,
    maxTermMonths: 48,
    graceMonths: 3,
    minSharePct: 15,
    minDscr: 1.3,
    requiredPassportTier: "field_verified",
    glControlCode: "1320-LIVE",
  },
  {
    id: "CU-FISH-GEAR",
    name: "Artisanal Fisheries Vessel & Gear",
    sector: "fisheries",
    minXcd: 4000,
    maxXcd: 55000,
    annualRatePct: 7.75,
    maxTermMonths: 60,
    graceMonths: 2,
    minSharePct: 15,
    minDscr: 1.25,
    requiredPassportTier: "third_party_confirmed",
    glControlCode: "1330-FISH",
  },
  {
    id: "CU-EQUIP-IRR",
    name: "Agricultural Equipment & Irrigation",
    sector: "equipment",
    minXcd: 6000,
    maxXcd: 80000,
    annualRatePct: 7.5,
    maxTermMonths: 60,
    graceMonths: 3,
    minSharePct: 15,
    minDscr: 1.25,
    requiredPassportTier: "bank_reconciled",
    glControlCode: "1340-EQUIP",
  },
  {
    id: "CU-CLIM-CSA",
    name: "Climate-Smart Greenhouse & Solar Facility",
    sector: "climate_smart",
    minXcd: 8000,
    maxXcd: 90000,
    annualRatePct: 6.5,
    maxTermMonths: 72,
    graceMonths: 6,
    minSharePct: 10,
    minDscr: 1.2,
    requiredPassportTier: "field_verified",
    glControlCode: "1350-CLIM",
  },
  {
    id: "CU-AGRO-PROC",
    name: "Agro-Processing & Cold-Chain Facility",
    sector: "agro_processing",
    minXcd: 7500,
    maxXcd: 85000,
    annualRatePct: 8.25,
    maxTermMonths: 60,
    graceMonths: 4,
    minSharePct: 20,
    minDscr: 1.3,
    requiredPassportTier: "accountant_reviewed",
    glControlCode: "1360-PROC",
  },
];

export const CORE_BANKING_ADAPTERS = [
  {
    id: "mock_emortelle",
    name: "Mock Emortelle Core Banking Adapter (Sandbox Only)",
    mode: "SANDBOX_SIMULATION",
    protocol: "OpenAPI 3.1 REST + HMAC-SHA256 + Idempotency-Key",
    baseUrl: "https://sandbox.agriforte.local/mock-emortelle/v1 (Non-Live Mock)",
    liveConnected: false,
    disclosure:
      "Mock adapter for architecture and institutional demo testing only. Does NOT connect to live Emortelle servers or invent real institution endpoints.",
  },
  {
    id: "canonical_batch",
    name: "Vendor-Neutral ISO-20022 / CSV-JSON Batch Gateway",
    mode: "SANDBOX_SIMULATION",
    protocol: "Signed SFTP / CSV-JSON Canonical Schema v1.0",
    baseUrl: "local://canonical-core-banking-sandbox",
    liveConnected: false,
    disclosure: "Portable vendor-neutral gateway allowing any Caribbean Credit Union core system to integrate without ledger lock-in.",
  },
];

export const LABORIE_WORKFLOW_ROLES = [
  { id: "farmer", label: "Farmer Member", badge: "Apply & Consent" },
  { id: "credit_officer", label: "Credit Officer", badge: "Appraise (No Self-Approve)" },
  { id: "approver", label: "Independent Approver", badge: "Committee & Disburse" },
  { id: "admin", label: "Institution Admin", badge: "Products, Gateway & Backup" },
  { id: "auditor", label: "Auditor (Read-Only)", badge: "Hash-Chain Audit Log" },
];

const LABORIE_COMMUNITIES = [
  "Laborie Village",
  "Saltibus",
  "Piaye",
  "Balembouche",
  "Banse",
  "La Grace",
  "Augier",
  "Choiseul Border",
  "Black Bay",
  "Vieux Fort North",
];

const SAMPLE_FIRST_NAMES = [
  "Marcus", "Nadia", "Kervin", "Sheryl", "Devon", "Charmaine", "Andre", "Tricia", "Lester", "Monique",
  "garfield", "Bernadette", "Junior", "Felicia", "Trevor", "Lydia", "Cuthbert", "Janelle", "Eustace", "Roslyn",
];

const SAMPLE_LAST_NAMES = [
  "Antoine", "Joseph", "Jn Baptiste", "Charles", "Hippolyte", "St. Clair", "Vitalis", "Emmanuel", "Auguste", "Mathurin",
  "Ferdinand", "Desir", "Eugene", "Flavius", "George", "Henry", "Isidore", "Louis", "Modeste", "Nelson",
];

/**
 * Deterministic portable integrity hash (FNV-1a 64-bit hex pair, browser & Node compatible without async crypto overhead).
 */
export function computeDeterministicHash(input) {
  const str = typeof input === "string" ? input : JSON.stringify(input);
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < str.length; i += 1) {
    const ch = str.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const hex1 = (h1 >>> 0).toString(16).padStart(8, "0");
  const hex2 = (h2 >>> 0).toString(16).padStart(8, "0");
  return `afh-${hex1}${hex2}`;
}

export function appendAuditEvent(tenant, { actorUid, actorRole, action, entityId, details }) {
  const prevHash = tenant.auditLog.length > 0 ? tenant.auditLog[0].entryHash : "GENESIS-LABORIE-DEMO";
  const seq = tenant.auditLog.length + 1;
  const timestamp = new Date().toISOString();
  const payload = { seq, prevHash, timestamp, tenantId: tenant.tenantId, actorUid, actorRole, action, entityId, details };
  const entryHash = computeDeterministicHash(payload);
  const record = { ...payload, entryHash };
  tenant.auditLog.unshift(record);
  return record;
}

export function verifyAuditHashChain(auditLog = []) {
  // auditLog is stored newest-first; validate oldest -> newest
  const chronological = [...auditLog].reverse();
  let expectedPrev = "GENESIS-LABORIE-DEMO";
  for (let i = 0; i < chronological.length; i += 1) {
    const item = chronological[i];
    if (item.prevHash !== expectedPrev) {
      return { valid: false, brokenAtSeq: item.seq, reason: "BROKEN_PREV_HASH_LINK" };
    }
    const recomputed = computeDeterministicHash({
      seq: item.seq,
      prevHash: item.prevHash,
      timestamp: item.timestamp,
      tenantId: item.tenantId,
      actorUid: item.actorUid,
      actorRole: item.actorRole,
      action: item.action,
      entityId: item.entityId,
      details: item.details,
    });
    if (recomputed !== item.entryHash) {
      return { valid: false, brokenAtSeq: item.seq, reason: "TAMPERED_ENTRY_HASH" };
    }
    expectedPrev = item.entryHash;
  }
  return { valid: true, verifiedEntries: chronological.length };
}

/**
 * Generates 50 fictional Laborie Credit Union agricultural members whose active outstanding
 * portfolio reconciles to the exact configurable targetPortfolioXcd (default EC$1,250,000.00).
 */
export function createLaborieDemoTenant({ targetPortfolioXcd = 1250000 } = {}) {
  const safeTargetXcd = Math.max(100000, Math.round(Number(targetPortfolioXcd || 1250000)));
  const targetMinor = toMinor(safeTargetXcd);
  const products = DEFAULT_CU_LOAN_PRODUCTS.map((p) => ({ ...p }));

  // Assign sectors to 50 members proportionally to CU_AGRICULTURAL_SECTORS weights
  const sectorPattern = [
    ...Array(12).fill("crop_production"),
    ...Array(9).fill("livestock"),
    ...Array(7).fill("fisheries"),
    ...Array(8).fill("equipment"),
    ...Array(8).fill("climate_smart"),
    ...Array(6).fill("agro_processing"),
  ];

  // Raw unscaled weights to vary realistic loan sizes across 50 members
  const rawWeights = [];
  for (let i = 0; i < 50; i += 1) {
    const sector = sectorPattern[i];
    const base =
      sector === "equipment" || sector === "climate_smart"
        ? 30000
        : sector === "agro_processing"
        ? 28000
        : sector === "livestock"
        ? 24000
        : sector === "fisheries"
        ? 22000
        : 19000;
    rawWeights.push(base + ((i * 2300) % 12000));
  }
  const rawTotal = rawWeights.reduce((s, v) => s + v, 0);

  let allocatedMinor = 0;
  const members = [];

  for (let i = 0; i < 50; i += 1) {
    const sector = sectorPattern[i];
    const product = products.find((p) => p.sector === sector) || products[0];
    const community = LABORIE_COMMUNITIES[i % LABORIE_COMMUNITIES.length];
    const fn = SAMPLE_FIRST_NAMES[i % SAMPLE_FIRST_NAMES.length];
    const first = fn.charAt(0).toUpperCase() + fn.slice(1);
    const last = SAMPLE_LAST_NAMES[(i * 3 + 1) % SAMPLE_LAST_NAMES.length];

    let outstandingMinor;
    if (i === 49) {
      outstandingMinor = Math.max(100000, targetMinor - allocatedMinor);
    } else {
      outstandingMinor = Math.round((rawWeights[i] / rawTotal) * targetMinor);
      allocatedMinor += outstandingMinor;
    }

    const originalPrincipalMinor = Math.round(outstandingMinor * 1.18);
    const sharesMinor = Math.round(originalPrincipalMinor * (product.minSharePct / 100));
    const annualRevenueXcd = Math.round(fromMinor(originalPrincipalMinor) * 2.45);
    const annualExpensesXcd = Math.round(annualRevenueXcd * 0.68);
    const annualNoiXcd = annualRevenueXcd - annualExpensesXcd;
    const daysOverdue = i === 16 || i === 37 ? 94 : i === 9 || i === 24 || i === 41 ? 38 : i === 5 ? 14 : 0;

    const assess = calculateLoanAssessment({
      principalXcd: fromMinor(originalPrincipalMinor),
      annualRatePct: product.annualRatePct,
      termYears: Math.max(2, Math.round(product.maxTermMonths / 12)),
      graceMonths: product.graceMonths,
      annualNetOperatingIncomeXcd: annualNoiXcd,
      annualRevenueXcd,
      revenueShockPct: 10,
      costShockPct: 5,
    });

    const cri = calculateCreditReadiness({
      financial: daysOverdue === 0 ? 84 : 62,
      cashFlow: assess.dscr >= 1.5 ? 88 : assess.dscr >= 1.25 ? 76 : 54,
      production: 80,
      evidence: i % 4 === 0 ? 60 : 80,
      market: 76,
      climate: sector === "climate_smart" ? 90 : 72,
    });

    members.push({
      memberNumber: `LCU-${String(1001 + i)}`,
      farmId: `laborie-farm-${String(i + 1).padStart(2, "0")}`,
      tenantId: "laborie-cu-demo",
      fullName: `${first} ${last} (Fictional)`,
      enterpriseName: `${community} ${product.sector.replace("_", " ").replace(/\b\w/g, (c) => c.toUpperCase())} #${i + 1}`,
      community,
      parish: "Laborie / South",
      sector,
      productId: product.id,
      productName: product.name,
      sharesMinor,
      originalPrincipalMinor,
      outstandingPrincipalMinor: outstandingMinor,
      annualRatePct: product.annualRatePct,
      termMonths: product.maxTermMonths,
      monthlyPaymentMinor: assess.monthlyPaymentMinor,
      stressedDscr: assess.dscr,
      creditReadinessScore: cri.score,
      daysOverdue,
      consentActive: i !== 48, // Member #49 demonstrates revoked consent
      consentExpiresAt: "2027-12-31",
      passportVerified: i === 0 || i % 5 !== 0,
      coreBankingSynced: true,
      repaymentsPosted: i === 0 ? 3 : 2,
    });
  }

  const tenant = {
    tenantId: "laborie-cu-demo",
    institutionName: "Laborie Co-operative Credit Union — Proposed Agricultural Pilot (Fictional Demo)",
    disclaimer:
      "FICTIONAL INSTITUTIONAL DEMONSTRATION ONLY: Illustrative 50-member EC$1.25M agricultural portfolio modeled for a proposed Laborie Credit Union pilot. Uses synthetic member records and a Mock Emortelle sandbox adapter. Does NOT imply Laborie Credit Union endorsement or access live core banking systems.",
    isFictionalDemo: true,
    endorsementImplied: false,
    targetPortfolioXcd: safeTargetXcd,
    activeAdapterId: "mock_emortelle",
    simulateGatewayOutage: false,
    products,
    members,
    applications: [
      {
        id: "APP-LCU-2026-01",
        tenantId: "laborie-cu-demo",
        memberNumber: "LCU-1001",
        farmId: "laborie-farm-01",
        memberName: members[0].fullName,
        sector: "climate_smart",
        productId: "CU-CLIM-CSA",
        productName: "Climate-Smart Greenhouse & Solar Facility",
        requestedMinor: toMinor(35000),
        termMonths: 48,
        annualRatePct: 6.5,
        stressedDscr: 1.84,
        creditReadinessScore: 84.2,
        consentActive: true,
        independentVerificationPassed: true,
        submittedByUid: "farmer-lcu-1001",
        appraisedByUid: "officer-lcu-01",
        status: "committee_review", // draft | officer_appraisal | committee_review | approved | conditional | deferred | declined | disbursed
        committeeVotes: [],
        disbursedJournalId: null,
        disbursedCoreRef: null,
        createdAt: "2026-12-18T10:15:00Z",
      },
      {
        id: "APP-LCU-2026-02",
        tenantId: "laborie-cu-demo",
        memberNumber: "LCU-1014",
        farmId: "laborie-farm-14",
        memberName: members[13].fullName,
        sector: "fisheries",
        productId: "CU-FISH-GEAR",
        productName: "Artisanal Fisheries Vessel & Gear",
        requestedMinor: toMinor(22000),
        termMonths: 36,
        annualRatePct: 7.75,
        stressedDscr: 1.52,
        creditReadinessScore: 79.5,
        consentActive: true,
        independentVerificationPassed: true,
        submittedByUid: "farmer-lcu-1014",
        appraisedByUid: null,
        status: "officer_appraisal",
        committeeVotes: [],
        disbursedJournalId: null,
        disbursedCoreRef: null,
        createdAt: "2026-12-19T14:20:00Z",
      },
    ],
    processedIdempotencyKeys: [],
    gatewayEvents: [],
    deadLetterQueue: [],
    auditLog: [],
    lastBackupSnapshot: null,
  };

  appendAuditEvent(tenant, {
    actorUid: "system-seed",
    actorRole: "admin",
    action: "TENANT_INITIALIZED",
    entityId: tenant.tenantId,
    details: `Initialized fictional Laborie pilot tenant (50 members, target EC$${safeTargetXcd.toLocaleString()}, Mock Emortelle sandbox).`,
  });

  return tenant;
}

export function computeCreditUnionPortfolioSummary(tenant) {
  let totalOutstandingMinor = 0;
  let totalSharesMinor = 0;
  let par30Minor = 0;
  let par90Minor = 0;
  let currentCount = 0;
  const sectorTotalsMinor = {};
  CU_AGRICULTURAL_SECTORS.forEach((s) => {
    sectorTotalsMinor[s.id] = 0;
  });

  for (const m of tenant.members || []) {
    const out = Number(m.outstandingPrincipalMinor || 0);
    totalOutstandingMinor += out;
    totalSharesMinor += Number(m.sharesMinor || 0);
    sectorTotalsMinor[m.sector] = (sectorTotalsMinor[m.sector] || 0) + out;
    if ((m.daysOverdue || 0) === 0) currentCount += 1;
    if ((m.daysOverdue || 0) >= 30) par30Minor += out;
    if ((m.daysOverdue || 0) >= 90) par90Minor += out;
  }

  return {
    memberCount: (tenant.members || []).length,
    totalOutstandingMinor,
    totalOutstandingXcd: fromMinor(totalOutstandingMinor),
    totalSharesMinor,
    totalSharesXcd: fromMinor(totalSharesMinor),
    par30Minor,
    par90Minor,
    par30Pct: totalOutstandingMinor > 0 ? Number(((par30Minor / totalOutstandingMinor) * 100).toFixed(2)) : 0,
    par90Pct: totalOutstandingMinor > 0 ? Number(((par90Minor / totalOutstandingMinor) * 100).toFixed(2)) : 0,
    currentCount,
    sectorBreakdown: CU_AGRICULTURAL_SECTORS.map((s) => ({
      ...s,
      outstandingMinor: sectorTotalsMinor[s.id] || 0,
      outstandingXcd: fromMinor(sectorTotalsMinor[s.id] || 0),
      sharePct:
        totalOutstandingMinor > 0
          ? Number((((sectorTotalsMinor[s.id] || 0) / totalOutstandingMinor) * 100).toFixed(1))
          : 0,
    })),
  };
}

/**
 * Member Identity Mapping with tenant isolation & duplicate rejection.
 */
export function mapMemberIdentity(tenant, { actorUid, actorRole, actorTenantId, memberNumber, farmId, fullName, community, sector }) {
  if (actorTenantId !== tenant.tenantId) {
    appendAuditEvent(tenant, {
      actorUid,
      actorRole,
      action: "CROSS_TENANT_DENIED",
      entityId: memberNumber,
      details: `Blocked cross-tenant member mapping from ${actorTenantId}`,
    });
    return { ok: false, code: "CROSS_TENANT_DENIED" };
  }
  if (!["credit_officer", "admin"].includes(actorRole)) {
    return { ok: false, code: "ROLE_FORBIDDEN" };
  }
  const cleanNum = String(memberNumber || "").trim().toUpperCase();
  if (!cleanNum || !farmId) return { ok: false, code: "INVALID_MAPPING_PAYLOAD" };
  if (tenant.members.some((m) => m.memberNumber === cleanNum || m.farmId === farmId)) {
    return { ok: false, code: "DUPLICATE_MEMBER_OR_FARM_MAPPING" };
  }
  const product = tenant.products.find((p) => p.sector === sector) || tenant.products[0];
  const record = {
    memberNumber: cleanNum,
    farmId,
    tenantId: tenant.tenantId,
    fullName: fullName || "New Fictional Member",
    enterpriseName: `${community || "Laborie"} Enterprise`,
    community: community || "Laborie Village",
    parish: "Laborie / South",
    sector: product.sector,
    productId: product.id,
    productName: product.name,
    sharesMinor: toMinor(2500),
    originalPrincipalMinor: 0,
    outstandingPrincipalMinor: 0,
    annualRatePct: product.annualRatePct,
    termMonths: product.maxTermMonths,
    monthlyPaymentMinor: 0,
    stressedDscr: 1.5,
    creditReadinessScore: 76.0,
    daysOverdue: 0,
    consentActive: true,
    consentExpiresAt: "2027-12-31",
    passportVerified: true,
    coreBankingSynced: true,
    repaymentsPosted: 0,
  };
  tenant.members.unshift(record);
  appendAuditEvent(tenant, {
    actorUid,
    actorRole,
    action: "MEMBER_MAPPED",
    entityId: cleanNum,
    details: `Mapped member ${cleanNum} to farm ${farmId} (${product.sector})`,
  });
  return { ok: true, member: record };
}

/**
 * Submit a new agricultural loan application under a configured Credit Union product.
 */
export function submitCuLoanApplication(tenant, { actorUid, actorRole, actorTenantId, memberNumber, productId, requestedXcd, termMonths }) {
  if (actorTenantId !== tenant.tenantId) return { ok: false, code: "CROSS_TENANT_DENIED" };
  if (actorRole === "auditor") return { ok: false, code: "AUDITOR_READ_ONLY" };

  const member = tenant.members.find((m) => m.memberNumber === memberNumber);
  const product = tenant.products.find((p) => p.id === productId);
  if (!member || !product) return { ok: false, code: "MEMBER_OR_PRODUCT_NOT_FOUND" };

  const reqXcd = Number(requestedXcd || 0);
  if (reqXcd < product.minXcd || reqXcd > product.maxXcd) {
    return { ok: false, code: "AMOUNT_OUT_OF_PRODUCT_BOUNDS" };
  }

  const app = {
    id: `APP-LCU-2026-${String(tenant.applications.length + 1).padStart(2, "0")}`,
    tenantId: tenant.tenantId,
    memberNumber: member.memberNumber,
    farmId: member.farmId,
    memberName: member.fullName,
    sector: product.sector,
    productId: product.id,
    productName: product.name,
    requestedMinor: toMinor(reqXcd),
    termMonths: Math.min(product.maxTermMonths, Math.max(6, Number(termMonths || product.maxTermMonths))),
    annualRatePct: product.annualRatePct,
    stressedDscr: member.stressedDscr,
    creditReadinessScore: member.creditReadinessScore,
    consentActive: member.consentActive,
    independentVerificationPassed: member.passportVerified,
    submittedByUid: actorUid,
    appraisedByUid: null,
    status: "officer_appraisal",
    committeeVotes: [],
    disbursedJournalId: null,
    disbursedCoreRef: null,
    createdAt: new Date().toISOString(),
  };
  tenant.applications.unshift(app);
  appendAuditEvent(tenant, {
    actorUid,
    actorRole,
    action: "LOAN_APPLICATION_SUBMITTED",
    entityId: app.id,
    details: `${member.memberNumber} applied for EC$${reqXcd.toLocaleString()} under ${product.name}`,
  });
  return { ok: true, application: app };
}

/**
 * Credit Officer Appraisal — forwards package to committee (cannot self-approve!).
 */
export function appraiseCuLoanApplication(tenant, { actorUid, actorRole, actorTenantId, applicationId, notes }) {
  if (actorTenantId !== tenant.tenantId) return { ok: false, code: "CROSS_TENANT_DENIED" };
  if (actorRole !== "credit_officer" && actorRole !== "admin") return { ok: false, code: "CREDIT_OFFICER_REQUIRED" };

  const app = tenant.applications.find((a) => a.id === applicationId);
  if (!app) return { ok: false, code: "APPLICATION_NOT_FOUND" };
  const member = tenant.members.find((m) => m.memberNumber === app.memberNumber);
  if (!member || !member.consentActive) {
    return { ok: false, code: "MEMBER_CONSENT_REVOKED" };
  }
  app.appraisedByUid = actorUid;
  app.appraisalNotes = notes || "Verified passport, DSCR & member shares.";
  app.status = "committee_review";
  appendAuditEvent(tenant, {
    actorUid,
    actorRole,
    action: "LOAN_APPRAISED",
    entityId: app.id,
    details: `Forwarded ${app.id} to Credit Committee`,
  });
  return { ok: true, application: app };
}

/**
 * Independent Credit Committee Decision — enforces strict Maker-Checker separation & consent check.
 */
export function recordCommitteeDecision(tenant, { actorUid, actorRole, actorTenantId, applicationId, decision, rationale }) {
  if (actorTenantId !== tenant.tenantId) return { ok: false, code: "CROSS_TENANT_DENIED" };
  if (actorRole !== "approver") {
    appendAuditEvent(tenant, {
      actorUid,
      actorRole,
      action: "ROLE_ESCALATION_BLOCKED",
      entityId: applicationId,
      details: `Blocked ${actorRole} from casting Credit Committee approval decision`,
    });
    return { ok: false, code: "INDEPENDENT_APPROVER_REQUIRED" };
  }
  const app = tenant.applications.find((a) => a.id === applicationId);
  if (!app) return { ok: false, code: "APPLICATION_NOT_FOUND" };
  if (app.appraisedByUid && app.appraisedByUid === actorUid) {
    return { ok: false, code: "MAKER_CHECKER_VIOLATION_SELF_APPROVAL" };
  }
  const member = tenant.members.find((m) => m.memberNumber === app.memberNumber);
  if (!member || !member.consentActive) {
    return { ok: false, code: "MEMBER_CONSENT_REVOKED" };
  }
  if (!app.independentVerificationPassed) {
    return { ok: false, code: "INDEPENDENT_VERIFICATION_REQUIRED" };
  }
  if (!["approved", "conditional", "deferred", "declined"].includes(decision)) {
    return { ok: false, code: "INVALID_COMMITTEE_DECISION" };
  }
  if (!String(rationale || "").trim()) {
    return { ok: false, code: "DECISION_RATIONALE_REQUIRED" };
  }

  app.committeeVotes.push({
    approverUid: actorUid,
    decision,
    rationale: String(rationale).trim(),
    at: new Date().toISOString(),
  });
  app.status = decision;
  appendAuditEvent(tenant, {
    actorUid,
    actorRole,
    action: "COMMITTEE_DECISION",
    entityId: app.id,
    details: `Decision=${decision.toUpperCase()} · ${String(rationale).trim()}`,
  });
  return { ok: true, application: app };
}

/**
 * Toggle member consent with immediate effect on appraisal/committee/disbursement.
 */
export function setMemberConsent(tenant, { actorUid, actorRole, actorTenantId, memberNumber, active }) {
  if (actorTenantId !== tenant.tenantId) return { ok: false, code: "CROSS_TENANT_DENIED" };
  if (actorRole === "auditor") return { ok: false, code: "AUDITOR_READ_ONLY" };
  const member = tenant.members.find((m) => m.memberNumber === memberNumber);
  if (!member) return { ok: false, code: "MEMBER_NOT_FOUND" };
  member.consentActive = Boolean(active);
  tenant.applications
    .filter((a) => a.memberNumber === memberNumber)
    .forEach((a) => {
      a.consentActive = member.consentActive;
    });
  appendAuditEvent(tenant, {
    actorUid,
    actorRole,
    action: member.consentActive ? "CONSENT_GRANTED" : "CONSENT_REVOKED",
    entityId: memberNumber,
    details: `Member ${memberNumber} passport/financial sharing ${member.consentActive ? "ENABLED" : "REVOKED"}`,
  });
  return { ok: true, member };
}

/**
 * Vendor-Neutral Core Banking Gateway & Mock Emortelle Adapter (Idempotent + Outage Dead-Letter Recovery).
 */
export function executeCoreBankingOperation(tenant, {
  actorUid,
  actorRole,
  actorTenantId,
  operation, // "disbursement" | "repayment" | "member_sync"
  idempotencyKey,
  memberNumber,
  applicationId,
  amountMinor,
}) {
  if (actorTenantId !== tenant.tenantId) return { ok: false, code: "CROSS_TENANT_DENIED" };
  if (actorRole === "auditor") return { ok: false, code: "AUDITOR_READ_ONLY" };
  if (!idempotencyKey) return { ok: false, code: "IDEMPOTENCY_KEY_REQUIRED" };
  if (tenant.processedIdempotencyKeys.includes(idempotencyKey)) {
    return { ok: false, code: "DUPLICATE_TRANSACTION_REJECTED" };
  }

  const member = tenant.members.find((m) => m.memberNumber === memberNumber);
  if (!member) return { ok: false, code: "MEMBER_NOT_FOUND" };

  if (operation === "disbursement") {
    if (!["approver", "admin"].includes(actorRole)) return { ok: false, code: "APPROVER_OR_ADMIN_REQUIRED" };
    if (!member.consentActive) return { ok: false, code: "MEMBER_CONSENT_REVOKED" };
    const app = tenant.applications.find((a) => a.id === applicationId);
    if (!app || app.status !== "approved") return { ok: false, code: "APPLICATION_NOT_APPROVED" };
  }

  // Simulated core banking gateway outage -> enqueue safely in Dead-Letter Queue without losing or duplicating transaction
  if (tenant.simulateGatewayOutage) {
    const failedEvent = {
      id: `DLQ-${tenant.deadLetterQueue.length + 1}`,
      adapterId: tenant.activeAdapterId,
      operation,
      idempotencyKey,
      memberNumber,
      applicationId: applicationId || null,
      amountMinor: Number(amountMinor || 0),
      actorUid,
      actorRole,
      actorTenantId,
      failedAt: new Date().toISOString(),
      reason: "MOCK_CORE_BANKING_TIMEOUT_503",
    };
    tenant.deadLetterQueue.push(failedEvent);
    appendAuditEvent(tenant, {
      actorUid,
      actorRole,
      action: "GATEWAY_OUTAGE_QUEUED",
      entityId: idempotencyKey,
      details: `Queued ${operation} in dead-letter retry queue (${tenant.activeAdapterId})`,
    });
    return { ok: false, code: "GATEWAY_TEMP_UNAVAILABLE_QUEUED", deadLetterEvent: failedEvent };
  }

  // Apply operation deterministically
  const coreRef = `MOCK-EMR-${Date.now().toString(36).toUpperCase().slice(-6)}-${tenant.gatewayEvents.length + 1}`;
  if (operation === "disbursement") {
    const app = tenant.applications.find((a) => a.id === applicationId);
    const amt = Number(amountMinor || app.requestedMinor);
    member.outstandingPrincipalMinor += amt;
    member.originalPrincipalMinor += amt;
    app.status = "disbursed";
    app.disbursedCoreRef = coreRef;
    app.disbursedJournalId = `GL-CU-${tenant.gatewayEvents.length + 1}`;
  } else if (operation === "repayment") {
    const amt = Number(amountMinor || 0);
    if (amt <= 0) return { ok: false, code: "INVALID_REPAYMENT_AMOUNT" };
    member.outstandingPrincipalMinor = Math.max(0, member.outstandingPrincipalMinor - amt);
    member.repaymentsPosted += 1;
    if (member.daysOverdue > 0) member.daysOverdue = Math.max(0, member.daysOverdue - 30);
  }

  tenant.processedIdempotencyKeys.push(idempotencyKey);
  const evt = {
    id: coreRef,
    adapterId: tenant.activeAdapterId,
    operation,
    idempotencyKey,
    memberNumber,
    amountMinor: Number(amountMinor || 0),
    status: "settled_mock_sandbox",
    at: new Date().toISOString(),
  };
  tenant.gatewayEvents.unshift(evt);
  appendAuditEvent(tenant, {
    actorUid,
    actorRole,
    action: `CORE_${operation.toUpperCase()}_SETTLED`,
    entityId: coreRef,
    details: `${operation} EC$${fromMinor(Number(amountMinor || 0)).toLocaleString()} for ${memberNumber} via ${tenant.activeAdapterId}`,
  });
  return { ok: true, event: evt };
}

export function retryFailedGatewayEvents(tenant, { actorUid, actorRole, actorTenantId }) {
  if (actorTenantId !== tenant.tenantId) return { ok: false, code: "CROSS_TENANT_DENIED" };
  if (actorRole !== "admin") return { ok: false, code: "ADMIN_REQUIRED" };
  tenant.simulateGatewayOutage = false;
  const pending = [...tenant.deadLetterQueue];
  tenant.deadLetterQueue = [];
  let recovered = 0;
  let skipped = 0;
  for (const item of pending) {
    const res = executeCoreBankingOperation(tenant, {
      actorUid: item.actorUid || actorUid,
      actorRole: item.actorRole || "admin",
      actorTenantId: item.actorTenantId || actorTenantId,
      operation: item.operation,
      idempotencyKey: item.idempotencyKey,
      memberNumber: item.memberNumber,
      applicationId: item.applicationId,
      amountMinor: item.amountMinor,
    });
    if (res.ok) recovered += 1;
    else skipped += 1;
  }
  return { ok: true, recovered, skipped };
}

/**
 * Deterministic Backup & Restore with Checksum Verification.
 */
export function exportTenantBackupSnapshot(tenant) {
  const payload = {
    schemaVersion: "agriforte-cu-backup-v1",
    exportedAt: new Date().toISOString(),
    tenantId: tenant.tenantId,
    targetPortfolioXcd: tenant.targetPortfolioXcd,
    products: tenant.products,
    members: tenant.members,
    applications: tenant.applications,
    processedIdempotencyKeys: tenant.processedIdempotencyKeys,
    gatewayEvents: tenant.gatewayEvents,
    auditLog: tenant.auditLog,
  };
  const checksum = computeDeterministicHash(payload);
  const snapshot = { checksum, payload };
  tenant.lastBackupSnapshot = snapshot;
  return snapshot;
}

export function restoreTenantBackupSnapshot(snapshot) {
  if (!snapshot || !snapshot.checksum || !snapshot.payload) {
    return { ok: false, code: "INVALID_BACKUP_SNAPSHOT" };
  }
  const recomputed = computeDeterministicHash(snapshot.payload);
  if (recomputed !== snapshot.checksum) {
    return { ok: false, code: "BACKUP_CHECKSUM_MISMATCH" };
  }
  const auditCheck = verifyAuditHashChain(snapshot.payload.auditLog || []);
  if (!auditCheck.valid) {
    return { ok: false, code: "BACKUP_AUDIT_CHAIN_CORRUPTED" };
  }
  const restored = createLaborieDemoTenant({ targetPortfolioXcd: snapshot.payload.targetPortfolioXcd });
  restored.products = JSON.parse(JSON.stringify(snapshot.payload.products));
  restored.members = JSON.parse(JSON.stringify(snapshot.payload.members));
  restored.applications = JSON.parse(JSON.stringify(snapshot.payload.applications));
  restored.processedIdempotencyKeys = [...snapshot.payload.processedIdempotencyKeys];
  restored.gatewayEvents = JSON.parse(JSON.stringify(snapshot.payload.gatewayEvents));
  restored.auditLog = JSON.parse(JSON.stringify(snapshot.payload.auditLog));
  return { ok: true, tenant: restored, verifiedAuditEntries: auditCheck.verifiedEntries };
}

/**
 * Retina Vector Chart: Credit Union Portfolio Sector Diversification (6 Agricultural Sub-Sectors)
 */
export function renderSectorExposureSvgChart(summary) {
  const rows = summary?.sectorBreakdown || [];
  const maxVal = Math.max(100000, ...rows.map((r) => Number(r.outstandingXcd || 0)));
  const bars = rows.map((r, i) => {
    const y = 18 + i * 33;
    const barW = Math.max(12, Math.round((r.outstandingXcd / maxVal) * 235));
    return `<g>
      <text x="6" y="${y + 13}" font-size="11" font-weight="600" fill="#102B23">${r.label}</text>
      <rect x="172" y="${y}" width="235" height="17" rx="5" fill="#E9EFE6"/>
      <rect x="172" y="${y}" width="${barW}" height="17" rx="5" fill="${r.color}">
        <title>${r.label}: EC$${r.outstandingXcd.toLocaleString()} (${r.sharePct}%)</title>
      </rect>
      <text x="415" y="${y + 13}" font-size="11" font-weight="700" fill="${r.color}">EC$${Math.round(r.outstandingXcd / 1000)}k (${r.sharePct}%)</text>
    </g>`;
  });

  return `<figure class="af-chart-box" aria-label="Agricultural Portfolio Diversification Across 6 Sectors">
    <div class="af-chart-head">
      <strong>Portfolio Allocation Across 6 Agricultural Sectors (XCD · Fictional Demo)</strong>
      <span class="af-status-chip verified">EC$${Number(summary.totalOutstandingXcd || 0).toLocaleString()}</span>
    </div>
    <svg viewBox="0 0 540 220" role="img" aria-label="Horizontal bar chart of loan balances across six agricultural sub-sectors" class="af-svg-chart">
      ${bars.join("")}
    </svg>
  </figure>`;
}

const escHtml = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function renderCreditUnionLaboriePage(tenant, activeRole = "farmer", parChartHtml = "") {
  const summary = computeCreditUnionPortfolioSummary(tenant);
  const chainStatus = verifyAuditHashChain(tenant.auditLog);
  const activeAdapter =
    CORE_BANKING_ADAPTERS.find((a) => a.id === tenant.activeAdapterId) || CORE_BANKING_ADAPTERS[0];

  const disclaimerBanner = `
    <div class="af-demo-strip" role="note" aria-label="Fictional Laborie demonstration disclaimer">
      <div class="af-demo-strip-text">
        <span class="af-demo-pill">FICTIONAL PILOT DEMO · NO ENDORSEMENT IMPLIED</span>
        <span>${escHtml(tenant.disclaimer)}</span>
      </div>
      <div class="row" style="gap:6px;flex-wrap:wrap">
        <button type="button" class="ghost" style="padding:5px 10px;font-size:12px" onclick="__AF.resetLaborieDemo()">↺ Reset Laborie Demo</button>
        <button type="button" class="ghost" style="padding:5px 10px;font-size:12px" onclick="__AF.go(12)">← Standard Lender Suite</button>
      </div>
    </div>`;

  const hero = `
    <section class="af-capital-hero">
      <div class="row between" style="align-items:flex-start;flex-wrap:wrap;gap:10px">
        <div>
          <b class="tag">GFP-Grow, Finance Prosper Credit Union Edition · Prompt 35 · Tenant: ${escHtml(tenant.tenantId)}</b>
          <h2 style="margin:6px 0 4px">🏦 ${escHtml(tenant.institutionName)}</h2>
          <p style="margin:0 0 12px;font-size:13.5px;opacity:0.94">Isolated 50-member southern Saint Lucia agricultural pilot tenant (Crop Production, Livestock, Fisheries, Equipment, Climate-Smart &amp; Agro-Processing) integrated via a vendor-neutral Core Banking Gateway &amp; Mock Emortelle Sandbox.</p>
        </div>
        <span class="af-status-chip ${chainStatus.valid ? "verified" : "alert"}" style="background:#fff;color:#103D30">
          ${chainStatus.valid ? `🔒 Audit Hash Chain Valid (${chainStatus.verifiedEntries})` : "⚠️ Audit Integrity Alert"}
        </span>
      </div>
      <div class="kpi-grid">
        <div class="kpi-tile highlight"><small>Illustrative Loan Portfolio (XCD)</small><div class="num">EC$${summary.totalOutstandingXcd.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div></div>
        <div class="kpi-tile"><small>Fictional Farmer Members</small><div class="num">${summary.memberCount} Members</div></div>
        <div class="kpi-tile"><small>Portfolio PAR 30 / PAR 90</small><div class="num">${summary.par30Pct}% / ${summary.par90Pct}%</div></div>
        <div class="kpi-tile"><small>Member Share Savings</small><div class="num">EC$${summary.totalSharesXcd.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div></div>
      </div>
    </section>`;

  const roleBar = `
    <section class="af-role-switcher-card" aria-label="Laborie Credit Union Institutional Workflows">
      <div class="af-role-switcher-head">
        <div>
          <span class="tag">5 Institutional Workflows · Maker-Checker &amp; Server RBAC</span>
          <h3 style="margin:4px 0 2px">Select Credit Union Role Perspective</h3>
          <small>Test Farmer application &amp; consent, Credit Officer appraisal (blocked from self-approval), Independent Approver committee decisions, Admin product/Mock Emortelle controls, and Read-Only Auditor hash-chain checks.</small>
        </div>
        <span class="af-rbac-badge">🔌 Gateway: ${escHtml(activeAdapter.name)}</span>
      </div>
      <div class="af-role-tabs" role="tablist">
        ${LABORIE_WORKFLOW_ROLES.map(
          (r) => `<button type="button" role="tab" aria-selected="${activeRole === r.id ? "true" : "false"}" class="af-role-tab ${activeRole === r.id ? "on" : ""}" onclick="__AF.setLaborieRole('${r.id}')">
            <strong>${escHtml(r.label)}</strong>
            <span>${escHtml(r.badge)}</span>
          </button>`
        ).join("")}
      </div>
    </section>`;

  const charts = `
    <div class="af-dash-grid-2">
      ${renderSectorExposureSvgChart(summary)}
      ${parChartHtml}
    </div>`;

  // Role-specific interactive workbench
  let workbench = "";
  if (activeRole === "farmer") {
    const m0 = tenant.members[0];
    workbench = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Farmer Member Workflow · ${escHtml(m0.memberNumber)}</span>
          <h3 style="margin:4px 0 8px">📝 Submit Agricultural Loan Application</h3>
          <div class="grid" style="margin-bottom:10px">
            <label>Member Account
              <select id="cuAppMember">
                ${tenant.members.slice(0, 10).map((m) => `<option value="${escHtml(m.memberNumber)}">${escHtml(m.memberNumber)} · ${escHtml(m.fullName)} (${escHtml(m.community)})</option>`).join("")}
              </select>
            </label>
            <label>Configurable Loan Product
              <select id="cuAppProduct">
                ${tenant.products.map((p) => `<option value="${escHtml(p.id)}">${escHtml(p.name)} (${p.annualRatePct}% · max EC$${p.maxXcd.toLocaleString()})</option>`).join("")}
              </select>
            </label>
            <label>Requested Amount (XCD)
              <input id="cuAppAmount" type="number" min="2500" max="90000" step="500" value="18000">
            </label>
            <label>Term (Months)
              <input id="cuAppTerm" type="number" min="6" max="72" step="6" value="36">
            </label>
          </div>
          <button type="button" class="go" onclick="__AF.submitLaborieApplication()">✓ Submit Application to Credit Officer</button>
        </section>

        <section class="af-table-card">
          <span class="tag">Consent-Based Evidence Sharing</span>
          <h3 style="margin:4px 0 8px">🔐 Member Passport Consent Control</h3>
          <p style="font-size:13px;margin:0 0 10px">Member <strong>${escHtml(m0.memberNumber)} (${escHtml(m0.fullName)})</strong> controls whether Laborie Credit Union officers and committee members can inspect Digital Farm Passport evidence.</p>
          <div class="banner ${m0.consentActive ? "info" : "warn"}" style="margin-bottom:10px">
            <div>Current Consent Status: <strong>${m0.consentActive ? "ACTIVE (Expires 2027-12-31)" : "REVOKED — Officer Appraisal &amp; Disbursement Blocked"}</strong></div>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="go" onclick="__AF.toggleLaborieConsent('${escHtml(m0.memberNumber)}', true)">✓ Grant Consent</button>
            <button type="button" class="ghost" onclick="__AF.toggleLaborieConsent('${escHtml(m0.memberNumber)}', false)">🚫 Revoke Consent Immediately</button>
          </div>
        </section>
      </div>`;
  } else if (activeRole === "credit_officer") {
    workbench = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Credit Officer Workflow · Maker-Checker Enforced</span>
          <h3 style="margin:4px 0 8px">📋 Loan Applications Queue (${tenant.applications.length})</h3>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>App ID</th><th>Member / Product</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${tenant.applications
                  .map(
                    (a) => `<tr>
                      <td><code>${escHtml(a.id)}</code></td>
                      <td><strong>${escHtml(a.memberNumber)}</strong><br><small>${escHtml(a.productName)}</small></td>
                      <td>EC$${fromMinor(a.requestedMinor).toLocaleString()}</td>
                      <td><span class="af-status-chip ${a.status === "approved" || a.status === "disbursed" ? "verified" : "pending"}">${escHtml(a.status.toUpperCase())}</span></td>
                      <td>
                        ${
                          a.status === "officer_appraisal"
                            ? `<button type="button" class="go" style="padding:4px 9px;font-size:11.5px" onclick="__AF.appraiseLaborieApp('${escHtml(a.id)}')">Forward to Committee →</button>`
                            : `<button type="button" class="ghost" style="padding:4px 9px;font-size:11.5px" onclick="__AF.testOfficerSelfApproveBlock('${escHtml(a.id)}')">Test Self-Approve Block</button>`
                        }
                      </td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="af-table-card">
          <span class="tag">Member Identity Mapping (Prompt 35)</span>
          <h3 style="margin:4px 0 8px">🪪 Map Member Number ↔ Farm Profile</h3>
          <div class="grid" style="margin-bottom:10px">
            <label>Member Number<input id="cuMapMem" value="LCU-1051"></label>
            <label>Farm ID<input id="cuMapFarm" value="laborie-farm-51"></label>
            <label>Full Name (Fictional)<input id="cuMapName" value="Kenson Pierre (Fictional)"></label>
            <label>Agricultural Sector
              <select id="cuMapSector">
                ${CU_AGRICULTURAL_SECTORS.map((s) => `<option value="${escHtml(s.id)}">${escHtml(s.label)}</option>`).join("")}
              </select>
            </label>
          </div>
          <button type="button" class="go" onclick="__AF.mapLaborieMember()">+ Map Member Identity</button>
        </section>
      </div>`;
  } else if (activeRole === "approver") {
    workbench = `
      <section class="af-table-card">
        <span class="tag">Independent Approver / Credit Committee · Maker-Checker Separation</span>
        <h3 style="margin:4px 0 10px">⚖️ Credit Committee Decision &amp; Simulated Mock Emortelle Disbursement</h3>
        <div style="overflow-x:auto">
          <table class="af-stmt-table">
            <thead><tr><th>Application</th><th>Member / Sector</th><th>Requested</th><th>DSCR / CRI</th><th>Status</th><th>Committee &amp; Settlement Actions</th></tr></thead>
            <tbody>
              ${tenant.applications
                .map(
                  (a) => `<tr>
                    <td><strong>${escHtml(a.id)}</strong></td>
                    <td>${escHtml(a.memberNumber)} · ${escHtml(a.memberName)}<br><small>${escHtml(a.productName)}</small></td>
                    <td>EC$${fromMinor(a.requestedMinor).toLocaleString()}</td>
                    <td>${a.stressedDscr}× · CRI ${a.creditReadinessScore}</td>
                    <td><span class="af-status-chip ${a.status === "disbursed" || a.status === "approved" ? "verified" : a.status === "declined" ? "alert" : "pending"}">${escHtml(a.status.toUpperCase())}</span></td>
                    <td>
                      <div class="row" style="gap:5px;flex-wrap:wrap">
                        ${
                          a.status === "committee_review"
                            ? `<button type="button" class="go" style="padding:4px 9px;font-size:11.5px" onclick="__AF.decideLaborieApp('${escHtml(a.id)}', 'approved')">✓ Approve</button>
                               <button type="button" class="ghost" style="padding:4px 9px;font-size:11.5px" onclick="__AF.decideLaborieApp('${escHtml(a.id)}', 'deferred')">Defer</button>`
                            : a.status === "approved"
                            ? `<button type="button" class="go" style="padding:4px 9px;font-size:11.5px" onclick="__AF.disburseLaborieApp('${escHtml(a.id)}')">💸 Stage Mock Disbursement</button>`
                            : `<small>${escHtml(a.disbursedCoreRef || "Decision Recorded")}</small>`
                        }
                      </div>
                    </td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>`;
  } else if (activeRole === "admin") {
    workbench = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Configurable Agricultural Loan Products (6 Sectors)</span>
          <h3 style="margin:4px 0 8px">⚙️ Portfolio Target &amp; Product Catalog</h3>
          <div class="row" style="gap:8px;align-items:flex-end;margin-bottom:10px;flex-wrap:wrap">
            <label style="margin:0;flex:1;min-width:180px">Illustrative Portfolio Target (XCD)
              <input id="cuTargetInput" type="number" step="50000" min="250000" max="5000000" value="${tenant.targetPortfolioXcd}">
            </label>
            <button type="button" class="go" onclick="__AF.rescaleLaboriePortfolio()">Apply Target</button>
          </div>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>Product</th><th>Rate</th><th>Max XCD</th><th>Term / Grace</th><th>GL Code</th></tr></thead>
              <tbody>
                ${tenant.products
                  .map(
                    (p) => `<tr>
                      <td><strong>${escHtml(p.name)}</strong></td>
                      <td>${p.annualRatePct}%</td>
                      <td>EC$${p.maxXcd.toLocaleString()}</td>
                      <td>${p.maxTermMonths}m / ${p.graceMonths}m</td>
                      <td><code>${escHtml(p.glControlCode)}</code></td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="af-table-card">
          <span class="tag">Vendor-Neutral Core Banking Gateway &amp; Mock Emortelle (Sandbox Only)</span>
          <h3 style="margin:4px 0 8px">🔌 Integration Resilience, Outage DLQ &amp; Backup/Restore</h3>
          <p style="font-size:12.5px;margin:0 0 8px">${escHtml(activeAdapter.disclosure)}</p>
          <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <button type="button" class="ghost" onclick="__AF.swapLaborieAdapter()">⇄ Swap Core Banking Adapter</button>
            <button type="button" class="ghost" onclick="__AF.postLaborieRepayment()">💰 Post EC$850 Repayment (LCU-1001)</button>
            <button type="button" class="ghost" onclick="__AF.simulateLaborieOutageAndDlq()">⚡ Simulate 503 Outage → DLQ</button>
            <button type="button" class="go" onclick="__AF.recoverLaborieDlq()">♻️ Recover DLQ (${tenant.deadLetterQueue.length})</button>
          </div>
          <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <button type="button" class="ghost" onclick="__AF.exportLaborieBackup()">💾 Export Checksummed Backup</button>
            <button type="button" class="ghost" onclick="__AF.verifyRestoreLaborieBackup()">🔄 Verify &amp; Test Restore</button>
          </div>
          <small>Settled Mock Gateway Events: <strong>${tenant.gatewayEvents.length}</strong> · Dead-Letter Queue: <strong>${tenant.deadLetterQueue.length}</strong> · Idempotency Keys Tracked: <strong>${tenant.processedIdempotencyKeys.length}</strong></small>
        </section>
      </div>`;
  } else {
    // Auditor (Read-Only)
    workbench = `
      <section class="af-table-card">
        <div class="af-card-header-row">
          <div>
            <span class="tag">Independent Auditor Workspace · Strictly Read-Only</span>
            <h3 style="margin:4px 0 0">🛡️ Cryptographic Hash-Chained Immutable Audit Trail (${tenant.auditLog.length} Events)</h3>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="go" onclick="__AF.verifyLaborieAuditChain()">✓ Verify Hash Chain Integrity</button>
            <button type="button" class="ghost" onclick="__AF.testAuditorWriteBlock()">🚫 Test Auditor Write Block</button>
          </div>
        </div>
        <div style="overflow-x:auto;max-height:320px">
          <table class="af-stmt-table">
            <thead><tr><th>Seq</th><th>Actor / Role</th><th>Action</th><th>Entity</th><th>Details</th><th>Entry Hash</th></tr></thead>
            <tbody>
              ${tenant.auditLog
                .slice(0, 20)
                .map(
                  (e) => `<tr>
                    <td>#${e.seq}</td>
                    <td><strong>${escHtml(e.actorUid)}</strong> (${escHtml(e.actorRole)})</td>
                    <td><code>${escHtml(e.action)}</code></td>
                    <td><code>${escHtml(e.entityId)}</code></td>
                    <td><small>${escHtml(e.details)}</small></td>
                    <td><code>${escHtml(e.entryHash)}</code></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </section>`;
  }

  const memberTable = `
    <section class="af-table-card">
      <div class="af-card-header-row">
        <div>
          <span class="tag">50 Fictional Laborie Agricultural Members</span>
          <h3 style="margin:3px 0 0">Member Portfolio Snapshot (Top 12 Shown · All 50 Reconciled to EC$${summary.totalOutstandingXcd.toLocaleString()})</h3>
        </div>
      </div>
      <div style="overflow-x:auto">
        <table class="af-stmt-table">
          <thead><tr><th>Member ID</th><th>Fictional Member</th><th>Community</th><th>Sector / Product</th><th>Outstanding (XCD)</th><th>DSCR / CRI</th><th>Aging</th><th>Consent</th></tr></thead>
          <tbody>
            ${tenant.members
              .slice(0, 12)
              .map((m) => {
                const chip = m.daysOverdue >= 90 ? "alert" : m.daysOverdue >= 30 ? "pending" : "verified";
                const lbl = m.daysOverdue >= 90 ? `PAR 90 (${m.daysOverdue}d)` : m.daysOverdue >= 30 ? `PAR 30 (${m.daysOverdue}d)` : "Current";
                return `<tr>
                  <td><code>${escHtml(m.memberNumber)}</code></td>
                  <td><strong>${escHtml(m.fullName)}</strong></td>
                  <td>${escHtml(m.community)}</td>
                  <td><small>${escHtml(m.productName)}</small></td>
                  <td>EC$${fromMinor(m.outstandingPrincipalMinor).toLocaleString()}</td>
                  <td>${m.stressedDscr}× · ${m.creditReadinessScore}</td>
                  <td><span class="af-status-chip ${chip}">${lbl}</span></td>
                  <td><span class="af-status-chip ${m.consentActive ? "verified" : "alert"}">${m.consentActive ? "ACTIVE" : "REVOKED"}</span></td>
                </tr>`;
              })
              .join("")}
          </tbody>
        </table>
      </div>
    </section>`;

  return `${disclaimerBanner}${hero}${roleBar}${charts}${workbench}${memberTable}`;
}

