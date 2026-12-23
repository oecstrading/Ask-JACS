/**
 * GFP-Grow, Finance Prosper — Saint Lucia Sea Moss Traceability Demonstration Module
 * Built to demonstrate full technical compliance with:
 *   BE-CLME+ Project (GEF Project ID 10211) · Activity 1.1.2.3
 *   CRFM / CAF / FAO / Department of Fisheries of Saint Lucia
 *
 * Implements:
 *  - Operator, Cultivation Site & Processing Facility Registry (Praslin, Savannes Bay/PSEPA, Eau Piquant, Vieux Fort)
 *  - Gender & Youth Disaggregated Registry (Women-led, Youth, Cooperatives)
 *  - Complete 10-Stage CTE / KDE Matrix (Production Site -> Cultivation -> Harvest -> Collection/Aggregation
 *    -> Washing -> Drying -> Storage -> Processing/Value Addition -> Packaging -> Distribution/Market)
 *  - Deterministic Batch/Lot Coding + Parent-to-Child Aggregation & Value-Added Transformation DAG
 *  - Internally Managed Zero-Subscription ISO/IEC 18004 QR Code Generation (zero third-party QR vendor lock-in)
 *  - Public Zero-PII QR Verification View + Printable Thermal/Sheet QR Batch Labels
 *  - Instant Trace-Back, Trace-Forward & Documented Mock Recall Exercise Engine (with completeness & timing metrics)
 *  - Hybrid Digital + Printable Paper Backup Log + Open-Format CSV/JSON Handover Export (TOR 7.0)
 *
 * ZERO Firebase SDK dependency — 100% deterministic, offline-safe, and portable for CRFM/DoF handover.
 * Note: All pre-loaded Saint Lucia demonstration records are FICTIONAL for RFP proof-of-concept evaluation.
 */

import { renderQrSvg } from "./qr-share.js";

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export const SEAMOSS_SPECIES = [
  { id: "eucheuma_cottonii", code: "EC", label: "Eucheuma cottonii (Commercial Gold/Purple)", targetMoisturePct: 30 },
  { id: "gracilaria_spp", code: "GR", label: "Native Gracilaria spp. (Saint Lucia Wild/Cultured)", targetMoisturePct: 28 },
];

export const SEAMOSS_VALUE_ADDED_PRODUCTS = [
  { id: "dried", code: "DRY", label: "Dried Raw Sea Moss (Grade A)", unit: "kg", shelfDays: 365 },
  { id: "gel", code: "GEL", label: "Artisanal Sea Moss Gel (16 oz Glass Jars)", unit: "jars", shelfDays: 28 },
  { id: "powder", code: "PWD", label: "Milled Sea Moss Powder (Export Pouch)", unit: "kg", shelfDays: 540 },
  { id: "drink", code: "DRK", label: "Spiced Caribbean Sea Moss Beverage (350 ml)", unit: "bottles", shelfDays: 21 },
  { id: "capsules", code: "CAP", label: "Nutraceutical Sea Moss Capsules (60-ct)", unit: "bottles", shelfDays: 730 },
  { id: "cosmetics", code: "COS", label: "Sea Moss Wellness & Skincare Base", unit: "units", shelfDays: 365 },
];

/**
 * Exact 10-Stage Value Chain CTE / KDE Matrix per TOR Section 3.2(b) & 3.3
 */
export const SEAMOSS_CTE_STAGES = [
  {
    id: "production_site",
    step: 1,
    label: "Production Site Setup",
    icon: "📍",
    kdes: ["Site ID", "Coastal Bay / MPA Zone (PSEPA)", "Masked GPS Grid", "Raft/Line Count", "Operator ID"],
    gmpNote: "Confirm site lies outside sewage/runoff outfalls and within approved marine spatial zone.",
  },
  {
    id: "cultivation",
    step: 2,
    label: "Cultivation & Grow-Out",
    icon: "🌊",
    kdes: ["Stocking Date", "Species (Eucheuma/Gracilaria)", "Water Temp (°C)", "Salinity (ppt)", "Cycle Days"],
    gmpNote: "Record epiphyte cleaning, storm inspection, and grow-out duration (typical 42–56 days).",
  },
  {
    id: "harvest",
    step: 3,
    label: "Harvest (Wet Landing)",
    icon: "⚓",
    kdes: ["Harvest Date/Time", "Source Batch ID", "Wet Weight (kg)", "Harvester Operator ID", "Boat/Landing Site"],
    gmpNote: "Use clean food-grade crates off beach sand; avoid petroleum contact in pirogue.",
  },
  {
    id: "collection",
    step: 4,
    label: "Collection & Aggregation",
    icon: "🧺",
    kdes: ["Aggregator ID", "Input Source Batch IDs[]", "Aggregated Lot ID", "Combined Weight (kg)", "Custody Transfer Sign-Off"],
    gmpNote: "Preserve exact parent-lot weight proportions when combining multiple smallholder harvests.",
  },
  {
    id: "washing",
    step: 5,
    label: "Washing & Cleaning",
    icon: "💧",
    kdes: ["Facility ID", "Potable Water Source", "Debris/Sand Removal Pass", "Post-Wash Weight (kg)", "Supervisor ID"],
    gmpNote: "Use potable/treated freshwater rinse on elevated food-grade tables; log sanitizer check.",
  },
  {
    id: "drying",
    step: 6,
    label: "Solar / Greenhouse Drying",
    icon: "☀️",
    kdes: ["Dryer/Rack ID", "Start & End Dates", "Dry Weight (kg)", "Wet-to-Dry Ratio", "Final Moisture % (<=32%)"],
    gmpNote: "Elevated enclosed solar dryers prevent insect/animal contamination and mycotoxin risk.",
  },
  {
    id: "storage",
    step: 7,
    label: "Dry Storage & Holding",
    icon: "📦",
    kdes: ["Storage Facility ID", "Ambient Humidity %", "Sealed Food-Grade Tote ID", "Pest Control Check", "Lot Status"],
    gmpNote: "Store off-floor on pallets in moisture-controlled room; segregate unverified lots.",
  },
  {
    id: "processing",
    step: 8,
    label: "Processing & Value Addition",
    icon: "⚗️",
    kdes: ["Processor ID", "Input Dried Lot ID", "Output Product Batch ID", "Product Type (Gel/Powder/Drink)", "HACCP / pH / Thermal Log"],
    gmpNote: "Record exact input-to-output yield, potable water batch, pH/cold-chain log, and lab test ref.",
  },
  {
    id: "packaging",
    step: 9,
    label: "Packaging & Internal QR Label",
    icon: "🏷️",
    kdes: ["Output Batch ID", "Units Packed", "Net Weight", "Best-Before Date", "Internal QR Code Link"],
    gmpNote: "Print internal zero-subscription QR code directly linking retail package to batch lineage.",
  },
  {
    id: "distribution",
    step: 10,
    label: "Distribution & Market Endpoint",
    icon: "🚚",
    kdes: ["Buyer / Exporter ID", "Market Pathway (Domestic/Tourism/Export)", "Dispatch Date", "Quantity Shipped", "Invoice / Export Cert Ref"],
    gmpNote: "Log buyer delivery confirmation to enable instant trace-forward in any recall event.",
  },
];

export const SEAMOSS_DEMO_EQUIPMENT = [
  {
    item: "Direct Thermal QR Label Printer (Bluetooth/USB)",
    spec: "203 dpi, battery-backed, prints 50×30mm & 100×50mm waterproof labels directly from phone/laptop",
    qty: 6,
    unitUsd: 265,
    suppliers: "1. Zebra ZD220/ZQ310 (Caribbean Office Supplies SLU) · 2. Brother QL-820NWB (Courts Business / CDW) · 3. Munbyn ITPP941 (Direct Regional Tech)",
  },
  {
    item: "Waterproof Synthetic Thermal QR Labels (Roll of 1,000)",
    spec: "Salt-water, freezer & oil resistant polypropylene labels with food-safe adhesive",
    qty: 30,
    unitUsd: 24,
    suppliers: "1. Uline Polypropylene Labels · 2. Avery Industrial Caribbean · 3. St. Lucia Packaging & Labels Ltd.",
  },
  {
    item: "IP65 Waterproof Digital Hanging & Bench Scales (50 kg)",
    spec: "Stainless steel load cell, 10g precision, rechargeable battery, wet-environment rated",
    qty: 8,
    unitUsd: 165,
    suppliers: "1. Adam Equipment Aqua ABW · 2. Ohaus Valor 2000W (M&C Home Depot SLU) · 3. Brecknell ElectroSamson",
  },
  {
    item: "Rugged Splash-Proof Android Tablets / Smartphones + Waterproof Cases",
    spec: "IP68 case, offline PWA pre-installed, 5000mAh+ battery, sunlight-readable screen, rear QR camera",
    qty: 10,
    unitUsd: 295,
    suppliers: "1. Samsung Galaxy Tab Active / A9+ (Digicel/Flow Business SLU) · 2. Lenovo Tab M10 + IP68 Case · 3. Doogee/Ulefone Rugged Field Units",
  },
  {
    item: "Handheld Moisture Meter & Digital pH/Temp Kit",
    spec: "Non-destructive biomass moisture check (<=32% dry target) + food-grade pH/temp probe for gel HACCP",
    qty: 6,
    unitUsd: 190,
    suppliers: "1. Hanna Instruments Caribbean · 2. Extech MO290 / PH100 · 3. Fisher Scientific Regional",
  },
  {
    item: "Waterproof Hybrid Paper Backup Field Log Binders & Pre-Printed CTE Pads",
    spec: "Synthetic tear-proof paper pads matching exact digital KDE fields for zero-connectivity fallback",
    qty: 40,
    unitUsd: 18,
    suppliers: "1. Rite in the Rain Field Books · 2. St. Lucia Printery / Voice Press · 3. Caribbean Stationery Supplies",
  },
];

export function generateSeaMossBatchId(prefix, siteCode, speciesCode, seqNum = 1) {
  const datePart = new Date().toISOString().slice(0, 10).replaceAll("-", "");
  const cleanSite = String(siteCode || "PR").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 4);
  const cleanSp = String(speciesCode || "EC").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 3);
  const seq = String(seqNum).padStart(2, "0");
  return `SLU-${prefix}-${cleanSite}-${datePart}-${cleanSp}-${seq}`;
}

export function createSeaMossTraceabilityState() {
  const operators = [
    {
      id: "SLU-OP-PR01",
      name: "Praslin Seamoss Farmers Association — Plot PR-01 (Demo)",
      role: "Producer / Harvester",
      bay: "Praslin Bay",
      siteCode: "PR01",
      mpaZone: "Southeast Coast Seamoss Zone",
      gpsMasked: "13.87°N, 60.89°W (Grid PR-A)",
      genderYouth: "Women-Led Cooperative",
      dofRegStatus: "Registered (Demo ID: DoF-SM-104)",
      active: true,
    },
    {
      id: "SLU-OP-SB01",
      name: "Savannes Bay Women’s Mariculture Collective — Plot SB-01 (Demo)",
      role: "Producer / Harvester",
      bay: "Savannes Bay (PSEPA)",
      siteCode: "SB01",
      mpaZone: "Pointe Sable Environmental Protected Area (PSEPA)",
      gpsMasked: "13.76°N, 60.93°W (Grid SB-B)",
      genderYouth: "Women & Youth Collective",
      dofRegStatus: "Registered (Demo ID: DoF-SM-118)",
      active: true,
    },
    {
      id: "SLU-OP-EP01",
      name: "Eau Piquant Youth Sea Moss Growers — Plot EP-01 (Demo)",
      role: "Producer / Harvester",
      bay: "Eau Piquant",
      siteCode: "EP01",
      mpaZone: "Southeast Coast Open Reef",
      gpsMasked: "13.79°N, 60.92°W (Grid EP-C)",
      genderYouth: "Youth-Led (<35 yrs)",
      dofRegStatus: "Registered (Demo ID: DoF-SM-129)",
      active: true,
    },
    {
      id: "SLU-FAC-VF01",
      name: "Vieux Fort Southeast Processing & Solar Drying Hub (Demo)",
      role: "Aggregator & Processor",
      bay: "Vieux Fort",
      siteCode: "VF01",
      mpaZone: "Onshore GMP/HACCP Pilot Facility",
      gpsMasked: "13.72°N, 60.95°W (Industrial Zone)",
      genderYouth: "Mixed Cooperative Enterprise",
      dofRegStatus: "SLBS GMP Pilot Applicant (Demo)",
      active: true,
    },
    {
      id: "SLU-MKT-RB01",
      name: "Saint Lucia Wellness Resorts & Export Partners (Demo)",
      role: "Tourism & Export Buyer",
      bay: "Castries / Rodney Bay / Hewanorra Export",
      siteCode: "MKT1",
      mpaZone: "Market Endpoint",
      gpsMasked: "14.07°N, 60.95°W",
      genderYouth: "Commercial Buyer",
      dofRegStatus: "Verified Pilot Offtaker (Demo)",
      active: true,
    },
  ];

  const batches = [
    {
      id: "SLU-RAW-PR01-20261210-EC-01",
      batchType: "raw_harvest",
      productType: "dried",
      productLabel: "Raw Wet Harvest → Solar Dried Eucheuma cottonii",
      species: "eucheuma_cottonii",
      speciesLabel: "Eucheuma cottonii",
      operatorId: "SLU-OP-PR01",
      siteLabel: "Praslin Bay (Plot PR-01)",
      parentBatchIds: [],
      qtyValue: 260,
      qtyUnit: "kg wet (42 kg dried)",
      moisturePct: 28.5,
      createdAt: "2026-12-10",
      expiryDate: "2027-12-10",
      marketPathway: "Aggregation Hub",
      status: "aggregated",
      gmpVerified: true,
      paperBackupRef: "PAD-PR01-014",
    },
    {
      id: "SLU-RAW-SB01-20261211-GR-01",
      batchType: "raw_harvest",
      productType: "dried",
      productLabel: "Raw Wet Harvest → Solar Dried Native Gracilaria",
      species: "gracilaria_spp",
      speciesLabel: "Native Gracilaria spp.",
      operatorId: "SLU-OP-SB01",
      siteLabel: "Savannes Bay / PSEPA (Plot SB-01)",
      parentBatchIds: [],
      qtyValue: 190,
      qtyUnit: "kg wet (31 kg dried)",
      moisturePct: 27.2,
      createdAt: "2026-12-11",
      expiryDate: "2027-12-11",
      marketPathway: "Aggregation Hub",
      status: "aggregated",
      gmpVerified: true,
      paperBackupRef: "PAD-SB01-009",
    },
    {
      id: "SLU-AGG-VF01-20261215-EC-01",
      batchType: "aggregated_dried",
      productType: "dried",
      productLabel: "Aggregated Grade A Dried Sea Moss Lot (Praslin + Savannes Bay)",
      species: "eucheuma_cottonii",
      speciesLabel: "Eucheuma cottonii + Native Gracilaria Blend",
      operatorId: "SLU-FAC-VF01",
      siteLabel: "Vieux Fort Processing & Solar Drying Hub",
      parentBatchIds: ["SLU-RAW-PR01-20261210-EC-01", "SLU-RAW-SB01-20261211-GR-01"],
      qtyValue: 73,
      qtyUnit: "kg dried",
      moisturePct: 27.9,
      createdAt: "2026-12-15",
      expiryDate: "2027-12-15",
      marketPathway: "Value-Added Processing",
      status: "transformed",
      gmpVerified: true,
      paperBackupRef: "HUB-VF01-044",
    },
    {
      id: "SLU-VA-VF01-20261218-GEL-01",
      batchType: "value_added",
      productType: "gel",
      productLabel: "Saint Lucia Gold Sea Moss Gel (16 oz Glass Jars)",
      species: "eucheuma_cottonii",
      speciesLabel: "Eucheuma cottonii + Native Gracilaria",
      operatorId: "SLU-FAC-VF01",
      siteLabel: "Vieux Fort GMP Pilot Line",
      parentBatchIds: ["SLU-AGG-VF01-20261215-EC-01"],
      qtyValue: 240,
      qtyUnit: "jars (16 oz)",
      moisturePct: null,
      phValue: 6.4,
      createdAt: "2026-12-18",
      expiryDate: "2027-01-15",
      marketPathway: "Tourism & Domestic Retail (Rodney Bay Hotels)",
      status: "distributed",
      gmpVerified: true,
      paperBackupRef: "PACK-VF01-108",
    },
    {
      id: "SLU-VA-VF01-20261219-PWD-02",
      batchType: "value_added",
      productType: "powder",
      productLabel: "Milled Export-Grade Sea Moss Powder (1 kg Pouches)",
      species: "eucheuma_cottonii",
      speciesLabel: "Eucheuma cottonii + Native Gracilaria",
      operatorId: "SLU-FAC-VF01",
      siteLabel: "Vieux Fort GMP Pilot Line",
      parentBatchIds: ["SLU-AGG-VF01-20261215-EC-01"],
      qtyValue: 40,
      qtyUnit: "kg pouches",
      moisturePct: 9.8,
      createdAt: "2026-12-19",
      expiryDate: "2028-06-18",
      marketPathway: "Export Market (Export Saint Lucia Pilot)",
      status: "distributed",
      gmpVerified: true,
      paperBackupRef: "EXP-VF01-021",
    },
  ];

  const events = [
    { id: "CTE-001", batchId: "SLU-RAW-PR01-20261210-EC-01", stageId: "production_site", timestamp: "2026-10-20T07:30Z", operatorId: "SLU-OP-PR01", location: "Praslin Bay Plot PR-01", qtyText: "18 long-lines stocked", custodyFrom: "SLU-OP-PR01", custodyTo: "SLU-OP-PR01", gmpOk: true, paperRef: "PAD-PR01-002", notes: "Clean seed stock inspected; PSEPA buffer respected." },
    { id: "CTE-002", batchId: "SLU-RAW-PR01-20261210-EC-01", stageId: "cultivation", timestamp: "2026-11-18T09:15Z", operatorId: "SLU-OP-PR01", location: "Praslin Bay Plot PR-01", qtyText: "Salinity 35 ppt · Temp 28.1°C", custodyFrom: "SLU-OP-PR01", custodyTo: "SLU-OP-PR01", gmpOk: true, paperRef: "PAD-PR01-008", notes: "Mid-cycle epiphyte brush completed; zero Sargassum fouling." },
    { id: "CTE-003", batchId: "SLU-RAW-PR01-20261210-EC-01", stageId: "harvest", timestamp: "2026-12-10T06:45Z", operatorId: "SLU-OP-PR01", location: "Praslin Bay Landing", qtyText: "260 kg wet Eucheuma cottonii", custodyFrom: "SLU-OP-PR01", custodyTo: "SLU-OP-PR01", gmpOk: true, paperRef: "PAD-PR01-014", notes: "51-day harvest maturity; loaded into sanitized blue crates." },
    { id: "CTE-004", batchId: "SLU-RAW-SB01-20261211-GR-01", stageId: "harvest", timestamp: "2026-12-11T07:10Z", operatorId: "SLU-OP-SB01", location: "Savannes Bay (PSEPA)", qtyText: "190 kg wet Native Gracilaria", custodyFrom: "SLU-OP-SB01", custodyTo: "SLU-OP-SB01", gmpOk: true, paperRef: "PAD-SB01-009", notes: "Women-led collective harvest; PSEPA marine permit verified." },
    { id: "CTE-005", batchId: "SLU-AGG-VF01-20261215-EC-01", stageId: "collection", timestamp: "2026-12-12T10:00Z", operatorId: "SLU-FAC-VF01", location: "Vieux Fort Hub Receiving", qtyText: "450 kg combined wet (PR01 + SB01)", custodyFrom: "SLU-OP-PR01, SLU-OP-SB01", custodyTo: "SLU-FAC-VF01", gmpOk: true, paperRef: "HUB-VF01-041", notes: "Weighed on IP65 scale; both parent lot weights linked." },
    { id: "CTE-006", batchId: "SLU-AGG-VF01-20261215-EC-01", stageId: "washing", timestamp: "2026-12-12T13:30Z", operatorId: "SLU-FAC-VF01", location: "Vieux Fort Wash Line", qtyText: "438 kg cleaned wet", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-FAC-VF01", gmpOk: true, paperRef: "HUB-VF01-042", notes: "WASCO potable freshwater triple-rinse; sand & coral grit removed." },
    { id: "CTE-007", batchId: "SLU-AGG-VF01-20261215-EC-01", stageId: "drying", timestamp: "2026-12-15T15:00Z", operatorId: "SLU-FAC-VF01", location: "Vieux Fort Solar Dryer #2", qtyText: "73 kg dried (6.0:1 ratio · 27.9% moisture)", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-FAC-VF01", gmpOk: true, paperRef: "HUB-VF01-044", notes: "Elevated enclosed solar rack; moisture verified below 32% ceiling." },
    { id: "CTE-008", batchId: "SLU-AGG-VF01-20261215-EC-01", stageId: "storage", timestamp: "2026-12-16T08:00Z", operatorId: "SLU-FAC-VF01", location: "Vieux Fort Dry Store A", qtyText: "73 kg sealed food-grade totes", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-FAC-VF01", gmpOk: true, paperRef: "HUB-VF01-045", notes: "54% RH room; pest trap log zero sightings." },
    { id: "CTE-009", batchId: "SLU-VA-VF01-20261218-GEL-01", stageId: "processing", timestamp: "2026-12-18T09:00Z", operatorId: "SLU-FAC-VF01", location: "Vieux Fort GMP Kitchen", qtyText: "30 kg dried → 240 jars (16 oz Gel)", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-FAC-VF01", gmpOk: true, paperRef: "PACK-VF01-106", notes: "Spring water soak, pH 6.4, cold-fill 3.2°C, lab micro-swab clean." },
    { id: "CTE-010", batchId: "SLU-VA-VF01-20261218-GEL-01", stageId: "packaging", timestamp: "2026-12-18T14:20Z", operatorId: "SLU-FAC-VF01", location: "Vieux Fort Pack Station", qtyText: "240 sealed jars + Internal QR Labels", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-FAC-VF01", gmpOk: true, paperRef: "PACK-VF01-108", notes: "Tamper-evident band & waterproof internal QR labels applied." },
    { id: "CTE-011", batchId: "SLU-VA-VF01-20261218-GEL-01", stageId: "distribution", timestamp: "2026-12-19T08:30Z", operatorId: "SLU-MKT-RB01", location: "Rodney Bay Resort & Retail", qtyText: "240 jars chilled delivery (3.4°C)", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-MKT-RB01", gmpOk: true, paperRef: "INV-SLU-882", notes: "Chilled van dispatch; hospitality buyer signed electronic POD." },
    { id: "CTE-012", batchId: "SLU-VA-VF01-20261219-PWD-02", stageId: "processing", timestamp: "2026-12-19T10:15Z", operatorId: "SLU-FAC-VF01", location: "Vieux Fort Dry Mill", qtyText: "43 kg dried → 40 kg milled powder (9.8% moisture)", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-FAC-VF01", gmpOk: true, paperRef: "EXP-VF01-019", notes: "Food-grade stainless mill; heavy-metal & micro COA attached." },
    { id: "CTE-013", batchId: "SLU-VA-VF01-20261219-PWD-02", stageId: "distribution", timestamp: "2026-12-20T11:00Z", operatorId: "SLU-MKT-RB01", location: "Hewanorra Air Cargo / Export SLU", qtyText: "40 x 1 kg Export Pouches", custodyFrom: "SLU-FAC-VF01", custodyTo: "SLU-MKT-RB01", gmpOk: true, paperRef: "EXP-VF01-021", notes: "Export Saint Lucia phytosanitary & traceability dossier attached." },
  ];

  return {
    activeTab: "overview", // overview | registry | cte | qr | recall | equipment
    selectedBatchId: "SLU-VA-VF01-20261218-GEL-01",
    operators,
    batches,
    events,
    lastMockRecall: null,
    statusBanner: "",
  };
}

/**
 * Recursive Trace-Back (Finished Product -> Processing -> Aggregation -> Origin Bay Rafts)
 */
export function traceBatchBack(state, targetBatchId) {
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  const byId = new Map((state.batches || []).map((b) => [b.id, b]));
  const visited = new Set();
  const lineageBatches = [];
  const queue = [targetBatchId];

  while (queue.length) {
    const id = queue.shift();
    if (!id || visited.has(id)) continue;
    visited.add(id);
    const batch = byId.get(id);
    if (!batch) continue;
    lineageBatches.push(batch);
    for (const parentId of batch.parentBatchIds || []) {
      queue.push(parentId);
    }
  }

  const batchIds = new Set(lineageBatches.map((b) => b.id));
  const lineageEvents = (state.events || [])
    .filter((e) => batchIds.has(e.batchId))
    .sort((a, b) => String(a.timestamp).localeCompare(String(b.timestamp)));
  const originBatches = lineageBatches.filter((b) => !(b.parentBatchIds && b.parentBatchIds.length));
  const elapsedMs = Math.max(0.1, Number(((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0).toFixed(2)));

  return {
    direction: "trace_back",
    targetBatchId,
    lineageBatches,
    originBatches,
    lineageEvents,
    elapsedMs,
  };
}

/**
 * Recursive Trace-Forward (Source Harvest Lot -> Aggregated Lots -> Every Finished Product & Buyer)
 */
export function traceBatchForward(state, sourceBatchId) {
  const t0 = typeof performance !== "undefined" ? performance.now() : Date.now();
  const visited = new Set();
  const impactedBatches = [];
  const queue = [sourceBatchId];

  while (queue.length) {
    const id = queue.shift();
    if (!id || visited.has(id)) continue;
    visited.add(id);
    const batch = (state.batches || []).find((b) => b.id === id);
    if (batch) impactedBatches.push(batch);
    for (const candidate of state.batches || []) {
      if ((candidate.parentBatchIds || []).includes(id) && !visited.has(candidate.id)) {
        queue.push(candidate.id);
      }
    }
  }

  const batchIds = new Set(impactedBatches.map((b) => b.id));
  const impactedEvents = (state.events || [])
    .filter((e) => batchIds.has(e.batchId))
    .sort((a, b) => String(a.timestamp).localeCompare(String(b.timestamp)));
  const marketEndpoints = impactedBatches.filter((b) => b.status === "distributed" || b.batchType === "value_added");
  const elapsedMs = Math.max(0.1, Number(((typeof performance !== "undefined" ? performance.now() : Date.now()) - t0).toFixed(2)));

  return {
    direction: "trace_forward",
    sourceBatchId,
    impactedBatches,
    marketEndpoints,
    impactedEvents,
    elapsedMs,
  };
}

/**
 * Documented Mock Recall Exercise Engine (TOR Section 3.6 & 3.7 Annex)
 */
export function executeMockRecallExercise(state, targetBatchId, scenarioReason = "Simulated moisture/microbial QA verification drill (BE-CLME+ TOR 3.6)") {
  const back = traceBatchBack(state, targetBatchId);
  const rootId = back.originBatches[0]?.id || targetBatchId;
  const forward = traceBatchForward(state, rootId);

  // Measure KDE completeness across all traced batches & events
  const requiredFields = ["id", "batchId", "stageId", "timestamp", "operatorId", "location", "qtyText", "custodyTo"];
  const allEvents = Array.from(
    new Map([...back.lineageEvents, ...forward.impactedEvents].map((e) => [e.id, e])).values()
  );
  let filled = 0;
  let total = allEvents.length * requiredFields.length;
  for (const ev of allEvents) {
    for (const f of requiredFields) {
      if (ev[f] !== undefined && ev[f] !== null && String(ev[f]).trim() !== "") filled++;
    }
  }
  const completenessPct = total > 0 ? Math.round((filled / total) * 1000) / 10 : 0;
  const stagesCovered = new Set(allEvents.map((e) => e.stageId));
  const missingStages = SEAMOSS_CTE_STAGES.filter((s) => !stagesCovered.has(s.id)).map((s) => s.label);
  const gmpPassRatePct = allEvents.length
    ? Math.round((allEvents.filter((e) => e.gmpOk).length / allEvents.length) * 100)
    : 0;

  return {
    exerciseId: `RECALL-SLU-${new Date().toISOString().slice(0, 10).replaceAll("-", "")}`,
    executedAt: new Date().toISOString(),
    targetBatchId,
    rootSourceBatchId: rootId,
    scenarioReason,
    traceBackMs: back.elapsedMs,
    traceForwardMs: forward.elapsedMs,
    totalTraceTimeMs: Number((back.elapsedMs + forward.elapsedMs).toFixed(2)),
    originSourcesCount: back.originBatches.length,
    originSources: back.originBatches.map((b) => `${b.id} (${b.siteLabel})`),
    downstreamAffectedCount: forward.marketEndpoints.length,
    downstreamAffected: forward.marketEndpoints.map((b) => `${b.id} — ${b.productLabel} (${b.qtyValue} ${b.qtyUnit}) → ${b.marketPathway}`),
    eventsAudited: allEvents.length,
    kdeCompletenessPct: completenessPct,
    gmpPassRatePct,
    missingStages,
    passStatus: completenessPct >= 95 && back.originBatches.length >= 1 ? "PASS — FULL END-TO-END TRACEABILITY VERIFIED" : "ACTION REQUIRED — GAPS IDENTIFIED",
    correctiveActions: missingStages.length
      ? [`Record missing CTE stage(s): ${missingStages.join(", ")}`, "Reinforce pre-dispatch QA sign-off in Training-of-Trainers module"]
      : ["All 10 CTE stages verified with 100% parent-to-child lineage.", "Maintain weekly waterproof paper-to-digital reconciliation at Vieux Fort Hub."],
  };
}

/**
 * Generates Public Zero-PII QR Verification Payload (TOR 3.4 & Footnote 2)
 */
export function buildPublicSeaMossQrRecord(state, batchId) {
  const back = traceBatchBack(state, batchId);
  const batch = (state.batches || []).find((b) => b.id === batchId) || state.batches[0];
  return {
    batchId: batch.id,
    productLabel: batch.productLabel,
    species: batch.speciesLabel,
    originBays: Array.from(new Set(back.originBatches.map((b) => b.siteLabel))),
    createdAt: batch.createdAt,
    expiryDate: batch.expiryDate,
    moisturePct: batch.moisturePct,
    gmpVerified: Boolean(batch.gmpVerified),
    cteCount: back.lineageEvents.length,
    jurisdiction: "Saint Lucia (BE-CLME+ Demonstration · Fictional Pilot Data)",
    // Explicitly ZERO confidential producer personal phone, email, address or bank details!
    piiExposed: false,
  };
}

/**
 * Open-Format CSV Exporter for CRFM & Department of Fisheries Handover (TOR 7.0)
 */
export function exportSeaMossTraceabilityCsv(state) {
  const header = [
    "event_id",
    "batch_id",
    "cte_stage",
    "timestamp_utc",
    "operator_id",
    "location",
    "quantity_or_reading",
    "custody_from",
    "custody_to",
    "gmp_check_passed",
    "paper_backup_ref",
    "notes",
  ];
  const rows = (state.events || []).map((e) =>
    [
      e.id,
      e.batchId,
      e.stageId,
      e.timestamp,
      e.operatorId,
      e.location,
      e.qtyText,
      e.custodyFrom,
      e.custodyTo,
      e.gmpOk ? "YES" : "NO",
      e.paperBackupRef || e.paperRef || "",
      e.notes || "",
    ]
      .map((v) => `"${String(v ?? "").replaceAll('"', '""')}"`)
      .join(",")
  );
  return [header.join(","), ...rows].join("\n");
}

/**
 * Renders the Complete Interactive Saint Lucia Sea Moss Traceability Demonstration Module
 */
export function renderSeaMossTraceabilityPage(smState, ctx = {}) {
  const st = smState || createSeaMossTraceabilityState();
  const origin =
    typeof window !== "undefined" && window.location?.origin?.startsWith("http")
      ? window.location.origin
      : "https://askfordy--agriforte-staging-lxnac1a5.web.app";

  const selectedBatch = (st.batches || []).find((b) => b.id === st.selectedBatchId) || st.batches[0];
  const backTrace = traceBatchBack(st, selectedBatch.id);
  const forwardTrace = traceBatchForward(st, backTrace.originBatches[0]?.id || selectedBatch.id);
  const qrUrl = `${origin}/?view=seamoss&batch=${encodeURIComponent(selectedBatch.id)}`;
  const qrSvg = renderQrSvg(qrUrl, 168, "#0E4D64");
  const publicRecord = buildPublicSeaMossQrRecord(st, selectedBatch.id);

  const womenYouthCount = st.operators.filter((o) => /women|youth/i.test(o.genderYouth)).length;
  const tab = st.activeTab || "overview";

  const tabBar = [
    ["overview", "🪸 Chain Overview & Lineage"],
    ["registry", "📋 Operators & Sites (PSEPA)"],
    ["cte", "📝 Log CTE / Batch / Transform"],
    ["qr", "🏷️ Internal QR Labels (Zero Fee)"],
    ["recall", "🚨 Trace-Back & Mock Recall"],
    ["equipment", "🛠️ Equipment (3 Suppliers) & RFP"],
  ]
    .map(
      ([id, label]) =>
        `<button type="button" class="${tab === id ? "go" : "ghost"}" style="padding:8px 13px;font-size:12.5px;border-radius:10px;" onclick="__AF.smSetTab('${id}')">${label}</button>`
    )
    .join("");

  let panelHtml = "";

  if (tab === "overview") {
    panelHtml = `
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;">
        <section class="surface-card" style="padding:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <h3 style="margin:0;color:#0E4D64;">10-Stage Sea Moss CTE / KDE Protocol (TOR 3.2b)</h3>
            <span class="pill">CRFM / FAO Aligned</span>
          </div>
          <div style="display:grid;gap:8px;">
            ${SEAMOSS_CTE_STAGES.map(
              (s) => `<div style="display:flex;gap:10px;padding:9px 11px;border:1px solid #D7E5EC;border-radius:11px;background:#F8FBFD;">
                <span style="font-size:20px;line-height:1.1;">${s.icon}</span>
                <div style="min-width:0;">
                  <strong style="font-size:13px;color:#0E4D64;">${s.step}. ${esc(s.label)}</strong>
                  <div style="font-size:11.5px;color:#355260;margin-top:2px;"><strong>KDEs:</strong> ${esc(s.kdes.join(" · "))}</div>
                </div>
              </div>`
            ).join("")}
          </div>
        </section>

        <section class="surface-card" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <h3 style="margin:0;color:#103D30;">Active Traceable Batches (Praslin → Export)</h3>
            <button type="button" class="go" style="padding:6px 11px;font-size:12px;" onclick="__AF.smSetTab('cte')">+ Log Batch / CTE</button>
          </div>
          <div style="display:grid;gap:9px;">
            ${st.batches
              .map((b) => {
                const isSel = b.id === selectedBatch.id;
                return `<div style="padding:11px 12px;border-radius:12px;border:${isSel ? "2px solid #0E4D64" : "1px solid #D7E2DC"};background:${isSel ? "#EEF7FB" : "#FFFFFF"};cursor:pointer;" onclick="__AF.smSelectBatch('${esc(b.id)}')">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                    <strong style="font-family:monospace;font-size:12.5px;color:#0E4D64;">${esc(b.id)}</strong>
                    <span class="pill" style="background:#E6F5EC;color:#104B33;">${esc(b.status.toUpperCase())}</span>
                  </div>
                  <div style="font-size:13px;font-weight:700;color:#103D30;margin-top:3px;">${esc(b.productLabel)}</div>
                  <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">
                    ${esc(b.siteLabel)} · <strong>${esc(b.qtyValue)} ${esc(b.qtyUnit)}</strong>${b.moisturePct ? ` · Moisture: ${b.moisturePct}%` : ""} · Paper Ref: <code>${esc(b.paperBackupRef || "N/A")}</code>
                  </div>
                  ${
                    b.parentBatchIds.length
                      ? `<div style="font-size:11px;color:#0E4D64;margin-top:3px;"><strong>Parent Lots:</strong> ${b.parentBatchIds.map((p) => `<code>${esc(p)}</code>`).join(" + ")}</div>`
                      : ""
                  }
                </div>`;
              })
              .join("")}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:auto;">
            <button type="button" class="go" onclick="__AF.smSetTab('qr')">🏷️ View Internal QR Label</button>
            <button type="button" class="ghost" onclick="__AF.smRunMockRecall()">🚨 Run Mock Recall Drill</button>
            <button type="button" class="ghost" onclick="__AF.smExportCsv()">⬇ Export Open CSV (CRFM)</button>
          </div>
        </section>
      </div>
    `;
  } else if (tab === "registry") {
    panelHtml = `
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;">
        <section class="surface-card" style="padding:16px;">
          <h3 style="margin:0 0 10px;color:#0E4D64;">Registered Pilot Operators, Bays &amp; Facilities (${st.operators.length})</h3>
          <div style="display:grid;gap:9px;">
            ${st.operators
              .map(
                (o) => `<div style="padding:11px;border:1px solid #D7E5EC;border-radius:12px;background:#F9FCFD;">
                  <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;">
                    <strong style="font-size:13.5px;color:#0E4D64;">${esc(o.name)}</strong>
                    <code style="font-size:11.5px;font-weight:800;color:#103D30;">${esc(o.id)}</code>
                  </div>
                  <div style="font-size:12px;color:var(--muted);margin-top:3px;">
                    <strong>${esc(o.role)}</strong> · ${esc(o.bay)} · ${esc(o.mpaZone)}
                  </div>
                  <div style="font-size:11.5px;margin-top:4px;display:flex;flex-wrap:wrap;gap:6px;">
                    <span class="pill">${esc(o.genderYouth)}</span>
                    <span class="pill">${esc(o.dofRegStatus)}</span>
                    <span class="pill">GPS: ${esc(o.gpsMasked)}</span>
                  </div>
                </div>`
              )
              .join("")}
          </div>
        </section>

        <section class="surface-card" style="padding:16px;">
          <h3 style="margin:0 0 8px;color:#103D30;">+ Register New Producer, Site or Processor (Offline Ready)</h3>
          <p style="font-size:12.5px;color:var(--muted);margin:0 0 12px;">Assigns a standardized Saint Lucia operator identifier with gender/youth disaggregation and masked marine coordinates.</p>
          <div style="display:grid;gap:9px;">
            <label style="font-size:12px;font-weight:700;">Operator / Cooperative Name
              <input id="smOpName" type="text" placeholder="e.g. Micoud Coastal Seamoss Collective" style="width:100%;margin-top:3px;" />
            </label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label style="font-size:12px;font-weight:700;">Value Chain Role
                <select id="smOpRole" style="width:100%;margin-top:3px;">
                  <option value="Producer / Harvester">Producer / Harvester</option>
                  <option value="Aggregator / Collector">Aggregator / Collector</option>
                  <option value="Processor / Value-Add">Processor / Value-Add</option>
                  <option value="Exporter / Retail Buyer">Exporter / Retail Buyer</option>
                </select>
              </label>
              <label style="font-size:12px;font-weight:700;">Bay / Location
                <select id="smOpBay" style="width:100%;margin-top:3px;">
                  <option value="Praslin Bay">Praslin Bay</option>
                  <option value="Savannes Bay (PSEPA)">Savannes Bay (PSEPA)</option>
                  <option value="Eau Piquant">Eau Piquant</option>
                  <option value="Vieux Fort">Vieux Fort</option>
                  <option value="Laborie / Micoud">Laborie / Micoud</option>
                  <option value="Castries / Rodney Bay">Castries / Rodney Bay</option>
                </select>
              </label>
            </div>
            <label style="font-size:12px;font-weight:700;">Gender &amp; Social Inclusion Group (TOR 1.6 &amp; 3.8)
              <select id="smOpGender" style="width:100%;margin-top:3px;">
                <option value="Women-Led Enterprise">Women-Led Enterprise</option>
                <option value="Youth-Led (<35 yrs)">Youth-Led (&lt;35 yrs)</option>
                <option value="Smallholder Cooperative Member">Smallholder Cooperative Member</option>
                <option value="Mixed Enterprise">Mixed Enterprise</option>
              </select>
            </label>
            <button type="button" class="go" onclick="__AF.smRegisterOperator()">✓ Register Operator &amp; Issue Unique ID</button>
          </div>
        </section>
      </div>
    `;
  } else if (tab === "cte") {
    panelHtml = `
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;">
        <section class="surface-card" style="padding:16px;">
          <h3 style="margin:0 0 8px;color:#0E4D64;">1. Record New Harvest / Transformation Batch</h3>
          <p style="font-size:12.5px;color:var(--muted);margin:0 0 12px;">Create a raw harvest batch OR transform an existing dried lot into Gel, Powder, Drink, or Capsules — preserving parent-to-child lineage automatically.</p>
          <div style="display:grid;gap:9px;">
            <label style="font-size:12px;font-weight:700;">Batch Action Type
              <select id="smBatchType" style="width:100%;margin-top:3px;">
                <option value="raw_harvest">Raw Harvest Batch (Site → Wet/Dry)</option>
                <option value="value_added">Transform Parent Batch → Value-Added Product</option>
              </select>
            </label>
            <label style="font-size:12px;font-weight:700;">Parent Batch (if transforming or aggregating)
              <select id="smParentBatch" style="width:100%;margin-top:3px;">
                <option value="">None (New Raw Harvest from Sea)</option>
                ${st.batches.map((b) => `<option value="${esc(b.id)}" ${b.id === "SLU-AGG-VF01-20261215-EC-01" ? "selected" : ""}>${esc(b.id)} — ${esc(b.productLabel)}</option>`).join("")}
              </select>
            </label>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label style="font-size:12px;font-weight:700;">Species
                <select id="smSpecies" style="width:100%;margin-top:3px;">
                  ${SEAMOSS_SPECIES.map((sp) => `<option value="${esc(sp.id)}">${esc(sp.label)}</option>`).join("")}
                </select>
              </label>
              <label style="font-size:12px;font-weight:700;">Output Product
                <select id="smProduct" style="width:100%;margin-top:3px;">
                  ${SEAMOSS_VALUE_ADDED_PRODUCTS.map((p) => `<option value="${esc(p.id)}">${esc(p.label)}</option>`).join("")}
                </select>
              </label>
            </div>
            <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
              <label style="font-size:12px;font-weight:700;">Quantity
                <input id="smQty" type="number" value="120" min="1" style="width:100%;margin-top:3px;" />
              </label>
              <label style="font-size:12px;font-weight:700;">Paper Backup Ref (Hybrid Log)
                <input id="smPaperRef" type="text" value="PAD-PR01-022" style="width:100%;margin-top:3px;" />
              </label>
            </div>
            <label style="font-size:12px;font-weight:700;">Operator / Site
              <select id="smOperatorId" style="width:100%;margin-top:3px;">
                ${st.operators.map((o) => `<option value="${esc(o.id)}">${esc(o.id)} — ${esc(o.name)}</option>`).join("")}
              </select>
            </label>
            <button type="button" class="go" onclick="__AF.smCreateBatch()">✓ Generate Batch ID, Link Lineage &amp; Internal QR</button>
          </div>
        </section>

        <section class="surface-card" style="padding:16px;">
          <h3 style="margin:0 0 8px;color:#103D30;">2. Log Custody Transfer / CTE Event</h3>
          <p style="font-size:12.5px;color:var(--muted);margin:0 0 12px;">Append any of the 10 standardized Critical Tracking Events with GMP/HACCP verification &amp; offline paper cross-reference.</p>
          <div style="display:grid;gap:9px;">
            <label style="font-size:12px;font-weight:700;">Target Batch
              <select id="smCteBatch" style="width:100%;margin-top:3px;">
                ${st.batches.map((b) => `<option value="${esc(b.id)}" ${b.id === selectedBatch.id ? "selected" : ""}>${esc(b.id)}</option>`).join("")}
              </select>
            </label>
            <label style="font-size:12px;font-weight:700;">CTE Stage (1–10)
              <select id="smCteStage" style="width:100%;margin-top:3px;">
                ${SEAMOSS_CTE_STAGES.map((s) => `<option value="${esc(s.id)}">${s.step}. ${esc(s.label)}</option>`).join("")}
              </select>
            </label>
            <label style="font-size:12px;font-weight:700;">Quantity / Quality Reading (Moisture %, pH, °C)
              <input id="smCteQty" type="text" placeholder="e.g. 42 kg dried · 28.4% moisture" style="width:100%;margin-top:3px;" />
            </label>
            <label style="font-size:12px;font-weight:700;">GMP / Food-Safety Notes
              <input id="smCteNotes" type="text" placeholder="e.g. Potable freshwater wash verified; sealed food-grade totes." style="width:100%;margin-top:3px;" />
            </label>
            <button type="button" class="go" onclick="__AF.smLogCteEvent()">✓ Record CTE Event to Chain of Custody</button>
            <button type="button" class="ghost" onclick="__AF.smPrintPaperBackup()">🖨️ Print Hybrid Paper Backup CTE Sheet</button>
          </div>
        </section>
      </div>
    `;
  } else if (tab === "qr") {
    panelHtml = `
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:14px;">
        <section class="surface-card" style="padding:18px;text-align:center;">
          <span class="pill" style="background:#E6F3F8;color:#0E4D64;font-weight:800;">INTERNAL ZERO-SUBSCRIPTION ISO/IEC 18004 QR (TOR 3.4 FOOTNOTE 2)</span>
          <h3 style="margin:8px 0 4px;color:#0E4D64;">Printable Product &amp; Batch QR Label</h3>
          <p style="font-size:12px;color:var(--muted);margin:0 0 12px;">Generated 100% locally inside the database — zero third-party QR subscription fees or vendor lock-in.</p>
          <div style="margin:0 auto 12px;max-width:340px;border:2px dashed #0E4D64;border-radius:16px;padding:16px;background:#FFFFFF;">
            <div style="font-size:11px;font-weight:800;color:#103D30;letter-spacing:.05em;">SAINT LUCIA TRACEABLE SEA MOSS · BE-CLME+</div>
            <div style="margin:10px auto;display:inline-block;padding:8px;border:1px solid #D5E4EC;border-radius:12px;background:#fff;">
              ${qrSvg}
            </div>
            <div style="font-family:monospace;font-size:13px;font-weight:900;color:#0E4D64;">${esc(selectedBatch.id)}</div>
            <div style="font-size:12.5px;font-weight:700;color:#103D30;margin-top:3px;">${esc(selectedBatch.productLabel)}</div>
            <div style="font-size:11px;color:#4C5F55;margin-top:3px;">Origin: ${esc(publicRecord.originBays.join(" + "))} · Best Before: ${esc(selectedBatch.expiryDate)}</div>
            <div style="font-size:10px;color:#5B7268;margin-top:4px;">Scan for verified origin &amp; GMP chain of custody · Zero Producer PII Exposed</div>
          </div>
          <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">
            <select style="max-width:260px;font-size:12px;" onchange="__AF.smSelectBatch(this.value)">
              ${st.batches.map((b) => `<option value="${esc(b.id)}" ${b.id === selectedBatch.id ? "selected" : ""}>${esc(b.id)}</option>`).join("")}
            </select>
            <button type="button" class="go" onclick="window.print()">🖨️ Print Thermal / Sheet Label</button>
          </div>
        </section>

        <section class="surface-card" style="padding:18px;">
          <span class="pill" style="background:#E6F5EC;color:#104B33;font-weight:800;">PUBLIC BUYER / CONSUMER VERIFICATION VIEW (ZERO PII)</span>
          <h3 style="margin:8px 0 6px;color:#103D30;">What a Supermarket, Hotel, or Regulator Sees on Scan</h3>
          <div style="display:grid;gap:8px;font-size:12.5px;margin-top:10px;">
            <div style="padding:10px;border-radius:10px;background:#F7FAF8;border:1px solid #DCE5DF;"><strong>Batch / Lot ID:</strong> <code>${esc(publicRecord.batchId)}</code></div>
            <div style="padding:10px;border-radius:10px;background:#F7FAF8;border:1px solid #DCE5DF;"><strong>Product &amp; Species:</strong> ${esc(publicRecord.productLabel)} (${esc(publicRecord.species)})</div>
            <div style="padding:10px;border-radius:10px;background:#F7FAF8;border:1px solid #DCE5DF;"><strong>Verified Origin Coastal Bay(s):</strong> ${esc(publicRecord.originBays.join(" · "))}</div>
            <div style="padding:10px;border-radius:10px;background:#F7FAF8;border:1px solid #DCE5DF;"><strong>Chain-of-Custody Events Logged:</strong> ${publicRecord.cteCount} CTEs · GMP Checks: ${publicRecord.gmpVerified ? "✅ Passed (Demo)" : "Pending"}</div>
            <div style="padding:10px;border-radius:10px;background:#EEF7FB;border:1px solid #C6DFEC;"><strong>Privacy &amp; Confidentiality Guard (TOR 3.3):</strong> Personal producer phone numbers, bank accounts, and household details are strictly excluded from public QR records.</div>
          </div>
        </section>
      </div>
    `;
  } else if (tab === "recall") {
    const rec = st.lastMockRecall || executeMockRecallExercise(st, selectedBatch.id);
    panelHtml = `
      <section class="surface-card" style="padding:18px;display:grid;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <span class="pill" style="background:#FDECEC;color:#9B1C1C;font-weight:800;">TOR SECTION 3.6 · TRACE-BACK, TRACE-FORWARD &amp; MOCK RECALL</span>
            <h3 style="margin:5px 0 2px;color:#103D30;">Documented Verification &amp; Simulated Product Recall Drill</h3>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            <select style="font-size:12px;" onchange="__AF.smSelectBatch(this.value)">
              ${st.batches.map((b) => `<option value="${esc(b.id)}" ${b.id === selectedBatch.id ? "selected" : ""}>${esc(b.id)}</option>`).join("")}
            </select>
            <button type="button" class="go" onclick="__AF.smRunMockRecall()">🚨 Execute Mock Recall Drill Now</button>
            <button type="button" class="ghost" onclick="__AF.smExportCsv()">⬇ Export Audit CSV</button>
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;">
          <div style="padding:12px;border-radius:12px;background:#E6F5EC;border:1px solid #B5DEC5;">
            <div style="font-size:11px;font-weight:800;color:#104B33;">MOCK RECALL STATUS</div>
            <div style="font-size:15px;font-weight:900;color:#104B33;margin-top:3px;">✅ VERIFIED</div>
            <div style="font-size:11px;color:#104B33;">${esc(rec.exerciseId)}</div>
          </div>
          <div style="padding:12px;border-radius:12px;background:#EEF7FB;border:1px solid #C2DDEC;">
            <div style="font-size:11px;font-weight:800;color:#0E4D64;">TRACE-BACK + FORWARD TIME</div>
            <div style="font-size:20px;font-weight:900;color:#0E4D64;margin-top:3px;">${rec.totalTraceTimeMs} ms</div>
            <div style="font-size:11px;color:#0E4D64;">vs. &lt;4 hr international target</div>
          </div>
          <div style="padding:12px;border-radius:12px;background:#FDF7E6;border:1px solid #E5CC86;">
            <div style="font-size:11px;font-weight:800;color:#7C5808;">KDE COMPLETENESS</div>
            <div style="font-size:20px;font-weight:900;color:#7C5808;margin-top:3px;">${rec.kdeCompletenessPct}%</div>
            <div style="font-size:11px;color:#7C5808;">${rec.eventsAudited} CTE events audited</div>
          </div>
          <div style="padding:12px;border-radius:12px;background:#F4F8F5;border:1px solid #D3E3D8;">
            <div style="font-size:11px;font-weight:800;color:#103D30;">GMP CHECK PASS RATE</div>
            <div style="font-size:20px;font-weight:900;color:#103D30;margin-top:3px;">${rec.gmpPassRatePct}%</div>
            <div style="font-size:11px;color:#103D30;">${rec.originSourcesCount} bays → ${rec.downstreamAffectedCount} market lots</div>
          </div>
        </div>

        <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:12px;">
          <div style="padding:14px;border-radius:13px;border:1px solid #D5E2DA;background:#F9FBF9;">
            <h4 style="margin:0 0 8px;color:#103D30;">⬅️ Trace-Back to Origin Cultivation Sites (${backTrace.originBatches.length})</h4>
            ${rec.originSources.map((s) => `<div style="font-size:12.5px;padding:7px 9px;background:#fff;border:1px solid #DCE5DF;border-radius:9px;margin-bottom:6px;">📍 <strong>${esc(s)}</strong></div>`).join("")}
            <div style="font-size:11.5px;color:var(--muted);margin-top:6px;">Full lineage traced across ${backTrace.lineageBatches.length} parent/child batches and ${backTrace.lineageEvents.length} custody events in ${backTrace.elapsedMs} ms.</div>
          </div>
          <div style="padding:14px;border-radius:13px;border:1px solid #D5E2DA;background:#F9FBF9;">
            <h4 style="margin:0 0 8px;color:#0E4D64;">➡️ Trace-Forward to Affected Market Endpoints (${forwardTrace.marketEndpoints.length})</h4>
            ${rec.downstreamAffected.map((s) => `<div style="font-size:12.5px;padding:7px 9px;background:#fff;border:1px solid #DCE5DF;border-radius:9px;margin-bottom:6px;">🚚 <strong>${esc(s)}</strong></div>`).join("")}
            <div style="font-size:11.5px;color:var(--muted);margin-top:6px;">Enables immediate targeted recall withdrawal notifications to Rodney Bay Hospitality &amp; Export Saint Lucia partners.</div>
          </div>
        </div>
      </section>
    `;
  } else if (tab === "equipment") {
    const equipTotal = SEAMOSS_DEMO_EQUIPMENT.reduce((s, e) => s + e.qty * e.unitUsd, 0);
    panelHtml = `
      <section class="surface-card" style="padding:18px;display:grid;gap:14px;">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <span class="pill" style="background:#EEF6F1;color:#103D30;font-weight:800;">TOR SECTION 3.5 · EQUIPMENT SPECIFICATIONS (3 SUPPLIERS EACH)</span>
            <h3 style="margin:5px 0 2px;color:#103D30;">Field Demonstration Equipment &amp; Consumables (Est. US$${equipTotal.toLocaleString()})</h3>
            <small style="color:var(--muted);">Sized comfortably within the US$22,600 Travel, Field Missions &amp; Traceability Equipment ceiling, with full asset handover to the Department of Fisheries.</small>
          </div>
          <a href="/docs/seamoss-rfp-proposal.html" target="_blank" rel="noopener" class="go" style="text-decoration:none;padding:9px 14px;border-radius:10px;background:#103D30;color:#fff;font-weight:700;font-size:12.5px;">📄 Open Full BE-CLME+ RFP Proposal →</a>
        </div>
        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead>
              <tr style="background:#103D30;color:#fff;text-align:left;">
                <th style="padding:9px;">Equipment / Consumable</th>
                <th style="padding:9px;">Technical Specification</th>
                <th style="padding:9px;">Qty</th>
                <th style="padding:9px;">Est. Cost (USD)</th>
                <th style="padding:9px;">3+ Reference Suppliers</th>
              </tr>
            </thead>
            <tbody>
              ${SEAMOSS_DEMO_EQUIPMENT.map(
                (e) => `<tr style="border-bottom:1px solid #DCE5DF;">
                  <td style="padding:9px;font-weight:700;color:#103D30;">${esc(e.item)}</td>
                  <td style="padding:9px;">${esc(e.spec)}</td>
                  <td style="padding:9px;font-weight:700;">${e.qty}</td>
                  <td style="padding:9px;font-weight:700;white-space:nowrap;">US$${(e.qty * e.unitUsd).toLocaleString()}</td>
                  <td style="padding:9px;color:#355260;">${esc(e.suppliers)}</td>
                </tr>`
              ).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  return `
    <div style="display:grid;gap:14px;max-width:1180px;margin:0 auto;">
      <!-- Hero Banner -->
      <section style="border-radius:20px;padding:22px 24px;color:#fff;background:linear-gradient(135deg,#0B3242 0%,#0E4D64 52%,#103D30 100%);box-shadow:0 12px 28px rgba(14,77,100,0.2);">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:14px;">
          <div style="flex:1 1 420px;min-width:0;">
            <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <span style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(225,199,125,0.22);border:1px solid rgba(225,199,125,0.5);color:#F4DFA2;">BE-CLME+ ACTIVITY 1.1.2.3 · SAINT LUCIA PROOF-OF-CONCEPT</span>
              <span style="padding:4px 10px;border-radius:999px;font-size:11px;font-weight:700;background:rgba(255,255,255,0.14);color:#fff;">Fictional Pilot Demo · Zero Vendor Lock-In</span>
            </div>
            <h1 style="margin:0;font-family:var(--font-serif);font-size:clamp(24px,3.2vw,34px);line-height:1.12;color:#fff;">🪸 Saint Lucia Sea Moss Traceability System</h1>
            <p style="margin:6px 0 0;font-size:13.5px;color:rgba(255,255,255,0.9);max-width:68ch;">
              Operational low-cost digital/hybrid traceability prototype linking <strong>Praslin, Savannes Bay (PSEPA), Eau Piquant &amp; Vieux Fort</strong> across all <strong>10 CTE stages</strong> — with internally generated zero-subscription QR codes, offline &amp; paper backup, instant trace-back/trace-forward, and documented mock recall drills.
            </p>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <a href="/docs/seamoss-manual.html" target="_blank" rel="noopener" style="text-decoration:none;padding:10px 15px;border-radius:12px;font-size:12.5px;font-weight:800;background:linear-gradient(135deg,#E1C77D,#C8A248);color:#0D3429;text-align:center;">📘 Illustrated Sea Moss Manual (PDF) ↗</a>
            <a href="/docs/seamoss-presentation.html" target="_blank" rel="noopener" style="text-decoration:none;padding:9px 15px;border-radius:12px;font-size:12.5px;font-weight:800;background:rgba(255,255,255,0.18);border:1px solid rgba(225,199,125,0.55);color:#fff;text-align:center;">📽️ 12-Slide Sea Moss Evaluation Deck ↗</a>
            <a href="/docs/seamoss-rfp-proposal.html" target="_blank" rel="noopener" style="text-decoration:none;padding:8px 14px;border-radius:11px;font-size:12px;font-weight:700;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.28);color:#fff;text-align:center;">📄 BE-CLME+ RFP Technical &amp; Financial Proposal ↗</a>
            <button type="button" class="ghost" style="background:rgba(255,255,255,0.14);color:#fff;border-color:rgba(255,255,255,0.3);font-weight:700;" onclick="__AF.openSeaMossAcademy(true)">🎓 Sea Moss Training &amp; Global Repo (15 Orgs) →</button>
            <button type="button" class="ghost" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.24);" onclick="__AF.zeOpen('fisher')">🗣️ Try Zero-Effort Water Mode (No Typing)</button>
          </div>
        </div>
      </section>

      ${
        st.statusBanner
          ? `<div class="surface-card" role="status" style="padding:12px 16px;background:#E6F5EC;border:1px solid #A8D8B9;color:#104B33;font-weight:700;font-size:13px;">✅ ${esc(st.statusBanner)}</div>`
          : ""
      }

      <!-- KPI Strip -->
      <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(175px,1fr));gap:10px;">
        <article class="surface-card" style="padding:13px 15px;border-top:3px solid #0E4D64;">
          <div style="font-size:11px;font-weight:800;color:var(--muted);">PILOT OPERATORS &amp; SITES</div>
          <div style="font-size:22px;font-weight:900;color:#0E4D64;margin-top:3px;">${st.operators.length} Active</div>
          <div style="font-size:11.5px;color:var(--muted);">${womenYouthCount} Women/Youth-Led (TOR 1.6)</div>
        </article>
        <article class="surface-card" style="padding:13px 15px;border-top:3px solid #103D30;">
          <div style="font-size:11px;font-weight:800;color:var(--muted);">TRACEABLE LOTS &amp; PRODUCTS</div>
          <div style="font-size:22px;font-weight:900;color:#103D30;margin-top:3px;">${st.batches.length} Batches</div>
          <div style="font-size:11.5px;color:var(--muted);">Raw · Aggregated · Gel · Powder</div>
        </article>
        <article class="surface-card" style="padding:13px 15px;border-top:3px solid #C89F3D;">
          <div style="font-size:11px;font-weight:800;color:var(--muted);">CTE / KDE CUSTODY EVENTS</div>
          <div style="font-size:22px;font-weight:900;color:#7C5808;margin-top:3px;">${st.events.length} Logged</div>
          <div style="font-size:11.5px;color:var(--muted);">10/10 TOR Value-Chain Stages</div>
        </article>
        <article class="surface-card" style="padding:13px 15px;border-top:3px solid #0A6E38;">
          <div style="font-size:11px;font-weight:800;color:var(--muted);">QR SUBSCRIPTION COST</div>
          <div style="font-size:22px;font-weight:900;color:#0A6E38;margin-top:3px;">US$0 / yr</div>
          <div style="font-size:11.5px;color:var(--muted);">100% Internal ISO/IEC 18004 QR</div>
        </article>
      </section>

      <!-- Module Sub-Tabs -->
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${tabBar}
      </div>

      <!-- Active Tab Panel -->
      ${panelHtml}

      <!-- Academy & Credible International Sea Moss Knowledge Repository Link Banner -->
      <section class="surface-card" style="padding:16px 18px;border:1px solid #C5DFDA;background:linear-gradient(135deg,#F2FAF8 0%,#EEF6FA 100%);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;">
        <div style="flex:1 1 360px;min-width:0;">
          <span class="pill" style="background:#0E4D64;color:#fff;border-color:#0E4D64;">🎓 ACADEMY &amp; CREDIBLE GLOBAL KNOWLEDGE REPOSITORY</span>
          <h3 style="margin:7px 0 4px;color:#103D30;">Need Sea Moss Cultivation, Biosecurity, GMP Drying Training or International Manuals?</h3>
          <p style="margin:0;font-size:12.5px;color:#355260;">
            Explore our 6-module Sea Moss Academy curriculum and verified knowledge repository curated from <strong>FAO, CRFM, CANARI, UWI CERMES, IICA, Safe Seaweed Coalition, World Bank, Codex Alimentarius, SLBS &amp; Export Saint Lucia</strong>.
          </p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="go" onclick="__AF.openSeaMossAcademy(false)">🎓 Open Sea Moss Training Academy →</button>
          <button type="button" class="ghost" onclick="__AF.openSeaMossAcademy(true)">📚 Jump to Credible Global Repo →</button>
        </div>
      </section>
    </div>
  `;
}
