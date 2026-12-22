/**
 * GFP-Grow, Finance Prosper — Portable Double-Entry Accounting, Financial Reporting, AI Draft Extractor & Bank Reconciliation Engine
 * Prompts 08, 09, 10, 11.
 *
 * Pure deterministic JavaScript (zero Firebase dependency) using integer minor units (cents)
 * so balances never drift from floating-point rounding and the domain remains 100% portable.
 */

export const FARM_CHART_TEMPLATES = [
  { id: "crop", label: "Crop Production (Vegetables, Roots & Tree Crops)" },
  { id: "livestock", label: "Livestock & Small Ruminants" },
  { id: "poultry", label: "Poultry (Broilers & Layers)" },
  { id: "mixed", label: "Mixed Caribbean Farm (Crop + Livestock)" },
  { id: "fisheries", label: "Fisheries & Aquaculture" },
  { id: "cooperative", label: "Agricultural Cooperative / Packhouse" },
  { id: "processing", label: "Agro-Processing & Value-Add" },
];

export const DEFAULT_CHART_OF_ACCOUNTS = [
  // Assets (normal debit)
  { code: "1000", name: "Cash on Hand", type: "asset", normal: "debit", cash: true },
  { code: "1010", name: "Operating Bank Account", type: "asset", normal: "debit", cash: true },
  { code: "1020", name: "Replanting Reserve Savings", type: "asset", normal: "debit", cash: true },
  { code: "1100", name: "Accounts Receivable (Buyers)", type: "asset", normal: "debit" },
  { code: "1200", name: "Farm Inputs & Harvest Inventory", type: "asset", normal: "debit" },
  { code: "1500", name: "Farm Equipment & Greenhouse Assets", type: "asset", normal: "debit" },
  { code: "1590", name: "Accumulated Depreciation", type: "asset", normal: "credit" },
  // Liabilities (normal credit)
  { code: "2000", name: "Accounts Payable (Input Suppliers)", type: "liability", normal: "credit" },
  { code: "2100", name: "Agricultural Loans Payable", type: "liability", normal: "credit" },
  { code: "2200", name: "VAT / Local Tax Payable", type: "liability", normal: "credit" },
  // Equity (normal credit)
  { code: "3000", name: "Owner Capital & Opening Equity", type: "equity", normal: "credit" },
  { code: "3100", name: "Owner Drawings", type: "equity", normal: "debit" },
  { code: "3200", name: "Ministry / Development Grants", type: "equity", normal: "credit" },
  // Revenue (normal credit)
  { code: "4000", name: "Crop Sales Revenue", type: "revenue", normal: "credit" },
  { code: "4100", name: "Livestock & Poultry Sales", type: "revenue", normal: "credit" },
  { code: "4200", name: "Agro-Processed & Contract Sales", type: "revenue", normal: "credit" },
  // Expenses (normal debit)
  { code: "5000", name: "Seeds, Slips & Planting Material", type: "expense", normal: "debit" },
  { code: "5100", name: "Fertilizer, Compost & Crop Nutrition", type: "expense", normal: "debit" },
  { code: "5200", name: "Livestock Feed & Veterinary Inputs", type: "expense", normal: "debit" },
  { code: "5300", name: "Field Labour & Harvesting Wages", type: "expense", normal: "debit" },
  { code: "5400", name: "Irrigation, Fuel, Packaging & Transport", type: "expense", normal: "debit" },
  { code: "5500", name: "Loan Interest & Bank Fees", type: "expense", normal: "debit" },
  { code: "5600", name: "Depreciation Expense", type: "expense", normal: "debit" },
];

export const CARICOM_FX_RATES_TO_USD = {
  XCD: { symbol: "EC$", toUsd: 1 / 2.7, effectiveDate: "2026-12-01" },
  USD: { symbol: "US$", toUsd: 1.0, effectiveDate: "2026-12-01" },
  BBD: { symbol: "Bds$", toUsd: 0.5, effectiveDate: "2026-12-01" },
  JMD: { symbol: "J$", toUsd: 1 / 157.0, effectiveDate: "2026-12-01" },
  TTD: { symbol: "TT$", toUsd: 1 / 6.78, effectiveDate: "2026-12-01" },
  GYD: { symbol: "G$", toUsd: 1 / 209.0, effectiveDate: "2026-12-01" },
  BZD: { symbol: "BZ$", toUsd: 0.5, effectiveDate: "2026-12-01" },
};

export function toMinor(amountMajor) {
  const n = Number(amountMajor);
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100);
}

export function fromMinor(amountMinor) {
  return Number((Math.round(Number(amountMinor || 0)) / 100).toFixed(2));
}

export function formatMinorMoney(amountMinor, currency = "XCD") {
  const meta = CARICOM_FX_RATES_TO_USD[currency] || CARICOM_FX_RATES_TO_USD.XCD;
  const val = fromMinor(amountMinor);
  const sign = val < 0 ? "-" : "";
  return `${sign}${meta.symbol}${Math.abs(val).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function createAccountingBook({
  farmName = "Green Valley Farm (Demo)",
  template = "mixed",
  currency = "XCD",
  basis = "accrual",
} = {}) {
  return {
    farmName,
    template,
    currency,
    basis, // accrual | cash
    reviewStatus: "Unaudited · Management Draft (IAS 41 / IFRS for SMEs accountant sign-off pending)",
    accounts: DEFAULT_CHART_OF_ACCOUNTS.map((a) => ({ ...a })),
    lockedPeriods: [],
    journals: [],
    idempotencyKeys: [],
    bankTransactions: [],
    reconciliations: [],
  };
}

/**
 * Deterministic balanced atomic journal posting (Prompt 08).
 * Enforces integer minor units, balanced debits == credits, idempotency keys,
 * and period locks. Never mutates existing journals.
 */
export function postJournal(book, input) {
  const idempotencyKey = String(input.idempotencyKey || "").trim();
  const entryDate = String(input.entryDate || new Date().toISOString().slice(0, 10));
  const periodKey = entryDate.slice(0, 7);

  if (!idempotencyKey) {
    throw new Error("IDEMPOTENCY_KEY_REQUIRED: Every journal posting requires a unique idempotency key.");
  }
  if (book.idempotencyKeys.includes(idempotencyKey)) {
    throw new Error(`DUPLICATE_IDEMPOTENCY_KEY: Journal "${idempotencyKey}" was already posted.`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(entryDate)) {
    throw new Error("INVALID_ENTRY_DATE: Date must use YYYY-MM-DD format.");
  }
  if (book.lockedPeriods.includes(periodKey)) {
    throw new Error(`PERIOD_LOCKED: Accounting period ${periodKey} is locked. Post an adjustment or reversal in an open period.`);
  }

  const lines = Array.isArray(input.lines) ? input.lines : [];
  if (lines.length < 2) {
    throw new Error("MIN_TWO_LINES_REQUIRED: Double-entry journal requires at least two lines.");
  }

  const accountCodes = new Set(book.accounts.map((a) => a.code));
  let totalDebitMinor = 0;
  let totalCreditMinor = 0;
  const normalizedLines = [];

  for (const raw of lines) {
    const debitMinor = Number(raw.debitMinor || 0);
    const creditMinor = Number(raw.creditMinor || 0);
    if (!accountCodes.has(raw.accountCode)) {
      throw new Error(`UNKNOWN_ACCOUNT: Account code ${raw.accountCode} does not exist in Chart of Accounts.`);
    }
    if (!Number.isInteger(debitMinor) || !Number.isInteger(creditMinor)) {
      throw new Error("INTEGER_MINOR_UNITS_REQUIRED: Journal amounts must be integer minor units (cents).");
    }
    if (debitMinor < 0 || creditMinor < 0) {
      throw new Error("NEGATIVE_AMOUNT_FORBIDDEN: Debit and credit lines must be non-negative.");
    }
    if (debitMinor > 0 && creditMinor > 0) {
      throw new Error("LINE_CANNOT_BE_BOTH_DEBIT_AND_CREDIT: Split debits and credits onto separate lines.");
    }
    totalDebitMinor += debitMinor;
    totalCreditMinor += creditMinor;
    normalizedLines.push({
      accountCode: raw.accountCode,
      debitMinor,
      creditMinor,
      memo: String(raw.memo || "").trim(),
    });
  }

  if (totalDebitMinor <= 0 || totalDebitMinor !== totalCreditMinor) {
    throw new Error(
      `UNBALANCED_JOURNAL: Debits (${totalDebitMinor}) must equal Credits (${totalCreditMinor}).`
    );
  }

  const journal = Object.freeze({
    id: `JRN-${String(book.journals.length + 1).padStart(4, "0")}`,
    idempotencyKey,
    entryDate,
    periodKey,
    description: String(input.description || "Posted farm journal").trim(),
    party: String(input.party || "").trim(),
    source: input.source || "manual", // manual | ai_confirmed | bank_rec | reversal | demo_seed
    modelVersion: input.modelVersion || null,
    reversesJournalId: input.reversesJournalId || null,
    currency: input.currency || book.currency || "XCD",
    totalDebitMinor,
    totalCreditMinor,
    lines: Object.freeze(normalizedLines.map((l) => Object.freeze(l))),
    postedAt: new Date().toISOString(),
    immutable: true,
  });

  book.journals.push(journal);
  book.idempotencyKeys.push(idempotencyKey);
  return journal;
}

/**
 * Authorized Reversal Entry (never mutates or deletes original posted journal).
 */
export function reverseJournal(book, journalId, reason = "Authorized accounting reversal", reversalDate) {
  const original = book.journals.find((j) => j.id === journalId);
  if (!original) {
    throw new Error(`JOURNAL_NOT_FOUND: Cannot find journal ${journalId}.`);
  }
  const alreadyReversed = book.journals.some((j) => j.reversesJournalId === journalId);
  if (alreadyReversed) {
    throw new Error(`ALREADY_REVERSED: Journal ${journalId} has already been reversed.`);
  }
  const dateStr = reversalDate || new Date().toISOString().slice(0, 10);
  return postJournal(book, {
    idempotencyKey: `rev-${journalId}-${dateStr}`,
    entryDate: dateStr,
    description: `REVERSAL of ${journalId}: ${reason}`,
    party: original.party,
    source: "reversal",
    reversesJournalId: journalId,
    currency: original.currency,
    lines: original.lines.map((l) => ({
      accountCode: l.accountCode,
      debitMinor: l.creditMinor,
      creditMinor: l.debitMinor,
      memo: `Reversal of ${original.id}`,
    })),
  });
}

export function lockPeriod(book, periodKey) {
  if (!/^\d{4}-\d{2}$/.test(periodKey)) {
    throw new Error("INVALID_PERIOD: Period must be YYYY-MM.");
  }
  if (!book.lockedPeriods.includes(periodKey)) {
    book.lockedPeriods.push(periodKey);
  }
  return book.lockedPeriods;
}

/**
 * Deterministic Financial Statements (Prompt 09).
 * Reconciles Trial Balance, Income Statement, Balance Sheet, Cash Flow, and Ratios directly from journals.
 */
export function computeFinancialStatements(book, { basis = book.basis || "accrual" } = {}) {
  const accountMap = new Map(book.accounts.map((a) => [a.code, a]));
  const debitSums = new Map();
  const creditSums = new Map();

  for (const j of book.journals) {
    // Cash-basis filter excludes purely non-cash AR/AP accruals when basis === 'cash'
    if (basis === "cash") {
      const touchesCash = j.lines.some((l) => accountMap.get(l.accountCode)?.cash);
      if (!touchesCash) continue;
    }
    for (const l of j.lines) {
      debitSums.set(l.accountCode, (debitSums.get(l.accountCode) || 0) + l.debitMinor);
      creditSums.set(l.accountCode, (creditSums.get(l.accountCode) || 0) + l.creditMinor);
    }
  }

  const trialRows = [];
  let tbTotalDebitMinor = 0;
  let tbTotalCreditMinor = 0;

  let revenueMinor = 0;
  let operatingExpenseMinor = 0;
  let interestExpenseMinor = 0;
  let cashMinor = 0;
  let arMinor = 0;
  let inventoryMinor = 0;
  let fixedAssetsNetMinor = 0;
  let apMinor = 0;
  let loansPayableMinor = 0;
  let taxPayableMinor = 0;
  let capitalMinor = 0;
  let drawingsMinor = 0;
  let grantsMinor = 0;

  for (const acc of book.accounts) {
    const dr = debitSums.get(acc.code) || 0;
    const cr = creditSums.get(acc.code) || 0;
    if (dr === 0 && cr === 0) continue;

    const net = dr - cr; // positive = debit balance, negative = credit balance
    const debitBal = net > 0 ? net : 0;
    const creditBal = net < 0 ? Math.abs(net) : 0;

    tbTotalDebitMinor += debitBal;
    tbTotalCreditMinor += creditBal;

    trialRows.push({
      code: acc.code,
      name: acc.name,
      type: acc.type,
      debitMinor: debitBal,
      creditMinor: creditBal,
    });

    if (acc.type === "revenue") revenueMinor += cr - dr;
    if (acc.type === "expense") {
      if (acc.code === "5500") interestExpenseMinor += dr - cr;
      else operatingExpenseMinor += dr - cr;
    }
    if (acc.cash || acc.code.startsWith("10")) cashMinor += dr - cr;
    else if (acc.code.startsWith("11")) arMinor += dr - cr;
    else if (acc.code.startsWith("12") || acc.code.startsWith("13")) inventoryMinor += dr - cr;
    else if (acc.code.startsWith("15") || acc.type === "asset") fixedAssetsNetMinor += dr - cr;
    else if (acc.code.startsWith("21")) loansPayableMinor += cr - dr;
    else if (acc.code.startsWith("22")) taxPayableMinor += cr - dr;
    else if (acc.type === "liability") apMinor += cr - dr;
    else if (acc.code.startsWith("31")) drawingsMinor += dr - cr;
    else if (acc.code.startsWith("32") || acc.code.startsWith("33")) grantsMinor += cr - dr;
    else if (acc.type === "equity") capitalMinor += cr - dr;
  }

  const totalExpenseMinor = operatingExpenseMinor + interestExpenseMinor;
  const netIncomeMinor = revenueMinor - totalExpenseMinor;

  const totalAssetsMinor = cashMinor + arMinor + inventoryMinor + fixedAssetsNetMinor;
  const totalLiabilitiesMinor = apMinor + loansPayableMinor + taxPayableMinor;
  const totalEquityMinor = capitalMinor + grantsMinor - drawingsMinor + netIncomeMinor;
  const balanceSheetDiffMinor = totalAssetsMinor - (totalLiabilitiesMinor + totalEquityMinor);

  const operatingCashFlowMinor = netIncomeMinor - arMinor - inventoryMinor + apMinor + taxPayableMinor;
  const investingCashFlowMinor = -fixedAssetsNetMinor;
  const financingCashFlowMinor = loansPayableMinor + capitalMinor + grantsMinor - drawingsMinor;
  const netCashChangeMinor = operatingCashFlowMinor + investingCashFlowMinor + financingCashFlowMinor;

  const grossMarginPct =
    revenueMinor > 0 ? Number((((revenueMinor - operatingExpenseMinor) / revenueMinor) * 100).toFixed(1)) : 0;

  return {
    asOfDate: new Date().toISOString().slice(0, 10),
    currency: book.currency || "XCD",
    basis,
    reviewStatus: book.reviewStatus,
    trialBalance: {
      rows: trialRows,
      totalDebitMinor: tbTotalDebitMinor,
      totalCreditMinor: tbTotalCreditMinor,
      differenceMinor: tbTotalDebitMinor - tbTotalCreditMinor,
      balanced: tbTotalDebitMinor === tbTotalCreditMinor,
    },
    incomeStatement: {
      revenueMinor,
      operatingExpenseMinor,
      interestExpenseMinor,
      totalExpenseMinor,
      netIncomeMinor,
      grossMarginPct,
    },
    balanceSheet: {
      cashMinor,
      arMinor,
      inventoryMinor,
      fixedAssetsNetMinor,
      totalAssetsMinor,
      apMinor,
      loansPayableMinor,
      taxPayableMinor,
      totalLiabilitiesMinor,
      capitalMinor,
      grantsMinor,
      drawingsMinor,
      retainedEarningsMinor: netIncomeMinor,
      totalEquityMinor,
      differenceMinor: balanceSheetDiffMinor,
      balanced: balanceSheetDiffMinor === 0,
    },
    cashFlow: {
      operatingCashFlowMinor,
      investingCashFlowMinor,
      financingCashFlowMinor,
      closingCashMinor: cashMinor,
      reconcilesToCash: netCashChangeMinor === cashMinor,
    },
  };
}

/**
 * Prompt 10: AI Accounting Agent Draft Extractor.
 * Parses natural-language farm events (e.g. "sold 100 lb tomatoes for 450, received 300")
 * into schema-validated double-entry drafts requiring explicit human confirmation.
 */
export function extractAccountingDraftFromText(rawText, { currency = "XCD", entryDate } = {}) {
  const text = String(rawText || "").trim();
  const lower = text.toLowerCase();
  const dateStr = entryDate || new Date().toISOString().slice(0, 10);

  if (!text) {
    return {
      valid: false,
      needsClarification: true,
      missingFields: ["description", "amount"],
      promptQuestion: "Please describe the sale, expense, or payment (for example: 'sold 100 lb tomatoes for 450, received 300').",
    };
  }

  const isSale = /\b(sold|sale|invoiced|delivered|revenue|harvest sale)\b/i.test(lower);
  const isLoanRepay = /\b(repaid|loan payment|paid loan)\b/i.test(lower);
  const isBankDeposit = /\b(deposited|bank deposit|transferred to bank)\b/i.test(lower);

  const qtyMatch = text.match(/(\d+(?:\.\d+)?)\s*(lbs?|pounds?|kg|crates?|bunches?|heads?|dozen|birds?)/i);
  const forMatch = text.match(/\b(?:for|total(?:ing)?|worth|at)\s*(?:ec\$|us\$|\$|xcd\s*)?(\d+(?:,\d{3})*(?:\.\d{1,2})?)/i);
  const receivedMatch = text.match(/\b(?:received|paid cash|collected|down payment|cash)\s*(?:ec\$|us\$|\$|xcd\s*)?(\d+(?:,\d{3})*(?:\.\d{1,2})?)/i);
  const fallbackAmt = text.match(/(?:ec\$|us\$|\$|xcd\s*)?(\d+(?:,\d{3})*(?:\.\d{1,2})?)(?:\s*(?:dollars?|xcd|ec))?\s*$/i);

  const totalMajor = forMatch
    ? Number(forMatch[1].replace(/,/g, ""))
    : fallbackAmt
      ? Number(fallbackAmt[1].replace(/,/g, ""))
      : 0;

  if (!Number.isFinite(totalMajor) || totalMajor <= 0) {
    return {
      valid: false,
      needsClarification: true,
      missingFields: ["totalAmount"],
      promptQuestion: "What is the exact total transaction amount in XCD? I will not invent missing figures.",
    };
  }

  const totalMinor = toMinor(totalMajor);
  const lines = [];
  let cashReceivedMinor = 0;
  let outstandingMinor = 0;
  const missingFields = [];

  if (isSale) {
    const receivedMajor = receivedMatch ? Number(receivedMatch[1].replace(/,/g, "")) : totalMajor;
    if (receivedMajor > totalMajor) {
      return {
        valid: false,
        needsClarification: true,
        missingFields: ["cashReceived"],
        promptQuestion: `Cash received (${receivedMajor}) exceeds total sale (${totalMajor}). Please clarify before posting.`,
      };
    }
    cashReceivedMinor = toMinor(receivedMajor);
    outstandingMinor = totalMinor - cashReceivedMinor;

    const isLivestock = /\b(broiler|chicken|egg|goat|sheep|pig|pork|beef|milk|cattle|livestock)\b/i.test(lower);
    const revAccount = isLivestock ? "4100" : "4000";

    if (cashReceivedMinor > 0) {
      lines.push({ accountCode: "1000", debitMinor: cashReceivedMinor, creditMinor: 0, memo: "Cash received on sale" });
    }
    if (outstandingMinor > 0) {
      lines.push({ accountCode: "1100", debitMinor: outstandingMinor, creditMinor: 0, memo: "Accounts Receivable balance due from buyer" });
      missingFields.push("buyerName");
    }
    lines.push({ accountCode: revAccount, debitMinor: 0, creditMinor: totalMinor, memo: text });
  } else if (isBankDeposit) {
    lines.push({ accountCode: "1010", debitMinor: totalMinor, creditMinor: 0, memo: "Deposit to operating bank" });
    lines.push({ accountCode: "1000", debitMinor: 0, creditMinor: totalMinor, memo: "Cash deposited from wallet" });
  } else if (isLoanRepay) {
    lines.push({ accountCode: "2100", debitMinor: totalMinor, creditMinor: 0, memo: "Loan principal repayment" });
    lines.push({ accountCode: "1010", debitMinor: 0, creditMinor: totalMinor, memo: "Bank payment on loan" });
  } else {
    // Expense with optional partial cash / AP credit split
    const paidMajor = receivedMatch ? Number(receivedMatch[1].replace(/,/g, "")) : totalMajor;
    const paidMinor = Math.min(totalMinor, toMinor(paidMajor));
    const apMinor = totalMinor - paidMinor;

    let expAccount = "5400";
    if (/\b(seed|slip|cutting|seedling|plant)\b/i.test(lower)) expAccount = "5000";
    else if (/\b(fertiliz|npk|urea|compost|manure|lime)\b/i.test(lower)) expAccount = "5100";
    else if (/\b(feed|vet|vaccine|chick|ration)\b/i.test(lower)) expAccount = "5200";
    else if (/\b(labour|labor|worker|wage|harvest crew|weed)\b/i.test(lower)) expAccount = "5300";
    else if (/\b(interest|bank fee|charge)\b/i.test(lower)) expAccount = "5500";

    lines.push({ accountCode: expAccount, debitMinor: totalMinor, creditMinor: 0, memo: text });
    if (paidMinor > 0) {
      lines.push({ accountCode: "1000", debitMinor: 0, creditMinor: paidMinor, memo: "Cash paid for farm expense" });
    }
    if (apMinor > 0) {
      lines.push({ accountCode: "2000", debitMinor: 0, creditMinor: apMinor, memo: "Supplier payable balance" });
      missingFields.push("vendorName");
    }
  }

  const totalDebitMinor = lines.reduce((s, l) => s + l.debitMinor, 0);
  const totalCreditMinor = lines.reduce((s, l) => s + l.creditMinor, 0);

  return {
    valid: totalDebitMinor === totalCreditMinor && totalDebitMinor > 0,
    needsClarification: false,
    idempotencyKey: `ai-${Date.now()}-${totalMinor}`,
    entryDate: dateStr,
    currency,
    description: text,
    quantity: qtyMatch ? `${qtyMatch[1]} ${qtyMatch[2]}` : null,
    totalMinor,
    cashReceivedMinor,
    outstandingMinor,
    confidence: missingFields.length === 0 ? 0.94 : 0.82,
    missingFields,
    modelVersion: "askjacs-accounting-deterministic-fallback-v2.1",
    disclosure: "AI/Rule Draft — Human confirmation required before deterministic double-entry posting.",
    lines,
  };
}

/**
 * Prompt 11: Bank Reconciliation Engine.
 * Parses CSV bank statements, deduplicates rows, matches against bank ledger entries,
 * and verifies closing reconciliation difference deterministically.
 */
export function parseBankStatementCsv(csvText = "") {
  const rows = String(csvText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (rows.length < 2) return { imported: [], duplicatesSkipped: 0 };

  const seen = new Set();
  const imported = [];
  let duplicatesSkipped = 0;

  for (let i = 1; i < rows.length; i += 1) {
    const cols = rows[i].split(",").map((c) => c.trim().replace(/^"|"$/g, ""));
    if (cols.length < 3) continue;
    const [date, description, amountStr, ref = ""] = cols;
    const amountMinor = toMinor(amountStr);
    if (!date || !Number.isInteger(amountMinor) || amountMinor === 0) continue;
    const dedupeHash = `${date}|${description.toLowerCase()}|${amountMinor}|${ref.toLowerCase()}`;
    if (seen.has(dedupeHash)) {
      duplicatesSkipped += 1;
      continue;
    }
    seen.add(dedupeHash);
    imported.push({
      id: `BNK-${i}`,
      date,
      description,
      amountMinor,
      reference: ref,
      dedupeHash,
    });
  }
  return { imported, duplicatesSkipped };
}

export function reconcileBankStatement(book, bankLines, openingBalanceMinor = 0, statementClosingMinor = null) {
  const bankLedgerLines = [];
  for (const j of book.journals) {
    for (const l of j.lines) {
      if (l.accountCode === "1010") {
        bankLedgerLines.push({
          journalId: j.id,
          date: j.entryDate,
          description: j.description,
          netMinor: l.debitMinor - l.creditMinor,
          matched: false,
        });
      }
    }
  }

  const matched = [];
  const unmatchedBank = [];

  for (const bl of bankLines) {
    const candidate = bankLedgerLines.find(
      (gl) => !gl.matched && gl.netMinor === bl.amountMinor
    );
    if (candidate) {
      candidate.matched = true;
      matched.push({ bankLine: bl, journalId: candidate.journalId });
    } else {
      unmatchedBank.push(bl);
    }
  }

  const unmatchedLedger = bankLedgerLines.filter((gl) => !gl.matched);
  const bankMovementMinor = bankLines.reduce((s, b) => s + b.amountMinor, 0);
  const computedStatementClosingMinor =
    statementClosingMinor !== null ? statementClosingMinor : openingBalanceMinor + bankMovementMinor;
  const ledgerClosingMinor =
    openingBalanceMinor + bankLedgerLines.reduce((s, gl) => s + gl.netMinor, 0);
  const unmatchedBankSumMinor = unmatchedBank.reduce((s, b) => s + b.amountMinor, 0);
  const unmatchedLedgerSumMinor = unmatchedLedger.reduce((s, gl) => s + gl.netMinor, 0);
  const adjustedDifferenceMinor =
    computedStatementClosingMinor - unmatchedBankSumMinor - (ledgerClosingMinor - unmatchedLedgerSumMinor);

  return {
    openingBalanceMinor,
    statementClosingMinor: computedStatementClosingMinor,
    ledgerClosingMinor,
    matchedCount: matched.length,
    unmatchedBank,
    unmatchedLedger,
    differenceMinor: adjustedDifferenceMinor,
    reconciled: adjustedDifferenceMinor === 0 && unmatchedBank.length === 0 && unmatchedLedger.length === 0,
    bankApiDependencyNote:
      "Manual authorized CSV/statement import active. Consent-based Caribbean open-banking API adapters remain optional and never collect banking passwords.",
  };
}

/**
 * Prompt 08/09: QuickBooks-compatible CSV Journal Export.
 */
export function exportQuickBooksJournalCsv(book) {
  const accountNames = new Map(book.accounts.map((a) => [a.code, a.name]));
  const header = "JournalNo,JournalDate,AccountCode,AccountName,Debits,Credits,Description,Party,Currency,Source";
  const rows = [header];
  for (const j of book.journals) {
    for (const l of j.lines) {
      const escCsv = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
      rows.push(
        [
          escCsv(j.id),
          escCsv(j.entryDate),
          escCsv(l.accountCode),
          escCsv(accountNames.get(l.accountCode) || l.accountCode),
          fromMinor(l.debitMinor).toFixed(2),
          fromMinor(l.creditMinor).toFixed(2),
          escCsv(l.memo || j.description),
          escCsv(j.party),
          escCsv(j.currency),
          escCsv(j.source),
        ].join(",")
      );
    }
  }
  return rows.join("\n");
}
