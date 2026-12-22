// ============================================================================
// GFP-GROW, FINANCE PROSPER V4.0 — PROMPTS 56 & 57
// Prompt 56: Autonomous AI Customer Onboarding Agent (17 Enterprise Types +
//            50-Member Institutional Bulk Import + Duplicate & Rollback Guard)
// Prompt 57: Intelligent Document Ingestion, OCR/AI Mapping, QuickBooks/Sage/
//            CSV/Excel Migration, Opening Trial Balance Reconciliation & Rollback
// ============================================================================

import {
  DEFAULT_CHART_OF_ACCOUNTS,
  createAccountingBook,
  postJournal,
  reverseJournal,
  toMinor,
  fromMinor,
} from "./agriforte-accounting.js";

// ── PROMPT 56: 17 SUPPORTED ENTERPRISE TYPES & 7 ONBOARDING CHANNELS ─────────
export const ONBOARDING_CHANNELS = [
  { id: "smartphone", label: "Smartphone (PWA / Mobile-First)", supportsOffline: true },
  { id: "web_browser", label: "Web Browser", supportsOffline: true },
  { id: "voice_conversation", label: "Hands-Free Voice Conversation (Vision-First)", supportsOffline: false },
  { id: "whatsapp_authorized", label: "Authorized WhatsApp Business Integration", supportsOffline: false },
  { id: "spreadsheet_upload", label: "Excel / CSV Spreadsheet Upload", supportsOffline: false },
  { id: "document_upload", label: "Document / Photo Upload (ID, Licence, Ledger)", supportsOffline: false },
  { id: "assisted_institutional", label: "Assisted Institutional / Bulk Onboarding", supportsOffline: false },
];

export const SUPPORTED_ENTERPRISE_TYPES = [
  {
    id: "individual_farmer",
    label: "Individual Farmer",
    workspace: "green",
    sector: "green",
    defaultPackage: "producer",
    estimatedMinutes: 6,
    modules: ["dashboard", "askjacs", "farms", "production", "accounting", "passport", "marketplace", "climate", "academy"],
    inventoryCategories: ["Seeds & Planting Material", "Fertilizers & Amendments", "Harvested Crops", "Small Tools"],
    roles: ["farmer", "extension_viewer"],
    reportingTemplates: ["Cash & Accrual Income Statement", "Crop-Cycle Gross Margin", "Digital Farm Passport Pack"],
    extraAccounts: [
      { code: "1310", name: "Growing Crops & Biological Inventory", type: "Asset", normal: "DR" },
      { code: "4110", name: "Fresh Produce & Root Crop Sales", type: "Revenue", normal: "CR" },
    ],
    trainingRecommendations: ["Digital Farm Bookkeeping Essentials", "Climate-Smart Root Crop Planning", "Voice-First Mobile Logging"],
  },
  {
    id: "commercial_farm",
    label: "Commercial Farm",
    workspace: "green",
    sector: "green",
    defaultPackage: "professional",
    estimatedMinutes: 8,
    modules: ["dashboard", "askjacs", "farms", "production", "accounting", "passport", "loans", "marketplace", "equipment", "iot", "climate", "reports"],
    inventoryCategories: ["Certified Seeds", "Agro-Inputs & Substrates", "Cold-Room Produce Lots", "Packaging & Crates", "Spare Parts"],
    roles: ["farm_owner", "farm_manager", "accountant", "field_supervisor"],
    reportingTemplates: ["IFRS for SMEs Financial Pack", "Enterprise Cost-of-Production Report", "Lender Credit-Readiness Dossier"],
    extraAccounts: [
      { code: "1520", name: "Greenhouses, Irrigation & Farm Machinery", type: "Asset", normal: "DR" },
      { code: "5150", name: "Agricultural Labour & Crew Payroll", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["Accrual Farm Accounting & Bank Reconciliation", "Export Grading & Cold-Chain QA", "DSCR & Loan Readiness"],
  },
  {
    id: "livestock_enterprise",
    label: "Livestock & Poultry Enterprise",
    workspace: "green",
    sector: "green",
    defaultPackage: "producer",
    estimatedMinutes: 7,
    modules: ["dashboard", "askjacs", "farms", "production", "accounting", "passport", "marketplace", "tele_vet", "climate"],
    inventoryCategories: ["Feed & Concentrates", "Veterinary Supplies & Vaccines", "Live Herd / Flock", "Eggs & Chilled Meat Lots"],
    roles: ["farmer", "herd_manager", "veterinary_advisor"],
    reportingTemplates: ["Flock/Herd FCR & Mortality Ledger", "Withdrawal-Period Compliance Log", "Livestock Gross Margin"],
    extraAccounts: [
      { code: "1320", name: "Biological Assets — Livestock & Poultry", type: "Asset", normal: "DR" },
      { code: "5160", name: "Animal Feed, Vet & Biosecurity Costs", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["Broiler & Layer Biosecurity Protocol", "Medication Withdrawal Tracking", "Small Ruminant Nutrition"],
  },
  {
    id: "fishing_enterprise",
    label: "Fishing Enterprise",
    workspace: "blue",
    sector: "blue",
    defaultPackage: "producer",
    estimatedMinutes: 6,
    modules: ["dashboard", "askjacs", "blue_erp", "accounting", "passport", "marine_safety", "marketplace", "traceability", "equipment"],
    inventoryCategories: ["Fuel & 2-Stroke Oil", "Ice & Chilled Catch", "Bait & Tackle", "Safety & Marine Gear"],
    roles: ["fisher", "captain", "crew_member", "accountant"],
    reportingTemplates: ["Trip Profitability & Catch Log", "Crew Share Settlement Statement", "Blue Enterprise Passport"],
    extraAccounts: [
      { code: "4120", name: "Marine Catch & Landing Sales", type: "Revenue", normal: "CR" },
      { code: "5170", name: "Marine Fuel, Ice & Bait Expenses", type: "Expense", normal: "DR" },
      { code: "5180", name: "Crew Share & Catch Settlements", type: "Expense", normal: "DR" },
      { code: "2350", name: "Vessel Maintenance Reserve", type: "Liability", normal: "CR" },
    ],
    trainingRecommendations: ["Offline Catch & Crew-Split Recording", "Marine Safety & Float Plan Protocol", "Boat-to-Hotel Cold Chain"],
  },
  {
    id: "vessel_owner",
    label: "Vessel Owner / Fleet Operator",
    workspace: "blue",
    sector: "blue",
    defaultPackage: "professional",
    estimatedMinutes: 8,
    modules: ["dashboard", "blue_erp", "marine_assets", "accounting", "passport", "loans", "insurance", "equipment", "iot", "reports"],
    inventoryCategories: ["Outboard Spare Parts", "Marine Fuels & Lubricants", "Safety & Life-Saving Equipment", "Fishing Gear"],
    roles: ["vessel_owner", "captain", "fleet_manager", "accountant"],
    reportingTemplates: ["Vessel Asset & Depreciation Register", "Maintenance Reserve Cash Forecast", "Fleet Trip Profitability"],
    extraAccounts: [
      { code: "1530", name: "Fishing Vessels & Outboard Motors", type: "Asset", normal: "DR" },
      { code: "1535", name: "Accumulated Depreciation — Marine Assets", type: "Asset", normal: "CR" },
      { code: "2350", name: "Marine Maintenance Reserve", type: "Liability", normal: "CR" },
    ],
    trainingRecommendations: ["Marine Asset Valuation & Insurance Readiness", "Crew Contract & Settlement Governance", "Vessel Financing Packages"],
  },
  {
    id: "aquaculture_operator",
    label: "Aquaculture Operator",
    workspace: "blue",
    sector: "blue",
    defaultPackage: "professional",
    estimatedMinutes: 8,
    modules: ["dashboard", "blue_erp", "aquaculture", "accounting", "passport", "iot", "traceability", "climate", "reports"],
    inventoryCategories: ["Fingerlings / Stocking Biomass", "Floating Pellets & Feed", "Water-Quality Reagents", "Harvested Fish Lots"],
    roles: ["aquaculture_owner", "hatchery_tech", "accountant"],
    reportingTemplates: ["Biomass & FCR Production Report", "Water-Quality IoT Compliance Log", "Cost-per-kg Margin Statement"],
    extraAccounts: [
      { code: "1330", name: "Aquaculture Biomass Inventory", type: "Asset", normal: "DR" },
      { code: "5190", name: "Aquaculture Feed & Aeration Power", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["Dissolved Oxygen & Pond Telemetry", "Feed Conversion Optimization", "Cold-Chain Harvest Certification"],
  },
  {
    id: "seaweed_producer",
    label: "Seaweed / Seamoss Producer",
    workspace: "blue",
    sector: "blue",
    defaultPackage: "producer",
    estimatedMinutes: 6,
    modules: ["dashboard", "blue_erp", "aquaculture", "accounting", "passport", "marketplace", "traceability", "mrv", "climate"],
    inventoryCategories: ["Seedstock Lines & Stakes", "Ropes, Buoys & Rafts", "Solar-Dried Seamoss Lots", "Value-Added Seamoss Gel"],
    roles: ["seaweed_producer", "coop_member", "quality_inspector"],
    reportingTemplates: ["Dry-Weight Yield & Moisture Report", "Blue Carbon & Habitat MRV Summary", "Export Lot Traceability Pack"],
    extraAccounts: [
      { code: "4130", name: "Dried Seamoss & Value-Added Sales", type: "Revenue", normal: "CR" },
      { code: "5195", name: "Raft Lines, Drying Rack & Marine Gear", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["Saint Lucia Eucheuma Seamoss Quality Standards", "Solar Drying & Traceability QR Labels", "Co-op Export Aggregation"],
  },
  {
    id: "seafood_processor",
    label: "Seafood & Agro-Processor",
    workspace: "market",
    sector: "blue",
    defaultPackage: "professional",
    estimatedMinutes: 9,
    modules: ["dashboard", "marketplace", "traceability", "accounting", "payments", "iot", "compliance", "reports"],
    inventoryCategories: ["Raw Landed Seafood", "Processed Fillets & Portions", "Vacuum Packaging & Ice", "Cold-Storage Lots"],
    roles: ["plant_manager", "qa_officer", "accountant", "dispatch_lead"],
    reportingTemplates: ["Processing Yield & Spoilage Reconciliation", "HACCP / Cold-Chain Batch Audit", "Buyer Receivable Aging"],
    extraAccounts: [
      { code: "1340", name: "Processed Cold-Chain Inventory", type: "Asset", normal: "DR" },
      { code: "5210", name: "Processing, Ice & Cold-Storage Utilities", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["Batch-Level Traceability & Recall Drills", "Cold-Room IoT Threshold Alerts", "HoReCa Fulfillment SLAs"],
  },
  {
    id: "agricultural_cooperative",
    label: "Agricultural Cooperative",
    workspace: "cooperative",
    sector: "green",
    defaultPackage: "institutional",
    estimatedMinutes: 9,
    modules: ["dashboard", "cooperatives", "accounting", "marketplace", "equipment", "payments", "insurance", "compliance", "reports"],
    inventoryCategories: ["Bulk Input Pool (Fertilizer/Seed)", "Aggregated Member Produce", "Shared Tractors & Implements"],
    roles: ["coop_admin", "treasurer", "aggregation_clerk", "auditor", "member"],
    reportingTemplates: ["Member Settlement & Common-Cost Statement", "Cooperative Statutory Financial Statements", "Shared Machinery ROI"],
    extraAccounts: [
      { code: "2410", name: "Member Settlement Clearing Payable", type: "Liability", normal: "CR" },
      { code: "3200", name: "Member Share Capital & Contributions", type: "Equity", normal: "CR" },
      { code: "4220", name: "Cooperative Marketing & Handling Commission", type: "Revenue", normal: "CR" },
    ],
    trainingRecommendations: ["Cooperative Segregation of Duties", "Transparent Common-Cost Allocation", "Group Insurance & Bulk Buying"],
  },
  {
    id: "fishing_cooperative",
    label: "Fishing Cooperative",
    workspace: "cooperative",
    sector: "blue",
    defaultPackage: "institutional",
    estimatedMinutes: 9,
    modules: ["dashboard", "cooperatives", "blue_erp", "accounting", "marketplace", "traceability", "equipment", "insurance", "marine_safety", "reports"],
    inventoryCategories: ["Co-op Fuel & Ice Depot", "Landed Seafood Pool", "Shared Cold Rooms & Winches", "Marine Safety Kits"],
    roles: ["coop_admin", "landing_officer", "treasurer", "auditor", "fisher_member"],
    reportingTemplates: ["Landing-Site Catch & Member Settlement", "Ice/Fuel Depot Inventory Reconciliation", "Co-op Governance & Audit Log"],
    extraAccounts: [
      { code: "2410", name: "Fisher Member Settlement Payable", type: "Liability", normal: "CR" },
      { code: "4230", name: "Ice Plant, Cold Room & Slipway Fees", type: "Revenue", normal: "CR" },
    ],
    trainingRecommendations: ["Fishing Co-op Landing Accounting", "Boat-to-Hotel Cold-Chain Aggregation", "Group Vessel Insurance Workflows"],
  },
  {
    id: "hotel_restaurant",
    label: "Hotel & Restaurant (HoReCa)",
    workspace: "market",
    sector: "commercial",
    defaultPackage: "institutional",
    estimatedMinutes: 7,
    modules: ["dashboard", "marketplace", "traceability", "payments", "compliance", "reports"],
    inventoryCategories: ["Local Farm Produce Orders", "Traceable Seafood Orders", "Recurring Weekly Contracts"],
    roles: ["procurement_manager", "executive_chef", "accounts_payable"],
    reportingTemplates: ["Local Sourcing & Import-Substitution Report", "Supplier On-Time & Grade Scorecard", "Cold-Chain Traceability Log"],
    extraAccounts: [
      { code: "5250", name: "Local Agricultural & Seafood Purchases", type: "Expense", normal: "DR" },
      { code: "2050", name: "Local Producer Accounts Payable", type: "Liability", normal: "CR" },
    ],
    trainingRecommendations: ["Standing Weekly PO & Harvest Forecasting", "QR Traceability Verification for Guests", "Invoice & Dispute Settlement"],
  },
  {
    id: "supermarket",
    label: "Supermarket & Retail Chain",
    workspace: "market",
    sector: "commercial",
    defaultPackage: "institutional",
    estimatedMinutes: 8,
    modules: ["dashboard", "marketplace", "traceability", "payments", "compliance", "reports"],
    inventoryCategories: ["Grade-A Retail Produce", "Packaged Local Staples", "Chilled Poultry & Seafood"],
    roles: ["category_buyer", "receiving_qa", "accounts_payable"],
    reportingTemplates: ["Retail Produce Supply Forecast", "Shrinkage & Quality Dispute Summary", "Local Food Basket Spend"],
    extraAccounts: [
      { code: "5260", name: "Produce & Seafood Cost of Goods", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["Forward-Harvest Procurement Planning", "Grade-A Delivery & Barcode Standards", "Automated Payment Reconciliation"],
  },
  {
    id: "exporter",
    label: "Agricultural & Seafood Exporter",
    workspace: "market",
    sector: "commercial",
    defaultPackage: "institutional",
    estimatedMinutes: 9,
    modules: ["dashboard", "marketplace", "traceability", "compliance", "payments", "accounting", "reports"],
    inventoryCategories: ["Export-Grade Produce Lots", "Export-Grade Seafood & Seamoss", "Phytosanitary & Health Docs"],
    roles: ["export_manager", "compliance_officer", "accountant"],
    reportingTemplates: ["Export Documentation & Phytosanitary Pack", "Multi-Currency FX Realization Report", "Batch Recall Readiness"],
    extraAccounts: [
      { code: "4140", name: "Regional & International Export Sales", type: "Revenue", normal: "CR" },
      { code: "5280", name: "Freight, Customs & Cold-Chain Export Costs", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["CARICOM & OECS Export Compliance", "Multi-Currency Receivables & FX Tracking", "Zero-PII Batch Traceability"],
  },
  {
    id: "credit_union",
    label: "Credit Union / Financial Institution",
    workspace: "finance",
    sector: "finance",
    defaultPackage: "institutional",
    estimatedMinutes: 10,
    modules: ["dashboard", "credit_union", "loans", "passport", "payments", "compliance", "reports", "admin"],
    inventoryCategories: ["Member Loan Portfolios", "Collateral & Vessel Valuations", "Verified Financial Packs"],
    roles: ["credit_officer", "credit_approver", "institution_admin", "auditor"],
    reportingTemplates: ["PAR 30/90 Agricultural & Fisheries Portfolio", "Maker-Checker Credit Committee Log", "Core Banking Reconciliation"],
    extraAccounts: [
      { code: "1250", name: "Agricultural & Fisheries Member Loans Receivable", type: "Asset", normal: "DR" },
      { code: "4310", name: "Member Loan Interest Income", type: "Revenue", normal: "CR" },
    ],
    trainingRecommendations: ["Digital Enterprise Passport Verification", "Seasonal Cash-Flow Stress Testing", "Emortelle Adapter Governance"],
  },
  {
    id: "insurance_institution",
    label: "Insurance Institution / Parametric Provider",
    workspace: "finance",
    sector: "finance",
    defaultPackage: "institutional",
    estimatedMinutes: 8,
    modules: ["dashboard", "insurance", "climate", "disaster", "passport", "compliance", "reports"],
    inventoryCategories: ["Policy Referrals", "Pre-Disaster Asset Inventories", "Parametric Trigger Telemetry"],
    roles: ["underwriting_reviewer", "claims_assessor", "compliance_admin"],
    reportingTemplates: ["Geotagged Asset Underwriting Pack", "Post-Disaster Loss Evidence Dossier", "Group Co-op Referral Pipeline"],
    extraAccounts: [
      { code: "4320", name: "Referral & Underwriting Service Fees", type: "Revenue", normal: "CR" },
    ],
    trainingRecommendations: ["Parametric Weather Trigger Integration", "Masked-GPS Claims Verification", "Co-op Group Coverage Onboarding"],
  },
  {
    id: "government_department",
    label: "Government Ministry / Fisheries Dept",
    workspace: "government",
    sector: "government",
    defaultPackage: "institutional",
    estimatedMinutes: 9,
    modules: ["dashboard", "government", "climate", "disaster", "academy", "compliance", "mrv", "reports"],
    inventoryCategories: ["Parish Producer Registry", "Extension Field Visits", "Subsidy & Voucher Programmes"],
    roles: ["ministry_admin", "extension_officer", "fisheries_officer", "auditor"],
    reportingTemplates: ["Parish Production & Food Security Brief", "Subsidy Disbursement & Impact Audit", "Post-Disaster Sector Loss Summary"],
    extraAccounts: [
      { code: "5310", name: "Approved Farmer/Fisher Subsidy Allocations", type: "Expense", normal: "DR" },
    ],
    trainingRecommendations: ["Consent-Based Producer Telemetry", "Regional Pest & Cyclone Early Warning", "Extension Officer Digital Field Kit"],
  },
  {
    id: "development_programme",
    label: "Development Programme / Donor Partner",
    workspace: "climate",
    sector: "government",
    defaultPackage: "institutional",
    estimatedMinutes: 9,
    modules: ["dashboard", "government", "grants", "mrv", "climate", "academy", "reports"],
    inventoryCategories: ["Beneficiary Cohort Baselines", "MRV Climate Indicators", "Grant Milestones"],
    roles: ["programme_manager", "me_specialist", "auditor"],
    reportingTemplates: ["Financial Inclusion & Yield Baseline Report", "MRV Pre-Audit Sustainability Brief", "Donor Disbursement Impact Pack"],
    extraAccounts: [
      { code: "3300", name: "Restricted Programme Grant Funds", type: "Equity", normal: "CR" },
    ],
    trainingRecommendations: ["Baseline-to-Impact M&E Dashboards", "Sponsored Subscription Voucher Administration", "Pre-Audit MRV Verification"],
  },
];

const JURISDICTION_TAX_DEFAULTS = {
  "Saint Lucia": { currency: "XCD", vatRatePct: 12.5, agriFoodExempt: true, status: "demonstration_config_verify_local" },
  Grenada: { currency: "XCD", vatRatePct: 15.0, agriFoodExempt: true, status: "demonstration_config_verify_local" },
  Dominica: { currency: "XCD", vatRatePct: 15.0, agriFoodExempt: true, status: "demonstration_config_verify_local" },
  "Saint Vincent and the Grenadines": { currency: "XCD", vatRatePct: 16.0, agriFoodExempt: true, status: "demonstration_config_verify_local" },
  Barbados: { currency: "BBD", vatRatePct: 17.5, agriFoodExempt: true, status: "demonstration_config_verify_local" },
  "Trinidad and Tobago": { currency: "TTD", vatRatePct: 12.5, agriFoodExempt: true, status: "demonstration_config_verify_local" },
  Jamaica: { currency: "JMD", vatRatePct: 15.0, agriFoodExempt: true, status: "demonstration_config_verify_local" },
};

function normalizeKey(str) {
  return String(str || "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
}

function inferEnterpriseTypeFromDescription(text = "") {
  const t = String(text || "").toLowerCase();
  if (/credit union|lender|bank|loan officer/.test(t)) return "credit_union";
  if (/insur|parametric|underwrit/.test(t)) return "insurance_institution";
  if (/ministry|government|department of fisheries|extension service/.test(t)) return "government_department";
  if (/donor|undp|fao|cdb|gcf|development programme|grant/.test(t)) return "development_programme";
  if (/fishing co-?op|fishers co-?op/.test(t)) return "fishing_cooperative";
  if (/co-?op|cooperative/.test(t)) return "agricultural_cooperative";
  if (/seamoss|seaweed|eucheuma/.test(t)) return "seaweed_producer";
  if (/aquaculture|tilapia|pond|hatchery|shrimp/.test(t)) return "aquaculture_operator";
  if (/processor|fillet|packhouse|cold chain/.test(t)) return "seafood_processor";
  if (/vessel owner|fleet|pirogue|boat owner/.test(t)) return "vessel_owner";
  if (/fish|catch|mahi|snapper|tuna|fisher/.test(t)) return "fishing_enterprise";
  if (/hotel|resort|restaurant|chef|horeca/.test(t)) return "hotel_restaurant";
  if (/supermarket|grocery|massy|retail/.test(t)) return "supermarket";
  if (/export|container|phytosanitary/.test(t)) return "exporter";
  if (/broiler|layer|poultry|cattle|goat|sheep|pig|livestock/.test(t)) return "livestock_enterprise";
  if (/commercial farm|greenhouse|estate|acres/.test(t)) return "commercial_farm";
  return "individual_farmer";
}

export function generateAutonomousOnboardingPlan(intake = {}, existingEnterprises = []) {
  const enterpriseTypeId =
    intake.enterpriseType && SUPPORTED_ENTERPRISE_TYPES.some((e) => e.id === intake.enterpriseType)
      ? intake.enterpriseType
      : inferEnterpriseTypeFromDescription(intake.activities || intake.description || intake.name || "");

  const spec = SUPPORTED_ENTERPRISE_TYPES.find((e) => e.id === enterpriseTypeId) || SUPPORTED_ENTERPRISE_TYPES[0];
  const country = intake.country || "Saint Lucia";
  const taxCfg = JURISDICTION_TAX_DEFAULTS[country] || JURISDICTION_TAX_DEFAULTS["Saint Lucia"];
  const tenantId = intake.tenantId || `tnt-${normalizeKey(country).slice(0, 3)}-${normalizeKey(intake.name || "demo").slice(0, 12) || "ent"}`;
  const language = ["en", "lc", "fr", "es"].includes(intake.language) ? intake.language : "en";
  const channel = ONBOARDING_CHANNELS.some((c) => c.id === intake.channel) ? intake.channel : "smartphone";

  // Duplicate detection against existing records in the same tenant or national ID
  const duplicateMatches = (existingEnterprises || []).filter((e) => {
    const sameReg = intake.registrationNumber && e.registrationNumber && normalizeKey(intake.registrationNumber) === normalizeKey(e.registrationNumber);
    const samePhone = intake.phone && e.phone && normalizeKey(intake.phone) === normalizeKey(e.phone);
    const sameNameParish =
      intake.name &&
      e.name &&
      normalizeKey(intake.name) === normalizeKey(e.name) &&
      normalizeKey(intake.parish || "") === normalizeKey(e.parish || "");
    return Boolean(sameReg || samePhone || sameNameParish);
  });

  // Merge core CoA + enterprise-specific accounts (deduplicated by code)
  const seenCodes = new Set();
  const chartOfAccounts = [...DEFAULT_CHART_OF_ACCOUNTS, ...spec.extraAccounts].filter((a) => {
    if (seenCodes.has(a.code)) return false;
    seenCodes.add(a.code);
    return true;
  });

  const planId = `ONB-${Date.now().toString(36).toUpperCase()}-${Math.abs(normalizeKey(intake.name || "x").length * 37 + chartOfAccounts.length)}`;

  return {
    planId,
    status: duplicateMatches.length ? "duplicate_review_required" : "awaiting_human_confirmation",
    reversible: true,
    channel,
    estimatedMinutes: spec.estimatedMinutes,
    withinTenMinuteTarget: spec.estimatedMinutes <= 10,
    tenantId,
    enterpriseProfile: {
      name: intake.name || `Fictional ${spec.label}`,
      enterpriseType: spec.id,
      enterpriseTypeLabel: spec.label,
      sector: spec.sector,
      workspace: spec.workspace,
      country,
      parish: intake.parish || "Laborie",
      language,
      currency: intake.currency || taxCfg.currency,
      phone: intake.phone || null,
      registrationNumber: intake.registrationNumber || null,
      activities: intake.activities || spec.label,
      assetsSummary: intake.assets || [],
      employeesCount: Number(intake.employeesCount || 1),
      customersCount: Number(intake.customersCount || 0),
      suppliersCount: Number(intake.suppliersCount || 0),
      financingNeeds: intake.financingNeeds || "working_capital_optional",
      isFictionalDemo: intake.isFictionalDemo !== false,
    },
    chartOfAccounts,
    taxSettings: {
      country,
      currency: intake.currency || taxCfg.currency,
      standardVatRatePct: taxCfg.vatRatePct,
      agriculturalConcessionEligible: taxCfg.agriFoodExempt,
      verificationStatus: taxCfg.status,
      note: "Verify active tax exemptions with Inland Revenue before filing.",
    },
    enabledModules: [...spec.modules],
    inventoryCategories: [...spec.inventoryCategories],
    assignedRoles: [...spec.roles],
    reportingTemplates: [...spec.reportingTemplates],
    digitalEnterprisePassport: {
      template: spec.sector === "blue" ? "blue_enterprise_passport_v1" : "green_farm_passport_v1",
      verificationStatus: "self_declared_pending_verification",
      publicQrContainsPii: false,
    },
    recommendedDashboards: [spec.workspace, "dashboard", "reports"],
    trainingRecommendations: [...spec.trainingRecommendations],
    recommendedPackage: intake.preferredPackage || spec.defaultPackage,
    duplicateDetected: duplicateMatches.length > 0,
    duplicateMatches: duplicateMatches.map((d) => ({ id: d.id || d.planId, name: d.name, registrationNumber: d.registrationNumber || null })),
    safetyGuards: {
      liveFinancialAccountsCreated: false,
      governmentRegistrationsSubmitted: false,
      paymentsExecuted: false,
      humanConfirmationRequired: true,
    },
    auditTrail: [
      {
        at: new Date().toISOString(),
        action: "ONBOARDING_PLAN_GENERATED",
        channel,
        enterpriseType: spec.id,
        duplicateDetected: duplicateMatches.length > 0,
      },
    ],
  };
}

export function confirmAndActivateOnboardingPlan(plan, { confirmedBy = "Owner / Admin", tenantId } = {}) {
  if (!plan || !plan.planId) throw new Error("INVALID_ONBOARDING_PLAN");
  if (tenantId && plan.tenantId !== tenantId) {
    throw new Error("TENANT_ISOLATION_VIOLATION: Cross-tenant onboarding activation denied.");
  }
  if (plan.duplicateDetected && !plan.duplicateOverrideApproved) {
    throw new Error("DUPLICATE_ENTERPRISE_BLOCKED: Resolve duplicate match before activation.");
  }
  const previousSnapshot = JSON.parse(JSON.stringify(plan));
  const accountingBook = createAccountingBook({
    farmName: plan.enterpriseProfile.name,
    currency: plan.enterpriseProfile.currency,
  });
  for (const acc of plan.chartOfAccounts) {
    if (!accountingBook.accounts.some((a) => a.code === acc.code)) {
      accountingBook.accounts.push({
        code: acc.code,
        name: acc.name,
        type: String(acc.type || "asset").toLowerCase(),
        normal: acc.normal === "CR" || acc.normal === "credit" ? "credit" : "debit",
      });
    }
  }

  return {
    ...plan,
    status: "activated",
    activatedAt: new Date().toISOString(),
    confirmedBy,
    accountingBook,
    rollbackSnapshot: previousSnapshot,
    auditTrail: [
      ...(plan.auditTrail || []),
      {
        at: new Date().toISOString(),
        action: "ONBOARDING_PLAN_ACTIVATED",
        confirmedBy,
        reversible: true,
      },
    ],
  };
}

export function rollbackOnboardingActivation(activatedPlan, { rolledBackBy = "Admin", reason = "Reversible configuration rollback" } = {}) {
  if (!activatedPlan || !activatedPlan.rollbackSnapshot) {
    throw new Error("NO_ROLLBACK_SNAPSHOT_AVAILABLE");
  }
  return {
    ...activatedPlan.rollbackSnapshot,
    status: "rolled_back",
    auditTrail: [
      ...(activatedPlan.auditTrail || []),
      { at: new Date().toISOString(), action: "ONBOARDING_ROLLED_BACK", rolledBackBy, reason },
    ],
  };
}

export function runBulkInstitutionalOnboarding({ institutionTenantId = "laborie-demo", members = [], confirmedBy = "Institution Onboarding Admin" } = {}) {
  const accepted = [];
  const duplicates = [];
  const registry = [];

  for (let i = 0; i < members.length; i++) {
    const m = members[i];
    const plan = generateAutonomousOnboardingPlan(
      {
        ...m,
        tenantId: institutionTenantId,
        channel: "assisted_institutional",
        isFictionalDemo: true,
      },
      registry
    );
    if (plan.duplicateDetected) {
      duplicates.push({
        rowIndex: i + 1,
        name: m.name,
        registrationNumber: m.registrationNumber || null,
        matchedIds: plan.duplicateMatches.map((x) => x.id),
      });
      continue;
    }
    const activated = confirmAndActivateOnboardingPlan(plan, { confirmedBy, tenantId: institutionTenantId });
    accepted.push(activated);
    registry.push({
      id: activated.planId,
      name: activated.enterpriseProfile.name,
      phone: activated.enterpriseProfile.phone,
      parish: activated.enterpriseProfile.parish,
      registrationNumber: activated.enterpriseProfile.registrationNumber,
    });
  }

  return {
    batchId: `BULK-${institutionTenantId.toUpperCase()}-${accepted.length}`,
    institutionTenantId,
    totalInputRows: members.length,
    onboardedCount: accepted.length,
    duplicateSkippedCount: duplicates.length,
    duplicates,
    enterprises: accepted,
    tenantIsolated: accepted.every((a) => a.tenantId === institutionTenantId),
    reversible: true,
    safetyGuards: {
      liveFinancialAccountsCreated: false,
      governmentRegistrationsSubmitted: false,
      paymentsExecuted: false,
    },
  };
}

// ── PROMPT 57: INTELLIGENT DOCUMENT INGESTION & DATA MIGRATION ───────────────
export const SUPPORTED_INGESTION_DOCUMENTS = [
  "handwritten_farm_notebook",
  "fishing_trip_record",
  "sales_receipt",
  "supplier_invoice",
  "bank_statement",
  "credit_union_statement",
  "financial_statement",
  "trial_balance",
  "inventory_record",
  "asset_register",
  "vessel_registration",
  "fishing_licence",
  "insurance_policy",
  "land_lease",
  "buyer_contract",
  "payroll_record",
  "cooperative_member_register",
];

export const MIGRATION_IMPORT_TEMPLATES = [
  { id: "tpl_quickbooks_tb", sourceSystem: "QuickBooks Online / Desktop", format: "CSV/Excel", columns: ["AccountCode", "AccountName", "DebitXCD", "CreditXCD"] },
  { id: "tpl_sage_tb", sourceSystem: "Sage 50 / Business Cloud", format: "CSV/Excel", columns: ["NominalCode", "AccountName", "Debit", "Credit"] },
  { id: "tpl_farm_ledger", sourceSystem: "Excel / Handwritten Farm Notebook", format: "CSV/Photo/PDF", columns: ["Date", "Description", "Category", "AmountXCD", "PaymentMethod"] },
  { id: "tpl_fisheries_trip", sourceSystem: "Fishing Trip & Fuel Receipt", format: "Photo/CSV", columns: ["TripDate", "Vessel", "ExpenseType", "Vendor", "AmountXCD", "ReceiptNo"] },
  { id: "tpl_coop_members", sourceSystem: "Cooperative / Credit Union Register", format: "Excel/CSV", columns: ["MemberId", "FullName", "EnterpriseType", "Parish", "Phone", "ShareCapitalXCD"] },
];

function computeSourceHash(str) {
  let h = 2166136261;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return `doc-${(h >>> 0).toString(16).padStart(8, "0")}`;
}

export function classifyUploadedDocument(doc = {}) {
  const hint = `${doc.fileName || ""} ${doc.declaredType || ""} ${doc.rawText || ""}`.toLowerCase();
  if (/trial[\s_-]?balance|opening[\s_-]?balance|debit.*credit/.test(hint)) return "trial_balance";
  if (/fishing|fuel|ice|bait|outboard|pirogue|landing/.test(hint) && /receipt|bill|invoice|slip/.test(hint)) return "fishing_trip_record";
  if (/bank[\s_-]?statement|chequing|clearing/.test(hint)) return "bank_statement";
  if (/credit[\s_-]?union|emortelle|share[\s_-]?account/.test(hint)) return "credit_union_statement";
  if (/supplier|vendor|invoice|inv-/.test(hint)) return "supplier_invoice";
  if (/sales[\s_-]?receipt|pos[\s_-]?receipt/.test(hint)) return "sales_receipt";
  if (/vessel[\s_-]?reg|maritime|hull/.test(hint)) return "vessel_registration";
  if (/licence|license|permit/.test(hint)) return "fishing_licence";
  if (/insurance|policy|underwrit/.test(hint)) return "insurance_policy";
  if (/lease|parcel|crown[\s_-]?land/.test(hint)) return "land_lease";
  if (/contract|purchase[\s_-]?order|hotel/.test(hint)) return "buyer_contract";
  if (/payroll|nic|salary|wage/.test(hint)) return "payroll_record";
  if (/member[\s_-]?register|co-?op/.test(hint)) return "cooperative_member_register";
  if (/asset[\s_-]?register|depreciation|tractor/.test(hint)) return "asset_register";
  if (/inventory|stock[\s_-]?count/.test(hint)) return "inventory_record";
  if (/balance[\s_-]?sheet|income[\s_-]?statement/.test(hint)) return "financial_statement";
  return "handwritten_farm_notebook";
}

export function ingestDocumentAndProposeMigration(doc = {}, existingIngestions = []) {
  const docType = SUPPORTED_INGESTION_DOCUMENTS.includes(doc.declaredType)
    ? doc.declaredType
    : classifyUploadedDocument(doc);
  const rawText = String(doc.rawText || doc.ocrText || "");
  const sourceHash = computeSourceHash(`${docType}|${doc.referenceNo || ""}|${doc.date || ""}|${doc.amountMajor || ""}|${rawText}`);

  // Extract amount & vendor/date if supplied via OCR text (prefer explicit currency-prefixed amounts over e.g. "2-stroke")
  const currencyAmountMatch = rawText.match(/(?:EC\$|XCD|US\$|BBD|TTD|\$)\s*([0-9]+(?:,[0-9]{3})*(?:\.[0-9]{1,2})?)/i);
  const fallbackAmountMatch = rawText.match(/\b([0-9]+(?:,[0-9]{3})*\.[0-9]{2})\b/);
  const amountMatch = currencyAmountMatch || fallbackAmountMatch;
  const extractedAmount =
    doc.amountMajor != null
      ? Number(doc.amountMajor)
      : amountMatch
      ? Number(amountMatch[1].replace(/,/g, ""))
      : null;

  const extractedDate =
    doc.date ||
    (rawText.match(/\b(20\d{2}-\d{2}-\d{2})\b/) || [])[1] ||
    null;

  const missingOrUncertain = [];
  if (!doc.enterpriseId) missingOrUncertain.push("enterpriseId");
  if (!extractedDate) missingOrUncertain.push("transactionDate");
  if ((docType === "fishing_trip_record" || docType === "supplier_invoice" || docType === "sales_receipt") && (!extractedAmount || extractedAmount <= 0)) {
    missingOrUncertain.push("amountXCD");
  }

  // Duplicate detection by referenceNo + vendor + amount OR exact sourceHash
  const duplicateHit = (existingIngestions || []).find((ex) => {
    if (ex.sourceHash && ex.sourceHash === sourceHash) return true;
    if (doc.referenceNo && ex.referenceNo && normalizeKey(doc.referenceNo) === normalizeKey(ex.referenceNo)) {
      if (doc.amountMajor == null || Math.abs(Number(ex.amountMajor || 0) - Number(doc.amountMajor || 0)) < 0.01) {
        return true;
      }
    }
    return false;
  });

  // Propose accounting classification
  const isFishingFuel = /fuel|diesel|gas|2-stroke|ice|bait/i.test(rawText) || docType === "fishing_trip_record";
  const isSale = docType === "sales_receipt" || /sold|sale|revenue/i.test(rawText);
  const debitCode = isSale ? "1010" : isFishingFuel ? "5170" : "5110";
  const creditCode = isSale ? "4110" : docType === "supplier_invoice" ? "2010" : "1010";
  const amountMinor = extractedAmount ? toMinor(extractedAmount) : 0;

  const proposedLines =
    amountMinor > 0
      ? [
          { accountCode: debitCode, debitMinor: amountMinor, creditMinor: 0 },
          { accountCode: creditCode, debitMinor: 0, creditMinor: amountMinor },
        ]
      : [];

  return {
    ingestionId: `ING-${Date.now().toString(36).toUpperCase()}-${sourceHash.slice(-4).toUpperCase()}`,
    sourceDocId: doc.sourceDocId || `SRC-${sourceHash.slice(-6).toUpperCase()}`,
    sourceHash,
    fileName: doc.fileName || `${docType}.jpg`,
    format: doc.format || "photo_ocr",
    sourceSystem: doc.sourceSystem || "Mobile Camera OCR",
    documentType: docType,
    enterpriseId: doc.enterpriseId || "unassigned_enterprise",
    referenceNo: doc.referenceNo || null,
    vendorOrCounterparty: doc.vendor || (rawText.match(/(?:from|at|vendor:?)\s+([A-Za-z0-9 &'.-]{3,35})/i) || [])[1] || "Unidentified Vendor",
    date: extractedDate,
    amountMajor: extractedAmount,
    currency: doc.currency || "XCD",
    missingOrUncertainFields: missingOrUncertain,
    duplicateDetected: Boolean(duplicateHit),
    duplicateOf: duplicateHit ? duplicateHit.ingestionId || duplicateHit.sourceDocId : null,
    proposedJournal: {
      memo: `${docType.replace(/_/g, " ")}: ${doc.vendor || doc.fileName || "Uploaded Document"}`,
      date: extractedDate || new Date().toISOString().slice(0, 10),
      lines: proposedLines,
      balanced: proposedLines.length === 2,
    },
    validationReport: {
      validForPosting: !duplicateHit && missingOrUncertain.length === 0 && proposedLines.length === 2,
      errors: [
        ...(duplicateHit ? ["DUPLICATE_DOCUMENT_DETECTED"] : []),
        ...missingOrUncertain.map((f) => `MISSING_FIELD:${f}`),
      ],
    },
    status: duplicateHit ? "blocked_duplicate" : "awaiting_human_approval",
    sourcePreserved: true,
    approvedBy: null,
    postedJournalId: null,
  };
}

export function approveAndPostIngestedDocument(book, ingestion, { approvedBy = "Enterprise Owner" } = {}) {
  if (!ingestion) throw new Error("INVALID_INGESTION");
  if (ingestion.duplicateDetected) {
    throw new Error("DUPLICATE_INGESTION_BLOCKED: Duplicate invoice/transaction cannot be posted.");
  }
  if (!ingestion.proposedJournal || !ingestion.proposedJournal.lines || ingestion.proposedJournal.lines.length < 2) {
    throw new Error("INCOMPLETE_PROPOSED_JOURNAL");
  }
  // Ensure required account codes exist on the target book
  const ensureAcc = (code, name, type, normal) => {
    if (!book.accounts.some((a) => a.code === code)) {
      book.accounts.push({ code, name, type, normal });
    }
  };
  ensureAcc("5170", "Marine Fuel, Ice & Bait Expenses", "expense", "debit");
  ensureAcc("5110", "Direct Production & Operating Inputs", "expense", "debit");
  ensureAcc("4110", "Fresh Produce & Catch Sales", "revenue", "credit");

  const entry = postJournal(book, {
    entryDate: ingestion.proposedJournal.date,
    description: `${ingestion.proposedJournal.memo} [Src:${ingestion.sourceDocId}]`,
    party: ingestion.vendorOrCounterparty || ingestion.sourceDocId,
    source: "ai_confirmed",
    lines: ingestion.proposedJournal.lines,
    idempotencyKey: `ing:${ingestion.sourceHash}`,
  });

  return {
    ...ingestion,
    status: "posted",
    approvedBy,
    approvedAt: new Date().toISOString(),
    postedJournalId: entry.id,
  };
}

export function importOpeningTrialBalance(book, { sourceSystem = "QuickBooks CSV", sourceDocId = "TB-OPEN-2026", asOfDate = "2026-01-01", rows = [], approvedBy = null } = {}) {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("EMPTY_TRIAL_BALANCE");
  }
  let totalDebitMinor = 0;
  let totalCreditMinor = 0;
  const lines = [];
  const errors = [];

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const dr = toMinor(Number(r.debitMajor || r.DebitXCD || r.Debit || 0));
    const cr = toMinor(Number(r.creditMajor || r.CreditXCD || r.Credit || 0));
    if (dr < 0 || cr < 0) errors.push(`Row ${i + 1}: Negative amount not allowed.`);
    if (dr > 0 && cr > 0) errors.push(`Row ${i + 1}: Specify either debit or credit, not both.`);
    if (dr === 0 && cr === 0) continue;

    const code = String(r.accountCode || r.AccountCode || r.NominalCode || "").trim();
    const name = String(r.accountName || r.AccountName || `Account ${code}`).trim();
    const type = String(
      r.type ||
        (code.startsWith("1")
          ? "asset"
          : code.startsWith("2")
          ? "liability"
          : code.startsWith("3")
          ? "equity"
          : code.startsWith("4")
          ? "revenue"
          : "expense")
    ).toLowerCase();
    const normal = type === "asset" || type === "expense" ? "debit" : "credit";

    if (!book.accounts.some((a) => a.code === code)) {
      book.accounts.push({ code, name, type, normal });
    }
    totalDebitMinor += dr;
    totalCreditMinor += cr;
    lines.push({ accountCode: code, debitMinor: dr, creditMinor: cr, memo: `Opening balance: ${name}` });
  }

  const varianceMinor = totalDebitMinor - totalCreditMinor;
  if (Math.abs(varianceMinor) > 0) {
    return {
      ok: false,
      rejected: true,
      reason: "UNBALANCED_OPENING_TRIAL_BALANCE",
      sourceDocId,
      sourceSystem,
      totalDebitMajor: fromMinor(totalDebitMinor),
      totalCreditMajor: fromMinor(totalCreditMinor),
      varianceMajor: fromMinor(varianceMinor),
      errors: [...errors, `Opening Trial Balance out of balance by ${fromMinor(varianceMinor)}.`],
      postedJournalId: null,
    };
  }
  if (!approvedBy) {
    return {
      ok: true,
      status: "awaiting_human_approval",
      sourceDocId,
      sourceSystem,
      totalDebitMajor: fromMinor(totalDebitMinor),
      totalCreditMajor: fromMinor(totalCreditMinor),
      varianceMajor: 0,
      lineCount: lines.length,
      postedJournalId: null,
    };
  }

  const journal = postJournal(book, {
    entryDate: asOfDate,
    description: `Opening Trial Balance Migration (${sourceSystem}) [Src:${sourceDocId}]`,
    party: sourceSystem,
    source: "ai_confirmed",
    lines,
    idempotencyKey: `opening-tb:${sourceDocId}:${asOfDate}`,
  });

  return {
    ok: true,
    status: "reconciled_and_posted",
    sourceDocId,
    sourceSystem,
    approvedBy,
    totalDebitMajor: fromMinor(totalDebitMinor),
    totalCreditMajor: fromMinor(totalCreditMinor),
    varianceMajor: 0,
    lineCount: lines.length,
    postedJournalId: journal.id,
    reversible: true,
  };
}

export function rollbackIngestionBatch(book, postedJournalId, { reason = "Controlled migration rollback", date } = {}) {
  if (!postedJournalId) throw new Error("MISSING_JOURNAL_ID_FOR_ROLLBACK");
  const rev = reverseJournal(book, postedJournalId, reason, date);
  return {
    ok: true,
    originalJournalId: postedJournalId,
    reversalJournalId: rev.id,
    reason,
    rolledBackAt: new Date().toISOString(),
  };
}
