export const LEGACY_STORAGE_KEY = "askfordy-v1";
export const FREE_DAILY_LIMIT = 3;

export const USER_ROLES = [
  { id: "farmer", label: "Farmer" },
  { id: "smallholder_farmer", label: "Smallholder Farmer" },
  { id: "commercial_farmer", label: "Commercial Farmer" },
  { id: "student", label: "Agricultural Student (SALCC / UWI)" },
  { id: "extension_officer", label: "Ministry Extension Officer" },
  { id: "scientist", label: "Agricultural Scientist / Researcher" },
  { id: "ministry_admin", label: "Ministry Admin / Knowledge Lead" },
];

export function getRoleLabel(roleId) {
  return USER_ROLES.find((r) => r.id === roleId)?.label || "Smallholder Farmer";
}

export const OECS_COUNTRIES = [
  {
    id: "lc",
    flag: "🇱🇨",
    name: "Saint Lucia",
    status: "independent",
    ministry: "Ministry of Agriculture, Fisheries, Food Security and Rural Development",
    systems:
      "Extension & Advisory Services Division (EASD — 8 Agricultural Regions), Farmer Field Schools (FFS), Saint Lucia Marketing Board (SLMB)",
    policies:
      "National Agricultural Policy (2022–2032), OECS FAST Strategy, 7-Crop Import Substitution Initiative",
    crops: "Bananas, Cocoa, Dasheen, Sea Moss, Sweet Pepper, Honey",
  },
  {
    id: "ag",
    flag: "🇦🇬",
    name: "Antigua & Barbuda",
    status: "independent",
    ministry: "Ministry of Agriculture, Lands, Fisheries and the Blue Economy",
    systems:
      "Agricultural Extension Division, Central Marketing Corporation (CMC), Barbuda Agro-Ecology Unit",
    policies:
      "National Food and Nutrition Security Policy, Zero Hunger Challenge, Water Harvesting Mandate",
    crops: "Antigua Black Pineapple, Onions, Tomatoes, Small Ruminants, Aquaculture",
  },
  {
    id: "dm",
    flag: "🇩🇲",
    name: "Dominica",
    status: "independent",
    ministry: "Ministry of Agriculture, Fisheries, Blue and Green Economy",
    systems:
      "Division of Agriculture (7 Agricultural Regions), DEXIA Export Agency, National Packhouses",
    policies:
      "National Resilience Development Strategy (NRDS 2030), Regenerative Soil Framework",
    crops: "Dasheen, Plantains, Cocoa, Citrus, Coffee, Bay Oil, Avocados",
  },
  {
    id: "gd",
    flag: "🇬🇩",
    name: "Grenada",
    status: "independent",
    ministry:
      "Ministry of Agriculture and Lands, Forestry, Marine Resources and Cooperatives",
    systems:
      "Extension Division (4 Districts), Grenada Cooperative Nutmeg Association (GCNA), Grenada Cocoa Association (GCA)",
    policies:
      "Grenada Food and Nutrition Security Policy, Spice Replanting & Agro-Processing Plan",
    crops: "Nutmeg, Mace, Fine-Flavour Cocoa, Soursop, Breadfruit, Sea Moss",
  },
  {
    id: "kn",
    flag: "🇰🇳",
    name: "St. Kitts & Nevis",
    status: "independent",
    ministry:
      "Ministry of Agriculture, Fisheries and Marine Resources (St. Kitts & NIA Nevis)",
    systems:
      "Department of Agriculture Extension Unit, Agro-Processing Unit, Nevis Dept. of Agriculture",
    policies:
      "25 by 25 Agricultural Transformation Agenda, Shade-House & Drip Irrigation Expansion",
    crops: "Sweet Potatoes, White Potatoes, Onions, Tomatoes, Livestock",
  },
  {
    id: "vc",
    flag: "🇻🇨",
    name: "St. Vincent & the Grenadines",
    status: "independent",
    ministry:
      "Ministry of Agriculture, Forestry, Fisheries, Rural Transformation, Industry and Labour",
    systems:
      "Extension & Advisory Services, Lauders Tissue Culture Lab, Regional Ferry Trade Hub",
    policies:
      "National Economic & Social Development Plan (Agri-Export & Volcanic Soil Recovery)",
    crops: "Arrowroot, Dasheen, Eddoes, Ginger, Turmeric, Bananas, Cattle",
  },
  {
    id: "ms",
    flag: "🇲🇸",
    name: "Montserrat",
    status: "associate",
    ministry:
      "Ministry of Agriculture, Trade, Lands, Housing and the Environment (MATLHE)",
    systems:
      "Department of Agriculture Extension & Livestock Station, Controlled-Environment Shade Houses",
    policies:
      "Montserrat Sustainable Development Plan — Food Sovereignty & Soil Remediation",
    crops: "Protected-Culture Vegetables, Root Crops, Poultry, Apiculture",
  },
  {
    id: "ai",
    flag: "🇦🇮",
    name: "Anguilla",
    status: "associate",
    ministry:
      "Ministry of Sustainability, Innovation and the Environment (Dept. of Natural Resources)",
    systems: "Agricultural Unit, Hydroponic & Aquaponic Demonstration Center",
    policies: "Anguilla Food Security & Climate-Smart Hydroponics Strategy",
    crops: "Hydroponic Leafy Greens, Tomatoes, Peppers, Small Ruminants",
  },
  {
    id: "vg",
    flag: "🇻🇬",
    name: "British Virgin Islands",
    status: "associate",
    ministry:
      "Ministry of Environment, Natural Resources and Climate Change (Dept. of Agriculture)",
    systems:
      "Paraquita Bay Agricultural Station, Farmer Registration & Extension Support",
    policies:
      "Virgin Islands Food Security and Sustainability Act & Agro-Tourism Linkage Policy",
    crops: "Bananas, Sweet Potatoes, Herbs, Poultry, Coastal Aquaculture",
  },
  {
    id: "gp",
    flag: "🇬🇵",
    name: "Guadeloupe",
    status: "associate",
    ministry:
      "Direction de l’Alimentation, de l’Agriculture et de la Forêt (DAAF Guadeloupe)",
    systems:
      "Chambre d’Agriculture de la Guadeloupe, CIRAD & INRAE Tropical Research Centers",
    policies:
      "EU Common Agricultural Policy (CAP / POSEI), Agro-Ecological Transition Plan",
    crops: "Sugarcane, Export Bananas, Melons, Vanilla, Coffee, Agro-Energy",
  },
  {
    id: "mq",
    flag: "🇲🇶",
    name: "Martinique",
    status: "associate",
    ministry:
      "Direction de l’Alimentation, de l’Agriculture et de la Forêt (DAAF Martinique)",
    systems:
      "Chambre d’Agriculture de la Martinique, CIRAD / IT2 Tropical Fruit Institute",
    policies: "EU POSEI Framework, Plan Banane Durable, Soil Remediation Program",
    crops: "Sustainable Bananas, Sugarcane/AOC Rum, Pineapples, Yams, Livestock",
  },
];

export const CARICOM_EXTRA_COUNTRIES = [
  "Barbados",
  "Trinidad & Tobago",
  "Jamaica",
  "Guyana",
  "Belize",
  "Suriname",
  "The Bahamas",
  "Haiti",
];

export const ALL_TERRITORY_NAMES = [
  ...OECS_COUNTRIES.map((c) => c.name),
  ...CARICOM_EXTRA_COUNTRIES,
];

export const LEDGER_STAGES = [
  { id: "land_prep", label: "1. Land Prep" },
  { id: "cultivation", label: "2. Cultivation & Inputs" },
  { id: "harvest", label: "3. Harvesting" },
  { id: "sales", label: "4. Sales & Receivables" },
  { id: "banking", label: "5. Banking & Loans" },
  { id: "replanting_reserve", label: "6. Replanting Reserve" },
];

export const WALLETS = ["Cash-on-Hand", "Bank Account", "Ministry Voucher"];

export const ENTRY_TYPES = [
  "Expense",
  "Sale",
  "Invoice",
  "Collection",
  "Bank Deposit",
  "Grant",
  "Loan",
  "Principal",
  "Opening",
  "Reserve",
];

export const CURRENCIES = ["XCD", "USD", "BBD", "TTD"];

// Approximate reference conversion rates to Eastern Caribbean Dollars (XCD)
// EC$ is pegged at EC$2.70 = US$1.00.
export const FX_TO_XCD = {
  XCD: 1,
  USD: 2.7,
  BBD: 1.35,
  TTD: 0.4,
};

export function toAmountXCD(amount, currency = "XCD") {
  const rate = FX_TO_XCD[currency] || 1;
  return Number((Number(amount || 0) * rate).toFixed(2));
}

export const DEMO_ENTRIES = [
  {
    date: "2026-01-12",
    stage: "land_prep",
    type: "expense",
    entryType: "Expense",
    category: "Land clearing & tillage",
    notes: "Tractor brush-cutting, plowing & contour drain clearing (2 acres)",
    account: "Bank Account",
    amount: 1450.0,
    amountXCD: 1450.0,
    currency: "XCD",
  },
  {
    date: "2026-01-18",
    stage: "land_prep",
    type: "expense",
    entryType: "Expense",
    category: "Soil testing & liming",
    notes: "Soil pH lab test & 10 bags agricultural limestone",
    account: "Cash-on-Hand",
    amount: 620.0,
    amountXCD: 620.0,
    currency: "XCD",
  },
  {
    date: "2026-02-02",
    stage: "cultivation",
    type: "expense",
    entryType: "Expense",
    category: "Planting material",
    notes: "3,500 clean dasheen suckers & 1,200 sweet pepper seedlings",
    account: "Bank Account",
    amount: 2100.0,
    amountXCD: 2100.0,
    currency: "XCD",
  },
  {
    date: "2026-02-05",
    stage: "cultivation",
    type: "revenue",
    entryType: "Grant",
    category: "Ministry subsidy voucher",
    notes: "Ministry of Agriculture 7-Crop Input Subsidy Voucher",
    account: "Ministry Voucher",
    amount: 1200.0,
    amountXCD: 1200.0,
    currency: "XCD",
  },
  {
    date: "2026-03-14",
    stage: "cultivation",
    type: "expense",
    entryType: "Expense",
    category: "Field labour",
    notes: "Field labor (weeding, molding & drip line calibration - 6 man-days)",
    account: "Cash-on-Hand",
    amount: 720.0,
    amountXCD: 720.0,
    currency: "XCD",
  },
  {
    date: "2026-03-28",
    stage: "cultivation",
    type: "expense",
    entryType: "Expense",
    category: "Fertilizer & IPM",
    notes: "NPK granular fertilizer, calcium-boron foliar & neem IPM spray",
    account: "Bank Account",
    amount: 890.0,
    amountXCD: 890.0,
    currency: "XCD",
  },
  {
    date: "2026-05-10",
    stage: "harvest",
    type: "expense",
    entryType: "Expense",
    category: "Harvest & transport",
    notes: "Harvesting labor, washing, grading crates & pickup transport",
    account: "Cash-on-Hand",
    amount: 640.0,
    amountXCD: 640.0,
    currency: "XCD",
  },
  {
    date: "2026-05-14",
    stage: "sales",
    type: "revenue",
    entryType: "Sale",
    category: "Marketing Board sale",
    notes: "2,800 lbs Grade-A Dasheen sold to Saint Lucia Marketing Board (SLMB)",
    account: "Bank Account",
    amount: 7000.0,
    amountXCD: 7000.0,
    currency: "XCD",
  },
  {
    date: "2026-05-19",
    stage: "sales",
    type: "revenue",
    entryType: "Sale",
    category: "Hotel & farm-gate sale",
    notes: "1,450 lbs Sweet Peppers sold to Rodney Bay Hotel Group & Farm Gate",
    account: "Cash-on-Hand",
    amount: 5075.0,
    amountXCD: 5075.0,
    currency: "XCD",
  },
  {
    date: "2026-05-22",
    stage: "banking",
    type: "reserve",
    entryType: "Bank Deposit",
    category: "Agribusiness bank deposit",
    notes: "Cash harvest proceeds deposited into Bank of Saint Lucia Agribusiness A/C",
    account: "Bank Account",
    amount: 3000.0,
    amountXCD: 3000.0,
    currency: "XCD",
  },
];

export const QUICK_PROMPTS = [
  "Banana leaf spots",
  "Solar drip irrigation",
  "FAO field school",
  "Export readiness checklist",
  "Season profit & reserve",
];

export const FIELD_GUIDES = [
  [
    "Banana leaf spots",
    "Photograph both sides of affected leaves and a healthy comparison.|Mark plants and record how many show streaks or spots. Note recent rain and drainage.|Share the photos and counts with the extension office for identification before treatment.",
  ],
  [
    "Solar drip irrigation",
    "Collect water from emitters at the start, middle and end of a line for 10 minutes.|Multiply each volume in litres by six to get litres per hour. Compare the readings before budgeting for more lines.|Record daily demand, elevation and storage. Ask a supplier to size the pump and quote installation.",
  ],
  [
    "Farmer Field School",
    "Choose one question with growers and identify two comparable plots.|Observe the same plants each week. Sketch crop condition and record labour, rainfall and yield.|Compare results with the group and agree on one change to test.",
  ],
  [
    "Export readiness",
    "Record commodity, buyer, origin, destination and lot number.|Request current import conditions from the destination authority. Check inspection and certificate requirements with the local plant health office.|Match packing list, traceability records and shipping documents before dispatch.",
  ],
  [
    "Livestock observations",
    "Record species, age, number affected and when changes began.|Note changes in feed, water intake and behaviour.|Contact a veterinarian promptly for illness or sudden losses.",
  ],
  [
    "Climate finance",
    "Document the climate hazard, baseline losses and farmers affected.|Compare two options and gather quotes, maintenance costs and expected water savings.|Ask the national focal point about eligible programmes and current deadlines.",
  ],
  [
    "Crop scouting",
    "Map symptoms by row and count affected plants out of the total inspected.|Compare healthy and affected plants. Note rainfall, soil moisture and recent inputs.|Photograph changes and request a field visit if symptoms spread.",
  ],
];

export const PARTNER_ORGS = [
  ["FAO", "Farmer Field School", "fao.org", 2],
  ["IICA & CARDI", "Crop scouting", "cardi.org", 6],
  ["CARICOM & OECS", "FAST policy", "oecs.int", 2],
  ["GCF & CDB", "Climate finance", "greenclimate.fund", 5],
  ["CAHFSA & WTO SPS", "Export readiness", "cahfsa.org", 3],
  ["IFAD, World Bank & CGIAR", "Water management", "ifad.org", 1],
];

export const PLANS_ENQUIRY_LIST = [
  "Grower · US$15/month · Stripe request",
  "Grower · EC$40/month · WiPay or bank request",
  "Ministry voucher review",
  "National sponsorship · US$15k–45k/year",
  "Workshop · US$195–450/seat",
  "Marketplace partnership · 3–5% proposed fee",
];

export function offlineFieldGuide(question, country, roleLabel, cycleSummary) {
  const q = question.toLowerCase();
  const idx = [
    /banana|sigatoka/,
    /solar|drip|irrigat|water/,
    /fao|school|ffs/,
    /export|sps|cahfsa|trade/,
    /goat|cow|sheep|poultry|livestock|chicken/,
    /grant|gcf|climate|loan/,
    /crop|leaf|spot|pepper|dasheen|pest|wilt|yellow|tomato|disease/,
  ].findIndex((r) => r.test(q));

  if (/profit|reserve|budget|ledger|sales/i.test(question) && cycleSummary) {
    return `${cycleSummary.name} — ${cycleSummary.salesFormatted} sales less ${cycleSummary.costFormatted} costs leaves ${cycleSummary.netFormatted}. Replanting target ${cycleSummary.reserveFormatted}. Check available funds before allocating.`;
  }
  if (/ministry|fast|policy|incentive|programme|subsidy/i.test(question)) {
    return `${country.ministry}\n${country.systems}\nPolicy references — ${country.policies}. Confirm active subsidy programmes and current eligibility directly with your local Ministry of Agriculture.`;
  }
  if (idx < 0) {
    return `Field Guide fallback — Include the crop, age, symptoms and parish in a field note for ${country.ministry}. Available offline topics include ${FIELD_GUIDES.map((x) => x[0]).join(", ")}. Sign in online to consult AskFordy AI (Gemini) for tailored guidance.`;
  }

  const roleNote =
    roleLabel === "Extension Officer"
      ? "Record a follow-up date. "
      : roleLabel === "Ministry Admin"
        ? "Track participation and outcomes. "
        : "";
  return `${FIELD_GUIDES[idx][0]}\n${FIELD_GUIDES[idx][1]
    .split("|")
    .map((x, j) => `${j + 1}. ${x}`)
    .join("\n")}\n${roleNote}Local contact — ${country.systems}. Confirm active programmes with ${country.ministry}.`;
}
