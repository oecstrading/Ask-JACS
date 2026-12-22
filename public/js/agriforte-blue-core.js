/**
 * GFP-Grow, Finance Prosper Green & Blue Economy — Core Blue ERP, Aquaculture, Enterprise Passport,
 * Marine Assets & Crew, Marine Weather/Safety, and Saint Lucia 50-Enterprise Pilot Dataset
 * (Development Bible V3.0 · Prompts 36–41)
 *
 * Portable domain module (ZERO Firebase SDK dependency).
 * Integrates directly with the single authoritative double-entry ledger (`agriforte-accounting.js`).
 */

import { postJournal, toMinor, fromMinor } from "./agriforte-accounting.js";
import { computeDeterministicHash } from "./agriforte-credit-union.js";

export const SAINT_LUCIA_LANDING_SITES = [
  { id: "dennery", name: "Dennery Fisheries Complex", parish: "Dennery", lat: 13.914, lng: -60.891 },
  { id: "vieux_fort", name: "Vieux Fort Fisheries Complex", parish: "Vieux Fort", lat: 13.719, lng: -60.953 },
  { id: "laborie", name: "Laborie Bay Landing Site", parish: "Laborie", lat: 13.750, lng: -60.994 },
  { id: "choiseul", name: "Choiseul Landing Site", parish: "Choiseul", lat: 13.772, lng: -61.050 },
  { id: "soufriere", name: "Soufrière Bay Landing Site", parish: "Soufrière", lat: 13.856, lng: -61.057 },
  { id: "castries", name: "Castries Fisheries Complex", parish: "Castries", lat: 14.011, lng: -60.991 },
  { id: "gros_islet", name: "Gros Islet / Rodney Bay", parish: "Gros Islet", lat: 14.078, lng: -60.954 },
  { id: "praslin", name: "Praslin Seamoss Bay", parish: "Micoud", lat: 13.876, lng: -60.896 },
];

export const FISHERIES_SPECIES_CATALOG = [
  { id: "mahi_mahi", name: "Dolphinfish (Mahi-Mahi / Dorado)", unit: "lb", refPriceXcd: 12.0, minSizeCm: 45 },
  { id: "yellowfin_tuna", name: "Yellowfin Tuna", unit: "lb", refPriceXcd: 14.5, minSizeCm: 55 },
  { id: "kingfish", name: "Wahoo / Kingfish", unit: "lb", refPriceXcd: 13.0, minSizeCm: 50 },
  { id: "red_snapper", name: "Red Snapper (Pot/Line)", unit: "lb", refPriceXcd: 15.0, minSizeCm: 30 },
  { id: "spiny_lobster", name: "Caribbean Spiny Lobster (Seasonal)", unit: "lb", refPriceXcd: 28.0, minSizeCm: 9.5 },
  { id: "queen_conch", name: "Queen Conch (Lambi · Regulated)", unit: "lb", refPriceXcd: 18.0, minSizeCm: 18 },
];

/**
 * Prompt 36 & 55: Saint Lucia Integrated Green & Blue Economy Pilot Dataset
 * Exactly 30 Fictional Farmers (Green) + 20 Fictional Fisheries/Aquaculture/Seaweed Enterprises (Blue)
 * = 50 Enterprises, plus separate fictional Cooperative, Credit Union, and Insurer profiles.
 */
export function createSaintLuciaGreenBluePilotDataset() {
  const greenParishes = ["Dennery", "Mabouya Valley", "Micoud", "Laborie", "Soufrière", "Choiseul", "Babonneau", "Vieux Fort"];
  const greenCrops = ["Roma Tomatoes", "Sweet Peppers", "Dasheen / Taro", "Yellow Yam", "Plantains", "Broiler Poultry"];
  const enterprises = [];

  for (let i = 1; i <= 30; i += 1) {
    const parish = greenParishes[(i - 1) % greenParishes.length];
    const primaryActivity = greenCrops[(i - 1) % greenCrops.length];
    const annualRevenueXcd = i === 1 ? 120000 : Math.round(42000 + ((i * 5300) % 78000));
    const annualCostXcd = i === 1 ? 85000 : Math.round(annualRevenueXcd * 0.68);
    enterprises.push({
      id: `SLU-GRN-${String(i).padStart(2, "0")}`,
      economy: "green",
      enterpriseType: i % 6 === 0 ? "livestock_poultry" : "crop_farm",
      name: i === 1 ? "Green Valley Farm (Fictional Pilot Anchor)" : `${parish} Green Growers #${i} (Fictional)`,
      ownerName: `Farmer ${String(i).padStart(2, "0")} (Fictional)`,
      parish,
      primaryActivity,
      acresOrUnits: i === 1 ? "5.0 acres" : `${(1.8 + (i % 6) * 0.6).toFixed(1)} acres`,
      annualRevenueXcd,
      annualCostXcd,
      annualSurplusXcd: annualRevenueXcd - annualCostXcd,
      passportStatus: i % 5 === 0 ? "pending" : "externally_verified",
      consentActive: i !== 29,
      isFictionalDemo: true,
    });
  }

  const blueTypes = [
    "artisanal_fisheries",
    "vessel_owner",
    "artisanal_fisheries",
    "aquaculture_tilapia",
    "seaweed_seamoss",
  ];
  for (let j = 1; j <= 20; j += 1) {
    const bType = blueTypes[(j - 1) % blueTypes.length];
    const site = SAINT_LUCIA_LANDING_SITES[(j - 1) % SAINT_LUCIA_LANDING_SITES.length];
    const annualRevenueXcd =
      j === 1
        ? 148000
        : bType === "seaweed_seamoss"
        ? Math.round(52000 + j * 1400)
        : bType === "aquaculture_tilapia"
        ? Math.round(68000 + j * 1800)
        : Math.round(84000 + ((j * 4900) % 72000));
    const annualCostXcd = Math.round(annualRevenueXcd * (bType === "seaweed_seamoss" ? 0.56 : 0.64));
    enterprises.push({
      id: `SLU-BLU-${String(j).padStart(2, "0")}`,
      economy: "blue",
      enterpriseType: bType,
      name:
        j === 1
          ? "MV Piton Star Fisheries (Fictional Blue Anchor)"
          : bType === "seaweed_seamoss"
          ? `${site.parish} Seamoss Collective Plot #${j} (Fictional)`
          : bType === "aquaculture_tilapia"
          ? `${site.parish} Freshwater Tilapia Ponds #${j} (Fictional)`
          : `MV ${site.parish} Wave #${j} (Fictional Vessel)`,
      ownerName: `Blue Operator ${String(j).padStart(2, "0")} (Fictional)`,
      parish: site.parish,
      landingSite: site.name,
      primaryActivity:
        bType === "seaweed_seamoss"
          ? "Seamoss (Eucheuma cottonii)"
          : bType === "aquaculture_tilapia"
          ? "Freshwater Tilapia Aquaculture"
          : "Pelagic Line & Pot Fishing (Mahi-Mahi / Tuna / Snapper)",
      acresOrUnits:
        bType === "seaweed_seamoss"
          ? "180 raft lines"
          : bType === "aquaculture_tilapia"
          ? "4 lined ponds (0.6 ha)"
          : "28ft Pirogue · 115HP Outboard",
      annualRevenueXcd,
      annualCostXcd,
      annualSurplusXcd: annualRevenueXcd - annualCostXcd,
      passportStatus: j % 6 === 0 ? "pending" : "externally_verified",
      consentActive: j !== 19,
      isFictionalDemo: true,
    });
  }

  return {
    jurisdiction: "Saint Lucia",
    pilotTitle: "GFP-Grow, Finance Prosper Green & Blue Economy — Saint Lucia 50-Enterprise Pilot Dataset (Fictional Demo)",
    greenCount: 30,
    blueCount: 20,
    totalCount: enterprises.length,
    enterprises,
    institutions: {
      cooperative: {
        id: "coop-soufriere-laborie-demo",
        name: "Soufrière & Laborie Agro-Fishers Co-operative (Fictional Demo)",
        endorsementImplied: false,
      },
      creditUnion: {
        id: "laborie-cu-demo",
        name: "Laborie Co-operative Credit Union — Proposed Pilot (Fictional Demo)",
        endorsementImplied: false,
      },
      insurer: {
        id: "insurer-carib-mutual-mock",
        name: "Caribbean Parametric & Marine Mutual (Mock Sandbox Adapter)",
        endorsementImplied: false,
      },
    },
  };
}

/**
 * Prompt 37: GFP-Grow, Finance Prosper Blue — Fisheries ERP State & Atomic Trip Recording to Double-Entry GL
 */
export function createInitialFisheriesState() {
  return {
    enterpriseId: "SLU-BLU-01",
    enterpriseName: "MV Piton Star Fisheries (Fictional Demo)",
    vessels: [
      {
        id: "VES-SLU-01",
        registrationNo: "SLU-VF-2041 (Demo)",
        name: "MV Piton Star",
        hullType: "28ft Fiberglass Pirogue",
        homePort: "Vieux Fort Fisheries Complex",
        engineSpec: "Yamaha 115HP 4-Stroke",
        licenceNumber: "DOF-LIC-2026-411",
        licenceStatus: "externally_verified",
        licenceExpiresAt: "2027-06-30",
        safetyCertExpiresAt: "2027-03-31",
        acquisitionCostMinor: toMinor(68000),
        accumulatedDepMinor: toMinor(13600),
        usefulLifeYears: 10,
        insuredValueMinor: toMinor(62000),
        crewSplitRule: { vesselPct: 40, captainPct: 20, crewPct: 30, maintenanceReservePct: 10 },
      },
      {
        id: "VES-SLU-02",
        registrationNo: "SLU-LB-1188 (Demo)",
        name: "MV Laborie Breeze",
        hullType: "24ft Fiberglass Pirogue",
        homePort: "Laborie Bay Landing Site",
        engineSpec: "Suzuki 75HP 4-Stroke",
        licenceNumber: "DOF-LIC-2026-209",
        licenceStatus: "externally_verified",
        licenceExpiresAt: "2027-04-15",
        safetyCertExpiresAt: "2026-11-30", // Intentionally expired for testing!
        acquisitionCostMinor: toMinor(44000),
        accumulatedDepMinor: toMinor(11000),
        usefulLifeYears: 8,
        insuredValueMinor: toMinor(38000),
        crewSplitRule: { vesselPct: 40, captainPct: 20, crewPct: 30, maintenanceReservePct: 10 },
      },
    ],
    crewMembers: [
      { id: "CRW-01", name: "Captain Nigel Jean (Fictional)", role: "Captain", vesselId: "VES-SLU-01", contractType: "share_contractor", nicRegistered: true },
      { id: "CRW-02", name: "Marcus Felix (Fictional)", role: "Deckhand", vesselId: "VES-SLU-01", contractType: "share_contractor", nicRegistered: true },
      { id: "CRW-03", name: "Dwayne Albert (Fictional)", role: "Deckhand", vesselId: "VES-SLU-01", contractType: "share_contractor", nicRegistered: false },
    ],
    gearAndAssets: [
      { id: "AST-OB-01", category: "outboard_motor", name: "Yamaha 115HP Outboard", vesselId: "VES-SLU-01", acquisitionMinor: toMinor(28500), annualDepMinor: toMinor(4750), nextServiceHours: 500, currentHours: 465, status: "service_due_soon" },
      { id: "AST-ICE-01", category: "refrigeration", name: "Insulated Marine Ice Box & Flake Ice Unit", vesselId: "VES-SLU-01", acquisitionMinor: toMinor(9200), annualDepMinor: toMinor(1533), nextServiceHours: 1000, currentHours: 610, status: "operational" },
      { id: "AST-SAF-01", category: "safety", name: "VHF Radio, EPIRB, Flares & 4 Lifejackets", vesselId: "VES-SLU-01", acquisitionMinor: toMinor(3600), annualDepMinor: toMinor(900), nextServiceHours: 365, currentHours: 220, status: "compliant" },
      { id: "AST-GEAR-01", category: "fishing_gear", name: "FAD Trolling Reels, Lines & 18 Fish Pots", vesselId: "VES-SLU-01", acquisitionMinor: toMinor(6400), annualDepMinor: toMinor(1600), nextServiceHours: 200, currentHours: 140, status: "operational" },
    ],
    catchInventory: [
      { sku: "FISH-MAHI-A", species: "Dolphinfish (Mahi-Mahi)", grade: "Grade A Sashimi/Hotel", qtyLb: 140, unitCostMinor: toMinor(6.5), coldRoom: "Vieux Fort Chill Room #2", landedAt: "2026-12-20" },
      { sku: "FISH-SNAP-A", species: "Red Snapper", grade: "Grade A Whole Gutted", qtyLb: 65, unitCostMinor: toMinor(8.0), coldRoom: "Vieux Fort Chill Room #2", landedAt: "2026-12-20" },
    ],
    trips: [
      {
        id: "TRP-2026-01",
        vesselId: "VES-SLU-01",
        vesselName: "MV Piton Star",
        landingSite: "Vieux Fort Fisheries Complex",
        departureAt: "2026-12-19T05:15:00Z",
        returnAt: "2026-12-19T14:30:00Z",
        species: "Dolphinfish (Mahi-Mahi)",
        catchSoldLb: 185,
        unsoldInventoryLb: 25,
        spoilageLb: 4,
        pricePerLbXcd: 12.0,
        grossSalesMinor: toMinor(2220),
        fuelExpenseMinor: toMinor(460),
        iceBaitExpenseMinor: toMinor(160),
        netDistributableMinor: toMinor(1600),
        crewSettlement: {
          vesselMinor: toMinor(640),
          captainMinor: toMinor(320),
          crewPoolMinor: toMinor(480),
          maintenanceReserveMinor: toMinor(160),
        },
        journalId: "SEED-TRIP-01",
        syncedOffline: false,
      },
    ],
    processedTripKeys: ["SEED-TRIP-01"],
  };
}

/**
 * Atomically records a fishing trip: updates catch inventory, computes crew sharing & maintenance reserve,
 * and posts balanced double-entry journals directly to the shared `agriforte-accounting.js` book.
 */
export function recordFisheriesTripAtomic(fisheries, book, params) {
  const {
    idempotencyKey,
    vesselId = "VES-SLU-01",
    landingSite = "Vieux Fort Fisheries Complex",
    species = "Dolphinfish (Mahi-Mahi)",
    catchSoldLb = 0,
    unsoldInventoryLb = 0,
    spoilageLb = 0,
    pricePerLbXcd = 12.0,
    fuelXcd = 0,
    iceBaitXcd = 0,
    tripDate = new Date().toISOString().slice(0, 10),
    paymentMode = "cash", // "cash" | "credit"
    offlineQueued = false,
  } = params;

  if (!idempotencyKey) return { ok: false, code: "IDEMPOTENCY_KEY_REQUIRED" };
  if (fisheries.processedTripKeys.includes(idempotencyKey)) {
    return { ok: false, code: "DUPLICATE_TRIP_REJECTED" };
  }
  const vessel = fisheries.vessels.find((v) => v.id === vesselId);
  if (!vessel) return { ok: false, code: "VESSEL_NOT_FOUND" };
  const sold = Number(catchSoldLb || 0);
  const unsold = Number(unsoldInventoryLb || 0);
  const spoiled = Number(spoilageLb || 0);
  if (sold < 0 || unsold < 0 || spoiled < 0 || sold + unsold + spoiled <= 0) {
    return { ok: false, code: "INVALID_CATCH_QUANTITIES" };
  }

  const grossSalesMinor = toMinor(sold * Number(pricePerLbXcd || 0));
  const fuelExpenseMinor = toMinor(Number(fuelXcd || 0));
  const iceBaitExpenseMinor = toMinor(Number(iceBaitXcd || 0));
  const totalTripCostMinor = fuelExpenseMinor + iceBaitExpenseMinor;
  const netDistributableMinor = Math.max(0, grossSalesMinor - totalTripCostMinor);

  const rule = vessel.crewSplitRule || { vesselPct: 40, captainPct: 20, crewPct: 30, maintenanceReservePct: 10 };
  const captainMinor = Math.round((netDistributableMinor * rule.captainPct) / 100);
  const crewPoolMinor = Math.round((netDistributableMinor * rule.crewPct) / 100);
  const maintenanceReserveMinor = Math.round((netDistributableMinor * rule.maintenanceReservePct) / 100);
  const vesselMinor = netDistributableMinor - captainMinor - crewPoolMinor - maintenanceReserveMinor;
  const totalCrewPayoutMinor = captainMinor + crewPoolMinor;

  let journalId = null;
  if (book && (grossSalesMinor > 0 || totalTripCostMinor > 0)) {
    const lines = [];
    if (grossSalesMinor > 0) {
      lines.push({
        accountCode: paymentMode === "credit" ? "1100" : "1010",
        debitMinor: grossSalesMinor,
        creditMinor: 0,
        memo: `Fish sales (${sold} lb ${species} @ ${landingSite})`,
      });
      lines.push({
        accountCode: "4000",
        debitMinor: 0,
        creditMinor: grossSalesMinor,
        memo: `Fisheries landing revenue (${vessel.name})`,
      });
    }
    if (totalTripCostMinor > 0) {
      lines.push({
        accountCode: "5000",
        debitMinor: totalTripCostMinor,
        creditMinor: 0,
        memo: `Trip fuel (EC$${fuelXcd}) & ice/bait (EC$${iceBaitXcd})`,
      });
      lines.push({
        accountCode: "1010",
        debitMinor: 0,
        creditMinor: totalTripCostMinor,
        memo: "Cash/bank paid for trip fuel & ice",
      });
    }
    if (totalCrewPayoutMinor > 0) {
      lines.push({
        accountCode: "5100",
        debitMinor: totalCrewPayoutMinor,
        creditMinor: 0,
        memo: `Crew share settlement (Captain ${rule.captainPct}% + Crew ${rule.crewPct}%)`,
      });
      lines.push({
        accountCode: "1010",
        debitMinor: 0,
        creditMinor: totalCrewPayoutMinor,
        memo: "Crew share payout",
      });
    }
    if (lines.length >= 2) {
      const posted = postJournal(book, {
        idempotencyKey: `fish-gl-${idempotencyKey}`,
        entryDate: tripDate,
        description: `Fisheries Trip (${vessel.name} · ${species} · ${sold} lb sold)`,
        party: landingSite,
        source: "agriforte_blue_trip",
        lines,
      });
      journalId = posted.id;
    }
  }

  if (unsold > 0) {
    const existing = fisheries.catchInventory.find((c) => c.species === species);
    if (existing) existing.qtyLb += unsold;
    else {
      fisheries.catchInventory.push({
        sku: `FISH-${Date.now().toString(36).slice(-4).toUpperCase()}`,
        species,
        grade: "Chilled Landing Stock",
        qtyLb: unsold,
        unitCostMinor: toMinor(Number(pricePerLbXcd || 10) * 0.55),
        coldRoom: landingSite,
        landedAt: tripDate,
      });
    }
  }

  const trip = {
    id: `TRP-2026-${String(fisheries.trips.length + 1).padStart(2, "0")}`,
    vesselId: vessel.id,
    vesselName: vessel.name,
    landingSite,
    departureAt: `${tripDate}T05:30:00Z`,
    returnAt: `${tripDate}T14:15:00Z`,
    species,
    catchSoldLb: sold,
    unsoldInventoryLb: unsold,
    spoilageLb: spoiled,
    pricePerLbXcd: Number(pricePerLbXcd || 0),
    grossSalesMinor,
    fuelExpenseMinor,
    iceBaitExpenseMinor,
    netDistributableMinor,
    crewSettlement: { vesselMinor, captainMinor, crewPoolMinor, maintenanceReserveMinor },
    journalId,
    syncedOffline: Boolean(offlineQueued),
  };

  fisheries.trips.unshift(trip);
  fisheries.processedTripKeys.push(idempotencyKey);
  return { ok: true, trip };
}

/**
 * Prompt 38: Aquaculture & Seaweed (Seamoss) Enterprise Management
 */
export function createInitialAquacultureCycles() {
  return [
    {
      id: "AQ-SEAMOSS-01",
      type: "seaweed",
      species: "Saint Lucia Seamoss (Eucheuma cottonii)",
      site: "Praslin Bay Marine Plot #4 (Fictional)",
      stockingDate: "2026-10-15",
      cycleDays: 56,
      stockingKg: 120,
      projectedHarvestWetKg: 1080,
      dryYieldRatio: 0.14, // 1080 kg wet -> 151.2 kg sun-dried
      feedConsumedKg: 0, // Photosynthetic — no commercial feed
      mortalityPct: 6.5,
      waterQuality: { tempC: 28.4, salinityPpt: 35.1, dissolvedOxygenMgL: 6.8, pH: 8.1, status: "optimal" },
      directCostsXcd: 4250,
      sellingPricePerDryKgXcd: 68.0,
    },
    {
      id: "AQ-TILAPIA-01",
      type: "freshwater_aquaculture",
      species: "Red Hybrid Tilapia (Oreochromis spp.)",
      site: "Dennery Valley Lined Ponds (Fictional)",
      stockingDate: "2026-08-01",
      cycleDays: 165,
      stockingCount: 4000,
      stockingKg: 40,
      projectedHarvestKg: 1720,
      feedConsumedKg: 2688,
      mortalityPct: 8.2,
      waterQuality: { tempC: 27.9, salinityPpt: 0.4, dissolvedOxygenMgL: 5.9, pH: 7.4, status: "optimal" },
      directCostsXcd: 16850,
      sellingPricePerKgXcd: 19.5,
    },
  ];
}

export function computeAquacultureEconomics(cycle) {
  const isSeaweed = cycle.type === "seaweed";
  const marketableKg = isSeaweed
    ? Number((Number(cycle.projectedHarvestWetKg || 0) * Number(cycle.dryYieldRatio || 0.14)).toFixed(1))
    : Number(cycle.projectedHarvestKg || 0);
  const netBiomassGainKg = Math.max(0.1, marketableKg - Number(cycle.stockingKg || 0));
  const fcr = isSeaweed
    ? null
    : Number((Number(cycle.feedConsumedKg || 0) / netBiomassGainKg).toFixed(2));
  const costPerKgXcd = marketableKg > 0 ? Number((Number(cycle.directCostsXcd || 0) / marketableKg).toFixed(2)) : 0;
  const pricePerKg = isSeaweed ? Number(cycle.sellingPricePerDryKgXcd || 0) : Number(cycle.sellingPricePerKgXcd || 0);
  const projectedRevenueXcd = Math.round(marketableKg * pricePerKg);
  const netMarginXcd = projectedRevenueXcd - Number(cycle.directCostsXcd || 0);
  const marginPct = projectedRevenueXcd > 0 ? Number(((netMarginXcd / projectedRevenueXcd) * 100).toFixed(1)) : 0;
  const inventoryValuationXcd = Math.round(marketableKg * costPerKgXcd * 0.7); // Conservatively valued at 70% cycle completion cost

  return {
    cycleId: cycle.id,
    species: cycle.species,
    marketableKg,
    unitLabel: isSeaweed ? "kg dried seamoss" : "kg whole fish",
    fcr,
    fcrLabel: isSeaweed ? "N/A (Photosynthetic Seaweed)" : `${fcr}:1 FCR`,
    costPerKgXcd,
    projectedRevenueXcd,
    netMarginXcd,
    marginPct,
    inventoryValuationXcd,
  };
}

/**
 * Prompt 39: Digital Fisheries & Blue Enterprise Passport + PII-Safe Public QR Verification
 */
export function createBlueEnterprisePassport(fisheries) {
  const v = fisheries.vessels[0];
  return {
    passportId: "PAS-SLU-BLU-01",
    enterpriseId: fisheries.enterpriseId,
    enterpriseName: fisheries.enterpriseName,
    economy: "blue",
    jurisdiction: "Saint Lucia",
    // Strictly private fields — NEVER exposed in public QR!
    privateOwnerPii: {
      ownerFullName: "Captain Nigel Jean (Fictional)",
      phone: "+1-758-555-0192",
      email: "nigel.jean.demo@example.invalid",
      homeGps: "13.7192,-60.9531",
      bankBalanceMinor: toMinor(28400),
    },
    consentActive: true,
    consents: [
      { id: "CNS-BLU-1", recipientOrgId: "laborie-cu-demo", recipientName: "Laborie CU Pilot (Demo)", status: "active", expiresAt: "2027-12-31" },
    ],
    documents: [
      { id: "DOC-REG", label: "Vessel Registration (Department of Fisheries)", status: "externally_verified", ref: v.registrationNo, expiresAt: "2027-06-30" },
      { id: "DOC-LIC", label: "Commercial Fishing Licence", status: "externally_verified", ref: v.licenceNumber, expiresAt: v.licenceExpiresAt },
      { id: "DOC-INS", label: "Marine Hull & Outboard Insurance Policy", status: "pending", ref: "MOCK-POL-2026-88", expiresAt: "2027-01-31" },
      { id: "DOC-VAL", label: "Independent Marine Surveyor Valuation", status: "externally_verified", ref: "VAL-2026-SLU-14", expiresAt: "2027-12-31" },
      { id: "DOC-SAF", label: "Coast Guard / Safety Equipment Inspection", status: "externally_verified", ref: "SAF-2026-091", expiresAt: v.safetyCertExpiresAt },
      { id: "DOC-CAT", label: "Verified 12-Month Catch & Buyer Settlement Log", status: "self_declared", ref: "LOG-2026-Q4", expiresAt: "2027-03-31" },
    ],
  };
}

/**
 * Generates a restricted-disclosure Public QR Verification Payload.
 * NEVER exposes phone, email, home GPS, personal ID, or bank balances.
 */
export function buildPublicEnterpriseQrPayload(passport) {
  const verifiedCount = (passport.documents || []).filter((d) => d.status === "externally_verified").length;
  const expiredCount = (passport.documents || []).filter((d) => d.status === "expired").length;
  const payload = {
    schema: "agriforte-public-qr-v1",
    passportId: passport.passportId,
    enterpriseName: passport.enterpriseName,
    economy: passport.economy,
    jurisdiction: passport.jurisdiction,
    verificationSummary: `${verifiedCount}/${(passport.documents || []).length} externally verified (${expiredCount} expired)`,
    consentRequiredForDetails: true,
    containsPersonalPii: false,
    issuedAt: new Date().toISOString().slice(0, 10),
  };
  return {
    ...payload,
    verificationHash: computeDeterministicHash(payload),
  };
}

/**
 * Prompt 40: Marine Maintenance Reserve & Replacement Cash Forecast
 */
export function computeMarineMaintenanceForecast(fisheries) {
  let totalAssetValueMinor = 0;
  let annualDepreciationMinor = 0;
  for (const v of fisheries.vessels || []) {
    totalAssetValueMinor += Number(v.acquisitionCostMinor || 0) - Number(v.accumulatedDepMinor || 0);
    annualDepreciationMinor += Math.round(Number(v.acquisitionCostMinor || 0) / Math.max(1, v.usefulLifeYears || 10));
  }
  for (const a of fisheries.gearAndAssets || []) {
    totalAssetValueMinor += Number(a.acquisitionMinor || 0);
    annualDepreciationMinor += Number(a.annualDepMinor || 0);
  }
  const recommendedMonthlyReserveMinor = Math.round(annualDepreciationMinor / 12);
  const serviceDueItems = (fisheries.gearAndAssets || []).filter((a) => a.status === "service_due_soon");
  return {
    netMarineAssetValueXcd: fromMinor(totalAssetValueMinor),
    annualDepreciationXcd: fromMinor(annualDepreciationMinor),
    recommendedMonthlyReserveXcd: fromMinor(recommendedMonthlyReserveMinor),
    serviceDueCount: serviceDueItems.length,
  };
}

/**
 * Prompt 41: Marine Weather, Safety, Shore-Contact Float Plan & Official vs. AI Separation
 */
export function createMarineSafetyState() {
  return {
    providerAttribution: "Saint Lucia Meteorological Services / CIMH / NOAA NDBC (Authoritative Advisory Feed — Sandbox Snapshot)",
    officialAdvisory: {
      sourceType: "OFFICIAL_MET_ADVISORY",
      issuedAt: "2026-12-21T06:00:00Z",
      alertLevel: "SMALL_CRAFT_CAUTION",
      windKnots: "16–22 kt ENE",
      waveHeightMeters: "1.8–2.4 m (East Atlantic swells)",
      tropicalCycloneStatus: "No active tropical cyclone within 48 hours",
      officialStatement: "Small craft operators on the Atlantic east coast (Dennery / Praslin / Vieux Fort) should exercise caution due to brisk trade-wind swells.",
    },
    aiOperationalSummary: {
      sourceType: "AI_GENERATED_SUMMARY",
      disclaimer: "AI-generated operational summary only — ALWAYS verify official Saint Lucia Met Services & Marine Police advisories before departing.",
      summary: "Consider leeward west-coast grounds (Soufrière/Choiseul/Laborie Bay) or shorter morning trips; verify VHF Channel 16 and bilge pump before departure.",
    },
    safetyChecklist: [
      { id: "chk-vhf", label: "VHF Radio tested on Ch. 16 & charged backup battery", checked: true },
      { id: "chk-life", label: "Coast-Guard approved lifejackets for all crew aboard", checked: true },
      { id: "chk-fuel", label: "1/3 out, 1/3 back, 1/3 reserve fuel verified", checked: true },
      { id: "chk-flares", label: "Unexpired marine flares, whistle & bailer aboard", checked: true },
      { id: "chk-shore", label: "Shore-contact float plan filed with consent", checked: true },
    ],
    floatPlans: [
      {
        id: "FLT-2026-01",
        vesselId: "VES-SLU-01",
        shoreContactLabel: "Vieux Fort Co-op Shore Desk (Consented)",
        departureAt: "2026-12-21T05:30:00Z",
        expectedReturnAt: "2026-12-21T15:00:00Z",
        consentGranted: true,
        status: "active_at_sea",
      },
    ],
    legalDisclaimer:
      "GFP-Grow, Finance Prosper is NOT a marine navigation system, emergency rescue service, or guarantee of safe sea conditions. Call Marine Police / Coast Guard directly in emergencies.",
  };
}

export function checkOverdueFloatPlans(safetyState, nowIso = new Date().toISOString()) {
  const nowMs = new Date(nowIso).getTime();
  return (safetyState.floatPlans || [])
    .filter((p) => p.status === "active_at_sea" && p.consentGranted && new Date(p.expectedReturnAt).getTime() < nowMs)
    .map((p) => ({
      floatPlanId: p.id,
      vesselId: p.vesselId,
      shoreContactLabel: p.shoreContactLabel,
      alert: "OVERDUE_RETURN_NOTIFICATION_TRIGGERED",
      officialDisclaimer: safetyState.legalDisclaimer,
    }));
}
