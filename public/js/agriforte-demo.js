/**
 * GFP-Grow, Finance Prosper — Editable 3-Year USD Investment Model (Prompt 24) &
 * Isolated No-Registration Public Demo Dataset (Prompt 25).
 *
 * Includes 50 internally consistent fictional Caribbean farms anchored by:
 * - Green Valley Farm: 5 acres, EC$120,000 sales, EC$85,000 expenses, EC$35,000 surplus,
 *   EC$50,000 loan @ 8% annual interest for 5 years.
 * - 5 fictional lenders, fictional regional supermarket buyer ("Island Fresh Markets (Demo)" —
 *   never claiming Massy as a contracted customer), cooperatives, extension officers, and 24-month history.
 */

import { createAccountingBook, postJournal, toMinor } from "./agriforte-accounting.js";
import { calculateLoanAssessment, calculateCreditReadiness } from "./agriforte-finance-passport.js";

export const DEFAULT_INVESTMENT_MODEL = {
  fundingEnvelopeUsd: 250000, // Separate from lender loan capital!
  year1RevenueUsd: 70000,
  year2RevenueUsd: 244000,
  year1CostUsd: 180000,
  year2CostUsd: 230000,
  year3CostUsd: 320000,
  // Year 3 editable commercial drivers (sum to $460,000 base case):
  y3Banks: 5,
  y3BankMonthlyUsd: 2500, // 5 × 2,500 × 12 = $150,000
  y3CreditUnions: 10,
  y3CreditUnionMonthlyUsd: 750, // 10 × 750 × 12 = $90,000
  y3ProFarmers: 1000,
  y3FarmerMonthlyUsd: 10, // 1,000 × 10 × 12 = $120,000
  y3Packages: 2000,
  y3PackagePriceUsd: 50, // 2,000 × 50 = $100,000
};

export const FUNDING_ENVELOPE_ALLOCATION = [
  { category: "Farm ERP & Double-Entry Accounting", pct: 24, amountUsd: 60000 },
  { category: "Digital Farm Passport & Lender Suite", pct: 20, amountUsd: 50000 },
  { category: "AskJACS AI & Vision-First Accessibility", pct: 12, amountUsd: 30000 },
  { category: "Security, Privacy & Independent QA", pct: 12, amountUsd: 30000 },
  { category: "Onboarding & Saint Lucia 12-Month Pilot", pct: 12, amountUsd: 30000 },
  { category: "Partnerships & Interoperability Adapters", pct: 8, amountUsd: 20000 },
  { category: "Cloud Infrastructure & Administration", pct: 6, amountUsd: 15000 },
  { category: "Contingency Reserve", pct: 6, amountUsd: 15000 },
];

export function computeThreeYearInvestmentModel(input = DEFAULT_INVESTMENT_MODEL) {
  const m = { ...DEFAULT_INVESTMENT_MODEL, ...input };
  const y3BanksRev = Math.round(Number(m.y3Banks) * Number(m.y3BankMonthlyUsd) * 12);
  const y3CreditUnionsRev = Math.round(Number(m.y3CreditUnions) * Number(m.y3CreditUnionMonthlyUsd) * 12);
  const y3FarmersRev = Math.round(Number(m.y3ProFarmers) * Number(m.y3FarmerMonthlyUsd) * 12);
  const y3PackagesRev = Math.round(Number(m.y3Packages) * Number(m.y3PackagePriceUsd));
  const year3RevenueUsd = y3BanksRev + y3CreditUnionsRev + y3FarmersRev + y3PackagesRev;

  const years = [
    {
      year: 1,
      revenueUsd: Number(m.year1RevenueUsd),
      costUsd: Number(m.year1CostUsd),
      surplusUsd: Number(m.year1RevenueUsd) - Number(m.year1CostUsd),
    },
    {
      year: 2,
      revenueUsd: Number(m.year2RevenueUsd),
      costUsd: Number(m.year2CostUsd),
      surplusUsd: Number(m.year2RevenueUsd) - Number(m.year2CostUsd),
    },
    {
      year: 3,
      revenueUsd: year3RevenueUsd,
      costUsd: Number(m.year3CostUsd),
      surplusUsd: year3RevenueUsd - Number(m.year3CostUsd),
    },
  ];

  let cumulativeCashUsd = Number(m.fundingEnvelopeUsd);
  for (const row of years) {
    row.marginPct = row.revenueUsd > 0 ? Number(((row.surplusUsd / row.revenueUsd) * 100).toFixed(1)) : 0;
    cumulativeCashUsd += row.surplusUsd;
    row.endingCashUsd = cumulativeCashUsd;
  }

  return {
    assumptions: m,
    fundingEnvelopeUsd: Number(m.fundingEnvelopeUsd),
    allocation: FUNDING_ENVELOPE_ALLOCATION,
    year3Drivers: {
      banksRevUsd: y3BanksRev,
      creditUnionsRevUsd: y3CreditUnionsRev,
      farmersRevUsd: y3FarmersRev,
      packagesRevUsd: y3PackagesRev,
      totalUsd: year3RevenueUsd,
    },
    years,
    year3RevenueUsd,
    year3SurplusUsd: years[2].surplusUsd,
    year3MarginPct: years[2].marginPct,
    breakEvenYear: years.find((y) => y.surplusUsd >= 0)?.year || null,
    disclosure:
      "Illustrative 3-Year USD Operating Projection (not actuals or guaranteed investor returns). Pilot funding envelope (US$250k) is reconciled separately from institutional lender loan capital.",
  };
}

export const DEMO_FICTIONAL_LENDERS = [
  { id: "lender-piton-cu", name: "Piton Community Credit Union (Fictional Demo)", type: "Credit Union", territory: "Saint Lucia" },
  { id: "lender-carib-dev", name: "Eastern Caribbean AgriBank (Fictional Demo)", type: "Development Bank", territory: "Saint Lucia" },
  { id: "lender-spice-coop", name: "Spice Isle Rural Finance Co-op (Fictional Demo)", type: "Credit Union", territory: "Grenada" },
  { id: "lender-nature-bank", name: "Nature Isle Commercial Bank (Fictional Demo)", type: "Commercial Bank", territory: "Dominica" },
  { id: "lender-svg-agri", name: "Windward Growers Credit Facility (Fictional Demo)", type: "Agri-Fund", territory: "St. Vincent & the Grenadines" },
];

export const DEMO_FICTIONAL_BUYERS = [
  {
    id: "buyer-island-fresh",
    name: "Island Fresh Markets (Fictional Demo Supermarket)",
    type: "Supermarket Chain (Demo)",
    weeklyDemandKg: 800,
    farmCapacityKg: 600,
    pricePerKgXcd: 5.0,
    contractWeeks: 12,
    indicativeContractXcd: 36000,
    note: "Fictional supermarket demonstration entity — not a real Massy or third-party commitment.",
  },
  {
    id: "buyer-bayview-resort",
    name: "Bayview Heritage Resort & Kitchens (Fictional Demo)",
    type: "Hospitality / HoReCa (Demo)",
    weeklyDemandKg: 350,
    farmCapacityKg: 300,
    pricePerKgXcd: 6.2,
    contractWeeks: 12,
    indicativeContractXcd: 22320,
    note: "Fictional hospitality buyer for forward procurement simulation.",
  },
];

const DEMO_PARISHES = [
  "Dennery",
  "Mabouya Valley",
  "Vieux Fort",
  "Micoud",
  "Soufrière",
  "Choiseul",
  "Babonneau",
  "Gros Islet",
  "Roseau",
  "St. George",
];
const DEMO_CROPS = [
  "Tomatoes & Sweet Peppers",
  "Dasheen & Root Crops",
  "Sweet Potato & Yam",
  "Bananas & Plantains",
  "Broiler Poultry & Eggs",
  "Cocoa & Tree Crops",
  "Cabbage & Leafy Greens",
];

/**
 * Generates 50 internally consistent fictional Caribbean farms anchored by Green Valley Farm.
 */
export function generateFictionalDemoFarms() {
  const farms = [
    {
      id: "demo-farm-01",
      name: "Green Valley Farm (Demo)",
      farmerName: "Marcus Antoine (Demo)",
      parish: "Dennery",
      territory: "Saint Lucia",
      acres: 5.0,
      primaryCrop: "Tomatoes & Sweet Peppers",
      annualSalesXcd: 120000,
      annualExpensesXcd: 85000,
      annualSurplusXcd: 35000,
      loanPrincipalXcd: 50000,
      outstandingPrincipalMinor: toMinor(50000),
      loanRatePct: 8,
      loanYears: 5,
      daysOverdue: 0,
      forecastShortfallFlag: false,
      lenderOrgId: "lender-piton-cu",
      monthsOfHistory: 24,
      isSampleData: true,
    },
  ];

  for (let i = 2; i <= 50; i += 1) {
    const parish = DEMO_PARISHES[(i - 1) % DEMO_PARISHES.length];
    const primaryCrop = DEMO_CROPS[(i - 1) % DEMO_CROPS.length];
    const lender = DEMO_FICTIONAL_LENDERS[(i - 1) % DEMO_FICTIONAL_LENDERS.length];
    const acres = Number((1.5 + ((i * 7) % 14) * 0.5).toFixed(1));
    const annualSalesXcd = Math.round(28000 + acres * 16500);
    const annualExpensesXcd = Math.round(annualSalesXcd * (0.64 + ((i % 5) * 0.03)));
    const annualSurplusXcd = annualSalesXcd - annualExpensesXcd;
    const loanPrincipalXcd = Math.round(12000 + ((i * 3500) % 48000));
    const daysOverdue = i % 17 === 0 ? 95 : i % 11 === 0 ? 42 : 0;

    farms.push({
      id: `demo-farm-${String(i).padStart(2, "0")}`,
      name: `${parish} Valley Plot #${i} (Demo)`,
      farmerName: `Grower ${String(i).padStart(2, "0")} (Fictional)`,
      parish,
      territory: parish === "Roseau" ? "Dominica" : parish === "St. George" ? "Grenada" : "Saint Lucia",
      acres,
      primaryCrop,
      annualSalesXcd,
      annualExpensesXcd,
      annualSurplusXcd,
      loanPrincipalXcd,
      outstandingPrincipalMinor: toMinor(Math.round(loanPrincipalXcd * 0.78)),
      loanRatePct: 8 + (i % 3),
      loanYears: 4 + (i % 2),
      daysOverdue,
      forecastShortfallFlag: i % 9 === 0,
      lenderOrgId: lender.id,
      monthsOfHistory: 24,
      isSampleData: true,
    });
  }

  return farms;
}

/**
 * Creates a clean, isolated, 1-click-resettable GFP-Grow, Finance Prosper demo workspace anchored on Green Valley Farm.
 */
export function createIsolatedDemoState() {
  const book = createAccountingBook({
    farmName: "Green Valley Farm (Demo)",
    template: "mixed",
    currency: "XCD",
    basis: "accrual",
  });

  // Opening capital & cash (EC$25,000) + 12-month Green Valley totals (EC$120,000 sales, EC$85,000 operating costs = EC$35,000 surplus)
  postJournal(book, {
    idempotencyKey: "demo-gv-opening-2026-01",
    entryDate: "2026-01-01",
    description: "Opening farm capital & operating bank balance (Fictional Demo)",
    party: "Marcus Antoine (Demo)",
    source: "demo_seed",
    lines: [
      { accountCode: "1010", debitMinor: toMinor(20000), creditMinor: 0, memo: "Opening bank balance" },
      { accountCode: "1000", debitMinor: toMinor(5000), creditMinor: 0, memo: "Opening field cash float" },
      { accountCode: "3000", debitMinor: 0, creditMinor: toMinor(25000), memo: "Owner opening capital" },
    ],
  });

  postJournal(book, {
    idempotencyKey: "demo-gv-sales-2026-q1q4",
    entryDate: "2026-11-15",
    description: "Annualized tomato & sweet pepper harvest sales — Island Fresh Markets (Demo)",
    party: "Island Fresh Markets (Demo)",
    source: "demo_seed",
    lines: [
      { accountCode: "1010", debitMinor: toMinor(108000), creditMinor: 0, memo: "Bank receipts from buyer" },
      { accountCode: "1100", debitMinor: toMinor(12000), creditMinor: 0, memo: "30-day invoice receivable" },
      { accountCode: "4000", debitMinor: 0, creditMinor: toMinor(120000), memo: "Green Valley annual crop sales" },
    ],
  });

  postJournal(book, {
    idempotencyKey: "demo-gv-expenses-2026",
    entryDate: "2026-11-20",
    description: "Annual crop inputs, fertilizer, irrigation & field labour (Fictional Demo)",
    party: "Dennery Agro-Inputs (Demo)",
    source: "demo_seed",
    lines: [
      { accountCode: "5000", debitMinor: toMinor(14000), creditMinor: 0, memo: "Hybrid tomato & pepper seedlings" },
      { accountCode: "5100", debitMinor: toMinor(22000), creditMinor: 0, memo: "Fertigation & compost inputs" },
      { accountCode: "5300", debitMinor: toMinor(35000), creditMinor: 0, memo: "Field labour & harvest wages" },
      { accountCode: "5400", debitMinor: toMinor(14000), creditMinor: 0, memo: "Drip irrigation, crates & transport" },
      { accountCode: "1010", debitMinor: 0, creditMinor: toMinor(80000), memo: "Paid from operating bank" },
      { accountCode: "2000", debitMinor: 0, creditMinor: toMinor(5000), memo: "Supplier credit balance" },
    ],
  });

  const passport = {
    farmId: "demo-farm-01",
    farmOwnerId: "demo-farmer-uid",
    farmName: "Green Valley Farm (Demo)",
    farmerName: "Marcus Antoine (Demo)",
    territory: "Saint Lucia",
    parish: "Dennery",
    acres: 5.0,
    tenure: "Registered Agricultural Lease (Sample Record)",
    coordinates: "13.9142 N, 60.8965 W (Illustrative Demo Point)",
    evidenceItems: [
      {
        id: "ev-01",
        title: "Farmer ID & Ministry Registration Card (Sample)",
        category: "identity",
        status: "third_party_confirmed",
        sha256: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        reviewerName: "Ext. Officer D. Joseph (Demo)",
        reviewerRole: "extension_officer",
        reviewedAt: "2026-10-12T14:20:00Z",
        expiresAt: "2027-10-12",
        version: 2,
      },
      {
        id: "ev-02",
        title: "Land Tenure & 5-Acre Plot Boundary Sketch (Sample)",
        category: "tenure",
        status: "field_verified",
        sha256: "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
        reviewerName: "Ext. Officer D. Joseph (Demo)",
        reviewerRole: "extension_officer",
        reviewedAt: "2026-10-15T09:10:00Z",
        expiresAt: "2027-10-15",
        version: 2,
      },
      {
        id: "ev-03",
        title: "12-Month Bank Statement Reconciliation (Sample)",
        category: "bank_reconciliation",
        status: "bank_reconciled",
        sha256: "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
        reviewerName: "C. Baptiste CPA (Demo)",
        reviewerRole: "accountant",
        reviewedAt: "2026-11-25T16:00:00Z",
        expiresAt: "2027-05-25",
        version: 2,
      },
      {
        id: "ev-04",
        title: "Island Fresh Markets 12-Week Purchase Commitment (Sample)",
        category: "contract",
        status: "document_supported",
        sha256: "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
        reviewerName: null,
        reviewerRole: null,
        reviewedAt: null,
        expiresAt: "2027-03-31",
        version: 1,
      },
      {
        id: "ev-05",
        title: "Drip Irrigation & Storm Drainage Field Inspection (Sample)",
        category: "field_inspection",
        status: "self_reported",
        sha256: "7902699be42c8a8e46fbbb4501726517e86b22c56a189f7625a6da49081b2451",
        reviewerName: null,
        reviewerRole: null,
        reviewedAt: null,
        expiresAt: "2027-06-30",
        version: 1,
      },
    ],
    consents: [
      {
        id: "CNS-1",
        recipientOrgId: "lender-piton-cu",
        recipientName: "Piton Community Credit Union (Fictional Demo)",
        purpose: "EC$50,000 Working Capital & Drip Expansion Loan Review",
        scope: ["passport", "financials", "bank_reconciliation", "contracts"],
        status: "active",
        grantedAt: "2026-11-28T10:00:00Z",
        expiresAt: "2027-02-28",
        revokedAt: null,
      },
    ],
    auditTrail: [
      {
        id: "AUD-1",
        at: "2026-11-28T10:00:00Z",
        actor: "Marcus Antoine (Demo)",
        action: "Granted consent to Piton Community Credit Union (Fictional Demo)",
      },
    ],
  };

  const loanInput = {
    principalXcd: 50000,
    annualRatePct: 8,
    termYears: 5,
    graceMonths: 0,
    annualNetOperatingIncomeXcd: 35000,
    annualRevenueXcd: 120000,
    revenueShockPct: 10,
    costShockPct: 5,
    rateShockPct: 0,
  };

  const loanStageIdx = 3; // Credit Analysis ready for simulated committee review
  const loanAssessment = calculateLoanAssessment(loanInput);
  const creditReadiness = calculateCreditReadiness({
    financial: 82,
    cashFlow: loanAssessment.dscr >= 1.5 ? 86 : 74,
    production: 80,
    evidence: 76,
    market: 78,
    climate: 72,
  });

  return {
    isolatedDemoActive: true,
    tourRole: "farmer",
    book,
    passport,
    loanInput,
    loanStageIdx,
    loanDisbursed: false,
    repaymentsRecorded: 0,
    buyerCommitmentAccepted: false,
    farms: generateFictionalDemoFarms(),
    lenders: DEMO_FICTIONAL_LENDERS,
    buyers: DEMO_FICTIONAL_BUYERS,
    investmentAssumptions: { ...DEFAULT_INVESTMENT_MODEL },
    creditReadiness,
    bankCsvDraft: `Date,Description,Amount,Reference\n2026-11-15,Island Fresh Markets Receipt,108000.00,IFM-2026-11\n2026-11-20,Dennery Agro-Inputs Payment,-80000.00,DAI-8841`,
    lastBankRec: null,
    aiDraft: null,
  };
}
