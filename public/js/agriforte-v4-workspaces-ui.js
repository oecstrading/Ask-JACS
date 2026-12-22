// ============================================================================
// GFP-GROW, FINANCE PROSPER V4.0 — PROMPT 65 & COMMERCIAL EDITION WORKSPACE UI
// Part A: Authoritative Competitive Benchmarking Matrix (10 Platforms × 16 Dims)
// Part B: 8 Differentiated Commercial Product Workspaces (Direct URLs)
// Part C: Integrated Saint Lucia Demonstration Ecosystem (Preserving 50-Farm Set)
// Part E: Permanent Marketing Claims Traceability Matrix + Unverified Gate
// Unified Interactive Commercial UI Renderer (Page 18 + ?workspace=<slug>)
// ============================================================================

import {
  SUPPORTED_ENTERPRISE_TYPES,
  ONBOARDING_CHANNELS,
  MIGRATION_IMPORT_TEMPLATES,
} from "./agriforte-v4-onboarding-ingest.js";
import {
  SUPPORTED_EQUIPMENT_CATEGORIES,
  CARIBBEAN_JURISDICTIONS_REGISTRY,
  REGULATORY_RULES_LEDGER,
  computeEquipmentFleetRoi,
} from "./agriforte-v4-commerce-compliance-iot.js";
import {
  COMMERCIAL_GROWTH_AGENTS,
  SAAS_SUBSCRIPTION_PACKAGES,
  getSupportAnalytics,
  runSaasProfitabilitySimulation,
} from "./agriforte-v4-commercial-saas.js";

const STAGING_BASE = "https://askfordy--agriforte-staging-lxnac1a5.web.app";

// ── PART A: COMPETITIVE BENCHMARKING MATRIX (RESEARCHED 2026-12-21) ──────────
export const COMPETITIVE_BENCHMARK_DATE = "2026-12-21";

export const COMPETITIVE_BENCHMARK_MATRIX = [
  {
    platform: "AGRIVI",
    primaryFocus: "Enterprise Crop Farm Management & AI Workforce",
    pricingNote: "Custom enterprise quotes (commercial farm tiers)",
    sourceUrl: "https://www.agrivi.com/products",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "Strong",
      fisheriesMgmt: "None",
      aquacultureMgmt: "None",
      accounting: "Cost tracking (external GL)",
      financialIntel: "Profitability analytics",
      lendingIntegration: "Limited",
      insuranceReadiness: "Partial",
      cooperativeMgmt: "Enterprise multi-farm",
      marketplace: "None",
      traceability: "Strong (crop lots)",
      offline: "Mobile offline sync",
      accessibility: "Standard web/mobile",
      aiAutomation: "Strong (AGRIVI AI Engage)",
      regionalLocalization: "Global / EU focus",
      affordability: "Mid-to-Enterprise",
      institutionalReporting: "Strong (agribusiness)",
    },
  },
  {
    platform: "Farmbrite",
    primaryFocus: "Small-to-Mid Crop & Livestock Management",
    pricingNote: "US$29–$109/mo published tiers (Dec 2026)",
    sourceUrl: "https://www.farmbrite.com/pricing",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "Strong",
      fisheriesMgmt: "None",
      aquacultureMgmt: "None",
      accounting: "Cash/schedule F bookkeeping",
      financialIntel: "Basic P&L",
      lendingIntegration: "None",
      insuranceReadiness: "None",
      cooperativeMgmt: "None",
      marketplace: "Direct farm store",
      traceability: "Basic lot tags",
      offline: "Mobile offline beta/basic",
      accessibility: "Standard",
      aiAutomation: "Limited",
      regionalLocalization: "North America focus",
      affordability: "Moderate (US$29+/mo)",
      institutionalReporting: "None",
    },
  },
  {
    platform: "John Deere Operations Center",
    primaryFocus: "Precision Machinery Telematics & Row-Crop Agronomy",
    pricingNote: "Free core portal; tied to JD hardware & paid partner add-ons",
    sourceUrl: "https://www.deere.com/en-us/products-solutions/technology-solutions/precision-ag-technology/operations-center",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "Strong (mechanized row crops)",
      fisheriesMgmt: "None",
      aquacultureMgmt: "None",
      accounting: "Via partners (e.g. Harvest Profit)",
      financialIntel: "Partner add-ons",
      lendingIntegration: "John Deere Financial (OEM)",
      insuranceReadiness: "Field boundary/yield data",
      cooperativeMgmt: "Dealer/agronomist sharing",
      marketplace: "None",
      traceability: "Field operation logs",
      offline: "In-cab sync",
      accessibility: "Standard",
      aiAutomation: "Machine optimization",
      regionalLocalization: "Global mechanized markets",
      affordability: "High capex hardware dependency",
      institutionalReporting: "Equipment fleet analytics",
    },
  },
  {
    platform: "ABALOBI",
    primaryFocus: "Small-Scale Fisheries Catch Logging & Traceable Seafood Market",
    pricingNote: "NPO / Social Enterprise & programme-funded deployments",
    sourceUrl: "https://abalobi.org/monitor/",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "None",
      fisheriesMgmt: "Strong (small-scale catch)",
      aquacultureMgmt: "Limited",
      accounting: "Basic fisher income/expense log",
      financialIntel: "Proof-of-income records",
      lendingIntegration: "Partner inclusion pilots",
      insuranceReadiness: "Limited",
      cooperativeMgmt: "Strong (fisher collectives)",
      marketplace: "Strong (Fish With A Story)",
      traceability: "Strong (hook-to-cook QR)",
      offline: "Strong (offline-first mobile)",
      accessibility: "Multilingual fisher UX",
      aiAutomation: "Limited",
      regionalLocalization: "South Africa & global SIDS pilots",
      affordability: "High (programme-subsidized)",
      institutionalReporting: "Strong (ABALOBI Monitor)",
    },
  },
  {
    platform: "Aquanetix",
    primaryFocus: "Commercial Aquaculture Farm Management (Fish & Shrimp)",
    pricingNote: "SaaS per farm/cage quote",
    sourceUrl: "https://aquanetix.co.uk/aquaculture-software-benefits-platform.html",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "None",
      fisheriesMgmt: "None",
      aquacultureMgmt: "Strong (biomass, FCR, cages)",
      accounting: "Production cost tracking",
      financialIntel: "Biomass/FCR economics",
      lendingIntegration: "None",
      insuranceReadiness: "Mortality records",
      cooperativeMgmt: "None",
      marketplace: "None",
      traceability: "Batch harvest logs",
      offline: "Mobile offline capture",
      accessibility: "Standard",
      aiAutomation: "Growth/feeding models",
      regionalLocalization: "Global aquaculture",
      affordability: "Commercial SaaS",
      institutionalReporting: "Multi-site aquaculture",
    },
  },
  {
    platform: "QuickBooks Online",
    primaryFocus: "General SMB Double-Entry Cloud Accounting",
    pricingNote: "US$38–$340/mo list price (Intuit Aug/Oct 2026 schedule)",
    sourceUrl: "https://quickbooks.intuit.com/global/pricing/",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "None (generic)",
      fisheriesMgmt: "None",
      aquacultureMgmt: "None",
      accounting: "Industry benchmark GL",
      financialIntel: "Strong SMB reporting",
      lendingIntegration: "US/UK lending apps",
      insuranceReadiness: "None",
      cooperativeMgmt: "None",
      marketplace: "None",
      traceability: "None",
      offline: "Online-dependent",
      accessibility: "Standard WCAG web",
      aiAutomation: "Receipt/categorization AI",
      regionalLocalization: "US/Global (limited OECS tax)",
      affordability: "Expensive for OECS smallholders",
      institutionalReporting: "Accountant portal",
    },
  },
  {
    platform: "Odoo",
    primaryFocus: "Modular Open-Source & Enterprise All-in-One ERP",
    pricingNote: "One App Free; Standard US$31.10/user/mo billed yearly (Dec 2026)",
    sourceUrl: "https://www.odoo.com/pricing",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "Via third-party modules",
      fisheriesMgmt: "None native",
      aquacultureMgmt: "None native",
      accounting: "Strong full ERP GL",
      financialIntel: "Strong BI/analytics",
      lendingIntegration: "None native",
      insuranceReadiness: "None native",
      cooperativeMgmt: "Custom configuration",
      marketplace: "eCommerce / B2B portal",
      traceability: "Strong lot/serial numbers",
      offline: "POS offline only",
      accessibility: "Standard ERP UI",
      aiAutomation: "Growing ERP copilots",
      regionalLocalization: "100+ fiscal packs (OECS custom)",
      affordability: "Moderate per user + setup cost",
      institutionalReporting: "Multi-company ERP",
    },
  },
  {
    platform: "Mambu",
    primaryFocus: "Cloud-Native Composable Core Banking & Lending Engine",
    pricingNote: "Enterprise institutional SaaS + usage consumption (custom quote)",
    sourceUrl: "https://mambu.com/en/cloud-banking-platform",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "None",
      fisheriesMgmt: "None",
      aquacultureMgmt: "None",
      accounting: "Banking sub-ledger",
      financialIntel: "Portfolio & risk analytics",
      lendingIntegration: "Industry-leading core banking",
      insuranceReadiness: "Via API partners",
      cooperativeMgmt: "Credit union core banking",
      marketplace: "None",
      traceability: "Banking audit trail",
      offline: "Cloud API only",
      accessibility: "Enterprise banking UI",
      aiAutomation: "Mambu Intelligent Core",
      regionalLocalization: "Global banking (65+ countries)",
      affordability: "Enterprise banks only",
      institutionalReporting: "Strong regulatory banking",
    },
  },
  {
    platform: "Global Fishing Watch",
    primaryFocus: "Satellite AIS/Radar Ocean Transparency & Marine Governance",
    pricingNote: "Free public non-profit ocean transparency platform",
    sourceUrl: "https://globalfishingwatch.org/",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "None",
      fisheriesMgmt: "Macro vessel tracking (AIS/SAR)",
      aquacultureMgmt: "None",
      accounting: "None",
      financialIntel: "None",
      lendingIntegration: "None",
      insuranceReadiness: "None",
      cooperativeMgmt: "None",
      marketplace: "None",
      traceability: "Vessel activity transparency",
      offline: "Web/API only",
      accessibility: "Standard GIS web",
      aiAutomation: "Satellite ML vessel detection",
      regionalLocalization: "Global oceans",
      affordability: "Free public data",
      institutionalReporting: "Strong national marine oversight",
    },
  },
  {
    platform: "Fishbowl Inventory",
    primaryFocus: "Warehouse, Inventory & Manufacturing Add-On for QuickBooks/Xero",
    pricingNote: "US$229–$729/mo annual billing + paid implementation (Oct 2026)",
    sourceUrl: "https://www.stack18.com/marketplace/software/fishbowl",
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "None",
      fisheriesMgmt: "None",
      aquacultureMgmt: "None",
      accounting: "Syncs to QuickBooks/Xero",
      financialIntel: "Inventory costing",
      lendingIntegration: "None",
      insuranceReadiness: "None",
      cooperativeMgmt: "None",
      marketplace: "Shopify/B2B connectors",
      traceability: "Strong warehouse lot/serial",
      offline: "Limited",
      accessibility: "Standard desktop/web",
      aiAutomation: "Forecasting add-ons",
      regionalLocalization: "US/Global SMB",
      affordability: "High (US$2,748+/yr + setup)",
      institutionalReporting: "Warehouse operations",
    },
  },
  {
    platform: "GFP-Grow, Finance Prosper V4.0 (Staging — OECS)",
    primaryFocus: "Unified Caribbean Green & Blue Economy OS + Accounting + Credit Union Readiness",
    pricingNote: "Illustrative: Free Community, US$5 Producer, US$15 Pro, Negotiated Institutional",
    sourceUrl: STAGING_BASE,
    verifiedDate: COMPETITIVE_BENCHMARK_DATE,
    scores: {
      farmMgmt: "Operational (staging)",
      fisheriesMgmt: "Operational (staging)",
      aquacultureMgmt: "Operational (Seamoss & Tilapia)",
      accounting: "Shared Double-Entry GL (staging)",
      financialIntel: "DSCR, Cash Budget, CRI (staging)",
      lendingIntegration: "Mock Emortelle adapter (awaiting CU API)",
      insuranceReadiness: "Mock referral sandbox (awaiting insurer)",
      cooperativeMgmt: "Operational (staging co-op ERP)",
      marketplace: "Farm/Boat-to-Hotel + Equipment (staging)",
      traceability: "Zero-PII Batch QR & Cold Chain (staging)",
      offline: "PWA + Encrypted Sync Vault (staging)",
      accessibility: "Vision-First WCAG AAA + Hands-Free Voice",
      aiAutomation: "AskJACS + 6 Growth/Support Agents (draft-gated)",
      regionalLocalization: "12 CARICOM/OECS jurisdictions + Kwéyòl/EN/FR/ES",
      affordability: "High (US$0–$15 producer tiers)",
      institutionalReporting: "Credit Union, Co-op, Gov & Donor packs (demo)",
    },
  },
];

export const IDENTIFIED_COMPETITIVE_GAPS = [
  {
    priority: "P1 — Critical",
    gap: "Live Core Banking (Emortelle) & Regional Payment Gateway (WiPay/ECACH) Production Credentials",
    competitorRef: "Mambu / QuickBooks live bank feeds",
    remediationStatus: "Mock adapters & OpenAPI 3.1 contracts complete; awaiting institutional MoU & sandbox keys.",
  },
  {
    priority: "P1 — High",
    gap: "Hardware Field Trials for MQTT IoT Probes & Bluetooth Scales on Low-End Android Devices",
    competitorRef: "John Deere Ops Center / Aquanetix hardware probes",
    remediationStatus: "Simulated MQTT/HTTPS telemetry, anomaly alerts & GPS privacy masking verified; field pilot kits pending procurement.",
  },
  {
    priority: "P2 — Medium",
    gap: "Independent Third-Party MRV Verification & Official Tax Rate Sign-Off Across 12 Jurisdictions",
    competitorRef: "Odoo localized fiscal packages",
    remediationStatus: "Effective-date compliance engine implemented with demonstration flags; requires local Chartered Accountant & Ministry validation per island.",
  },
];

// ── PART B: EIGHT DIFFERENTIATED COMMERCIAL WORKSPACES ───────────────────────
export const EIGHT_COMMERCIAL_WORKSPACES = [
  {
    slug: "green",
    name: "GFP-Grow, Finance Prosper Green",
    icon: "🌿",
    tagline: "Climate-Smart Crop, Root Crop, Greenhouse & Livestock Enterprise OS",
    audience: "Smallholder Farmers, Commercial Estates & Livestock Producers",
    url: `${STAGING_BASE}/?workspace=green`,
    recommendedPackage: "Producer (US$5/mo) / Professional (US$15/mo)",
    primaryRole: "farmer",
    targetPage: 15,
    kpis: [
      { label: "Saint Lucia Pilot Farms", value: "30 Balanced Farms" },
      { label: "Green Annual Revenue (Demo)", value: "EC$2,471,200" },
      { label: "Green Valley 6-Mo Budget", value: "EC$176,400 · Peak Cash EC$23,419" },
    ],
    trainingTrack: ["Climate-Smart Root Crops & Greenhouse Budgets", "Accrual Farm Accounting", "Voice-First Mobile Field Logging"],
    demoDataset: "30 Saint Lucia Farms (Black Bay, Mabouya Valley, Soufrière, Saltibus) + Separate 50-Farm Regression Suite",
  },
  {
    slug: "blue",
    name: "GFP-Grow, Finance Prosper Blue",
    icon: "⚓",
    tagline: "Fisheries ERP, Vessel Assets, Saint Lucia Seamoss & Aquaculture OS",
    audience: "Fishers, Vessel Owners, Seamoss & Tilapia Aquaculture Operators",
    url: `${STAGING_BASE}/?workspace=blue`,
    recommendedPackage: "Producer (US$5/mo) / Professional (US$15/mo)",
    primaryRole: "farmer",
    targetPage: 17,
    kpis: [
      { label: "Saint Lucia Blue Enterprises", value: "20 Balanced Enterprises" },
      { label: "Blue Annual Revenue (Demo)", value: "EC$2,042,500" },
      { label: "Seamoss / Tilapia Economics", value: "151.2 kg Dry · 1.6:1 FCR" },
    ],
    trainingTrack: ["Offline Trip & Crew-Split Bookkeeping", "Marine Safety Float Plans", "Seamoss Quality & Cold-Chain QR"],
    demoDataset: "20 Saint Lucia Fisheries, Seamoss & Aquaculture Enterprises (Laborie, Vieux Fort, Dennery, Praslin, Soufrière)",
  },
  {
    slug: "finance",
    name: "GFP-Grow, Finance Prosper Finance",
    icon: "🏦",
    tagline: "Credit Union Edition, Digital Passports, Stress Testing & Mock Emortelle Gateway",
    audience: "Credit Unions, Development Banks & Parametric Insurers",
    url: `${STAGING_BASE}/?workspace=finance`,
    recommendedPackage: "Institutional (Negotiated)",
    primaryRole: "lender",
    targetPage: 16,
    kpis: [
      { label: "Laborie CU Pilot Portfolio", value: "EC$1.25M · 50 Members" },
      { label: "Second Demo Credit Union", value: "Castries/Gros Islet Agro CU (Demo)" },
      { label: "Risk & Governance", value: "Maker-Checker · Zero-PII QR · OpenAPI 3.1" },
    ],
    trainingTrack: ["Digital Enterprise Passport Verification", "Seasonal & Drought DSCR Underwriting", "Emortelle Core Reconciliation"],
    demoDataset: "Laborie CU Fictional Pilot (50 Members, EC$1.25M) + Castries/Gros Islet Agro CU Demo + Mock Caribbean Insurer",
  },
  {
    slug: "cooperative",
    name: "GFP-Grow, Finance Prosper Cooperative",
    icon: "🤝",
    tagline: "Multipurpose Agro-Fishers Co-op Settlements, Shared Machinery & Bulk Inputs",
    audience: "Agricultural Cooperatives & Fishing Cooperatives",
    url: `${STAGING_BASE}/?workspace=cooperative`,
    recommendedPackage: "Institutional (Negotiated / Group Seats)",
    primaryRole: "farmer",
    targetPage: 17,
    kpis: [
      { label: "Demo Cooperatives", value: "2 (Black Bay Agro & Laborie/Soufrière Fishers)" },
      { label: "Member Net Settlements", value: "EC$90,560 (6% Common-Cost Rule)" },
      { label: "Shared Fleet ROI", value: "Tractor, Pot Hauler & Solar Cold Bay" },
    ],
    trainingTrack: ["Transparent Common-Cost Allocation", "Shared Equipment Scheduling & Safety Checks", "Group Insurance Referrals"],
    demoDataset: "Black Bay Agro-Producers Co-op (Demo) + Soufrière & Laborie Agro-Fishers Co-op (Demo)",
  },
  {
    slug: "market",
    name: "GFP-Grow, Finance Prosper Market",
    icon: "🛒",
    tagline: "Farm-to-Hotel, Boat-to-Hotel, Cold-Chain Traceability & Equipment Sharing",
    audience: "Hotels, Restaurants (HoReCa), Supermarkets, Exporters & Processors",
    url: `${STAGING_BASE}/?workspace=market`,
    recommendedPackage: "Institutional (Negotiated) + Configurable Service Fees",
    primaryRole: "buyer",
    targetPage: 9,
    kpis: [
      { label: "Commercial Demo Buyers", value: "5 (Pitons Bay Resort, Supermarkets, Exporters)" },
      { label: "Cold-Chain QA Compliance", value: "2.4°C Seafood (≤4°C) · 11.2°C Produce (≤12°C)" },
      { label: "Payment Gateway", value: "8 Channels · HMAC Verified · Zero Card PAN" },
    ],
    trainingTrack: ["Forward-Harvest Standing POs", "Batch Recall & Zero-PII QR Traceability", "Partial Payments & Dispute Resolution"],
    demoDataset: "5 Fictional Saint Lucia Commercial Buyers + Live Cold-Chain Traceability Lots + 3 Shared Equipment Assets",
  },
  {
    slug: "government",
    name: "GFP-Grow, Finance Prosper Government",
    icon: "🏛️",
    tagline: "Ministry of Agriculture & Fisheries Portal, Subsidies & 12-Jurisdiction Compliance",
    audience: "Ministries of Agriculture, Departments of Fisheries & Extension Officers",
    url: `${STAGING_BASE}/?workspace=government`,
    recommendedPackage: "Institutional (Negotiated National Licence)",
    primaryRole: "government",
    targetPage: 17,
    kpis: [
      { label: "Parish Telemetry Coverage", value: "10 Saint Lucia Parishes · 50 Enterprises" },
      { label: "CARICOM/OECS Jurisdictions", value: "12 Configured · Effective-Date Pinned" },
      { label: "Privacy Enforcement", value: "Consent-Gated Individual Records" },
    ],
    trainingTrack: ["Consent-Based Parish Telemetry", "Voucher & Subsidy Administration", "Closed Fishing Season & Export Compliance"],
    demoDataset: "Saint Lucia Ministry of Agriculture & Fisheries (Fictional Demo Workspace) across 10 Parishes",
  },
  {
    slug: "climate",
    name: "GFP-Grow, Finance Prosper Climate",
    icon: "🌦️",
    tagline: "Marine Safety, Disaster Loss Packages, Precision IoT, Grants & Pre-Audit MRV",
    audience: "Development Programmes, Climate Funds (GCF/GEF/CBF/CDB/FAO) & Resilience Leads",
    url: `${STAGING_BASE}/?workspace=climate`,
    recommendedPackage: "Institutional / Programme Sponsored",
    primaryRole: "investor",
    targetPage: 17,
    kpis: [
      { label: "Pre-Audit MRV Estimate", value: "9.81 t CO₂e/yr (0 Credits Issued)" },
      { label: "Disaster Recovery Package", value: "EC$29,600 Loss · Exact GPS Redacted" },
      { label: "Precision IoT Probes", value: "Soil Moisture · Pond DO · Seafood Chiller" },
    ],
    trainingTrack: ["Post-Disaster Masked-GPS Loss Reporting", "Grant Concept Note Drafting (Draft-Only)", "IoT Threshold & Drought Resilience"],
    demoDataset: "OECS Climate-Smart Resilience Programme (Fictional Demo) + 3 Simulated IoT Feeds + 6 Grant Catalog Records",
  },
  {
    slug: "academy",
    name: "GFP-Grow, Finance Prosper Academy",
    icon: "🎓",
    tagline: "AskJACS AI Extension, 36-Profile Encyclopedia, Tele-Consult & SALCC Curriculum",
    audience: "Farmers, Fisherfolk, Students, Extension Officers & Agricultural Scientists",
    url: `${STAGING_BASE}/?workspace=academy`,
    recommendedPackage: "Community (Free) / Institutional Sponsored",
    primaryRole: "extension",
    targetPage: 3,
    kpis: [
      { label: "Encyclopedia & Repositories", value: "36 Species Profiles · 14 Global Authorities" },
      { label: "Multilingual & Accessibility", value: "EN · Kwéyòl · FR · ES · Vision-First AAA" },
      { label: "AI Support Deflection", value: "50-Question Tested · Tenant-Isolated" },
    ],
    trainingTrack: ["Live Tele-Agronomy & Tele-Vet Diagnostics", "Caribbean Backyard & Greenhouse National Programme", "Hands-Free Voice OS"],
    demoDataset: "36 Caribbean Crop & Livestock Profiles + SALCC Syllabus + FAO/CARDI/CABI/WOAH Deep Links",
  },
];

// ── PART C: INTEGRATED SAINT LUCIA DEMONSTRATION ECOSYSTEM ───────────────────
export function createSaintLuciaCommercialEcosystem() {
  return {
    ecosystemId: "SLU-V4-COMMERCIAL-ECOSYSTEM-DEMO",
    disclaimer:
      "Fictional Saint Lucia commercial ecosystem inspired by Black Bay, Laborie, Soufrière, Vieux Fort, and Dennery — does NOT imply institutional participation or endorsement.",
    counts: {
      agriculturalEnterprises: 30,
      fisheriesAndAquacultureEnterprises: 20,
      creditUnions: 2,
      cooperatives: 2,
      commercialBuyers: 5,
      insuranceInstitutions: 1,
      governmentDepartments: 1,
      developmentProgrammes: 1,
    },
    creditUnions: [
      { id: "CU-SLU-01", name: "Laborie Co-operative Credit Union (Fictional Demo)", portfolioXCD: 1250000, members: 50, url: `${STAGING_BASE}/?view=credit-union&tenant=laborie-demo` },
      { id: "CU-SLU-02", name: "Castries & Gros Islet Agro Credit Union (Fictional Demo)", portfolioXCD: 680000, members: 28, url: `${STAGING_BASE}/?workspace=finance` },
    ],
    cooperatives: [
      { id: "COOP-SLU-01", name: "Black Bay Agro-Producers Co-operative (Fictional Demo)", sector: "green", members: 30 },
      { id: "COOP-SLU-02", name: "Soufrière & Laborie Agro-Fishers Co-operative (Fictional Demo)", sector: "blue", members: 20 },
    ],
    commercialBuyers: [
      { id: "BUY-SLU-01", name: "Pitons Bay Resort & Marina (Fictional Hotel Demo)", type: "hotel_restaurant" },
      { id: "BUY-SLU-02", name: "Soufrière Cliffside Villas & Dining (Fictional Hotel Demo)", type: "hotel_restaurant" },
      { id: "BUY-SLU-03", name: "Castries Fresh Foods Supermarket (Fictional Retail Demo)", type: "supermarket" },
      { id: "BUY-SLU-04", name: "Vieux Fort Island Grocers (Fictional Retail Demo)", type: "supermarket" },
      { id: "BUY-SLU-05", name: "OECS Fresh & Seamoss Exporters Ltd (Fictional Exporter Demo)", type: "exporter" },
    ],
    insuranceInstitution: { id: "INS-SLU-01", name: "Caribbean Parametric & Marine Mutual (Mock Sandbox Insurer)", liveBindingEnabled: false },
    governmentDepartment: { id: "GOV-SLU-01", name: "Saint Lucia Ministry of Agriculture & Fisheries (Fictional Demo Workspace)", officialApiConnected: false },
    developmentProgramme: { id: "DEV-SLU-01", name: "OECS Green & Blue Resilience Accelerator (Fictional Donor Programme Demo)", grantApproved: false },
    separateRegressionDatasetPreserved: {
      datasetName: "Original 50-Farm Fictional Regression Dataset",
      farmsCount: 50,
      portfolioXCD: 1403300,
      preservedIntact: true,
    },
  };
}

// ── PART E: PERMANENT MARKETING CLAIMS TRACEABILITY MATRIX ───────────────────
export const MARKETING_CLAIMS_TRACEABILITY_MATRIX = [
  {
    claimId: "CLM-01",
    claim: "Single authoritative double-entry accounting engine with balanced Trial Balance, Income Statement, Balance Sheet, Cash Flow & Bank Reconciliation",
    prompt: "Prompts 03–06, 36, 55",
    module: "agriforte-accounting.js",
    sourceRef: "public/js/agriforte-accounting.js",
    testCase: "scripts/reconcile-50-farms.mjs & scripts/reconcile-greenblue-50.mjs",
    acceptanceResult: "PASS (50/50 farms & 50/50 Green+Blue enterprises TB=0, BS=0)",
    demoUrl: `${STAGING_BASE}/?workspace=green`,
    limitations: "Staging runs on fictional datasets; production cutover requires owner sign-off.",
    externalDependencies: "None for core GL",
    releaseStatus: "Operational and verified",
  },
  {
    claimId: "CLM-02",
    claim: "Vision-First WCAG AAA Accessibility, Hands-Free 'Hey JACS' Voice OS & 4-Language Localization (EN, Saint Lucian Kwéyòl, FR, ES)",
    prompt: "Prompts 14, 15, 32, 47, 62, 64",
    module: "accessibility-voice.js & voiceCommandRouter.js & i18n.js",
    sourceRef: "public/js/accessibility-voice.js",
    testCase: "test.cjs & scripts/reconcile-v4-commercial.mjs",
    acceptanceResult: "PASS (accessibility protected even on AI quota exhaustion)",
    demoUrl: `${STAGING_BASE}/?workspace=academy`,
    limitations: "Web Speech API availability varies by mobile browser engine; requires consenting blind user UAT before GA.",
    externalDependencies: "Consenting user field UAT session",
    releaseStatus: "Operational and verified",
  },
  {
    claimId: "CLM-03",
    claim: "GFP-Grow, Finance Prosper Blue Fisheries ERP, Seamoss & Tilapia Economics, Marine Asset Reserves & Offline Sync Vault",
    prompt: "Prompts 37–41, 48",
    module: "agriforte-blue-core.js & agriforte-greenblue-finance.js",
    sourceRef: "public/js/agriforte-blue-core.js",
    testCase: "scripts/reconcile-greenblue-50.mjs & Live Browser Check",
    acceptanceResult: "PASS (0 console errors, 0 duplicates on replay)",
    demoUrl: `${STAGING_BASE}/?workspace=blue`,
    limitations: "Marine weather feed uses simulated Met Office template; not a navigation or rescue service.",
    externalDependencies: "Saint Lucia Met Services / NEMO live feed authorization",
    releaseStatus: "Operational and verified",
  },
  {
    claimId: "CLM-04",
    claim: "Credit Union Edition with Maker-Checker Credit Committee, Zero-PII Passport QR & Mock Emortelle OpenAPI 3.1 Adapter",
    prompt: "Prompts 35, 36, 43",
    module: "agriforte-credit-union.js & creditUnionCore.ts",
    sourceRef: "docs/MOCK_EMORTELLE_OPENAPI.yaml",
    testCase: "test.cjs & npm --prefix functions test (30+ tests)",
    acceptanceResult: "PASS (Mock adapter & Laborie demo verified)",
    demoUrl: `${STAGING_BASE}/?view=credit-union&tenant=laborie-demo`,
    limitations: "Mock Emortelle adapter only; no live core banking system connected.",
    externalDependencies: "Signed Credit Union MoU & Emortelle vendor API credentials",
    releaseStatus: "Implemented but awaiting external integration",
  },
  {
    claimId: "CLM-05",
    claim: "Autonomous AI Onboarding (17 Enterprise Types, 50-Member Bulk Import) & Document/Trial Balance Ingestion",
    prompt: "Prompts 56, 57",
    module: "agriforte-v4-onboarding-ingest.js",
    sourceRef: "public/js/agriforte-v4-onboarding-ingest.js",
    testCase: "scripts/reconcile-v4-commercial.mjs",
    acceptanceResult: "PASS on fictional data (50 bulk members, duplicates blocked, unbalanced TB rejected)",
    demoUrl: `${STAGING_BASE}/?view=commercial`,
    limitations: "Target <=10 min onboarding duration is a modeled estimate (not timed live user UAT); receipt extraction tests supplied OCR text rather than live camera OCR; QuickBooks/Sage live OAuth awaits partner review.",
    externalDependencies: "Timed user UAT, live OCR pipeline benchmark & Intuit/Sage OAuth credentials",
    releaseStatus: "Demonstration only",
  },
  {
    claimId: "CLM-06",
    claim: "Green & Blue Equipment Sharing Marketplace (Tractor, Fishing Gear & Solar Cold Storage) with Safety Compliance Checks",
    prompt: "Prompt 58",
    module: "agriforte-v4-commerce-compliance-iot.js",
    sourceRef: "public/js/agriforte-v4-commerce-compliance-iot.js",
    testCase: "scripts/reconcile-v4-commercial.mjs",
    acceptanceResult: "PASS (Tractor & Fishing gear rentals reconciled to GL; unlicensed blocked)",
    demoUrl: `${STAGING_BASE}/?workspace=cooperative`,
    limitations: "Uses fictional Saint Lucia cooperative machinery listings on staging.",
    externalDependencies: "Co-op legal rental terms & insurance endorsement",
    releaseStatus: "Demonstration only",
  },
  {
    claimId: "CLM-07",
    claim: "Vendor-Neutral Payment Gateway (8 Channels, HMAC Webhooks, Partial/Refund Reconciliation, Non-Custodian)",
    prompt: "Prompt 59",
    module: "agriforte-v4-commerce-compliance-iot.js",
    sourceRef: "public/js/agriforte-v4-commerce-compliance-iot.js",
    testCase: "scripts/reconcile-v4-commercial.mjs",
    acceptanceResult: "PASS (Mock webhook signatures, duplicate/partial/refund reconciliation verified)",
    demoUrl: `${STAGING_BASE}/?workspace=market`,
    limitations: "Mocked payment gateway webhooks only; zero live merchant settlements or funds processed.",
    externalDependencies: "WiPay Caribbean / Stripe live merchant onboarding",
    releaseStatus: "Implemented but awaiting external integration",
  },
  {
    claimId: "CLM-08",
    claim: "12-Jurisdiction Caribbean Regulatory & Statutory Compliance Engine with Historical Effective-Date Integrity",
    prompt: "Prompt 60",
    module: "agriforte-v4-commerce-compliance-iot.js",
    sourceRef: "public/js/agriforte-v4-commerce-compliance-iot.js",
    testCase: "scripts/reconcile-v4-commercial.mjs",
    acceptanceResult: "PASS (Saint Lucia, Grenada, Barbados effective-date rules verified)",
    demoUrl: `${STAGING_BASE}/?workspace=government`,
    limitations: "Tax rates & closed seasons marked demonstration_config until certified by local authorities.",
    externalDependencies: "Local Chartered Accountant & Ministry sign-off per jurisdiction",
    releaseStatus: "Demonstration only",
  },
  {
    claimId: "CLM-09",
    claim: "Precision Agriculture & Marine IoT Framework (19 Device Types, Token Auth, Masked GPS, Anomaly Alerts)",
    prompt: "Prompt 61",
    module: "agriforte-v4-commerce-compliance-iot.js",
    sourceRef: "public/js/agriforte-v4-commerce-compliance-iot.js",
    testCase: "scripts/reconcile-v4-commercial.mjs",
    acceptanceResult: "PASS (Simulated irrigation, aquaculture DO & cold-chain alerts + unauthorized device block)",
    demoUrl: `${STAGING_BASE}/?workspace=climate`,
    limitations: "Simulated MQTT/HTTPS feeds until pilot hardware sensors are deployed.",
    externalDependencies: "Pilot IoT sensor hardware procurement & broker provisioning",
    releaseStatus: "Implemented but awaiting external integration",
  },
  {
    claimId: "CLM-10",
    claim: "Green & Blue Insurance Binding & Verified Carbon Credit Issuance",
    prompt: "Prompts 42, 53",
    module: "agriforte-greenblue-finance.js & agriforte-greenblue-ecosystem.js",
    sourceRef: "functions/src/greenBlueCore.ts",
    testCase: "npm --prefix functions test",
    acceptanceResult: "INTENTIONALLY BLOCKED BY COMPLIANCE GUARDS (0 bound policies, 0 credits issued)",
    demoUrl: `${STAGING_BASE}/?workspace=climate`,
    limitations: "Referral & pre-audit MRV only; never binds live policies or issues carbon credits.",
    externalDependencies: "Licensed Caribbean insurer & accredited carbon registry/VVB",
    releaseStatus: "Planned",
  },
  {
    claimId: "CLM-11",
    claim: "SaaS 1,537-Tenant Profitability Model & 3-Year Unit Economics Projections",
    prompt: "Prompt 64",
    module: "agriforte-v4-commercial-saas.js",
    sourceRef: "public/js/agriforte-v4-commercial-saas.js",
    testCase: "scripts/reconcile-v4-commercial.mjs",
    acceptanceResult: "PASS (Deterministic model & 4 stress scenarios verified; illustrative estimates only)",
    demoUrl: `${STAGING_BASE}/?view=saas`,
    limitations: "Estimated SaaS economics & modeled unit costs — NOT audited live subscription revenue or live Cloud billing actuals.",
    externalDependencies: "Live billing rollout & actual production usage telemetry",
    releaseStatus: "Demonstration only",
  },
  {
    claimId: "CLM-12",
    claim: "Hardened RBAC (Server Claims & Cryptographic Token MFA) & Staging-to-Production Backend Isolation",
    prompt: "Security Remediation AF-SEC-001 & AF-SEC-002",
    module: "firestore.rules, workspaceAuth.ts, environmentIsolation.ts, firebase-config.js",
    sourceRef: "firestore.rules",
    testCase: "scripts/test-firestore-rules-emulator.mjs & scripts/test-staging-isolation.mjs",
    acceptanceResult: "PASS (16/16 Firestore Rules Emulator + 7/7 staging isolation + backend security tests)",
    demoUrl: `${STAGING_BASE}/`,
    limitations: "Dedicated GCP QA project (askfordy-qa-staging) requires owner Console creation to enable live QA Auth/Firestore; staging runs 100% isolated from prod askfordy in the interim.",
    externalDependencies: "Owner GCP project creation for askfordy-qa-staging (optional for sandbox demo)",
    releaseStatus: "Operational and verified",
  },
];

export function filterPublishableMarketingClaims(claims = MARKETING_CLAIMS_TRACEABILITY_MATRIX) {
  // Guard: Prevent unverified, under-development, or planned capabilities from appearing as operational features
  const allowedStatuses = new Set(["Operational and verified"]);
  return {
    operationalForPublicMarketing: claims.filter((c) => allowedStatuses.has(c.releaseStatus)),
    restrictedOrBlockedFromOperationalMarketing: claims.filter((c) => !allowedStatuses.has(c.releaseStatus)),
  };
}

// ── UNIFIED INTERACTIVE V4.0 COMMERCIAL UI RENDERER (PAGE 18) ────────────────
function esc(v) {
  return String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function renderCommercialV4WorkspacePage({
  activeWorkspaceSlug = null,
  activeSubTab = "workspaces",
  v4State = {},
} = {}) {
  const activeWs = activeWorkspaceSlug
    ? EIGHT_COMMERCIAL_WORKSPACES.find((w) => w.slug === activeWorkspaceSlug) || null
    : null;
  const saasSim = v4State.saasSimulation || runSaasProfitabilitySimulation();
  const fleetRoi = v4State.equipment ? computeEquipmentFleetRoi(v4State.equipment) : [];
  const supportStats = v4State.support ? getSupportAnalytics(v4State.support) : { aiDeflectionPct: 89.4, blendedCostPerTicketUSD: 0.49 };
  const eco = createSaintLuciaCommercialEcosystem();
  const claimFilter = filterPublishableMarketingClaims();

  const subTabs = [
    { id: "workspaces", label: "🏢 8 Commercial Workspaces" },
    { id: "onboarding", label: "🤖 Onboarding & Ingestion (P56–57)" },
    { id: "commerce", label: "🚜 Equipment, Pay, Tax & IoT (P58–61)" },
    { id: "growth", label: "💬 Support, 6 Agents & SaaS (P62–64)" },
    { id: "benchmarks", label: "🏆 Benchmarks & Claims Matrix (P65)" },
  ];

  const wsBannerHtml = activeWs
    ? `
      <div class="card" style="background:linear-gradient(135deg,#0B2B22 0%,#124B3B 55%,#1B5A64 100%);color:#fff;border:none;margin-bottom:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;align-items:flex-start;">
          <div style="max-width:680px;">
            <span style="display:inline-block;background:rgba(225,199,125,0.22);color:#F3DC97;font-size:11px;font-weight:800;padding:3px 9px;border-radius:999px;letter-spacing:.05em;">
              COMMERCIAL WORKSPACE · FICTIONAL SAINT LUCIA DEMO · SHARED INFRASTRUCTURE
            </span>
            <h2 style="margin:8px 0 4px;font-size:24px;color:#fff;">${activeWs.icon} ${esc(activeWs.name)}</h2>
            <p style="margin:0 0 8px;color:rgba(255,255,255,.92);font-size:14px;">${esc(activeWs.tagline)}</p>
            <div style="font-size:12px;color:rgba(255,255,255,.82);">
              <strong>Audience:</strong> ${esc(activeWs.audience)} · <strong>Tier:</strong> ${esc(activeWs.recommendedPackage)}<br>
              <strong>Demo Dataset:</strong> ${esc(activeWs.demoDataset)}
            </div>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <button type="button" class="go" style="background:#E1C77D;color:#103D30;" onclick="__AF.go(${activeWs.targetPage})">Open Operational Module →</button>
            <button type="button" class="ghost" style="color:#fff;border-color:rgba(255,255,255,.4);" onclick="__AF.v4SetSubTab('onboarding')">Guided Onboarding</button>
            <button type="button" class="ghost" style="color:#fff;border-color:rgba(255,255,255,.4);" onclick="__AF.v4SelectWorkspace(null)">All 8 Workspaces</button>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;margin-top:12px;">
          ${activeWs.kpis
            .map(
              (k) => `<div style="background:rgba(255,255,255,.1);border:1px solid rgba(255,255,255,.18);border-radius:10px;padding:10px;">
                <div style="font-size:11px;color:#F3DC97;font-weight:700;">${esc(k.label)}</div>
                <div style="font-size:15px;font-weight:800;color:#fff;margin-top:3px;">${esc(k.value)}</div>
              </div>`
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  let tabBody = "";

  if (activeSubTab === "workspaces") {
    tabBody = `
      <div class="card" style="margin-bottom:14px;">
        <h3 style="margin:0 0 6px;">🏢 Eight Differentiated Commercial Workspaces (Prompt 65B)</h3>
        <p style="margin:0 0 12px;font-size:13px;color:var(--muted);">
          Every workspace operates on the single shared GFP-Grow, Finance Prosper GL, identity, security, and accessibility architecture with its own landing page, KPIs, guided onboarding, training track, pricing, and direct URL.
        </p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;">
          ${EIGHT_COMMERCIAL_WORKSPACES.map(
            (w) => `
            <div style="border:1px solid var(--border);border-radius:12px;padding:13px;background:#fff;display:flex;flex-direction:column;justify-content:space-between;gap:8px;">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong style="font-size:15px;color:#103D30;">${w.icon} ${esc(w.name)}</strong>
                  <span style="font-size:11px;background:#EEF5F1;color:#103D30;padding:2px 7px;border-radius:999px;font-weight:700;">?workspace=${esc(w.slug)}</span>
                </div>
                <p style="margin:6px 0;font-size:12.5px;color:var(--text);">${esc(w.tagline)}</p>
                <div style="font-size:11.5px;color:var(--muted);">
                  <strong>Target:</strong> ${esc(w.audience)}<br>
                  <strong>Plan:</strong> ${esc(w.recommendedPackage)}<br>
                  <strong>Training:</strong> ${esc(w.trainingTrack[0])}
                </div>
              </div>
              <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                <button type="button" class="go" style="font-size:12px;padding:6px 10px;" onclick="__AF.v4SelectWorkspace('${esc(w.slug)}')">Open Workspace</button>
                <button type="button" class="ghost" style="font-size:12px;padding:6px 10px;" onclick="__AF.go(${w.targetPage})">Live Module →</button>
              </div>
            </div>
          `
          ).join("")}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 6px;">🇱🇨 Integrated Saint Lucia Commercial Ecosystem (Prompt 65C)</h3>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);">${esc(eco.disclaimer)}</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:8px;">
          <div class="kpi"><div class="kpi-l">Green Farms</div><div class="kpi-v">${eco.counts.agriculturalEnterprises}</div></div>
          <div class="kpi"><div class="kpi-l">Blue Fisheries/Aqua</div><div class="kpi-v">${eco.counts.fisheriesAndAquacultureEnterprises}</div></div>
          <div class="kpi"><div class="kpi-l">Credit Unions</div><div class="kpi-v">${eco.counts.creditUnions}</div></div>
          <div class="kpi"><div class="kpi-l">Cooperatives</div><div class="kpi-v">${eco.counts.cooperatives}</div></div>
          <div class="kpi"><div class="kpi-l">Commercial Buyers</div><div class="kpi-v">${eco.counts.commercialBuyers}</div></div>
          <div class="kpi"><div class="kpi-l">Insurer / Gov / Dev</div><div class="kpi-v">1 / 1 / 1</div></div>
        </div>
      </div>
    `;
  } else if (activeSubTab === "onboarding") {
    const lastPlan = v4State.lastOnboardingPlan;
    const lastBulk = v4State.lastBulkImport;
    const lastIngest = v4State.lastIngestion;
    const lastTb = v4State.lastTrialBalanceImport;

    tabBody = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px;">
        <div class="card">
          <h3 style="margin:0 0 6px;">🤖 Autonomous AI Customer Onboarding (Prompt 56)</h3>
          <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);">
            Supports all <strong>${SUPPORTED_ENTERPRISE_TYPES.length} enterprise types</strong> across <strong>${ONBOARDING_CHANNELS.length} channels</strong> (Smartphone, Web, Voice, WhatsApp, CSV, Document, Bulk Institutional). Target: &le;10 mins with human review before activation.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <select id="afV4OnbType" aria-label="Enterprise Type" style="flex:1;min-width:170px;padding:8px;border:1px solid var(--border);border-radius:8px;">
              ${SUPPORTED_ENTERPRISE_TYPES.map((t) => `<option value="${esc(t.id)}">${esc(t.label)} (${esc(t.workspace)})</option>`).join("")}
            </select>
            <button type="button" class="go" onclick="__AF.v4RunAutonomousOnboarding()">Generate AI Config</button>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <button type="button" class="ghost" onclick="__AF.v4RunBulk50Onboarding()">🏦 Bulk Import 50 Credit Union Members</button>
            ${lastPlan && lastPlan.status === "awaiting_human_confirmation" ? `<button type="button" class="go" onclick="__AF.v4ConfirmOnboarding()">✓ Confirm &amp; Activate</button>` : ""}
          </div>
          ${
            lastPlan
              ? `<div style="background:#F4F8F6;border:1px solid #C8DDD2;border-radius:10px;padding:10px;font-size:12.5px;">
                  <strong>${esc(lastPlan.enterpriseProfile.name)}</strong> · Status: <span style="font-weight:800;color:#103D30;">${esc(lastPlan.status)}</span><br>
                  CoA Accounts: <strong>${lastPlan.chartOfAccounts.length}</strong> · Modules: <strong>${lastPlan.enabledModules.length}</strong> · Est: <strong>${lastPlan.estimatedMinutes} min</strong> · Package: <strong>${esc(lastPlan.recommendedPackage)}</strong><br>
                  <span style="color:var(--muted);">Guards: liveAccountsCreated=${String(lastPlan.safetyGuards.liveFinancialAccountsCreated)}, reversible=${String(lastPlan.reversible)}</span>
                </div>`
              : ""
          }
          ${
            lastBulk
              ? `<div style="background:#EEF5F1;border:1px solid #B7D4C5;border-radius:10px;padding:10px;font-size:12.5px;margin-top:8px;">
                  <strong>Bulk Batch ${esc(lastBulk.batchId)}:</strong> Onboarded <strong>${lastBulk.onboardedCount}</strong> fictional members · Duplicates Blocked: <strong>${lastBulk.duplicateSkippedCount}</strong> · Tenant Isolated: <strong>${String(lastBulk.tenantIsolated)}</strong>
                </div>`
              : ""
          }
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px;">📄 Document Ingestion &amp; Trial Balance Migration (Prompt 57)</h3>
          <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);">
            AI classification, OCR mapping &amp; duplicate detection for <strong>17 document types</strong> plus QuickBooks/Sage/CSV templates (${MIGRATION_IMPORT_TEMPLATES.length} templates). Unbalanced opening entries are strictly rejected.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <button type="button" class="go" onclick="__AF.v4IngestFishingReceipt()">📷 Ingest Fishing Receipt Photo</button>
            <button type="button" class="ghost" onclick="__AF.v4TestBalancedTb()">✓ Import Balanced Trial Balance</button>
            <button type="button" class="ghost" onclick="__AF.v4TestUnbalancedTb()">🚫 Test Unbalanced TB Reject</button>
          </div>
          ${
            lastIngest
              ? `<div style="background:#F7F9FB;border:1px solid var(--border);border-radius:10px;padding:10px;font-size:12.5px;margin-bottom:8px;">
                  <strong>${esc(lastIngest.fileName)}</strong> (${esc(lastIngest.documentType)}) · Src: <code>${esc(lastIngest.sourceDocId)}</code><br>
                  Extracted: <strong>EC$${Number(lastIngest.amountMajor || 0).toFixed(2)}</strong> · Status: <strong>${esc(lastIngest.status)}</strong> · Duplicate: <strong>${String(lastIngest.duplicateDetected)}</strong>
                </div>`
              : ""
          }
          ${
            lastTb
              ? `<div style="background:${lastTb.ok ? "#EEF5F1" : "#FDF2F2"};border:1px solid ${lastTb.ok ? "#B7D4C5" : "#F5C2C2"};border-radius:10px;padding:10px;font-size:12.5px;">
                  <strong>Trial Balance (${esc(lastTb.sourceSystem)}):</strong> ${lastTb.ok ? `Reconciled &amp; Posted (${esc(lastTb.postedJournalId)}) · DR EC$${lastTb.totalDebitMajor} = CR EC$${lastTb.totalCreditMajor}` : `REJECTED (${esc(lastTb.reason)}) · Variance EC$${lastTb.varianceMajor}`}
                </div>`
              : ""
          }
        </div>
      </div>
    `;
  } else if (activeSubTab === "commerce") {
    const payState = v4State.payments || { invoices: [], transactions: [] };
    const iotState = v4State.iot || { devices: [], alerts: [] };
    const lastTax = v4State.lastTaxCheck;

    tabBody = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px;">
        <div class="card">
          <h3 style="margin:0 0 6px;">🚜 Equipment Sharing Marketplace (Prompt 58)</h3>
          <p style="margin:0 0 8px;font-size:12.5px;color:var(--muted);">
            <strong>${SUPPORTED_EQUIPMENT_CATEGORIES.length} asset categories</strong> · Mandatory insurance, inspection &amp; operator licence guards before handover.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
            <button type="button" class="go" onclick="__AF.v4RunTractorRental()">🚜 Demo Tractor Rental → GL</button>
            <button type="button" class="ghost" onclick="__AF.v4RunFishingGearRental()">⚓ Demo Fishing Gear Rental → GL</button>
            <button type="button" class="ghost" onclick="__AF.v4TestUnlicensedBlock()">🚫 Test Unlicensed Block</button>
          </div>
          <div class="af-tbl-wrap" style="overflow-x:auto;">
            <table style="width:100%;border-collapse:collapse;font-size:12px;">
              <thead><tr style="border-bottom:1px solid var(--border);text-align:left;"><th>Asset</th><th>Util%</th><th>YTD Rev</th><th>ROI%</th></tr></thead>
              <tbody>
                ${fleetRoi
                  .map(
                    (r) => `<tr style="border-bottom:1px solid #f0f0f0;">
                      <td style="padding:6px 4px;"><strong>${esc(r.title)}</strong></td>
                      <td style="padding:6px 4px;">${r.utilizationPct}%</td>
                      <td style="padding:6px 4px;">EC$${Number(r.rentalIncomeYtdXCD).toLocaleString()}</td>
                      <td style="padding:6px 4px;font-weight:700;color:#103D30;">${r.annualizedRoiPct}%</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px;">💳 Vendor-Neutral Payments &amp; Collections (Prompt 59)</h3>
          <p style="margin:0 0 8px;font-size:12.5px;color:var(--muted);">
            8 channels · HMAC webhook verification · Idempotency · Provider-hosted checkout (zero card PAN storage; non-bank/non-escrow).
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
            <button type="button" class="go" onclick="__AF.v4SimulatePartialPayment()">💳 Process Verified Partial Pay</button>
            <button type="button" class="ghost" onclick="__AF.v4TestDuplicatePayment()">🚫 Test Duplicate Block</button>
            <button type="button" class="ghost" onclick="__AF.v4TestControlledRefund()">↩ Maker-Checker Refund</button>
          </div>
          <div style="font-size:12.5px;background:#F7F9FB;padding:9px;border-radius:8px;border:1px solid var(--border);">
            Active Invoice: <strong>${esc(payState.invoices[0]?.invoiceId || "INV-2026-1001")}</strong> · Total: <strong>EC$${Number(payState.invoices[0]?.totalXCD || 0).toFixed(2)}</strong> · Paid: <strong>EC$${Number(payState.invoices[0]?.paidXCD || 0).toFixed(2)}</strong> · Status: <strong>${esc(payState.invoices[0]?.status || "unpaid")}</strong><br>
            Reconciled Transactions: <strong>${payState.transactions.length}</strong> · Refunds: <strong>${(payState.refunds || []).length}</strong>
          </div>
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px;">⚖️ Caribbean Regulatory Compliance Engine (Prompt 60)</h3>
          <p style="margin:0 0 8px;font-size:12.5px;color:var(--muted);">
            <strong>${CARIBBEAN_JURISDICTIONS_REGISTRY.length} OECS/CARICOM jurisdictions</strong> · Effective-date pinned rules (${REGULATORY_RULES_LEDGER.length} active demo schedules) preserving historical transaction integrity.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
            <button type="button" class="go" onclick="__AF.v4CheckCompliance('Saint Lucia', true)">🇱🇨 Saint Lucia Agri-Exempt</button>
            <button type="button" class="ghost" onclick="__AF.v4CheckCompliance('Grenada', false)">🇬🇩 Grenada VAT (15%)</button>
            <button type="button" class="ghost" onclick="__AF.v4CheckCompliance('Barbados', false)">🇧🇧 Barbados BBD (17.5%)</button>
          </div>
          ${
            lastTax
              ? `<div style="font-size:12.5px;background:#EEF5F1;padding:9px;border-radius:8px;border:1px solid #C8DDD2;">
                  <strong>${esc(lastTax.jurisdiction)}</strong> (${esc(lastTax.ruleId)} v${esc(lastTax.ruleVersion)}) · Applied Tax: <strong>${lastTax.appliedRatePct}%</strong> (Exempt: ${String(lastTax.exemptApplied)}) · Gross: <strong>${lastTax.grossAmountMajor.toFixed(2)}</strong><br>
                  <span style="color:var(--muted);">Status: ${esc(lastTax.verificationStatus)} · Historical Pinned: ${String(lastTax.historicalIntegrityPinned)}</span>
                </div>`
              : `<div style="font-size:12px;color:var(--muted);">Select any jurisdiction above to inspect effective-date tax &amp; statutory rules.</div>`
          }
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px;">📡 Precision Agriculture &amp; Marine IoT (Prompt 61)</h3>
          <p style="margin:0 0 8px;font-size:12.5px;color:var(--muted);">
            19 device classes (MQTT/HTTPS) · Private farm/fishing GPS masked · Autonomous marine helm control strictly prohibited.
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
            <button type="button" class="go" onclick="__AF.v4SimulateIoTAnomaly('irrigation')">💧 Irrigation Dry Alert</button>
            <button type="button" class="ghost" onclick="__AF.v4SimulateIoTAnomaly('aquaculture')">🐟 Pond Low-O₂ Alert</button>
            <button type="button" class="ghost" onclick="__AF.v4SimulateIoTAnomaly('coldchain')">❄️ Chiller Temp Breach</button>
            <button type="button" class="ghost" onclick="__AF.v4SimulateIoTAnomaly('unauthorized')">🚫 Unauthorized Device</button>
          </div>
          <div style="font-size:12px;">
            Connected Simulated Devices: <strong>${iotState.devices.length}</strong> · Active Alerts: <strong>${iotState.alerts.length}</strong>
            ${iotState.alerts
              .slice(0, 2)
              .map(
                (a) => `<div style="margin-top:6px;padding:7px 9px;border-radius:8px;background:${a.severity === "critical" ? "#FDF2F2" : "#FFF8E6"};border:1px solid ${a.severity === "critical" ? "#F5C2C2" : "#F0D68A"};">
                  <strong>[${esc(a.code)}]</strong> ${esc(a.message)}
                </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  } else if (activeSubTab === "growth") {
    const crm = v4State.crm || { prospects: [], proposals: [], campaignDrafts: [] };
    const lastSup = v4State.lastSupportAnswer;

    tabBody = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:14px;">
        <div class="card">
          <h3 style="margin:0 0 6px;">💬 AI Customer Support &amp; Knowledge Centre (Prompt 62)</h3>
          <p style="margin:0 0 8px;font-size:12.5px;color:var(--muted);">
            Multilingual (EN/Kwéyòl/FR/ES) · AI Deflection: <strong>${supportStats.aiDeflectionPct}%</strong> · Blended Cost: <strong>US$${supportStats.blendedCostPerTicketUSD}/ticket</strong> · Strict tenant isolation.
          </p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">
            <input id="afV4SupportInput" type="text" placeholder="Ask support (EN/Kwéyòl/FR/ES)..." value="How do I import my QuickBooks trial balance?" style="flex:1;min-width:180px;padding:8px;border:1px solid var(--border);border-radius:8px;" />
            <button type="button" class="go" onclick="__AF.v4AskSupport()">Ask Support AI</button>
            <button type="button" class="ghost" onclick="__AF.v4TestSupportIsolation()">🚫 Test Tenant Isolation</button>
          </div>
          ${
            lastSup
              ? `<div style="background:#F4F8F6;border:1px solid #C8DDD2;border-radius:8px;padding:9px;font-size:12.5px;">
                  <strong>Handled By:</strong> ${esc(lastSup.handledBy)} ${lastSup.escalatedToHuman ? "(Human Escalated)" : ""}<br>
                  ${esc(lastSup.answer)}
                </div>`
              : ""
          }
        </div>

        <div class="card">
          <h3 style="margin:0 0 6px;">🚀 6 AI Commercial Growth Agents &amp; CRM (Prompt 63)</h3>
          <p style="margin:0 0 8px;font-size:12.5px;color:var(--muted);">
            ${COMMERCIAL_GROWTH_AGENTS.length} specialized agents · Human approval mandatory before outreach, ad spend, or grant submission.
          </p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;">
            <button type="button" class="go" onclick="__AF.v4GenerateProposal('CRM-LC-01')">📄 Draft Laborie CU Proposal</button>
            <button type="button" class="ghost" onclick="__AF.v4GenerateCampaign('blue','lc')">📣 Draft Kwéyòl Blue Campaign</button>
          </div>
          <div style="font-size:12px;">
            Pipeline Prospects: <strong>${crm.prospects.length}</strong> (Laborie CU, Fishers Co-op, Pitons Bay Hotel, SLU Ministry) · Draft Proposals: <strong>${crm.proposals.length}</strong> · Campaign Drafts: <strong>${crm.campaignDrafts.length}</strong> (0 sent externally)
          </div>
        </div>
      </div>

      <div class="card" style="margin-top:14px;">
        <h3 style="margin:0 0 6px;">📈 SaaS Commercial Viability &amp; Profitability Engine (Prompt 64)</h3>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);">
          Baseline Scale Model: <strong>1,000 Farmers + 500 Fisheries + 5 Credit Unions + 10 Co-ops + 20 Buyers + 2 Programmes</strong> (${saasSim.cohort.totalTenants.toLocaleString()} tenants). Accessibility is NEVER degraded on AI quota limits.
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
          <button type="button" class="go" onclick="__AF.v4RunSaasScenario('base')">Base Case</button>
          <button type="button" class="ghost" onclick="__AF.v4RunSaasScenario('ai_spike')">Stress: 2.5× AI Cost</button>
          <button type="button" class="ghost" onclick="__AF.v4RunSaasScenario('high_churn')">Stress: 6% Churn</button>
          <button type="button" class="ghost" onclick="__AF.v4RunSaasScenario('sponsored_heavy')">Stress: 50% Sponsored</button>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin-bottom:12px;">
          <div class="kpi"><div class="kpi-l">Monthly MRR</div><div class="kpi-v">US$${saasSim.revenue.mrrUSD.toLocaleString()}</div></div>
          <div class="kpi"><div class="kpi-l">Annual ARR</div><div class="kpi-v">US$${saasSim.revenue.arrUSD.toLocaleString()}</div></div>
          <div class="kpi"><div class="kpi-l">Gross Margin</div><div class="kpi-v">${saasSim.unitEconomics.grossMarginPct}%</div></div>
          <div class="kpi"><div class="kpi-l">Net Operating / Mo</div><div class="kpi-v" style="color:${saasSim.unitEconomics.isProfitable ? "#103D30" : "#B42318"};">US$${saasSim.unitEconomics.netOperatingMonthlyUSD.toLocaleString()}</div></div>
          <div class="kpi"><div class="kpi-l">LTV : CAC</div><div class="kpi-v">${saasSim.unitEconomics.ltvToCac}×</div></div>
          <div class="kpi"><div class="kpi-l">Infra Cost / Tenant</div><div class="kpi-v">US$${saasSim.costs.infraCostPerTenantUSD}</div></div>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px;font-size:12px;">
          ${SAAS_SUBSCRIPTION_PACKAGES.map(
            (p) => `<div style="border:1px solid var(--border);border-radius:8px;padding:9px;background:#FAFBF9;">
              <strong>${esc(p.name)}</strong> — <span style="color:#103D30;font-weight:800;">${p.id === "institutional" ? "Negotiated" : p.monthlyUSD === 0 ? "Free" : `US$${p.monthlyUSD}/mo`}</span><br>
              <span style="color:var(--muted);">${esc(p.features.slice(0, 3).join(" · "))}</span>
            </div>`
          ).join("")}
        </div>
      </div>
    `;
  } else {
    tabBody = `
      <div class="card" style="margin-bottom:14px;">
        <h3 style="margin:0 0 6px;">🏆 Global Competitive Benchmarking Matrix (Prompt 65A · Verified ${COMPETITIVE_BENCHMARK_DATE})</h3>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);">
          Evidence-based comparison across 10 reference platforms and GFP-Grow, Finance Prosper V4.0 Staging. No superiority claimed without verified evidence; honest gaps listed below.
        </p>
        <div class="af-tbl-wrap" style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:12px;min-width:760px;">
            <thead>
              <tr style="border-bottom:2px solid var(--border);text-align:left;background:#F4F8F6;">
                <th style="padding:7px;">Platform</th>
                <th style="padding:7px;">Published Pricing (2026)</th>
                <th style="padding:7px;">Green / Blue</th>
                <th style="padding:7px;">Accounting &amp; Lending</th>
                <th style="padding:7px;">Offline &amp; Accessibility</th>
                <th style="padding:7px;">CARICOM Fit</th>
              </tr>
            </thead>
            <tbody>
              ${COMPETITIVE_BENCHMARK_MATRIX.map(
                (b) => `<tr style="border-bottom:1px solid #eee;${b.platform.startsWith("GFP-Grow, Finance Prosper") ? "background:#EEF7F2;font-weight:600;" : ""}">
                  <td style="padding:7px;"><strong>${esc(b.platform)}</strong></td>
                  <td style="padding:7px;">${esc(b.pricingNote)}</td>
                  <td style="padding:7px;">Farm: ${esc(b.scores.farmMgmt)} · Fish: ${esc(b.scores.fisheriesMgmt)}</td>
                  <td style="padding:7px;">${esc(b.scores.accounting)} · ${esc(b.scores.lendingIntegration)}</td>
                  <td style="padding:7px;">${esc(b.scores.offline)} · ${esc(b.scores.accessibility)}</td>
                  <td style="padding:7px;">${esc(b.scores.regionalLocalization)}</td>
                </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 6px;">🛡️ Permanent Marketing Claims Traceability Matrix (Prompt 65E)</h3>
        <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);">
          Automated governance gate: <strong>${claimFilter.operationalForPublicMarketing.length} claims</strong> cleared for Operational marketing · <strong>${claimFilter.restrictedOrBlockedFromOperationalMarketing.length} claims</strong> strictly gated as Demo / Awaiting External Integration / Planned.
        </p>
        <div class="af-tbl-wrap" style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:12px;min-width:720px;">
            <thead>
              <tr style="border-bottom:2px solid var(--border);text-align:left;background:#F4F8F6;">
                <th style="padding:7px;">ID</th>
                <th style="padding:7px;">Claim &amp; Source</th>
                <th style="padding:7px;">Verification</th>
                <th style="padding:7px;">Release Status</th>
              </tr>
            </thead>
            <tbody>
              ${MARKETING_CLAIMS_TRACEABILITY_MATRIX.map(
                (c) => `<tr style="border-bottom:1px solid #eee;">
                  <td style="padding:7px;"><strong>${esc(c.claimId)}</strong><br><span style="color:var(--muted);">${esc(c.prompt)}</span></td>
                  <td style="padding:7px;">${esc(c.claim)}<br><code style="font-size:11px;">${esc(c.sourceRef)}</code></td>
                  <td style="padding:7px;">${esc(c.acceptanceResult)}</td>
                  <td style="padding:7px;"><span style="display:inline-block;padding:3px 8px;border-radius:999px;font-size:11px;font-weight:700;background:${c.releaseStatus === "Operational and verified" ? "#E6F4EA" : "#FFF4E5"};color:${c.releaseStatus === "Operational and verified" ? "#137333" : "#B26A00"};">${esc(c.releaseStatus)}</span></td>
                </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  return `
    <div style="max-width:1180px;margin:0 auto;">
      <div style="background:#FFF8E6;border:1px solid #E9D08A;border-radius:12px;padding:10px 14px;margin-bottom:12px;font-size:12.5px;color:#5C4200;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">
        <div>
          <strong style="background:#7A5600;color:#fff;padding:2px 8px;border-radius:999px;font-size:11px;margin-right:6px;">GFP-GROW, FINANCE PROSPER V4.0 COMMERCIAL EDITION · STAGING SANDBOX</strong>
          Prompts 56–65 · Fictional Saint Lucia Commercial Ecosystem · Mock Payments, Mock Emortelle &amp; Simulated IoT — Production (<code>askfordy.web.app</code>) Untouched.
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="ghost" style="font-size:12px;padding:5px 9px;" onclick="__AF.go(17)">🌊 Blue &amp; Green Hub</button>
          <button type="button" class="ghost" style="font-size:12px;padding:5px 9px;" onclick="__AF.go(16)">🏦 Laborie CU Demo</button>
        </div>
      </div>

      ${wsBannerHtml}

      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;">
        ${subTabs
          .map(
            (t) => `<button type="button" class="${activeSubTab === t.id ? "go" : "ghost"}" style="font-size:13px;" onclick="__AF.v4SetSubTab('${t.id}')">${t.label}</button>`
          )
          .join("")}
      </div>

      ${tabBody}
    </div>
  `;
}
