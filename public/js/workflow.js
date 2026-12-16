/**
 * AskFordy Complete Mobile Seed-to-Bank Farmer Workflow,
 * Digital Scale Integration (Web Bluetooth BLE & Web Serial USB + Tare/Receipt POS),
 * Cash/Bank Reconciliation, Loan Repayment, Savings Reserve,
 * and Caribbean Nutrition & Food Import Bill Reduction Engine.
 */

export const LB_PER_KG = 2.20462;

export const WORKFLOW_STEPS = [
  {
    id: "land_prep",
    num: "01",
    short: "Land Prep",
    title: "1 · Land Preparation & Soil Health",
    ledgerStage: "land_prep",
    summary: "Clear bush, test soil pH, apply agricultural limestone, cut hillside contour drains, or build raised beds/shade-house benches.",
    nutritionLink: "Healthy, balanced soil (pH 6.0–6.5) unlocks mineral-dense produce — stronger nutrition starts in the soil.",
    quickTemplates: [
      { label: "Tractor Clearing / Plowing", category: "Land clearing", entryType: "Expense", defaultAmount: 650, notes: "Tractor brush-cutting, plowing & bed shaping" },
      { label: "Soil pH Test & Limestone", category: "Soil health", entryType: "Expense", defaultAmount: 320, notes: "Soil pH test & agricultural limestone bags" },
      { label: "Contour Drains / Raised Beds", category: "Drainage & beds", entryType: "Expense", defaultAmount: 420, notes: "Contour drain digging & composted bed preparation" },
    ],
  },
  {
    id: "buy_plants",
    num: "02",
    short: "Buy Plants",
    title: "2 · Purchasing Clean Plants, Seedlings & Inputs",
    ledgerStage: "cultivation",
    summary: "Source clean tissue-culture suckers, certified vegetable seedlings, Ministry input vouchers, drip lines, and organic mulch.",
    nutritionLink: "Disease-free planting material guarantees higher yields per acre, directly replacing imported vegetables and root crops.",
    quickTemplates: [
      { label: "Certified Seedlings / Suckers", category: "Planting material", entryType: "Expense", defaultAmount: 550, notes: "Clean seedlings / tissue-culture planting stock" },
      { label: "Apply Ministry Input Voucher", category: "Ministry subsidy", entryType: "Grant", account: "Ministry Voucher", defaultAmount: 500, notes: "Ministry of Agriculture 7-Crop / Backyard Input Voucher" },
      { label: "Drip Lines & Compost / Media", category: "Irrigation & inputs", entryType: "Expense", defaultAmount: 380, notes: "Gravity drip tape, emitters, and composted growing mix" },
    ],
  },
  {
    id: "cultivation",
    num: "03",
    short: "Cultivation",
    title: "3 · Cultivation, Fertigation & IPM Care",
    ledgerStage: "cultivation",
    summary: "Log field labor, weeding, molding, drip fertigation, neem/Bt IPM scouting, and microclimate checks.",
    nutritionLink: "Safe Integrated Pest Management (IPM) produces clean, low-residue food that protects family health and meets hotel/export standards.",
    quickTemplates: [
      { label: "Field Labor (Weeding / Molding)", category: "Field labour", entryType: "Expense", defaultAmount: 360, notes: "Field labor — weeding, molding & pruning" },
      { label: "Fertilizer & Calcium-Boron", category: "Plant nutrition", entryType: "Expense", defaultAmount: 290, notes: "Balanced NPK / organic compost tea & calcium foliar" },
      { label: "Neem / Bt IPM Spray & Traps", category: "IPM protection", entryType: "Expense", defaultAmount: 185, notes: "Sticky traps & approved IPM crop protection" },
    ],
  },
  {
    id: "reaping",
    num: "04",
    short: "Reaping",
    title: "4 · Reaping, Grading & Post-Harvest Handling",
    ledgerStage: "harvest",
    summary: "Harvest at peak ripeness in cool morning hours, wash, grade (Grade A / Market / Processing), pack in ventilated crates, and log haulage.",
    nutritionLink: "Cool-chain morning harvesting preserves Vitamin C, antioxidants, and shelf life — slashing post-harvest food waste.",
    quickTemplates: [
      { label: "Harvest & Grading Labor", category: "Harvest labour", entryType: "Expense", defaultAmount: 320, notes: "Morning harvest labor, washing & Grade-A sorting" },
      { label: "Crates, Bags & Ice / Cool Box", category: "Post-harvest", entryType: "Expense", defaultAmount: 160, notes: "Ventilated harvest crates & food-safe packaging" },
      { label: "Pickup / Market Transport", category: "Haulage", entryType: "Expense", defaultAmount: 180, notes: "Transport from plot to Marketing Board / hotel / market" },
    ],
  },
  {
    id: "weigh_sell",
    num: "05",
    short: "Weigh & Sell",
    title: "5 · Digital Scale POS, Marketing & Sales",
    ledgerStage: "sales",
    summary: "Connect a Bluetooth or USB digital scale (or enter dial-scale weight), tare out the crate, price per lb/kg, issue a receipt, and post straight to the ledger.",
    nutritionLink: "Every weighed pound sold locally tracks real nutrition servings delivered to island families and verifiable food-import dollars kept at home.",
    quickTemplates: [],
  },
  {
    id: "cash_bank",
    num: "06",
    short: "Cash & Bank",
    title: "6 · Cash Collection, Reconciliation & Bank Deposit",
    ledgerStage: "banking",
    summary: "Count physical field cash against the ledger, collect unpaid credit invoices, and deposit harvest proceeds safely into your agribusiness bank or credit union.",
    nutritionLink: "Transparent cash & bank records qualify farmers for lower-interest Ministry/CDB climate-smart loans and institutional buyer contracts.",
    quickTemplates: [],
  },
  {
    id: "loans",
    num: "07",
    short: "Pay Loans",
    title: "7 · Agricultural Loans & Input Credit Management",
    ledgerStage: "banking",
    summary: "Track working-capital loans or input supplier credit, record principal repayments from Cash or Bank, and build a bankable credit history.",
    nutritionLink: "Disciplined credit repayment keeps family farms solvent across seasons so national local food supply stays uninterrupted.",
    quickTemplates: [],
  },
  {
    id: "save_reinvest",
    num: "08",
    short: "Save & Reserve",
    title: "8 · Savings, Replanting Reserve & Next Season Rollover",
    ledgerStage: "replanting_reserve",
    summary: "Ring-fence your target share of net crop income (default 25%) for next cycle’s clean seedlings, greenhouse plastic, and household emergency savings.",
    nutritionLink: "A funded replanting reserve guarantees Cycle 2 starts on time — turning one harvest into permanent household & national food security.",
    quickTemplates: [],
  },
];

/**
 * Caribbean Crop Nutrition & Food Import Substitution Reference Benchmarks
 * (Grounded in FAO/PAHO Caribbean Food-Based Dietary Guidelines & OECS 7-Crop benchmarks)
 */
export const CROP_NUTRITION_CATALOG = [
  {
    id: "dasheen",
    name: "Dasheen / Taro",
    defaultPriceXcdLb: 2.5,
    servingsPerLb: 3.5,
    importReplacementRatio: 1.0,
    nutrition: "Complex low-GI energy, dietary fibre, potassium & Vitamin E — reduces reliance on imported refined starches.",
  },
  {
    id: "sweet_pepper",
    name: "Sweet Bell Pepper",
    defaultPriceXcdLb: 4.5,
    servingsPerLb: 4.5,
    importReplacementRatio: 1.0,
    nutrition: "Very high Vitamin C (>150% DV), Vitamin A & antioxidants — #1 OECS protected-agriculture import-substitution crop.",
  },
  {
    id: "tomato",
    name: "Tomato (Greenhouse / Field)",
    defaultPriceXcdLb: 4.0,
    servingsPerLb: 4.0,
    importReplacementRatio: 1.0,
    nutrition: "Rich in lycopene, potassium & Vitamin C — core fresh staple for hotels, schools & Caribbean kitchens.",
  },
  {
    id: "lettuce",
    name: "Lettuce (Crisphead / Leaf)",
    defaultPriceXcdLb: 5.0,
    servingsPerLb: 6.0,
    importReplacementRatio: 1.0,
    nutrition: "Hydrating folate, Vitamin K & dietary fibre — fast-turn backyard & shade-house crop replacing air-freighted salads.",
  },
  {
    id: "plantain_banana",
    name: "Plantains & Bananas",
    defaultPriceXcdLb: 2.0,
    servingsPerLb: 3.5,
    importReplacementRatio: 0.9,
    nutrition: "Potassium, Vitamin B6 & resistant starch supporting heart health and local staple food sovereignty.",
  },
  {
    id: "herbs_seasoning",
    name: "Seasoning Peppers & Fresh Herbs",
    defaultPriceXcdLb: 7.0,
    servingsPerLb: 10.0,
    importReplacementRatio: 1.0,
    nutrition: "Natural flavouring packed with phytonutrients — replaces ultra-processed high-sodium imported seasonings.",
  },
  {
    id: "greens",
    name: "Pak Choi / Callaloo / Greens",
    defaultPriceXcdLb: 3.5,
    servingsPerLb: 5.0,
    importReplacementRatio: 1.0,
    nutrition: "Bioavailable calcium, iron, folate & Vitamin A — vital for child nutrition & School Feeding Programmes.",
  },
  {
    id: "cucumber",
    name: "Cucumber (Greenhouse / Field)",
    defaultPriceXcdLb: 2.5,
    servingsPerLb: 4.5,
    importReplacementRatio: 0.95,
    nutrition: "High-hydration electrolytes & antioxidants supporting healthy school & hospitality meals.",
  },
  {
    id: "livestock_poultry",
    name: "Local Poultry / Eggs / Small Ruminants",
    defaultPriceXcdLb: 7.5,
    servingsPerLb: 4.0,
    importReplacementRatio: 1.0,
    nutrition: "High-quality complete protein, iron & B12 — directly targets the largest share of CARICOM's meat import bill.",
  },
];

export const BUYER_CHANNELS = [
  "Marketing Board (SLMB / CMC / DEXIA)",
  "Hotel / Resort / Restaurant",
  "Supermarket / Grocer",
  "National School Feeding Programme",
  "Farm Gate / Saturday Market",
  "Agro-Processor / Exporter",
];

/**
 * Parses standard Bluetooth SIG Weight Scale Measurement (0x2A9D) DataView.
 * Bit 0 of flags: 0 = SI (kg, resolution 0.005 kg), 1 = Imperial (lb, resolution 0.01 lb).
 */
export function parseBleWeightMeasurement(dataView) {
  if (!dataView || dataView.byteLength < 3) return null;
  const flags = dataView.getUint8(0);
  const isImperial = (flags & 0x01) === 1;
  const raw = dataView.getUint16(1, true);
  if (isImperial) {
    return { weight: Number((raw * 0.01).toFixed(2)), unit: "lb" };
  }
  return { weight: Number((raw * 0.005).toFixed(3)), unit: "kg" };
}

/**
 * Parses ASCII output lines from USB / RS-232 bench scales
 * (e.g. "ST,GS,+  18.45 lb", "WT: 6.50 kg", "12.25").
 */
export function parseSerialWeightLine(line, fallbackUnit = "lb") {
  const s = String(line || "").trim();
  if (!s) return null;
  const match = s.match(/([+-]?\d+(?:\.\d+)?)\s*(kg|kgs|lb|lbs)?/i);
  if (!match) return null;
  const weight = Math.abs(Number(match[1]));
  if (!Number.isFinite(weight)) return null;
  const rawUnit = (match[2] || "").toLowerCase();
  const unit = rawUnit.startsWith("kg")
    ? "kg"
    : rawUnit.startsWith("lb")
      ? "lb"
      : fallbackUnit;
  return { weight: Number(weight.toFixed(3)), unit };
}

/**
 * Pure scale POS calculation supporting lb/kg input, crate tare deduction,
 * sale valuation, nutrition servings, and import-bill substitution.
 */
export function computeScaleSale({
  grossWeight = 0,
  tareWeight = 0,
  inputUnit = "lb",
  pricePerLb = 2.5,
  cropId = "dasheen",
} = {}) {
  const gross = Math.max(0, Number(grossWeight) || 0);
  const tare = Math.max(0, Number(tareWeight) || 0);
  const netRaw = Math.max(0, gross - tare);
  const netLbs =
    inputUnit === "kg"
      ? Number((netRaw * LB_PER_KG).toFixed(2))
      : Number(netRaw.toFixed(2));
  const netKg =
    inputUnit === "kg"
      ? Number(netRaw.toFixed(2))
      : Number((netRaw / LB_PER_KG).toFixed(2));
  const unitPrice = Math.max(0, Number(pricePerLb) || 0);
  const totalAmount = Number((netLbs * unitPrice).toFixed(2));
  const crop =
    CROP_NUTRITION_CATALOG.find((c) => c.id === cropId) || CROP_NUTRITION_CATALOG[0];
  const nutritionServings = Math.round(netLbs * crop.servingsPerLb);
  const importReplacementXcd = Number(
    (totalAmount * crop.importReplacementRatio).toFixed(2)
  );

  return {
    grossWeight: gross,
    tareWeight: tare,
    inputUnit,
    netLbs,
    netKg,
    pricePerLb: unitPrice,
    totalAmount,
    crop,
    nutritionServings,
    importReplacementXcd,
  };
}

/**
 * Connects to a Bluetooth Smart Scale via Web Bluetooth API (Android Chrome / Desktop Chrome/Edge).
 * Supports standard Bluetooth SIG Weight Scale Service (0x181D) and common BLE UART scales.
 */
export async function connectBluetoothScale(onReading, onStatus) {
  if (typeof navigator === "undefined" || !navigator.bluetooth) {
    throw new Error(
      "Web Bluetooth is not available in this browser. Use Android Chrome / Desktop Chrome, USB Serial Scale, or the Quick-Weight Keypad below."
    );
  }
  onStatus?.("Scanning for nearby Bluetooth scales…");
  const device = await navigator.bluetooth.requestDevice({
    filters: [
      { services: ["weight_scale"] },
      { services: [0x181d] },
      { services: [0xffe0] },
    ],
    optionalServices: [0x181d, 0xffe0, "6e400001-b5a3-f393-e0a9-e50e24dcca9e"],
  });

  onStatus?.(`Connecting to ${device.name || "BLE Scale"}…`);
  const server = await device.gatt.connect();

  // Try standard BLE Weight Scale Service (0x181D -> 0x2A9D)
  try {
    const svc = await server.getPrimaryService(0x181d);
    const char = await svc.getCharacteristic(0x2a9d);
    await char.startNotifications();
    char.addEventListener("characteristicvaluechanged", (e) => {
      const parsed = parseBleWeightMeasurement(e.target.value);
      if (parsed) onReading(parsed);
    });
    onStatus?.(`Connected: ${device.name || "Bluetooth Scale"} (BLE Weight Service)`);
    return {
      name: device.name || "Bluetooth Scale",
      disconnect: () => device.gatt?.disconnect(),
    };
  } catch {
    // Fallback to BLE UART ASCII scale (0xFFE0 -> 0xFFE1)
    const svc = await server.getPrimaryService(0xffe0);
    const char = await svc.getCharacteristic(0xffe1);
    const decoder = new TextDecoder();
    await char.startNotifications();
    char.addEventListener("characteristicvaluechanged", (e) => {
      const text = decoder.decode(e.target.value);
      const parsed = parseSerialWeightLine(text);
      if (parsed) onReading(parsed);
    });
    onStatus?.(`Connected: ${device.name || "BLE UART Scale"}`);
    return {
      name: device.name || "BLE UART Scale",
      disconnect: () => device.gatt?.disconnect(),
    };
  }
}

/**
 * Connects to a USB / RS-232 farm-gate or packhouse bench scale via Web Serial API.
 */
export async function connectSerialScale(onReading, onStatus) {
  if (typeof navigator === "undefined" || !navigator.serial) {
    throw new Error(
      "Web Serial (USB scale) requires Chrome or Edge on desktop/Chromebook. On mobile, use Bluetooth Scale or Quick-Weight entry."
    );
  }
  const port = await navigator.serial.requestPort();
  await port.open({ baudRate: 9600 });
  onStatus?.("Connected to USB / Serial Scale (9600 baud)");

  const decoder = new TextDecoderStream();
  const closed = port.readable.pipeTo(decoder.writable).catch(() => {});
  const reader = decoder.readable.getReader();
  let buffer = "";
  let active = true;

  (async () => {
    try {
      while (active) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += value;
        const lines = buffer.split(/\r?\n/);
        buffer = lines.pop() || "";
        for (const ln of lines) {
          const parsed = parseSerialWeightLine(ln);
          if (parsed) onReading(parsed);
        }
      }
    } catch {
      // stream closed
    }
  })();

  return {
    name: "USB / Serial Scale",
    disconnect: async () => {
      active = false;
      try {
        await reader.cancel();
        await closed;
        await port.close();
      } catch {
        // ignore
      }
    },
  };
}

/**
 * Evaluates physical cash count vs. expected Field Cash-on-Hand from the ledger.
 */
export function evaluateCashReconciliation(expectedCash, countedCash) {
  const exp = Number(Number(expectedCash || 0).toFixed(2));
  const cnt = Number(Number(countedCash || 0).toFixed(2));
  const variance = Number((cnt - exp).toFixed(2));
  if (Math.abs(variance) < 0.01) {
    return {
      expectedCash: exp,
      countedCash: cnt,
      variance: 0,
      status: "balanced",
      message: "Field cash drawer matches your AskFordy ledger exactly.",
    };
  }
  if (variance > 0) {
    return {
      expectedCash: exp,
      countedCash: cnt,
      variance,
      status: "over",
      message: `Cash is over by ${variance.toFixed(2)} — check for an unrecorded farm-gate sale or cash collection.`,
    };
  }
  return {
    expectedCash: exp,
    countedCash: cnt,
    variance,
    status: "short",
    message: `Cash is short by ${Math.abs(variance).toFixed(2)} — check for an unrecorded cash expense, labor payout, or bank deposit.`,
  };
}

/**
 * Computes real Nutrition Security & National Food Import Bill Replacement metrics
 * from the active farm cycle's non-voided sales/harvest ledger entries.
 */
export function computeNutritionAndImportImpact(entries = [], cropName = "") {
  let totalLbs = 0;
  let totalSalesXcd = 0;

  for (const r of entries) {
    if (r.void || r.voidedAt) continue;
    const entryType = r.entryType || (r.type === "revenue" ? "Sale" : "Expense");
    if (entryType !== "Sale" && entryType !== "Invoice") continue;

    const amtXcd =
      typeof r.amountXCD === "number" ? r.amountXCD : Number(r.amount || 0);
    totalSalesXcd += amtXcd;

    if (typeof r.weightLbs === "number" && r.weightLbs > 0) {
      totalLbs += r.weightLbs;
    } else {
      const txt = String(r.notes || r.desc || "");
      const m = txt.match(/([\d,]+(?:\.\d+)?)\s*(lbs?|pounds?)/i);
      if (m) {
        totalLbs += Number(m[1].replaceAll(",", "")) || 0;
      } else {
        const kgM = txt.match(/([\d,]+(?:\.\d+)?)\s*(kgs?|kilograms?)/i);
        if (kgM) {
          totalLbs += (Number(kgM[1].replaceAll(",", "")) || 0) * LB_PER_KG;
        } else if (amtXcd > 0) {
          // Conservative fallback estimate (~EC$3.50/lb average Caribbean fresh produce)
          totalLbs += amtXcd / 3.5;
        }
      }
    }
  }

  const roundedLbs = Math.round(totalLbs);
  // FAO/PAHO Caribbean fresh produce benchmark: ~4 nutritious meal servings per lb
  const healthyServings = Math.round(roundedLbs * 4);
  const householdsFedWeekly = Math.round(healthyServings / 28); // 4-person household × 7 daily fresh servings
  const importBillReplacedXcd = Number(totalSalesXcd.toFixed(2));
  const importBillReplacedUsd = Number((importBillReplacedXcd / 2.7).toFixed(2));

  const matchedCrop =
    CROP_NUTRITION_CATALOG.find((c) =>
      String(cropName || "")
        .toLowerCase()
        .includes(c.name.split(" ")[0].toLowerCase())
    ) || CROP_NUTRITION_CATALOG[0];

  return {
    totalLbsProduced: roundedLbs,
    healthyServingsSupplied: healthyServings,
    householdsFedWeekly,
    importBillReplacedXcd,
    importBillReplacedUsd,
    nutritionHighlight: matchedCrop.nutrition,
  };
}

export function formatFarmGateReceipt({
  farmName,
  territoryName,
  buyer,
  paymentMode,
  sale,
  currency = "XCD",
  dateStr,
}) {
  return [
    `ASKFORDY FARM-GATE SALES RECEIPT`,
    `Farm: ${farmName} (${territoryName})`,
    `Date: ${dateStr}`,
    `Buyer: ${buyer}`,
    `Payment: ${paymentMode}`,
    `--------------------------------`,
    `Product: ${sale.crop.name}`,
    `Gross Weight: ${sale.grossWeight.toFixed(2)} ${sale.inputUnit}`,
    `Crate Tare:   -${sale.tareWeight.toFixed(2)} ${sale.inputUnit}`,
    `Net Weight:   ${sale.netLbs.toFixed(2)} lbs (${sale.netKg.toFixed(2)} kg)`,
    `Unit Price:   ${currency} ${sale.pricePerLb.toFixed(2)} / lb`,
    `TOTAL DUE:    ${currency} ${sale.totalAmount.toFixed(2)}`,
    `--------------------------------`,
    `Nutrition Impact: ~${sale.nutritionServings.toLocaleString()} fresh Caribbean servings`,
    `Food Import Bill Replaced: EC$${sale.importReplacementXcd.toFixed(2)}`,
    `Powered by AskFordy · The OECS AI Institute`,
  ].join("\n");
}
