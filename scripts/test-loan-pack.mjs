#!/usr/bin/env node
// GFP-Grow, Finance Prosper — Unit Tests for AI Automated OECS Loan Application & ECPCGC Dossier Engine (v4.6.0)

import assert from "node:assert/strict";
import {
  ECPCGC_PRODUCTS,
  OECS_LENDER_CATALOG,
  LOAN_PURPOSE_PRESETS,
  ECPCGC_EXCLUSION_ITEMS,
  WHAT_IF_SCENARIOS,
  createLoanPackState,
  recommendEcpcgcProduct,
  buildCompletedLoanPackage,
  computeAutoBankableFix,
  computeExecutionSealHash,
  evaluateBankComplianceGate,
  buildBankEmailDraft,
  buildPrintableLoanDossierHtml,
  renderLoanAutoPackPanel,
} from "../public/js/gfp-loan-pack-generator.js";

// 1. Verify Official ECPCGC Catalog & 21 Participating Lenders + Credit Desk Contacts
assert.equal(ECPCGC_PRODUCTS.length, 5, "Must include all 5 official ECPCGC guarantee products");
const ecpcgcLenders = OECS_LENDER_CATALOG.filter((l) => l.ecpcgcParticipating);
assert.equal(ecpcgcLenders.length, 21, `Expected 21 official ECPCGC participating lenders, found ${ecpcgcLenders.length}`);
for (const lender of OECS_LENDER_CATALOG) {
  assert.ok(lender.creditDeskEmail && lender.creditDeskEmail.includes("@"), `Lender ${lender.id} missing creditDeskEmail`);
  assert.ok(lender.regulator, `Lender ${lender.id} missing regulatory compliance standard`);
}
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
const pkgWomenUnsigned = buildCompletedLoanPackage(stWomen, {
  userName: "Marie-Claire Auguste",
  farmName: "Praslin Women's Sea Moss & Herbs Collective",
  territoryName: "Saint Lucia",
  parishName: "Praslin / Micoud",
  annualRevenueXcd: 125000,
  annualExpensesXcd: 72000,
  annualNoiXcd: 53000,
  passportId: "DFP-SLU-2026-WSC08",
});
assert.equal(pkgWomenUnsigned.ecpcgc.product.id, "taiwan_women");
assert.equal(pkgWomenUnsigned.ecpcgc.guaranteeAmountXcd, 25500, "85% of EC$30,000 = EC$25,500");
assert.equal(pkgWomenUnsigned.ecpcgc.borrowerCollateralReqXcd, 0, "TaiwanICDF requires 0% upfront collateral");
assert.equal(pkgWomenUnsigned.ecpcgc.borrowerEquityReqXcd, 0, "TaiwanICDF requires 0% equity injection");
assert.equal(pkgWomenUnsigned.ecpcgc.sinkingFundTargetXcd, 6000, "20% sinking fund over loan life = EC$6,000");
assert.equal(pkgWomenUnsigned.ecpcgc.year1GuaranteeFeeXcd, 382.5, "1.5% annual reducing fee on EC$25,500 = EC$382.50");
assert.equal(pkgWomenUnsigned.ecpcgc.overallEligible, true, "Healthy farm should pre-qualify for TaiwanICDF guarantee");
assert.equal(pkgWomenUnsigned.cashFlow12m.length, 12, "Must generate complete 12-month cash flow schedule");
assert.ok(pkgWomenUnsigned.completenessPct >= 50 && pkgWomenUnsigned.completenessPct <= 100);
assert.ok(pkgWomenUnsigned.applicant.nationalId.includes("PLACEHOLDER"), "Blank personal KYC must remain clear placeholder");

// 3B. Verify Bank Compliance Gate blocks unsigned digital submission, then passes after SHA-256 Digital Signature
const unsignedGate = evaluateBankComplianceGate(pkgWomenUnsigned);
assert.equal(unsignedGate.compliant, false, "Unsigned digital application must NOT pass bank compliance gate");
assert.equal(unsignedGate.passedCount, 7, "7 of 8 checks pass before digital signing");

// Apply Digital Signature + SHA-256 Seal
stWomen.execution.mode = "digital";
stWomen.execution.applicantSignMethod = "type";
stWomen.execution.applicantSignerName = "Marie-Claire Auguste";
stWomen.execution.applicantTypedSignature = "Marie-Claire Auguste";
stWomen.execution.applicantSigned = true;
stWomen.execution.applicantSignedAt = "2026-12-30 03:05:00 UTC";
const pkgWomenTemp = buildCompletedLoanPackage(stWomen, {
  userName: "Marie-Claire Auguste",
  farmName: "Praslin Women's Sea Moss & Herbs Collective",
  territoryName: "Saint Lucia",
  parishName: "Praslin / Micoud",
  annualRevenueXcd: 125000,
  annualExpensesXcd: 72000,
  annualNoiXcd: 53000,
  passportId: "DFP-SLU-2026-WSC08",
});
stWomen.execution.sealHash = await computeExecutionSealHash(pkgWomenTemp);
assert.equal(stWomen.execution.sealHash.length, 64, "SHA-256 execution seal must be 64 hex chars");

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
const signedGate = evaluateBankComplianceGate(pkgWomen);
assert.equal(signedGate.compliant, true, "Signed & SHA-256 sealed application must pass 8/8 bank compliance checks");
assert.equal(signedGate.passedCount, 8);

// 3C. Verify Bank Compliance Gate blocks missing Credit Bureau consent or PEP without details
stWomen.compliance.consentCreditBureau = false;
assert.equal(evaluateBankComplianceGate(buildCompletedLoanPackage(stWomen, {})).compliant, false, "Missing ECCU Credit Bureau consent must fail bank gate");
stWomen.compliance.consentCreditBureau = true;
stWomen.compliance.isPep = "Yes";
stWomen.compliance.pepDetails = "";
assert.equal(evaluateBankComplianceGate(buildCompletedLoanPackage(stWomen, {})).compliant, false, "PEP=Yes without details must fail AML bank gate");
stWomen.compliance.isPep = "No";

// 3D. Verify Bank Email Draft, Gmail Web Compose URL & RFC 822 .eml MIME Multipart Attachment
const emailDraft = buildBankEmailDraft(pkgWomen);
assert.equal(emailDraft.to, "info@sldb.lc");
assert.ok(emailDraft.subject.includes("Saint Lucia Development Bank"));
assert.ok(emailDraft.body.includes(stWomen.execution.sealHash), "Email body must include SHA-256 compliance seal");
assert.ok(emailDraft.mailtoUrl.startsWith("mailto:info%40sldb.lc?"));
assert.ok(emailDraft.gmailComposeUrl.startsWith("https://mail.google.com/mail/?view=cm&fs=1"));
assert.ok(emailDraft.emlContent.includes("MIME-Version: 1.0"));
assert.ok(emailDraft.emlContent.includes("Content-Disposition: attachment; filename="));
assert.ok(emailDraft.emlContent.includes("Content-Transfer-Encoding: base64"));

// 4. Verify Fisheries / Coastal Tier 2 E&S Trigger & In-Person Wet-Ink Branch Signing Mode
const stFish = createLoanPackState();
stFish.lenderId = "sldb";
stFish.purposeId = "fisheries_vessel_gear";
stFish.principalXcd = 75000;
stFish.execution.mode = "in_person";
const pkgFish = buildCompletedLoanPackage(stFish, { territoryName: "Saint Lucia", annualNoiXcd: 65000 });
assert.equal(pkgFish.preset.sector, "fisheries");
assert.equal(pkgFish.preset.coastalMarine, true);
assert.ok(pkgFish.ecpcgc.esRiskCategory.includes("Category B"), "Coastal fisheries must trigger Tier 2 Category B");
assert.equal(evaluateBankComplianceGate(pkgFish).compliant, true, "In-person wet-ink print mode must pass 8/8 bank compliance gate");
const wetInkHtml = buildPrintableLoanDossierHtml(pkgFish);
assert.ok(wetInkHtml.includes("WET-INK SIGNATURE (SIGN IN PERSON)"), "Wet-ink mode must render blank in-person signature boxes");
assert.ok(wetInkHtml.includes("For Official Bank / Credit Union Use Only"), "Must render Official Bank Use Only receipt/ID-sighting box");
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
assert.equal(pkgCu.delivery.recipientEmail, "loans@laboriecreditunion.com");
assert.ok(
  pkgCu.checklist.some((c) => c.doc.includes("Credit Union Membership Confirmation") && c.doc.includes("Shares")),
  "Credit Union application must include member share qualification checklist item"
);

// 6. Verify Printable Dossier HTML & In-App UI Renderer (including Tab 3 What-If Financials & Tab 5 Sign/Print/Email)
const printableHtml = buildPrintableLoanDossierHtml(pkgWomen);
assert.ok(printableHtml.includes("Document 1 · Bank &amp; Credit Union Compliant Agricultural &amp; Blue Economy Loan Application"));
assert.ok(printableHtml.includes("Section C — AML / CFT, PEP, FATCA &amp; Beneficial Ownership Disclosure"));
assert.ok(printableHtml.includes("Section D — Mandatory Statutory Declarations, ECCU Credit Bureau &amp; Data Consents"));
assert.ok(printableHtml.includes("ELECTRONIC EXECUTION INTEGRITY SEAL"));
assert.ok(printableHtml.includes(stWomen.execution.sealHash));
assert.ok(printableHtml.includes("Annex B1 — 3-Year Projected Profit &amp; Loss Statement"));
assert.ok(printableHtml.includes("Annex B2 — Opening &amp; 3-Year Projected Balance Sheet"));
assert.ok(printableHtml.includes("Annex B3 — ECCB / Bank &amp; Credit Union 8-Point Bankability"));
assert.ok(printableHtml.includes("Annex C1 — 12-Month Seasonal Cash-Flow Projection"));
assert.ok(printableHtml.includes("Annex C2 — Annual Loan Amortization"));
assert.ok(printableHtml.includes("Annex G — Bank Regulatory Compliance &amp; Execution Audit Certificate"));
assert.ok(printableHtml.includes("Document 2 · Eastern Caribbean Partial Credit Guarantee Corporation (ECPCGC) Pre-Submission Pack"));
assert.ok(printableHtml.includes("ECPCGC Annex 1 — Tier 1 Environmental &amp; Social (E&amp;S) Information Form"));
assert.ok(printableHtml.includes("Annex A — AI-Drafted Executive Business &amp; Market Plan"));
assert.ok(printableHtml.includes("Annex F — Official Documentary Checklist"));
assert.ok(printableHtml.includes("ECPCGC TaiwanICDF Women&#39;s Guarantee"));
assert.ok(printableHtml.includes("GFP-Grow, Finance Prosper"));

// 7. Verify 3-Year P&L, Double-Entry Balance Sheet Reconciliation (EC$0.00), What-If Stress Testing, Gap Detection & 1-Click Auto-Optimize to Bankable!
assert.equal(WHAT_IF_SCENARIOS.length, 4, "Must expose 4 interactive What-If scenarios");
assert.equal(pkgWomen.financialModel.incomeStatements.length, 3, "Must project 3-year P&L");
assert.equal(pkgWomen.financialModel.balanceSheets.length, 4, "Must produce Opening + 3-year Balance Sheets");
assert.equal(pkgWomen.financialModel.allBalanceSheetsBalanced, true, "All 4 Balance Sheets must balance to EC$0.00");
for (const bs of pkgWomen.financialModel.balanceSheets) {
  assert.equal(bs.imbalanceXcd, 0, `Balance Sheet ${bs.label} must have EC$0.00 imbalance`);
}
const lastAmort = pkgWomen.financialModel.amortizationSchedule.at(-1);
assert.equal(lastAmort.closingBalXcd, 0, "Loan amortization schedule must amortize to EC$0.00 at maturity");
assert.equal(pkgWomen.bankability.verdictCode, "bankable", "Healthy women-led TaiwanICDF case must pass 8/8 Bankable");
assert.equal(pkgWomen.bankability.passedCount, 8);

// 7B. Deliberately create an UNBANKABLE Tight-Cash / High-Debt Credit Union case -> verify Gaps detected -> Auto-Optimize to BANKABLE!
const stUnbankable = createLoanPackState();
stUnbankable.lenderId = "laborie_cu";
stUnbankable.principalXcd = 95000;
stUnbankable.termYears = 2;
stUnbankable.graceMonths = 0;
stUnbankable.creditUnionSharesXcd = 4000; // Short of 20% Credit Union share rule
stUnbankable.whatIf.scenarioId = "tight_cash";
stUnbankable.whatIf.yieldUpliftPct = -15;
stUnbankable.whatIf.priceChangePct = -5;
stUnbankable.whatIf.costChangePct = 18;
stUnbankable.whatIf.monthlyDrawingsXcd = 2600;

const pkgUnbankable = buildCompletedLoanPackage(stUnbankable, { territoryName: "Saint Lucia", annualRevenueXcd: 110000, annualExpensesXcd: 76000 });
assert.equal(pkgUnbankable.financialModel.allBalanceSheetsBalanced, true, "Even unbankable stress scenario must balance to EC$0.00!");
assert.equal(pkgUnbankable.bankability.verdictCode, "not_bankable", "Stressed over-leveraged loan must be flagged NOT YET BANKABLE");
assert.ok(pkgUnbankable.bankability.gaps.length >= 3, `Expected >=3 bankability gaps, got ${pkgUnbankable.bankability.gaps.length}`);
assert.ok(pkgUnbankable.bankability.gaps.every((g) => g.gapDetail && g.remediation), "Every gap must show exact shortfall & remediation");

const fixResult = computeAutoBankableFix(stUnbankable, { territoryName: "Saint Lucia", annualRevenueXcd: 110000, annualExpensesXcd: 76000 });
assert.equal(fixResult.alreadyBankable, false);
assert.ok(fixResult.changesApplied.length >= 2, "Auto-Optimize must explain concrete remediation steps");
assert.equal(fixResult.afterBankability.verdictCode, "bankable", `Auto-Optimize must achieve BANKABLE status (got ${fixResult.afterBankability.passedCount}/8)`);
assert.equal(fixResult.afterBankability.passedCount, 8);

stUnbankable.activeDocTab = "annexes";
const tab3Html = renderLoanAutoPackPanel(stUnbankable, { territoryName: "Saint Lucia" });
assert.ok(tab3Html.includes("lpWhatIfFinancialStudio"));
assert.ok(tab3Html.includes("__AF.lpAutoOptimizeBankable()"));
assert.ok(tab3Html.includes("__AF.lpApplyScenario("));
assert.ok(tab3Html.includes("__AF.lpUpdateWhatIf("));

stWomen.activeDocTab = "sign_send";
stWomen.execution.applicantSignMethod = "draw";
const panelHtml = renderLoanAutoPackPanel(stWomen, { userName: "Marie-Claire Auguste" });
assert.ok(panelHtml.includes("gfpLoanPackStudio"));
assert.ok(panelHtml.includes("lpSignSendStudio"));
assert.ok(panelHtml.includes("lpApplicantSigCanvas"));
assert.ok(panelHtml.includes("__AF.lpApplyDigitalSignature()"));
assert.ok(panelHtml.includes("__AF.lpEmailBank('gmail')"));
assert.ok(panelHtml.includes("__AF.lpDownloadEml()"));
assert.ok(panelHtml.includes("__AF.lpPrintDossier()"));
assert.ok(panelHtml.includes("__AF.lpVoiceAssist()"));

console.log(
  `LOAN PACK ENGINE TESTS PASSED: 5 ECPCGC products, 21 Participating Lenders + Credit Unions, ` +
    `3-Yr P&L, Double-Entry Balance Sheet (EC$0.00 Y0-Y3), What-If Stress Testing, Gap Detection -> Auto-Optimize (${pkgUnbankable.bankability.passedCount}/8 -> ${fixResult.afterBankability.passedCount}/8 BANKABLE), ` +
    `8/8 Bank Compliance Gate, SHA-256 Sealing & Email/.eml Dispatch verified!`
);
