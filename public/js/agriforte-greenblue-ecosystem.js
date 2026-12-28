/**
 * GFP-Grow, Finance Prosper Green & Blue Economy — Business Advisor & Household Resilience,
 * Government & Fisheries Officer Portal, Disaster Recovery, Grant Intelligence,
 * Environmental Sustainability & MRV, Commercialization Portal, and Unified Workspace UI
 * (Development Bible V3.0 · Prompts 49–55)
 *
 * Portable pure-JS domain module (ZERO Firebase SDK dependency).
 */

import { fromMinor } from "./agriforte-accounting.js";
import {
  computeAquacultureEconomics,
  computeMarineMaintenanceForecast,
  buildPublicEnterpriseQrPayload,
} from "./agriforte-blue-core.js";
import {
  INSURANCE_MARKETPLACE_PRODUCTS,
  FISHERIES_FINANCE_PRODUCTS,
  computeCooperativeSettlements,
  evaluateBatchColdChain,
  buildPublicTraceabilityQr,
} from "./agriforte-greenblue-finance.js";

/**
 * Prompt 49: AI Business Advisor & Household Financial Resilience
 * Separates Household Drawings (3100) from Business Expenses (5xxx), models NIC voluntary social insurance,
 * maintenance reserves, and never provides regulated advice or auto-moves funds.
 */
export function buildBusinessResilienceAdvice({
  enterpriseName,
  annualRevenueXcd = 148000,
  annualBusinessExpensesXcd = 94720,
  annualHouseholdDrawingsXcd = 26400,
  annualDebtServiceXcd = 12166,
  recommendedMaintenanceReserveXcd = 13200,
  nicMonthlyContributionXcd = 220,
}) {
  const businessNetSurplusXcd = annualRevenueXcd - annualBusinessExpensesXcd;
  const nicAnnualXcd = nicMonthlyContributionXcd * 12;
  const freeCashAfterDebtAndHouseholdXcd =
    businessNetSurplusXcd - annualDebtServiceXcd - annualHouseholdDrawingsXcd - recommendedMaintenanceReserveXcd - nicAnnualXcd;
  const savingsTargetMonthlyXcd = Math.max(0, Math.round(freeCashAfterDebtAndHouseholdXcd / 12));
  const householdRatioPct = businessNetSurplusXcd > 0 ? Number(((annualHouseholdDrawingsXcd / businessNetSurplusXcd) * 100).toFixed(1)) : 0;

  return {
    enterpriseName,
    businessNetSurplusXcd,
    annualHouseholdDrawingsXcd,
    drawingsSeparatedFromExpenses: true,
    householdDrawingRatioPct: householdRatioPct,
    annualDebtServiceXcd,
    recommendedMaintenanceReserveXcd,
    nicAnnualVoluntaryContributionXcd: nicAnnualXcd,
    projectedRetainedSurplusXcd: freeCashAfterDebtAndHouseholdXcd,
    recommendedMonthlySavingsGoalXcd: savingsTargetMonthlyXcd,
    automaticFundMovementAllowed: false,
    assumptions: [
      "Household drawings recorded in Owner Drawings (3100) and excluded from Operating Expenses (5xxx).",
      `NIC voluntary self-employed social insurance modeled at EC$${nicMonthlyContributionXcd}/mo (confirm official statutory rates with Saint Lucia NIC).`,
      `Maintenance & replacement reserve set aside at EC$${recommendedMaintenanceReserveXcd.toLocaleString()}/yr based on marine/farm asset depreciation.`,
    ],
    recommendations: [
      householdRatioPct > 60
        ? "Household drawings exceed 60% of net business surplus — cap monthly owner draw to protect working capital."
        : "Household drawings are within a sustainable ratio relative to net business surplus.",
      `Set aside EC$${Math.round(recommendedMaintenanceReserveXcd / 12).toLocaleString()}/mo into a dedicated engine/irrigation maintenance reserve before discretionary spending.`,
      `Keep NIC voluntary contributions current (EC$${nicMonthlyContributionXcd}/mo) for long-term retirement & sickness protection.`,
    ],
    disclosure:
      "Educational AI business planning estimate only — NOT regulated financial/investment advice; GFP-Grow, Finance Prosper never automatically transfers funds.",
  };
}

/**
 * Prompt 50: Government, Extension & Fisheries Officer Portal (Consent-Gated Individual Access + Geographic Aggregates)
 */
export function buildGovernmentOfficerDashboard(pilotDataset, { consentRequestedForId = null } = {}) {
  const byParish = {};
  for (const e of pilotDataset.enterprises || []) {
    if (!byParish[e.parish]) {
      byParish[e.parish] = { parish: e.parish, greenCount: 0, blueCount: 0, totalRevenueXcd: 0, verifiedCount: 0 };
    }
    if (e.economy === "green") byParish[e.parish].greenCount += 1;
    else byParish[e.parish].blueCount += 1;
    byParish[e.parish].totalRevenueXcd += Number(e.annualRevenueXcd || 0);
    if (e.passportStatus === "externally_verified") byParish[e.parish].verifiedCount += 1;
  }

  let individualAccessResult = null;
  if (consentRequestedForId) {
    const target = (pilotDataset.enterprises || []).find((e) => e.id === consentRequestedForId);
    if (!target) {
      individualAccessResult = { allowed: false, code: "ENTERPRISE_NOT_FOUND" };
    } else if (!target.consentActive) {
      individualAccessResult = { allowed: false, code: "INDIVIDUAL_CONSENT_REQUIRED" };
    } else {
      individualAccessResult = { allowed: true, enterprise: target };
    }
  }

  return {
    jurisdiction: pilotDataset.jurisdiction,
    totalEnterprises: pilotDataset.totalCount,
    greenEnterprises: pilotDataset.greenCount,
    blueEnterprises: pilotDataset.blueCount,
    parishAggregates: Object.values(byParish),
    subsidyProgrammes: [
      { id: "SUB-FUEL-DEMO", name: "Artisanal Fisher Fuel Rebate Tracking (Illustrative)", eligibleCount: 14, status: "sandbox_model" },
      { id: "SUB-GH-DEMO", name: "Climate-Smart Shadehouse & Drip Grant Co-Financing (Illustrative)", eligibleCount: 22, status: "sandbox_model" },
    ],
    exportFormats: ["CSV (Parish Aggregate)", "JSON (Open Data)", "GeoJSON (Parish Centroids — No Private Farm GPS)"],
    individualAccessResult,
    disclosure:
      "Demonstration institutional portal only — does NOT imply Saint Lucia Ministry of Agriculture or Department of Fisheries endorsement or access to live government databases.",
  };
}

/**
 * Prompt 51: Disaster Recovery & Climate Adaptation Loss Assessment (Masked Sensitive GPS)
 */
export function createDisasterRecoveryState() {
  return {
    preparednessChecklist: [
      { id: "prep-1", label: "Pre-storm geotagged asset inventory & serial numbers hashed", done: true },
      { id: "prep-2", label: "Vessels hauled to hurricane mooring / inland cradle", done: true },
      { id: "prep-3", label: "Greenhouse shade cloth removed & water tanks secured", done: false },
      { id: "prep-4", label: "Cold-storage backup generator fuel & battery verified", done: true },
    ],
    lossAssessments: [
      {
        id: "PDNA-DEMO-2026-01",
        event: "Simulated Category 1 Tropical Storm Surge & Wind Event (Fictional Drill)",
        enterpriseName: "MV Piton Star Fisheries & Green Valley Farm (Fictional Drill)",
        maskedGeoZone: "Southern Saint Lucia · Vieux Fort / Dennery Parish (Exact GPS Redacted)",
        directAssetDamageXcd: 18400,
        lostHarvestOrCatchXcd: 11200,
        totalEstimatedLossXcd: 29600,
        evidencePhotosHashed: 6,
        eligibleChannels: ["Government Emergency Relief Package", "Mock Parametric Insurance Claim Binder", "Credit Union Recovery Moratorium & Adaptation Loan"],
        sensitiveLocationsProtected: true,
      },
    ],
  };
}

/**
 * Prompt 52: Green & Blue Economy Grant Intelligence (Strict Status Classification — Never Claims Approved Grant)
 */
export const GRANT_OPPORTUNITIES_CATALOG = [
  {
    id: "GRT-CBF-EBA",
    institution: "Caribbean Biodiversity Fund (CBF)",
    programme: "Ecosystem-Based Adaptation (EbA) Facility — Coastal & Sustainable Fisheries",
    status: "verified_open_reference",
    statusLabel: "VERIFIED REFERENCE — CHECK LIVE CALL",
    sector: "blue",
    indicativeRangeUsd: "US$250,000 – US$1,000,000 (Consortium / Co-op)",
    deadlineNote: "Periodic Calls for Proposals — verify active window at caribbeanbiodiversityfund.org",
    eligibility: "Registered Caribbean CSOs, cooperatives, and eligible institutional partners",
    isApprovedGrant: false,
  },
  {
    id: "GRT-GEF-SGP",
    institution: "GEF Small Grants Programme (UNDP Saint Lucia)",
    programme: "Community Climate-Smart Agriculture, Seamoss & Marine Conservation",
    status: "verified_open_reference",
    statusLabel: "VERIFIED REFERENCE — CHECK LIVE CALL",
    sector: "both",
    indicativeRangeUsd: "Up to US$50,000 per community/co-op project",
    deadlineNote: "Rolling / national steering committee cycles — confirm with UNDP SGP Saint Lucia",
    eligibility: "Registered community-based organizations & cooperatives",
    isApprovedGrant: false,
  },
  {
    id: "GRT-CDB-CTCS",
    institution: "Caribbean Development Bank (CDB)",
    programme: "Caribbean Technological Consultancy Services (CTCS) & MSME Technical Assistance",
    status: "verified_open_reference",
    statusLabel: "VERIFIED REFERENCE — CHECK LIVE CALL",
    sector: "both",
    indicativeRangeUsd: "Technical assistance & training co-financing",
    deadlineNote: "Verify current MSME & agri-business TA eligibility directly with CDB / SLDB",
    eligibility: "Caribbean MSMEs, cooperatives, and DFI-partnered enterprises",
    isApprovedGrant: false,
  },
  {
    id: "GRT-FAO-BLUE",
    institution: "FAO — Blue Transformation & Climate-Resilient Food Systems",
    programme: "Regional Technical Cooperation & Value-Chain Capacity Building",
    status: "proposed_pipeline",
    statusLabel: "PROPOSED / GOVERNMENT-CHANNELLED",
    sector: "both",
    indicativeRangeUsd: "Government-sponsored technical cooperation",
    deadlineNote: "Requires formal Ministry of Agriculture / Fisheries endorsement",
    eligibility: "National ministries & authorized regional institutions",
    isApprovedGrant: false,
  },
  {
    id: "GRT-GCF-READINESS",
    institution: "Green Climate Fund (GCF)",
    programme: "Readiness & Accredited-Entity Climate Adaptation Pipeline",
    status: "proposed_pipeline",
    statusLabel: "PROPOSED — REQUIRES ACCREDITED ENTITY",
    sector: "both",
    indicativeRangeUsd: "US$1M+ via NDA & Direct Access Entity (e.g., CDB)",
    deadlineNote: "Multi-stage NDA no-objection & Accredited Entity submission required",
    eligibility: "National Designated Authority (NDA) & GCF Accredited Entities",
    isApprovedGrant: false,
  },
  {
    id: "GRT-LEGACY-2024",
    institution: "Illustrative Closed Regional Window (2024)",
    programme: "Post-COVID Agri-Input Emergency Facility",
    status: "expired_closed",
    statusLabel: "EXPIRED / CLOSED",
    sector: "green",
    indicativeRangeUsd: "Closed",
    deadlineNote: "Closed in 2024 — retained for audit clarity so expired grants are never misrepresented as open",
    eligibility: "Closed",
    isApprovedGrant: false,
  },
];

export function generateDraftGrantConceptNote(grantId, enterpriseName = "Soufrière & Laborie Agro-Fishers Co-op (Fictional Demo)") {
  const grant = GRANT_OPPORTUNITIES_CATALOG.find((g) => g.id === grantId);
  if (!grant) return { ok: false, code: "GRANT_NOT_FOUND" };
  if (grant.status === "expired_closed") {
    return { ok: false, code: "CANNOT_DRAFT_FOR_EXPIRED_GRANT" };
  }
  return {
    ok: true,
    grantId: grant.id,
    institution: grant.institution,
    title: `Draft Concept Note: ${enterpriseName} — Climate-Resilient Cold Chain & Digital Traceability`,
    status: "DRAFT_CONCEPT_ONLY_NOT_APPROVED",
    isApprovedGrant: false,
    sections: [
      "1. Problem Statement: Post-harvest spoilage (15–22%) and lack of verifiable financial records limit OECS farmers and fisherfolk access to adaptation capital.",
      "2. Objectives & MRV Targets: Deploy solar chillers, drip irrigation, and GFP-Grow, Finance Prosper digital traceability across 50 Saint Lucia Green & Blue enterprises.",
      "3. Indicative Budget & Co-Financing: 60% equipment/cold-chain, 20% capacity training (OECS AI Institute), 10% MRV/audit, 10% beneficiary in-kind.",
      "4. Monitoring Framework: Track monthly active users, spoilage reduction %, bycatch compliance, and stressed DSCR.",
    ],
    disclosure: "DRAFT CONCEPT NOTE ONLY — Does NOT constitute an approved grant, endorsement, or funding commitment.",
  };
}

/**
 * Prompt 53: Environmental Sustainability & MRV (Zero Unverified Carbon Credit Issuance)
 */
export function computeSustainabilityMrvReport({
  dripAcres = 5.0,
  compostAcres = 5.0,
  seamossRaftLines = 180,
  solarColdRoomKwhSavedYr = 4800,
  fuelLitresSavedYr = 950,
  bycatchComplianceEvents = 24,
  bycatchIncidents = 0,
} = {}) {
  // Documented IPCC/FAO illustrative emission factors (kg CO2e per unit)
  const dieselEfKgPerLitre = 2.68;
  const gridElectricityEfKgPerKwh = 0.68; // Caribbean diesel-heavy island grid estimate
  const fuelCo2eTonnes = Number(((fuelLitresSavedYr * dieselEfKgPerLitre) / 1000).toFixed(2));
  const solarCo2eTonnes = Number(((solarColdRoomKwhSavedYr * gridElectricityEfKgPerKwh) / 1000).toFixed(2));
  const soilManagementCo2eTonnes = Number(((dripAcres * 0.35 + compostAcres * 0.45)).toFixed(2));
  const totalEstimatedCo2eTonnesYr = Number((fuelCo2eTonnes + solarCo2eTonnes + soilManagementCo2eTonnes).toFixed(2));

  return {
    methodologyRef: "IPCC 2006/2019 Guidelines & FAO EX-ACT Illustrative Screening Factors (Pre-Audit Estimate)",
    emissionFactorsUsed: { dieselEfKgPerLitre, gridElectricityEfKgPerKwh, dripFactorTonnesPerAcre: 0.35, compostFactorTonnesPerAcre: 0.45 },
    fuelCo2eTonnes,
    solarCo2eTonnes,
    soilManagementCo2eTonnes,
    seamossHabitatLinesMonitored: seamossRaftLines,
    totalEstimatedCo2eTonnesYr,
    bycatchComplianceRatePct: bycatchComplianceEvents > 0 ? Number((((bycatchComplianceEvents - bycatchIncidents) / bycatchComplianceEvents) * 100).toFixed(1)) : 100,
    carbonCreditsIssued: 0,
    verifiedCarbonRevenueUsd: 0,
    blueCarbonReadinessStatus: "PRE_FEASIBILITY_BASELINE_ONLY",
    disclosure:
      "Evidence-based sustainability screening estimate ONLY. GFP-Grow, Finance Prosper does NOT issue carbon credits or claim verified carbon revenue without independent third-party methodology validation and registry registration.",
  };
}

/**
 * Prompt 54: Commercialization, Partner Onboarding & Growth (7 Sector-Specific Landing Profiles)
 */
export const COMMERCIAL_SECTOR_LANDINGS = [
  { id: "farmers", label: "Farmers (Green)", headline: "From Seed to Credit-Ready Balance Sheet", cta: "Launch Farmer Demo", targetPage: 14, role: "farmer" },
  { id: "fisherfolk", label: "Fisherfolk & Seamoss (Blue)", headline: "Trip Profitability, Crew Splits & Marine Safety", cta: "Open GFP-Grow, Finance Prosper Blue", targetPage: 17, role: null },
  { id: "cooperatives", label: "Cooperatives", headline: "Transparent Aggregation, Bulk Buying & Member Payouts", cta: "Explore Co-op ERP", targetPage: 17, role: null },
  { id: "financial_institutions", label: "Credit Unions & Banks", headline: "Verified Enterprise Passports & PAR Portfolio Control", cta: "Open Laborie CU Demo", targetPage: 16, role: null },
  { id: "hotels", label: "Hotels & Supermarkets", headline: "Farm-to-Hotel & Boat-to-Hotel Cold-Chain Supply", cta: "View Hotel Buyer Desk", targetPage: 14, role: "buyer" },
  { id: "governments", label: "Governments & Ministries", headline: "Food Security, Fisheries Telemetry & Disaster Recovery", cta: "Open Gov & Officer Portal", targetPage: 14, role: "government" },
  { id: "development_partners", label: "Development Partners & Donors", headline: "Auditable Pilot KPIs, MRV & Grant Readiness", cta: "View Investor & Impact Model", targetPage: 14, role: "investor" },
];

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/**
 * Unified GFP-Grow, Finance Prosper Green & Blue Economy Workspace Renderer (Page 17)
 */
export function renderGreenBlueWorkspacePage(ctx) {
  const {
    subTab = "blue_erp", // blue_erp | seamoss_trace | seamoss_academy | green_economy | coop_market | finance_advisor | gov_grants | mrv_portal
    pilotDataset,
    fisheries,
    aquacultureCycles,
    bluePassport,
    marineSafety,
    cooperative,
    hotelMarket,
    traceBatches,
    disasterState,
    offlineVault,
    lastConvResult,
    lastInsuranceReferral,
    lastGrantConcept,
    seaMossHtml = "",
    automationHtml = "",
    offlineVisionHtml = "",
    marketPricesHtml = "",
    verifierHtml = "",
    regionalPartners = [],
    seaMossTraining = [],
    seaMossRepos = [],
    seaMossParams = [],
  } = ctx;

  const maintForecast = computeMarineMaintenanceForecast(fisheries);
  const publicQr = buildPublicEnterpriseQrPayload(bluePassport);
  const coopSettle = computeCooperativeSettlements(cooperative);
  const govDash = buildGovernmentOfficerDashboard(pilotDataset);
  const mrv = computeSustainabilityMrvReport();
  const advisor = buildBusinessResilienceAdvice({ enterpriseName: fisheries.enterpriseName });

  const header = `
    <div class="af-demo-strip" role="note">
      <div class="af-demo-strip-text">
        <span class="af-demo-pill">BLUE &amp; GREEN ECONOMY · UNIFIED WORKSPACE</span>
        <span>Saint Lucia 50-Enterprise Pilot (<strong>${pilotDataset.greenCount} Green + ${pilotDataset.blueCount} Blue</strong>) · Sea Moss Traceability &amp; Global Repo, Fisheries ERP, Aquaculture, Green Crop Budgets, National Greenhouse &amp; Carbon MRV.</span>
      </div>
      <div class="row" style="gap:6px;flex-wrap:wrap">
        <button type="button" class="ghost" style="padding:5px 10px;font-size:12px" onclick="__AF.go(16)">🏦 Laborie CU Demo</button>
        <button type="button" class="ghost" style="padding:5px 10px;font-size:12px" onclick="__AF.go(14)">🏛️ Role Dashboards</button>
      </div>
    </div>

    <section class="af-capital-hero">
      <b class="tag">GFP-Grow, Finance Prosper · Unified Blue &amp; Green Economy Hub</b>
      <h2 style="margin:6px 0 4px">🌊 Blue &amp; 🌿 Green Economy Command Center</h2>
      <p style="margin:0 0 12px;font-size:13.5px;opacity:0.94">All Blue Economy &amp; Green Economy modules organized in one place: Saint Lucia Sea Moss Traceability &amp; 15-Org Global Repo, Fisheries &amp; Aquaculture ERP, Green Crop Budgets, National Backyard &amp; Greenhouse Project, Boat-to-Hotel Cold Chain, Climate GIS, Insurance, Grants &amp; Carbon MRV.</p>
      <div class="kpi-grid">
        <div class="kpi-tile highlight"><small>Saint Lucia Pilot Dataset</small><div class="num">${pilotDataset.greenCount} Green · ${pilotDataset.blueCount} Blue</div></div>
        <div class="kpi-tile"><small>Marine Asset Value / Reserve</small><div class="num">EC$${maintForecast.netMarineAssetValueXcd.toLocaleString()}</div></div>
        <div class="kpi-tile"><small>Co-op Net Member Settlements</small><div class="num">EC$${coopSettle.totalNetMemberPayoutXcd.toLocaleString()}</div></div>
        <div class="kpi-tile"><small>MRV Est. Emissions Avoided</small><div class="num">${mrv.totalEstimatedCo2eTonnesYr} t CO₂e/yr</div></div>
      </div>
    </section>

    <!-- Repositioned Unified Blue Economy & Green Economy Quick-Access Cards -->
    <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:12px;margin:12px 0;">
      <section class="surface-card" style="padding:14px;border:1px solid #BCD7DF;background:linear-gradient(135deg,#F1FAFC 0%,#F8FCFD 100%);">
        <div class="row between" style="margin-bottom:10px;">
          <b class="tag" style="margin:0;background:#0E4D64;color:#fff;">🌊 BLUE ECONOMY CARDS</b>
          <small style="color:#355260;font-weight:700;">Sea Moss · Fisheries · Aquaculture</small>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
          <button type="button" class="${subTab === "seamoss_trace" ? "go" : "ghost"}" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #BFD5DF;border-radius:11px;width:100%;" onclick="__AF.setGbSubTab('seamoss_trace')">
            <strong>🪸 Sea Moss Traceability</strong>
            <small style="opacity:0.85;font-weight:500;">10 CTEs · Zero-Fee QR</small>
          </button>
          <button type="button" class="${subTab === "seamoss_academy" ? "go" : "ghost"}" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #BFD5DF;border-radius:11px;width:100%;" onclick="__AF.setGbSubTab('seamoss_academy')">
            <strong>🌊 Sea Moss Repo</strong>
            <small style="opacity:0.85;font-weight:500;">6 Modules · 15 Global Orgs</small>
          </button>
          <button type="button" class="${subTab === "blue_erp" ? "go" : "ghost"}" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #BFD5DF;border-radius:11px;width:100%;" onclick="__AF.setGbSubTab('blue_erp')">
            <strong>⚓ Fisheries &amp; Vessels</strong>
            <small style="opacity:0.85;font-weight:500;">Trips · Crew · Marine Safety</small>
          </button>
          <button type="button" class="${subTab === "coop_market" ? "go" : "ghost"}" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #BFD5DF;border-radius:11px;width:100%;" onclick="__AF.setGbSubTab('coop_market')">
            <strong>🧊 Boat-to-Hotel &amp; Co-ops</strong>
            <small style="opacity:0.85;font-weight:500;">Cold Chain &amp; QR Trace</small>
          </button>
        </div>
      </section>

      <section class="surface-card" style="padding:14px;border:1px solid #C5DFDA;background:linear-gradient(135deg,#F1FAF5 0%,#F8FCF9 100%);">
        <div class="row between" style="margin-bottom:10px;">
          <b class="tag" style="margin:0;background:#103D30;color:#fff;">🌿 GREEN ECONOMY CARDS</b>
          <small style="color:#265442;font-weight:700;">Automation · Crops · Climate MRV</small>
        </div>
        <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
          <button type="button" class="${subTab === "automation" ? "go" : "ghost"}" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #C3DAD0;border-radius:11px;width:100%;" onclick="__AF.setGbSubTab('automation')">
            <strong>🤖 Farm &amp; Livestock Auto</strong>
            <small style="opacity:0.85;font-weight:500;">Solar Drip · Poultry · LoRa</small>
          </button>
          <button type="button" class="${subTab === "green_economy" ? "go" : "ghost"}" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #C3DAD0;border-radius:11px;width:100%;" onclick="__AF.setGbSubTab('green_economy')">
            <strong>🌿 Green Economy Hub</strong>
            <small style="opacity:0.85;font-weight:500;">Budgets · Greenhouse</small>
          </button>
          <button type="button" class="ghost" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #C3DAD0;border-radius:11px;width:100%;" onclick="__AF.go(6)">
            <strong>🌦️ Climate &amp; Plot GIS</strong>
            <small style="opacity:0.85;font-weight:500;">Satellite Maps &amp; Alerts</small>
          </button>
          <button type="button" class="${subTab === "mrv_portal" ? "go" : "ghost"}" style="display:flex;flex-direction:column;align-items:flex-start;justify-content:center;gap:2px;text-align:left;padding:10px 12px;font-size:12.5px;border:1px solid #C3DAD0;border-radius:11px;width:100%;" onclick="__AF.setGbSubTab('mrv_portal')">
            <strong>🌍 Carbon &amp; MRV</strong>
            <small style="opacity:0.85;font-weight:500;">CO₂e Savings &amp; Portals</small>
          </button>
        </div>
      </section>
    </div>

    <nav class="af-submod-bar" aria-label="Blue and Green Economy tabs">
      <button type="button" class="${subTab === "automation" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('automation')">🤖 Farm &amp; Livestock Automation</button>
      <button type="button" class="${subTab === "offline_triage" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('offline_triage')">⚡ Offline Vision Triage (15 OECS)</button>
      <button type="button" class="${subTab === "market_prices" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('market_prices')">📊 Market Prices (SLUMPA · NAMIS · JAMIS)</button>
      <button type="button" class="${subTab === "verifier_hub" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('verifier_hub')">🛡️ Verifier Sign-Off &amp; Registry</button>
      <button type="button" class="${subTab === "seamoss_trace" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('seamoss_trace')">🪸 Sea Moss Traceability (SLU)</button>
      <button type="button" class="${subTab === "seamoss_academy" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('seamoss_academy')">🌊 Sea Moss Academy &amp; Global Repo</button>
      <button type="button" class="${subTab === "green_economy" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('green_economy')">🌿 Green Economy Hub</button>
      <button type="button" class="${subTab === "blue_erp" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('blue_erp')">⚓ Blue ERP, Aquaculture &amp; Safety</button>
      <button type="button" class="${subTab === "coop_market" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('coop_market')">🤝 Co-ops, Boat-to-Hotel &amp; Traceability</button>
      <button type="button" class="${subTab === "finance_advisor" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('finance_advisor')">🛡️ Insurance, Blue Finance &amp; Kwéyòl AI</button>
      <button type="button" class="${subTab === "gov_grants" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('gov_grants')">🏛️ Gov Portal, Disaster &amp; Grants</button>
      <button type="button" class="${subTab === "mrv_portal" ? "go" : "ghost"}" onclick="__AF.setGbSubTab('mrv_portal')">🌍 Sustainability MRV &amp; Portals</button>
    </nav>`;

  let body = "";
  if (subTab === "automation") {
    body = automationHtml || `<section class="surface-card"><p>Loading Farm &amp; Livestock Automation Hub…</p></section>`;
  } else if (subTab === "offline_triage") {
    body = offlineVisionHtml || `<section class="surface-card"><p>Loading Offline On-Device Vision Triage…</p></section>`;
  } else if (subTab === "market_prices") {
    body = marketPricesHtml || `<section class="surface-card"><p>Loading Caribbean Market Price Intelligence Hub…</p></section>`;
  } else if (subTab === "verifier_hub") {
    body = verifierHtml || `<section class="surface-card"><p>Loading Accredited Verifier Workbench…</p></section>`;
  } else if (subTab === "seamoss_trace") {
    body = seaMossHtml || `<section class="surface-card"><p>Loading Saint Lucia Sea Moss Traceability System…</p></section>`;
  } else if (subTab === "seamoss_academy") {
    body = `
      <section class="surface-card" style="padding:18px;border:1px solid #BCD7DF;">
        <div class="row between" style="align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
          <div>
            <b class="tag">Blue Economy Capacity &amp; Verified International Sources</b>
            <h3 style="margin:5px 0 4px;color:#0E4D64;">🌊 Sea Moss Training Curriculum (${seaMossTraining.length} Modules) &amp; Credible Global Repository (${seaMossRepos.length} Authorities)</h3>
            <small style="color:var(--muted);">Science-based training &amp; official repositories from FAO, CRFM, CANARI, UWI CERMES, IICA, Global Seaweed Coalition, Codex Alimentarius, SLBS, World Bank &amp; Export Saint Lucia.</small>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap;">
            <button type="button" class="go" onclick="__AF.openSeaMossAcademy(false)">🎓 Open Full Interactive Academy View →</button>
            <button type="button" class="ghost" onclick="__AF.setGbSubTab('seamoss_trace')">🪸 Open Live Traceability Tool</button>
          </div>
        </div>
        ${
          seaMossParams.length
            ? `<div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:9px;margin-bottom:14px;">
                ${seaMossParams
                  .map(
                    (kp) => `<article style="margin:0;padding:11px;border:1px solid #D7E5EC;border-radius:11px;border-top:3px solid #0E4D64;background:#F8FBFD;">
                      <small style="font-weight:800;color:#355260;">${esc(kp.label)}</small>
                      <div style="font-size:15px;font-weight:900;color:#103D30;margin:3px 0;">${esc(kp.value)}</div>
                      <small style="color:var(--muted);">${esc(kp.detail)}</small>
                    </article>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        <h4 style="margin:10px 0 8px;color:#103D30;">📚 Credible International &amp; Caribbean Sea Moss Organizations</h4>
        <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(265px,1fr));gap:10px;">
          ${seaMossRepos
            .map(
              (r) => `<article class="portal-card" style="margin:0;">
                <div>
                  <b class="tag">${esc(r.categoryLabel)}</b>
                  <small style="display:block;font-weight:800;color:#0E4D64;margin:4px 0 3px;">${esc(r.org)}</small>
                  <h4 style="margin:0 0 5px;color:#103D30;font-size:14px;">${esc(r.title)}</h4>
                  <p style="margin:0 0 8px;font-size:12.5px;">${esc(r.desc)}</p>
                </div>
                <a class="btn-link" href="${esc(r.url)}" target="_blank" rel="noopener">Open Official Portal ↗</a>
              </article>`
            )
            .join("")}
        </div>
      </section>
    `;
  } else if (subTab === "green_economy") {
    body = `
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:12px;">
        <article class="surface-card" style="padding:16px;border-top:4px solid #103D30;">
          <b class="tag">Green Economy · Enterprise Production</b>
          <h3 style="margin:6px 0 6px;color:#103D30;">🌱 Green Crop Budgets &amp; Yield Forecasting</h3>
          <p style="font-size:13px;color:#355260;">Full crop-cycle enterprise budgets, input schedules, seasonal cash flow, and shock stress testing for Caribbean root crops, vegetables &amp; tree crops.</p>
          <button type="button" class="go" onclick="__AF.go(15)">Open Production &amp; Crop Budgets →</button>
        </article>
        <article class="surface-card" style="padding:16px;border-top:4px solid #0A6E38;">
          <b class="tag">Food Security · National Programme</b>
          <h3 style="margin:6px 0 6px;color:#103D30;">🏡 National Backyard Gardening &amp; Greenhouse Project</h3>
          <p style="font-size:13px;color:#355260;">AI-powered national rollout blueprint for household food security, protected shade-house agriculture, and reducing the OECS food import bill.</p>
          <button type="button" class="go" onclick="__AF.setAcademyTab('national');__AF.go(9)">Open National Greenhouse Project →</button>
        </article>
        <article class="surface-card" style="padding:16px;border-top:4px solid #0E4D64;">
          <b class="tag">Geospatial &amp; Climate Resilience</b>
          <h3 style="margin:6px 0 6px;color:#0E4D64;">🌦️ Climate Intelligence, Island GIS &amp; Plot Weather</h3>
          <p style="font-size:13px;color:#355260;">Interactive island plot locator (Google Maps / Earth / Street View / Copernicus), live rainfall/heat alerts, and hurricane preparedness checklists.</p>
          <button type="button" class="go" onclick="__AF.go(6)">Open Climate &amp; Plot GIS →</button>
        </article>
        <article class="surface-card" style="padding:16px;border-top:4px solid #C89F3D;">
          <b class="tag">Sustainable Agronomy &amp; IPM</b>
          <h3 style="margin:6px 0 6px;color:#7C5808;">📖 36-Species Climate-Smart Agronomy &amp; Calculators</h3>
          <p style="font-size:13px;color:#355260;">Complete crop &amp; livestock husbandry guides, integrated pest management, fertilizer &amp; spacing calculators, and 14 global agricultural repositories.</p>
          <button type="button" class="go" onclick="__AF.go(1)">Open 36-Species Encyclopedia →</button>
        </article>
        <article class="surface-card" style="padding:16px;border-top:4px solid #166534;">
          <b class="tag">Pre-Audit Emissions &amp; Habitat</b>
          <h3 style="margin:6px 0 6px;color:#166534;">🌍 Sustainability, Soil &amp; Carbon MRV (${mrv.totalEstimatedCo2eTonnesYr} t CO₂e/yr)</h3>
          <p style="font-size:13px;color:#355260;">Track solar cold-room savings, soil &amp; drip conservation, sea moss habitat lines, and climate-finance readiness metrics.</p>
          <button type="button" class="go" onclick="__AF.setGbSubTab('mrv_portal')">Open Sustainability MRV →</button>
        </article>
        <article class="surface-card" style="padding:16px;border-top:4px solid #0E4D64;">
          <b class="tag">Parametric &amp; Climate Finance</b>
          <h3 style="margin:6px 0 6px;color:#0E4D64;">🛡️ Green/Blue Insurance, Grants &amp; Disaster Recovery</h3>
          <p style="font-size:13px;color:#355260;">Parametric hurricane/drought insurance readiness, climate-adaptation grant concept notes, and rapid post-storm damage recovery workflows.</p>
          <div class="row" style="gap:8px;flex-wrap:wrap;">
            <button type="button" class="go" onclick="__AF.setGbSubTab('finance_advisor')">Insurance &amp; Finance</button>
            <button type="button" class="ghost" onclick="__AF.setGbSubTab('gov_grants')">Grants &amp; Disaster</button>
          </div>
        </article>
      </div>
      ${
        regionalPartners.length
          ? `<section class="surface-card" style="padding:16px;margin-top:12px;border:1px solid #C5DFDA;">
               <b class="tag">Gap OG7 Closed · 20-Source Regional Interoperability (+6 Caribbean Partner Platforms)</b>
               <h3 style="margin:6px 0 8px;color:#0E4D64;">🤝 Direct Partner Links: CARDI · FAO · CDB · CRFM · IICA</h3>
               <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;">
                 ${regionalPartners
                   .map(
                     (p) => `<article class="portal-card" style="margin:0;">
                       <div>
                         <b class="tag">${esc(p.badge)}</b>
                         <h4 style="margin:5px 0 4px;color:#103D30;font-size:14px;">${p.icon} ${esc(p.name)}</h4>
                         <p style="margin:0 0 8px;font-size:12px;">${esc(p.description)}</p>
                       </div>
                       <a class="btn-link" href="${esc(p.homeUrl)}" target="_blank" rel="noopener">Open Partner Portal ↗</a>
                     </article>`
                   )
                   .join("")}
               </div>
             </section>`
          : ""
      }
    `;
  } else if (subTab === "blue_erp") {
    body = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Prompt 37 · GFP-Grow, Finance Prosper Blue Fisheries ERP</span>
          <h3 style="margin:4px 0 8px">🚤 Vessels, Trips &amp; Atomic Crew-Split Settlement to GL</h3>
          <p style="font-size:12.5px;margin:0 0 8px">Active Vessel: <strong>${esc(fisheries.vessels[0].name)}</strong> (${esc(fisheries.vessels[0].registrationNo)} · ${esc(fisheries.vessels[0].engineSpec)}) · Crew Split: 40% Vessel / 20% Captain / 30% Crew / 10% Maintenance Reserve.</p>
          <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <button type="button" class="go" onclick="__AF.logDemoFisheriesTrip()">+ Log Trip (150 lb Mahi-Mahi → Post GL)</button>
            <button type="button" class="ghost" onclick="__AF.queueOfflineBlueTrip()">📡 Queue Offline Trip (${offlineVault.queuedItems.length})</button>
            <button type="button" class="ghost" onclick="__AF.flushOfflineBlueVault()">🔄 Sync Offline Vault</button>
          </div>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>Trip</th><th>Species / Sold</th><th>Gross Sales</th><th>Fuel/Ice</th><th>Captain+Crew</th><th>Maint. Res.</th></tr></thead>
              <tbody>
                ${fisheries.trips
                  .slice(0, 5)
                  .map(
                    (t) => `<tr>
                      <td><code>${esc(t.id)}</code></td>
                      <td>${esc(t.species)} (${t.catchSoldLb} lb)</td>
                      <td>EC$${fromMinor(t.grossSalesMinor).toLocaleString()}</td>
                      <td>EC$${fromMinor(t.fuelExpenseMinor + t.iceBaitExpenseMinor).toLocaleString()}</td>
                      <td>EC$${fromMinor(t.crewSettlement.captainMinor + t.crewSettlement.crewPoolMinor).toLocaleString()}</td>
                      <td>EC$${fromMinor(t.crewSettlement.maintenanceReserveMinor).toLocaleString()}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="af-table-card">
          <span class="tag">Prompt 38 · Aquaculture &amp; Saint Lucia Seamoss</span>
          <h3 style="margin:4px 0 8px">🪸 Production Economics, Cost/kg &amp; FCR</h3>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>Cycle / Species</th><th>Marketable Yield</th><th>FCR</th><th>Cost/kg</th><th>Margin</th></tr></thead>
              <tbody>
                ${aquacultureCycles
                  .map((c) => {
                    const ec = computeAquacultureEconomics(c);
                    return `<tr>
                      <td><strong>${esc(c.species)}</strong><br><small>${esc(c.site)} · DO ${c.waterQuality.dissolvedOxygenMgL} mg/L</small></td>
                      <td>${ec.marketableKg} ${esc(ec.unitLabel)}</td>
                      <td>${esc(ec.fcrLabel)}</td>
                      <td>EC$${ec.costPerKgXcd.toFixed(2)}</td>
                      <td><span class="af-status-chip verified">EC$${ec.netMarginXcd.toLocaleString()} (${ec.marginPct}%)</span></td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
          <small style="margin-top:8px">Recommended Marine Asset Maintenance Reserve (Prompt 40): <strong>EC$${maintForecast.recommendedMonthlyReserveXcd.toLocaleString()}/month</strong> (${maintForecast.serviceDueCount} asset due soon).</small>
        </section>
      </div>

      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Prompt 39 · Digital Blue Enterprise Passport (PII-Safe Public QR)</span>
          <h3 style="margin:4px 0 8px">🪪 ${esc(bluePassport.enterpriseName)} (${esc(bluePassport.passportId)})</h3>
          <div style="overflow-x:auto;margin-bottom:8px">
            <table class="af-stmt-table">
              <thead><tr><th>Document</th><th>Status</th><th>Expires</th></tr></thead>
              <tbody>
                ${bluePassport.documents
                  .map(
                    (d) => `<tr>
                      <td>${esc(d.label)}</td>
                      <td><span class="af-status-chip ${d.status === "externally_verified" ? "verified" : d.status === "expired" ? "alert" : "pending"}">${esc(d.status.toUpperCase())}</span></td>
                      <td>${esc(d.expiresAt)}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
          <div class="banner info"><div><strong>Public QR Verification Payload (Zero Personal PII):</strong> <code>${esc(publicQr.verificationHash)}</code> · ${esc(publicQr.verificationSummary)} · <code>containsPersonalPii: false</code></div></div>
        </section>

        <section class="af-table-card">
          <span class="tag">Prompt 41 · Marine Weather, Safety &amp; Shore-Contact Float Plan</span>
          <h3 style="margin:4px 0 8px">🌊 Official Met Advisory vs. AI Summary</h3>
          <div class="banner warn" style="margin-bottom:8px"><div><strong>OFFICIAL MET ADVISORY (${esc(marineSafety.officialAdvisory.alertLevel)}):</strong> ${esc(marineSafety.officialAdvisory.windKnots)} · ${esc(marineSafety.officialAdvisory.waveHeightMeters)}. ${esc(marineSafety.officialAdvisory.officialStatement)}</div></div>
          <div class="banner info" style="margin-bottom:8px"><div><strong>AI Operational Summary (Non-Official):</strong> ${esc(marineSafety.aiOperationalSummary.summary)}</div></div>
          <small>${esc(marineSafety.legalDisclaimer)}</small>
        </section>
      </div>`;
  } else if (subTab === "coop_market") {
    body = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Prompt 44 · Multipurpose Farming &amp; Fishing Cooperative ERP</span>
          <h3 style="margin:4px 0 8px">🤝 ${esc(cooperative.coopName)}</h3>
          <p style="font-size:12.5px;margin:0 0 8px">Common Cost Rule: <strong>${cooperative.overheadFeePct}% pro-rata delivered value</strong> · Bulk fuel savings: 8.5% · Drip/NPK pallet savings: 11.0%.</p>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>Member Enterprise</th><th>Sector</th><th>Delivered</th><th>6% Fee</th><th>Rentals</th><th>Net Settlement</th></tr></thead>
              <tbody>
                ${coopSettle.settlements
                  .map(
                    (s) => `<tr>
                      <td><strong>${esc(s.name)}</strong></td>
                      <td>${esc(s.sector.toUpperCase())}</td>
                      <td>EC$${s.grossXcd.toLocaleString()}</td>
                      <td>EC$${s.commonCostXcd.toLocaleString()}</td>
                      <td>EC$${s.rentalsDeductedXcd.toLocaleString()}</td>
                      <td><strong>EC$${s.netPayoutXcd.toLocaleString()}</strong></td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="af-table-card">
          <span class="tag">Prompt 45 · Farm-to-Hotel &amp; Boat-to-Hotel Buyer Portal</span>
          <h3 style="margin:4px 0 8px">🏨 Pitons Bay Resort &amp; Institutional Purchase Orders (Fictional)</h3>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>PO / Channel</th><th>Product &amp; Grading</th><th>Qty × Price</th><th>Delivery Window</th></tr></thead>
              <tbody>
                ${hotelMarket.purchaseOrders
                  .map(
                    (po) => `<tr>
                      <td><code>${esc(po.id)}</code><br><small>${esc(po.channel.toUpperCase())}</small></td>
                      <td><strong>${esc(po.item)}</strong><br><small>${esc(po.packagingSpec)}</small></td>
                      <td>${po.orderedLb} lb @ EC$${po.pricePerLbXcd.toFixed(2)}</td>
                      <td><small>${esc(po.deliveryWindow)}</small></td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section class="af-table-card">
        <span class="tag">Prompt 46 · Cold Chain, Food Safety &amp; Batch-Level Traceability (Zero-PII Public QR)</span>
        <h3 style="margin:4px 0 8px">🧊 Farm &amp; Boat Cold-Chain Batches &amp; Public Origin QR</h3>
        <div style="overflow-x:auto">
          <table class="af-stmt-table">
            <thead><tr><th>Batch Lot</th><th>Product &amp; Origin</th><th>Yield %</th><th>Max Temp / Limit</th><th>Cold Chain</th><th>Public QR Hash (No PII)</th></tr></thead>
            <tbody>
              ${traceBatches
                .map((b) => {
                  const cc = evaluateBatchColdChain(b);
                  const qr = buildPublicTraceabilityQr(b);
                  return `<tr>
                    <td><code>${esc(b.batchId)}</code></td>
                    <td><strong>${esc(b.product)}</strong><br><small>${esc(b.originSite)}</small></td>
                    <td>${b.yieldPct}%</td>
                    <td>${cc.maxObservedC}°C / ≤${cc.maxSafeTempC}°C</td>
                    <td><span class="af-status-chip ${cc.coldChainCompliant ? "verified" : "alert"}">${esc(cc.alert)}</span></td>
                    <td><code>${esc(qr.traceHash)}</code></td>
                  </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
        <small style="margin-top:8px">Records maintained in GFP-Grow, Finance Prosper do NOT constitute statutory HACCP, GAP, or Ministry certification without official inspection.</small>
      </section>`;
  } else if (subTab === "finance_advisor") {
    body = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Prompt 42 &amp; 43 · Green &amp; Blue Insurance Readiness &amp; Fisheries Finance</span>
          <h3 style="margin:4px 0 8px">🛡️ Insurance Referral Sandbox (${INSURANCE_MARKETPLACE_PRODUCTS.length} Lines) &amp; Blue Loans (${FISHERIES_FINANCE_PRODUCTS.length})</h3>
          <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px">
            <button type="button" class="go" onclick="__AF.requestDemoInsuranceQuote()">📋 Estimate Parametric &amp; Vessel Referral</button>
            <button type="button" class="ghost" onclick="__AF.testInsuranceBindBlock()">🚫 Test Unauthorized Bind Block</button>
          </div>
          ${
            lastInsuranceReferral
              ? `<div class="banner ${lastInsuranceReferral.ok ? "info" : "warn"}" style="margin-bottom:10px"><div>${
                  lastInsuranceReferral.ok
                    ? `<strong>${esc(lastInsuranceReferral.referralId)}</strong>: ${esc(lastInsuranceReferral.productName)} · Indicative EC$${lastInsuranceReferral.indicativeAnnualPremiumXcd.toLocaleString()}/yr (${lastInsuranceReferral.groupDiscountPct}% co-op group discount) · <em>coverageBound: false</em>`
                    : `<strong>Blocked (${esc(lastInsuranceReferral.code)}):</strong> ${esc(lastInsuranceReferral.disclosure)}`
                }</div></div>`
              : ""
          }
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>Blue Credit Product</th><th>Max XCD</th><th>Rate</th><th>Term / Grace</th><th>Insurance Req.</th></tr></thead>
              <tbody>
                ${FISHERIES_FINANCE_PRODUCTS.map(
                  (p) => `<tr>
                    <td><strong>${esc(p.name)}</strong></td>
                    <td>EC$${p.maxXcd.toLocaleString()}</td>
                    <td>${p.ratePct}%</td>
                    <td>${p.termMonths}m / ${p.graceMonths}m</td>
                    <td>${p.requiresInsurance ? "Yes" : "Optional"}</td>
                  </tr>`
                ).join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="af-table-card">
          <span class="tag">Prompt 47 &amp; 49 · Multilingual Kwéyòl / WhatsApp AI Accounting &amp; Business Advisor</span>
          <h3 style="margin:4px 0 8px">💬 Saint Lucian Kwéyòl &amp; English Conversational Drafts</h3>
          <div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:8px">
            <input id="gbConvInput" style="flex:1;min-width:220px" value="Mwen vann 80 liv mahi-mahi pou 960 dola" aria-label="Enter voice or WhatsApp transaction in English or Saint Lucian Kweyol">
            <button type="button" class="go" onclick="__AF.parseGbConversation()">✦ Parse Draft</button>
          </div>
          ${
            lastConvResult
              ? `<div class="banner info" style="margin-bottom:10px"><div><strong>Lang: ${esc(lastConvResult.detectedLanguage.toUpperCase())}</strong> · ${esc(
                  lastConvResult.needsClarification ? lastConvResult.clarifyingQuestion : lastConvResult.confirmationPrompt
                )}</div></div>`
              : ""
          }
          <h4 style="margin:10px 0 4px">🧭 Business &amp; Household Financial Resilience (Prompt 49)</h4>
          <ul class="af-checklist">
            <li><strong>Business Net Surplus:</strong> EC$${advisor.businessNetSurplusXcd.toLocaleString()} (Household Drawings EC$${advisor.annualHouseholdDrawingsXcd.toLocaleString()} separated in Account 3100)</li>
            <li><strong>NIC Voluntary Contribution:</strong> EC$${advisor.nicAnnualVoluntaryContributionXcd.toLocaleString()}/yr · <strong>Maint. Reserve:</strong> EC$${advisor.recommendedMaintenanceReserveXcd.toLocaleString()}/yr</li>
            <li><strong>Recommended Monthly Savings:</strong> EC$${advisor.recommendedMonthlySavingsGoalXcd.toLocaleString()}/mo · <em>Auto fund transfer: false</em></li>
          </ul>
          <small style="margin-top:6px">${esc(advisor.disclosure)}</small>
        </section>
      </div>`;
  } else if (subTab === "gov_grants") {
    body = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Prompt 50 · Government, Extension &amp; Fisheries Officer Portal</span>
          <h3 style="margin:4px 0 8px">🏛️ Parish-Aggregated Green &amp; Blue Telemetry (${govDash.totalEnterprises} Enterprises)</h3>
          <p style="font-size:12px;margin:0 0 8px">${esc(govDash.disclosure)}</p>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>Parish</th><th>Green Farms</th><th>Blue Enterprises</th><th>Verified Passports</th><th>Aggregate Revenue</th></tr></thead>
              <tbody>
                ${govDash.parishAggregates
                  .map(
                    (p) => `<tr>
                      <td><strong>${esc(p.parish)}</strong></td>
                      <td>${p.greenCount}</td>
                      <td>${p.blueCount}</td>
                      <td>${p.verifiedCount}</td>
                      <td>EC$${p.totalRevenueXcd.toLocaleString()}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>

        <section class="af-table-card">
          <span class="tag">Prompt 51 · Disaster Recovery &amp; Climate Adaptation</span>
          <h3 style="margin:4px 0 8px">🌪️ Pre-Disaster Inventory &amp; Post-Disaster Loss Package (GPS Masked)</h3>
          ${disasterState.lossAssessments
            .map(
              (a) => `<div class="banner warn" style="margin-bottom:10px"><div>
                <strong>${esc(a.event)}</strong><br>
                <span>Zone: ${esc(a.maskedGeoZone)} · Asset Damage: EC$${a.directAssetDamageXcd.toLocaleString()} · Lost Yield/Catch: EC$${a.lostHarvestOrCatchXcd.toLocaleString()} · <strong>Total: EC$${a.totalEstimatedLossXcd.toLocaleString()}</strong></span>
              </div></div>`
            )
            .join("")}
          <h4 style="margin:8px 0 6px">💰 Green &amp; Blue Grant Intelligence (Prompt 52)</h4>
          <div style="overflow-x:auto">
            <table class="af-stmt-table">
              <thead><tr><th>Institution</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${GRANT_OPPORTUNITIES_CATALOG.map(
                  (g) => `<tr>
                    <td><strong>${esc(g.institution)}</strong><br><small>${esc(g.programme)}</small></td>
                    <td><span class="af-status-chip ${g.status === "verified_open_reference" ? "verified" : g.status === "expired_closed" ? "alert" : "pending"}">${esc(g.statusLabel)}</span></td>
                    <td><button type="button" class="ghost" style="padding:3px 8px;font-size:11px" onclick="__AF.draftGbGrantConcept('${esc(g.id)}')">Draft Note</button></td>
                  </tr>`
                ).join("")}
              </tbody>
            </table>
          </div>
          ${
            lastGrantConcept
              ? `<div class="banner ${lastGrantConcept.ok ? "info" : "warn"}" style="margin-top:8px"><div>${
                  lastGrantConcept.ok
                    ? `<strong>${esc(lastGrantConcept.title)}</strong> — ${esc(lastGrantConcept.disclosure)}`
                    : `<strong>Blocked (${esc(lastGrantConcept.code)}):</strong> Expired grants cannot be drafted as active applications.`
                }</div></div>`
              : ""
          }
        </section>
      </div>`;
  } else {
    body = `
      <div class="af-dash-grid-2">
        <section class="af-table-card">
          <span class="tag">Prompt 53 · Environmental Sustainability &amp; MRV (Pre-Audit Screening)</span>
          <h3 style="margin:4px 0 8px">🌿 Green &amp; Blue Emissions, Bycatch &amp; Habitat MRV</h3>
          <div class="kpi-grid" style="margin-bottom:10px">
            <div class="kpi-tile"><small>Est. Avoided CO₂e / Yr</small><div class="num">${mrv.totalEstimatedCo2eTonnesYr} t</div></div>
            <div class="kpi-tile"><small>Bycatch Compliance</small><div class="num">${mrv.bycatchComplianceRatePct}%</div></div>
            <div class="kpi-tile"><small>Seamoss Raft Lines</small><div class="num">${mrv.seamossHabitatLinesMonitored}</div></div>
            <div class="kpi-tile"><small>Carbon Credits Issued</small><div class="num">${mrv.carbonCreditsIssued}</div></div>
          </div>
          <p style="font-size:12.5px;margin:0 0 6px"><strong>Methodology:</strong> ${esc(mrv.methodologyRef)} (Fuel: ${mrv.fuelCo2eTonnes}t · Solar Cold Room: ${mrv.solarCo2eTonnes}t · Soil/Drip: ${mrv.soilManagementCo2eTonnes}t).</p>
          <div class="banner warn"><div>${esc(mrv.disclosure)}</div></div>
        </section>

        <section class="af-table-card">
          <span class="tag">Prompt 54 · Commercialization, Partner Onboarding &amp; Sector Portals</span>
          <h3 style="margin:4px 0 8px">🚀 7 Sector-Specific Institutional Onboarding Tracks</h3>
          <div style="display:grid;gap:8px">
            ${COMMERCIAL_SECTOR_LANDINGS.map(
              (s) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border:1px solid rgba(16,61,48,0.12);border-radius:10px">
                <div><strong>${esc(s.label)}</strong><br><small>${esc(s.headline)}</small></div>
                <button type="button" class="ghost" style="padding:4px 9px;font-size:11.5px;white-space:nowrap" onclick="${s.role ? `__AF.setDashboardRole('${s.role}')` : `__AF.go(${s.targetPage})`}">${esc(s.cta)} →</button>
              </div>`
            ).join("")}
          </div>
        </section>
      </div>`;
  }

  return `${header}${body}`;
}
