import {
  LEGACY_STORAGE_KEY,
  OECS_COUNTRIES,
  toAmountXCD,
} from "./data.js";
import { mapEntryTypeToSchemaType, normalizeStageKey } from "./ledger.js";

/**
 * Inspects localStorage for legacy AskFordy v1 browser records.
 */
export function detectLegacyLocalData(storage = typeof localStorage !== "undefined" ? localStorage : null) {
  if (!storage) return null;
  try {
    const raw = storage.getItem(LEGACY_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.farms) || parsed.farms.length === 0) {
      return null;
    }
    const entryCount = parsed.farms.reduce(
      (sum, f) => sum + (Array.isArray(f.rows) ? f.rows.length : 0),
      0
    );
    const taskCount = parsed.farms.reduce(
      (sum, f) => sum + (Array.isArray(f.tasks) ? f.tasks.length : 0),
      0
    );
    const chatCount = parsed.farms.reduce(
      (sum, f) => sum + (Array.isArray(f.chat) ? f.chat.length : 0),
      0
    );
    return {
      raw: parsed,
      farmCount: parsed.farms.length,
      entryCount,
      taskCount,
      chatCount,
      alreadyMigrated: Boolean(storage.getItem(`${LEGACY_STORAGE_KEY}:migrated`)),
    };
  } catch {
    return null;
  }
}

/**
 * Transforms legacy `askfordy-v1` browser storage payload into structured
 * Cloud Firestore documents matching:
 * - farms/{farmId}
 * - farms/{farmId}/cropCycles/{cycleId}
 * - farms/{farmId}/cropCycles/{cycleId}/ledgerEntries/{entryId}
 * - farms/{farmId}/aiConsultations/{chatId}
 */
export function transformLegacyDataForFirestore(legacyDb, userId) {
  const farmsPayload = [];

  for (const legacyFarm of legacyDb.farms || []) {
    const territory = OECS_COUNTRIES[legacyFarm.loc ?? legacyDb.loc ?? 0] || OECS_COUNTRIES[0];
    const currency = legacyFarm.unit || "XCD";
    const rows = Array.isArray(legacyFarm.rows) ? legacyFarm.rows : [];
    const firstDate =
      rows.length > 0 && rows[0].date
        ? rows[0].date
        : new Date().toISOString().slice(0, 10);

    const farmDoc = {
      ownerId: userId,
      name: legacyFarm.name || "Migrated Farm",
      country: territory.name,
      territoryId: territory.id,
      areaAcres: Number(legacyFarm.area || 1),
      unit: currency,
      migratedFromLocal: true,
    };

    const cycleDoc = {
      cropName: legacyFarm.crop || "Mixed Crops",
      variety: "Standard",
      plotSize: Number(legacyFarm.area || 1),
      startDate: firstDate,
      status: legacyFarm.closed ? "closed" : "active",
      replantingReservePct: Number(legacyFarm.pct ?? 25),
      unit: currency,
      cycleName: legacyFarm.name || "Migrated Season",
      tasks: Array.isArray(legacyFarm.tasks)
        ? legacyFarm.tasks.map((t) => ({
            note: String(t.note || ""),
            date: String(t.date || firstDate),
            done: Boolean(t.done),
          }))
        : [],
    };

    const ledgerEntries = rows.map((r) => {
      const entryType = r.type === "Grant / Loan" ? "Grant" : r.type || "Expense";
      const amount = Number(r.amount || 0);
      return {
        stage: normalizeStageKey(r.stage),
        type: mapEntryTypeToSchemaType(entryType),
        entryType,
        amount,
        amountXCD: toAmountXCD(amount, currency),
        currency,
        account: r.account || "Cash-on-Hand",
        category: r.stage ? String(r.stage).replace(/^\d+\.\s*/, "") : "General",
        notes: String(r.desc || ""),
        date: String(r.date || firstDate),
        voidedAt: r.void || null,
      };
    });

    const consultations = [];
    if (Array.isArray(legacyFarm.chat) && legacyFarm.chat.length > 0) {
      const messages = [];
      for (const turn of legacyFarm.chat) {
        if (Array.isArray(turn) && turn.length >= 2) {
          messages.push({ role: "user", content: String(turn[0]) });
          messages.push({ role: "assistant", content: String(turn[1]) });
        }
      }
      if (messages.length > 0) {
        consultations.push({
          territory: territory.name,
          farmerType: legacyDb.role || "smallholder_farmer",
          messages,
        });
      }
    }

    farmsPayload.push({
      farmDoc,
      cycleDoc,
      ledgerEntries,
      consultations,
    });
  }

  return {
    farms: farmsPayload,
    academyProgress: legacyDb.done && typeof legacyDb.done === "object" ? legacyDb.done : {},
  };
}
