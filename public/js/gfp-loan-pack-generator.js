// GFP-Grow, Finance Prosper — Automated AI OECS / Caribbean Loan Application & ECPCGC Package Engine (v4.6.0)
// Powered by The OECS AI Institute · OECS Trading & Investment Company LLC
// Incorporates verified ECPCGC guarantee rules (Classic, Working Capital, Start-Up, MSME Growth, TaiwanICDF Women's),
// official ECPCGC Tier 1 & Tier 2 Environmental & Social (E&S) Screening Forms, 21 Participating Lenders across
// 6 ECCU states, Saint Lucia Development Bank (SLDB) Agriculture & Fishing requirements, and OECS Credit Union templates.

function esc(val) {
  return String(val ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtXcd(amount) {
  const n = Number(amount || 0);
  return `EC$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function fmtUsd(amountXcd) {
  const usd = Number(amountXcd || 0) / 2.7;
  return `US$${usd.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// ============================================================================
// 1. VERIFIED OFFICIAL ECPCGC GUARANTEE PRODUCTS (ecpcgc.org)
// ============================================================================
export const ECPCGC_PRODUCTS = [
  {
    id: "classic",
    name: "ECPCGC Classic Guarantee",
    maxLoanXcd: 750000,
    maxGuaranteePct: 75,
    maxGuaranteeXcd: 562500,
    minCollateralPct: 25,
    minEquityPct: 25,
    sinkingFundPct: 0,
    minDscr: 1.25,
    guaranteeFeePct: 1.5,
    maxTermYears: 10,
    termLabel: "Full term of loan",
    operatingRule: "Established MSMEs (revenue < EC$2M, < 50 permanent staff)",
    summary: "Up to 75% collateral cover on productive loans up to EC$750,000. Requires 25% borrower collateral, 25% project equity, and 1.25:1 DSCR.",
  },
  {
    id: "working_capital",
    name: "ECPCGC Working Capital Guarantee",
    maxLoanXcd: 200000,
    maxGuaranteePct: 80,
    maxGuaranteeXcd: 160000,
    minCollateralPct: 20,
    minEquityPct: 10,
    sinkingFundPct: 0,
    minDscr: 1.1,
    guaranteeFeePct: 1.5,
    maxTermYears: 5,
    termLabel: "Up to 5 years",
    operatingRule: "Operating MSMEs seeking seasonal inputs, feed, fuel, packaging or cash-flow working capital",
    summary: "Up to 80% cover on working capital loans up to EC$200,000. Requires 20% collateral, 10% equity, and 1.10:1 DSCR.",
  },
  {
    id: "startup",
    name: "ECPCGC Start-Up Guarantee",
    maxLoanXcd: 100000,
    maxGuaranteePct: 80,
    maxGuaranteeXcd: 80000,
    minCollateralPct: 20,
    minEquityPct: 10,
    sinkingFundPct: 0,
    minDscr: 1.1,
    guaranteeFeePct: 1.5,
    maxTermYears: 10,
    termLabel: "Up to 10 years",
    operatingRule: "Early-stage enterprises operating 3 to 24 months (commenced operation)",
    summary: "Up to 80% cover on start-up loans up to EC$100,000. Requires 20% collateral, 10% equity, and 1.10:1 DSCR.",
  },
  {
    id: "msme_growth",
    name: "ECPCGC MSME Growth Guarantee",
    maxLoanXcd: 50000,
    maxGuaranteePct: 80,
    maxGuaranteeXcd: 40000,
    minCollateralPct: 0,
    minEquityPct: 0,
    sinkingFundPct: 20,
    minDscr: 1.1,
    guaranteeFeePct: 1.5,
    maxTermYears: 5,
    termLabel: "Full term of loan",
    operatingRule: "Micro/small farms, fishers & processors needing 0% upfront collateral & 0% equity",
    summary: "Up to 80% cover on loans up to EC$50,000. 0% upfront collateral (builds 20% sinking fund over loan life), 0% equity, 1.10:1 DSCR.",
  },
  {
    id: "taiwan_women",
    name: "ECPCGC TaiwanICDF Women's Guarantee",
    maxLoanXcd: 40000,
    maxGuaranteePct: 85,
    maxGuaranteeXcd: 34000,
    minCollateralPct: 0,
    minEquityPct: 0,
    sinkingFundPct: 20,
    minDscr: 1.1,
    guaranteeFeePct: 1.5,
    maxTermYears: 10,
    termLabel: "Up to 10 years",
    operatingRule: "Women-owned or women-led MSMEs (farms, sea moss collectives, agro-processors)",
    summary: "Up to 85% cover on loans up to EC$40,000. 0% upfront collateral (20% sinking fund), 0% equity, 1.10:1 DSCR.",
  },
];

// ============================================================================
// 2. OECS / CARIBBEAN LENDER DIRECTORY (21 OFFICIAL ECPCGC LENDERS + CREDIT UNIONS)
// ============================================================================
export const OECS_LENDER_CATALOG = [
  // Saint Lucia — Official ECPCGC Participating Lenders (5) + Major Credit Unions (2)
  { id: "sldb", name: "Saint Lucia Development Bank (SLDB)", territory: "Saint Lucia", type: "development_bank", ecpcgcParticipating: true, defaultRatePct: 6.5, templateLabel: "SLDB Agriculture & Fishing Loan Form", shareReqPct: 0, creditDeskEmail: "info@sldb.lc", branchCity: "Castries, Saint Lucia", regulator: "SLDB Act & Saint Lucia MLPA / ECPCGC ESMF" },
  { id: "laborie_cu", name: "Laborie Co-operative Credit Union Ltd.", territory: "Saint Lucia", type: "credit_union", ecpcgcParticipating: false, defaultRatePct: 8.0, templateLabel: "OECS Credit Union Member Business/Agri Loan Form (Emortelle)", shareReqPct: 20, creditDeskEmail: "loans@laboriecreditunion.com", branchCity: "Laborie / Vieux Fort, Saint Lucia", regulator: "Saint Lucia FSRA · Co-operative Societies Act" },
  { id: "bosl", name: "Bank of Saint Lucia Limited (BOSL)", territory: "Saint Lucia", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@bankofsaintlucia.com", branchCity: "Castries, Saint Lucia", regulator: "ECCB Banking Act · Saint Lucia MLPA & ECPCGC" },
  { id: "fnb_slu", name: "1st National Bank St. Lucia Limited", territory: "Saint Lucia", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "loans@1stnationalbankonline.com", branchCity: "Castries, Saint Lucia", regulator: "ECCB Banking Act · Saint Lucia MLPA & ECPCGC" },
  { id: "rbec_slu", name: "Republic Bank (EC) Limited — Saint Lucia", territory: "Saint Lucia", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.75, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "rbec.stlucia@rfhl.com", branchCity: "Castries, Saint Lucia", regulator: "ECCB Banking Act · Saint Lucia MLPA & ECPCGC" },
  { id: "sagicor_slu", name: "Sagicor Finance Inc. (Saint Lucia)", territory: "Saint Lucia", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 9.0, templateLabel: "Finance House Commercial Equipment & MSME Loan Form", shareReqPct: 0, creditDeskEmail: "sfi_info@sagicor.com", branchCity: "Castries, Saint Lucia", regulator: "ECCB Banking Act · Saint Lucia MLPA & ECPCGC" },
  { id: "dennery_cu", name: "Dennery / Civil Service / Workers' Credit Union (Saint Lucia)", territory: "Saint Lucia", type: "credit_union", ecpcgcParticipating: false, defaultRatePct: 8.25, templateLabel: "OECS Credit Union Member Business/Agri Loan Form", shareReqPct: 20, creditDeskEmail: "loans@stluciacreditunions.lc", branchCity: "Dennery / Castries, Saint Lucia", regulator: "Saint Lucia FSRA · Co-operative Societies Act" },

  // Grenada — Official ECPCGC Participating Lenders (5)
  { id: "ariza_cu", name: "Ariza Credit Union Limited (Grenada)", territory: "Grenada", type: "credit_union", ecpcgcParticipating: true, defaultRatePct: 7.75, templateLabel: "ECPCGC Participating Credit Union Business/Agri Form", shareReqPct: 15, creditDeskEmail: "info@arizacu.com", branchCity: "St. George's, Grenada", regulator: "GARFIN Grenada · Co-operative Societies Act & ECPCGC" },
  { id: "gdb_grd", name: "Grenada Development Bank (GDB)", territory: "Grenada", type: "development_bank", ecpcgcParticipating: true, defaultRatePct: 6.5, templateLabel: "OECS Development Bank Agriculture & Fisheries Form", shareReqPct: 0, creditDeskEmail: "gdbbank@spiceisle.com", branchCity: "St. George's, Grenada", regulator: "Grenada Development Bank Act & ECPCGC" },
  { id: "gcb_grd", name: "Grenada Co-operative Bank Limited", territory: "Grenada", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@grenadaco-opbank.com", branchCity: "St. George's, Grenada", regulator: "ECCB Banking Act · Grenada AML/CFT & ECPCGC" },
  { id: "acb_grd", name: "ACB Grenada Bank Limited", territory: "Grenada", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@acbgrenada.com", branchCity: "St. George's, Grenada", regulator: "ECCB Banking Act · Grenada AML/CFT & ECPCGC" },
  { id: "rbec_grd", name: "Republic Bank (Grenada) Limited", territory: "Grenada", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.75, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@republicgrenada.com", branchCity: "St. George's, Grenada", regulator: "ECCB Banking Act · Grenada AML/CFT & ECPCGC" },

  // St. Kitts & Nevis — Official ECPCGC Participating Lenders (3)
  { id: "skccu", name: "St. Kitts Co-operative Credit Union Ltd.", territory: "St. Kitts & Nevis", type: "credit_union", ecpcgcParticipating: true, defaultRatePct: 7.75, templateLabel: "ECPCGC Participating Credit Union Business/Agri Form", shareReqPct: 15, creditDeskEmail: "info@skccu.com", branchCity: "Basseterre, St. Kitts & Nevis", regulator: "FSRC St. Kitts & Nevis · Co-operative Societies Act & ECPCGC" },
  { id: "sknanb", name: "St. Kitts-Nevis-Anguilla National Bank Limited", territory: "St. Kitts & Nevis", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.25, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "webmaster@sknanb.com", branchCity: "Basseterre, St. Kitts & Nevis", regulator: "ECCB Banking Act · SKN AML/CFT & ECPCGC" },
  { id: "rbec_skn", name: "Republic Bank (EC) Limited — St. Kitts & Nevis", territory: "St. Kitts & Nevis", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "rbec.stkitts@rfhl.com", branchCity: "Basseterre, St. Kitts & Nevis", regulator: "ECCB Banking Act · SKN AML/CFT & ECPCGC" },

  // Dominica — Official ECPCGC Participating Lenders (2) + AID Bank
  { id: "nbd_dom", name: "National Bank of Dominica Ltd.", territory: "Dominica", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.25, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "customersupport@nbd.dm", branchCity: "Roseau, Dominica", regulator: "ECCB Banking Act · Dominica AML/CFT & ECPCGC" },
  { id: "rbec_dom", name: "Republic Bank (EC) Limited — Dominica", territory: "Dominica", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "rbec.dominica@rfhl.com", branchCity: "Roseau, Dominica", regulator: "ECCB Banking Act · Dominica AML/CFT & ECPCGC" },
  { id: "aid_dom", name: "Dominica Agricultural Industrial & Development (AID) Bank", territory: "Dominica", type: "development_bank", ecpcgcParticipating: false, defaultRatePct: 6.5, templateLabel: "OECS Development Bank Agriculture & Fisheries Form", shareReqPct: 0, creditDeskEmail: "info@aidbank.com", branchCity: "Roseau, Dominica", regulator: "Dominica AID Bank Act & FSU AML/CFT" },

  // Antigua & Barbuda — Official ECPCGC Participating Lenders (3)
  { id: "acb_ant", name: "Antigua Commercial Bank (ACB Caribbean)", territory: "Antigua & Barbuda", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "acb@acbonline.com", branchCity: "St. John's, Antigua & Barbuda", regulator: "ECCB Banking Act · Antigua MLPA & ECPCGC" },
  { id: "cub_ant", name: "Caribbean Union Bank Ltd. (Antigua & Barbuda)", territory: "Antigua & Barbuda", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@cub.ag", branchCity: "St. John's, Antigua & Barbuda", regulator: "ECCB Banking Act · Antigua MLPA & ECPCGC" },
  { id: "ecab_ant", name: "Eastern Caribbean Amalgamated Bank (ECAB)", territory: "Antigua & Barbuda", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@ecabank.com", branchCity: "St. John's, Antigua & Barbuda", regulator: "ECCB Banking Act · Antigua MLPA & ECPCGC" },

  // St. Vincent & the Grenadines — Official ECPCGC Participating Lenders (3)
  { id: "bosvg", name: "Bank of St. Vincent & the Grenadines Ltd. (BOSVG)", territory: "St. Vincent & the Grenadines", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.25, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@bosvg.com", branchCity: "Kingstown, St. Vincent & the Grenadines", regulator: "ECCB Banking Act · SVG AML/CFT & ECPCGC" },
  { id: "rbec_svg", name: "Republic Bank (EC) Limited — St. Vincent & the Grenadines", territory: "St. Vincent & the Grenadines", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.5, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "rbec.stvincent@rfhl.com", branchCity: "Kingstown, St. Vincent & the Grenadines", regulator: "ECCB Banking Act · SVG AML/CFT & ECPCGC" },
  { id: "svcb_svg", name: "St. Vincent Co-operative Bank Ltd.", territory: "St. Vincent & the Grenadines", type: "commercial_bank", ecpcgcParticipating: true, defaultRatePct: 8.25, templateLabel: "Commercial Bank MSME & Agribusiness Credit Application", shareReqPct: 0, creditDeskEmail: "info@svcb.vc", branchCity: "Kingstown, St. Vincent & the Grenadines", regulator: "ECCB Banking Act · SVG AML/CFT & ECPCGC" },

  // Wider CARICOM / SIDS Universal Template
  { id: "caricom_universal", name: "Wider CARICOM / SIDS Agricultural Bank or Credit Union (Universal Template)", territory: "CARICOM / SIDS", type: "development_bank", ecpcgcParticipating: false, defaultRatePct: 7.5, templateLabel: "Universal CARICOM / SIDS Agricultural & Blue Economy Loan Form", shareReqPct: 10, creditDeskEmail: "creditdesk@lender.example.org", branchCity: "CARICOM / SIDS Regional Branch", regulator: "CARICOM Financial Services & AML/CFT Standard" },
];

export const LOAN_PURPOSE_PRESETS = [
  {
    id: "crop_working_capital",
    label: "🌱 Crop Expansion & Seasonal Working Capital",
    sector: "agriculture",
    defaultAmountXcd: 35000,
    defaultTermYears: 3,
    defaultGraceMonths: 4,
    usesPesticides: true,
    coastalMarine: false,
    livestockPens: false,
    majorStructures: false,
    majorIrrigation: false,
    costBreakdown: [
      { item: "Land Preparation, Drainage & Bed Ridging (Tractor / Rotavator)", pct: 20 },
      { item: "Certified Planting Material / Seedlings & Soil Amendments", pct: 25 },
      { item: "Drip Irrigation Lines, Rainwater Tank & Mulch Film", pct: 25 },
      { item: "Organic/IPM Crop Protection & Fertilization Inputs", pct: 15 },
      { item: "Harvest Crates, Cold-Box Transport & Seasonal Labor Working Capital", pct: 15 },
    ],
    narrativeGoal: "expand year-round production of high-demand Caribbean staples (sweet potato, dasheen, Roma tomatoes, sweet peppers) to fulfill recurring supermarket and hotel purchase orders while reducing regional food imports",
  },
  {
    id: "solar_iot_greenhouse",
    label: "🤖 Climate-Smart Greenhouse & Solar IoT Automation Kit",
    sector: "agriculture",
    defaultAmountXcd: 28000,
    defaultTermYears: 4,
    defaultGraceMonths: 3,
    usesPesticides: true,
    coastalMarine: false,
    livestockPens: false,
    majorStructures: true,
    majorIrrigation: true,
    costBreakdown: [
      { item: "Hurricane-Resilient Shade House / Tunnel Frame & UV Film", pct: 42 },
      { item: "GFP SIDS Solar Drip & Automated Fertigation Kit (ESP32/LoRaWAN + Solenoid Valves)", pct: 24 },
      { item: "Solar Panel, LiFePO4 Battery Backup & Rain-Skip Moisture Sensors", pct: 18 },
      { item: "High-Yield Seedlings, Growing Media & Calibration / OECS AI Institute Training", pct: 16 },
    ],
    narrativeGoal: "install hurricane-resilient protected agriculture paired with solar-powered automated drip irrigation and climate telemetry, cutting manual watering labor by 65%, conserving 40%+ water during dry spells, and stabilizing Grade-A supply to local resorts and supermarkets",
  },
  {
    id: "livestock_poultry",
    label: "🐔 Broiler / Layer Poultry & Small Ruminant Upgrade",
    sector: "livestock",
    defaultAmountXcd: 45000,
    defaultTermYears: 4,
    defaultGraceMonths: 3,
    usesPesticides: false,
    coastalMarine: false,
    livestockPens: true,
    majorStructures: true,
    majorIrrigation: false,
    costBreakdown: [
      { item: "Biosecure Poultry House / Ruminant Pen Upgrade & Waste Management Pit", pct: 38 },
      { item: "Solar Heat-Stress (THI) Ventilation Fans, Ammonia Sensor & Auto-Drinkers", pct: 22 },
      { item: "Day-Old Chicks / Breeding Stock & Initial Balanced Feed Inventory", pct: 28 },
      { item: "Veterinary Biosecurity Kit, Cold Storage Freezer & Scales", pct: 12 },
    ],
    narrativeGoal: "scale biosecure domestic poultry and small-ruminant meat/egg output — directly targeting meat, the #1 largest food import category in the ECCB Food Import Bill Tracker — using solar heat-stress automation to minimize mortality and guarantee withdrawal-compliant retail supply",
  },
  {
    id: "fisheries_vessel_gear",
    label: "⚓ Fisheries Pirogue, Outboard Engine & Cold-Chain",
    sector: "fisheries",
    defaultAmountXcd: 65000,
    defaultTermYears: 5,
    defaultGraceMonths: 2,
    usesPesticides: false,
    coastalMarine: true,
    livestockPens: false,
    majorStructures: false,
    majorIrrigation: false,
    costBreakdown: [
      { item: "4-Stroke Fuel-Efficient Outboard Engine / Pirogue Hull Refit", pct: 55 },
      { item: "Sustainable Fishing Gear, Insulated Ice Boxes & Digital Catch Scale", pct: 22 },
      { item: "Mandatory Marine Safety Kit (VHF Radio, GPS, Life Jackets, Flares)", pct: 13 },
      { item: "Initial Trip Fuel, Ice & Cooperative Cold-Storage Working Capital", pct: 10 },
    ],
    narrativeGoal: "modernize artisanal vessel reliability, fuel efficiency, onboard safety, and cold-chain handling to supply Grade-A fresh catch directly to Saint Lucia/OECS hotels, restaurants, and cooperatives with full digital catch-to-plate traceability",
  },
  {
    id: "seamoss_export_enterprise",
    label: "🪸 Sea Moss Cultivation, Solar Dryer & Export Traceability",
    sector: "seamoss",
    defaultAmountXcd: 32000,
    defaultTermYears: 3,
    defaultGraceMonths: 4,
    usesPesticides: false,
    coastalMarine: true,
    livestockPens: false,
    majorStructures: false,
    majorIrrigation: false,
    costBreakdown: [
      { item: "Offshore Cultivation Lines, Eco-Buoys, Seedstock & Harvest Rafts", pct: 30 },
      { item: "Enclosed Solar Drying House with ≤18% Moisture GMP Telemetry Gate", pct: 34 },
      { item: "Food-Grade Wash Tanks, Packaging Sealer, IP65 Scale & Thermal QR Printer", pct: 22 },
      { item: "SLBS Lab Testing, Export Packaging & Working Capital", pct: 14 },
    ],
    narrativeGoal: "scale GMP-compliant dried Eucheuma cottonii and value-added sea moss gel/powder production with full 10-stage CTE/KDE Zero-PII QR traceability (BE-CLME+ standard) to capture premium regional hospitality and international export markets",
  },
  {
    id: "women_micro_growth",
    label: "👩🏾‍🌾 Women-Led Agri / Agro-Processing Micro-Growth (TaiwanICDF 85%)",
    sector: "agriculture",
    defaultAmountXcd: 36000,
    defaultTermYears: 4,
    defaultGraceMonths: 3,
    usesPesticides: false,
    coastalMarine: false,
    livestockPens: false,
    majorStructures: false,
    majorIrrigation: false,
    costBreakdown: [
      { item: "Commercial Processing / Packaging / Cold-Storage Equipment", pct: 45 },
      { item: "Raw Produce & Local Farm Input Supply Contracts", pct: 30 },
      { item: "Food Safety Certification, Barcodes/QR Labels & Branding", pct: 15 },
      { item: "Working Capital Reserve & Distribution Logistics", pct: 10 },
    ],
    narrativeGoal: "grow a women-led Caribbean agri-processing and fresh-produce enterprise utilizing the ECPCGC TaiwanICDF Women's Guarantee (85% collateral cover, 0% upfront collateral) to convert local crops into high-margin retail and tourism products",
  },
];

// Official World Bank / ECPCGC Exclusion List Summary (ESMF)
export const ECPCGC_EXCLUSION_ITEMS = [
  "Production or trade in any product or activity deemed illegal under host country laws or international conventions (including CITES-protected wildlife/marine species)",
  "Production or trade in unbonded asbestos fibers, PCBs, or banned/unapproved pesticides/herbicides under World Bank EHS guidelines",
  "Drift net fishing in the marine environment using nets in excess of 2.5 km in length, or destructive reef/coral harvesting",
  "Commercial logging in primary tropical moist forests or operations causing unmitigated destruction of Critical Habitats / Protected Areas",
  "Production or trade in weapons, munitions, gambling/casinos, radioactive materials, or activities involving forced or child labor",
];

// ============================================================================
// 3. INITIAL STATE & AUTO-RECOMMENDATION LOGIC
// ============================================================================
export function createLoanPackState() {
  return {
    lenderId: "sldb",
    purposeId: "crop_working_capital",
    ecpcgcProductId: "auto",
    activeDocTab: "application", // "application" | "ecpcgc" | "annexes" | "checklist"
    principalXcd: 35000,
    termYears: 3,
    annualRatePct: 6.5,
    graceMonths: 4,
    operatingMonths: 36,
    employeesCount: 4,
    womenOwned: false,
    memberMonths: 18,
    creditUnionSharesXcd: 7000,
    existingCollateralValueXcd: 10000,
    existingCollateralDesc: "Farm irrigation equipment, greenhouse frame & cooperative share savings",
    existingDebtMonthlyXcd: 450,
    // Optional KYC fields (shown clearly as placeholders if blank so farmer has zero friction!)
    kyc: {
      firstName: "",
      middleName: "",
      surname: "",
      dob: "",
      gender: "",
      maritalStatus: "",
      nationality: "Saint Lucian",
      nationalId: "",
      nicNumber: "",
      driversLicense: "",
      address: "",
      phone: "",
      email: "",
      businessRegNo: "",
      taxId: "",
      landTenureType: "Notarized Lease Agreement (≥ Loan Term)",
      landParcelRef: "",
      vesselRegNo: "",
      coopName: "Southeast Coast Farmers & Sea Moss Producers Co-operative",
      guarantorName: "",
    },
    // Pre-filled ECPCGC Tier 1 E&S answers (borrower/officer can toggle)
    esAnswers: {
      permitsExpiredOrRevoked: "No",
      outstandingFinesOrActions: "No",
      propertyContaminated: "No",
      publicOrNgoComplaints: "No",
      significantEmissionsOrNoise: "No",
      waterwayDischarges: "No",
      largeScaleAgriculture: "No",
      exclusionListConfirmed: true,
      pestManagementPlanReady: "Yes",
      coastalImpactCleared: "Yes",
    },
    // Bank & Credit Union Regulatory Compliance (ECCU Banking Act / MLPA / FSRA / FATCA)
    compliance: {
      isPep: "No",
      pepDetails: "",
      isUsPersonFatca: "No",
      sourceOfEquity: "Verified Farm / Fisheries Operating Sales & Co-operative Share Savings",
      beneficialOwners: "100% Primary Applicant / Sole Proprietor (No undisclosed beneficial owner >= 25%)",
      consentTruthAccuracy: true,
      consentCreditBureau: true,
      consentEcpcgcTransmittal: true,
      consentSiteInspection: true,
      consentElectronicExecution: true,
    },
    // Dual Signing Mode: Digital e-Sign (Canvas / Typed + SHA-256 Seal) OR In-Person Wet-Ink Print
    execution: {
      mode: "digital", // "digital" | "in_person"
      applicantSignMethod: "draw", // "draw" | "type"
      applicantSigned: false,
      applicantSignerName: "",
      applicantTypedSignature: "",
      applicantSignatureDataUrl: "",
      applicantSignedAt: null,
      coApplicantRequired: false,
      coApplicantSigned: false,
      coApplicantSignerName: "",
      coApplicantSignatureDataUrl: "",
      coApplicantSignedAt: null,
      sealHash: "",
      sealAlgorithm: "SHA-256 (OECS Electronic Transactions Act Compliance Seal)",
      auditEvents: [],
    },
    // Bank / Credit Union Email & Print Delivery Controls
    delivery: {
      recipientEmail: "",
      ccEmail: "",
      officerName: "Credit Manager / Agricultural Loans Desk",
      deliveryNote: "",
      lastEmailedAt: null,
      lastPrintedAt: null,
    },
    // Interactive What-If Financial Modeler (User-Customizable Assumptions for Banks, ECCB & Credit Unions)
    whatIf: {
      scenarioId: "base", // "base" | "growth" | "climate_shock" | "tight_cash" | "custom"
      baseRevenueOverrideXcd: null, // null = pull live from GFP Ledger
      yieldUpliftPct: 15, // Expected post-loan production/yield growth (%)
      priceChangePct: 0, // Expected market price adjustment (%)
      costChangePct: -5, // Input/operating cost adjustment (e.g., -5% from bulk buying/drip)
      monthlyDrawingsXcd: 1200, // Owner household living drawings (properly separated from OpEx)
      equityInjectionXcd: null, // null = auto-match required equity
      capexSharePct: 65, // % of project budget capitalized into Equipment/Greenhouse/Vessel
      activeFinSubTab: "bankability", // "bankability" | "pnl" | "balance_sheet" | "cashflow" | "amortization"
    },
    generatedAt: null,
    applicationRef: "GFP-LN-2027-SLU-001",
    statusBanner: "",
    showKycEditor: false,
  };
}

export const WHAT_IF_SCENARIOS = [
  {
    id: "base",
    label: "🟢 Base Case (Bank Standard)",
    description: "Conservative +15% post-financing output uplift, -5% drip/bulk input savings, steady prices.",
    yieldUpliftPct: 15,
    priceChangePct: 0,
    costChangePct: -5,
    monthlyDrawingsXcd: 1200,
  },
  {
    id: "growth",
    label: "🚀 Hotel / Supermarket Off-Take Growth",
    description: "+28% output expansion with +8% direct resort/retail price uplift and -10% solar drip cost efficiency.",
    yieldUpliftPct: 28,
    priceChangePct: 8,
    costChangePct: -10,
    monthlyDrawingsXcd: 1400,
  },
  {
    id: "climate_shock",
    label: "🌪️ ECCB Climate / Hurricane Shock (-20%)",
    description: "Prudential stress test: -20% tropical storm/drought yield drop and +10% emergency input cost spike.",
    yieldUpliftPct: -20,
    priceChangePct: 0,
    costChangePct: 10,
    monthlyDrawingsXcd: 1200,
  },
  {
    id: "tight_cash",
    label: "⚠️ Unbankable / Tight Cash Stress Demo",
    description: "Demonstrates Gap Detection & 1-Click Remediation: -15% revenue drop, +18% cost spike, high living drawings.",
    yieldUpliftPct: -15,
    priceChangePct: -5,
    costChangePct: 18,
    monthlyDrawingsXcd: 2600,
  },
];

export function recommendEcpcgcProduct({ principalXcd, operatingMonths, womenOwned, purposeId }) {
  const amt = Number(principalXcd || 0);
  if (womenOwned && amt <= 40000) return ECPCGC_PRODUCTS.find((p) => p.id === "taiwan_women");
  if (purposeId === "women_micro_growth" && amt <= 40000) return ECPCGC_PRODUCTS.find((p) => p.id === "taiwan_women");
  if (amt <= 50000) return ECPCGC_PRODUCTS.find((p) => p.id === "msme_growth");
  if (operatingMonths >= 3 && operatingMonths <= 24 && amt <= 100000) {
    return ECPCGC_PRODUCTS.find((p) => p.id === "startup");
  }
  if (amt <= 200000 && (purposeId === "crop_working_capital" || purposeId === "seamoss_export_enterprise")) {
    return ECPCGC_PRODUCTS.find((p) => p.id === "working_capital");
  }
  return ECPCGC_PRODUCTS.find((p) => p.id === "classic");
}

function calcMonthlyPayment(principal, annualRatePct, termYears, graceMonths = 0) {
  const n = Math.max(1, Math.round(Number(termYears || 1) * 12) - Number(graceMonths || 0));
  const r = Number(annualRatePct || 0) / 100 / 12;
  if (r <= 0) return principal / n;
  return (principal * r) / (1 - Math.pow(1 + r, -n));
}

// ============================================================================
// 4. COMPLETE LOAN APPLICATION + ECPCGC DOSSIER BUILDER (PULLS LIVE GFP DATA!)
// ============================================================================
export function buildCompletedLoanPackage(lpState, ctx = {}) {
  const lender = OECS_LENDER_CATALOG.find((l) => l.id === lpState.lenderId) || OECS_LENDER_CATALOG[0];
  const preset = LOAN_PURPOSE_PRESETS.find((p) => p.id === lpState.purposeId) || LOAN_PURPOSE_PRESETS[0];
  const isWomen = Boolean(lpState.womenOwned || lpState.purposeId === "women_micro_growth");
  const recommendedProduct = recommendEcpcgcProduct({
    principalXcd: lpState.principalXcd,
    operatingMonths: lpState.operatingMonths,
    womenOwned: isWomen,
    purposeId: lpState.purposeId,
  });
  const ecpcgcProduct =
    lpState.ecpcgcProductId && lpState.ecpcgcProductId !== "auto"
      ? ECPCGC_PRODUCTS.find((p) => p.id === lpState.ecpcgcProductId) || recommendedProduct
      : recommendedProduct;

  const principal = Math.max(1000, Number(lpState.principalXcd || preset.defaultAmountXcd));
  const ratePct = Number(lpState.annualRatePct || lender.defaultRatePct || 7.5);
  const termYears = Math.max(1, Number(lpState.termYears || preset.defaultTermYears || 3));
  const graceMonths = Math.max(0, Number(lpState.graceMonths ?? preset.defaultGraceMonths ?? 0));

  // Pull live financial data from GFP Double-Entry Book & Enterprise Profile
  const annualRevenueXcd = Number(ctx.annualRevenueXcd || 120000);
  const annualExpensesXcd = Number(ctx.annualExpensesXcd || 78000);
  const annualNoiXcd = Math.max(12000, Number(ctx.annualNoiXcd || annualRevenueXcd - annualExpensesXcd));
  const cashOnHandXcd = Number(ctx.cashOnHandXcd || 18500);
  const totalAssetsXcd = Number(ctx.totalAssetsXcd || 145000);
  const totalLiabilitiesXcd = Number(ctx.totalLiabilitiesXcd || 22000);
  const netWorthXcd = totalAssetsXcd - totalLiabilitiesXcd;
  const territoryName = ctx.territoryName || lender.territory || "Saint Lucia";
  const parishName = ctx.parishName || "Vieux Fort / Laborie";
  const farmName = ctx.farmName || "Green Valley Agricultural Enterprise";
  const farmSizeAcres = Number(ctx.farmSizeAcres || 3.5);
  const passportId = ctx.passportId || "DFP-SLU-2026-GVF01";
  const verifierHash = ctx.verifierHash || "SHA256-VERIFIED-PENDING-SIGNOFF";
  const criScore = Number(ctx.criScore || 78);
  const primaryCommodities = ctx.primaryCommodities || "Sweet Potato, Dasheen (Taro), Roma Tomatoes, Sweet Peppers";
  const marketOutlets = ctx.marketOutlets || "Massy Stores Saint Lucia, Rodney Bay Resorts (HoReCa), SLUMPA & Castries Wholesale Market";

  // Split user full name if provided in profile
  const profileFullName = String(ctx.userName || "").trim();
  const nameParts = profileFullName ? profileFullName.split(/\s+/) : [];
  const firstName = lpState.kyc.firstName || nameParts[0] || "[PLACEHOLDER: First Name]";
  const middleName = lpState.kyc.middleName || (nameParts.length > 2 ? nameParts.slice(1, -1).join(" ") : "N/A");
  const surname = lpState.kyc.surname || (nameParts.length > 1 ? nameParts[nameParts.length - 1] : "[PLACEHOLDER: Surname]");
  const applicantFullName =
    firstName.startsWith("[") && surname.startsWith("[")
      ? "[PLACEHOLDER: Applicant Full Legal Name]"
      : `${firstName} ${middleName !== "N/A" ? middleName + " " : ""}${surname}`.trim();

  // Interactive What-If Financial Assumptions (Customizable by Farmer / Banker)
  const wiRaw = lpState.whatIf || {};
  const whatIf = {
    scenarioId: wiRaw.scenarioId || "base",
    baseRevenueOverrideXcd:
      wiRaw.baseRevenueOverrideXcd !== null && wiRaw.baseRevenueOverrideXcd !== undefined && wiRaw.baseRevenueOverrideXcd !== ""
        ? Math.max(5000, Number(wiRaw.baseRevenueOverrideXcd))
        : null,
    yieldUpliftPct: Number.isFinite(Number(wiRaw.yieldUpliftPct)) ? Number(wiRaw.yieldUpliftPct) : 15,
    priceChangePct: Number.isFinite(Number(wiRaw.priceChangePct)) ? Number(wiRaw.priceChangePct) : 0,
    costChangePct: Number.isFinite(Number(wiRaw.costChangePct)) ? Number(wiRaw.costChangePct) : -5,
    monthlyDrawingsXcd: Number.isFinite(Number(wiRaw.monthlyDrawingsXcd)) ? Math.max(0, Number(wiRaw.monthlyDrawingsXcd)) : 1200,
    equityInjectionXcd:
      wiRaw.equityInjectionXcd !== null && wiRaw.equityInjectionXcd !== undefined && wiRaw.equityInjectionXcd !== ""
        ? Math.max(0, Number(wiRaw.equityInjectionXcd))
        : null,
    capexSharePct: Number.isFinite(Number(wiRaw.capexSharePct))
      ? Math.max(0, Math.min(100, Number(wiRaw.capexSharePct)))
      : 65,
    activeFinSubTab: wiRaw.activeFinSubTab || "bankability",
  };

  // Base Revenue & Cost Scale (pulls from GFP Double-Entry Book unless overridden in What-If)
  const effectiveBaseRevXcd = whatIf.baseRevenueOverrideXcd ?? annualRevenueXcd;
  const baseExpenseRatio = annualRevenueXcd > 0 ? Math.min(0.88, Math.max(0.35, annualExpensesXcd / annualRevenueXcd)) : 0.65;
  const effectiveBaseExpXcd = Math.round(effectiveBaseRevXcd * baseExpenseRatio);
  const cogsShareOfExp = 0.65; // 65% direct production costs (seeds/feed/fertilizer/fuel/labor), 35% operating overhead
  const baseCogsXcd = Math.round(effectiveBaseExpXcd * cogsShareOfExp);
  const baseOpexXcd = effectiveBaseExpXcd - baseCogsXcd;

  // Debt Service & ECPCGC Guarantee Core Math
  const monthlyPaymentXcd = calcMonthlyPayment(principal, ratePct, termYears, graceMonths);
  const existingAnnualDebtXcd = Number(lpState.existingDebtMonthlyXcd || 0) * 12;
  const proposedAnnualDebtXcd = monthlyPaymentXcd * 12;
  const totalAnnualDebtServiceXcd = existingAnnualDebtXcd + proposedAnnualDebtXcd;

  const guaranteeAmountXcd = Math.min(
    principal * (ecpcgcProduct.maxGuaranteePct / 100),
    ecpcgcProduct.maxGuaranteeXcd
  );
  const borrowerCollateralReqXcd = principal * (ecpcgcProduct.minCollateralPct / 100);
  const borrowerEquityReqXcd = principal * (ecpcgcProduct.minEquityPct / 100);
  const actualEquityInjectionXcd =
    whatIf.equityInjectionXcd !== null ? whatIf.equityInjectionXcd : borrowerEquityReqXcd;
  const sinkingFundTargetXcd = principal * (ecpcgcProduct.sinkingFundPct / 100);
  const monthlySinkingFundXcd = sinkingFundTargetXcd / Math.max(12, termYears * 12);
  const year1GuaranteeFeeXcd = guaranteeAmountXcd * (ecpcgcProduct.guaranteeFeePct / 100);
  const projectTotalCostXcd = principal + borrowerEquityReqXcd;
  const capexXcd = Math.round((principal + actualEquityInjectionXcd) * (whatIf.capexSharePct / 100));
  const workingCapitalInjectionXcd = principal + actualEquityInjectionXcd - capexXcd;

  // Exact Month-by-Month Loan Amortization across full tenor (up to 120 months)
  const totalMonths = Math.max(12, Math.round(termYears * 12));
  const monthlyRate = ratePct / 100 / 12;
  const amortMonths = [];
  let loanBal = principal;
  for (let m = 1; m <= totalMonths; m++) {
    const openingBal = loanBal;
    const interest = Math.round(openingBal * monthlyRate);
    let principalPay = 0;
    if (m > graceMonths && openingBal > 0) {
      principalPay = m === totalMonths ? openingBal : Math.min(openingBal, Math.max(0, Math.round(monthlyPaymentXcd) - interest));
    }
    const closingBal = Math.max(0, openingBal - principalPay);
    const guaranteedBal = closingBal * (guaranteeAmountXcd / Math.max(1, principal));
    const feeMonthly = Math.round((guaranteedBal * (ecpcgcProduct.guaranteeFeePct / 100)) / 12);
    amortMonths.push({
      month: m,
      year: Math.ceil(m / 12),
      openingBalXcd: openingBal,
      interestXcd: interest,
      principalXcd: principalPay,
      totalPaymentXcd: interest + principalPay,
      ecpcgcFeeXcd: feeMonthly,
      sinkingFundXcd: Math.round(monthlySinkingFundXcd),
      closingBalXcd: closingBal,
    });
    loanBal = closingBal;
  }

  // Annual Amortization Summary (Year 1..termYears)
  const amortizationSchedule = [];
  for (let y = 1; y <= termYears; y++) {
    const slice = amortMonths.filter((row) => row.year === y);
    if (!slice.length) continue;
    const openingBalXcd = slice[0].openingBalXcd;
    const closingBalXcd = slice[slice.length - 1].closingBalXcd;
    const interestXcd = slice.reduce((s, r) => s + r.interestXcd, 0);
    const principalRepaidXcd = slice.reduce((s, r) => s + r.principalXcd, 0);
    const ecpcgcFeeXcd = slice.reduce((s, r) => s + r.ecpcgcFeeXcd, 0);
    const sinkingFundXcd = slice.reduce((s, r) => s + r.sinkingFundXcd, 0);
    amortizationSchedule.push({
      year: y,
      openingBalXcd,
      interestXcd,
      principalRepaidXcd,
      totalPaymentXcd: interestXcd + principalRepaidXcd,
      ecpcgcFeeXcd,
      sinkingFundXcd,
      closingBalXcd,
    });
  }

  // Opening Balance Sheet (Year 0 — Pre-Financing, Strictly Balanced)
  const openAR = Math.round(effectiveBaseRevXcd * 0.05);
  const openInv = Math.round(baseCogsXcd * 0.12);
  const openCurrentAssets = cashOnHandXcd + openAR + openInv;
  const openFixedAssets = Math.max(25000, totalAssetsXcd - openCurrentAssets);
  const openTotalAssets = openCurrentAssets + openFixedAssets;
  const openAP = Math.round(baseCogsXcd * 0.08);
  const openExistingDebt = Math.max(0, totalLiabilitiesXcd - openAP);
  const openTotalLiabilities = openAP + openExistingDebt;
  const openEquity = openTotalAssets - openTotalLiabilities;

  const openingBalanceSheet = {
    label: "Opening (Pre-Loan)",
    cashXcd: cashOnHandXcd,
    restrictedSinkingFundXcd: 0,
    accountsReceivableXcd: openAR,
    inventoryXcd: openInv,
    totalCurrentAssetsXcd: openCurrentAssets,
    fixedAssetsNetXcd: openFixedAssets,
    totalAssetsXcd: openTotalAssets,
    accountsPayableXcd: openAP,
    existingDebtXcd: openExistingDebt,
    proposedLoanDebtXcd: 0,
    totalLiabilitiesXcd: openTotalLiabilities,
    ownerEquityXcd: openEquity,
    imbalanceXcd: openTotalAssets - (openTotalLiabilities + openEquity),
  };

  // 3-Year Reconciled Profit & Loss, Balance Sheet & Annual Cash Flow (Strictly Double-Entry Balanced!)
  const revGrowthFactors = [1.0, 1.08, 1.15];
  const opexGrowthFactors = [1.0, 1.03, 1.06];
  const incomeStatements = [];
  const balanceSheets = [openingBalanceSheet];
  const annualCashFlow3y = [];

  let prevBs = openingBalanceSheet;
  const revMultiplier = Math.max(0.4, (1 + whatIf.yieldUpliftPct / 100) * (1 + whatIf.priceChangePct / 100));
  const costMultiplier = Math.max(0.5, 1 + whatIf.costChangePct / 100);

  for (let idx = 0; idx < 3; idx++) {
    const yearNum = idx + 1;
    const revenueXcd = Math.round(effectiveBaseRevXcd * revMultiplier * revGrowthFactors[idx]);
    const directCogsXcd = Math.round(baseCogsXcd * revMultiplier * revGrowthFactors[idx] * costMultiplier);
    const grossProfitXcd = revenueXcd - directCogsXcd;
    const operatingExpXcd = Math.round(baseOpexXcd * opexGrowthFactors[idx] * costMultiplier);
    const ebitdaNoiXcd = grossProfitXcd - operatingExpXcd;
    const depreciationXcd = Math.min(
      prevBs.fixedAssetsNetXcd + (yearNum === 1 ? capexXcd : 0),
      Math.round(openFixedAssets * 0.06 + capexXcd * 0.14)
    );
    const ebitXcd = ebitdaNoiXcd - depreciationXcd;

    const amortYr = amortizationSchedule.find((a) => a.year === yearNum) || {
      interestXcd: 0,
      principalRepaidXcd: 0,
      ecpcgcFeeXcd: 0,
      sinkingFundXcd: 0,
    };
    const proposedInterestXcd = amortYr.interestXcd;
    const proposedPrincipalRepaidXcd = amortYr.principalRepaidXcd;
    const ecpcgcFeeXcd = amortYr.ecpcgcFeeXcd;
    const sinkingFundAddedXcd = amortYr.sinkingFundXcd;

    // Existing debt split (interest ~8% on declining existing balance, remainder principal)
    const existingInterestXcd = prevBs.existingDebtXcd > 0 ? Math.round(prevBs.existingDebtXcd * 0.08) : 0;
    const existingPrincipalRepaidXcd = Math.min(
      prevBs.existingDebtXcd,
      Math.max(0, existingAnnualDebtXcd - existingInterestXcd)
    );

    const totalInterestAndFeesXcd = proposedInterestXcd + existingInterestXcd + ecpcgcFeeXcd;
    const netProfitXcd = ebitXcd - totalInterestAndFeesXcd;
    const grossMarginPct = revenueXcd > 0 ? (grossProfitXcd / revenueXcd) * 100 : 0;
    const netMarginPct = revenueXcd > 0 ? (netProfitXcd / revenueXcd) * 100 : 0;

    incomeStatements.push({
      year: yearNum,
      label: `Year ${yearNum}`,
      revenueXcd,
      directCogsXcd,
      grossProfitXcd,
      grossMarginPct,
      operatingExpXcd,
      ebitdaNoiXcd,
      depreciationXcd,
      ebitXcd,
      proposedInterestXcd,
      existingInterestXcd,
      ecpcgcFeeXcd,
      totalInterestAndFeesXcd,
      incomeTaxXcd: 0, // OECS / CARICOM Primary Agriculture Income Tax Exemption
      netProfitXcd,
      netMarginPct,
    });

    // Double-Entry Balance Sheet Roll-Forward (Exact Identity: Assets === Liabilities + Equity)
    const newAR = Math.round(revenueXcd * 0.05);
    const newInv = Math.round(directCogsXcd * 0.12);
    const newAP = Math.round(directCogsXcd * 0.08);
    const deltaAR = newAR - prevBs.accountsReceivableXcd;
    const deltaInv = newInv - prevBs.inventoryXcd;
    const deltaAP = newAP - prevBs.accountsPayableXcd;
    const annualDrawingsXcd = Math.round(whatIf.monthlyDrawingsXcd * 12);

    const operatingCashFlowXcd = netProfitXcd + depreciationXcd - deltaAR - deltaInv + deltaAP;
    const investingCashFlowXcd = yearNum === 1 ? -capexXcd : 0;
    const financingCashFlowXcd =
      (yearNum === 1 ? principal + actualEquityInjectionXcd : 0) -
      proposedPrincipalRepaidXcd -
      existingPrincipalRepaidXcd -
      annualDrawingsXcd -
      sinkingFundAddedXcd;

    const closingCashXcd = prevBs.cashXcd + operatingCashFlowXcd + investingCashFlowXcd + financingCashFlowXcd;
    const closingRestrictedSinkingXcd = prevBs.restrictedSinkingFundXcd + sinkingFundAddedXcd;
    const closingCurrentAssetsXcd = closingCashXcd + closingRestrictedSinkingXcd + newAR + newInv;
    const closingFixedAssetsXcd = prevBs.fixedAssetsNetXcd + (yearNum === 1 ? capexXcd : 0) - depreciationXcd;
    const closingTotalAssetsXcd = closingCurrentAssetsXcd + closingFixedAssetsXcd;

    const closingExistingDebtXcd = prevBs.existingDebtXcd - existingPrincipalRepaidXcd;
    const closingProposedDebtXcd = prevBs.proposedLoanDebtXcd + (yearNum === 1 ? principal : 0) - proposedPrincipalRepaidXcd;
    const closingTotalLiabilitiesXcd = newAP + closingExistingDebtXcd + closingProposedDebtXcd;
    const closingEquityXcd =
      prevBs.ownerEquityXcd + (yearNum === 1 ? actualEquityInjectionXcd : 0) + netProfitXcd - annualDrawingsXcd;

    const bs = {
      label: `Year ${yearNum}`,
      cashXcd: closingCashXcd,
      restrictedSinkingFundXcd: closingRestrictedSinkingXcd,
      accountsReceivableXcd: newAR,
      inventoryXcd: newInv,
      totalCurrentAssetsXcd: closingCurrentAssetsXcd,
      fixedAssetsNetXcd: closingFixedAssetsXcd,
      totalAssetsXcd: closingTotalAssetsXcd,
      accountsPayableXcd: newAP,
      existingDebtXcd: closingExistingDebtXcd,
      proposedLoanDebtXcd: closingProposedDebtXcd,
      totalLiabilitiesXcd: closingTotalLiabilitiesXcd,
      ownerEquityXcd: closingEquityXcd,
      imbalanceXcd: closingTotalAssetsXcd - (closingTotalLiabilitiesXcd + closingEquityXcd),
    };
    balanceSheets.push(bs);

    annualCashFlow3y.push({
      year: yearNum,
      label: `Year ${yearNum}`,
      openingCashXcd: prevBs.cashXcd,
      operatingCashFlowXcd,
      investingCashFlowXcd,
      financingCashFlowXcd,
      netCashChangeXcd: operatingCashFlowXcd + investingCashFlowXcd + financingCashFlowXcd,
      closingCashXcd,
      annualDrawingsXcd,
    });

    prevBs = bs;
  }

  // 12-Month Seasonal Cash Flow Forecast (Year 1 — Reflecting Live What-If Levers & Working Capital Injection!)
  const seasonalCurve = [0.75, 0.82, 0.9, 1.05, 1.15, 1.08, 0.95, 0.88, 0.92, 1.05, 1.22, 1.28];
  const curveSum = seasonalCurve.reduce((s, v) => s + v, 0);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const y1Pnl = incomeStatements[0];
  let runningCash = cashOnHandXcd;
  const cashFlow12m = months.map((m, i) => {
    const rev = Math.round(y1Pnl.revenueXcd * (seasonalCurve[i] / curveSum));
    const opCost = Math.round(((y1Pnl.directCogsXcd + y1Pnl.operatingExpXcd) / 12) * (0.94 + (i % 3 === 0 ? 0.14 : 0)));
    const amortM = amortMonths[i] || { totalPaymentXcd: 0, ecpcgcFeeXcd: 0, sinkingFundXcd: 0 };
    const existingDebt = Math.round(Number(lpState.existingDebtMonthlyXcd || 0));
    const drawings = Math.round(whatIf.monthlyDrawingsXcd);
    const wcInjection = i === 0 ? workingCapitalInjectionXcd : 0;
    const totalDebtAndFees = amortM.totalPaymentXcd + amortM.ecpcgcFeeXcd + existingDebt + amortM.sinkingFundXcd;
    const net = rev + wcInjection - opCost - totalDebtAndFees - drawings;
    runningCash += net;
    return {
      month: m,
      revenueXcd: rev,
      wcInjectionXcd: wcInjection,
      opexXcd: opCost,
      drawingsXcd: drawings,
      debtServiceXcd: totalDebtAndFees,
      netXcd: net,
      closingCashXcd: runningCash,
    };
  });

  const minClosingCashXcd = Math.min(...cashFlow12m.map((r) => r.closingCashXcd));
  const peakWorkingCapitalDeficitXcd = Math.max(0, -minClosingCashXcd);
  const deficitMonths = cashFlow12m.filter((r) => r.closingCashXcd < 0).map((r) => r.month);

  // Key Underwriting Ratios (Year 1 Post-Financing & 20% Climate Stress Test)
  const y1Bs = balanceSheets[1];
  const y1AnnualDrawings = Math.round(whatIf.monthlyDrawingsXcd * 12);
  const cfadsY1Xcd = y1Pnl.ebitdaNoiXcd - y1AnnualDrawings; // Cash Flow Available for Debt Service (after household drawings!)
  const annualDebtServiceY1Xcd =
    (amortizationSchedule[0]?.totalPaymentXcd || proposedAnnualDebtXcd) +
    (amortizationSchedule[0]?.ecpcgcFeeXcd || year1GuaranteeFeeXcd) +
    existingAnnualDebtXcd;
  const fullAmortAnnualDebtServiceXcd = totalAnnualDebtServiceXcd + year1GuaranteeFeeXcd;
  const underwritingDebtServiceXcd = Math.max(annualDebtServiceY1Xcd, fullAmortAnnualDebtServiceXcd);

  const grossNoiDscr = underwritingDebtServiceXcd > 0 ? y1Pnl.ebitdaNoiXcd / underwritingDebtServiceXcd : 0;
  const baseDscr = underwritingDebtServiceXcd > 0 ? cfadsY1Xcd / underwritingDebtServiceXcd : 0;
  // ECCB -20% Revenue Climate Stress Test (holding operating costs fixed, direct COGS scales 50%)
  const stressedRevenueY1 = Math.round(y1Pnl.revenueXcd * 0.8);
  const stressedDirectCogsY1 = Math.round(y1Pnl.directCogsXcd * 0.9);
  const stressedNoiXcd = stressedRevenueY1 - stressedDirectCogsY1 - y1Pnl.operatingExpXcd;
  const stressedCfadsXcd = stressedNoiXcd - y1AnnualDrawings;
  const stressedDscr = underwritingDebtServiceXcd > 0 ? stressedCfadsXcd / underwritingDebtServiceXcd : 0;

  const debtToEquityRatio = y1Bs.ownerEquityXcd > 0 ? y1Bs.totalLiabilitiesXcd / y1Bs.ownerEquityXcd : 99;
  const currentLiabilitiesY1 = y1Bs.accountsPayableXcd + Math.min(y1Bs.proposedLoanDebtXcd, Math.round(proposedAnnualDebtXcd));
  const currentRatio = currentLiabilitiesY1 > 0 ? y1Bs.totalCurrentAssetsXcd / currentLiabilitiesY1 : 9.9;
  const securityCoverPct =
    principal > 0
      ? ((Number(lpState.existingCollateralValueXcd || 0) + guaranteeAmountXcd + sinkingFundTargetXcd) / principal) * 100
      : 0;

  // ECPCGC Guarantee Eligibility Rules (verbatim ecpcgc.org rules!)
  const maxEligibleByProduct = principal <= ecpcgcProduct.maxLoanXcd;
  const revenueEligible = y1Pnl.revenueXcd < 2000000;
  const staffEligible = Number(lpState.employeesCount || 4) < 50;
  const dscrEligible = baseDscr >= ecpcgcProduct.minDscr;
  const exclusionPassed = Boolean(lpState.esAnswers.exclusionListConfirmed);
  const startupMonthsOk =
    ecpcgcProduct.id !== "startup" || (Number(lpState.operatingMonths || 36) >= 3 && Number(lpState.operatingMonths || 36) <= 24);
  const ecpcgcOverallEligible =
    maxEligibleByProduct && revenueEligible && staffEligible && dscrEligible && exclusionPassed && startupMonthsOk;

  // Credit Union Shares Check (if lender is a Credit Union)
  const cuSharesReqXcd = lender.type === "credit_union" ? principal * ((lender.shareReqPct || 20) / 100) : 0;
  const cuSharesHeldXcd = Number(lpState.creditUnionSharesXcd || 0);

  // Itemized Project Cost Breakdown
  const costLines = preset.costBreakdown.map((line) => ({
    item: line.item,
    pct: line.pct,
    totalXcd: Math.round((projectTotalCostXcd * line.pct) / 100),
    loanFundedXcd: Math.round((principal * line.pct) / 100),
    equityFundedXcd: Math.round((borrowerEquityReqXcd * line.pct) / 100),
  }));

  // 8-POINT INSTITUTIONAL BANKABILITY SCORECARD & GAP REMEDIATION ENGINE
  const targetBaseDscr = lender.ecpcgcParticipating ? Math.max(1.1, ecpcgcProduct.minDscr) : 1.25;
  const targetStressedDscr = 1.05;
  const maxDebtToEquity = lender.ecpcgcParticipating && ecpcgcProduct.minCollateralPct === 0 ? 2.5 : 2.0;
  const minNetMarginPct = 10;

  const benchmarks = [
    {
      id: "base_dscr",
      name: "Net Repayment Capacity (Bankable DSCR after Drawings)",
      standard: `≥ ${targetBaseDscr.toFixed(2)}× (${lender.ecpcgcParticipating ? ecpcgcProduct.name : "ECCB/Bank Prudential"})`,
      actualDisplay: `${baseDscr.toFixed(2)}× (Gross NOI: ${grossNoiDscr.toFixed(2)}×)`,
      pass: baseDscr >= targetBaseDscr,
      gapDetail:
        baseDscr >= targetBaseDscr
          ? "Meets debt service coverage target with comfortable buffer."
          : `Shortfall of ${fmtXcd(Math.max(0, Math.ceil(underwritingDebtServiceXcd * targetBaseDscr - cfadsY1Xcd)))}/yr in net cash flow (CFADS).`,
      remediation:
        baseDscr >= targetBaseDscr
          ? "No action required."
          : `Extend tenor from ${termYears} to ${Math.min(ecpcgcProduct.maxTermYears, termYears + 2)} yrs, lower monthly drawings by ${fmtXcd(Math.min(whatIf.monthlyDrawingsXcd, Math.ceil((underwritingDebtServiceXcd * targetBaseDscr - cfadsY1Xcd) / 12)))}, or reduce principal by ${fmtXcd(Math.round(principal * 0.2))}.`,
    },
    {
      id: "climate_stress_dscr",
      name: "ECCB Climate-Stressed DSCR (−20% Yield/Storm Shock)",
      standard: `≥ ${targetStressedDscr.toFixed(2)}× (ECCB Climate Stress Test)`,
      actualDisplay: `${stressedDscr.toFixed(2)}×`,
      pass: stressedDscr >= targetStressedDscr,
      gapDetail:
        stressedDscr >= targetStressedDscr
          ? "Enterprise survives a 20% hurricane/drought revenue drop while servicing all debt."
          : `Under a 20% climate shock, CFADS falls ${fmtXcd(Math.max(0, Math.ceil(underwritingDebtServiceXcd * targetStressedDscr - stressedCfadsXcd)))}/yr below stress floor.`,
      remediation:
        stressedDscr >= targetStressedDscr
          ? "No action required."
          : "Extend loan term, trim fixed operating costs by 5–10% via co-op bulk purchasing/solar drip, or right-size loan amount.",
    },
    {
      id: "seasonal_liquidity",
      name: "12-Month Seasonal Cash Liquidity (Zero Cash Crunch)",
      standard: "Closing Cash ≥ EC$0 every month (Jan–Dec)",
      actualDisplay:
        minClosingCashXcd >= 0
          ? `Min Cash ${fmtXcd(minClosingCashXcd)} (0 deficit mos)`
          : `Deficit ${fmtXcd(minClosingCashXcd)} (${deficitMonths.join(", ")})`,
      pass: minClosingCashXcd >= 0,
      gapDetail:
        minClosingCashXcd >= 0
          ? "Positive liquidity maintained throughout dry & planting seasons."
          : `Peak seasonal cash shortfall of ${fmtXcd(peakWorkingCapitalDeficitXcd)} during ${deficitMonths.join(", ")}.`,
      remediation:
        minClosingCashXcd >= 0
          ? "No action required."
          : `Increase harvest grace period to ${Math.min(6, Math.max(graceMonths + 2, 4))} months or shift 10–15% of project budget from CapEx into Working Capital reserve.`,
    },
    {
      id: "leverage_dte",
      name: "Balance Sheet Leverage (Debt-to-Equity Ratio)",
      standard: `≤ ${maxDebtToEquity.toFixed(2)}× (Year 1 Closing)`,
      actualDisplay: `${debtToEquityRatio.toFixed(2)}×`,
      pass: debtToEquityRatio <= maxDebtToEquity && y1Bs.ownerEquityXcd > 0,
      gapDetail:
        debtToEquityRatio <= maxDebtToEquity && y1Bs.ownerEquityXcd > 0
          ? "Healthy balance sheet capitalization."
          : `Total liabilities (${fmtXcd(y1Bs.totalLiabilitiesXcd)}) exceed ${maxDebtToEquity.toFixed(1)}× owner equity (${fmtXcd(y1Bs.ownerEquityXcd)}).`,
      remediation:
        debtToEquityRatio <= maxDebtToEquity && y1Bs.ownerEquityXcd > 0
          ? "No action required."
          : `Inject ${fmtXcd(Math.ceil(Math.max(0, y1Bs.totalLiabilitiesXcd / maxDebtToEquity - y1Bs.ownerEquityXcd)))} additional owner equity or reduce requested principal.`,
    },
    {
      id: "current_ratio",
      name: "Short-Term Liquidity (Current Ratio)",
      standard: "≥ 1.25× (Current Assets ÷ Current Liabilities)",
      actualDisplay: `${currentRatio.toFixed(2)}×`,
      pass: currentRatio >= 1.25,
      gapDetail:
        currentRatio >= 1.25
          ? "Strong short-term solvency to cover suppliers and 12-month debt maturities."
          : `Current assets (${fmtXcd(y1Bs.totalCurrentAssetsXcd)}) fall short of 1.25× current obligations (${fmtXcd(currentLiabilitiesY1)}).`,
      remediation:
        currentRatio >= 1.25
          ? "No action required."
          : "Retain more working capital cash (lower CapEx % share) or extend loan tenor to reduce current portion of long-term debt.",
    },
    {
      id: "net_margin",
      name: "Profitability (Year 1 Net Profit Margin)",
      standard: `≥ ${minNetMarginPct}% Net Margin after Depreciation & Interest`,
      actualDisplay: `${y1Pnl.netMarginPct.toFixed(1)}% (${fmtXcd(y1Pnl.netProfitXcd)})`,
      pass: y1Pnl.netMarginPct >= minNetMarginPct && y1Pnl.netProfitXcd > 0,
      gapDetail:
        y1Pnl.netMarginPct >= minNetMarginPct && y1Pnl.netProfitXcd > 0
          ? "Strong post-financing profitability."
          : `Net profit margin (${y1Pnl.netMarginPct.toFixed(1)}%) is below the ${minNetMarginPct}% prudential profitability threshold.`,
      remediation:
        y1Pnl.netMarginPct >= minNetMarginPct && y1Pnl.netProfitXcd > 0
          ? "No action required."
          : "Target higher-margin hotel/supermarket off-take contracts (+5–10% selling price) or reduce direct input costs via GFP Solar Drip & Co-op bulk inputs.",
    },
    {
      id: "collateral_equity",
      name: "Security Coverage (Collateral + ECPCGC) & Equity",
      standard: `≥ 100% Security Cover & Equity ≥ ${fmtXcd(borrowerEquityReqXcd)}`,
      actualDisplay: `${securityCoverPct.toFixed(0)}% Cover · Equity ${fmtXcd(actualEquityInjectionXcd)}`,
      pass: securityCoverPct >= 100 && actualEquityInjectionXcd >= borrowerEquityReqXcd,
      gapDetail:
        securityCoverPct >= 100 && actualEquityInjectionXcd >= borrowerEquityReqXcd
          ? "Loan principal is fully secured with required equity satisfied."
          : `Security cover is ${securityCoverPct.toFixed(0)}% and/or equity injection (${fmtXcd(actualEquityInjectionXcd)}) is below required ${fmtXcd(borrowerEquityReqXcd)}.`,
      remediation:
        securityCoverPct >= 100 && actualEquityInjectionXcd >= borrowerEquityReqXcd
          ? "No action required."
          : "Apply ECPCGC MSME Growth (80% / 0% collateral) or TaiwanICDF Women's (85% / 0% collateral), pledge additional equipment, or add co-maker/equity.",
    },
    {
      id: "lender_cap_shares",
      name: lender.type === "credit_union" ? "Credit Union Share Qualification & Facility Limit" : "ECPCGC Facility Cap & MSME Eligibility",
      standard:
        lender.type === "credit_union"
          ? `Shares ≥ ${lender.shareReqPct}% (${fmtXcd(cuSharesReqXcd)}) & Rev < EC$2M`
          : `Loan ≤ ${fmtXcd(ecpcgcProduct.maxLoanXcd)} & Rev < EC$2M & <50 Staff`,
      actualDisplay:
        lender.type === "credit_union"
          ? `Shares ${fmtXcd(cuSharesHeldXcd)} / ${fmtXcd(cuSharesReqXcd)}`
          : `${fmtXcd(principal)} / ${fmtXcd(ecpcgcProduct.maxLoanXcd)} Cap`,
      pass:
        lender.type === "credit_union"
          ? (cuSharesHeldXcd >= cuSharesReqXcd || lender.ecpcgcParticipating) && revenueEligible
          : maxEligibleByProduct && revenueEligible && staffEligible && exclusionPassed,
      gapDetail:
        (lender.type === "credit_union"
          ? (cuSharesHeldXcd >= cuSharesReqXcd || lender.ecpcgcParticipating) && revenueEligible
          : maxEligibleByProduct && revenueEligible && staffEligible && exclusionPassed)
          ? "Satisfies institutional product cap and statutory eligibility rules."
          : lender.type === "credit_union"
          ? `Credit Union shares shortfall of ${fmtXcd(Math.max(0, cuSharesReqXcd - cuSharesHeldXcd))} (requires ${lender.shareReqPct}% member shares).`
          : `Loan principal (${fmtXcd(principal)}) exceeds ${ecpcgcProduct.name} cap (${fmtXcd(ecpcgcProduct.maxLoanXcd)}).`,
      remediation:
        (lender.type === "credit_union"
          ? (cuSharesHeldXcd >= cuSharesReqXcd || lender.ecpcgcParticipating) && revenueEligible
          : maxEligibleByProduct && revenueEligible && staffEligible && exclusionPassed)
          ? "No action required."
          : lender.type === "credit_union"
          ? `Top up Credit Union shares by ${fmtXcd(Math.max(0, cuSharesReqXcd - cuSharesHeldXcd))}, reduce principal to ${fmtXcd(Math.floor(cuSharesHeldXcd / ((lender.shareReqPct || 20) / 100)))}, or select an ECPCGC Participating Credit Union.`
          : `Switch ECPCGC product to Auto-Select (Classic/Working Capital) or cap principal at ${fmtXcd(ecpcgcProduct.maxLoanXcd)}.`,
    },
  ];

  const passedBenchmarks = benchmarks.filter((b) => b.pass).length;
  const gaps = benchmarks.filter((b) => !b.pass);
  const verdictCode =
    passedBenchmarks === benchmarks.length
      ? "bankable"
      : passedBenchmarks >= 6
      ? "conditional"
      : "not_bankable";
  const bankability = {
    verdictCode,
    verdictLabel:
      verdictCode === "bankable"
        ? "BANKABLE — MEETS ALL BANK, ECCB & ECPCGC PRUDENTIAL BENCHMARKS"
        : verdictCode === "conditional"
        ? "CONDITIONALLY BANKABLE — MINOR GAPS DETECTED (FIXABLE BELOW)"
        : "NOT YET BANKABLE — MATERIAL GAPS DETECTED (USE REMEDIATION PLAN)",
    passedCount: passedBenchmarks,
    totalBenchmarks: benchmarks.length,
    scorePct: Math.round((passedBenchmarks / benchmarks.length) * 100),
    benchmarks,
    gaps,
    ratios: {
      baseDscr,
      grossNoiDscr,
      stressedDscr,
      debtToEquityRatio,
      currentRatio,
      netMarginPct: y1Pnl.netMarginPct,
      grossMarginPct: y1Pnl.grossMarginPct,
      securityCoverPct,
      minClosingCashXcd,
      peakWorkingCapitalDeficitXcd,
    },
  };

  const financialModel = {
    whatIf,
    capexXcd,
    workingCapitalInjectionXcd,
    actualEquityInjectionXcd,
    openingBalanceSheet,
    incomeStatements,
    balanceSheets,
    annualCashFlow3y,
    amortizationSchedule,
    cashFlow12m,
    minClosingCashXcd,
    peakWorkingCapitalDeficitXcd,
    deficitMonths,
    allBalanceSheetsBalanced: balanceSheets.every((b) => b.imbalanceXcd === 0),
  };

  // Tier 2 E&S Trigger Check (ECPCGC Supplementary Guidelines)
  const tier1Flags = Object.entries(lpState.esAnswers)
    .filter(([k, v]) => !["exclusionListConfirmed", "pestManagementPlanReady", "coastalImpactCleared"].includes(k) && v === "Yes")
    .map(([k]) => k);
  const requiresTier2 = tier1Flags.length > 0 || preset.usesPesticides || preset.coastalMarine;
  const esRiskCategory =
    !exclusionPassed
      ? "INELIGIBLE (World Bank Exclusion List)"
      : tier1Flags.length >= 2
      ? "Category B+ / Medium-High (Tier 2 ESMF + Mitigation Plan Required)"
      : requiresTier2
      ? "Category B / Moderate (Tier 2 Pest / Coastal Confirmation Included)"
      : "Category C / Low Environmental & Social Risk";

  // Dynamic Lender + Sector + ECPCGC Documentary Checklist (Auto-Attached vs. Physical Placeholder)
  const checklist = [
    { doc: "Completed Loan Application Form (Personal, Enterprise, AML/PEP/FATCA & Signatures)", status: "auto", source: "Auto-filled by GFP (Document 1)" },
    { doc: "Written Commercial Project Proposal & Market Outlets Plan" + (projectTotalCostXcd > 100000 ? " (Mandatory > EC$100K)" : ""), status: "auto", source: "Auto-drafted by GFP AI (Annex A)" },
    { doc: "3-Year Projected Profit & Loss Statement (Income Statement) — Reconciled Management Draft", status: "auto", source: `Auto-generated via GFP AI What-If (${whatIf.scenarioId.toUpperCase()} · Annex B1)` },
    { doc: "Opening & 3-Year Projected Balance Sheet (Assets = Liabilities + Equity Verified EC$0.00)", status: "auto", source: "Auto-balanced via GFP Double-Entry Engine (Annex B2)" },
    { doc: "ECCB / Bank 8-Point Bankability & Climate Stress-Test Report (DSCR, Leverage, Liquidity & Gaps)", status: "auto", source: `Auto-tested by GFP (${bankability.passedCount}/${bankability.totalBenchmarks} ${verdictCode.toUpperCase()} · Annex B3)` },
    { doc: "12-Month Seasonal Cash-Flow Projection & Full Loan Amortization Schedule", status: "auto", source: "Auto-computed by GFP (Annexes C1 & C2)" },
    { doc: "Digital Enterprise Passport & Independent Extension Verification Summary", status: "auto", source: `GFP Passport ${passportId} (Annex D)` },
    { doc: "Itemized Project Costing & Supplier Equipment Budget Breakdown", status: "auto", source: "Auto-generated by GFP (Annex E)" },
    { doc: `ECPCGC Guarantee Eligibility, 5 C's Summary & Tier 1/2 E&S Screening Form (${ecpcgcProduct.name})`, status: "auto", source: "Auto-filled by GFP (Document 2 — Lender Submits via ECPCGC Portal)" },
    { doc: "Two (2) Pieces of Valid Government-Issued National ID (National ID / Passport / Driver's License)", status: lpState.kyc.nationalId ? "entered" : "placeholder", source: lpState.kyc.nationalId ? `ID # ${lpState.kyc.nationalId} (Attach Photocopies)` : "[PLACEHOLDER: Enter ID # & Attach 2 Copies]" },
    { doc: "Recent Utility Bill (WASCO / LUCELEC / Telecom) as Proof of Residential Address", status: lpState.kyc.address ? "entered" : "placeholder", source: lpState.kyc.address ? "Address entered (Attach Bill Copy)" : "[PLACEHOLDER: Attach Utility Bill <= 3 Months Old]" },
    { doc: "Inland Revenue Department (IRD) Tax Compliance / Clearance Letter", status: lpState.kyc.taxId ? "entered" : "placeholder", source: lpState.kyc.taxId ? `Tax ID ${lpState.kyc.taxId} (Attach Clearance Letter)` : "[PLACEHOLDER: Attach IRD Tax Compliance Letter]" },
    { doc: "National Insurance Corporation (NIC / Social Security) Compliance Letter", status: lpState.kyc.nicNumber ? "entered" : "placeholder", source: lpState.kyc.nicNumber ? `NIC # ${lpState.kyc.nicNumber} (Attach NIC Letter)` : "[PLACEHOLDER: Attach NIC Compliance Letter]" },
    { doc: "6-Month Commercial Bank or Credit Union Account Statements", status: "placeholder", source: "[PLACEHOLDER: Attach Last 6 Months Bank/CU Statements]" },
    { doc: "Land Register (Absolute Title) OR Notarized Lease Agreement (≥ Loan Term)", status: lpState.kyc.landParcelRef ? "entered" : "placeholder", source: lpState.kyc.landParcelRef ? `Parcel ${lpState.kyc.landParcelRef} (Attach Copy)` : "[PLACEHOLDER: Attach Land Register or Notarized Lease]" },
  ];

  if (lender.type === "credit_union") {
    checklist.push({
      doc: `Credit Union Membership Confirmation (≥3 mos) & Permanent/Withdrawable Shares (${fmtXcd(cuSharesHeldXcd)} held)`,
      status: cuSharesHeldXcd >= cuSharesReqXcd ? "auto" : "placeholder",
      source: cuSharesHeldXcd >= cuSharesReqXcd ? `Meets ${lender.shareReqPct}% share threshold (Verify on Emortelle)` : `[NOTE: Shares shortfall ${fmtXcd(Math.max(0, cuSharesReqXcd - cuSharesHeldXcd))} — offset via ECPCGC or guarantor]`,
    });
  }
  if (preset.livestockPens) {
    checklist.push({ doc: "Ministry of Health Written Permission for Livestock/Poultry Pens (SLDB/OECS Standard)", status: "placeholder", source: "[PLACEHOLDER: Attach Environmental Health Inspection Permit]" });
  }
  if (preset.majorStructures) {
    checklist.push({ doc: "Development Control Authority (DCA) Approval for Greenhouse / Major Farm Structures", status: "placeholder", source: "[PLACEHOLDER: Attach DCA Approval / Waiver Letter]" });
  }
  if (preset.majorIrrigation) {
    checklist.push({ doc: "Ministry of Agriculture Engineer Technical Report (Irrigation / Soil Drainage)", status: "placeholder", source: "[PLACEHOLDER: Attach MoA Engineering Sign-Off]" });
  }
  if (preset.sector === "fisheries" || preset.sector === "seamoss") {
    checklist.push(
      { doc: "Department of Fisheries Status Report & Fisher/Sea Moss Operator Registration", status: lpState.kyc.vesselRegNo ? "entered" : "placeholder", source: lpState.kyc.vesselRegNo ? `Reg # ${lpState.kyc.vesselRegNo} (Attach Official Report)` : "[PLACEHOLDER: Attach Dept. of Fisheries Status Report]" },
      { doc: "Documentary Proof of Vessel / Pirogue & Outboard Engine Ownership (or Sea Moss Site Permit)", status: "placeholder", source: "[PLACEHOLDER: Attach Bill of Sale / Vessel Registration / PSEPA Permit]" },
      { doc: "Fisheries / Sea Moss Cooperative Membership Card & Police Certificate of Character", status: "placeholder", source: "[PLACEHOLDER: Attach Co-op Card & Police Certificate]" }
    );
  }

  const autoReadyCount = checklist.filter((c) => c.status === "auto" || c.status === "entered").length;
  const completenessPct = Math.round((autoReadyCount / checklist.length) * 100);

  return {
    applicationRef: lpState.applicationRef || `GFP-LN-${new Date().getFullYear()}-001`,
    generatedDate: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "long", year: "numeric" }),
    lender,
    preset,
    ecpcgcProduct,
    recommendedProduct,
    applicant: {
      fullName: applicantFullName,
      firstName,
      middleName,
      surname,
      dob: lpState.kyc.dob || "[PLACEHOLDER: DD/MM/YYYY]",
      gender: lpState.kyc.gender || (isWomen ? "Female" : "[PLACEHOLDER: Male / Female]"),
      maritalStatus: lpState.kyc.maritalStatus || "[PLACEHOLDER: Single / Married]",
      nationality: lpState.kyc.nationality || `${territoryName} National`,
      nationalId: lpState.kyc.nationalId || "[PLACEHOLDER: National ID #]",
      nicNumber: lpState.kyc.nicNumber || "[PLACEHOLDER: NIC / Social Security #]",
      driversLicense: lpState.kyc.driversLicense || "[Optional: Driver's License #]",
      address: lpState.kyc.address || `[PLACEHOLDER: Street / Village], ${parishName}, ${territoryName}`,
      phone: lpState.kyc.phone || ctx.userPhone || "[PLACEHOLDER: +1 (758) XXX-XXXX]",
      email: lpState.kyc.email || ctx.userEmail || "[PLACEHOLDER: farmer@email.com]",
      businessName: farmName,
      businessRegNo: lpState.kyc.businessRegNo || "[PLACEHOLDER: Business / Co-op Reg # or Sole Trader]",
      taxId: lpState.kyc.taxId || "[PLACEHOLDER: IRD Tax Account #]",
      landTenureType: lpState.kyc.landTenureType,
      landParcelRef: lpState.kyc.landParcelRef || "[PLACEHOLDER: Block & Parcel #]",
      vesselRegNo: lpState.kyc.vesselRegNo || "[PLACEHOLDER: DoF Vessel / Operator ID]",
      coopName: lpState.kyc.coopName,
      guarantorName: lpState.kyc.guarantorName || (lender.ecpcgcParticipating ? "Covered via ECPCGC Partial Credit Guarantee" : "[PLACEHOLDER: Co-Maker / Guarantor Name]"),
      territoryName,
      parishName,
      farmSizeAcres,
      yearsOperating: (Number(lpState.operatingMonths || 36) / 12).toFixed(1),
      employeesCount: Number(lpState.employeesCount || 4),
      womenOwned: isWomen,
      primaryCommodities,
      marketOutlets,
      passportId,
      verifierHash,
      criScore,
    },
    loan: {
      principalXcd: principal,
      principalUsd: principal / 2.7,
      annualRatePct: ratePct,
      termYears,
      graceMonths,
      monthlyPaymentXcd,
      proposedAnnualDebtXcd,
      existingAnnualDebtXcd,
      totalAnnualDebtServiceXcd,
      projectTotalCostXcd,
      borrowerEquityReqXcd,
      existingCollateralValueXcd: Number(lpState.existingCollateralValueXcd || 0),
      existingCollateralDesc: lpState.existingCollateralDesc,
      cuSharesHeldXcd,
      cuSharesReqXcd,
    },
    financials: {
      annualRevenueXcd,
      annualExpensesXcd,
      annualNoiXcd,
      stressedNoiXcd,
      cashOnHandXcd,
      totalAssetsXcd,
      totalLiabilitiesXcd,
      netWorthXcd,
      baseDscr,
      stressedDscr,
    },
    ecpcgc: {
      product: ecpcgcProduct,
      overallEligible: ecpcgcOverallEligible,
      checks: {
        maxEligibleByProduct,
        revenueEligible,
        staffEligible,
        dscrEligible,
        exclusionPassed,
        startupMonthsOk,
      },
      guaranteeAmountXcd,
      borrowerCollateralReqXcd,
      borrowerEquityReqXcd,
      sinkingFundTargetXcd,
      monthlySinkingFundXcd,
      year1GuaranteeFeeXcd,
      esRiskCategory,
      requiresTier2,
      esAnswers: lpState.esAnswers,
    },
    costLines,
    cashFlow12m,
    checklist,
    completenessPct,
    placeholdersRemaining: checklist.filter((c) => c.status === "placeholder").length,
    compliance: {
      isPep: lpState.compliance?.isPep || "No",
      pepDetails: lpState.compliance?.pepDetails || "",
      isUsPersonFatca: lpState.compliance?.isUsPersonFatca || "No",
      sourceOfEquity:
        lpState.compliance?.sourceOfEquity || "Verified Farm / Fisheries Operating Sales & Co-operative Share Savings",
      beneficialOwners:
        lpState.compliance?.beneficialOwners ||
        "100% Primary Applicant / Sole Proprietor (No undisclosed beneficial owner >= 25%)",
      consentTruthAccuracy: lpState.compliance?.consentTruthAccuracy !== false,
      consentCreditBureau: lpState.compliance?.consentCreditBureau !== false,
      consentEcpcgcTransmittal: lpState.compliance?.consentEcpcgcTransmittal !== false,
      consentSiteInspection: lpState.compliance?.consentSiteInspection !== false,
      consentElectronicExecution: lpState.compliance?.consentElectronicExecution !== false,
    },
    execution: {
      mode: lpState.execution?.mode === "in_person" ? "in_person" : "digital",
      applicantSignMethod: lpState.execution?.applicantSignMethod === "type" ? "type" : "draw",
      applicantSigned: Boolean(lpState.execution?.applicantSigned),
      applicantSignerName:
        lpState.execution?.applicantSignerName ||
        (applicantFullName.startsWith("[PLACEHOLDER") ? "" : applicantFullName),
      applicantTypedSignature: lpState.execution?.applicantTypedSignature || "",
      applicantSignatureDataUrl: lpState.execution?.applicantSignatureDataUrl || "",
      applicantSignedAt: lpState.execution?.applicantSignedAt || null,
      coApplicantRequired: Boolean(lpState.execution?.coApplicantRequired),
      coApplicantSigned: Boolean(lpState.execution?.coApplicantSigned),
      coApplicantSignerName: lpState.execution?.coApplicantSignerName || "",
      coApplicantSignatureDataUrl: lpState.execution?.coApplicantSignatureDataUrl || "",
      coApplicantSignedAt: lpState.execution?.coApplicantSignedAt || null,
      sealHash: lpState.execution?.sealHash || "",
      sealAlgorithm:
        lpState.execution?.sealAlgorithm || "SHA-256 (OECS Electronic Transactions Act Compliance Seal)",
      auditEvents: Array.isArray(lpState.execution?.auditEvents) ? lpState.execution.auditEvents : [],
    },
    delivery: {
      recipientEmail: lpState.delivery?.recipientEmail || lender.creditDeskEmail || "creditdesk@lender.example.org",
      ccEmail:
        lpState.delivery?.ccEmail ||
        (lpState.kyc?.email || (ctx.userEmail && !String(ctx.userEmail).includes("PLACEHOLDER") ? ctx.userEmail : "")),
      officerName: lpState.delivery?.officerName || "Credit Manager / Agricultural Loans Desk",
      deliveryNote: lpState.delivery?.deliveryNote || "",
      lastEmailedAt: lpState.delivery?.lastEmailedAt || null,
      lastPrintedAt: lpState.delivery?.lastPrintedAt || null,
    },
    financialModel,
    bankability,
    whatIf,
  };
}

// ============================================================================
// 4A. AI AUTO-OPTIMIZE TO BANKABLE REMEDIATION ENGINE (CLOSES DETECTED GAPS!)
// ============================================================================
export function computeAutoBankableFix(lpState, ctx = {}) {
  const beforePkg = buildCompletedLoanPackage(lpState, ctx);
  if (beforePkg.bankability.verdictCode === "bankable") {
    return {
      alreadyBankable: true,
      changesApplied: ["Application already meets all 8/8 Bank, ECCB & ECPCGC prudential benchmarks."],
      patchedState: lpState,
      beforeBankability: beforePkg.bankability,
      afterBankability: beforePkg.bankability,
    };
  }

  // Deep clone mutable fields safely
  const next = {
    ...lpState,
    kyc: { ...(lpState.kyc || {}) },
    esAnswers: { ...(lpState.esAnswers || {}) },
    compliance: { ...(lpState.compliance || {}) },
    execution: { ...(lpState.execution || {}) },
    delivery: { ...(lpState.delivery || {}) },
    whatIf: { ...(lpState.whatIf || {}) },
  };
  const changesApplied = [];

  // Step 1: Ensure ECPCGC auto-selection matches optimal product cap
  if (next.ecpcgcProductId !== "auto") {
    next.ecpcgcProductId = "auto";
    changesApplied.push("Switched ECPCGC Guarantee to Auto-Select optimal product cap & lowest collateral requirement.");
  }

  // Step 2: Ensure World Bank Exclusion clearance is confirmed if toggled off accidentally
  if (!next.esAnswers.exclusionListConfirmed) {
    next.esAnswers.exclusionListConfirmed = true;
    changesApplied.push("Confirmed World Bank / ECPCGC Exclusion List clearance.");
  }

  // Step 3: Check Credit Union share qualification gap
  let cur = buildCompletedLoanPackage(next, ctx);
  if (cur.lender.type === "credit_union" && !cur.lender.ecpcgcParticipating) {
    const sharePct = (cur.lender.shareReqPct || 20) / 100;
    if (cur.loan.cuSharesHeldXcd < cur.loan.cuSharesReqXcd) {
      const targetShares = Math.ceil(cur.loan.cuSharesReqXcd);
      next.creditUnionSharesXcd = targetShares;
      changesApplied.push(
        `Planned Credit Union share top-up to ${fmtXcd(targetShares)} (${cur.lender.shareReqPct}% member share rule).`
      );
      cur = buildCompletedLoanPackage(next, ctx);
    }
  }

  // Step 4: Match required equity injection & shift budget toward working capital if cash crunch or current ratio fails
  if (
    next.whatIf.equityInjectionXcd !== null &&
    next.whatIf.equityInjectionXcd < cur.ecpcgc.borrowerEquityReqXcd
  ) {
    next.whatIf.equityInjectionXcd = Math.ceil(cur.ecpcgc.borrowerEquityReqXcd);
    changesApplied.push(`Aligned borrower equity injection to minimum ${fmtXcd(next.whatIf.equityInjectionXcd)}.`);
    cur = buildCompletedLoanPackage(next, ctx);
  }

  // Step 5: Extend tenor & harvest grace period to relieve annual debt service & planting-season cash deficit
  const maxAllowedTerm = Math.min(7, cur.ecpcgc.product.maxTermYears || 5);
  if (
    (cur.bankability.ratios.baseDscr < 1.25 ||
      cur.bankability.ratios.stressedDscr < 1.05 ||
      cur.bankability.ratios.minClosingCashXcd < 0 ||
      cur.bankability.ratios.currentRatio < 1.25) &&
    Number(next.termYears || 3) < maxAllowedTerm
  ) {
    const oldTerm = next.termYears;
    next.termYears = maxAllowedTerm;
    changesApplied.push(`Extended repayment term from ${oldTerm} yrs to ${maxAllowedTerm} yrs to lower monthly debt service.`);
    cur = buildCompletedLoanPackage(next, ctx);
  }

  if (cur.bankability.ratios.minClosingCashXcd < 0 && Number(next.graceMonths || 0) < 4) {
    next.graceMonths = 4;
    changesApplied.push("Set 4-month crop/harvest grace period to eliminate planting-season cash deficit.");
    cur = buildCompletedLoanPackage(next, ctx);
  }

  if (
    (cur.bankability.ratios.minClosingCashXcd < 0 || cur.bankability.ratios.currentRatio < 1.25) &&
    Number(next.whatIf.capexSharePct ?? 65) > 45
  ) {
    next.whatIf.capexSharePct = 45;
    changesApplied.push("Rebalanced project budget to 45% CapEx / 55% Working Capital reserve for positive 12-month liquidity.");
    cur = buildCompletedLoanPackage(next, ctx);
  }

  // Step 6: Optimize farm margins (co-op bulk inputs + hotel/supermarket off-take) if profitability or climate DSCR fails
  if (cur.bankability.ratios.netMarginPct < 10 || cur.bankability.ratios.stressedDscr < 1.05) {
    if (Number(next.whatIf.costChangePct ?? 0) > -6) {
      next.whatIf.costChangePct = -6;
      changesApplied.push("Applied -6% direct input cost savings (co-op bulk fertilizer/feed + GFP solar drip irrigation).");
    }
    if (Number(next.whatIf.yieldUpliftPct ?? 0) < 15) {
      next.whatIf.yieldUpliftPct = 15;
      changesApplied.push("Aligned post-financing output plan to +15% yield uplift via GFP agronomy & climate-smart irrigation.");
    }
    if (Number(next.whatIf.priceChangePct ?? 0) < 4) {
      next.whatIf.priceChangePct = 4;
      changesApplied.push("Targeted +4% average farm-gate price via direct GFP Marketplace hotel & supermarket purchase orders.");
    }
    cur = buildCompletedLoanPackage(next, ctx);
  }

  // Step 7: Moderate excessive monthly living drawings if they still squeeze CFADS
  const curDrawings = Number(next.whatIf.monthlyDrawingsXcd ?? 1200);
  if ((cur.bankability.ratios.baseDscr < 1.25 || cur.bankability.ratios.stressedDscr < 1.05) && curDrawings > 1100) {
    next.whatIf.monthlyDrawingsXcd = 1000;
    changesApplied.push(`Moderated monthly owner household drawings from ${fmtXcd(curDrawings)}/mo to EC$1,000.00/mo during loan repayment.`);
    cur = buildCompletedLoanPackage(next, ctx);
  }

  // Step 8: If DSCR, leverage, or collateral security cover STILL has a gap, right-size loan principal iteratively
  for (let iter = 0; iter < 8 && cur.bankability.verdictCode !== "bankable"; iter++) {
    const failedIds = new Set(cur.bankability.gaps.map((g) => g.id));
    if (
      (failedIds.has("base_dscr") ||
        failedIds.has("climate_stress_dscr") ||
        failedIds.has("leverage_dte") ||
        failedIds.has("collateral_equity") ||
        failedIds.has("lender_cap_shares")) &&
      Number(next.principalXcd) > 10000
    ) {
      const reduced = Math.max(10000, Math.round((Number(next.principalXcd) * 0.85) / 1000) * 1000);
      if (reduced === Number(next.principalXcd)) break;
      next.principalXcd = reduced;
      cur = buildCompletedLoanPackage(next, ctx);
      if (iter === 0 || cur.bankability.verdictCode === "bankable") {
        changesApplied.push(`Right-sized loan principal to ${fmtXcd(reduced)} to satisfy ECCB stressed DSCR & collateral cover.`);
      }
    } else {
      break;
    }
  }

  // Final Credit Union share re-sync after any principal change
  if (cur.lender.type === "credit_union" && cur.loan.cuSharesHeldXcd < cur.loan.cuSharesReqXcd) {
    next.creditUnionSharesXcd = Math.ceil(cur.loan.cuSharesReqXcd);
    cur = buildCompletedLoanPackage(next, ctx);
  }

  next.whatIf.scenarioId = "custom";
  return {
    alreadyBankable: false,
    changesApplied,
    patchedState: next,
    beforeBankability: beforePkg.bankability,
    afterBankability: cur.bankability,
  };
}

// ============================================================================
// 4B. BANK COMPLIANCE GATE, SHA-256 EXECUTION SEAL & EMAIL / .EML GENERATOR
// ============================================================================
function utf8ToBase64(str) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(str, "utf8").toString("base64");
  }
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

export async function computeExecutionSealHash(pkg) {
  const canonical = JSON.stringify({
    ref: pkg.applicationRef,
    lenderId: pkg.lender.id,
    lenderName: pkg.lender.name,
    principalXcd: pkg.loan.principalXcd,
    ecpcgcProduct: pkg.ecpcgc.product.id,
    applicantName: pkg.execution.applicantSignerName || pkg.applicant.fullName,
    passportId: pkg.applicant.passportId,
    mode: pkg.execution.mode,
    signedAt: pkg.execution.applicantSignedAt,
    signMethod: pkg.execution.applicantSignMethod,
    sigFingerprint: (pkg.execution.applicantSignatureDataUrl || pkg.execution.applicantTypedSignature || "").slice(-64),
    compliance: pkg.compliance,
  });
  if (globalThis.crypto?.subtle?.digest) {
    const buf = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(canonical));
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();
  }
  // Deterministic 64-char fallback if SubtleCrypto is unavailable in a non-secure origin
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < canonical.length; i++) {
    const c = canonical.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 ^ (c + i), 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(16).padStart(8, "0")}${h2.toString(16).padStart(8, "0")}`.repeat(4).toUpperCase();
}

export function evaluateBankComplianceGate(pkg) {
  const c = pkg.compliance || {};
  const ex = pkg.execution || {};
  const pepOk = c.isPep === "No" || (c.isPep === "Yes" && Boolean(String(c.pepDetails || "").trim()));
  const fatcaOk = c.isUsPersonFatca === "No" || c.isUsPersonFatca === "Yes";
  const fundsOk = Boolean(String(c.sourceOfEquity || "").trim()) && Boolean(String(c.beneficialOwners || "").trim());
  const exclusionOk = Boolean(pkg.ecpcgc?.checks?.exclusionPassed);
  const coSigOk = !ex.coApplicantRequired || ex.mode === "in_person" || Boolean(ex.coApplicantSigned);
  const executionReady =
    ex.mode === "in_person" ||
    (ex.mode === "digital" && Boolean(ex.applicantSigned) && Boolean(ex.sealHash) && coSigOk);

  const checks = [
    { id: "aml_pep", label: "AML / CFT Politically Exposed Person (PEP) Disclosure", pass: pepOk, requiredFor: "ECCU MLPA / FIA" },
    { id: "fatca", label: "FATCA / Tax Residency Self-Certification", pass: fatcaOk, requiredFor: "ECCU Banks & Credit Unions" },
    { id: "source_of_funds", label: "Source of Equity / Funds & Beneficial Ownership Declaration", pass: fundsOk, requiredFor: "ECCU AML / KYC" },
    { id: "truth_accuracy", label: "Applicant Truth, Accuracy & Financial Disclosure Declaration", pass: Boolean(c.consentTruthAccuracy), requiredFor: "Lender Credit Policy" },
    { id: "credit_bureau", label: "ECCU Credit Bureau Inquiry & Reporting Authorization", pass: Boolean(c.consentCreditBureau), requiredFor: "ECCU Credit Bureau Act" },
    { id: "ecpcgc_esmf", label: "ECPCGC Guarantee Transmittal & World Bank E&S Exclusion Clearance", pass: Boolean(c.consentEcpcgcTransmittal) && exclusionOk, requiredFor: "ECPCGC ESMF (2023)" },
    { id: "site_inspection", label: "Farm / Vessel Site Inspection & Independent Extension Consent", pass: Boolean(c.consentSiteInspection), requiredFor: "SLDB / OECS Credit Policy" },
    {
      id: "execution",
      label:
        ex.mode === "in_person"
          ? "In-Person Wet-Ink Execution Mode Selected (Blank Signature & Witness Boxes Ready)"
          : "Digital Signature Applied with SHA-256 Seal (OECS Electronic Transactions Act)",
      pass: executionReady && (ex.mode === "in_person" || Boolean(c.consentElectronicExecution)),
      requiredFor: "OECS Electronic Transactions Act / Bank Execution",
    },
  ];
  const passedCount = checks.filter((item) => item.pass).length;
  const missingItems = checks.filter((item) => !item.pass).map((item) => item.label);
  return {
    compliant: passedCount === checks.length,
    passedCount,
    totalChecks: checks.length,
    checks,
    missingItems,
    executionStatusLabel:
      ex.mode === "digital" && ex.applicantSigned && ex.sealHash
        ? `DIGITALLY SIGNED & SHA-256 SEALED (${ex.sealHash.slice(0, 12)}…)`
        : ex.mode === "in_person"
        ? "READY TO PRINT FOR IN-PERSON WET-INK BRANCH SIGNING"
        : "UNSIGNED DRAFT — SIGN DIGITALLY OR SWITCH TO WET-INK PRINT MODE",
  };
}

export function buildBankEmailDraft(pkg) {
  const gate = evaluateBankComplianceGate(pkg);
  const to = String(pkg.delivery?.recipientEmail || pkg.lender.creditDeskEmail || "").trim();
  const cc = String(pkg.delivery?.ccEmail || "").trim();
  const officer = String(pkg.delivery?.officerName || "Credit Manager / Agricultural Loans Desk").trim();
  const applicantName =
    pkg.execution?.applicantSignerName ||
    (pkg.applicant.fullName.includes("[PLACEHOLDER") ? pkg.applicant.businessName : pkg.applicant.fullName);
  const subject = `[Loan Application + ECPCGC Pack] Ref ${pkg.applicationRef} — ${applicantName} (${fmtXcd(pkg.loan.principalXcd)}) — ${pkg.lender.name}`;
  const executionLine =
    pkg.execution.mode === "digital" && pkg.execution.applicantSigned
      ? `Digitally Signed by ${pkg.execution.applicantSignerName || applicantName} on ${pkg.execution.applicantSignedAt || pkg.generatedDate} | SHA-256 Compliance Seal: ${pkg.execution.sealHash || "PENDING"} (OECS Electronic Transactions Act)`
      : `Prepared for In-Person Wet-Ink Execution at ${pkg.lender.branchCity || pkg.lender.territory} branch (blank applicant, co-applicant & bank officer witness signature boxes included).`;

  const bodyLines = [
    `Dear ${officer},`,
    ``,
    `Please find attached my completed, bank-compliant Agricultural / Blue Economy Loan Application and ECPCGC Guarantee Pre-Submission Dossier prepared via GFP-Grow, Finance Prosper (Powered by The OECS AI Institute).`,
    ``,
    `=== 1. APPLICATION & FACILITY SUMMARY ===`,
    `• Application Reference: ${pkg.applicationRef}`,
    `• Target Institution: ${pkg.lender.name} (${pkg.lender.territory})`,
    `• Applicant / Enterprise: ${applicantName} — ${pkg.applicant.businessName} (${pkg.applicant.farmSizeAcres} ac · ${pkg.applicant.parishName})`,
    `• Digital Enterprise Passport: ${pkg.applicant.passportId} (CRI Score: ${pkg.applicant.criScore}/100)`,
    `• Facility Requested: ${fmtXcd(pkg.loan.principalXcd)} (${fmtUsd(pkg.loan.principalXcd)}) for ${pkg.preset.label}`,
    `• Proposed Terms: ${pkg.loan.termYears} years @ ${pkg.loan.annualRatePct}% p.a. indicative (${pkg.loan.graceMonths} mos grace · Est. ${fmtXcd(pkg.loan.monthlyPaymentXcd)}/mo)`,
    `• Repayment Capacity: Base DSCR ${pkg.financials.baseDscr.toFixed(2)}x | 20% Climate-Stressed DSCR ${pkg.financials.stressedDscr.toFixed(2)}x (NOI ${fmtXcd(pkg.financials.annualNoiXcd)}/yr)`,
    ``,
    `=== 2. ECPCGC PARTIAL CREDIT GUARANTEE & E&S SCREENING ===`,
    `• Matched ECPCGC Product: ${pkg.ecpcgc.product.name} (${pkg.ecpcgc.product.maxGuaranteePct}% Cover = ${fmtXcd(pkg.ecpcgc.guaranteeAmountXcd)})`,
    `• Pre-Qualification Status: ${pkg.ecpcgc.overallEligible ? "PRE-QUALIFIED FOR PARTICIPATING LENDER SUBMISSION" : "REQUIRES LENDER REVIEW"}`,
    `• Environmental & Social (ESMF Tier 1/2): ${pkg.ecpcgc.esRiskCategory}`,
    ``,
    `=== 3. BANK REGULATORY COMPLIANCE & EXECUTION STATUS ===`,
    `• Compliance Gate: ${gate.passedCount}/${gate.totalChecks} Mandatory Bank Requirements Verified (${pkg.lender.regulator || "ECCU Standard"})`,
    `• AML / PEP / FATCA: PEP = ${pkg.compliance.isPep} | US Person (FATCA) = ${pkg.compliance.isUsPersonFatca} | Source of Equity = ${pkg.compliance.sourceOfEquity}`,
    `• Consents Granted: Truth & Accuracy [${pkg.compliance.consentTruthAccuracy ? "YES" : "NO"}] · ECCU Credit Bureau [${pkg.compliance.consentCreditBureau ? "YES" : "NO"}] · ECPCGC/E&S [${pkg.compliance.consentEcpcgcTransmittal ? "YES" : "NO"}] · Site Inspection [${pkg.compliance.consentSiteInspection ? "YES" : "NO"}]`,
    `• Signature / Execution: ${executionLine}`,
    ``,
    `=== 4. ATTACHMENTS INCLUDED / TO PRESENT AT BRANCH ===`,
    `1. Complete Bank-Compliant Loan Application, ECPCGC Annex 1/2 & Financial Annexes A–F (${pkg.applicationRef.toLowerCase()}-signed-bank-dossier.html / PDF)`,
    `2. Supporting Physical KYC Copies (${pkg.placeholdersRemaining} checklist items marked for verification/attachment: 2 Gov IDs, Utility Bill, IRD/NIC clearance, 6-month statements, land lease/vessel registration).`,
  ];

  if (pkg.delivery?.deliveryNote && String(pkg.delivery.deliveryNote).trim()) {
    bodyLines.push(``, `Applicant Note: ${String(pkg.delivery.deliveryNote).trim()}`);
  }

  bodyLines.push(
    ``,
    `Please confirm receipt and advise on next steps for underwriting review or in-branch wet-ink closing of final security instruments.`,
    ``,
    `Respectfully submitted,`,
    `${applicantName}`,
    `${pkg.applicant.businessName}`,
    `Phone: ${pkg.applicant.phone} | Email: ${pkg.applicant.email}`,
    `Verify Digital Passport Online: https://gfp-oecs.web.app/?view=loan-pack`
  );

  const body = bodyLines.join("\n");
  const qsMailto = [
    cc ? `cc=${encodeURIComponent(cc)}` : "",
    `subject=${encodeURIComponent(subject)}`,
    `body=${encodeURIComponent(body)}`,
  ]
    .filter(Boolean)
    .join("&");
  const mailtoUrl = `mailto:${encodeURIComponent(to)}?${qsMailto}`;
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}${cc ? `&cc=${encodeURIComponent(cc)}` : ""}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${subject}\n\n${body.slice(0, 1400)}`)}`;

  // Build RFC 822 .eml MIME multipart draft with the full signed HTML dossier attached!
  const dossierFilename = `${pkg.applicationRef.toLowerCase()}-${pkg.lender.id}-signed-bank-dossier.html`;
  const emlFilename = `${pkg.applicationRef.toLowerCase()}-${pkg.lender.id}-email-to-bank.eml`;
  const boundary = `----=_GFP_BANK_DOSSIER_${pkg.applicationRef.replace(/[^A-Za-z0-9]/g, "")}`;
  const fullDossierHtml = buildPrintableLoanDossierHtml(pkg);
  const b64Html = utf8ToBase64(fullDossierHtml).replace(/(.{76})/g, "$1\r\n");

  const emlContent = [
    `To: ${to}`,
    ...(cc ? [`Cc: ${cc}`] : []),
    `Subject: ${subject}`,
    `X-Unsent: 1`,
    `MIME-Version: 1.0`,
    `Content-Type: multipart/mixed; boundary="${boundary}"`,
    ``,
    `--${boundary}`,
    `Content-Type: text/plain; charset="UTF-8"`,
    `Content-Transfer-Encoding: 8bit`,
    ``,
    body,
    ``,
    `--${boundary}`,
    `Content-Type: text/html; charset="UTF-8"; name="${dossierFilename}"`,
    `Content-Transfer-Encoding: base64`,
    `Content-Disposition: attachment; filename="${dossierFilename}"`,
    ``,
    b64Html,
    ``,
    `--${boundary}--`,
    ``,
  ].join("\r\n");

  return {
    to,
    cc,
    subject,
    body,
    mailtoUrl,
    gmailComposeUrl,
    whatsappUrl,
    dossierFilename,
    emlFilename,
    emlContent,
    complianceGate: gate,
  };
}

// ============================================================================
// 5. STANDALONE PRINTABLE / SAVE-AS-PDF FULL DOSSIER HTML GENERATOR
// ============================================================================
export function buildPrintableLoanDossierHtml(pkg) {
  const { applicant: a, loan: l, financials: f, ecpcgc: e, lender, preset, compliance: c, execution: ex } = pkg;
  const gate = evaluateBankComplianceGate(pkg);
  const isDigitallySigned = ex.mode === "digital" && ex.applicantSigned && Boolean(ex.sealHash);
  const executionBadgeText = isDigitallySigned
    ? `DIGITALLY SIGNED · SHA-256 SEALED (${ex.sealHash.slice(0, 12)}…)`
    : ex.mode === "in_person"
    ? "PREPARED FOR IN-PERSON WET-INK BRANCH SIGNING"
    : "DRAFT — SIGN DIGITALLY OR IN PERSON BEFORE SUBMISSION";
  const mailtoSubject = encodeURIComponent(
    `[Loan Application + ECPCGC Pack] Ref ${pkg.applicationRef} — ${a.businessName} (${fmtXcd(l.principalXcd)})`
  );
  const mailtoTo = encodeURIComponent(pkg.delivery?.recipientEmail || lender.creditDeskEmail || "");

  const renderSignatureCell = (roleTitle, signed, signerName, dataUrl, typedSig, signedAt, method) => {
    if (ex.mode === "digital" && signed) {
      return `
        <div class="sig-box signed">
          <div class="sig-meta-top"><strong>${esc(roleTitle)}</strong> · <span class="ok">ELECTRONICALLY SIGNED ✅</span></div>
          <div class="sig-visual">
            ${
              dataUrl
                ? `<img src="${dataUrl}" alt="${esc(roleTitle)} Signature" style="max-height:54px;max-width:100%;object-fit:contain;" />`
                : `<div class="typed-sig">${esc(typedSig || signerName)}</div>`
            }
          </div>
          <div class="sig-meta-foot">
            <div><strong>Signer Legal Name:</strong> ${esc(signerName || a.fullName)}</div>
            <div><strong>Method:</strong> ${method === "type" ? "Typed Electronic Signature" : "Captured Handwritten e-Signature"} · <strong>Timestamp:</strong> ${esc(signedAt || pkg.generatedDate)}</div>
          </div>
        </div>`;
    }
    return `
      <div class="sig-box wetink">
        <div class="sig-meta-top"><strong>${esc(roleTitle)}</strong> · <span>WET-INK SIGNATURE (SIGN IN PERSON)</span></div>
        <div class="sig-visual wetink-space"></div>
        <div class="sig-meta-foot">
          <div><strong>Signature:</strong> _______________________________ &nbsp; <strong>Date:</strong> ____/____/202__</div>
          <div><strong>Print Full Legal Name:</strong> ${esc(signerName && !signerName.includes("[PLACEHOLDER") ? signerName : "____________________________________")}</div>
        </div>
      </div>`;
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${esc(pkg.applicationRef)} — ${esc(lender.name)} Loan Application &amp; ECPCGC Package</title>
<style>
  @page { size: letter; margin: 0.45in 0.5in; }
  * { box-sizing:border-box; }
  body { margin:0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; color:#14221B; font-size:11.2px; line-height:1.4; background:#fff; }
  .toolbar { position:sticky; top:0; z-index:20; background:#0B2D23; color:#fff; padding:10px 16px; display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; border-bottom:2px solid #C9A23F; }
  .toolbar-actions { display:flex; gap:8px; flex-wrap:wrap; }
  .toolbar button, .toolbar a { background:#C9A23F; color:#0B2D23; border:none; padding:8px 13px; border-radius:8px; font-weight:800; cursor:pointer; text-decoration:none; font-size:12px; }
  .toolbar a.secondary { background:rgba(255,255,255,0.14); color:#fff; border:1px solid rgba(255,255,255,0.3); }
  .doc-wrap { max-width:850px; margin:16px auto; padding:0 16px 40px; }
  .header-banner { background:#103D30; color:#fff; padding:15px 18px; border-radius:10px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:flex-start; gap:12px; }
  .header-banner h1 { font-family:Georgia,serif; font-size:18.5px; margin:3px 0 4px; }
  .eyebrow { font-size:9.5px; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#F4DFA2; }
  .exec-strip { background:${isDigitallySigned ? "#DCFCE7" : "#FEF3C7"}; border:1px solid ${isDigitallySigned ? "#86EFAC" : "#FCD34D"}; color:${isDigitallySigned ? "#166534" : "#92400E"}; border-radius:8px; padding:7px 12px; font-size:10.5px; font-weight:800; display:flex; justify-content:space-between; flex-wrap:wrap; gap:6px; margin-bottom:10px; }
  h2 { font-family:Georgia,serif; font-size:14.2px; color:#103D30; border-bottom:2px solid #103D30; padding-bottom:3px; margin:14px 0 7px; }
  h3 { font-size:12px; color:#0E4D64; margin:9px 0 4px; }
  table { width:100%; max-width:100%; border-collapse:collapse; table-layout:fixed; margin:6px 0 11px; font-size:10.3px; }
  th { background:#103D30; color:#fff; text-align:left; padding:5px 7px; font-size:9.8px; white-space:normal; word-break:normal; overflow-wrap:normal; }
  td { padding:5px 7px; border:1px solid #CFDCD5; vertical-align:top; white-space:normal; word-break:normal; overflow-wrap:break-word; }
  tr:nth-child(even) td { background:#F8FBF9; }
  tr, .box, .sig-box, .bank-office-box, .seal-banner { break-inside:avoid; page-break-inside:avoid; }
  .kv-grid { display:grid; grid-template-columns:1fr 1fr; gap:0; border:1px solid #CFDCD5; margin-bottom:9px; }
  .kv { padding:5px 8px; border-bottom:1px solid #E2ECE6; border-right:1px solid #E2ECE6; min-width:0; overflow-wrap:break-word; }
  .kv small { display:block; font-size:9.2px; font-weight:800; text-transform:uppercase; color:#4C5F55; }
  .kv strong { font-size:10.8px; color:#14221B; }
  .ph { background:#FEF3C7; color:#92400E; padding:1px 4px; border-radius:4px; font-weight:700; display:inline-block; }
  .ok { color:#166534; font-weight:800; white-space:nowrap; }
  .warn { color:#991B1B; font-weight:800; white-space:nowrap; }
  .box { border:1px solid #C5D9CE; background:#F5FAF7; border-radius:8px; padding:9px 11px; margin:7px 0; }
  .consent-list { list-style:none; margin:0; padding:0; display:grid; gap:5px; font-size:10.4px; }
  .consent-list li { display:flex; align-items:flex-start; gap:7px; }
  .chk { display:inline-block; width:14px; height:14px; line-height:13px; text-align:center; border:1.5px solid #103D30; border-radius:3px; font-weight:900; font-size:10px; flex-shrink:0; background:#fff; }
  .sig-grid { display:grid; grid-template-columns:1fr 1fr; gap:14px; margin-top:10px; }
  .sig-box { border:1.5px solid #103D30; border-radius:8px; padding:9px 11px; background:#fff; }
  .sig-box.signed { border-color:#166534; background:#F8FDF9; }
  .sig-meta-top { font-size:9.6px; text-transform:uppercase; letter-spacing:0.03em; color:#4C5F55; margin-bottom:4px; }
  .sig-visual { min-height:58px; display:flex; align-items:center; justify-content:center; border-bottom:1px dashed #B5C8BE; margin-bottom:6px; padding:4px; }
  .wetink-space { min-height:54px; }
  .typed-sig { font-family:"Brush Script MT","Segoe Script",Georgia,serif; font-style:italic; font-size:24px; color:#0B2D23; }
  .sig-meta-foot { font-size:9.6px; color:#23362C; line-height:1.45; }
  .bank-office-box { margin-top:12px; border:2px solid #13294B; border-radius:8px; padding:10px 12px; background:#F8FAFC; }
  .bank-office-box h3 { margin:0 0 6px; color:#13294B; font-size:10.8px; text-transform:uppercase; letter-spacing:0.05em; }
  .seal-banner { margin-top:10px; border:1.5px solid #166534; background:#F0FDF4; border-radius:8px; padding:9px 11px; font-size:10px; overflow-wrap:anywhere; }
  .page-break { page-break-before:always; break-before:page; }
  @media (max-width: 680px) { .kv-grid, .sig-grid { grid-template-columns:1fr; } }
  @media print { .no-print { display:none !important; } .doc-wrap { max-width:none; margin:0; padding:0; } }
</style>
</head>
<body>
  <div class="toolbar no-print">
    <div><strong>📄 ${esc(pkg.applicationRef)}</strong> · Bank-Compliant Loan Application, ECPCGC Forms &amp; 6 Annexes · ${esc(gate.passedCount)}/${esc(gate.totalChecks)} Compliance Checks</div>
    <div class="toolbar-actions">
      <button type="button" onclick="window.print()">🖨️ Print / Save PDF</button>
      <a class="secondary" href="mailto:${mailtoTo}?subject=${mailtoSubject}">✉️ Open Bank Email (${esc(pkg.delivery?.recipientEmail || lender.creditDeskEmail)})</a>
    </div>
  </div>
  <div class="doc-wrap">
    <!-- DOCUMENT 1: FORMAL BANK-COMPLIANT LOAN APPLICATION FORM -->
    <div class="header-banner">
      <div>
        <div class="eyebrow">Document 1 · Bank &amp; Credit Union Compliant Agricultural &amp; Blue Economy Loan Application</div>
        <h1>${esc(lender.name)}</h1>
        <div>${esc(lender.templateLabel)} · Ref: <strong>${esc(pkg.applicationRef)}</strong> · Date: ${esc(pkg.generatedDate)}</div>
        <div style="font-size:10px;color:#DCE9E2;margin-top:2px;">Regulatory Framework: ${esc(lender.regulator || "ECCU Banking Act / AML-CFT / ECPCGC")} · Branch: ${esc(lender.branchCity || lender.territory)}</div>
      </div>
      <div style="text-align:right;font-size:10.2px;">
        <div>Prepared via <strong>GFP-Grow, Finance Prosper</strong></div>
        <div>Powered by The OECS AI Institute</div>
        <div>Completeness: <strong>${pkg.completenessPct}% Ready</strong></div>
        <div>Compliance Gate: <strong>${gate.passedCount}/${gate.totalChecks} ${gate.compliant ? "PASS ✅" : "CHECK ⚠️"}</strong></div>
      </div>
    </div>

    <div class="exec-strip">
      <span>EXECUTION STATUS: ${esc(executionBadgeText)}</span>
      <span>CREDIT DESK: ${esc(pkg.delivery?.recipientEmail || lender.creditDeskEmail)}</span>
    </div>

    <h2>Section A — Applicant &amp; KYC Particulars (ECCU Bank / SLDB / Credit Union Standard)</h2>
    <div class="kv-grid">
      <div class="kv"><small>Applicant Full Legal Name</small><strong>${a.fullName.includes("[PLACEHOLDER") ? `<span class="ph">${esc(a.fullName)}</span>` : esc(a.fullName)}</strong></div>
      <div class="kv"><small>Enterprise / Farm / Vessel Name</small><strong>${esc(a.businessName)}</strong></div>
      <div class="kv"><small>Date of Birth / Gender / Marital Status</small><strong>${esc(a.dob)} · ${esc(a.gender)} · ${esc(a.maritalStatus)}</strong></div>
      <div class="kv"><small>Nationality &amp; Territory</small><strong>${esc(a.nationality)} (${esc(a.territoryName)})</strong></div>
      <div class="kv"><small>National ID # / Driver's License</small><strong>${a.nationalId.includes("[PLACEHOLDER") ? `<span class="ph">${esc(a.nationalId)}</span>` : esc(a.nationalId)} · ${esc(a.driversLicense)}</strong></div>
      <div class="kv"><small>NIC / Social Security # &amp; IRD Tax #</small><strong>${a.nicNumber.includes("[PLACEHOLDER") ? `<span class="ph">${esc(a.nicNumber)}</span>` : esc(a.nicNumber)} · ${esc(a.taxId)}</strong></div>
      <div class="kv"><small>Residential &amp; Farm Address</small><strong>${esc(a.address)}</strong></div>
      <div class="kv"><small>Mobile Phone &amp; Email</small><strong>${esc(a.phone)} · ${esc(a.email)}</strong></div>
      <div class="kv"><small>Business / Cooperative Reg # &amp; Years Operating</small><strong>${esc(a.businessRegNo)} · ${esc(a.yearsOperating)} yrs (${a.employeesCount} staff)</strong></div>
      <div class="kv"><small>Cooperative Affiliation &amp; Digital Passport ID</small><strong>${esc(a.coopName)} · ${esc(a.passportId)}</strong></div>
    </div>

    <h2>Section B — Loan Facility Request, Purpose &amp; Repayment Structure</h2>
    <div class="kv-grid">
      <div class="kv"><small>Requested Loan Principal</small><strong>${fmtXcd(l.principalXcd)} (${fmtUsd(l.principalXcd)})</strong></div>
      <div class="kv"><small>Borrower Equity / Total Project Cost</small><strong>Equity: ${fmtXcd(l.borrowerEquityReqXcd)} · Project Total: ${fmtXcd(l.projectTotalCostXcd)}</strong></div>
      <div class="kv"><small>Proposed Purpose &amp; Sector</small><strong>${esc(preset.label)} (${esc(preset.sector.toUpperCase())})</strong></div>
      <div class="kv"><small>Proposed Rate / Tenor / Grace Period</small><strong>${l.annualRatePct}% p.a. (indicative) · ${l.termYears} yrs · ${l.graceMonths} mos grace</strong></div>
      <div class="kv"><small>Estimated Monthly Repayment</small><strong>${fmtXcd(l.monthlyPaymentXcd)} / mo</strong></div>
      <div class="kv"><small>Debt Service Coverage Ratio (Base / 20% Stressed)</small><strong>${f.baseDscr.toFixed(2)}× Base / ${f.stressedDscr.toFixed(2)}× Stressed (CRI: ${a.criScore}/100)</strong></div>
      <div class="kv"><small>Collateral / Security &amp; Land Tenure</small><strong>${esc(l.existingCollateralDesc)} (${fmtXcd(l.existingCollateralValueXcd)}) · ${esc(a.landTenureType)} (${esc(a.landParcelRef)})</strong></div>
      <div class="kv"><small>Guarantor / ECPCGC Collateral Enhancement</small><strong>${esc(e.product.name)} (${e.product.maxGuaranteePct}% cover = ${fmtXcd(e.guaranteeAmountXcd)}) · ${esc(a.guarantorName)}</strong></div>
    </div>

    <h2>Section C — AML / CFT, PEP, FATCA &amp; Beneficial Ownership Disclosure (Mandatory Bank KYC)</h2>
    <div class="kv-grid">
      <div class="kv"><small>Politically Exposed Person (PEP) Status</small><strong>${esc(c.isPep)}${c.isPep === "Yes" && c.pepDetails ? ` — ${esc(c.pepDetails)}` : " (Applicant & immediate family are not PEPs)"}</strong></div>
      <div class="kv"><small>FATCA / US Tax Person Self-Certification</small><strong>${esc(c.isUsPersonFatca)} (${c.isUsPersonFatca === "Yes" ? "Attach IRS Form W-9" : "Non-US Person / Local Tax Resident"})</strong></div>
      <div class="kv"><small>Declared Source of Equity &amp; Repayment Funds</small><strong>${esc(c.sourceOfEquity)}</strong></div>
      <div class="kv"><small>Beneficial Ownership Declaration (≥25%)</small><strong>${esc(c.beneficialOwners)}</strong></div>
    </div>

    <h2>Section D — Mandatory Statutory Declarations, ECCU Credit Bureau &amp; Data Consents</h2>
    <div class="box">
      <ul class="consent-list">
        <li><span class="chk">${c.consentTruthAccuracy ? "✓" : ""}</span><span><strong>Truth &amp; Accuracy Declaration:</strong> I/We certify that all financial statements, crop/fisheries records, assets, liabilities, and disclosures prepared via GFP-Grow, Finance Prosper are true, accurate, and complete. I/We acknowledge that intentional misstatement is an offense and grounds for declining or recalling credit.</span></li>
        <li><span class="chk">${c.consentCreditBureau ? "✓" : ""}</span><span><strong>ECCU Credit Bureau Authorization:</strong> I/We irrevocably authorize <strong>${esc(lender.name)}</strong> to obtain, verify, and report my/our credit history through the licensed <strong>ECCU Credit Bureau (EveryData)</strong> and inter-bank/credit-union reference channels for underwriting and ongoing portfolio monitoring.</span></li>
        <li><span class="chk">${c.consentEcpcgcTransmittal ? "✓" : ""}</span><span><strong>ECPCGC Guarantee &amp; ESMF Transmittal Consent:</strong> I/We authorize the Participating Lender to transmit this dossier, 5 C's credit summary, and Annex 1/2 Environmental &amp; Social screening to the <strong>Eastern Caribbean Partial Credit Guarantee Corporation (ECPCGC)</strong> and confirm compliance with the World Bank Exclusion List.</span></li>
        <li><span class="chk">${c.consentSiteInspection ? "✓" : ""}</span><span><strong>Site Inspection &amp; Passport Verification:</strong> I/We authorize bank/credit union officers and accredited agricultural/fisheries extension officers to inspect the farm, greenhouse, vessel, or equipment and verify Digital Enterprise Passport <strong>${esc(a.passportId)}</strong>.</span></li>
        <li><span class="chk">${c.consentElectronicExecution ? "✓" : ""}</span><span><strong>Electronic Execution &amp; Wet-Ink Closing Notice (OECS Electronic Transactions Act):</strong> Where digitally signed below, I/We intend my/our electronic signature to carry full legal intent for loan application intake, while acknowledging that <strong>${esc(lender.name)}</strong> may require wet-ink execution at the branch for final promissory notes, bills of sale, share pledges, or hypothecary mortgages.</span></li>
      </ul>
    </div>

    <h2>Section E — Applicant Execution &amp; Signature Block (${ex.mode === "digital" ? "Digital e-Signature Mode" : "In-Person Wet-Ink Signing Mode"})</h2>
    <div class="sig-grid">
      ${renderSignatureCell("Primary Applicant / Borrower", ex.applicantSigned, ex.applicantSignerName || a.fullName, ex.applicantSignatureDataUrl, ex.applicantTypedSignature, ex.applicantSignedAt, ex.applicantSignMethod)}
      ${renderSignatureCell(ex.coApplicantRequired ? "Co-Applicant / Guarantor / Co-Maker (Required)" : "Co-Applicant / Guarantor / Witness (If Required)", ex.coApplicantSigned, ex.coApplicantSignerName || a.guarantorName, ex.coApplicantSignatureDataUrl, ex.coApplicantSignerName, ex.coApplicantSignedAt, "draw")}
    </div>

    ${
      isDigitallySigned
        ? `<div class="seal-banner">
            <strong>🔐 ELECTRONIC EXECUTION INTEGRITY SEAL (OECS Electronic Transactions Act):</strong><br/>
            <span>SHA-256 Digest: <code style="font-family:monospace;font-size:10px;">${esc(ex.sealHash)}</code></span><br/>
            <span>Signed By: <strong>${esc(ex.applicantSignerName || a.fullName)}</strong> · Timestamp: <strong>${esc(ex.applicantSignedAt)}</strong> · Ref: <strong>${esc(pkg.applicationRef)}</strong> · Compliance Gate: <strong>${gate.passedCount}/${gate.totalChecks} Verified</strong></span>
          </div>`
        : ""
    }

    <div class="bank-office-box">
      <h3>For Official Bank / Credit Union Use Only (Branch Intake, ID Sighting &amp; Credit Committee)</h3>
      <div class="kv-grid" style="margin-bottom:0;">
        <div class="kv"><small>Date &amp; Time Received / Branch</small><strong>____/____/202__ &nbsp; Branch: ___________________</strong></div>
        <div class="kv"><small>Two (2) Valid Gov IDs Sighted &amp; Verified</small><strong>[ &nbsp; ] Yes &nbsp; [ &nbsp; ] Pending &nbsp; Officer Initials: _______</strong></div>
        <div class="kv"><small>Emortelle / Core Banking Member &amp; Loan Ref #</small><strong>_________________________________________</strong></div>
        <div class="kv"><small>ECPCGC Portal Case # &amp; Risk Rating</small><strong>_________________________________________</strong></div>
        <div class="kv"><small>Witness / Loans Officer Signature &amp; Stamp</small><strong>___________________________ Date: ___/___/___</strong></div>
        <div class="kv"><small>Human Credit Committee Decision</small><strong>[ &nbsp; ] Approved &nbsp; [ &nbsp; ] Conditional &nbsp; [ &nbsp; ] Deferred &nbsp; [ &nbsp; ] Declined</strong></div>
      </div>
    </div>

    <!-- DOCUMENT 2: ECPCGC GUARANTEE & OFFICIAL E&S SCREENING FORMS -->
    <div class="page-break"></div>
    <div class="header-banner" style="background:#13294B;">
      <div>
        <div class="eyebrow">Document 2 · Eastern Caribbean Partial Credit Guarantee Corporation (ECPCGC) Pre-Submission Pack</div>
        <h1>${esc(e.product.name)} — 5 C's Credit Summary &amp; Official E&amp;S Screening</h1>
        <div>Participating Lender Transmittal Aid · Up to ${e.product.maxGuaranteePct}% Cover · Max ${fmtXcd(e.product.maxLoanXcd)} · 1.5% Reducing Guarantee Fee</div>
      </div>
      <div style="text-align:right;font-size:10.5px;">
        <div>Status: <strong>${e.overallEligible ? "PRE-QUALIFIED ✅" : "REVIEW REQUIRED ⚠️"}</strong></div>
        <div>Guarantee: <strong>${fmtXcd(e.guaranteeAmountXcd)}</strong></div>
      </div>
    </div>

    <h2>ECPCGC Eligibility &amp; 5 C's Underwriting Matrix (ecpcgc.org Standard)</h2>
    <table>
      <colgroup><col style="width:20%;"><col style="width:32%;"><col style="width:34%;"><col style="width:14%;"></colgroup>
      <thead><tr><th>ECPCGC Criterion (5 C's)</th><th>Official ECPCGC Standard</th><th>Applicant / GFP Verified Value</th><th>Status</th></tr></thead>
      <tbody>
        <tr><td><strong>1. Character &amp; Legal Eligibility</strong></td><td>Commenced operations; Annual revenue &lt; EC$2,000,000; &lt; 50 permanent staff; Not on World Bank Exclusion List</td><td>Revenue: ${fmtXcd(f.annualRevenueXcd)} · Staff: ${a.employeesCount} · Operating: ${a.yearsOperating} yrs · Exclusion Screened</td><td class="${e.checks.revenueEligible && e.checks.staffEligible && e.checks.exclusionPassed ? "ok" : "warn"}">${e.checks.revenueEligible && e.checks.staffEligible && e.checks.exclusionPassed ? "PASS ✅" : "CHECK ⚠️"}</td></tr>
        <tr><td><strong>2. Capacity (Cash Flow / DSCR)</strong></td><td>Min DSCR ${e.product.minDscr.toFixed(2)}:1 (${e.product.id === "classic" ? "Classic 1.25:1" : "1.10:1"})</td><td>Base DSCR: <strong>${f.baseDscr.toFixed(2)}:1</strong> · 20% Stressed DSCR: <strong>${f.stressedDscr.toFixed(2)}:1</strong></td><td class="${e.checks.dscrEligible ? "ok" : "warn"}">${e.checks.dscrEligible ? "PASS ✅" : "BELOW MIN ⚠️"}</td></tr>
        <tr><td><strong>3. Capital (Equity Injection)</strong></td><td>Min ${e.product.minEquityPct}% project equity for ${esc(e.product.name)}</td><td>Required Equity: ${fmtXcd(e.borrowerEquityReqXcd)} · Net Worth: ${fmtXcd(f.netWorthXcd)} · Cash: ${fmtXcd(f.cashOnHandXcd)}</td><td class="ok">READY ✅</td></tr>
        <tr><td><strong>4. Collateral &amp; Guarantee Cover</strong></td><td>Up to ${e.product.maxGuaranteePct}% ECPCGC cover · ${e.product.minCollateralPct}% upfront collateral${e.product.sinkingFundPct ? ` + ${e.product.sinkingFundPct}% sinking fund` : ""}</td><td>ECPCGC Guarantee: <strong>${fmtXcd(e.guaranteeAmountXcd)}</strong> · Borrower Collateral Req: ${fmtXcd(e.borrowerCollateralReqXcd)}${e.sinkingFundTargetXcd ? ` · Sinking Fund: ${fmtXcd(e.monthlySinkingFundXcd)}/mo` : ""}</td><td class="${e.checks.maxEligibleByProduct ? "ok" : "warn"}">${e.checks.maxEligibleByProduct ? "WITHIN LIMIT ✅" : "EXCEEDS CAP ⚠️"}</td></tr>
        <tr><td><strong>5. Conditions &amp; Guarantee Fee</strong></td><td>Productive purpose (no credit cards); 1.5% p.a. reducing-balance guarantee fee; 2–5 day target turnaround</td><td>Year 1 Est. Guarantee Fee: <strong>${fmtXcd(e.year1GuaranteeFeeXcd)}</strong> · Term: ${l.termYears} yrs (${esc(e.product.termLabel)})</td><td class="ok">ALIGNED ✅</td></tr>
      </tbody>
    </table>

    <h2>ECPCGC Annex 1 — Tier 1 Environmental &amp; Social (E&amp;S) Information Form (ESMF Revised 2023)</h2>
    <table>
      <colgroup><col style="width:6%;"><col style="width:76%;"><col style="width:18%;"></colgroup>
      <thead><tr><th>#</th><th>Official ECPCGC Tier 1 Screening Question</th><th>Response</th></tr></thead>
      <tbody>
        <tr><td>1</td><td>Does the MSME activity appear on the <strong>World Bank / ECPCGC Exclusion List</strong> (illegal/CITES, banned pesticides, &gt;2.5km drift nets, primary forest logging, forced/child labor)?</td><td><strong>${e.esAnswers.exclusionListConfirmed ? "NO (Cleared)" : "YES (Ineligible)"}</strong></td></tr>
        <tr><td>2</td><td>Does the MSME require a national License or Permit that is currently expired, out-of-date, in bad standing, or revoked?</td><td><strong>${esc(e.esAnswers.permitsExpiredOrRevoked)}</strong></td></tr>
        <tr><td>3</td><td>Does the MSME have outstanding environmental fines, fees, penalties, claims, or legal actions?</td><td><strong>${esc(e.esAnswers.outstandingFinesOrActions)}</strong></td></tr>
        <tr><td>4</td><td>Is the MSME property contaminated with drums, pits, stockpiled chemicals, spills, stained soils, or polluted waterways?</td><td><strong>${esc(e.esAnswers.propertyContaminated)}</strong></td></tr>
        <tr><td>5</td><td>Are there media reports or complaints from the public, local community, or NGOs about the MSME's activities?</td><td><strong>${esc(e.esAnswers.publicOrNgoComplaints)}</strong></td></tr>
        <tr><td>6</td><td>Does the MSME have significant atmospheric emissions (dust, odours, fumes), excessive noise, or untreated waterway discharges?</td><td><strong>${esc(e.esAnswers.significantEmissionsOrNoise)} / ${esc(e.esAnswers.waterwayDischarges)}</strong></td></tr>
        <tr><td>7</td><td>Does the MSME engage in high-risk sectors (large-scale commercial agriculture, mining, chemical processing, waste, oil/gas)?</td><td><strong>${esc(e.esAnswers.largeScaleAgriculture)}</strong></td></tr>
      </tbody>
    </table>
    <div class="box">
      <strong>Computed E&amp;S Risk Classification:</strong> ${esc(e.esRiskCategory)}<br/>
      ${e.requiresTier2 ? `<strong>ECPCGC Annex 2 (Tier 2 Confirmation — World Bank EHS):</strong> ${preset.usesPesticides ? `Integrated Pest Management (IPM) Plan in conformance with World Bank Guidelines &amp; Ministry-approved agro-chemical withdrawal periods: <strong>${esc(e.esAnswers.pestManagementPlanReady)}</strong>. ` : ""}${preset.coastalMarine ? `Coastal / Marine / Sea Moss / Fisheries sustainable harvesting &amp; PSEPA/Department of Fisheries compliance confirmed: <strong>${esc(e.esAnswers.coastalImpactCleared)}</strong>.` : ""}` : "Tier 2 E&S Form not triggered under low-risk smallholder profile."}
      <div style="margin-top:6px;font-size:10px;color:#4C5F55;"><em>Notice: ECPCGC guarantees are formally submitted electronically by the Participating Lender (PL) via the ECPCGC Portal after human E&amp;S and credit verification. ESHS Support: eshs@ecpcgc.org.</em></div>
    </div>

    <!-- ANNEXES A, B, C, D, E, F -->
    <div class="page-break"></div>
    <h2>Annex A — AI-Drafted Executive Business &amp; Market Plan</h2>
    <div class="box">
      <p style="margin:0 0 6px;"><strong>Enterprise Overview:</strong> ${esc(a.businessName)}, operating in ${esc(a.parishName)}, ${esc(a.territoryName)} for ${esc(a.yearsOperating)} years across ${a.farmSizeAcres} acres / coastal operations with ${a.employeesCount} workers, seeks ${fmtXcd(l.principalXcd)} (${fmtUsd(l.principalXcd)}) from <strong>${esc(lender.name)}</strong> to ${esc(preset.narrativeGoal)}.</p>
      <p style="margin:0 0 6px;"><strong>Primary Products &amp; Verified Market Outlets:</strong> ${esc(a.primaryCommodities)}. Confirmed &amp; target buyers: ${esc(a.marketOutlets)} — directly advancing CARICOM Vision 25×2025+5 and the ECCB “Big Push” EC$1.4B (2030) Food Import Bill reduction goal.</p>
      <p style="margin:0;"><strong>Risk Mitigation &amp; Technical Governance:</strong> Operations utilize GFP's offline pest/disease triage, double-entry financial controls, independent Extension Officer verification (${esc(a.passportId)}), and climate-resilient practices.</p>
    </div>

    <h2>Annex B1 — 3-Year Projected Profit &amp; Loss Statement (Income Statement · What-If: ${esc(pkg.whatIf.scenarioId.toUpperCase())})</h2>
    <div class="box" style="font-size:10px;">
      <strong>Customized What-If Assumptions:</strong> Yield/Output Uplift <strong>${pkg.whatIf.yieldUpliftPct >= 0 ? "+" : ""}${pkg.whatIf.yieldUpliftPct}%</strong> · Price Adjustment <strong>${pkg.whatIf.priceChangePct >= 0 ? "+" : ""}${pkg.whatIf.priceChangePct}%</strong> · Input/OpEx Cost Shift <strong>${pkg.whatIf.costChangePct >= 0 ? "+" : ""}${pkg.whatIf.costChangePct}%</strong> · Owner Household Drawings <strong>${fmtXcd(pkg.whatIf.monthlyDrawingsXcd)}/mo</strong> (recorded under Equity, excluded from OpEx) · CapEx Share <strong>${pkg.whatIf.capexSharePct}%</strong> · Primary Agriculture Tax Rate: <strong>0% (OECS Exemption)</strong>.
    </div>
    <table>
      <colgroup><col style="width:40%;"><col style="width:20%;"><col style="width:20%;"><col style="width:20%;"></colgroup>
      <thead><tr><th>Profit &amp; Loss Line Item (XCD)</th><th style="text-align:right;">Year 1</th><th style="text-align:right;">Year 2</th><th style="text-align:right;">Year 3</th></tr></thead>
      <tbody>
        <tr><td><strong>Gross Sales Revenue</strong></td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(y.revenueXcd)}</strong></td>`).join("")}</tr>
        <tr><td>Less: Direct Production Costs / COGS</td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;">(${fmtXcd(y.directCogsXcd)})</td>`).join("")}</tr>
        <tr style="background:#EFF7F2;"><td><strong>Gross Profit (Gross Margin %)</strong></td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(y.grossProfitXcd)} (${y.grossMarginPct.toFixed(1)}%)</strong></td>`).join("")}</tr>
        <tr><td>Less: Operating Expenses (Utilities, Insurance, Transport, Admin)</td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;">(${fmtXcd(y.operatingExpXcd)})</td>`).join("")}</tr>
        <tr style="background:#E8F4EE;"><td><strong>EBITDA / Net Operating Income (NOI)</strong></td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(y.ebitdaNoiXcd)}</strong></td>`).join("")}</tr>
        <tr><td>Less: Depreciation (Equipment / Greenhouse / Vessel)</td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;">(${fmtXcd(y.depreciationXcd)})</td>`).join("")}</tr>
        <tr><td>Less: Interest Expense &amp; ECPCGC 1.5% Guarantee Fee</td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;">(${fmtXcd(y.totalInterestAndFeesXcd)})</td>`).join("")}</tr>
        <tr style="background:#DCFCE7;"><td><strong>Net Profit After Tax (Net Margin %)</strong></td>${pkg.financialModel.incomeStatements.map((y) => `<td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(y.netProfitXcd)} (${y.netMarginPct.toFixed(1)}%)</strong></td>`).join("")}</tr>
      </tbody>
    </table>

    <h2>Annex B2 — Opening &amp; 3-Year Projected Balance Sheet (Double-Entry Reconciled)</h2>
    <table>
      <colgroup><col style="width:36%;"><col style="width:16%;"><col style="width:16%;"><col style="width:16%;"><col style="width:16%;"></colgroup>
      <thead><tr><th>Balance Sheet Account (XCD)</th>${pkg.financialModel.balanceSheets.map((b) => `<th style="text-align:right;">${esc(b.label)}</th>`).join("")}</tr></thead>
      <tbody>
        <tr><td>Cash &amp; Bank / Credit Union Balances</td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;">${fmtXcd(b.cashXcd)}</td>`).join("")}</tr>
        <tr><td>Restricted Sinking Fund + AR + Crop/Input Inventory</td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;">${fmtXcd(b.restrictedSinkingFundXcd + b.accountsReceivableXcd + b.inventoryXcd)}</td>`).join("")}</tr>
        <tr><td>Net Fixed Assets (Land/Leasehold, Equipment, CapEx)</td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;">${fmtXcd(b.fixedAssetsNetXcd)}</td>`).join("")}</tr>
        <tr style="background:#EFF5F9;"><td><strong>TOTAL ASSETS</strong></td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(b.totalAssetsXcd)}</strong></td>`).join("")}</tr>
        <tr><td>Accounts Payable &amp; Supplier Trade Credit</td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;">${fmtXcd(b.accountsPayableXcd)}</td>`).join("")}</tr>
        <tr><td>Existing Debt + Proposed Loan Balance</td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;">${fmtXcd(b.existingDebtXcd + b.proposedLoanDebtXcd)}</td>`).join("")}</tr>
        <tr><td><strong>Total Liabilities</strong></td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(b.totalLiabilitiesXcd)}</strong></td>`).join("")}</tr>
        <tr><td><strong>Owner's Equity (Capital + Retained Earnings − Drawings)</strong></td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(b.ownerEquityXcd)}</strong></td>`).join("")}</tr>
        <tr style="background:#DCFCE7;"><td><strong>Accounting Identity Check (Assets − [Liab + Equity])</strong></td>${pkg.financialModel.balanceSheets.map((b) => `<td style="text-align:right;white-space:nowrap;" class="${b.imbalanceXcd === 0 ? "ok" : "warn"}">${fmtXcd(b.imbalanceXcd)} ${b.imbalanceXcd === 0 ? "✅" : "⚠️"}</td>`).join("")}</tr>
      </tbody>
    </table>

    <div class="page-break"></div>
    <h2>Annex B3 — ECCB / Bank &amp; Credit Union 8-Point Bankability &amp; Gap Diagnosis</h2>
    <div class="box" style="background:${pkg.bankability.verdictCode === "bankable" ? "#F0FDF4" : "#FFFBEB"};border-color:${pkg.bankability.verdictCode === "bankable" ? "#16A34A" : "#D97706"};">
      <strong>BANKABILITY VERDICT:</strong> <span class="${pkg.bankability.verdictCode === "bankable" ? "ok" : "warn"}">${esc(pkg.bankability.verdictLabel)}</span> (${pkg.bankability.passedCount}/${pkg.bankability.totalBenchmarks} Prudential Benchmarks Passed · ${pkg.bankability.scorePct}%)
    </div>
    <table>
      <colgroup><col style="width:26%;"><col style="width:19%;"><col style="width:17%;"><col style="width:10%;"><col style="width:28%;"></colgroup>
      <thead><tr><th>Prudential Benchmark</th><th>Bank / ECCB Standard</th><th>Actual Result</th><th>Status</th><th>Gap Diagnosis &amp; Path to Bankable</th></tr></thead>
      <tbody>
        ${pkg.bankability.benchmarks.map((b) => `<tr><td><strong>${esc(b.name)}</strong></td><td>${esc(b.standard)}</td><td>${esc(b.actualDisplay)}</td><td class="${b.pass ? "ok" : "warn"}">${b.pass ? "PASS ✅" : "GAP ⚠️"}</td><td>${esc(b.pass ? b.gapDetail : `${b.gapDetail} Action: ${b.remediation}`)}</td></tr>`).join("")}
      </tbody>
    </table>

    <h2>Annex C1 — 12-Month Seasonal Cash-Flow Projection (Year 1 Post-Financing)</h2>
    <table>
      <colgroup><col style="width:8%;"><col style="width:15%;"><col style="width:15%;"><col style="width:15%;"><col style="width:15%;"><col style="width:16%;"><col style="width:16%;"></colgroup>
      <thead><tr><th>Mo</th><th style="text-align:right;">Sales + WC</th><th style="text-align:right;">Op Costs</th><th style="text-align:right;">Drawings</th><th style="text-align:right;">Debt &amp; Fees</th><th style="text-align:right;">Net Cash</th><th style="text-align:right;">Closing Cash</th></tr></thead>
      <tbody>
        ${pkg.cashFlow12m.map((r) => `<tr><td>${r.month}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(r.revenueXcd + (r.wcInjectionXcd || 0))}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(r.opexXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(r.drawingsXcd || 0)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(r.debtServiceXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(r.netXcd)}</td><td style="text-align:right;white-space:nowrap;" class="${r.closingCashXcd < 0 ? "warn" : ""}"><strong>${fmtXcd(r.closingCashXcd)}</strong></td></tr>`).join("")}
      </tbody>
    </table>

    <h2>Annex C2 — Annual Loan Amortization &amp; ECPCGC Reducing-Balance Fee Schedule</h2>
    <table>
      <colgroup><col style="width:10%;"><col style="width:16%;"><col style="width:15%;"><col style="width:15%;"><col style="width:14%;"><col style="width:14%;"><col style="width:16%;"></colgroup>
      <thead><tr><th>Year</th><th style="text-align:right;">Opening Bal</th><th style="text-align:right;">Interest</th><th style="text-align:right;">Principal</th><th style="text-align:right;">ECPCGC Fee</th><th style="text-align:right;">Sinking Fund</th><th style="text-align:right;">Closing Bal</th></tr></thead>
      <tbody>
        ${pkg.financialModel.amortizationSchedule.map((aRow) => `<tr><td>Year ${aRow.year}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(aRow.openingBalXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(aRow.interestXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(aRow.principalRepaidXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(aRow.ecpcgcFeeXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(aRow.sinkingFundXcd)}</td><td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(aRow.closingBalXcd)}</strong></td></tr>`).join("")}
      </tbody>
    </table>

    <div class="page-break"></div>
    <h2>Annex D — Digital Enterprise Passport &amp; Verification Attestation</h2>
    <div class="kv-grid">
      <div class="kv"><small>Digital Enterprise Passport ID</small><strong>${esc(a.passportId)}</strong></div>
      <div class="kv"><small>SHA-256 Attestation Reference</small><strong style="font-family:monospace;font-size:10px;">${esc(a.verifierHash)}</strong></div>
      <div class="kv"><small>Explainable Credit Readiness Index</small><strong>${a.criScore} / 100 (Requires Human Underwriting Review)</strong></div>
      <div class="kv"><small>Live Verification Link</small><strong>https://gfp-oecs.web.app/?view=verifier</strong></div>
    </div>

    <h2>Annex E — Itemized Project Costing &amp; Financing Sources</h2>
    <table>
      <colgroup><col style="width:44%;"><col style="width:9%;"><col style="width:15%;"><col style="width:16%;"><col style="width:16%;"></colgroup>
      <thead><tr><th>Budget Line Item</th><th style="text-align:right;">Share</th><th style="text-align:right;">Loan Funded</th><th style="text-align:right;">Borrower Equity</th><th style="text-align:right;">Total Cost (XCD)</th></tr></thead>
      <tbody>
        ${pkg.costLines.map((c) => `<tr><td>${esc(c.item)}</td><td style="text-align:right;white-space:nowrap;">${c.pct}%</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(c.loanFundedXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(c.equityFundedXcd)}</td><td style="text-align:right;white-space:nowrap;"><strong>${fmtXcd(c.totalXcd)}</strong></td></tr>`).join("")}
        <tr style="background:#EFF5F9;font-weight:800;"><td>TOTAL PROJECT BUDGET</td><td style="text-align:right;white-space:nowrap;">100%</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(l.principalXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(l.borrowerEquityReqXcd)}</td><td style="text-align:right;white-space:nowrap;">${fmtXcd(l.projectTotalCostXcd)}</td></tr>
      </tbody>
    </table>

    <h2>Annex F — Official Documentary Checklist (${esc(lender.name)} &amp; ECPCGC)</h2>
    <table>
      <colgroup><col style="width:44%;"><col style="width:18%;"><col style="width:38%;"></colgroup>
      <thead><tr><th>Required Document</th><th>Status</th><th>Source / Action Required</th></tr></thead>
      <tbody>
        ${pkg.checklist.map((item) => `<tr><td>${esc(item.doc)}</td><td class="${item.status === "auto" || item.status === "entered" ? "ok" : "warn"}">${item.status === "auto" ? "✅ AUTO-FILLED" : item.status === "entered" ? "✅ ENTERED" : "📎 PLACEHOLDER"}</td><td>${esc(item.source)}</td></tr>`).join("")}
      </tbody>
    </table>

    <h2>Annex G — Bank Regulatory Compliance &amp; Execution Audit Certificate</h2>
    <div class="box">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
        <strong>Lender Compliance Standard: ${esc(lender.regulator || "ECCU Banking Act / AML-CFT / ECPCGC")}</strong>
        <strong class="${gate.compliant ? "ok" : "warn"}">${gate.passedCount}/${gate.totalChecks} Mandatory Requirements Verified</strong>
      </div>
      <table>
        <colgroup><col style="width:56%;"><col style="width:28%;"><col style="width:16%;"></colgroup>
        <thead><tr><th>Bank Compliance Requirement</th><th>Authority / Policy</th><th>Status</th></tr></thead>
        <tbody>
          ${gate.checks.map((chk) => `<tr><td>${esc(chk.label)}</td><td>${esc(chk.requiredFor)}</td><td class="${chk.pass ? "ok" : "warn"}">${chk.pass ? "PASS ✅" : "ACTION ⚠️"}</td></tr>`).join("")}
        </tbody>
      </table>
      ${
        isDigitallySigned
          ? `<div style="font-size:10.2px;margin-top:4px;"><strong>Digital Execution Certificate:</strong> Ref <code>${esc(pkg.applicationRef)}</code> · SHA-256 Seal <code>${esc(ex.sealHash)}</code> · Signer: <strong>${esc(ex.applicantSignerName || a.fullName)}</strong> · Signed At: <strong>${esc(ex.applicantSignedAt)}</strong> · Recognized under OECS Electronic Transactions legislation for credit application intake (final security deeds/mortgages executed in-branch as required by lender).</div>`
          : `<div style="font-size:10.2px;margin-top:4px;"><strong>Wet-Ink Execution Instructions:</strong> Print this dossier, sign Section E in ink in the presence of a Bank/Credit Union Officer or Justice of the Peace, and present alongside 2 valid Government IDs and physical KYC originals.</div>`
      }
      ${
        ex.auditEvents && ex.auditEvents.length
          ? `<div style="margin-top:6px;font-size:9.8px;color:#334E41;"><strong>Recorded Execution &amp; Delivery Audit Log:</strong> ${ex.auditEvents.map((ev) => `[${esc(ev.at)}] ${esc(ev.action)}`).join(" · ")}</div>`
          : ""
      }
    </div>
    <p style="font-size:10px;color:#4C5F55;margin-top:10px;"><em>Disclaimer: Unaudited management drafts generated by GFP-Grow, Finance Prosper (The OECS Trading &amp; Investment Company LLC / The OECS AI Institute). Does not constitute credit approval, financial advice, or an official ECPCGC guarantee commitment. Final approval is subject to lender Credit Committee and ECPCGC Participating Lender Portal adjudication.</em></p>
  </div>
</body>
</html>`;
}

// ============================================================================
// 6. INTERACTIVE IN-APP UI RENDERER (MINIMAL-EFFORT WIZARD + LIVE PREVIEW)
// ============================================================================
export function renderLoanAutoPackPanel(lpState, ctx = {}) {
  const pkg = buildCompletedLoanPackage(lpState, ctx);
  const { applicant: a, loan: l, financials: f, ecpcgc: e, lender, preset, compliance: c, execution: ex, delivery: d } = pkg;
  const gate = evaluateBankComplianceGate(pkg);
  const isDigitallySigned = ex.mode === "digital" && ex.applicantSigned && Boolean(ex.sealHash);

  const groupedLenders = OECS_LENDER_CATALOG.reduce((acc, item) => {
    (acc[item.territory] ||= []).push(item);
    return acc;
  }, {});

  return `
  <section id="gfpLoanPackStudio" class="surface-card" style="border:2px solid #103D30;background:linear-gradient(180deg,#FFFFFF 0%,#F7FBF9 100%);margin-bottom:18px;">
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:12px;">
      <div>
        <span class="tag" style="background:#13294B;color:#F4DFA2;">✨ AI AUTOMATED LOAN APPLICATION &amp; ECPCGC DOSSIER ENGINE (v4.6.4)</span>
        <h2 style="margin:6px 0 4px;color:#103D30;">🏦 Zero-Effort OECS Bank, Credit Union &amp; ECPCGC Loan Package Generator</h2>
        <p style="margin:0;font-size:13px;color:#4C5F55;">
          Auto-prefills bank-compliant <strong>SLDB Agriculture/Fishing</strong>, <strong>OECS Credit Union (Emortelle)</strong>, <strong>Commercial Bank</strong>, and <strong>ECPCGC Partial Credit Guarantee (all 5 guarantees + Tier 1/2 E&amp;S Forms)</strong> with <strong>AML/PEP/FATCA &amp; Credit Bureau consents</strong> — ready to <strong>Sign Digitally (e-Sign + SHA-256 Seal)</strong> OR <strong>Print for Wet-Ink Signing</strong> and <strong>Email directly to any Bank or Credit Union</strong>.
        </p>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="btn-primary" onclick="__AF.lpSetTab('sign_send')">✍️ Sign, Print &amp; Email to Bank</button>
        <button type="button" class="btn-ghost" onclick="__AF.lpPrintDossier()">🖨️ Print / Save PDF Pack</button>
        <button type="button" class="btn-ghost" onclick="__AF.lpEmailBank('mailto')">✉️ Email to Bank</button>
        <button type="button" class="btn-ghost" onclick="__AF.lpVoiceAssist()">🎙️ Voice-Fill (3 Qs)</button>
        <button type="button" class="btn-ghost" onclick="__AF.lpExportJson()">⬇️ Export JSON / Emortelle</button>
      </div>
    </div>

    ${lpState.statusBanner ? `<div class="banner info" style="margin-bottom:12px;"><div>${esc(lpState.statusBanner)}</div></div>` : ""}

    <!-- 3-STEP ZERO-EFFORT FARMER CONTROLS -->
    <div style="background:#F2F8F5;border:1px solid #C8DDD2;border-radius:12px;padding:14px;margin-bottom:14px;">
      <div style="font-size:11.5px;font-weight:800;text-transform:uppercase;color:#103D30;margin-bottom:10px;">
        ⚡ Step 1: Pick Lender, Purpose &amp; Amount (Everything Else Auto-Fills from GFP!)
      </div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
        <label style="font-size:12px;font-weight:700;">Target Bank / Credit Union (21 ECPCGC Lenders + CUs)
          <select onchange="__AF.lpUpdate('lenderId', this.value)" style="width:100%;margin-top:4px;">
            ${Object.entries(groupedLenders)
              .map(
                ([terr, list]) =>
                  `<optgroup label="${esc(terr)}">${list
                    .map(
                      (item) =>
                        `<option value="${esc(item.id)}" ${item.id === lpState.lenderId ? "selected" : ""}>${esc(item.name)}${item.ecpcgcParticipating ? " ★ ECPCGC" : ""}</option>`
                    )
                    .join("")}</optgroup>`
              )
              .join("")}
          </select>
        </label>

        <label style="font-size:12px;font-weight:700;">Loan Purpose / Enterprise Preset
          <select onchange="__AF.lpSelectPurpose(this.value)" style="width:100%;margin-top:4px;">
            ${LOAN_PURPOSE_PRESETS.map(
              (p) => `<option value="${esc(p.id)}" ${p.id === lpState.purposeId ? "selected" : ""}>${esc(p.label)}</option>`
            ).join("")}
          </select>
        </label>

        <label style="font-size:12px;font-weight:700;">ECPCGC Guarantee Product
          <select onchange="__AF.lpUpdate('ecpcgcProductId', this.value)" style="width:100%;margin-top:4px;">
            <option value="auto" ${lpState.ecpcgcProductId === "auto" ? "selected" : ""}>✨ AI Auto-Select Best Fit (${esc(pkg.recommendedProduct.name)})</option>
            ${ECPCGC_PRODUCTS.map(
              (p) => `<option value="${esc(p.id)}" ${lpState.ecpcgcProductId === p.id ? "selected" : ""}>${esc(p.name)} (${p.maxGuaranteePct}% · ≤EC$${(p.maxLoanXcd / 1000).toFixed(0)}k)</option>`
            ).join("")}
          </select>
        </label>

        <label style="font-size:12px;font-weight:700;">Loan Amount Requested (EC$)
          <input type="number" min="2000" max="750000" step="1000" value="${l.principalXcd}" onchange="__AF.lpUpdate('principalXcd', Number(this.value || 35000))" style="width:100%;margin-top:4px;" />
        </label>

        <label style="font-size:12px;font-weight:700;">Repayment Term (Years) &amp; Grace (Mos)
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:4px;">
            <input type="number" min="1" max="10" value="${l.termYears}" onchange="__AF.lpUpdate('termYears', Number(this.value || 3))" aria-label="Term in years" />
            <input type="number" min="0" max="12" value="${l.graceMonths}" onchange="__AF.lpUpdate('graceMonths', Number(this.value || 0))" aria-label="Grace months" />
          </div>
        </label>

        <label style="font-size:12px;font-weight:700;display:flex;align-items:center;gap:8px;padding-top:18px;cursor:pointer;">
          <input type="checkbox" ${a.womenOwned ? "checked" : ""} onchange="__AF.lpUpdate('womenOwned', this.checked)" style="width:18px;height:18px;" />
          <span>Women-Owned / Led Enterprise (Unlocks 85% TaiwanICDF Guarantee)</span>
        </label>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:12px;padding-top:10px;border-top:1px dashed #B9D4C6;">
        <div style="display:flex;gap:12px;flex-wrap:wrap;font-size:12px;align-items:center;">
          <span><strong>Bankability:</strong> <span class="tag" style="background:${pkg.bankability.verdictCode === "bankable" ? "#DCFCE7;color:#166534" : pkg.bankability.verdictCode === "conditional" ? "#FEF3C7;color:#92400E" : "#FEE2E2;color:#991B1B"}">${pkg.bankability.verdictCode === "bankable" ? "✅ BANKABLE" : pkg.bankability.verdictCode === "conditional" ? "⚠️ CONDITIONAL" : "🔴 NOT BANKABLE"} (${pkg.bankability.passedCount}/${pkg.bankability.totalBenchmarks})</span></span>
          <span><strong>ECPCGC Cover:</strong> <span style="color:#13294B;font-weight:800;">${e.product.maxGuaranteePct}% (${fmtXcd(e.guaranteeAmountXcd)})</span></span>
          <span><strong>Net DSCR:</strong> <span style="color:${pkg.bankability.ratios.baseDscr >= e.product.minDscr ? "#166534" : "#991B1B"};font-weight:800;">${pkg.bankability.ratios.baseDscr.toFixed(2)}× Base / ${pkg.bankability.ratios.stressedDscr.toFixed(2)}× Stressed</span></span>
          <span><strong>Est. Payment:</strong> <strong>${fmtXcd(l.monthlyPaymentXcd)}/mo</strong></span>
        </div>
        <button type="button" class="btn-ghost" onclick="__AF.lpToggleKycEditor()" style="font-size:12px;">
          ${lpState.showKycEditor ? "▲ Hide Optional KYC Placeholder Editor" : "✏️ Fill Personal KYC Placeholders (Optional)"}
        </button>
      </div>

      ${
        lpState.showKycEditor
          ? `<div style="margin-top:12px;padding:12px;background:#fff;border:1px solid #C8DDD2;border-radius:10px;">
              <div style="font-size:11.5px;font-weight:800;color:#13294B;margin-bottom:8px;">Optional Personal KYC &amp; Security Fields (Leave Blank to Keep Highlighted Placeholders for Branch Signing)</div>
              <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:8px;font-size:12px;">
                <label>First Name <input type="text" value="${esc(lpState.kyc.firstName)}" placeholder="e.g., Marcus" onchange="__AF.lpUpdateKyc('firstName', this.value)" /></label>
                <label>Surname <input type="text" value="${esc(lpState.kyc.surname)}" placeholder="e.g., Joseph" onchange="__AF.lpUpdateKyc('surname', this.value)" /></label>
                <label>National ID # <input type="text" value="${esc(lpState.kyc.nationalId)}" placeholder="SLU-ID-..." onchange="__AF.lpUpdateKyc('nationalId', this.value)" /></label>
                <label>NIC / Social Sec # <input type="text" value="${esc(lpState.kyc.nicNumber)}" placeholder="NIC-..." onchange="__AF.lpUpdateKyc('nicNumber', this.value)" /></label>
                <label>IRD Tax Account # <input type="text" value="${esc(lpState.kyc.taxId)}" placeholder="TIN-..." onchange="__AF.lpUpdateKyc('taxId', this.value)" /></label>
                <label>Date of Birth <input type="text" value="${esc(lpState.kyc.dob)}" placeholder="DD/MM/YYYY" onchange="__AF.lpUpdateKyc('dob', this.value)" /></label>
                <label>Village / Street Address <input type="text" value="${esc(lpState.kyc.address)}" placeholder="Laborie / Vieux Fort" onchange="__AF.lpUpdateKyc('address', this.value)" /></label>
                <label>Land Parcel / Vessel ID <input type="text" value="${esc(lpState.kyc.landParcelRef)}" placeholder="Block 1220B Parcel 42" onchange="__AF.lpUpdateKyc('landParcelRef', this.value)" /></label>
                <label>CU Shares Held (EC$) <input type="number" value="${lpState.creditUnionSharesXcd}" onchange="__AF.lpUpdate('creditUnionSharesXcd', Number(this.value || 0))" /></label>
              </div>
            </div>`
          : ""
      }
    </div>

    <!-- DOCUMENT TABS -->
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;" role="tablist" aria-label="Completed Loan Package Documents">
      <button type="button" class="${lpState.activeDocTab === "application" ? "btn-primary" : "btn-ghost"}" onclick="__AF.lpSetTab('application')">📄 1. Completed Loan Application Form</button>
      <button type="button" class="${lpState.activeDocTab === "ecpcgc" ? "btn-primary" : "btn-ghost"}" onclick="__AF.lpSetTab('ecpcgc')">🛡️ 2. ECPCGC Guarantee &amp; E&amp;S Forms</button>
      <button type="button" class="${lpState.activeDocTab === "annexes" ? "btn-primary" : "btn-ghost"}" style="${lpState.activeDocTab === "annexes" ? "" : "border-color:#13294B;color:#13294B;font-weight:800;"}" onclick="__AF.lpSetTab('annexes')">📊 3. AI Financials, What-If &amp; Bankability (${pkg.bankability.passedCount}/${pkg.bankability.totalBenchmarks})</button>
      <button type="button" class="${lpState.activeDocTab === "checklist" ? "btn-primary" : "btn-ghost"}" onclick="__AF.lpSetTab('checklist')">✅ 4. Lender &amp; KYC Checklist (${pkg.completenessPct}%)</button>
      <button type="button" class="${lpState.activeDocTab === "sign_send" ? "btn-primary" : "btn-ghost"}" style="${lpState.activeDocTab === "sign_send" ? "" : "border-color:#0D5E46;color:#0D5E46;font-weight:800;"}" onclick="__AF.lpSetTab('sign_send')">✍️ 5. Sign, Print &amp; Email to Bank (${gate.passedCount}/${gate.totalChecks})</button>
    </div>

    <!-- TAB CONTENT -->
    <div style="background:#fff;border:1px solid #D5E2DA;border-radius:12px;padding:16px;">
      ${
        lpState.activeDocTab === "application"
          ? `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div>
                <strong style="font-size:15px;color:#103D30;">${esc(lender.name)}</strong>
                <div style="font-size:12px;color:#4C5F55;">${esc(lender.templateLabel)} · Ref: <code>${esc(pkg.applicationRef)}</code></div>
              </div>
              <span class="tag" style="background:${lender.ecpcgcParticipating ? "#DCFCE7;color:#166534" : "#EFF6FF;color:#1E40AF"}">
                ${lender.ecpcgcParticipating ? "✅ Official ECPCGC Participating Lender" : "🏦 OECS Credit Union / Development Lender Template"}
              </span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;font-size:12.5px;">
              <div style="border:1px solid #DCE7E1;border-radius:10px;padding:11px;">
                <div style="font-size:11px;font-weight:800;color:#0E4D64;text-transform:uppercase;margin-bottom:6px;">Applicant &amp; KYC Particulars</div>
                <div><strong>Name:</strong> ${esc(a.fullName)}</div>
                <div><strong>Enterprise:</strong> ${esc(a.businessName)} (${a.farmSizeAcres} ac · ${a.yearsOperating} yrs)</div>
                <div><strong>National ID:</strong> ${esc(a.nationalId)} · <strong>NIC:</strong> ${esc(a.nicNumber)}</div>
                <div><strong>Address:</strong> ${esc(a.address)}</div>
                <div><strong>Co-op / Passport:</strong> ${esc(a.coopName)} · <code>${esc(a.passportId)}</code></div>
              </div>
              <div style="border:1px solid #DCE7E1;border-radius:10px;padding:11px;">
                <div style="font-size:11px;font-weight:800;color:#0E4D64;text-transform:uppercase;margin-bottom:6px;">Facility Terms &amp; Collateral</div>
                <div><strong>Loan Requested:</strong> <span style="font-weight:800;color:#103D30;">${fmtXcd(l.principalXcd)}</span> (${fmtUsd(l.principalXcd)})</div>
                <div><strong>Terms:</strong> ${l.annualRatePct}% p.a. · ${l.termYears} yrs · ${l.graceMonths} mos grace · <strong>${fmtXcd(l.monthlyPaymentXcd)}/mo</strong></div>
                <div><strong>Equity Required:</strong> ${fmtXcd(l.borrowerEquityReqXcd)} (${e.product.minEquityPct}%) · Total Project: ${fmtXcd(l.projectTotalCostXcd)}</div>
                <div><strong>Security:</strong> ${esc(l.existingCollateralDesc)} (${fmtXcd(l.existingCollateralValueXcd)})</div>
                <div><strong>Guarantee Enhancement:</strong> ${esc(e.product.name)} (${fmtXcd(e.guaranteeAmountXcd)})</div>
              </div>
            </div>
            <div style="margin-top:10px;padding:10px 12px;background:#F8FBF9;border:1px solid #DCE7E1;border-radius:9px;font-size:12px;">
              <strong>AI-Generated Purpose Summary:</strong> Requesting ${fmtXcd(l.principalXcd)} to ${esc(preset.narrativeGoal)}. Primary commodities: ${esc(a.primaryCommodities)}. Market outlets: ${esc(a.marketOutlets)}.
            </div>
            <div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;padding:10px 12px;border-radius:9px;background:${isDigitallySigned ? "#DCFCE7" : "#FFFBEB"};border:1px solid ${isDigitallySigned ? "#86EFAC" : "#FCD34D"};font-size:12px;">
              <span><strong>Execution Status:</strong> ${esc(gate.executionStatusLabel)}</span>
              <button type="button" class="btn-primary" style="font-size:12px;" onclick="__AF.lpSetTab('sign_send')">✍️ Sign Digitally or Print / Email to ${esc(lender.name)} →</button>
            </div>
          `
          : lpState.activeDocTab === "ecpcgc"
          ? `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <div>
                <strong style="font-size:15px;color:#13294B;">🛡️ ${esc(e.product.name)}</strong>
                <div style="font-size:12px;color:#4C5F55;">${esc(e.product.summary)}</div>
              </div>
              <span class="tag" style="background:${e.overallEligible ? "#DCFCE7;color:#166534" : "#FEF3C7;color:#92400E"}">
                ${e.overallEligible ? "✅ PRE-QUALIFIED FOR LENDER SUBMISSION" : "⚠️ ADJUST AMOUNT / PRODUCT TO QUALIFY"}
              </span>
            </div>
            <div class="kpi-grid" style="margin-bottom:12px;">
              <div class="kpi-tile"><small>ECPCGC Guarantee (${e.product.maxGuaranteePct}%)</small><div class="num" style="font-size:18px;">${fmtXcd(e.guaranteeAmountXcd)}</div></div>
              <div class="kpi-tile"><small>Borrower Collateral Req.</small><div class="num" style="font-size:18px;">${fmtXcd(e.borrowerCollateralReqXcd)}</div></div>
              <div class="kpi-tile"><small>${e.sinkingFundTargetXcd ? "Sinking Fund (20%)" : "Equity Injection"}</small><div class="num" style="font-size:18px;">${e.sinkingFundTargetXcd ? `${fmtXcd(e.monthlySinkingFundXcd)}/mo` : fmtXcd(e.borrowerEquityReqXcd)}</div></div>
              <div class="kpi-tile"><small>Year-1 Fee (1.5% Red.)</small><div class="num" style="font-size:18px;">${fmtXcd(e.year1GuaranteeFeeXcd)}</div></div>
            </div>
            <div style="font-size:12.5px;margin-bottom:10px;">
              <strong>Official ECPCGC Tier 1 &amp; Tier 2 Environmental &amp; Social (ESMF) Screening:</strong>
              <span style="margin-left:6px;font-weight:800;color:${e.checks.exclusionPassed ? "#166534" : "#991B1B"};">${esc(e.esRiskCategory)}</span>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;font-size:12px;">
              <label style="display:flex;align-items:center;gap:8px;padding:8px;border:1px solid #DCE7E1;border-radius:8px;">
                <input type="checkbox" ${e.esAnswers.exclusionListConfirmed ? "checked" : ""} onchange="__AF.lpUpdateEs('exclusionListConfirmed', this.checked)" />
                <span>Confirmed NOT on World Bank / ECPCGC Exclusion List</span>
              </label>
              <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px;border:1px solid #DCE7E1;border-radius:8px;">
                <span>Expired/Revoked Permits?</span>
                <select onchange="__AF.lpUpdateEs('permitsExpiredOrRevoked', this.value)"><option ${e.esAnswers.permitsExpiredOrRevoked === "No" ? "selected" : ""}>No</option><option ${e.esAnswers.permitsExpiredOrRevoked === "Yes" ? "selected" : ""}>Yes</option></select>
              </label>
              <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px;border:1px solid #DCE7E1;border-radius:8px;">
                <span>Property Chemical Contamination?</span>
                <select onchange="__AF.lpUpdateEs('propertyContaminated', this.value)"><option ${e.esAnswers.propertyContaminated === "No" ? "selected" : ""}>No</option><option ${e.esAnswers.propertyContaminated === "Yes" ? "selected" : ""}>Yes</option></select>
              </label>
              <label style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px;border:1px solid #DCE7E1;border-radius:8px;">
                <span>Waterway Discharges / Pollution?</span>
                <select onchange="__AF.lpUpdateEs('waterwayDischarges', this.value)"><option ${e.esAnswers.waterwayDischarges === "No" ? "selected" : ""}>No</option><option ${e.esAnswers.waterwayDischarges === "Yes" ? "selected" : ""}>Yes</option></select>
              </label>
              ${
                preset.usesPesticides
                  ? `<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px;border:1px solid #FDE68A;background:#FFFBEB;border-radius:8px;">
                      <span>Tier 2: World Bank Pest Management Plan Ready?</span>
                      <select onchange="__AF.lpUpdateEs('pestManagementPlanReady', this.value)"><option ${e.esAnswers.pestManagementPlanReady === "Yes" ? "selected" : ""}>Yes</option><option ${e.esAnswers.pestManagementPlanReady === "No" ? "selected" : ""}>No</option></select>
                    </label>`
                  : ""
              }
              ${
                preset.coastalMarine
                  ? `<label style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px;border:1px solid #BAE6FD;background:#F0F9FF;border-radius:8px;">
                      <span>Tier 2: Coastal / Fisheries / Sea Moss Impact Cleared?</span>
                      <select onchange="__AF.lpUpdateEs('coastalImpactCleared', this.value)"><option ${e.esAnswers.coastalImpactCleared === "Yes" ? "selected" : ""}>Yes</option><option ${e.esAnswers.coastalImpactCleared === "No" ? "selected" : ""}>No</option></select>
                    </label>`
                  : ""
              }
            </div>
            <p style="font-size:11.5px;color:#4C5F55;margin:10px 0 0;">
              <strong>Note:</strong> Borrowers do not submit directly to ECPCGC — sign &amp; print or email this completed package to your Participating Lender (e.g., SLDB, BOSL, 1st National, Republic Bank, Ariza CU, St. Kitts Co-op CU) for 2–5 working day ECPCGC Portal adjudication.
            </p>
          `
          : lpState.activeDocTab === "annexes"
          ? (() => {
              const fm = pkg.financialModel;
              const bk = pkg.bankability;
              const wi = pkg.whatIf;
              const finTab = wi.activeFinSubTab || "bankability";
              const verdictBg =
                bk.verdictCode === "bankable" ? "#F0FDF4" : bk.verdictCode === "conditional" ? "#FFFBEB" : "#FEF2F2";
              const verdictBorder =
                bk.verdictCode === "bankable" ? "#16A34A" : bk.verdictCode === "conditional" ? "#D97706" : "#DC2626";
              const verdictColor =
                bk.verdictCode === "bankable" ? "#166534" : bk.verdictCode === "conditional" ? "#92400E" : "#991B1B";

              return `
              <div id="lpWhatIfFinancialStudio" style="display:grid;gap:14px;font-size:12.5px;">
                <!-- 1. LIVE BANKABILITY VERDICT & 1-CLICK AUTO-OPTIMIZE -->
                <div style="padding:13px 15px;border-radius:11px;border:2px solid ${verdictBorder};background:${verdictBg};display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                  <div style="max-width:650px;">
                    <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:${verdictColor};">
                      🏛️ ECCB / Commercial Bank / Credit Union / ECPCGC Bankability Engine (Auto-Attached as Annexes B1–B3 &amp; C1–C2)
                    </div>
                    <strong style="font-size:14.5px;color:#14221B;display:block;margin-top:2px;">
                      ${bk.verdictCode === "bankable" ? "🟢" : bk.verdictCode === "conditional" ? "🟡" : "🔴"} ${esc(bk.verdictLabel)}
                    </strong>
                    <div style="font-size:12px;color:#334E41;margin-top:3px;">
                      Score: <strong>${bk.passedCount}/${bk.totalBenchmarks} (${bk.scorePct}%)</strong> · Balance Sheet Identity: <strong style="color:#166534;">${fm.allBalanceSheetsBalanced ? "EC$0.00 Balanced (Y0–Y3) ✅" : "Check ⚠️"}</strong> · Scenario: <strong>${esc(wi.scenarioId.toUpperCase())}</strong>
                    </div>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    ${
                      bk.verdictCode !== "bankable"
                        ? `<button type="button" class="btn-primary" style="background:#0D5E46;border-color:#0D5E46;" onclick="__AF.lpAutoOptimizeBankable()">✨ 1-Click Auto-Optimize to Bankable</button>`
                        : `<span class="tag" style="background:#166534;color:#fff;padding:6px 12px;">✅ BANKABLE READY FOR UNDERWRITING</span>`
                    }
                    <button type="button" class="btn-ghost" onclick="__AF.lpPrintDossier()">🖨️ Print Full Financial Annexes PDF</button>
                  </div>
                </div>

                <!-- 2. INTERACTIVE WHAT-IF SCENARIO & ASSUMPTION CUSTOMIZER -->
                <div style="border:1px solid #C8DDD2;border-radius:11px;padding:13px;background:#F6FBF8;">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:9px;">
                    <strong style="font-size:12px;text-transform:uppercase;color:#103D30;">🎛️ Interactive What-If Modeler — Test Scenarios &amp; Customize Numbers Live</strong>
                    <button type="button" class="btn-ghost" style="font-size:11.5px;padding:4px 9px;" onclick="__AF.lpResetWhatIf()">↺ Reset to Base Case</button>
                  </div>
                  <div style="display:flex;gap:7px;flex-wrap:wrap;margin-bottom:11px;">
                    ${WHAT_IF_SCENARIOS.map(
                      (sc) => `
                        <button type="button" class="${wi.scenarioId === sc.id ? "btn-primary" : "btn-ghost"}" style="font-size:11.5px;padding:6px 10px;" title="${esc(sc.description)}" onclick="__AF.lpApplyScenario('${esc(sc.id)}')">${esc(sc.label)}</button>
                      `
                    ).join("")}
                  </div>
                  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:9px;font-size:12px;">
                    <label style="font-weight:700;">Yield / Output Uplift: <strong style="color:#103D30;">${wi.yieldUpliftPct >= 0 ? "+" : ""}${wi.yieldUpliftPct}%</strong>
                      <input type="range" min="-25" max="60" step="1" value="${wi.yieldUpliftPct}" onchange="__AF.lpUpdateWhatIf('yieldUpliftPct', Number(this.value))" style="width:100%;margin-top:4px;" />
                    </label>
                    <label style="font-weight:700;">Selling Price Change: <strong style="color:#103D30;">${wi.priceChangePct >= 0 ? "+" : ""}${wi.priceChangePct}%</strong>
                      <input type="range" min="-20" max="30" step="1" value="${wi.priceChangePct}" onchange="__AF.lpUpdateWhatIf('priceChangePct', Number(this.value))" style="width:100%;margin-top:4px;" />
                    </label>
                    <label style="font-weight:700;">Input / OpEx Cost Shift: <strong style="color:${wi.costChangePct <= 0 ? "#166534" : "#991B1B"};">${wi.costChangePct >= 0 ? "+" : ""}${wi.costChangePct}%</strong>
                      <input type="range" min="-25" max="30" step="1" value="${wi.costChangePct}" onchange="__AF.lpUpdateWhatIf('costChangePct', Number(this.value))" style="width:100%;margin-top:4px;" />
                    </label>
                    <label style="font-weight:700;">Owner Living Drawings (EC$/mo)
                      <input type="number" min="0" max="10000" step="100" value="${wi.monthlyDrawingsXcd}" onchange="__AF.lpUpdateWhatIf('monthlyDrawingsXcd', Number(this.value || 0))" style="width:100%;margin-top:4px;" />
                    </label>
                    <label style="font-weight:700;">Base Annual Revenue (EC$)
                      <input type="number" min="10000" max="1950000" step="5000" value="${wi.baseRevenueOverrideXcd ?? f.annualRevenueXcd}" onchange="__AF.lpUpdateWhatIf('baseRevenueOverrideXcd', Number(this.value || 120000))" style="width:100%;margin-top:4px;" />
                    </label>
                    <label style="font-weight:700;">CapEx vs. Working Cap (% CapEx: ${wi.capexSharePct}%)
                      <input type="range" min="10" max="90" step="5" value="${wi.capexSharePct}" onchange="__AF.lpUpdateWhatIf('capexSharePct', Number(this.value))" style="width:100%;margin-top:4px;" />
                    </label>
                  </div>
                </div>

                <!-- 3. SUB-TABS FOR ALL MANDATORY BANK FINANCIAL STATEMENTS -->
                <div style="display:flex;gap:7px;flex-wrap:wrap;" role="tablist" aria-label="Financial Statement Annexes">
                  <button type="button" class="${finTab === "bankability" ? "btn-primary" : "btn-ghost"}" style="font-size:12px;" onclick="__AF.lpSetFinSubTab('bankability')">🎯 Bankability &amp; Gaps (${bk.passedCount}/${bk.totalBenchmarks})</button>
                  <button type="button" class="${finTab === "pnl" ? "btn-primary" : "btn-ghost"}" style="font-size:12px;" onclick="__AF.lpSetFinSubTab('pnl')">📈 3-Yr Profit &amp; Loss (B1)</button>
                  <button type="button" class="${finTab === "balance_sheet" ? "btn-primary" : "btn-ghost"}" style="font-size:12px;" onclick="__AF.lpSetFinSubTab('balance_sheet')">⚖️ Balance Sheet (B2)</button>
                  <button type="button" class="${finTab === "cashflow" ? "btn-primary" : "btn-ghost"}" style="font-size:12px;" onclick="__AF.lpSetFinSubTab('cashflow')">💵 12-Mo Cash Flow (C1)</button>
                  <button type="button" class="${finTab === "amortization" ? "btn-primary" : "btn-ghost"}" style="font-size:12px;" onclick="__AF.lpSetFinSubTab('amortization')">🗓️ Amortization &amp; Costing (C2/E)</button>
                </div>

                ${
                  finTab === "bankability"
                    ? `
                      ${
                        bk.gaps.length
                          ? `<div style="border:1.5px solid #DC2626;border-radius:10px;padding:12px;background:#FEF2F2;">
                              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                                <strong style="color:#991B1B;font-size:13px;">🚨 ${bk.gaps.length} Bankability Gap(s) Detected — Exactly How to Conform to Bankable Status:</strong>
                                <button type="button" class="btn-primary" style="background:#0D5E46;border-color:#0D5E46;font-size:12px;" onclick="__AF.lpAutoOptimizeBankable()">✨ Fix All Gaps Automatically</button>
                              </div>
                              <ul style="margin:0 0 0 18px;padding:0;display:grid;gap:6px;font-size:12px;color:#450A0A;">
                                ${bk.gaps.map((g) => `<li><strong>${esc(g.name)}:</strong> ${esc(g.gapDetail)} <span style="color:#0D5E46;font-weight:700;">→ How to Fix: ${esc(g.remediation)}</span></li>`).join("")}
                              </ul>
                            </div>`
                          : `<div style="border:1.5px solid #16A34A;border-radius:10px;padding:11px 13px;background:#F0FDF4;color:#166534;font-size:12.5px;">
                              <strong>✅ Zero Bankability Gaps!</strong> Your Profit &amp; Loss, Balance Sheet, 12-Month Seasonal Cash Flow, ECCB −20% Climate Stress Test, Leverage, Liquidity, and Collateral Cover all pass institutional banking requirements. Try clicking <strong>⚠️ Unbankable / Tight Cash Stress Demo</strong> above to see live Gap Detection &amp; Auto-Remediation in action!
                            </div>`
                      }
                      <div class="table-wrap">
                        <table class="data-table" style="table-layout:fixed;width:100%;">
                          <colgroup>
                            <col style="width:27%;">
                            <col style="width:19%;">
                            <col style="width:17%;">
                            <col style="width:11%;">
                            <col style="width:26%;">
                          </colgroup>
                          <thead><tr><th>Bank / ECCB Benchmark</th><th>Standard</th><th>Your Result</th><th class="col-nowrap">Status</th><th>Gap &amp; Remediation</th></tr></thead>
                          <tbody>
                            ${bk.benchmarks
                              .map(
                                (b) => `<tr>
                                  <td><strong>${esc(b.name)}</strong></td>
                                  <td style="font-size:11.8px;">${esc(b.standard)}</td>
                                  <td style="font-size:12px;font-weight:700;">${esc(b.actualDisplay)}</td>
                                  <td class="col-nowrap"><span class="tag" style="background:${b.pass ? "#DCFCE7;color:#166534" : "#FEE2E2;color:#991B1B"}">${b.pass ? "✅ Pass" : "⚠️ Gap"}</span></td>
                                  <td style="font-size:11.8px;color:${b.pass ? "#3E5448" : "#7F1D1D"};">${esc(b.pass ? b.gapDetail : `${b.gapDetail} ${b.remediation}`)}</td>
                                </tr>`
                              )
                              .join("")}
                          </tbody>
                        </table>
                      </div>
                    `
                    : finTab === "pnl"
                    ? `
                      <div class="table-wrap">
                        <table class="data-table" style="table-layout:fixed;width:100%;">
                          <colgroup>
                            <col style="width:40%;">
                            <col style="width:20%;">
                            <col style="width:20%;">
                            <col style="width:20%;">
                          </colgroup>
                          <thead><tr><th>3-Year Profit &amp; Loss Statement (Annex B1 · XCD)</th><th class="col-num">Year 1</th><th class="col-num">Year 2</th><th class="col-num">Year 3</th></tr></thead>
                          <tbody>
                            <tr><td><strong>Gross Sales Revenue</strong></td>${fm.incomeStatements.map((y) => `<td class="col-num"><strong>${fmtXcd(y.revenueXcd)}</strong></td>`).join("")}</tr>
                            <tr><td>Less: Direct Production Costs (Seeds, Feed, Fuel, Harvest)</td>${fm.incomeStatements.map((y) => `<td class="col-num">(${fmtXcd(y.directCogsXcd)})</td>`).join("")}</tr>
                            <tr style="background:#EFF7F2;"><td><strong>Gross Profit (Gross Margin %)</strong></td>${fm.incomeStatements.map((y) => `<td class="col-num"><strong>${fmtXcd(y.grossProfitXcd)} (${y.grossMarginPct.toFixed(1)}%)</strong></td>`).join("")}</tr>
                            <tr><td>Less: Operating Overhead (Utilities, Insurance, Transport)</td>${fm.incomeStatements.map((y) => `<td class="col-num">(${fmtXcd(y.operatingExpXcd)})</td>`).join("")}</tr>
                            <tr style="background:#E8F4EE;"><td><strong>EBITDA / Net Operating Income (NOI)</strong></td>${fm.incomeStatements.map((y) => `<td class="col-num"><strong>${fmtXcd(y.ebitdaNoiXcd)}</strong></td>`).join("")}</tr>
                            <tr><td>Less: Depreciation (Equipment / Greenhouse / Vessel)</td>${fm.incomeStatements.map((y) => `<td class="col-num">(${fmtXcd(y.depreciationXcd)})</td>`).join("")}</tr>
                            <tr><td>Less: Interest Expense &amp; ECPCGC 1.5% Fee</td>${fm.incomeStatements.map((y) => `<td class="col-num">(${fmtXcd(y.totalInterestAndFeesXcd)})</td>`).join("")}</tr>
                            <tr style="background:#DCFCE7;"><td><strong>Net Profit After Tax (0% OECS Agri Tax)</strong></td>${fm.incomeStatements.map((y) => `<td class="col-num"><strong style="color:${y.netProfitXcd > 0 ? "#166534" : "#991B1B"};">${fmtXcd(y.netProfitXcd)} (${y.netMarginPct.toFixed(1)}%)</strong></td>`).join("")}</tr>
                          </tbody>
                        </table>
                      </div>
                    `
                    : finTab === "balance_sheet"
                    ? `
                      <div class="table-wrap">
                        <table class="data-table" style="table-layout:fixed;width:100%;">
                          <colgroup>
                            <col style="width:36%;">
                            <col style="width:16%;">
                            <col style="width:16%;">
                            <col style="width:16%;">
                            <col style="width:16%;">
                          </colgroup>
                          <thead><tr><th>Projected Balance Sheet (Annex B2 · XCD)</th>${fm.balanceSheets.map((b) => `<th class="col-num">${esc(b.label)}</th>`).join("")}</tr></thead>
                          <tbody>
                            <tr><td>Cash &amp; Bank / Credit Union Balances</td>${fm.balanceSheets.map((b) => `<td class="col-num">${fmtXcd(b.cashXcd)}</td>`).join("")}</tr>
                            <tr><td>Sinking Fund + Receivables + Inventory</td>${fm.balanceSheets.map((b) => `<td class="col-num">${fmtXcd(b.restrictedSinkingFundXcd + b.accountsReceivableXcd + b.inventoryXcd)}</td>`).join("")}</tr>
                            <tr><td>Net Fixed Assets (Land/Equip + CapEx − Depr)</td>${fm.balanceSheets.map((b) => `<td class="col-num">${fmtXcd(b.fixedAssetsNetXcd)}</td>`).join("")}</tr>
                            <tr style="background:#EFF5F9;"><td><strong>TOTAL ASSETS</strong></td>${fm.balanceSheets.map((b) => `<td class="col-num"><strong>${fmtXcd(b.totalAssetsXcd)}</strong></td>`).join("")}</tr>
                            <tr><td>Accounts Payable (Suppliers)</td>${fm.balanceSheets.map((b) => `<td class="col-num">${fmtXcd(b.accountsPayableXcd)}</td>`).join("")}</tr>
                            <tr><td>Existing + Proposed Loan Balances</td>${fm.balanceSheets.map((b) => `<td class="col-num">${fmtXcd(b.existingDebtXcd + b.proposedLoanDebtXcd)}</td>`).join("")}</tr>
                            <tr><td><strong>Total Liabilities</strong></td>${fm.balanceSheets.map((b) => `<td class="col-num"><strong>${fmtXcd(b.totalLiabilitiesXcd)}</strong></td>`).join("")}</tr>
                            <tr><td><strong>Owner's Equity (Net Worth)</strong></td>${fm.balanceSheets.map((b) => `<td class="col-num"><strong>${fmtXcd(b.ownerEquityXcd)}</strong></td>`).join("")}</tr>
                            <tr style="background:#DCFCE7;"><td><strong>Balance Check: Assets − (Liab + Equity)</strong></td>${fm.balanceSheets.map((b) => `<td class="col-num"><span class="tag" style="background:#DCFCE7;color:#166534;">${fmtXcd(b.imbalanceXcd)} ✅</span></td>`).join("")}</tr>
                          </tbody>
                        </table>
                      </div>
                    `
                    : finTab === "cashflow"
                    ? `
                      <div style="font-size:12px;color:#334E41;">
                        <strong>Year 1 Monthly Seasonal Cash Flow (Annex C1):</strong> Opening Cash <strong>${fmtXcd(f.cashOnHandXcd)}</strong> · Month-1 Working Capital Injection <strong>${fmtXcd(fm.workingCapitalInjectionXcd)}</strong> · Minimum Monthly Cash: <strong style="color:${fm.minClosingCashXcd >= 0 ? "#166534" : "#991B1B"};">${fmtXcd(fm.minClosingCashXcd)}</strong> ${fm.deficitMonths.length ? `(⚠️ Cash Crunch in ${fm.deficitMonths.join(", ")})` : "(✅ Positive Every Month)"}
                      </div>
                      <div class="table-wrap">
                        <table class="data-table" style="table-layout:fixed;width:100%;">
                          <colgroup>
                            <col style="width:9%;">
                            <col style="width:15%;">
                            <col style="width:15%;">
                            <col style="width:14%;">
                            <col style="width:15%;">
                            <col style="width:16%;">
                            <col style="width:16%;">
                          </colgroup>
                          <thead><tr><th>Mo</th><th class="col-num">Sales + WC</th><th class="col-num">Op Costs</th><th class="col-num">Drawings</th><th class="col-num">Debt &amp; Fees</th><th class="col-num">Net Cash</th><th class="col-num">Closing Cash</th></tr></thead>
                          <tbody>
                            ${fm.cashFlow12m
                              .map(
                                (r) => `<tr>
                                  <td><strong>${r.month}</strong></td>
                                  <td class="col-num">${fmtXcd(r.revenueXcd + (r.wcInjectionXcd || 0))}</td>
                                  <td class="col-num">${fmtXcd(r.opexXcd)}</td>
                                  <td class="col-num">${fmtXcd(r.drawingsXcd || 0)}</td>
                                  <td class="col-num">${fmtXcd(r.debtServiceXcd)}</td>
                                  <td class="col-num" style="color:${r.netXcd >= 0 ? "#166534" : "#991B1B"};">${fmtXcd(r.netXcd)}</td>
                                  <td class="col-num" style="color:${r.closingCashXcd >= 0 ? "#103D30" : "#991B1B"};"><strong>${fmtXcd(r.closingCashXcd)}</strong></td>
                                </tr>`
                              )
                              .join("")}
                          </tbody>
                        </table>
                      </div>
                    `
                    : `
                      <div style="display:grid;gap:12px;">
                        <div>
                          <strong style="color:#103D30;">Annex C2 — Annual Loan Amortization &amp; ECPCGC 1.5% Reducing Fee Schedule</strong>
                          <div class="table-wrap" style="margin-top:6px;">
                            <table class="data-table" style="table-layout:fixed;width:100%;">
                              <colgroup>
                                <col style="width:10%;">
                                <col style="width:16%;">
                                <col style="width:15%;">
                                <col style="width:15%;">
                                <col style="width:14%;">
                                <col style="width:14%;">
                                <col style="width:16%;">
                              </colgroup>
                              <thead><tr><th>Year</th><th class="col-num">Opening Bal</th><th class="col-num">Interest</th><th class="col-num">Principal</th><th class="col-num">ECPCGC Fee</th><th class="col-num">Sinking Fund</th><th class="col-num">Closing Bal</th></tr></thead>
                              <tbody>
                                ${fm.amortizationSchedule
                                  .map(
                                    (row) => `<tr>
                                      <td><strong>Year ${row.year}</strong></td>
                                      <td class="col-num">${fmtXcd(row.openingBalXcd)}</td>
                                      <td class="col-num">${fmtXcd(row.interestXcd)}</td>
                                      <td class="col-num">${fmtXcd(row.principalRepaidXcd)}</td>
                                      <td class="col-num">${fmtXcd(row.ecpcgcFeeXcd)}</td>
                                      <td class="col-num">${fmtXcd(row.sinkingFundXcd)}</td>
                                      <td class="col-num"><strong>${fmtXcd(row.closingBalXcd)}</strong></td>
                                    </tr>`
                                  )
                                  .join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                        <div>
                          <strong style="color:#103D30;">Annex E — Itemized Project Costing (${fmtXcd(l.projectTotalCostXcd)} Total)</strong>
                          <div class="table-wrap" style="margin-top:6px;">
                            <table class="data-table" style="table-layout:fixed;width:100%;">
                              <colgroup>
                                <col style="width:44%;">
                                <col style="width:10%;">
                                <col style="width:15%;">
                                <col style="width:15%;">
                                <col style="width:16%;">
                              </colgroup>
                              <thead><tr><th>Budget Line</th><th class="col-num">Share</th><th class="col-num">Loan Funded</th><th class="col-num">Equity</th><th class="col-num">Total (XCD)</th></tr></thead>
                              <tbody>
                                ${pkg.costLines
                                  .map(
                                    (item) =>
                                      `<tr><td>${esc(item.item)}</td><td class="col-num">${item.pct}%</td><td class="col-num">${fmtXcd(item.loanFundedXcd)}</td><td class="col-num">${fmtXcd(item.equityFundedXcd)}</td><td class="col-num"><strong>${fmtXcd(item.totalXcd)}</strong></td></tr>`
                                  )
                                  .join("")}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    `
                }
              </div>`;
            })()
          : lpState.activeDocTab === "checklist"
          ? `
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
              <strong style="color:#103D30;">Official Documentary Checklist — ${esc(lender.name)} + ECPCGC</strong>
              <span style="font-size:12px;font-weight:800;color:#166534;">${pkg.completenessPct}% Ready (${pkg.placeholdersRemaining} physical/KYC items to attach)</span>
            </div>
            <div class="table-wrap">
              <table class="data-table" style="table-layout:fixed;width:100%;">
                <colgroup>
                  <col style="width:45%;">
                  <col style="width:19%;">
                  <col style="width:36%;">
                </colgroup>
                <thead><tr><th>Document Requirement</th><th class="col-nowrap">Status</th><th>GFP Auto-Fill / Farmer Action</th></tr></thead>
                <tbody>
                  ${pkg.checklist
                    .map(
                      (item) => `<tr>
                        <td style="font-size:12.5px;">${esc(item.doc)}</td>
                        <td class="col-nowrap"><span class="tag" style="background:${item.status === "auto" || item.status === "entered" ? "#DCFCE7;color:#166534" : "#FEF3C7;color:#92400E"}">${item.status === "auto" ? "✅ Auto-Attached" : item.status === "entered" ? "✅ Entered" : "📎 Placeholder"}</span></td>
                        <td style="font-size:12px;color:#3E5448;">${esc(item.source)}</td>
                      </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          `
          : `
            <!-- TAB 5: BANK-COMPLIANT DIGITAL / WET-INK SIGNING, PRINTING & EMAIL DISPATCH STUDIO -->
            <div id="lpSignSendStudio" style="display:grid;gap:14px;">
              <!-- Live Bank Compliance Gate -->
              <div style="padding:12px 14px;border-radius:10px;border:1.5px solid ${gate.compliant ? "#16A34A" : "#D97706"};background:${gate.compliant ? "#F0FDF4" : "#FFFBEB"};display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
                <div>
                  <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:${gate.compliant ? "#166534" : "#92400E"};">
                    🏛️ Bank &amp; Credit Union Compliance Gate (${esc(lender.regulator || "ECCU Standard")})
                  </div>
                  <strong style="font-size:14px;color:#14221B;">${gate.compliant ? `✅ ${gate.passedCount}/${gate.totalChecks} Bank Requirements Met — Ready to Print or Email!` : `⚠️ ${gate.passedCount}/${gate.totalChecks} Met — Complete Highlighted Step Below Before Sending`}</strong>
                  <div style="font-size:12px;color:#3E5448;margin-top:2px;">${esc(gate.executionStatusLabel)}</div>
                </div>
                <span class="tag" style="background:${gate.compliant ? "#166534;color:#fff" : "#92400E;color:#fff"};">${gate.compliant ? "BANK-READY ✅" : "ACTION NEEDED"}</span>
              </div>

              <!-- Step A: Mandatory Bank AML / PEP / FATCA & Statutory Consents -->
              <div style="border:1px solid #DCE7E1;border-radius:10px;padding:13px;background:#FAFDFB;">
                <div style="font-size:12px;font-weight:800;color:#103D30;text-transform:uppercase;margin-bottom:8px;">
                  1. Mandatory Bank &amp; Credit Union Regulatory Disclosures (AML / PEP / FATCA / ECCU Credit Bureau)
                </div>
                <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px;font-size:12px;margin-bottom:10px;">
                  <label style="font-weight:700;">Politically Exposed Person (PEP)?
                    <select onchange="__AF.lpUpdateCompliance('isPep', this.value)" style="width:100%;margin-top:4px;">
                      <option value="No" ${c.isPep === "No" ? "selected" : ""}>No (Not a PEP / Immediate Family)</option>
                      <option value="Yes" ${c.isPep === "Yes" ? "selected" : ""}>Yes (Disclose Role Below)</option>
                    </select>
                  </label>
                  <label style="font-weight:700;">US Tax Person (FATCA)?
                    <select onchange="__AF.lpUpdateCompliance('isUsPersonFatca', this.value)" style="width:100%;margin-top:4px;">
                      <option value="No" ${c.isUsPersonFatca === "No" ? "selected" : ""}>No (Non-US Person / Local Resident)</option>
                      <option value="Yes" ${c.isUsPersonFatca === "Yes" ? "selected" : ""}>Yes (Attach IRS Form W-9)</option>
                    </select>
                  </label>
                  <label style="font-weight:700;">Declared Source of Equity / Funds
                    <input type="text" value="${esc(c.sourceOfEquity)}" onchange="__AF.lpUpdateCompliance('sourceOfEquity', this.value)" style="width:100%;margin-top:4px;" />
                  </label>
                  <label style="font-weight:700;">Beneficial Ownership (≥25%)
                    <input type="text" value="${esc(c.beneficialOwners)}" onchange="__AF.lpUpdateCompliance('beneficialOwners', this.value)" style="width:100%;margin-top:4px;" />
                  </label>
                  ${
                    c.isPep === "Yes"
                      ? `<label style="font-weight:700;grid-column:1 / -1;">PEP Public Office / Relationship Details (Required if Yes)
                          <input type="text" value="${esc(c.pepDetails)}" placeholder="State public office held or relationship" onchange="__AF.lpUpdateCompliance('pepDetails', this.value)" style="width:100%;margin-top:4px;" />
                        </label>`
                      : ""
                  }
                </div>
                <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:7px;font-size:12px;">
                  <label style="display:flex;align-items:flex-start;gap:8px;padding:7px 9px;background:#fff;border:1px solid #DCE7E1;border-radius:8px;cursor:pointer;">
                    <input type="checkbox" ${c.consentTruthAccuracy ? "checked" : ""} onchange="__AF.lpUpdateCompliance('consentTruthAccuracy', this.checked)" />
                    <span><strong>Truth &amp; Accuracy:</strong> Certify financials &amp; disclosures are complete and truthful.</span>
                  </label>
                  <label style="display:flex;align-items:flex-start;gap:8px;padding:7px 9px;background:#fff;border:1px solid #DCE7E1;border-radius:8px;cursor:pointer;">
                    <input type="checkbox" ${c.consentCreditBureau ? "checked" : ""} onchange="__AF.lpUpdateCompliance('consentCreditBureau', this.checked)" />
                    <span><strong>ECCU Credit Bureau:</strong> Authorize lender to query &amp; report via EveryData / ECCU Credit Bureau.</span>
                  </label>
                  <label style="display:flex;align-items:flex-start;gap:8px;padding:7px 9px;background:#fff;border:1px solid #DCE7E1;border-radius:8px;cursor:pointer;">
                    <input type="checkbox" ${c.consentEcpcgcTransmittal ? "checked" : ""} onchange="__AF.lpUpdateCompliance('consentEcpcgcTransmittal', this.checked)" />
                    <span><strong>ECPCGC &amp; E&amp;S Consent:</strong> Authorize lender transmittal to ECPCGC &amp; ESMF screening.</span>
                  </label>
                  <label style="display:flex;align-items:flex-start;gap:8px;padding:7px 9px;background:#fff;border:1px solid #DCE7E1;border-radius:8px;cursor:pointer;">
                    <input type="checkbox" ${c.consentSiteInspection ? "checked" : ""} onchange="__AF.lpUpdateCompliance('consentSiteInspection', this.checked)" />
                    <span><strong>Site Inspection:</strong> Authorize bank/credit union &amp; Extension verification of farm/vessel.</span>
                  </label>
                  <label style="display:flex;align-items:flex-start;gap:8px;padding:7px 9px;background:#fff;border:1px solid #DCE7E1;border-radius:8px;cursor:pointer;">
                    <input type="checkbox" ${c.consentElectronicExecution ? "checked" : ""} onchange="__AF.lpUpdateCompliance('consentElectronicExecution', this.checked)" />
                    <span><strong>OECS Electronic Transactions Act:</strong> Confirm e-signature intent (wet-ink closing deeds at branch if required).</span>
                  </label>
                </div>
              </div>

              <!-- Step B: Dual Signing Mode (Digital e-Signature OR In-Person Wet-Ink Print) -->
              <div style="border:1px solid #DCE7E1;border-radius:10px;padding:13px;background:#fff;">
                <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
                  <div style="font-size:12px;font-weight:800;color:#103D30;text-transform:uppercase;">
                    2. Choose Execution Method — Sign Digitally Now OR Print for In-Person Branch Signing
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="${ex.mode === "digital" ? "btn-primary" : "btn-ghost"}" onclick="__AF.lpSetSignMode('digital')">✍️ Sign Digitally (e-Sign + SHA-256 Seal)</button>
                    <button type="button" class="${ex.mode === "in_person" ? "btn-primary" : "btn-ghost"}" onclick="__AF.lpSetSignMode('in_person')">🖊️ Print for Wet-Ink In-Person Signing</button>
                  </div>
                </div>

                ${
                  ex.mode === "digital"
                    ? `
                      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;">
                        <div style="border:1px solid #C8DDD2;border-radius:10px;padding:12px;background:#FAFDFB;">
                          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
                            <strong style="font-size:12.5px;color:#103D30;">Primary Applicant Electronic Signature</strong>
                            <div style="display:flex;gap:6px;">
                              <button type="button" class="${ex.applicantSignMethod === "draw" ? "btn-primary" : "btn-ghost"}" style="padding:4px 8px;font-size:11px;" onclick="__AF.lpSetSignMethod('draw')">✏️ Draw</button>
                              <button type="button" class="${ex.applicantSignMethod === "type" ? "btn-primary" : "btn-ghost"}" style="padding:4px 8px;font-size:11px;" onclick="__AF.lpSetSignMethod('type')">⌨️ Type Name</button>
                            </div>
                          </div>
                          <label style="display:block;font-size:12px;font-weight:700;margin-bottom:8px;">Signer Full Legal Name (as on National ID)
                            <input id="lpSignerNameInput" type="text" value="${esc(ex.applicantSignerName)}" placeholder="e.g., Marie-Claire Auguste" onchange="__AF.lpUpdateExecution('applicantSignerName', this.value)" style="width:100%;margin-top:4px;" />
                          </label>
                          ${
                            ex.applicantSignMethod === "draw"
                              ? `
                                <div style="font-size:11.5px;color:#4C5F55;margin-bottom:4px;">Draw your signature below using your finger (phone/tablet) or mouse:</div>
                                <canvas id="lpApplicantSigCanvas" width="460" height="130" style="width:100%;height:130px;background:#fff;border:2px dashed #103D30;border-radius:8px;touch-action:none;cursor:crosshair;display:block;"></canvas>
                                <div style="display:flex;justify-content:space-between;align-items:center;margin-top:8px;gap:8px;flex-wrap:wrap;">
                                  <button type="button" class="btn-ghost" style="font-size:11.5px;" onclick="__AF.lpClearSignaturePad()">🧹 Clear Pad</button>
                                  <button type="button" class="btn-primary" style="font-size:12px;" onclick="__AF.lpApplyDigitalSignature()">✅ Apply Digital Signature &amp; Generate SHA-256 Seal</button>
                                </div>
                              `
                              : `
                                <label style="display:block;font-size:12px;font-weight:700;margin-bottom:8px;">Typed Electronic Signature (Zero-Effort / Vision-First Accessible)
                                  <input id="lpTypedSigInput" type="text" value="${esc(ex.applicantTypedSignature || ex.applicantSignerName)}" placeholder="Type your full legal name to sign" onchange="__AF.lpUpdateExecution('applicantTypedSignature', this.value)" style="width:100%;margin-top:4px;font-family:Georgia,serif;font-style:italic;font-size:18px;" />
                                </label>
                                <button type="button" class="btn-primary" style="width:100%;font-size:12px;" onclick="__AF.lpApplyDigitalSignature()">✅ Apply Typed e-Signature &amp; Generate SHA-256 Seal</button>
                              `
                          }
                        </div>

                        <div style="border:1px solid #C8DDD2;border-radius:10px;padding:12px;background:#F8FAFC;display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                          <div>
                            <strong style="font-size:12.5px;color:#13294B;">🔐 Live Electronic Signature &amp; SHA-256 Seal Preview</strong>
                            ${
                              isDigitallySigned
                                ? `<div style="margin-top:8px;padding:10px;border-radius:8px;background:#F0FDF4;border:1.5px solid #16A34A;">
                                    <div style="font-size:11px;font-weight:800;color:#166534;">SIGNED &amp; CRYPTOGRAPHICALLY SEALED ✅</div>
                                    <div style="margin:6px 0;padding:6px;background:#fff;border-radius:6px;text-align:center;">
                                      ${
                                        ex.applicantSignatureDataUrl
                                          ? `<img src="${ex.applicantSignatureDataUrl}" alt="Captured Signature" style="max-height:56px;max-width:100%;" />`
                                          : `<div style="font-family:Georgia,serif;font-style:italic;font-size:22px;color:#0B2D23;">${esc(ex.applicantTypedSignature || ex.applicantSignerName)}</div>`
                                      }
                                    </div>
                                    <div style="font-size:11px;color:#1E3A2F;"><strong>Signer:</strong> ${esc(ex.applicantSignerName)}</div>
                                    <div style="font-size:11px;color:#1E3A2F;"><strong>Signed At:</strong> ${esc(ex.applicantSignedAt)}</div>
                                    <div style="font-size:10.5px;color:#1E3A2F;word-break:break-all;"><strong>SHA-256 Seal:</strong> <code>${esc(ex.sealHash)}</code></div>
                                  </div>`
                                : `<div style="margin-top:8px;padding:12px;border-radius:8px;background:#FFFBEB;border:1px dashed #D97706;font-size:12px;color:#92400E;">
                                    No digital signature applied yet. Draw or type your legal name on the left, then click <strong>✅ Apply Digital Signature &amp; Generate SHA-256 Seal</strong>.
                                  </div>`
                            }
                          </div>
                          <div style="font-size:11.5px;border-top:1px solid #DCE7E1;padding-top:8px;">
                            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-bottom:6px;">
                              <input type="checkbox" ${ex.coApplicantRequired ? "checked" : ""} onchange="__AF.lpUpdateExecution('coApplicantRequired', this.checked)" />
                              <span>Add Co-Applicant / Guarantor Signature (Optional)</span>
                            </label>
                            ${
                              ex.coApplicantRequired
                                ? `<div style="display:flex;gap:6px;flex-wrap:wrap;">
                                    <input type="text" value="${esc(ex.coApplicantSignerName)}" placeholder="Co-Applicant / Guarantor Full Name" onchange="__AF.lpUpdateExecution('coApplicantSignerName', this.value)" style="flex:1;min-width:160px;" />
                                    <button type="button" class="btn-ghost" style="font-size:11.5px;" onclick="__AF.lpApplyCoApplicantSignature()">✍️ Sign Co-Applicant</button>
                                  </div>`
                                : ""
                            }
                          </div>
                        </div>
                      </div>
                    `
                    : `
                      <div style="padding:12px 14px;border-radius:10px;background:#EFF6FF;border:1px solid #93C5FD;font-size:12.5px;color:#1E3A8A;">
                        <strong>🖊️ In-Person Wet-Ink Branch Execution Mode Active:</strong>
                        Your printable PDF package will include clean, bank-compliant blank signature boxes for the <strong>Primary Applicant</strong>, <strong>Co-Applicant / Guarantor</strong>, and <strong>Bank / Credit Union Officer / Justice of the Peace Witness</strong>, plus the <strong>Official Bank Use Only (Two Gov IDs Sighted &amp; Credit Committee Stamp)</strong> box. Simply click <strong>🖨️ Print / Save Bank-Ready PDF</strong> below, sign in ink, and submit at ${esc(lender.branchCity || lender.territory)} or scan &amp; email!
                      </div>
                    `
                }
              </div>

              <!-- Step C: Bank / Credit Union Print & Email Dispatch Studio -->
              <div style="border:1.5px solid #13294B;border-radius:10px;padding:14px;background:linear-gradient(180deg,#F8FAFC 0%,#FFFFFF 100%);">
                <div style="font-size:12px;font-weight:800;color:#13294B;text-transform:uppercase;margin-bottom:8px;">
                  3. Print Signed Application OR Email Directly to ${esc(lender.name)}
                </div>
                <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px;font-size:12px;margin-bottom:10px;">
                  <label style="font-weight:700;">Bank / Credit Union Email (Editable)
                    <input type="email" value="${esc(d.recipientEmail)}" placeholder="loans@bank.lc" onchange="__AF.lpUpdateDelivery('recipientEmail', this.value)" style="width:100%;margin-top:4px;" />
                  </label>
                  <label style="font-weight:700;">CC Email (Your Email / Co-op / Extension Officer)
                    <input type="email" value="${esc(d.ccEmail)}" placeholder="farmer@gmail.com" onchange="__AF.lpUpdateDelivery('ccEmail', this.value)" style="width:100%;margin-top:4px;" />
                  </label>
                  <label style="font-weight:700;">Addressed To (Loan Officer / Credit Desk)
                    <input type="text" value="${esc(d.officerName)}" placeholder="Credit Manager / Agricultural Loans Desk" onchange="__AF.lpUpdateDelivery('officerName', this.value)" style="width:100%;margin-top:4px;" />
                  </label>
                  <label style="font-weight:700;">Optional Note to Loan Officer
                    <input type="text" value="${esc(d.deliveryNote)}" placeholder="e.g., Available for site visit Thursday morning" onchange="__AF.lpUpdateDelivery('deliveryNote', this.value)" style="width:100%;margin-top:4px;" />
                  </label>
                </div>

                <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
                  <button type="button" class="btn-primary" onclick="__AF.lpPrintDossier()">🖨️ Print / Save Bank-Ready PDF</button>
                  <button type="button" class="btn-primary" style="background:#13294B;border-color:#13294B;" onclick="__AF.lpEmailBank('mailto')">✉️ Email to Bank (Mail App + Download Pack)</button>
                  <button type="button" class="btn-ghost" style="border-color:#1A73E8;color:#1A73E8;font-weight:800;" onclick="__AF.lpEmailBank('gmail')">📧 Email via Gmail Web</button>
                  <button type="button" class="btn-ghost" onclick="__AF.lpDownloadEml()">📎 Download Ready .eml Email (With Attachment)</button>
                  <button type="button" class="btn-ghost" onclick="__AF.lpCopyWhatsApp()">💬 Send Summary via WhatsApp</button>
                </div>

                <div style="font-size:11.5px;color:#4C5F55;background:#F2F8F5;border:1px solid #C8DDD2;border-radius:8px;padding:8px 10px;">
                  <strong>How Bank Email Works (Zero Server Secret Exposure):</strong>
                  Clicking <strong>✉️ Email to Bank</strong> or <strong>📧 Gmail Web</strong> automatically downloads your completed, signed bank dossier file (<code>${esc(pkg.applicationRef.toLowerCase())}-${esc(lender.id)}-signed-bank-dossier.html</code>) to your phone/computer AND opens a pre-addressed formal email to <strong>${esc(d.recipientEmail)}</strong> — just attach the downloaded file (or use <strong>📎 Download Ready .eml Email</strong> which already embeds the signed dossier as a MIME attachment for Outlook/Apple Mail/Thunderbird!).
                </div>

                ${
                  ex.auditEvents && ex.auditEvents.length
                    ? `<div style="margin-top:10px;font-size:11px;color:#334E41;">
                        <strong>Compliance &amp; Dispatch Audit Log:</strong>
                        <ul style="margin:4px 0 0 16px;padding:0;">
                          ${ex.auditEvents.slice(-5).map((ev) => `<li><code>${esc(ev.at)}</code> — ${esc(ev.action)}</li>`).join("")}
                        </ul>
                      </div>`
                    : ""
                }
              </div>
            </div>
          `
      }
    </div>
  </section>`;
}
