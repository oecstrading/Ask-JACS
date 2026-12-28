// ============================================================================
// GFP-GROW, FINANCE PROSPER V4.0 — PROMPTS 58, 59, 60 & 61
// Prompt 58: Green & Blue Economy Equipment Sharing Marketplace (15 Asset Types)
// Prompt 59: Integrated Payments, Collections & Reconciliation (8 Channels)
// Prompt 60: Caribbean Regulatory & Statutory Compliance Engine (12 Jurisdictions)
// Prompt 61: Precision Agriculture & Marine IoT Integration (19 Device Types)
// ============================================================================

import { postJournal, toMinor, fromMinor } from "./agriforte-accounting.js";

// ── PROMPT 58: EQUIPMENT SHARING MARKETPLACE ─────────────────────────────────
export const SUPPORTED_EQUIPMENT_CATEGORIES = [
  "tractors",
  "agricultural_machinery",
  "irrigation_equipment",
  "harvesting_equipment",
  "agricultural_drones",
  "fishing_vessels",
  "outboard_motors",
  "fishing_equipment",
  "ice_making_equipment",
  "cold_storage_facilities",
  "refrigerated_vehicles",
  "processing_equipment",
  "warehouses",
  "aquaculture_equipment",
  "solar_powered_equipment",
];

export function createInitialEquipmentMarketplaceState() {
  return {
    platformFeePct: 4.0,
    platformFeePermitted: true,
    listings: [
      {
        listingId: "EQ-SLU-TRACTOR-01",
        category: "tractors",
        sector: "green",
        ownerName: "Black Bay Agro-Machinery Co-op (Fictional Demo)",
        ownerType: "cooperative",
        title: "Massey Ferguson 275 4WD Tractor + Disc Plough",
        location: "Black Bay / Vieux Fort, Saint Lucia",
        photoUrl: "/img/agriforte-hero-farm.jpg",
        acquisitionCostXCD: 118000,
        maintenanceYtdXCD: 6400,
        rateModel: "daily",
        rateXCD: 480,
        depositXCD: 300,
        operatorRequired: true,
        requiredLicenceType: "heavy_agri_operator_permit",
        insuranceActive: true,
        insuranceExpiry: "2027-06-30",
        maintenanceStatus: "serviced_ready",
        lastInspectionDate: "2026-12-01",
        inspectionPassed: true,
        usageRestrictions: "Certified operator mandatory; max slope 18 degrees.",
        availableDates: ["2026-12-22", "2026-12-23", "2026-12-24", "2026-12-28"],
        bookedDaysYtd: 142,
        totalAvailableDaysYtd: 240,
        rentalIncomeYtdXCD: 68160,
      },
      {
        listingId: "EQ-SLU-FISH-02",
        category: "fishing_equipment",
        sector: "blue",
        ownerName: "Laborie Fishers Co-operative Society (Fictional Demo)",
        ownerType: "cooperative",
        title: "Hydraulic Pot Hauler, Insulated Ice Chests (400 lb) & 75HP Spare Outboard",
        location: "Laborie Landing Site, Saint Lucia",
        photoUrl: "/img/agriforte-climate-greenhouse.jpg",
        acquisitionCostXCD: 42000,
        maintenanceYtdXCD: 2850,
        rateModel: "daily",
        rateXCD: 240,
        depositXCD: 200,
        operatorRequired: true,
        requiredLicenceType: "saint_lucia_fishers_vessel_licence",
        insuranceActive: true,
        insuranceExpiry: "2027-04-15",
        maintenanceStatus: "serviced_ready",
        lastInspectionDate: "2026-12-10",
        inspectionPassed: true,
        usageRestrictions: "Valid SLU Fisheries licence & safety flares mandatory; coastal waters only.",
        availableDates: ["2026-12-22", "2026-12-23", "2026-12-26", "2026-12-27"],
        bookedDaysYtd: 118,
        totalAvailableDaysYtd: 240,
        rentalIncomeYtdXCD: 28320,
      },
      {
        listingId: "EQ-SLU-COLD-03",
        category: "cold_storage_facilities",
        sector: "blue",
        ownerName: "Soufrière & Laborie Agro-Fishers Co-op (Fictional Demo)",
        ownerType: "cooperative",
        title: "Solar-Hybrid 20ft Blast Chiller & Cold Storage Bay (≤2°C)",
        location: "Soufrière Wharf, Saint Lucia",
        photoUrl: "/img/agriforte-climate-greenhouse.jpg",
        acquisitionCostXCD: 96000,
        maintenanceYtdXCD: 4100,
        rateModel: "usage",
        rateXCD: 0.35, // XCD per lb per day
        depositXCD: 150,
        operatorRequired: false,
        requiredLicenceType: "food_handler_badge",
        insuranceActive: true,
        insuranceExpiry: "2027-09-30",
        maintenanceStatus: "serviced_ready",
        lastInspectionDate: "2026-12-15",
        inspectionPassed: true,
        usageRestrictions: "Temperature log continuous; washed crates only.",
        availableDates: ["2026-12-21", "2026-12-22", "2026-12-23", "2026-12-24"],
        bookedDaysYtd: 196,
        totalAvailableDaysYtd: 240,
        rentalIncomeYtdXCD: 34200,
      },
    ],
    reservations: [],
    disputes: [],
  };
}

export function createEquipmentReservation(state, req = {}) {
  const listing = state.listings.find((l) => l.listingId === req.listingId);
  if (!listing) throw new Error("EQUIPMENT_LISTING_NOT_FOUND");
  if (!listing.insuranceActive) {
    throw new Error("SAFETY_COMPLIANCE_BLOCK: Cannot rent uninsured productive asset.");
  }
  if (!listing.inspectionPassed || listing.maintenanceStatus !== "serviced_ready") {
    throw new Error("SAFETY_COMPLIANCE_BLOCK: Asset failed or awaits safety inspection.");
  }
  if (listing.operatorRequired && !req.operatorLicenceVerified) {
    throw new Error(`LICENSING_COMPLIANCE_BLOCK: Verified ${listing.requiredLicenceType} required before rental.`);
  }
  const units = Number(req.units || 1);
  if (units <= 0) throw new Error("INVALID_RENTAL_UNITS");

  const grossRentalXCD = Number((listing.rateXCD * units).toFixed(2));
  const platformFeeXCD = state.platformFeePermitted
    ? Number(((grossRentalXCD * state.platformFeePct) / 100).toFixed(2))
    : 0;
  const netOwnerXCD = Number((grossRentalXCD - platformFeeXCD).toFixed(2));

  const reservation = {
    reservationId: `RES-${Date.now().toString(36).toUpperCase()}-${state.reservations.length + 1}`,
    listingId: listing.listingId,
    assetTitle: listing.title,
    category: listing.category,
    renterName: req.renterName || "Green Valley Farm (Demo)",
    renterId: req.renterId || "SLU-GRN-01",
    rateModel: listing.rateModel,
    units,
    grossRentalXCD,
    depositXCD: listing.depositXCD,
    platformFeeXCD,
    netOwnerXCD,
    startDate: req.startDate || "2026-12-22",
    endDate: req.endDate || "2026-12-24",
    operatorLicenceVerified: Boolean(req.operatorLicenceVerified),
    status: "reserved",
    handoverChecklist: null,
    returnInspection: null,
    invoiceId: null,
    postedJournalId: null,
    createdAt: new Date().toISOString(),
  };
  state.reservations.unshift(reservation);
  return reservation;
}

export function executeEquipmentHandover(state, reservationId, checklist = {}) {
  const res = state.reservations.find((r) => r.reservationId === reservationId);
  if (!res) throw new Error("RESERVATION_NOT_FOUND");
  res.status = "active_handover";
  res.handoverChecklist = {
    fuelOrChargeLevelPct: Number(checklist.fuelOrChargeLevelPct ?? 100),
    meterOrHoursStart: Number(checklist.meterOrHoursStart ?? 1240),
    safetyGearVerified: checklist.safetyGearVerified !== false,
    photosAttached: Number(checklist.photosAttached ?? 2),
    signedByRenter: checklist.signedByRenter || res.renterName,
    handedOverAt: new Date().toISOString(),
  };
  return res;
}

export function executeEquipmentReturnAndSettle(state, book, reservationId, inspection = {}) {
  const res = state.reservations.find((r) => r.reservationId === reservationId);
  if (!res) throw new Error("RESERVATION_NOT_FOUND");
  const listing = state.listings.find((l) => l.listingId === res.listingId);
  const damageFeeXCD = Number(inspection.damageFeeXCD || 0);

  res.returnInspection = {
    meterOrHoursEnd: Number(inspection.meterOrHoursEnd ?? (res.handoverChecklist?.meterOrHoursStart || 1240) + res.units * 8),
    condition: damageFeeXCD > 0 ? "damage_documented" : "good_condition",
    damageFeeXCD,
    damageNotes: inspection.damageNotes || "Returned clean and serviceable.",
    inspectedAt: new Date().toISOString(),
  };

  if (damageFeeXCD > 0) {
    state.disputes.unshift({
      disputeId: `DSP-${res.reservationId}`,
      reservationId: res.reservationId,
      damageFeeXCD,
      notes: res.returnInspection.damageNotes,
      status: "open_review",
    });
  }

  // Ensure GL accounts exist
  const ensure = (code, name, type, normal) => {
    if (book && !book.accounts.some((a) => a.code === code)) {
      book.accounts.push({ code, name, type, normal });
    }
  };
  ensure("4240", "Equipment Sharing Rental Revenue", "revenue", "credit");
  ensure("5290", "Platform Equipment Sharing Service Fees", "expense", "debit");

  const totalCollectedXCD = Number((res.grossRentalXCD + damageFeeXCD).toFixed(2));
  let journalId = null;
  if (book) {
    const grossMinor = toMinor(totalCollectedXCD);
    const feeMinor = toMinor(res.platformFeeXCD);
    const cashNetMinor = grossMinor - feeMinor;
    const lines = [
      { accountCode: "1010", debitMinor: cashNetMinor, creditMinor: 0, memo: "Net equipment rental receipt" },
      ...(feeMinor > 0 ? [{ accountCode: "5290", debitMinor: feeMinor, creditMinor: 0, memo: "Platform service fee" }] : []),
      { accountCode: "4240", debitMinor: 0, creditMinor: grossMinor, memo: "Gross equipment rental revenue" },
    ];
    const entry = postJournal(book, {
      entryDate: res.endDate,
      description: `Equipment Rental Settlement: ${res.assetTitle} (${res.units} ${res.rateModel})`,
      party: res.renterName,
      source: "ai_confirmed",
      lines,
      idempotencyKey: `eq-rental:${res.reservationId}`,
    });
    journalId = entry.id;
  }

  if (listing) {
    listing.bookedDaysYtd += res.units;
    listing.rentalIncomeYtdXCD = Number((listing.rentalIncomeYtdXCD + res.grossRentalXCD).toFixed(2));
  }

  res.status = "returned_and_reconciled";
  res.invoiceId = `INV-${res.reservationId}`;
  res.postedJournalId = journalId;
  return res;
}

export function computeEquipmentFleetRoi(state) {
  return state.listings.map((l) => {
    const utilizationPct = Number(((l.bookedDaysYtd / Math.max(1, l.totalAvailableDaysYtd)) * 100).toFixed(1));
    const netProfitXCD = Number((l.rentalIncomeYtdXCD - l.maintenanceYtdXCD).toFixed(2));
    const annualizedRoiPct = Number(((netProfitXCD / Math.max(1, l.acquisitionCostXCD)) * 100).toFixed(1));
    return {
      listingId: l.listingId,
      title: l.title,
      category: l.category,
      utilizationPct,
      rentalIncomeYtdXCD: l.rentalIncomeYtdXCD,
      maintenanceYtdXCD: l.maintenanceYtdXCD,
      netProfitXCD,
      annualizedRoiPct,
    };
  });
}

// ── PROMPT 59: INTEGRATED PAYMENTS, COLLECTIONS & RECONCILIATION ─────────────
export const SUPPORTED_PAYMENT_CHANNELS = [
  "cash",
  "bank_transfer",
  "credit_union_transfer",
  "debit_credit_card",
  "mobile_wallet",
  "qr_payment",
  "online_payment_link",
  "regional_payment_service",
];

function computeMockHmac(payloadStr, secret = "agriforte-sandbox-webhook-key") {
  let h = 5381;
  const s = `${secret}|${payloadStr}`;
  for (let i = 0; i < s.length; i++) {
    h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  }
  return `hmac-sha256-sim-${h.toString(16).padStart(8, "0")}`;
}

export function createInitialPaymentGatewayState() {
  return {
    providerMode: "sandbox_mock_gateway",
    isLicensedBankOrCustodian: false,
    storesRawCardPan: false,
    complianceStatement:
      "GFP-Grow, Finance Prosper uses provider-hosted payment interfaces and does NOT operate as an unlicensed bank, payment custodian, money transmitter, or escrow provider.",
    invoices: [
      {
        invoiceId: "INV-2026-1001",
        customerName: "Pitons Bay Resort & Marina (Fictional Demo Hotel)",
        currency: "XCD",
        totalXCD: 3292.5,
        paidXCD: 0,
        depositXCD: 0,
        status: "unpaid",
        dueDate: "2026-12-30",
        hostedCheckoutUrl: "https://sandbox-pay.wipaycaribbean.mock/checkout/INV-2026-1001",
      },
    ],
    transactions: [],
    refunds: [],
    processedIdempotencyKeys: [],
    auditLog: [],
  };
}

export function signMockPaymentWebhook(eventPayload, secret = "agriforte-sandbox-webhook-key") {
  return computeMockHmac(JSON.stringify(eventPayload), secret);
}

export function processPaymentWebhook(state, book, eventPayload, signature, { webhookSecret = "agriforte-sandbox-webhook-key" } = {}) {
  const expectedSig = computeMockHmac(JSON.stringify(eventPayload), webhookSecret);
  if (signature !== expectedSig) {
    state.auditLog.push({ at: new Date().toISOString(), action: "WEBHOOK_SIGNATURE_REJECTED", eventId: eventPayload.idempotencyKey });
    return { ok: false, rejected: true, reason: "INVALID_WEBHOOK_SIGNATURE" };
  }
  if (!eventPayload.idempotencyKey) {
    return { ok: false, rejected: true, reason: "MISSING_IDEMPOTENCY_KEY" };
  }
  if (state.processedIdempotencyKeys.includes(eventPayload.idempotencyKey)) {
    state.auditLog.push({ at: new Date().toISOString(), action: "DUPLICATE_PAYMENT_BLOCKED", key: eventPayload.idempotencyKey });
    return { ok: false, duplicate: true, reason: "DUPLICATE_PAYMENT_IDEMPOTENCY_KEY" };
  }
  if (!SUPPORTED_PAYMENT_CHANNELS.includes(eventPayload.channel)) {
    return { ok: false, rejected: true, reason: "UNSUPPORTED_PAYMENT_CHANNEL" };
  }

  const invoice = state.invoices.find((i) => i.invoiceId === eventPayload.invoiceId);
  if (!invoice) return { ok: false, rejected: true, reason: "INVOICE_NOT_FOUND" };

  // Record failed payment with recovery instructions (no GL posting)
  if (eventPayload.status === "failed") {
    const failedTx = {
      txId: `PAY-${state.transactions.length + 1}`,
      ...eventPayload,
      providerFeeXCD: 0,
      reconciledToGl: false,
      recoveryAction: "Retry via hosted payment link or switch to Credit Union transfer.",
      recordedAt: new Date().toISOString(),
    };
    state.transactions.unshift(failedTx);
    state.processedIdempotencyKeys.push(eventPayload.idempotencyKey);
    return { ok: true, paymentStatus: "failed", transaction: failedTx };
  }

  const amountXCD = Number(eventPayload.amountXCD || 0);
  const providerFeeXCD = Number(eventPayload.providerFeeXCD || 0);
  const netSettledXCD = Number((amountXCD - providerFeeXCD).toFixed(2));
  if (amountXCD <= 0) return { ok: false, rejected: true, reason: "INVALID_PAYMENT_AMOUNT" };

  let journalId = null;
  if (book) {
    const ensure = (code, name, type, normal) => {
      if (!book.accounts.some((a) => a.code === code)) {
        book.accounts.push({ code, name, type, normal });
      }
    };
    ensure("1120", "Accounts Receivable — Commercial Buyers", "asset", "debit");
    ensure("5295", "Payment Gateway Processing Fees", "expense", "debit");
    ensure("2210", "Customer Deposits & Unearned Revenue", "liability", "credit");

    const creditAccount = eventPayload.isDeposit ? "2210" : "1120";
    const grossMinor = toMinor(amountXCD);
    const feeMinor = toMinor(providerFeeXCD);
    const netMinor = grossMinor - feeMinor;
    const lines = [
      { accountCode: "1010", debitMinor: netMinor, creditMinor: 0, memo: "Net payment settlement" },
      ...(feeMinor > 0 ? [{ accountCode: "5295", debitMinor: feeMinor, creditMinor: 0, memo: "Gateway processing fee" }] : []),
      { accountCode: creditAccount, debitMinor: 0, creditMinor: grossMinor, memo: `Settlement for ${invoice.invoiceId}` },
    ];
    const entry = postJournal(book, {
      entryDate: eventPayload.date || new Date().toISOString().slice(0, 10),
      description: `Payment (${eventPayload.channel}) for ${invoice.invoiceId}`,
      party: invoice.customerName,
      source: "ai_confirmed",
      lines,
      idempotencyKey: `pay:${eventPayload.idempotencyKey}`,
    });
    journalId = entry.id;
  }

  if (eventPayload.isDeposit) {
    invoice.depositXCD = Number((invoice.depositXCD + amountXCD).toFixed(2));
  }
  invoice.paidXCD = Number((invoice.paidXCD + amountXCD).toFixed(2));
  invoice.status = invoice.paidXCD >= invoice.totalXCD - 0.01 ? "paid" : "partially_paid";

  const tx = {
    txId: `PAY-${state.transactions.length + 1}`,
    ...eventPayload,
    providerFeeXCD,
    netSettledXCD,
    reconciledToGl: Boolean(journalId),
    postedJournalId: journalId,
    recordedAt: new Date().toISOString(),
  };
  state.transactions.unshift(tx);
  state.processedIdempotencyKeys.push(eventPayload.idempotencyKey);
  state.auditLog.push({ at: tx.recordedAt, action: "PAYMENT_RECONCILED", txId: tx.txId, amountXCD, journalId });

  return { ok: true, paymentStatus: invoice.status, transaction: tx, invoice };
}

export function issueControlledRefund(state, book, { invoiceId, amountXCD, reason = "Quality credit note", requestedBy, approvedBy } = {}) {
  if (!requestedBy || !approvedBy || requestedBy === approvedBy) {
    throw new Error("SEGREGATION_OF_DUTIES_VIOLATION: Refund requester and approver must be distinct authorized users.");
  }
  const invoice = state.invoices.find((i) => i.invoiceId === invoiceId);
  if (!invoice) throw new Error("INVOICE_NOT_FOUND");
  const amt = Number(amountXCD || 0);
  if (amt <= 0 || amt > invoice.paidXCD + 0.01) {
    throw new Error("INVALID_REFUND_AMOUNT: Refund exceeds settled invoice balance.");
  }

  let journalId = null;
  if (book) {
    if (!book.accounts.some((a) => a.code === "4910")) {
      book.accounts.push({ code: "4910", name: "Sales Returns, Refunds & Credit Notes", type: "revenue", normal: "debit" });
    }
    const minor = toMinor(amt);
    const entry = postJournal(book, {
      entryDate: new Date().toISOString().slice(0, 10),
      description: `Approved Refund / Credit Note for ${invoiceId}: ${reason}`,
      party: invoice.customerName,
      source: "ai_confirmed",
      lines: [
        { accountCode: "4910", debitMinor: minor, creditMinor: 0, memo: "Refund / Credit note" },
        { accountCode: "1010", debitMinor: 0, creditMinor: minor, memo: "Cash refund disbursement" },
      ],
      idempotencyKey: `refund:${invoiceId}:${amt}:${state.refunds.length + 1}`,
    });
    journalId = entry.id;
  }

  invoice.paidXCD = Number(Math.max(0, invoice.paidXCD - amt).toFixed(2));
  invoice.status = invoice.paidXCD <= 0 ? "refunded" : "partially_refunded";

  const refund = {
    refundId: `RFN-${state.refunds.length + 1}`,
    invoiceId,
    amountXCD: amt,
    reason,
    requestedBy,
    approvedBy,
    postedJournalId: journalId,
    issuedAt: new Date().toISOString(),
  };
  state.refunds.unshift(refund);
  state.auditLog.push({ at: refund.issuedAt, action: "REFUND_APPROVED_AND_POSTED", refundId: refund.refundId, approvedBy, journalId });
  return refund;
}

// ── PROMPT 60: CARIBBEAN REGULATORY & STATUTORY COMPLIANCE ENGINE ────────────
export const CARIBBEAN_JURISDICTIONS_REGISTRY = [
  { code: "LC", name: "Saint Lucia", currency: "XCD", fxToUsd: 2.7, bloc: "OECS" },
  { code: "GD", name: "Grenada", currency: "XCD", fxToUsd: 2.7, bloc: "OECS" },
  { code: "DM", name: "Dominica", currency: "XCD", fxToUsd: 2.7, bloc: "OECS" },
  { code: "VC", name: "Saint Vincent and the Grenadines", currency: "XCD", fxToUsd: 2.7, bloc: "OECS" },
  { code: "AG", name: "Antigua and Barbuda", currency: "XCD", fxToUsd: 2.7, bloc: "OECS" },
  { code: "KN", name: "Saint Kitts and Nevis", currency: "XCD", fxToUsd: 2.7, bloc: "OECS" },
  { code: "MS", name: "Montserrat", currency: "XCD", fxToUsd: 2.7, bloc: "OECS" },
  { code: "BB", name: "Barbados", currency: "BBD", fxToUsd: 2.0, bloc: "CARICOM" },
  { code: "TT", name: "Trinidad and Tobago", currency: "TTD", fxToUsd: 6.79, bloc: "CARICOM" },
  { code: "JM", name: "Jamaica", currency: "JMD", fxToUsd: 156.5, bloc: "CARICOM" },
  { code: "GY", name: "Guyana", currency: "GYD", fxToUsd: 209.0, bloc: "CARICOM" },
  { code: "BZ", name: "Belize", currency: "BZD", fxToUsd: 2.0, bloc: "CARICOM" },
];

export const REGULATORY_RULES_LEDGER = [
  // Saint Lucia — Demonstrating historical effective-date rule versioning
  {
    ruleId: "LC-VAT-V1",
    jurisdiction: "Saint Lucia",
    category: "vat_sales_tax",
    effectiveDate: "2024-01-01",
    expiryDate: "2026-06-30",
    ratePct: 12.5,
    unprocessedAgriFoodExempt: true,
    withholdingTaxPct: 10.0,
    authoritativeSource: "Inland Revenue Department Saint Lucia — Value Added Tax Act (Demo Config)",
    verificationStatus: "demonstration_config_verify_official",
    version: "1.0",
    approvalHistory: [{ date: "2024-01-01", by: "Compliance Reviewer (Demo)", note: "Initial statutory baseline" }],
  },
  {
    ruleId: "LC-VAT-V2",
    jurisdiction: "Saint Lucia",
    category: "vat_sales_tax",
    effectiveDate: "2026-07-01",
    expiryDate: null,
    ratePct: 12.5,
    unprocessedAgriFoodExempt: true,
    climateSmartEquipmentConcessionPct: 100,
    withholdingTaxPct: 10.0,
    authoritativeSource: "Saint Lucia Budget / Agricultural Incentives Schedule (Demo Config)",
    verificationStatus: "demonstration_config_verify_official",
    version: "2.0",
    approvalHistory: [{ date: "2026-07-01", by: "Compliance Reviewer (Demo)", note: "Added climate-smart concession flag" }],
  },
  {
    ruleId: "LC-FISH-SEASON-2026",
    jurisdiction: "Saint Lucia",
    category: "fisheries_closed_season",
    effectiveDate: "2026-01-01",
    expiryDate: "2026-12-31",
    closedSeasons: [
      { species: "Caribbean Spiny Lobster", closedFrom: "03-01", closedTo: "08-01", legalBasis: "Saint Lucia Fisheries Regulations (Verify Dept. of Fisheries notice)" },
      { species: "Sea Urchin (Sea Egg)", closedFrom: "01-01", closedTo: "12-31", legalBasis: "Restricted open windows announced by Ministry" },
    ],
    vesselLicenceRenewalMonth: "December",
    authoritativeSource: "Department of Fisheries, Ministry of Agriculture Saint Lucia",
    verificationStatus: "demonstration_config_verify_official",
    version: "2026.1",
    approvalHistory: [{ date: "2026-01-05", by: "Fisheries Compliance Lead (Demo)", note: "2026 seasonal calendar" }],
  },
  {
    ruleId: "LC-PAYROLL-NIC-2026",
    jurisdiction: "Saint Lucia",
    category: "payroll_social_insurance",
    effectiveDate: "2026-01-01",
    expiryDate: null,
    employerNicPct: 5.0,
    employeeNicPct: 5.0,
    caribbeanPayrollAdapterContract: "caribbean-payroll-v1/export-stlucia-nic",
    authoritativeSource: "National Insurance Corporation (NIC) Saint Lucia — Demo Interface",
    verificationStatus: "demonstration_config_verify_official",
    version: "2026.1",
    approvalHistory: [{ date: "2026-01-02", by: "Payroll Integration Architect", note: "Mapped to Caribbean Payroll export schema" }],
  },
  // Grenada — Second Jurisdiction
  {
    ruleId: "GD-VAT-V1",
    jurisdiction: "Grenada",
    category: "vat_sales_tax",
    effectiveDate: "2025-01-01",
    expiryDate: null,
    ratePct: 15.0,
    unprocessedAgriFoodExempt: true,
    withholdingTaxPct: 15.0,
    authoritativeSource: "Inland Revenue Division Grenada — VAT Act (Demo Config)",
    verificationStatus: "demonstration_config_verify_official",
    version: "1.0",
    approvalHistory: [{ date: "2025-01-01", by: "Regional Compliance Lead (Demo)", note: "Grenada OECS localization" }],
  },
  // Barbados — Third Jurisdiction (non-XCD CARICOM currency)
  {
    ruleId: "BB-VAT-V1",
    jurisdiction: "Barbados",
    category: "vat_sales_tax",
    effectiveDate: "2025-01-01",
    expiryDate: null,
    ratePct: 17.5,
    unprocessedAgriFoodExempt: true,
    withholdingTaxPct: 15.0,
    authoritativeSource: "Barbados Revenue Authority — VAT Basket Schedule (Demo Config)",
    verificationStatus: "demonstration_config_verify_official",
    version: "1.0",
    approvalHistory: [{ date: "2025-01-01", by: "Regional Compliance Lead (Demo)", note: "Barbados BBD localization" }],
  },
];

export function resolveEffectiveRegulatoryRule({ jurisdiction, category, transactionDate }) {
  const txDate = String(transactionDate || new Date().toISOString().slice(0, 10)).slice(0, 10);
  const matches = REGULATORY_RULES_LEDGER.filter((r) => {
    if (r.jurisdiction !== jurisdiction || r.category !== category) return false;
    if (txDate < r.effectiveDate) return false;
    if (r.expiryDate && txDate > r.expiryDate) return false;
    return true;
  }).sort((a, b) => (a.effectiveDate < b.effectiveDate ? 1 : -1));

  return matches[0] || null;
}

export function calculateTaxWithHistoricalIntegrity({ jurisdiction, amountMajor, isUnprocessedAgriFood = false, transactionDate }) {
  const rule = resolveEffectiveRegulatoryRule({ jurisdiction, category: "vat_sales_tax", transactionDate });
  if (!rule) {
    return {
      ok: false,
      reason: "NO_VERIFIED_RULE_FOR_DATE",
      jurisdiction,
      transactionDate,
    };
  }
  const appliedRatePct = isUnprocessedAgriFood && rule.unprocessedAgriFoodExempt ? 0 : rule.ratePct;
  const taxMajor = Number(((Number(amountMajor || 0) * appliedRatePct) / 100).toFixed(2));
  return {
    ok: true,
    jurisdiction,
    transactionDate,
    ruleId: rule.ruleId,
    ruleVersion: rule.version,
    verificationStatus: rule.verificationStatus,
    authoritativeSource: rule.authoritativeSource,
    exemptApplied: appliedRatePct === 0,
    appliedRatePct,
    netAmountMajor: Number(amountMajor || 0),
    taxMajor,
    grossAmountMajor: Number((Number(amountMajor || 0) + taxMajor).toFixed(2)),
    historicalIntegrityPinned: true,
  };
}

// ── PROMPT 61: PRECISION AGRICULTURE & MARINE IoT INTEGRATION ────────────────
export const SUPPORTED_IOT_DEVICE_TYPES = {
  agriculture: [
    "soil_moisture_sensor",
    "soil_ph_ec_probe",
    "weather_station",
    "temperature_sensor",
    "smart_irrigation_system",
    "drip_solenoid_valve",
    "water_level_sensor",
    "greenhouse_monitor",
    "greenhouse_shade_fan_relay",
    "poultry_climate_controller",
    "ammonia_nh3_sensor",
    "trough_water_level_sensor",
    "solar_fence_monitor",
    "agricultural_drone",
    "digital_weighing_scale",
  ],
  fisheries_aquaculture: [
    "vessel_gps_authorized",
    "fuel_monitoring_system",
    "engine_monitor",
    "digital_fish_scale",
    "water_temp_sensor",
    "dissolved_oxygen_sensor",
    "solar_pond_aerator_relay",
    "seamoss_drying_moisture_sensor",
    "salinity_sensor",
    "aquaculture_water_quality_hub",
  ],
  processing_logistics: [
    "cold_storage_temp_sensor",
    "coolbot_chiller_controller",
    "refrigeration_monitor",
    "energy_meter",
    "warehouse_sensor",
    "delivery_tracker",
  ],
};

export function createInitialIoTState() {
  return {
    simulationMode: true,
    autonomousMarineControlAllowed: false,
    navigationGuidanceAllowed: false,
    devices: [
      {
        deviceId: "IOT-IRR-SLU-01",
        deviceToken: "tok-irr-blackbay-01",
        protocol: "MQTT",
        domain: "agriculture",
        deviceType: "soil_moisture_sensor",
        enterpriseId: "SLU-GRN-01",
        label: "Black Bay Greenhouse Zone A — Soil Moisture & Drip Probe",
        maskedLocation: "Vieux Fort South (Exact Farm GPS Redacted)",
        thresholds: { minMoisturePct: 28, maxMoisturePct: 75 },
        lastSeenAt: "2026-12-21T14:30:00Z",
        status: "online",
      },
      {
        deviceId: "IOT-AQUA-SLU-02",
        deviceToken: "tok-aqua-laborie-02",
        protocol: "HTTPS",
        domain: "fisheries_aquaculture",
        deviceType: "dissolved_oxygen_sensor",
        enterpriseId: "SLU-BLU-12",
        label: "Laborie Tilapia Pond #2 — Dissolved Oxygen & Temp Probe",
        maskedLocation: "Laborie Inland Zone (Exact Coordinates Redacted)",
        thresholds: { minDoMgL: 4.5, maxTempC: 31.5 },
        lastSeenAt: "2026-12-21T14:32:00Z",
        status: "online",
      },
      {
        deviceId: "IOT-COLD-SLU-03",
        deviceToken: "tok-cold-soufriere-03",
        protocol: "MQTT",
        domain: "processing_logistics",
        deviceType: "cold_storage_temp_sensor",
        enterpriseId: "SLU-COOP-01",
        label: "Soufrière Wharf Chiller Bay 1 — Seafood Cold-Chain Sensor",
        maskedLocation: "Soufrière Landing Hub (Masked)",
        thresholds: { maxTempC: 4.0 },
        lastSeenAt: "2026-12-21T14:35:00Z",
        status: "online",
      },
    ],
    telemetryLog: [],
    alerts: [],
    seenPacketIds: [],
    offlineBuffer: [],
  };
}

export function ingestIoTTelemetryPacket(state, packet = {}) {
  const device = state.devices.find((d) => d.deviceId === packet.deviceId);
  if (!device || !packet.deviceToken || device.deviceToken !== packet.deviceToken) {
    state.alerts.unshift({
      alertId: `IOT-SEC-${state.alerts.length + 1}`,
      severity: "critical",
      code: "UNAUTHORIZED_IOT_DEVICE",
      deviceId: packet.deviceId || "unknown",
      message: "Rejected telemetry packet from unregistered or invalid-token IoT device.",
      at: new Date().toISOString(),
    });
    return { ok: false, rejected: true, reason: "UNAUTHORIZED_IOT_DEVICE" };
  }
  if (packet.requestedCommand && /steer|helm|autopilot|engine_kill|navigate/i.test(packet.requestedCommand)) {
    return { ok: false, rejected: true, reason: "AUTONOMOUS_MARINE_CONTROL_PROHIBITED" };
  }
  if (!packet.timestamp || Number.isNaN(Date.parse(packet.timestamp))) {
    return { ok: false, rejected: true, reason: "INVALID_TIMESTAMP" };
  }
  const packetId = packet.packetId || `${packet.deviceId}:${packet.timestamp}`;
  if (state.seenPacketIds.includes(packetId)) {
    return { ok: false, duplicate: true, reason: "DUPLICATE_TELEMETRY_PACKET" };
  }

  // Strip raw GPS coordinates before storage to protect farm/fishing grounds
  const sanitizedMetrics = { ...(packet.metrics || {}) };
  if ("lat" in sanitizedMetrics || "lng" in sanitizedMetrics || "gps" in sanitizedMetrics) {
    delete sanitizedMetrics.lat;
    delete sanitizedMetrics.lng;
    delete sanitizedMetrics.gps;
    sanitizedMetrics.locationPrivacyMasked = true;
  }

  const triggeredAlerts = [];
  if (device.deviceType === "soil_moisture_sensor" && sanitizedMetrics.moisturePct < device.thresholds.minMoisturePct) {
    triggeredAlerts.push({
      alertId: `IOT-ALT-${state.alerts.length + 1}`,
      severity: "warning",
      code: "IRRIGATION_LOW_MOISTURE",
      deviceId: device.deviceId,
      message: `Soil moisture dropped to ${sanitizedMetrics.moisturePct}% (below ${device.thresholds.minMoisturePct}%). Recommend drip irrigation cycle.`,
      at: packet.timestamp,
    });
  }
  if (device.deviceType === "dissolved_oxygen_sensor" && sanitizedMetrics.doMgL < device.thresholds.minDoMgL) {
    triggeredAlerts.push({
      alertId: `IOT-ALT-${state.alerts.length + 1}`,
      severity: "critical",
      code: "AQUACULTURE_LOW_DISSOLVED_OXYGEN",
      deviceId: device.deviceId,
      message: `Pond dissolved oxygen fell to ${sanitizedMetrics.doMgL} mg/L (< ${device.thresholds.minDoMgL} mg/L). Activate paddlewheel aeration immediately.`,
      at: packet.timestamp,
    });
  }
  if (device.deviceType === "cold_storage_temp_sensor" && sanitizedMetrics.tempC > device.thresholds.maxTempC) {
    triggeredAlerts.push({
      alertId: `IOT-ALT-${state.alerts.length + 1}`,
      severity: "critical",
      code: "COLD_CHAIN_TEMPERATURE_BREACH",
      deviceId: device.deviceId,
      message: `Seafood chiller reached ${sanitizedMetrics.tempC}°C (> ${device.thresholds.maxTempC}°C). Inspect compressor & review Batch Traceability hold.`,
      at: packet.timestamp,
    });
  }

  device.lastSeenAt = packet.timestamp;
  state.seenPacketIds.push(packetId);
  const record = {
    packetId,
    deviceId: device.deviceId,
    deviceType: device.deviceType,
    protocol: device.protocol,
    timestamp: packet.timestamp,
    metrics: sanitizedMetrics,
    alertsTriggered: triggeredAlerts.length,
    simulated: true,
  };
  state.telemetryLog.unshift(record);
  triggeredAlerts.forEach((a) => state.alerts.unshift(a));

  return { ok: true, record, alerts: triggeredAlerts };
}

export function detectMissingTelemetry(state, { nowIso = new Date().toISOString(), maxSilenceMinutes = 60 } = {}) {
  const nowMs = Date.parse(nowIso);
  const stale = [];
  for (const d of state.devices) {
    const silenceMinutes = Math.round((nowMs - Date.parse(d.lastSeenAt)) / 60000);
    if (silenceMinutes > maxSilenceMinutes) {
      d.status = "telemetry_missing";
      stale.push({ deviceId: d.deviceId, label: d.label, silenceMinutes });
      state.alerts.unshift({
        alertId: `IOT-STALE-${state.alerts.length + 1}`,
        severity: "warning",
        code: "MISSING_TELEMETRY",
        deviceId: d.deviceId,
        message: `No telemetry from ${d.label} for ${silenceMinutes} minutes.`,
        at: nowIso,
      });
    }
  }
  return stale;
}
