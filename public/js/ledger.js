import { LEDGER_STAGES, toAmountXCD } from "./data.js";

/**
 * Maps accounting entryType -> Firestore schema `type`:
 * "expense" | "revenue" | "reserve"
 */
export function mapEntryTypeToSchemaType(entryType) {
  switch (entryType) {
    case "Expense":
    case "Principal":
      return "expense";
    case "Sale":
    case "Invoice":
    case "Collection":
    case "Grant":
    case "Loan":
      return "revenue";
    case "Bank Deposit":
    case "Opening":
    case "Reserve":
    default:
      return "reserve";
  }
}

/**
 * Maps legacy numbered stage labels (e.g. "1. Land Prep", "2. Planting & Inputs")
 * into canonical Firestore stage keys:
 * "land_prep" | "cultivation" | "harvest" | "sales" | "banking" | "replanting_reserve"
 */
export function normalizeStageKey(rawStage = "") {
  const s = String(rawStage).toLowerCase().trim();
  if (LEDGER_STAGES.some((st) => st.id === s)) return s;
  if (s.includes("land") || s.startsWith("1.")) return "land_prep";
  if (
    s.includes("plant") ||
    s.includes("input") ||
    s.includes("cultiv") ||
    s.includes("labor") ||
    s.startsWith("2.") ||
    s.startsWith("3.")
  ) {
    return "cultivation";
  }
  if (s.includes("harvest") || s.startsWith("4.")) return "harvest";
  if (s.includes("sale") || s.includes("receiv") || s.startsWith("5.")) return "sales";
  if (s.includes("reserve") || s.includes("replant")) return "replanting_reserve";
  return "banking";
}

export function getStageLabel(stageKey) {
  return (
    LEDGER_STAGES.find((st) => st.id === stageKey)?.label ||
    LEDGER_STAGES[0].label
  );
}

/**
 * Computes seasonal crop ledger balances in exact integer cents before
 * converting back to decimals, matching the original AskFordy accounting engine.
 */
export function computeCycleTotals(entries = [], reservePct = 25) {
  const a = {
    sales: 0,
    cost: 0,
    cash: 0,
    bank: 0,
    voucher: 0,
    debt: 0,
    grant: 0,
    due: 0,
  };

  for (const r of entries) {
    if (r.void || r.voidedAt) continue;
    const rawAmount = typeof r.amount === "number" ? r.amount : Number(r.amountXCD || 0);
    const x = Math.round(rawAmount * 100);
    const w =
      r.account === "Bank Account"
        ? "bank"
        : r.account === "Ministry Voucher"
          ? "voucher"
          : "cash";

    const entryType =
      r.entryType ||
      (r.type === "expense"
        ? "Expense"
        : r.type === "revenue"
          ? "Sale"
          : "Opening");

    switch (entryType) {
      case "Expense":
        a.cost += x;
        a[w] -= x;
        break;
      case "Sale":
        a.sales += x;
        a[w] += x;
        break;
      case "Invoice":
        a.sales += x;
        a.due += x;
        break;
      case "Collection":
        a.due -= x;
        a[w] += x;
        break;
      case "Bank Deposit":
        a.cash -= x;
        a.bank += x;
        break;
      case "Loan":
        a.debt += x;
        a[w] += x;
        break;
      case "Principal":
        a.debt -= x;
        a[w] -= x;
        break;
      case "Grant":
        a.grant += x;
        a[w] += x;
        break;
      case "Opening":
      case "Reserve":
        a[w] += x;
        break;
      default:
        break;
    }
  }

  a.net = a.sales - a.cost;
  a.reserve = Math.max(0, Math.round((a.net * Number(reservePct || 0)) / 100));

  for (const k of Object.keys(a)) {
    a[k] = a[k] / 100;
  }
  return a;
}

/**
 * Builds canonical Firestore ledger entry documents for opening a rolled-over
 * season using only the funded replanting reserve.
 */
export function buildRolloverEntries(totals, sourceCycleName, currency = "XCD", dateStr) {
  const entries = [];
  const bankShare = Math.min(totals.bank, totals.reserve);
  const cashShare = Number((totals.reserve - bankShare).toFixed(2));
  const pairs = [
    [cashShare, "Cash-on-Hand"],
    [Number(bankShare.toFixed(2)), "Bank Account"],
  ];

  for (const [amount, account] of pairs) {
    if (amount > 0) {
      entries.push({
        stage: "replanting_reserve",
        type: "reserve",
        entryType: "Opening",
        account,
        amount,
        amountXCD: toAmountXCD(amount, currency),
        currency,
        category: "Replanting reserve rollover",
        notes: `Reserve from ${sourceCycleName}`,
        date: dateStr,
        voidedAt: null,
      });
    }
  }
  return entries;
}

/**
 * Formats CSV content safely, neutralizing formula-injection prefixes (=, +, -, @).
 */
export function buildLedgerCsv(entries, currency = "XCD", bankOnly = false) {
  const rows = [
    bankOnly
      ? ["Date", "Description", "Amount"]
      : [
          "Date",
          "Stage",
          "LedgerType",
          "Entry",
          "Category",
          "Notes",
          "Account",
          "Amount",
          "AmountXCD",
          "Currency",
          "Voided",
        ],
  ];

  for (const x of entries) {
    const voided = x.voidedAt || x.void || "";
    const entryType = x.entryType || (x.type === "expense" ? "Expense" : "Sale");
    const amt = typeof x.amount === "number" ? x.amount : Number(x.amountXCD || 0);
    const notes = x.notes || x.desc || "";

    if (bankOnly) {
      if (voided || x.account !== "Bank Account" || entryType === "Opening") {
        continue;
      }
      const signed = (["Expense", "Principal"].includes(entryType) ? -1 : 1) * amt;
      rows.push([x.date, notes, Number(signed.toFixed(2))]);
    } else {
      rows.push([
        x.date,
        getStageLabel(x.stage),
        x.type || mapEntryTypeToSchemaType(entryType),
        entryType,
        x.category || "",
        notes,
        x.account || "Cash-on-Hand",
        amt,
        typeof x.amountXCD === "number" ? x.amountXCD : toAmountXCD(amt, currency),
        x.currency || currency,
        voided,
      ]);
    }
  }

  return rows
    .map((r) =>
      r
        .map((v) => {
          const str = String(v ?? "");
          const safe =
            typeof v === "string" && /^\s*[=+@-]/.test(str) ? `'${str}` : str;
          return `"${safe.replaceAll('"', '""')}"`;
        })
        .join(",")
    )
    .join("\r\n");
}
