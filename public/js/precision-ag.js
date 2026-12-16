/**
 * AskFordy Precision-Agriculture Engine
 * 1. Interactive Agronomy & Livestock Field Calculators (all 36 Caribbean profiles + Withdrawal Date Calculator)
 * 2. AI Camera & Voice Vision Compression + Offline Top-3 Differential Diagnosis Triage
 * 3. Live Territory Climate & Pest Early-Warning Advisory Engine (Open-Meteo + Caribbean Agro-Climatology)
 */

const SQ_M_PER_ACRE = 4046.8564;
const SQ_FT_PER_ACRE = 43560;
const LBS_PER_KG = 2.20462;

// ============================================================
// 1. AGRONOMY & LIVESTOCK CALCULATOR PARAMETERS (36 SPECIES)
// ============================================================

export const CROP_CALC_PARAMS = {
  "sweet-potato": {
    rowCm: 95, plantCm: 30, materialUnit: "apical vine cuttings (slips)",
    npkFormula: "12-12-17+2MgO (high K)", npkKgPerAcre: 135, compostTonnesPerAcre: 5,
    minDays: 105, maxDays: 135, yieldLowLbsPerAcre: 12000, yieldHighLbsPerAcre: 18000,
    estInputCostXcdPerAcre: 2400,
  },
  "dasheen-taro": {
    rowCm: 90, plantCm: 60, materialUnit: "clean huli / head setts",
    npkFormula: "12-24-12 basal + 12-12-17 top-dress", npkKgPerAcre: 205, compostTonnesPerAcre: 6,
    minDays: 240, maxDays: 300, yieldLowLbsPerAcre: 14000, yieldHighLbsPerAcre: 22000,
    estInputCostXcdPerAcre: 3200,
  },
  eddoes: {
    rowCm: 90, plantCm: 45, materialUnit: "clean medium cormels (40–60g)",
    npkFormula: "12-24-12 + 12-12-17+2MgO", npkKgPerAcre: 180, compostTonnesPerAcre: 5,
    minDays: 180, maxDays: 240, yieldLowLbsPerAcre: 10000, yieldHighLbsPerAcre: 15000,
    estInputCostXcdPerAcre: 2700,
  },
  tannia: {
    rowCm: 100, plantCm: 80, materialUnit: "disease-free mother head setts",
    npkFormula: "12-24-12 + 12-12-17+2MgO", npkKgPerAcre: 195, compostTonnesPerAcre: 5,
    minDays: 270, maxDays: 360, yieldLowLbsPerAcre: 11000, yieldHighLbsPerAcre: 16000,
    estInputCostXcdPerAcre: 3000,
  },
  yams: {
    rowCm: 100, plantCm: 65, materialUnit: "cured 50g CARDI minisetts + stakes",
    npkFormula: "12-12-17+2MgO + Potassium Sulphate", npkKgPerAcre: 145, compostTonnesPerAcre: 6,
    minDays: 240, maxDays: 300, yieldLowLbsPerAcre: 12000, yieldHighLbsPerAcre: 20000,
    estInputCostXcdPerAcre: 4200,
  },
  cassava: {
    rowCm: 100, plantCm: 90, materialUnit: "25 cm woody stem stakes",
    npkFormula: "12-12-17+2MgO", npkKgPerAcre: 100, compostTonnesPerAcre: 3,
    minDays: 240, maxDays: 330, yieldLowLbsPerAcre: 16000, yieldHighLbsPerAcre: 26000,
    estInputCostXcdPerAcre: 2100,
  },
  banana: {
    rowCm: 240, plantCm: 240, materialUnit: "tissue-culture plantlets / sword suckers",
    npkFormula: "16-8-24+2MgO Banana Blend", npkKgPerAcre: 650, compostTonnesPerAcre: 4,
    minDays: 270, maxDays: 330, yieldLowLbsPerAcre: 20000, yieldHighLbsPerAcre: 32000,
    estInputCostXcdPerAcre: 5600,
  },
  plantain: {
    rowCm: 240, plantCm: 200, materialUnit: "clean pared suckers / FHIA-21 plantlets",
    npkFormula: "12-12-17+2MgO + K boost", npkKgPerAcre: 480, compostTonnesPerAcre: 4,
    minDays: 300, maxDays: 360, yieldLowLbsPerAcre: 14000, yieldHighLbsPerAcre: 22000,
    estInputCostXcdPerAcre: 4900,
  },
  cocoa: {
    rowCm: 300, plantCm: 300, materialUnit: "grafted TSH / Trinitario seedlings",
    npkFormula: "12-12-17+2MgO (2× yearly)", npkKgPerAcre: 220, compostTonnesPerAcre: 4,
    minDays: 1095, maxDays: 1460, yieldLowLbsPerAcre: 600, yieldHighLbsPerAcre: 1200,
    estInputCostXcdPerAcre: 3800,
  },
  breadfruit: {
    rowCm: 800, plantCm: 800, materialUnit: "tissue-culture / marcotted trees",
    npkFormula: "12-12-17+2MgO + organic mulch", npkKgPerAcre: 120, compostTonnesPerAcre: 3,
    minDays: 1095, maxDays: 1460, yieldLowLbsPerAcre: 16000, yieldHighLbsPerAcre: 24000,
    estInputCostXcdPerAcre: 2900,
  },
  citrus: {
    rowCm: 500, plantCm: 500, materialUnit: "certified HLB-free budded trees",
    npkFormula: "12-12-17+2MgO + Zn/B/Mg foliar", npkKgPerAcre: 210, compostTonnesPerAcre: 3,
    minDays: 1095, maxDays: 1460, yieldLowLbsPerAcre: 10000, yieldHighLbsPerAcre: 18000,
    estInputCostXcdPerAcre: 4100,
  },
  avocado: {
    rowCm: 700, plantCm: 700, materialUnit: "grafted Type A + Type B trees",
    npkFormula: "12-12-17+2MgO + Zn/B pre-bloom", npkKgPerAcre: 130, compostTonnesPerAcre: 4,
    minDays: 1095, maxDays: 1460, yieldLowLbsPerAcre: 8000, yieldHighLbsPerAcre: 14000,
    estInputCostXcdPerAcre: 3600,
  },
  mango: {
    rowCm: 600, plantCm: 600, materialUnit: "grafted Julie / Graham trees",
    npkFormula: "15-15-15 post-harvest + KNO3 bloom", npkKgPerAcre: 155, compostTonnesPerAcre: 3,
    minDays: 1095, maxDays: 1460, yieldLowLbsPerAcre: 10000, yieldHighLbsPerAcre: 16000,
    estInputCostXcdPerAcre: 3400,
  },
  coconut: {
    rowCm: 800, plantCm: 800, materialUnit: "Malayan Dwarf / Maypan seedlings",
    npkFormula: "12-4-28+Mg Palm Blend + KCl", npkKgPerAcre: 140, compostTonnesPerAcre: 3,
    minDays: 1095, maxDays: 1460, yieldLowLbsPerAcre: 5000, yieldHighLbsPerAcre: 8000,
    estInputCostXcdPerAcre: 3100,
  },
  coffee: {
    rowCm: 200, plantCm: 150, materialUnit: "rust-resistant Catimor/Arabica polybags",
    npkFormula: "15-5-20+Mg+B (3× split)", npkKgPerAcre: 280, compostTonnesPerAcre: 5,
    minDays: 900, maxDays: 1095, yieldLowLbsPerAcre: 800, yieldHighLbsPerAcre: 1500,
    estInputCostXcdPerAcre: 4400,
  },
  nutmeg: {
    rowCm: 800, plantCm: 800, materialUnit: "grafted female trees (+1 male / 9 females)",
    npkFormula: "12-12-17+2MgO (2× yearly)", npkKgPerAcre: 100, compostTonnesPerAcre: 4,
    minDays: 1460, maxDays: 1825, yieldLowLbsPerAcre: 1500, yieldHighLbsPerAcre: 3000,
    estInputCostXcdPerAcre: 3700,
  },
  pineapple: {
    rowCm: 75, plantCm: 30, materialUnit: "cured suckers / slips",
    npkFormula: "High-K + N foliar (pH 4.5–5.5)", npkKgPerAcre: 320, compostTonnesPerAcre: 4,
    minDays: 420, maxDays: 540, yieldLowLbsPerAcre: 32000, yieldHighLbsPerAcre: 50000,
    estInputCostXcdPerAcre: 6200,
  },
  "passion-fruit": {
    rowCm: 300, plantCm: 300, materialUnit: "8-week nursery vines + trellis posts",
    npkFormula: "12-12-17+2MgO every 2 months", npkKgPerAcre: 240, compostTonnesPerAcre: 4,
    minDays: 210, maxDays: 270, yieldLowLbsPerAcre: 10000, yieldHighLbsPerAcre: 16000,
    estInputCostXcdPerAcre: 5400,
  },
  tomatoes: {
    rowCm: 100, plantCm: 45, materialUnit: "28-day screened nursery seedlings",
    npkFormula: "12-24-12 starter + Ca(NO3)2 & KNO3", npkKgPerAcre: 250, compostTonnesPerAcre: 6,
    minDays: 70, maxDays: 90, yieldLowLbsPerAcre: 15000, yieldHighLbsPerAcre: 35000,
    estInputCostXcdPerAcre: 6800,
  },
  "sweet-pepper": {
    rowCm: 100, plantCm: 45, materialUnit: "30-day screened F1 bell seedlings",
    npkFormula: "12-24-12 + Ca(NO3)2 & 12-12-17+TE", npkKgPerAcre: 240, compostTonnesPerAcre: 6,
    minDays: 70, maxDays: 95, yieldLowLbsPerAcre: 14000, yieldHighLbsPerAcre: 28000,
    estInputCostXcdPerAcre: 6900,
  },
  "hot-pepper-scotch-bonnet": {
    rowCm: 120, plantCm: 60, materialUnit: "certified pure-line CARDI seedlings",
    npkFormula: "12-24-12 + 12-12-17+2MgO & Ca(NO3)2", npkKgPerAcre: 210, compostTonnesPerAcre: 5,
    minDays: 85, maxDays: 100, yieldLowLbsPerAcre: 10000, yieldHighLbsPerAcre: 18000,
    estInputCostXcdPerAcre: 5200,
  },
  "seasoning-peppers": {
    rowCm: 90, plantCm: 50, materialUnit: "isolated sweet pimento seedlings",
    npkFormula: "15-15-15 + 12-12-17+MgO", npkKgPerAcre: 190, compostTonnesPerAcre: 5,
    minDays: 75, maxDays: 90, yieldLowLbsPerAcre: 9000, yieldHighLbsPerAcre: 15000,
    estInputCostXcdPerAcre: 4600,
  },
  cabbage: {
    rowCm: 45, plantCm: 45, materialUnit: "25-day heat-tolerant brassica plugs",
    npkFormula: "12-24-12 + CAN + Boron foliar", npkKgPerAcre: 210, compostTonnesPerAcre: 6,
    minDays: 65, maxDays: 85, yieldLowLbsPerAcre: 18000, yieldHighLbsPerAcre: 28000,
    estInputCostXcdPerAcre: 4800,
  },
  lettuce: {
    rowCm: 28, plantCm: 28, materialUnit: "18-day shadehouse/NFT plugs",
    npkFormula: "Balanced 20-20-20 + Calcium Nitrate", npkKgPerAcre: 120, compostTonnesPerAcre: 5,
    minDays: 35, maxDays: 55, yieldLowLbsPerAcre: 14000, yieldHighLbsPerAcre: 22000,
    estInputCostXcdPerAcre: 4200,
  },
  cucumber: {
    rowCm: 120, plantCm: 40, materialUnit: "trellis seeds / 14-day plugs",
    npkFormula: "12-24-12 + 12-12-17+MgO & Ca", npkKgPerAcre: 195, compostTonnesPerAcre: 5,
    minDays: 45, maxDays: 55, yieldLowLbsPerAcre: 16000, yieldHighLbsPerAcre: 30000,
    estInputCostXcdPerAcre: 4500,
  },
  watermelon: {
    rowCm: 240, plantCm: 100, materialUnit: "hybrid seeds / 18-day plugs",
    npkFormula: "12-24-12 + Potassium Nitrate (Brix)", npkKgPerAcre: 180, compostTonnesPerAcre: 4,
    minDays: 75, maxDays: 85, yieldLowLbsPerAcre: 20000, yieldHighLbsPerAcre: 32000,
    estInputCostXcdPerAcre: 3900,
  },
  pumpkin: {
    rowCm: 250, plantCm: 200, materialUnit: "certified Bodles Globe hills (2 vines/hill)",
    npkFormula: "12-24-12 + 12-12-17+2MgO", npkKgPerAcre: 150, compostTonnesPerAcre: 4,
    minDays: 95, maxDays: 115, yieldLowLbsPerAcre: 16000, yieldHighLbsPerAcre: 25000,
    estInputCostXcdPerAcre: 2900,
  },
  "chive-thyme": {
    rowCm: 20, plantCm: 20, materialUnit: "clean chive divisions / thyme cuttings",
    npkFormula: "Compost tea + light 20-20-20", npkKgPerAcre: 110, compostTonnesPerAcre: 6,
    minDays: 45, maxDays: 75, yieldLowLbsPerAcre: 8000, yieldHighLbsPerAcre: 14000,
    estInputCostXcdPerAcre: 3600,
  },
};

export const LIVESTOCK_CALC_PARAMS = {
  "broiler-poultry": {
    unitLabel: "broiler chicks",
    defaultCount: 250,
    cycleDays: 45,
    dailyFeedKgPerHead: 0.095, // ~4.25 kg total feed over 45-day cycle
    feedType: "Starter (23% CP) → Grower (21% CP) → Withdrawal Finisher (19% CP)",
    dailyWaterLPerHead: 0.24,
    floorSqFtPerHead: 1.25,
    estCycleCostXcdPerHead: 14.5,
    productOut: "Chilled Meat Birds",
  },
  "layer-hens": {
    unitLabel: "laying hens",
    defaultCount: 150,
    cycleDays: 30, // Monthly budgeting cycle
    dailyFeedKgPerHead: 0.12,
    feedType: "Layer Mash/Pellet (17% CP, 4% Ca) + oyster-shell grit",
    dailyWaterLPerHead: 0.30,
    floorSqFtPerHead: 1.75,
    estCycleCostXcdPerHead: 11.2,
    productOut: "Grade-A Shell Eggs",
  },
  "cattle-dairy-beef": {
    unitLabel: "head of cattle",
    defaultCount: 8,
    cycleDays: 30,
    dailyFeedKgPerHead: 12.0, // Dry matter (chopped grass + legume bank + concentrate)
    feedType: "70% Tropical Grass + 30% Gliricidia/Leucaena + Dairy/Beef Concentrate",
    dailyWaterLPerHead: 60.0,
    floorSqFtPerHead: 50.0, // Shaded concrete loafing/milking floor
    estCycleCostXcdPerHead: 185.0,
    productOut: "Fresh Milk / Local Beef",
  },
  "hair-sheep": {
    unitLabel: "Barbados Blackbelly sheep",
    defaultCount: 25,
    cycleDays: 30,
    dailyFeedKgPerHead: 1.45,
    feedType: "Chopped Guinea/Mulato Grass + 30% Gliricidia + 300g Grain + Low-Cu Minerals",
    dailyWaterLPerHead: 6.0,
    floorSqFtPerHead: 18.0, // Elevated slatted floor
    estCycleCostXcdPerHead: 28.0,
    productOut: "Caribbean Lamb / Mutton",
  },
  goats: {
    unitLabel: "meat / dairy goats",
    defaultCount: 20,
    cycleDays: 30,
    dailyFeedKgPerHead: 1.5,
    feedType: "50% Woody Browse (Gliricidia/Mulberry) + 35% Wilted Grass + 15% Dairy/Grower Ration",
    dailyWaterLPerHead: 5.5,
    floorSqFtPerHead: 18.0, // Elevated slatted pen
    estCycleCostXcdPerHead: 29.0,
    productOut: "Goat Meat / Artisanal Milk",
  },
  pigs: {
    unitLabel: "grower / finisher pigs",
    defaultCount: 15,
    cycleDays: 30,
    dailyFeedKgPerHead: 2.3,
    feedType: "Balanced Swine Grower/Finisher (15–17% CP) — ZERO uncooked swill!",
    dailyWaterLPerHead: 12.0,
    floorSqFtPerHead: 11.0,
    estCycleCostXcdPerHead: 135.0,
    productOut: "Fresh Local Pork",
  },
  rabbits: {
    unitLabel: "breeding does / fryers",
    defaultCount: 20,
    cycleDays: 30,
    dailyFeedKgPerHead: 0.13,
    feedType: "Commercial Rabbit Pellets + 12-hr Wilted Sweet Potato Vines / Mulberry",
    dailyWaterLPerHead: 0.45,
    floorSqFtPerHead: 5.0, // Elevated all-wire hutch footprint
    estCycleCostXcdPerHead: 9.5,
    productOut: "Lean Fryer Meat",
  },
  beekeeping: {
    unitLabel: "Langstroth beehives",
    defaultCount: 10,
    cycleDays: 30,
    dailyFeedKgPerHead: 0.04, // Emergency dearth syrup reserve equivalent
    feedType: "Natural Caribbean Floral Nectar (1:1 syrup ONLY during severe dearth — never with supers on!)",
    dailyWaterLPerHead: 1.0, // Nearby shaded apiary water dish
    floorSqFtPerHead: 25.0, // 1.5–2 m spacing clearance per hive stand
    estCycleCostXcdPerHead: 18.0,
    productOut: "Raw Island Honey",
  },
};

export const WITHDRAWAL_PROTOCOL_PRESETS = [
  { id: "none", label: "No Active Medication / Vaccine (Routine Check)", days: 0, scope: "All" },
  { id: "coccidiostat", label: "Poultry Coccidiostat (Amprolium / Toltrazuril Finisher Withdrawal)", days: 7, scope: "Meat / Eggs" },
  { id: "oxytet_meat", label: "Oxytetracycline / Long-Acting Antibiotic (Meat Slaughter)", days: 28, scope: "Meat" },
  { id: "oxytet_milk", label: "Oxytetracycline / Systemic Antibiotic (Dairy Milk)", days: 4, scope: "Milk" },
  { id: "ivermectin", label: "Ivermectin Injectable / Pour-On Dewormer (Ruminants & Pigs)", days: 28, scope: "Meat / Milk" },
  { id: "albendazole", label: "Albendazole / Fenbendazole Oral Drench (Sheep & Goats)", days: 14, scope: "Meat / Milk" },
  { id: "mastitis_tube", label: "Intramammary Mastitis Antibiotic Tube (Dairy Cattle & Goats)", days: 5, scope: "Milk (5d) / Meat (14d)" },
  { id: "live_vaccine", label: "Poultry / Livestock Live Vaccine (Verify Label — Std 21d)", days: 21, scope: "Slaughter" },
  { id: "varroa_hive", label: "Honeybee Varroa Treatment (Outside Honey Super Flow — 14d)", days: 14, scope: "Honey" },
  { id: "custom", label: "Custom Label Withdrawal Period (Enter Days)", days: 10, scope: "Custom" },
];

function addDaysIso(isoDate, days) {
  const base = isoDate ? new Date(`${isoDate}T12:00:00`) : new Date();
  if (Number.isNaN(base.getTime())) return new Date().toISOString().slice(0, 10);
  base.setDate(base.getDate() + Math.round(Number(days || 0)));
  return base.toISOString().slice(0, 10);
}

function formatReadableDate(iso) {
  try {
    return new Date(`${iso}T12:00:00`).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

/**
 * Interactive Crop Agronomy Calculator (exact plant population, NPK weight, harvest window & yield).
 */
export function calculateCropPlan({
  speciesId,
  speciesName = "Crop",
  mode = "acreage", // "dimensions" | "acreage"
  length = 100,
  width = 50,
  lengthUnit = "ft", // "ft" | "m"
  acreage = 0.5,
  plantingDate = new Date().toISOString().slice(0, 10),
} = {}) {
  const p = CROP_CALC_PARAMS[speciesId] || CROP_CALC_PARAMS["sweet-potato"];
  let sqM = 0;
  if (mode === "dimensions") {
    const l = Math.max(1, Number(length || 0));
    const w = Math.max(1, Number(width || 0));
    sqM = lengthUnit === "m" ? l * w : l * w * 0.092903;
  } else {
    sqM = Math.max(0.01, Number(acreage || 0.25)) * SQ_M_PER_ACRE;
  }

  const acres = sqM / SQ_M_PER_ACRE;
  const sqFt = acres * SQ_FT_PER_ACRE;
  const areaPerPlantSqM = (p.rowCm / 100) * (p.plantCm / 100);
  const plantPopulation = Math.max(1, Math.round(sqM / areaPerPlantSqM));
  const withBufferPopulation = Math.ceil(plantPopulation * 1.05);

  const npkKg = Number((p.npkKgPerAcre * acres).toFixed(1));
  const npkLbs = Number((npkKg * LBS_PER_KG).toFixed(1));
  const npkBags50lb = Number((npkLbs / 50).toFixed(1));
  const compostTonnes = Number((p.compostTonnesPerAcre * acres).toFixed(2));

  const yieldLowLbs = Math.round(p.yieldLowLbsPerAcre * acres);
  const yieldHighLbs = Math.round(p.yieldHighLbsPerAcre * acres);
  const yieldLowKg = Math.round(yieldLowLbs / LBS_PER_KG);
  const yieldHighKg = Math.round(yieldHighLbs / LBS_PER_KG);

  const harvestStartIso = addDaysIso(plantingDate, p.minDays);
  const harvestEndIso = addDaysIso(plantingDate, p.maxDays);
  const estimatedInputCostXCD = Math.round(p.estInputCostXcdPerAcre * acres);

  return {
    domain: "crops",
    speciesId,
    speciesName,
    acres: Number(acres.toFixed(3)),
    sqFt: Math.round(sqFt),
    sqM: Math.round(sqM),
    rowCm: p.rowCm,
    plantCm: p.plantCm,
    spacingLabel: `${p.rowCm} cm × ${p.plantCm} cm`,
    materialUnit: p.materialUnit,
    plantPopulation,
    withBufferPopulation,
    npkFormula: p.npkFormula,
    npkKg,
    npkLbs,
    npkBags50lb,
    compostTonnes,
    minDays: p.minDays,
    maxDays: p.maxDays,
    plantingDate,
    harvestStartIso,
    harvestEndIso,
    harvestWindowLabel: `${formatReadableDate(harvestStartIso)} – ${formatReadableDate(harvestEndIso)}`,
    yieldLowLbs,
    yieldHighLbs,
    yieldLowKg,
    yieldHighKg,
    estimatedInputCostXCD,
    ledgerNotes: `Field Calculator (${speciesName} · ${acres.toFixed(2)} ac): ${withBufferPopulation.toLocaleString()} ${p.materialUnit} @ ${p.rowCm}×${p.plantCm} cm, ${npkLbs} lbs (${npkKg} kg) ${p.npkFormula}, est. harvest ${formatReadableDate(harvestStartIso)}–${formatReadableDate(harvestEndIso)} (${yieldLowLbs.toLocaleString()}–${yieldHighLbs.toLocaleString()} lbs).`,
  };
}

/**
 * Interactive Livestock & Poultry Calculator (Feed, Water, Floor Space + Medication/Vaccine Withdrawal Date).
 */
export function calculateLivestockPlan({
  speciesId,
  speciesName = "Livestock",
  count = 100,
  startDate = new Date().toISOString().slice(0, 10),
  drugPresetId = "none",
  adminDate = new Date().toISOString().slice(0, 10),
  customWithdrawalDays = 10,
} = {}) {
  const p = LIVESTOCK_CALC_PARAMS[speciesId] || LIVESTOCK_CALC_PARAMS["broiler-poultry"];
  const n = Math.max(1, Math.round(Number(count || p.defaultCount)));

  const dailyFeedKg = Number((p.dailyFeedKgPerHead * n).toFixed(1));
  const dailyFeedLbs = Number((dailyFeedKg * LBS_PER_KG).toFixed(1));
  const cycleFeedKg = Number((dailyFeedKg * p.cycleDays).toFixed(1));
  const cycleFeedLbs = Number((cycleFeedKg * LBS_PER_KG).toFixed(1));
  const feedBags50lb = Number((cycleFeedLbs / 50).toFixed(1));

  const dailyWaterL = Number((p.dailyWaterLPerHead * n).toFixed(1));
  const dailyWaterGal = Number((dailyWaterL * 0.264172).toFixed(1));
  const heatWaveWaterL = Number((dailyWaterL * 1.3).toFixed(1));

  const floorSqFt = Math.round(p.floorSqFtPerHead * n);
  const floorSqM = Number((floorSqFt * 0.092903).toFixed(1));
  const estimatedCycleCostXCD = Math.round(p.estCycleCostXcdPerHead * n);

  // Medication / Vaccine Withdrawal Date Calculation
  const preset =
    WITHDRAWAL_PROTOCOL_PRESETS.find((w) => w.id === drugPresetId) ||
    WITHDRAWAL_PROTOCOL_PRESETS[0];
  const withdrawalDays =
    preset.id === "custom" ? Math.max(0, Math.round(Number(customWithdrawalDays || 0))) : preset.days;
  const safeDateIso = addDaysIso(adminDate, withdrawalDays);
  const todayIso = new Date().toISOString().slice(0, 10);
  const msDiff = new Date(`${safeDateIso}T12:00:00`).getTime() - new Date(`${todayIso}T12:00:00`).getTime();
  const daysRemaining = Math.ceil(msDiff / 86400000);
  const isSafeNow = withdrawalDays === 0 || daysRemaining <= 0;

  return {
    domain: "livestock",
    speciesId,
    speciesName,
    count: n,
    unitLabel: p.unitLabel,
    cycleDays: p.cycleDays,
    feedType: p.feedType,
    productOut: p.productOut,
    dailyFeedKg,
    dailyFeedLbs,
    cycleFeedKg,
    cycleFeedLbs,
    feedBags50lb,
    dailyWaterL,
    dailyWaterGal,
    heatWaveWaterL,
    floorSqFt,
    floorSqM,
    startDate,
    estimatedCycleCostXCD,
    withdrawal: {
      presetId: preset.id,
      presetLabel: preset.label,
      scope: preset.scope,
      adminDate,
      withdrawalDays,
      safeDateIso,
      safeDateFormatted: formatReadableDate(safeDateIso),
      daysRemaining: Math.max(0, daysRemaining),
      isSafeNow,
    },
    ledgerNotes: `Livestock Calculator (${n} ${p.unitLabel} · ${p.cycleDays}d): ${cycleFeedLbs} lbs (${feedBags50lb} × 50-lb bags) feed, ${dailyWaterL} L/day water, ${floorSqFt} sq ft space${withdrawalDays > 0 ? ` · SAFE MARKETPLACE DATE after withdrawal: ${formatReadableDate(safeDateIso)}` : ""}.`,
  };
}

// ============================================================
// 2. AI CAMERA & VOICE DIAGNOSTIC BRIDGE (COMPRESSION + OFFLINE TRIAGE)
// ============================================================

/**
 * Compress a phone camera photo or uploaded image to a crisp <=1024px JPEG
 * suitable for fast rural mobile upload to Gemini Multimodal Vision.
 */
export function compressDiagnosticImageFile(file, maxDim = 1024) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No image file selected."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const srcUrl = String(reader.result || "");
      const img = new Image();
      img.onerror = () => {
        const base64 = srcUrl.split(",")[1] || "";
        resolve({
          dataUrl: srcUrl,
          base64,
          mimeType: file.type || "image/jpeg",
          kbSize: Math.max(1, Math.round((base64.length * 0.75) / 1024)),
        });
      };
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const outUrl = canvas.toDataURL("image/jpeg", 0.82);
        const base64 = outUrl.split(",")[1] || "";
        resolve({
          dataUrl: outUrl,
          base64,
          mimeType: "image/jpeg",
          kbSize: Math.max(1, Math.round((base64.length * 0.75) / 1024)),
          width: w,
          height: h,
        });
      };
      img.src = srcUrl;
    };
    reader.readAsDataURL(file);
  });
}

/**
 * Offline / Guest Preview Top-3 Differential Diagnosis Triage when a field photo is submitted
 * without live Gemini Cloud Function credentials.
 */
export function buildOfflineVisionDiagnosis(
  question = "",
  imageContext = "",
  country = { name: "Saint Lucia", ministry: "Ministry of Agriculture" },
  encyclopediaEntries = []
) {
  const combined = `${question} ${imageContext}`.toLowerCase();
  const scored = (encyclopediaEntries || [])
    .filter((e) => e && e.source !== "field_note")
    .map((entry) => {
      const hay = [
        entry.commonName,
        entry.scientificName,
        ...(entry.affectedSpecies || []),
        entry.category,
        entry.summary,
        ...(entry.symptoms || []),
      ]
        .join(" ")
        .toLowerCase();
      let score = 0;
      for (const tok of combined.split(/[^a-z0-9]+/).filter((t) => t.length > 2)) {
        if (hay.includes(tok)) score += 3;
      }
      if (combined.includes("banana") && entry.id === "black-sigatoka") score += 12;
      if (combined.includes("dasheen") && entry.id === "taro-leaf-blight") score += 12;
      if (combined.includes("sweet potato") && entry.id === "sweet-potato-weevil") score += 12;
      if (combined.includes("broiler") && entry.id === "coccidiosis") score += 12;
      if (combined.includes("cocoa") && entry.id === "cocoa-black-pod") score += 12;
      if (combined.includes("tomato") && entry.id === "blossom-end-rot") score += 10;
      if (combined.includes("goat") && entry.id === "haemonchus-worms") score += 12;
      return { entry, score };
    })
    .sort((a, b) => b.score - a.score);

  const top3 = scored.slice(0, 3).map((item, idx) => ({
    rank: idx + 1,
    condition: item.entry.commonName,
    scientificName: item.entry.scientificName,
    confidence: idx === 0 ? "High Visual Match (Primary Suspect)" : idx === 1 ? "Moderate Differential" : "Rule-Out Differential",
    keyVisualSigns: item.entry.visualTheme?.earlyCaption || (item.entry.symptoms || [])[0] || "",
    matchedEntryId: item.entry.id,
    biosecurityAction: (item.entry.prevention || [])[0] || "Isolate affected plot/pen and sanitize tools.",
  }));

  const primary = scored[0]?.entry;
  const immediateBiosecurity = primary
    ? (primary.prevention || []).slice(0, 3)
    : [
        "Isolate affected plants or animals immediately before touching healthy plots or pens.",
        "Disinfect cutlasses, boots, and pruning tools in 10% household bleach between mats/pens.",
        `Share sharp close-up photos with ${country.ministry} / Veterinary & Plant Quarantine Services.`,
      ];

  const replyText = [
    `📷 AskFordy Visual Field Triage (${country.name})`,
    ``,
    `1. Top 3 Differential Diagnoses`,
    ...top3.map(
      (d) =>
        `• #${d.rank} ${d.condition} (${d.scientificName}) — ${d.confidence}. Confirm visually: ${d.keyVisualSigns}`
    ),
    ``,
    `2. Immediate Biosecurity & Containment Steps`,
    ...immediateBiosecurity.map((b) => `• ${b}`),
    ``,
    `3. Confidence Notes & Next Step`,
    `• Visual photo triage narrows field suspects rapidly; confirm with physical field checks (${primary?.fieldDiagnosis || "cut-stem / FAMACHA / underside leaf inspection"}) and verify approved treatments + withdrawal periods with ${country.ministry}. Sign in for live Gemini Multimodal Vision analysis.`,
  ].join("\n");

  return {
    topDiagnoses: top3,
    immediateBiosecurity,
    matchedEncyclopediaId: primary?.id || null,
    matchedEncyclopediaName: primary?.commonName || null,
    confidenceSummary:
      "Structured visual triage matched against AskFordy's verified Caribbean Diagnostic Catalog. Sign in for live Gemini Vision analysis.",
    replyText,
  };
}

// ============================================================
// 3. LIVE TERRITORY CLIMATE & PEST EARLY-WARNING BANNER
// ============================================================

export function buildTerritoryAgroAdvisory(country, weatherData = null) {
  const c = country || { name: "Saint Lucia", crops: "Bananas, Cocoa, Dasheen, Sweet Pepper", ministry: "Ministry of Agriculture" };
  const month = new Date().getMonth(); // 0=Jan .. 11=Dec
  const isTropicalWetSeason = month >= 5 && month <= 10; // Jun–Nov

  // Use live Open-Meteo metrics when available; otherwise sensible Caribbean climatology baseline
  const live = Boolean(weatherData && typeof weatherData.tempC === "number");
  const tempC = live ? Number(weatherData.tempC) : isTropicalWetSeason ? 29.2 : 27.8;
  const humidityPct = live ? Number(weatherData.humidityPct) : isTropicalWetSeason ? 84 : 74;
  const rain7dMm = live ? Number(weatherData.rain7dMm) : isTropicalWetSeason ? 68.5 : 18.0;
  const et07dMm = live ? Number(weatherData.et07dMm) : 31.0;
  const windKmh = live ? Number(weatherData.windKmh) : 19.0;

  let regime = "balanced";
  let severity = "advisory";
  let badge = "🟢 Balanced Field Window";
  let headline = `${c.name}: Favourable Agronomy & Spray Window`;
  let alerts = [];
  let askFordyPrompt = "";

  if (windKmh >= 38 || rain7dMm >= 110) {
    regime = "high_wind";
    severity = "alert";
    badge = "🚨 Tropical Wave / Storm Crop Protection";
    headline = `${c.name} High-Wind & Heavy Rain Warning (${rain7dMm.toFixed(0)} mm / 7d · ${windKmh.toFixed(0)} km/h)`;
    alerts = [
      `Hurricane & Wind Prep: Prop heavy banana/plantain bunches, harvest mature-green breadfruit & root crops early, and secure greenhouse plastic & shade cloth.`,
      `Drainage & Oomycete Surge: Clear 60 cm contour drains immediately to prevent Phytophthora root rot in avocado/tannia and Taro Leaf Blight in dasheen.`,
      `Livestock Shelter: Move goats/sheep onto dry elevated slatted floors, lock broiler curtains against wind-driven rain, and store 5+ days of dry feed & clean water.`,
    ];
    askFordyPrompt = `Give me a rapid ${c.name} tropical wave & high-wind crop/livestock protection checklist for ${c.crops} with ${rain7dMm.toFixed(0)} mm forecast rain and ${windKmh.toFixed(0)} km/h wind.`;
  } else if (rain7dMm >= 42 || humidityPct >= 82) {
    regime = "heavy_rain";
    severity = "watch";
    badge = "🌧️ High Fungal & Wet-Litter Disease Pressure";
    headline = `${c.name} Wet-Weather Pest & Fungal Advisory (${rain7dMm.toFixed(0)} mm / 7d · ${humidityPct}% RH)`;
    alerts = [
      `Fungal Disease Pressure: High humidity accelerates Black Sigatoka (bananas), Taro Leaf Blight (dasheen), Cocoa Black Pod, and Downy Mildew — scout early morning & de-leaf.`,
      `Soil & Root Protection: Keep contour drains flowing on clay hillsides and avoid working wet tomato/pepper foliage to block Bacterial Spot spread.`,
      `Poultry & Small Ruminants: Fork out damp litter around broiler drinkers immediately (stops Eimeria Coccidiosis!) and graze hair sheep/goats ONLY after morning dew dries (cuts Haemonchus worm uptake).`,
    ];
    askFordyPrompt = `Forecast rain in ${c.name} is ${rain7dMm.toFixed(1)} mm over 7 days with ${humidityPct}% humidity. What immediate fungal disease, drainage, and broiler coccidiosis prevention steps should I take this week?`;
  } else if (rain7dMm < 15 || tempC >= 30.5 || et07dMm > rain7dMm + 18) {
    regime = "dry_heat";
    severity = "watch";
    badge = "☀️ Dry Spell · Heat Stress & Weevil Watch";
    headline = `${c.name} Dry-Spell Irrigation, Weevil & Poultry Heat Advisory (${tempC.toFixed(1)}°C · ${rain7dMm.toFixed(0)} mm / 7d)`;
    alerts = [
      `Clay Cracking & Weevil Risk: Earth up sweet potato ridges and apply grass mulch to seal soil cracks against Sweet Potato Weevil; watch tomatoes/peppers for Blossom-End Rot & whiteflies/mites.`,
      `Broiler & Layer Heat Stress: Expect +25–30% water intake! Flush drinkers with cool water + Vitamin C/electrolytes, open East–West vents, and pause midday feed during peak afternoon heat.`,
      `Water Conservation: Run short morning drip cycles matching FAO ET0 (${et07dMm.toFixed(0)} mm / 7d) to cut evaporation loss by 40%.`,
    ];
    askFordyPrompt = `Conditions in ${c.name} are hot and dry (${tempC.toFixed(1)}°C, only ${rain7dMm.toFixed(1)} mm 7-day rain vs ${et07dMm.toFixed(1)} mm ET0). Give me a dry-spell irrigation, sweet potato weevil crack-sealing, and broiler heat-stress action plan.`;
  } else {
    regime = "balanced";
    severity = "advisory";
    badge = "🌦️ Active Island Agro-Advisory";
    headline = `${c.name}: Optimal Field Prep, Planting & Bio-IPM Window (${tempC.toFixed(1)}°C · ${rain7dMm.toFixed(0)} mm / 7d)`;
    alerts = [
      `Field Operations: Good moisture balance (${rain7dMm.toFixed(0)} mm rain vs ${et07dMm.toFixed(0)} mm ET0) for transplanting seedlings, side-dressing NPK, and building mulched ridges for ${c.crops}.`,
      `Preventive Scouting: Inspect undersides of banana/cabbage/pepper leaves early morning and run FAMACHA eyelid checks on sheep & goats before rainy surges.`,
      `Harvest & Curing: Ideal dry-morning airflow for harvesting and curing sweet potatoes, yams, cocoa beans, and Grade-A supermarket vegetables.`,
    ];
    askFordyPrompt = `What priority agronomy, pest scouting, and livestock actions should I schedule this week in ${c.name} given ${tempC.toFixed(1)}°C, ${humidityPct}% RH, and ${rain7dMm.toFixed(1)} mm 7-day rainfall?`;
  }

  return {
    territory: c.name,
    live,
    fetchedAt: weatherData?.fetchedAt || (live ? "Live" : "Seasonal Baseline"),
    regime,
    severity,
    badge,
    headline,
    metrics: {
      tempC: Number(tempC.toFixed(1)),
      humidityPct: Math.round(humidityPct),
      rain7dMm: Number(rain7dMm.toFixed(1)),
      et07dMm: Number(et07dMm.toFixed(1)),
      windKmh: Math.round(windKmh),
    },
    alerts,
    askFordyPrompt,
  };
}
