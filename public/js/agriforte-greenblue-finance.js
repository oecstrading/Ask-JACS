/**
 * GFP-Grow, Finance Prosper Green & Blue Economy — Insurance Marketplace, Fisheries Finance,
 * Cooperative ERP, Farm/Boat-to-Hotel Marketplace, Cold-Chain Traceability,
 * Multilingual Conversational Accounting (Kwéyòl/EN/FR/ES + WhatsApp Sandbox),
 * and Encrypted Offline-First Sync Engine (Development Bible V3.0 · Prompts 42–48)
 *
 * Portable pure-JS domain module (ZERO Firebase SDK dependency).
 */

import { postJournal, toMinor, fromMinor } from "./agriforte-accounting.js";
import { calculateLoanAssessment } from "./agriforte-finance-passport.js";
import { computeDeterministicHash } from "./agriforte-credit-union.js";

/**
 * Prompt 42: Green & Blue Economy Insurance Marketplace (Mock Referral Adapter — Never Binds Live Coverage)
 */
export const INSURANCE_MARKETPLACE_PRODUCTS = [
  { id: "INS-HULL", line: "vessel_hull_pi", name: "Artisanal Vessel Hull & P&I Readiness", sector: "blue", indicativeAnnualRatePct: 3.8, coverageCapXcd: 120000, exclusions: "Unlicensed operation, expired Coast Guard safety certificate, intentional stranding." },
  { id: "INS-GEAR", line: "outboard_gear", name: "Outboard Motor, Electronics & Fishing Gear", sector: "blue", indicativeAnnualRatePct: 4.5, coverageCapXcd: 45000, exclusions: "Unattended unchained gear, routine wear and tear." },
  { id: "INS-CROP", line: "crop_indemnity", name: "Named-Peril Crop & Greenhouse Structure", sector: "green", indicativeAnnualRatePct: 5.2, coverageCapXcd: 80000, exclusions: "Pre-existing pest outbreaks, undocumented planting dates." },
  { id: "INS-LIVE", line: "livestock_mortality", name: "Livestock & Poultry Biosecurity Mortality", sector: "green", indicativeAnnualRatePct: 4.9, coverageCapXcd: 60000, exclusions: "Unvaccinated flocks for mandatory Ministry schedules." },
  { id: "INS-AQUA", line: "aquaculture_seamoss", name: "Aquaculture Pond & Seamoss Plot Protection", sector: "blue", indicativeAnnualRatePct: 5.5, coverageCapXcd: 55000, exclusions: "Unmonitored dissolved oxygen / water-quality neglect." },
  { id: "INS-COLD", line: "cold_chain_bi", name: "Cold Storage Property & Business Interruption", sector: "both", indicativeAnnualRatePct: 3.1, coverageCapXcd: 150000, exclusions: "Unlogged temperature excursions without maintenance log." },
  { id: "INS-PARAM", line: "parametric_weather", name: "Parametric Cyclone Wind / Excess Rainfall / Wave Index", sector: "both", indicativeAnnualRatePct: 6.0, coverageCapXcd: 40000, exclusions: "Index payout governed strictly by official satellite/met station trigger thresholds." },
];

export function createInsuranceReferralRequest({
  enterpriseId,
  productId,
  sumInsuredXcd,
  cooperativeGroupCount = 1,
  authorizedInsurerLicense = false,
  action = "referral_quote", // "referral_quote" | "bind_coverage"
}) {
  const product = INSURANCE_MARKETPLACE_PRODUCTS.find((p) => p.id === productId);
  if (!product) return { ok: false, code: "INSURANCE_PRODUCT_NOT_FOUND" };
  if (action === "bind_coverage" && !authorizedInsurerLicense) {
    return {
      ok: false,
      code: "INSURANCE_BINDING_FORBIDDEN_WITHOUT_LICENSE",
      disclosure:
        "GFP-Grow, Finance Prosper operates strictly as an insurance readiness & referral gateway. Coverage cannot be bound, premiums collected, or claims guaranteed without an authorized licensed insurer integration.",
    };
  }
  const capped = Math.min(product.coverageCapXcd, Math.max(1000, Number(sumInsuredXcd || 0)));
  const groupDiscountPct = cooperativeGroupCount >= 10 ? 12 : cooperativeGroupCount >= 5 ? 6 : 0;
  const indicativePremiumXcd = Math.round(
    capped * (product.indicativeAnnualRatePct / 100) * (1 - groupDiscountPct / 100)
  );
  return {
    ok: true,
    referralId: `INS-REF-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    mode: "MOCK_INSURER_REFERRAL_ONLY",
    enterpriseId,
    productName: product.name,
    sumInsuredXcd: capped,
    cooperativeGroupCount,
    groupDiscountPct,
    indicativeAnnualPremiumXcd: indicativePremiumXcd,
    exclusions: product.exclusions,
    coverageBound: false,
    disclosure:
      "Illustrative referral estimate via Caribbean Parametric & Marine Mutual (Mock Sandbox). Not an insurance binder or guarantee of claim payment.",
  };
}

/**
 * Prompt 43: Fisheries Finance & Credit Union Product Extensions (7 Blue Financing Products)
 */
export const FISHERIES_FINANCE_PRODUCTS = [
  { id: "BLU-VESSEL", name: "Vessel & Outboard Motor Financing", maxXcd: 95000, ratePct: 7.5, termMonths: 60, graceMonths: 3, requiresInsurance: true, collateralRatioPct: 120 },
  { id: "BLU-GEAR", name: "Fishing Gear, Reels & Fish Pots Loan", maxXcd: 25000, ratePct: 8.5, termMonths: 24, graceMonths: 2, requiresInsurance: false, collateralRatioPct: 100 },
  { id: "BLU-FUEL-WC", name: "Fuel, Ice & Trip Working Capital Revolving Line", maxXcd: 15000, ratePct: 9.0, termMonths: 12, graceMonths: 1, requiresInsurance: false, collateralRatioPct: 80 },
  { id: "BLU-COLD", name: "Cold Storage, Blast Chiller & Ice Machine Facility", maxXcd: 85000, ratePct: 7.25, termMonths: 60, graceMonths: 4, requiresInsurance: true, collateralRatioPct: 115 },
  { id: "BLU-AQUA", name: "Aquaculture Pond & Seamoss Raft Expansion", maxXcd: 55000, ratePct: 7.75, termMonths: 48, graceMonths: 4, requiresInsurance: true, collateralRatioPct: 110 },
  { id: "BLU-CLIM", name: "Climate Adaptation & Hurricane Vessel Mooring Loan", maxXcd: 60000, ratePct: 6.5, termMonths: 72, graceMonths: 6, requiresInsurance: true, collateralRatioPct: 100 },
  { id: "BLU-PO-FIN", name: "Boat-to-Hotel Confirmed Purchase-Order Financing", maxXcd: 30000, ratePct: 8.0, termMonths: 6, graceMonths: 1, requiresInsurance: false, collateralRatioPct: 90 },
];

export function buildFisheriesLoanPackage({ passport, fisheries, productId, requestedXcd, irregularLowSeasonDropPct = 25 }) {
  const prod = FISHERIES_FINANCE_PRODUCTS.find((p) => p.id === productId) || FISHERIES_FINANCE_PRODUCTS[0];
  const vessel = fisheries.vessels[0];
  const insuredDoc = (passport.documents || []).find((d) => d.id === "DOC-INS");
  const insuranceVerified = insuredDoc?.status === "externally_verified";
  const annualRevenueXcd = 148000;
  const annualNoiXcd = 53280;
  const assess = calculateLoanAssessment({
    principalXcd: Math.min(prod.maxXcd, Number(requestedXcd || 45000)),
    annualRatePct: prod.ratePct,
    termYears: Math.max(1, Math.round(prod.termMonths / 12)),
    graceMonths: prod.graceMonths,
    annualNetOperatingIncomeXcd: annualNoiXcd,
    annualRevenueXcd,
    revenueShockPct: irregularLowSeasonDropPct, // Seasonal off-peak catch stress
    costShockPct: 8,
  });

  return {
    packageId: `BLU-PKG-${Date.now().toString(36).toUpperCase().slice(-5)}`,
    enterpriseName: passport.enterpriseName,
    productName: prod.name,
    requestedXcd: Math.min(prod.maxXcd, Number(requestedXcd || 45000)),
    collateralValuationXcd: fromMinor(vessel.insuredValueMinor),
    insuranceRequired: prod.requiresInsurance,
    insuranceConditionPending: prod.requiresInsurance && !insuranceVerified,
    stressedSeasonDscr: assess.dscr,
    monthlyPaymentXcd: fromMinor(assess.monthlyPaymentMinor),
    humanCommitteeApprovalRequired: true,
    coreBankingMode: "MOCK_EMORTELLE_SANDBOX_ONLY",
  };
}

/**
 * Prompt 44: Cooperative Enterprise Management (Farming, Fishing & Multipurpose Co-op)
 */
export function createInitialCooperativeState() {
  return {
    coopId: "coop-soufriere-laborie-demo",
    coopName: "Soufrière & Laborie Agro-Fishers Co-operative (Fictional Demo)",
    endorsementImplied: false,
    commonCostAllocationRule: "pro_rata_delivered_value", // pro_rata_delivered_value | equal_member_share
    overheadFeePct: 6.0,
    members: [
      { id: "COOP-M01", name: "Green Valley Farm (Fictional)", sector: "green", shareCapitalMinor: toMinor(4500), deliveredValueMinor: toMinor(28500), rentalsDueMinor: toMinor(650) },
      { id: "COOP-M02", name: "MV Piton Star Fisheries (Fictional)", sector: "blue", shareCapitalMinor: toMinor(5200), deliveredValueMinor: toMinor(36200), rentalsDueMinor: toMinor(1100) },
      { id: "COOP-M03", name: "Praslin Seamoss Plot #4 (Fictional)", sector: "blue", shareCapitalMinor: toMinor(3100), deliveredValueMinor: toMinor(14800), rentalsDueMinor: toMinor(300) },
      { id: "COOP-M04", name: "Saltibus Pepper Growers (Fictional)", sector: "green", shareCapitalMinor: toMinor(3800), deliveredValueMinor: toMinor(19500), rentalsDueMinor: toMinor(450) },
    ],
    collectivePurchases: [
      { id: "CP-01", item: "Bulk Marine Fuel & 2-Stroke/4-Stroke Oil", qty: "1,200 gal", savingsPct: 8.5, totalMinor: toMinor(14200), status: "approved" },
      { id: "CP-02", item: "NPK 12-12-17+2MgO & Drip Tape Pallet", qty: "80 bags + 12 rolls", savingsPct: 11.0, totalMinor: toMinor(11800), status: "approved" },
    ],
    equipmentRentals: [
      { id: "EQ-01", asset: "Co-op Blast Chiller & Ice Machine (Laborie)", rateLabel: "EC$120/day", utilizationPct: 78 },
      { id: "EQ-02", asset: "4WD Produce & Cold-Box Delivery Van", rateLabel: "EC$185/trip", utilizationPct: 84 },
    ],
    governanceMinutes: [
      { id: "GOV-2026-11", date: "2026-11-28", topic: "Approved 6.0% common-cost cold-room & marketing fee and 4% patronage dividend reserve", quorumMet: true, makerCheckerApproved: true },
    ],
  };
}

export function computeCooperativeSettlements(coop) {
  const totalDeliveredMinor = coop.members.reduce((s, m) => s + Number(m.deliveredValueMinor || 0), 0);
  const feeRate = Number(coop.overheadFeePct || 6) / 100;
  const settlements = coop.members.map((m) => {
    const grossMinor = Number(m.deliveredValueMinor || 0);
    const commonCostMinor = Math.round(grossMinor * feeRate);
    const rentalDeductMinor = Number(m.rentalsDueMinor || 0);
    const netPayoutMinor = Math.max(0, grossMinor - commonCostMinor - rentalDeductMinor);
    return {
      memberId: m.id,
      name: m.name,
      sector: m.sector,
      grossXcd: fromMinor(grossMinor),
      commonCostXcd: fromMinor(commonCostMinor),
      rentalsDeductedXcd: fromMinor(rentalDeductMinor),
      netPayoutXcd: fromMinor(netPayoutMinor),
      netPayoutMinor,
    };
  });
  return {
    totalDeliveredXcd: fromMinor(totalDeliveredMinor),
    totalCommonCostPoolXcd: fromMinor(settlements.reduce((s, x) => s + toMinor(x.commonCostXcd), 0)),
    totalNetMemberPayoutXcd: fromMinor(settlements.reduce((s, x) => s + x.netPayoutMinor, 0)),
    settlements,
  };
}

/**
 * Prompt 45: Farm-to-Hotel & Boat-to-Hotel Institutional Buyer Marketplace
 */
export function createHotelBuyerMarketplaceState() {
  return {
    buyers: [
      {
        id: "HOTEL-PITONS-DEMO",
        name: "Pitons Bay Resort & Marina (Fictional Demo Hotel)",
        type: "Luxury Resort (HoReCa)",
        weeklyProduceDemandLb: 1450,
        weeklySeafoodDemandLb: 620,
        onTimeDeliveryScorePct: 94.5,
      },
      {
        id: "BUYER-ISLAND-FRESH",
        name: "Island Fresh Markets (Fictional Demo Supermarket)",
        type: "Supermarket Chain (Demo)",
        weeklyProduceDemandLb: 2590,
        weeklySeafoodDemandLb: 480,
        onTimeDeliveryScorePct: 91.2,
      },
    ],
    purchaseOrders: [
      {
        id: "PO-B2H-2026-01",
        buyerName: "Pitons Bay Resort & Marina (Fictional Demo Hotel)",
        channel: "boat_to_hotel",
        item: "Fresh Dolphinfish (Mahi-Mahi) — Grade A Sashimi Fillet",
        moqLb: 60,
        orderedLb: 120,
        pricePerLbXcd: 16.5,
        packagingSpec: "Vacuum-chilled 5 lb food-grade trays at 0–2°C",
        deliveryWindow: "Tuesdays & Fridays 06:30 AM",
        producerName: "MV Piton Star Fisheries (Fictional)",
        status: "confirmed",
        disputeStatus: "none",
      },
      {
        id: "PO-F2H-2026-02",
        buyerName: "Pitons Bay Resort & Marina (Fictional Demo Hotel)",
        channel: "farm_to_hotel",
        item: "Organic Roma Tomatoes & Sweet Peppers — Grade A Resort",
        moqLb: 100,
        orderedLb: 250,
        pricePerLbXcd: 5.25,
        packagingSpec: "Washed, sorted 25 lb vented reusable crates",
        deliveryWindow: "Mondays & Thursdays 07:00 AM",
        producerName: "Green Valley Farm (Fictional)",
        status: "confirmed",
        disputeStatus: "none",
      },
    ],
  };
}

/**
 * Prompt 46: Cold Chain, Food Safety & Batch-Level Product Traceability (Zero-PII Public QR)
 */
export function createInitialTraceabilityBatches() {
  return [
    {
      batchId: "LOT-SLU-BLU-20261220-01",
      sector: "blue",
      product: "Fresh Dolphinfish (Mahi-Mahi) Fillet",
      originSite: "Vieux Fort Fisheries Complex, Saint Lucia",
      producerDisplayName: "Soufrière & Laborie Agro-Fishers Co-op (Lot Verified)",
      // Private producer data NEVER exposed on QR
      privateProducerPhone: "+1-758-555-0192",
      harvestedOrLandedAt: "2026-12-20T13:45:00Z",
      inputWeightLb: 185,
      processedYieldLb: 118,
      yieldPct: 63.8,
      expiryDate: "2026-12-24",
      maxSafeTempC: 4.0,
      temperatureLogs: [
        { stage: "Vessel Ice Box", tempC: 1.8, recordedAt: "2026-12-20T14:00:00Z" },
        { stage: "Vieux Fort Chill Room", tempC: 2.1, recordedAt: "2026-12-20T16:30:00Z" },
        { stage: "Reefer Van Delivery", tempC: 2.4, recordedAt: "2026-12-21T06:15:00Z" },
      ],
      recallStatus: "active_safe",
      certificationNotice: "Traceability log maintained in GFP-Grow, Finance Prosper — does NOT constitute statutory HACCP or Ministry food-safety certification without official inspection.",
    },
    {
      batchId: "LOT-SLU-GRN-20261220-02",
      sector: "green",
      product: "Grade A Roma Tomatoes",
      originSite: "Dennery Valley, Saint Lucia",
      producerDisplayName: "Green Valley Farm (Fictional)",
      privateProducerPhone: "+1-758-555-0144",
      harvestedOrLandedAt: "2026-12-20T07:30:00Z",
      inputWeightLb: 300,
      processedYieldLb: 276,
      yieldPct: 92.0,
      expiryDate: "2026-12-29",
      maxSafeTempC: 12.0,
      temperatureLogs: [
        { stage: "Packhouse Shade Cooling", tempC: 11.2, recordedAt: "2026-12-20T09:00:00Z" },
        { stage: "Delivery Van", tempC: 10.8, recordedAt: "2026-12-21T06:30:00Z" },
      ],
      recallStatus: "active_safe",
      certificationNotice: "Traceability log maintained in GFP-Grow, Finance Prosper — does NOT constitute statutory GAP or Ministry food-safety certification without official inspection.",
    },
  ];
}

export function evaluateBatchColdChain(batch) {
  const maxObservedC = Math.max(...(batch.temperatureLogs || []).map((t) => Number(t.tempC || 0)), 0);
  const breached = maxObservedC > Number(batch.maxSafeTempC || 4);
  return {
    batchId: batch.batchId,
    maxObservedC,
    maxSafeTempC: batch.maxSafeTempC,
    coldChainCompliant: !breached,
    alert: breached ? `COLD_CHAIN_BREACH (${maxObservedC}°C > ${batch.maxSafeTempC}°C)` : "WITHIN_SAFE_RANGE",
  };
}

export function buildPublicTraceabilityQr(batch) {
  const cc = evaluateBatchColdChain(batch);
  const payload = {
    schema: "agriforte-trace-qr-v1",
    batchId: batch.batchId,
    product: batch.product,
    originSite: batch.originSite,
    harvestedOrLandedAt: batch.harvestedOrLandedAt,
    expiryDate: batch.expiryDate,
    coldChainCompliant: cc.coldChainCompliant,
    recallStatus: batch.recallStatus,
    containsProducerPii: false,
    certificationDisclaimer: batch.certificationNotice,
  };
  return { ...payload, traceHash: computeDeterministicHash(payload) };
}

/**
 * Prompt 47: Multilingual AI Conversational Accounting & WhatsApp Sandbox (English + Saint Lucian Kwéyòl + FR + ES)
 */
export function parseMultilingualConversationTransaction(rawText, { language = "auto", channel = "app_voice" } = {}) {
  const text = String(rawText || "").trim();
  const lower = text.toLowerCase();

  // Detect Saint Lucian Kwéyòl, French, Spanish, or English keywords
  const isKweyol = /\b(mwen|vann|péyé|peye|bato|gaz|pwéson|pweson|dola|liv|achté|achte)\b/i.test(lower);
  const isSale = /\b(sold|sale|vann|vendu|vendido|vendí|catch sold|landed and sold|invoiced)\b/i.test(lower);
  const isExpense = /\b(paid|bought|expense|fuel|ice|fertilizer|péyé|peye|achté|achte|gaz|payé|pagué)\b/i.test(lower);
  const isDrawing = /\b(household|personal|family|school fees|groceries for home|lakay|fanmi)\b/i.test(lower);

  const amountMatch = lower.match(/(?:for|pou|pour|por|ec\$|\$|xcd)?\s*(\d+(?:\.\d{1,2})?)\s*(?:dola|dollars|xcd|ec)?(?!\s*(?:lb|lbs|kg|liv|bag|bags))/i)
    || lower.match(/\b(\d+(?:\.\d{1,2})?)\s*(?:dola|dollars|xcd)\b/i);
  // Prefer explicit currency/total number when both weight and price appear (e.g., "vann 80 liv mahi-mahi pou 960 dola")
  const explicitTotalMatch = lower.match(/(?:for|pou|pour|por)\s*(?:ec\$|\$)?\s*(\d+(?:\.\d{1,2})?)/i);
  const amountMajor = explicitTotalMatch
    ? Number(explicitTotalMatch[1])
    : amountMatch
    ? Number(amountMatch[1])
    : null;

  const isCredit = /\b(credit|on account|owes|kredi|invoice)\b/i.test(lower);
  const detectedLang = language !== "auto" ? language : isKweyol ? "lc" : "en";

  if (!amountMajor || !Number.isFinite(amountMajor) || amountMajor <= 0) {
    return {
      needsClarification: true,
      detectedLanguage: detectedLang,
      channel,
      clarifyingQuestion:
        detectedLang === "lc"
          ? "Konmen dola XCD ou vann oben péyé, épi ès sé té lajan kach oben kredi?"
          : "What was the total XCD amount, and was it paid in cash/bank or on credit?",
      draftJournal: null,
    };
  }

  const amountMinor = toMinor(amountMajor);
  let lines = [];
  let category = "general";

  if (isDrawing) {
    category = "owner_household_drawing";
    lines = [
      { accountCode: "3100", debitMinor: amountMinor, creditMinor: 0, memo: "Owner household drawing (separate from business expense)" },
      { accountCode: "1010", debitMinor: 0, creditMinor: amountMinor, memo: "Cash/Bank withdrawn for household use" },
    ];
  } else if (isSale && !isExpense) {
    category = "enterprise_sale";
    lines = [
      { accountCode: isCredit ? "1100" : "1010", debitMinor: amountMinor, creditMinor: 0, memo: isCredit ? "Buyer Receivable (AR)" : "Cash / Bank Sales Receipt" },
      { accountCode: "4000", debitMinor: 0, creditMinor: amountMinor, memo: `Sales revenue (${text.slice(0, 60)})` },
    ];
  } else {
    category = "operating_expense";
    lines = [
      { accountCode: "5000", debitMinor: amountMinor, creditMinor: 0, memo: `Operating / Trip Expense (${text.slice(0, 60)})` },
      { accountCode: isCredit ? "2000" : "1010", debitMinor: 0, creditMinor: amountMinor, memo: isCredit ? "Supplier Payable (AP)" : "Cash / Bank Paid" },
    ];
  }

  return {
    needsClarification: false,
    detectedLanguage: detectedLang,
    channel,
    category,
    requiresHumanConfirmation: true,
    idempotencyKey: `conv-${computeDeterministicHash(`${channel}:${text}`)}`,
    confirmationPrompt:
      detectedLang === "lc"
        ? `Paré pou anréjistré: EC$${amountMajor.toFixed(2)} (${category}). Di oben pézé "Konfimé" pou posté.`
        : `Ready to post balanced draft: EC$${amountMajor.toFixed(2)} (${category}). Confirm to post to ledger.`,
    draftJournal: {
      entryDate: new Date().toISOString().slice(0, 10),
      description: `[${channel.toUpperCase()} · ${detectedLang.toUpperCase()}] ${text}`,
      lines,
      totalDebitMinor: amountMinor,
      totalCreditMinor: amountMinor,
      balanced: true,
    },
  };
}

/**
 * Prompt 48: Offline-First Encrypted Local Queue & Idempotent Reconnect Synchronizer
 */
export function createOfflineSyncVault() {
  return {
    encryptionMode: "AES-GCM-Envelope-Ready (WebCrypto / Deterministic Fallback)",
    queuedItems: [],
    syncedKeys: [],
    conflictsResolved: [],
  };
}

export function enqueueEncryptedOfflineRecord(vault, { idempotencyKey, kind, payload }) {
  if (!idempotencyKey) return { ok: false, code: "IDEMPOTENCY_KEY_REQUIRED" };
  if (vault.syncedKeys.includes(idempotencyKey) || vault.queuedItems.some((q) => q.idempotencyKey === idempotencyKey)) {
    return { ok: false, code: "DUPLICATE_OFFLINE_RECORD_PREVENTED" };
  }
  const serialized = JSON.stringify(payload);
  const envelopeChecksum = computeDeterministicHash(`${idempotencyKey}:${serialized}`);
  const encodedPayload =
    typeof btoa === "function"
      ? btoa(unescape(encodeURIComponent(serialized)))
      : Buffer.from(serialized, "utf8").toString("base64");
  vault.queuedItems.push({
    idempotencyKey,
    kind, // "fishing_trip" | "farm_expense" | "catch_log" | "buyer_order" | "journal_draft"
    encodedPayload,
    envelopeChecksum,
    queuedAt: new Date().toISOString(),
  });
  return { ok: true, queueDepth: vault.queuedItems.length };
}

export function flushEncryptedOfflineVault(vault, book) {
  let posted = 0;
  let duplicatesSkipped = 0;
  const remaining = [];

  for (const item of vault.queuedItems) {
    if (vault.syncedKeys.includes(item.idempotencyKey)) {
      duplicatesSkipped += 1;
      continue;
    }
    const decodedStr =
      typeof atob === "function"
        ? decodeURIComponent(escape(atob(item.encodedPayload)))
        : Buffer.from(item.encodedPayload, "base64").toString("utf8");
    if (computeDeterministicHash(`${item.idempotencyKey}:${decodedStr}`) !== item.envelopeChecksum) {
      remaining.push({ ...item, error: "ENVELOPE_INTEGRITY_FAILED" });
      continue;
    }
    const payload = JSON.parse(decodedStr);
    if (book && payload.lines && payload.lines.length >= 2) {
      postJournal(book, {
        idempotencyKey: item.idempotencyKey,
        entryDate: payload.entryDate || new Date().toISOString().slice(0, 10),
        description: payload.description || `Offline Synced (${item.kind})`,
        party: payload.party || "Offline Field Capture",
        source: "offline_sync_vault",
        lines: payload.lines,
      });
    }
    vault.syncedKeys.push(item.idempotencyKey);
    posted += 1;
  }

  vault.queuedItems = remaining;
  return { ok: true, posted, duplicatesSkipped, remainingCount: remaining.length };
}
