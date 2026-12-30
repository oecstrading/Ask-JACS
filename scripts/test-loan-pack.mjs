#!/usr/bin/env node
// GFP-Grow, Finance Prosper — Unit Tests for AI Automated OECS Loan Application & ECPCGC Dossier Engine (v4.6.0)

import assert from "node:assert/strict";
import {
  ECPCGC_PRODUCTS,
  OECS_LENDER_CATALOG,
  LOAN_PURPOSE_PRESETS,
  ECPCGC_EXCLUSION_ITEMS,
  createLoanPackState,
  recommendEcpcgcProduct,
  buildCompletedLoanPackage,
  buildPrintableLoanDossierHtml,
  renderLoanAutoPackPanel,
} from "../public/js/gfp-loan-pack-generator.js";

// 1. Verify Official ECPCGC Catalog & 21 Participating Lenders
assert.equal(ECPCGC_PRODUCTS.length, 5, "Must include all 5 official ECPCGC guarantee products");
const ecpcgcLenders = OECS_LENDER_CATALOG.filter((l) => l.ecpcgcParticipating);
assert.equal(ecpcgcLenders.length, 21, `Expected 21 official ECPCGC participating lenders, found ${ecpcgcLenders.length}`);
assert.ok(LOAN_PURPOSE_PRESETS.length >= 6, "Must include >= 6 agricultural/fisheries/women-led loan presets");
assert.ok(ECPCGC_EXCLUSION_ITEMS.length >= 5, "Must encode World Bank / ECPCGC Exclusion List");

// 2. Verify ECPCGC Product Auto-Recommendation Logic
assert.equal(
  recommendEcpcgcProduct({ principalXcd: 35000, operatingMonths: 24, womenOwned: true, purposeId: "women_micro_growth" }).id,
  "taiwan_women",
  "Women-owned <= EC$40K should match TaiwanICDF Women's Guarantee (85% cover, 0% collateral)"
);
assert.equal(
  recommendEcpcgcProduct({ principalXcd: 45000, operatingMonths: 36, womenOwned: false, purposeId: "solar_iot_greenhouse" }).id,
  "msme_growth",
  "Smallholder <= EC$50K should match MSME Growth Guarantee (80% cover, 0% upfront collateral)"
);
assert.equal(
  recommendEcpcgcProduct({ principalXcd: 80000, operatingMonths: 12, womenOwned: false, purposeId: "livestock_poultry" }).id,
  "startup",
  "Enterprise operating 3-24 months <= EC$100K should match Start-Up Guarantee (80% cover)"
);
assert.equal(
  recommendEcpcgcProduct({ principalXcd: 150000, operatingMonths: 48, womenOwned: false, purposeId: "seamoss_export_enterprise" }).id,
  "working_capital",
  "Operating enterprise <= EC$200K working capital/sea moss should match Working Capital Guarantee (80% cover)"
);
assert.equal(
  recommendEcpcgcProduct({ principalXcd: 320000, operatingMonths: 60, womenOwned: false, purposeId: "fisheries_vessel_gear" }).id,
  "classic",
  "Larger capital facility > EC$200K should match Classic Guarantee (75% cover, up to EC$750K)"
);

// 3. Verify Full Package Generation — Women-Led TaiwanICDF 85% Zero-Collateral Case
const stWomen = createLoanPackState();
stWomen.lenderId = "sldb";
stWomen.purposeId = "women_micro_growth";
stWomen.principalXcd = 30000;
stWomen.womenOwned = true;
const pkgWomen = buildCompletedLoanPackage(stWomen, {
  userName: "Marie-Claire Auguste",
  farmName: "Praslin Women's Sea Moss & Herbs Collective",
  territoryName: "Saint Lucia",
  parishName: "Praslin / Micoud",
  annualRevenueXcd: 125000,
  annualExpensesXcd: 72000,
  annualNoiXcd: 53000,
  passportId: "DFP-SLU-2026-WSC08",
});
assert.equal(pkgWomen.ecpcgc.product.id, "taiwan_women");
assert.equal(pkgWomen.ecpcgc.guaranteeAmountXcd, 25500, "85% of EC$30,000 = EC$25,500");
assert.equal(pkgWomen.ecpcgc.borrowerCollateralReqXcd, 0, "TaiwanICDF requires 0% upfront collateral");
assert.equal(pkgWomen.ecpcgc.borrowerEquityReqXcd, 0, "TaiwanICDF requires 0% equity injection");
assert.equal(pkgWomen.ecpcgc.sinkingFundTargetXcd, 6000, "20% sinking fund over loan life = EC$6,000");
assert.equal(pkgWomen.ecpcgc.year1GuaranteeFeeXcd, 382.5, "1.5% annual reducing fee on EC$25,500 = EC$382.50");
assert.equal(pkgWomen.ecpcgc.overallEligible, true, "Healthy farm should pre-qualify for TaiwanICDF guarantee");
assert.equal(pkgWomen.cashFlow12m.length, 12, "Must generate complete 12-month cash flow schedule");
assert.ok(pkgWomen.completenessPct >= 50 && pkgWomen.completenessPct <= 100);
assert.ok(pkgWomen.applicant.nationalId.includes("PLACEHOLDER"), "Blank personal KYC must remain clear placeholder");

// 4. Verify Fisheries / Coastal Tier 2 E&S Trigger & SLDB Fisheries Checklist
const stFish = createLoanPackState();
stFish.lenderId = "sldb";
stFish.purposeId = "fisheries_vessel_gear";
stFish.principalXcd = 75000;
const pkgFish = buildCompletedLoanPackage(stFish, { territoryName: "Saint Lucia", annualNoiXcd: 65000 });
assert.equal(pkgFish.preset.sector, "fisheries");
assert.equal(pkgFish.preset.coastalMarine, true);
assert.ok(pkgFish.ecpcgc.esRiskCategory.includes("Category B"), "Coastal fisheries must trigger Tier 2 Category B");
assert.ok(
  pkgFish.checklist.some((c) => c.doc.includes("Department of Fisheries Status Report")),
  "SLDB fisheries loan must include Department of Fisheries Status Report checklist item"
);

// 5. Verify Credit Union (Emortelle) Share Requirement Checklist
const stCu = createLoanPackState();
stCu.lenderId = "laborie_cu";
stCu.purposeId = "crop_working_capital";
stCu.principalXcd = 35000;
const pkgCu = buildCompletedLoanPackage(stCu, { territoryName: "Saint Lucia" });
assert.equal(pkgCu.lender.type, "credit_union");
assert.ok(
  pkgCu.checklist.some((c) => c.doc.includes("Credit Union Membership Confirmation") && c.doc.includes("Shares")),
  "Credit Union application must include member share qualification checklist item"
);

// 6. Verify Printable Dossier HTML & In-App UI Renderer
const printableHtml = buildPrintableLoanDossierHtml(pkgWomen);
assert.ok(printableHtml.includes("Document 1 · Standardized OECS Agricultural &amp; Blue Economy Loan Application"));
assert.ok(printableHtml.includes("Document 2 · Eastern Caribbean Partial Credit Guarantee Corporation (ECPCGC) Pre-Submission Pack"));
assert.ok(printableHtml.includes("ECPCGC Annex 1 — Tier 1 Environmental &amp; Social (E&amp;S) Information Form"));
assert.ok(printableHtml.includes("Annex A — AI-Drafted Executive Business &amp; Market Plan"));
assert.ok(printableHtml.includes("Annex F — Official Documentary Checklist"));
assert.ok(printableHtml.includes("ECPCGC TaiwanICDF Women&#39;s Guarantee"));
assert.ok(printableHtml.includes("GFP-Grow, Finance Prosper"));

const panelHtml = renderLoanAutoPackPanel(stWomen, { userName: "Marie-Claire Auguste" });
assert.ok(panelHtml.includes("gfpLoanPackStudio"));
assert.ok(panelHtml.includes("__AF.lpPrintDossier()"));
assert.ok(panelHtml.includes("__AF.lpVoiceAssist()"));

console.log(
  `LOAN PACK ENGINE TESTS PASSED: 5 ECPCGC products, 21 Participating Lenders + Credit Unions, ` +
    `TaiwanICDF 85% 0%-collateral math, SLDB Fisheries Tier 2 E&S, Emortelle CU shares, 12-mo cash flow & PDF dossier HTML verified!`
);
