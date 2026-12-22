/**
 * GFP-Grow, Finance Prosper — Farm ERP, Production Economics, Commercial Buyer Procurement & Climate Resilience Engine
 * Prompts 06, 07, 17, 18.
 *
 * Pure deterministic JavaScript (zero Firebase dependency) so operational events link
 * atomically to double-entry accounting without provider lock-in.
 */

import { postJournal, toMinor, fromMinor } from "./agriforte-accounting.js";
import { calculateLoanAssessment } from "./agriforte-finance-passport.js";

/**
 * Prompt 06: Initial Isolated ERP State for Green Valley Farm (Fictional Demo)
 */
export function createInitialErpState() {
  return {
    plots: [
      { id: "PLT-01", name: "Block A — North Terrace", acres: 2.8, crop: "Roma Tomatoes", tenure: "Registered Lease", irrigation: "Drip", status: "Active" },
      { id: "PLT-02", name: "Block B — Lower Flat", acres: 2.2, crop: "Sweet Peppers", tenure: "Registered Lease", irrigation: "Drip", status: "Active" },
    ],
    inventory: [
      { sku: "INV-TOM-A", name: "Grade A Roma Tomatoes (Harvested)", warehouse: "Dennery Cool Room", unit: "lb", qtyOnHand: 850, unitCostMinor: 210 },
      { sku: "INV-PEP-A", name: "Grade A Sweet Peppers", warehouse: "Dennery Cool Room", unit: "lb", qtyOnHand: 420, unitCostMinor: 280 },
      { sku: "INV-NPK-12", name: "NPK 12-12-17+2MgO Fertilizer (50 lb)", warehouse: "Main Input Shed", unit: "bag", qtyOnHand: 14, unitCostMinor: 11500 },
      { sku: "INV-DRIP-T", name: "Drip Irrigation Tape Roll (500 m)", warehouse: "Main Input Shed", unit: "roll", qtyOnHand: 2, unitCostMinor: 24000 },
    ],
    assets: [
      { id: "AST-01", name: "40x80 ft Tropical Shade House", acquiredDate: "2024-03-01", costMinor: toMinor(28000), usefulLifeYears: 8, annualDepMinor: toMinor(3500) },
      { id: "AST-02", name: "Solar Drip Fertigation Pump & Tank", acquiredDate: "2025-01-15", costMinor: toMinor(9600), usefulLifeYears: 6, annualDepMinor: toMinor(1600) },
    ],
    customers: [
      { id: "CUST-01", name: "Island Fresh Markets (Fictional Demo)", type: "Supermarket Chain (Demo)", creditDays: 30, balanceMinor: toMinor(12000) },
      { id: "CUST-02", name: "Bayview Heritage Resort (Fictional Demo)", type: "HoReCa (Demo)", creditDays: 14, balanceMinor: 0 },
    ],
    vendors: [
      { id: "VEND-01", name: "Dennery Agro-Inputs (Fictional Demo)", category: "Fertilizer & Seeds", balanceMinor: toMinor(5000) },
    ],
    laborPayroll: [
      { id: "PAY-01", workerName: "Field Crew A (2 Workers · Demo)", period: "2026-12", daysWorked: 18, dailyRateMinor: toMinor(95), totalMinor: toMinor(1710), status: "accrued" },
    ],
    processedEventIds: [],
    importHistory: [],
    procurementOrders: [
      {
        id: "PO-2026-001",
        buyerId: "buyer-island-fresh",
        buyerName: "Island Fresh Markets (Fictional Demo Supermarket)",
        commitmentType: "signed_order", // forecast | nonbinding_interest | signed_order
        product: "Grade A Roma Tomatoes",
        sku: "INV-TOM-A",
        orderedQty: 600,
        unit: "lb",
        unitPriceMinor: toMinor(4.5),
        deliveredQty: 0,
        acceptedQty: 0,
        rejectedQty: 0,
        invoicedMinor: 0,
        paidMinor: 0,
        status: "signed", // draft | signed | partially_delivered | delivered | invoiced | paid
        deliveries: [],
        disclaimer: "Fictional supermarket demonstration order — not a Massy or live third-party commitment.",
      },
    ],
  };
}

/**
 * Prompt 06: Atomic Operational Sale Event.
 * Updates inventory, customer receivables, and posts balanced double-entry journal
 * (Revenue + Cash/AR + optional COGS/Inventory reduction) EXACTLY ONCE via idempotency key.
 */
export function recordErpSaleAtomic(erp, book, params) {
  const eventId = String(params.eventId || "").trim();
  if (!eventId) throw new Error("EVENT_ID_REQUIRED");
  if (erp.processedEventIds.includes(eventId)) {
    throw new Error(`DUPLICATE_ERP_EVENT: Operational sale "${eventId}" already processed.`);
  }

  const item = erp.inventory.find((i) => i.sku === params.sku);
  if (!item) throw new Error(`UNKNOWN_SKU: ${params.sku}`);
  const qty = Number(params.qty);
  if (!Number.isFinite(qty) || qty <= 0) throw new Error("INVALID_SALE_QTY");
  if (item.qtyOnHand < qty) {
    throw new Error(`INSUFFICIENT_STOCK: Requested ${qty} ${item.unit}, only ${item.qtyOnHand} on hand.`);
  }

  const unitPriceMinor = Number.isInteger(params.unitPriceMinor)
    ? params.unitPriceMinor
    : toMinor(params.unitPriceXcd || 0);
  const totalMinor = Math.round(qty * unitPriceMinor);
  const cashReceivedMinor =
    params.cashReceivedMinor !== undefined
      ? params.cashReceivedMinor
      : toMinor(params.cashReceivedXcd ?? fromMinor(totalMinor));
  if (cashReceivedMinor < 0 || cashReceivedMinor > totalMinor) {
    throw new Error("INVALID_CASH_RECEIVED: Must be between 0 and total sale.");
  }
  const arMinor = totalMinor - cashReceivedMinor;
  const cogsMinor = Math.round(qty * item.unitCostMinor);

  const lines = [];
  if (cashReceivedMinor > 0) {
    lines.push({ accountCode: "1000", debitMinor: cashReceivedMinor, creditMinor: 0, memo: `Cash sale ${qty} ${item.unit} ${item.name}` });
  }
  if (arMinor > 0) {
    lines.push({ accountCode: "1100", debitMinor: arMinor, creditMinor: 0, memo: `AR invoice ${params.customerName || "Buyer"}` });
  }
  lines.push({ accountCode: "4000", debitMinor: 0, creditMinor: totalMinor, memo: `ERP sale ${eventId}: ${qty} ${item.unit} ${item.name}` });
  if (cogsMinor > 0) {
    lines.push({ accountCode: "5000", debitMinor: cogsMinor, creditMinor: 0, memo: `Inventory cost of sales (${qty} ${item.unit})` });
    lines.push({ accountCode: "1200", debitMinor: 0, creditMinor: cogsMinor, memo: `Inventory reduction (${item.sku})` });
  }

  // Post journal FIRST so if period is locked or journal fails, inventory & receivables remain untouched (atomic!)
  const journal = postJournal(book, {
    idempotencyKey: `erp-sale-${eventId}`,
    entryDate: params.entryDate || new Date().toISOString().slice(0, 10),
    description: `ERP Sale: ${qty} ${item.unit} ${item.name} to ${params.customerName || "Buyer"}`,
    party: params.customerName || "Buyer",
    source: "erp_atomic",
    lines,
  });

  item.qtyOnHand = Number((item.qtyOnHand - qty).toFixed(2));
  const customer = erp.customers.find((c) => c.id === params.customerId || c.name === params.customerName);
  if (customer && arMinor > 0) {
    customer.balanceMinor += arMinor;
  }
  erp.processedEventIds.push(eventId);

  return {
    eventId,
    journalId: journal.id,
    remainingQty: item.qtyOnHand,
    totalMinor,
    cashReceivedMinor,
    arMinor,
    cogsMinor,
  };
}

/**
 * Prompt 06: Safe ERP CSV Importer with Preview, Validation, Deduplication & Quarantine.
 * Invalid rows are quarantined without corrupting existing records.
 */
export function validateAndImportErpCsv(erp, kind, csvText, { commit = false } = {}) {
  const lines = String(csvText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) {
    return { validRows: [], errors: [{ row: 0, error: "CSV must contain a header and at least one data row." }], duplicates: 0, committed: false };
  }

  const validRows = [];
  const errors = [];
  let duplicates = 0;
  const seenKeys = new Set();

  if (kind === "inventory") {
    erp.inventory.forEach((i) => seenKeys.add(i.sku.toLowerCase()));
  } else if (kind === "customers") {
    erp.customers.forEach((c) => seenKeys.add(c.name.toLowerCase()));
  }

  for (let idx = 1; idx < lines.length; idx += 1) {
    const cols = lines[idx].split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
    if (kind === "inventory") {
      const [sku, name, warehouse, unit, qtyStr, costStr] = cols;
      const qty = Number(qtyStr);
      const cost = Number(costStr);
      if (!sku || !name || !Number.isFinite(qty) || qty < 0 || !Number.isFinite(cost) || cost < 0) {
        errors.push({ row: idx + 1, raw: lines[idx], error: "Invalid SKU, name, quantity, or non-negative cost." });
        continue;
      }
      if (seenKeys.has(sku.toLowerCase())) {
        duplicates += 1;
        continue;
      }
      seenKeys.add(sku.toLowerCase());
      validRows.push({ sku, name, warehouse: warehouse || "Main Shed", unit: unit || "unit", qtyOnHand: qty, unitCostMinor: toMinor(cost) });
    } else {
      const [name, type, creditDaysStr] = cols;
      const creditDays = Number(creditDaysStr || 0);
      if (!name || !Number.isFinite(creditDays) || creditDays < 0) {
        errors.push({ row: idx + 1, raw: lines[idx], error: "Customer name and valid credit days required." });
        continue;
      }
      if (seenKeys.has(name.toLowerCase())) {
        duplicates += 1;
        continue;
      }
      seenKeys.add(name.toLowerCase());
      validRows.push({ id: `CUST-${erp.customers.length + validRows.length + 1}`, name, type: type || "Buyer", creditDays, balanceMinor: 0 });
    }
  }

  let committed = false;
  if (commit && errors.length === 0 && validRows.length > 0) {
    if (kind === "inventory") erp.inventory.push(...validRows);
    else erp.customers.push(...validRows);
    committed = true;
    erp.importHistory.unshift({
      id: `IMP-${erp.importHistory.length + 1}`,
      at: new Date().toISOString(),
      kind,
      importedCount: validRows.length,
      duplicatesSkipped: duplicates,
    });
  }

  return { validRows, errors, duplicates, committed };
}

/**
 * Prompt 07: Production Economics Budget, Break-Even, Monthly Cash Schedule & Shock Sensitivity.
 */
export function computeProductionBudget({
  cropName = "Roma Tomatoes (Open Field + Drip)",
  acres = 2.8,
  plantsPerAcre = 6000,
  expectedYieldLbPerAcre = 14000,
  pricePerLbXcd = 4.5,
  inputsCostPerAcreXcd = 4200,
  laborCostPerAcreXcd = 5100,
  irrigationEquipmentPerAcreXcd = 1600,
  packagingTransportPerAcreXcd = 1400,
  yieldShockPct = 0,
  priceShockPct = 0,
  costShockPct = 0,
  actualRevenueXcd = 120000,
  actualCostXcd = 85000,
  assumptionSource = "CARDI / Saint Lucia Extension Field Benchmark (Forecast — not audited actual)",
  assumptionDate = "2026-12-01",
} = {}) {
  const safeAcres = Math.max(0.1, Number(acres));
  const totalPlants = Math.round(safeAcres * Number(plantsPerAcre));
  const baseYieldLbs = Math.round(safeAcres * Number(expectedYieldLbPerAcre));
  const shockedYieldLbs = Math.round(baseYieldLbs * (1 - Number(yieldShockPct) / 100));
  const shockedPrice = Number((Number(pricePerLbXcd) * (1 - Number(priceShockPct) / 100)).toFixed(2));

  const baseCostPerAcre =
    Number(inputsCostPerAcreXcd) +
    Number(laborCostPerAcreXcd) +
    Number(irrigationEquipmentPerAcreXcd) +
    Number(packagingTransportPerAcreXcd);
  const baseTotalCostXcd = Math.round(safeAcres * baseCostPerAcre);
  const shockedTotalCostXcd = Math.round(baseTotalCostXcd * (1 + Number(costShockPct) / 100));

  const forecastRevenueXcd = Math.round(shockedYieldLbs * shockedPrice);
  const grossMarginXcd = forecastRevenueXcd - shockedTotalCostXcd;
  const grossMarginPct = forecastRevenueXcd > 0 ? Number(((grossMarginXcd / forecastRevenueXcd) * 100).toFixed(1)) : 0;

  const breakEvenPriceXcd = shockedYieldLbs > 0 ? Number((shockedTotalCostXcd / shockedYieldLbs).toFixed(2)) : 0;
  const breakEvenYieldLbs = shockedPrice > 0 ? Math.ceil(shockedTotalCostXcd / shockedPrice) : 0;

  // 6-month seasonal cash profile (Months 1-3 outflow heavy, Months 4-6 harvest inflow)
  const costWeights = [0.30, 0.22, 0.16, 0.12, 0.12, 0.08];
  const revWeights = [0.0, 0.0, 0.0, 0.30, 0.45, 0.25];
  let cumulativeCashXcd = 0;
  const monthlyCashPlan = costWeights.map((cw, idx) => {
    const outflowXcd = Math.round(shockedTotalCostXcd * cw);
    const inflowXcd = Math.round(forecastRevenueXcd * revWeights[idx]);
    const netXcd = inflowXcd - outflowXcd;
    cumulativeCashXcd += netXcd;
    return { month: idx + 1, outflowXcd, inflowXcd, netXcd, cumulativeCashXcd };
  });

  const peakCashDeficitXcd = Math.min(0, ...monthlyCashPlan.map((m) => m.cumulativeCashXcd));
  const alerts = [];
  if (peakCashDeficitXcd < -15000) {
    alerts.push({ severity: "warn", message: `Peak seasonal working-capital deficit of EC$${Math.abs(peakCashDeficitXcd).toLocaleString()} in Month 3 — align input credit or grace period.` });
  }
  if (grossMarginXcd < 0) {
    alerts.push({ severity: "alert", message: `Shocked scenario turns negative (EC$${grossMarginXcd.toLocaleString()}) — review crop insurance or forward buyer floor price.` });
  }

  const postHarvestShrinkagePct = 15;
  const marketableRevenueAfterShrinkageXcd = Math.round(forecastRevenueXcd * (1 - postHarvestShrinkagePct / 100));
  const allocatedSixMonthOverheadXcd = Math.round(safeAcres * 7500);
  const netContributionAfterOverheadXcd =
    marketableRevenueAfterShrinkageXcd - shockedTotalCostXcd - allocatedSixMonthOverheadXcd;

  return {
    cropName,
    acres: safeAcres,
    totalPlants,
    baseYieldLbs,
    shockedYieldLbs,
    shockedPrice,
    baseTotalCostXcd,
    shockedTotalCostXcd,
    forecastRevenueXcd,
    grossMarginXcd,
    grossMarginPct,
    breakEvenPriceXcd,
    breakEvenYieldLbs,
    peakCashDeficitXcd,
    monthlyCashPlan,
    actualVsForecast: {
      actualRevenueXcd,
      actualCostXcd,
      actualSurplusXcd: actualRevenueXcd - actualCostXcd,
      revenueVarianceXcd: actualRevenueXcd - forecastRevenueXcd,
    },
    historicalToForecastBridge: {
      historicalWholeFarmAcres: 5.0,
      historicalAnnualRevenueXcd: actualRevenueXcd,
      historicalAnnualExpensesXcd: actualCostXcd,
      historicalAnnualNoiXcd: actualRevenueXcd - actualCostXcd,
      forecastExpansionAcres: safeAcres,
      forecastYieldPerAcreLbs: expectedYieldLbPerAcre,
      forecastGrossRevenueXcd: forecastRevenueXcd,
      postHarvestShrinkagePct,
      marketableRevenueAfterShrinkageXcd,
      directCropCostsXcd: shockedTotalCostXcd,
      allocatedSixMonthOverheadXcd,
      netContributionAfterOverheadXcd,
      explanation:
        "Historical EC$120,000 is trailing 12-month whole-farm open-field actual revenue across 5.0 ac (blended ~5,333 lb/ac marketable after grade-out). Forecast EC$176,400 is a post-loan intensified trellised-drip gross crop budget (2.8 ac × 14,000 lb/ac × EC$4.50/lb) before 15% post-harvest grade-out and allocated fixed overhead.",
    },
    alerts,
    assumptionSource,
    assumptionDate,
    label: "Forecast Model (Distinguished from Actual Posted General Ledger)",
  };
}

/**
 * Prompt 17: Commercial Buyer Procurement Delivery, Partial Acceptance, Rejection & Payment Settlement.
 */
export function recordProcurementDelivery(erp, book, poId, { deliveredQty, rejectedQty = 0, deliveryDate, settlePaymentNow = false } = {}) {
  const po = erp.procurementOrders.find((p) => p.id === poId);
  if (!po) throw new Error(`PO_NOT_FOUND: ${poId}`);
  const del = Number(deliveredQty || 0);
  const rej = Number(rejectedQty || 0);
  if (del <= 0 || rej < 0 || rej > del) {
    throw new Error("INVALID_DELIVERY_QUANTITIES: Rejected quantity cannot exceed delivered quantity.");
  }
  const accepted = del - rej;
  const invoiceMinor = Math.round(accepted * po.unitPriceMinor);
  const delId = `DEL-${po.deliveries.length + 1}`;

  po.deliveredQty += del;
  po.acceptedQty += accepted;
  po.rejectedQty += rej;
  po.invoicedMinor += invoiceMinor;

  let journalId = null;
  if (accepted > 0) {
    const cashMinor = settlePaymentNow ? invoiceMinor : 0;
    const arMinor = invoiceMinor - cashMinor;
    const lines = [];
    if (cashMinor > 0) lines.push({ accountCode: "1010", debitMinor: cashMinor, creditMinor: 0, memo: `PO ${po.id} bank settlement` });
    if (arMinor > 0) lines.push({ accountCode: "1100", debitMinor: arMinor, creditMinor: 0, memo: `PO ${po.id} accepted delivery invoice` });
    lines.push({ accountCode: "4200", debitMinor: 0, creditMinor: invoiceMinor, memo: `${po.buyerName} accepted ${accepted} ${po.unit} (${rej} rejected)` });

    const jrn = postJournal(book, {
      idempotencyKey: `po-${po.id}-${delId}-${Date.now()}`,
      entryDate: deliveryDate || new Date().toISOString().slice(0, 10),
      description: `Buyer Delivery ${delId} (${po.id}): ${accepted} ${po.unit} accepted, ${rej} rejected`,
      party: po.buyerName,
      source: "procurement",
      lines,
    });
    journalId = jrn.id;
    if (settlePaymentNow) po.paidMinor += cashMinor;
  }

  po.deliveries.push({
    id: delId,
    date: deliveryDate || new Date().toISOString().slice(0, 10),
    deliveredQty: del,
    acceptedQty: accepted,
    rejectedQty: rej,
    invoiceMinor,
    journalId,
  });

  if (po.paidMinor >= po.invoicedMinor && po.acceptedQty >= po.orderedQty) {
    po.status = "paid";
  } else if (po.acceptedQty >= po.orderedQty) {
    po.status = "delivered";
  } else {
    po.status = "partially_delivered";
  }

  return { po, accepted, rejected: rej, invoiceMinor, journalId };
}

/**
 * Prompt 18: Climate Shock & Satellite Imagery Provenance + Green Analytics.
 * Strictly updates FORECAST & LENDER STRESS SCENARIOS ONLY — NEVER mutates the actual ledger!
 */
export const CLIMATE_SHOCK_SCENARIOS = [
  { id: "baseline", label: "Normal Seasonal Rainfall (Baseline)", yieldDropPct: 0, costBumpPct: 0, riskNote: "Standard wet/dry Caribbean season." },
  { id: "drought_moderate", label: "El Niño Dry Spell / Moderate Drought", yieldDropPct: 18, costBumpPct: 8, riskNote: "Higher irrigation fuel/water cost; mulching & drip emitters critical." },
  { id: "tropical_storm", label: "Tropical Wave / Heavy Flood Event", yieldDropPct: 30, costBumpPct: 12, riskNote: "Drainage clearance, fungal spray timing, and post-storm recovery window." },
  { id: "heat_wave", label: "Prolonged Heat Stress (Livestock/Greenhouse)", yieldDropPct: 12, costBumpPct: 6, riskNote: "Elevated broiler/layer water demand and greenhouse shade-cloth vent cooling." },
];

export function evaluateClimateResilienceScenario({
  scenarioId = "drought_moderate",
  loanInput,
  acres = 5.0,
  hasDripIrrigation = true,
  hasCompostMulch = true,
  satelliteCapturedDate = "2026-12-08",
  satelliteCloudCoverPct = 14,
} = {}) {
  const sc = CLIMATE_SHOCK_SCENARIOS.find((x) => x.id === scenarioId) || CLIMATE_SHOCK_SCENARIOS[0];
  const mitigationFactor = hasDripIrrigation && scenarioId === "drought_moderate" ? 0.65 : 1.0;
  const effectiveYieldDrop = Math.round(sc.yieldDropPct * mitigationFactor);

  const stressedLoan = calculateLoanAssessment({
    ...loanInput,
    revenueShockPct: effectiveYieldDrop,
    costShockPct: sc.costBumpPct,
  });

  const capturedMs = new Date(`${satelliteCapturedDate}T00:00:00Z`).getTime();
  const ageDays = Math.max(0, Math.floor((Date.now() - capturedMs) / 86400000));
  const staleWarning =
    ageDays > 15
      ? `Stale imagery warning: last cloud-free pass is ${ageDays} days old.`
      : "Imagery freshness within 15-day Sentinel-2 window.";

  // Optional Green Analytics emissions & carbon-readiness estimator
  const estimatedCo2eSavedTonnesYr = Number(
    (acres * (hasDripIrrigation ? 0.35 : 0.1) + acres * (hasCompostMulch ? 0.45 : 0.1)).toFixed(2)
  );

  return {
    scenario: sc,
    effectiveYieldDropPct: effectiveYieldDrop,
    costBumpPct: sc.costBumpPct,
    forecastStressedDscr: stressedLoan.dscr,
    forecastStressedNoiMinor: stressedLoan.stressedNoiMinor,
    mutatesActualLedger: false,
    satelliteMetadata: {
      provider: "ESA Copernicus Sentinel-2 L2A (Open-Access Evaluation)",
      resolutionMeters: 10,
      capturedDate: satelliteCapturedDate,
      cloudCoverPct: satelliteCloudCoverPct,
      staleWarning,
      uncertaintyDisclosure:
        "Satellite NDVI/imagery is a planning & risk indicator only — never infer verified harvest yield or legal ownership from imagery alone.",
    },
    greenAnalytics: {
      estimatedCo2eSavedTonnesYr,
      readinessStatus: hasDripIrrigation && hasCompostMulch ? "Carbon-Readiness Eligible for Baseline Audit" : "Foundational Practices Needed",
      disclosure: "Optional Green Analytics estimate — no guaranteed carbon credits or monetary offset commitments.",
    },
  };
}
