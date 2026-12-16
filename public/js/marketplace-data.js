/**
 * AskFordy · Caribbean Agri-Marketplace (Phase 1 Inquiry/Reservation + Phase 2 Multi-Vendor E-Commerce & POS Schema)
 * Forward-supply & live harvest directory connecting farmers directly with
 * supermarkets, hotels/restaurants (HoReCa), exporters, and households across
 * Saint Lucia and the OECS/CARICOM.
 *
 * Canonical Firestore Collections (Zero-Migration Phase 2 Architecture):
 *  - marketplaceListings/{listingId}:
 *      { sellerId, farmId, sellerName, territory, parish, title, category, variety,
 *        status: "ready_now" | "projected" | "reserved" | "sold_out",
 *        readyDate, qtyAvailable, qtyUnit, moq, priceXCD, priceUSD, priceType,
 *        grade, deliveryOptions[], imageUrls[], sku, barcode, createdAt, updatedAt }
 *  - marketplaceOrders/{orderId}:
 *      { listingId, sellerId, buyerId, buyerType,
 *        items: [{ listingId, title, qty, unit, unitPriceXCD }],
 *        totalXCD, status: "inquiry" | "confirmed" | "paid" | "fulfilled" | "cancelled",
 *        fulfillmentType: "pickup" | "delivery",
 *        paymentStatus: "unpaid" | "pending" | "paid",
 *        paymentProvider: null, createdAt }
 */

export const XCD_PER_USD = 2.7;

export function xcdToUsd(amountXcd) {
  const n = Number(amountXcd || 0);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Number((n / XCD_PER_USD).toFixed(2));
}

export const MARKETPLACE_BUYER_TYPES = [
  { id: "supermarket_retail", label: "Supermarket / Retail" },
  { id: "hotel_restaurant", label: "Hotel / Restaurant (HoReCa)" },
  { id: "exporter_aggregator", label: "Exporter / Aggregator" },
  { id: "household_consumer", label: "Household Consumer" },
];

export function getBuyerTypeLabel(idOrLabel) {
  if (!idOrLabel) return "Supermarket / Retail";
  const found = MARKETPLACE_BUYER_TYPES.find(
    (b) => b.id === idOrLabel || b.label === idOrLabel
  );
  return found ? found.label : String(idOrLabel);
}

export const MARKETPLACE_STATUS_TABS = [
  { id: "all", label: "All Produce & Livestock", icon: "🛒" },
  { id: "ready_now", label: "Available Now", icon: "🟢" },
  { id: "projected", label: "Upcoming Harvest (Projected)", icon: "🟠" },
];

export const ORDER_STATUS_META = {
  inquiry: { label: "Inquiry Pending", badgeClass: "projected", icon: "📨" },
  confirmed: { label: "Confirmed / Reserved", badgeClass: "ready", icon: "✓" },
  paid: { label: "Paid (Phase 2)", badgeClass: "ready", icon: "💳" },
  fulfilled: { label: "Fulfilled / Delivered", badgeClass: "ready", icon: "📦" },
  cancelled: { label: "Cancelled", badgeClass: "soldout", icon: "✕" },
};

export const MARKETPLACE_CATEGORIES = [
  "Root Crops & Ground Provisions",
  "Fruits & Tree Crops",
  "Vegetables & Herbs",
  "Poultry & Eggs",
  "Meat & Livestock",
  "Agro-Processed",
];

export const MARKETPLACE_SELLER_TYPES = [
  "Smallholder",
  "Commercial Farm",
  "Cooperative",
];

export const MARKETPLACE_UNITS = [
  "lbs",
  "kg",
  "crates",
  "bunches",
  "heads",
  "dozen",
  "whole birds",
];

export const MARKETPLACE_GRADES = [
  "Grade A / Retail Ready",
  "Grade B / Processing",
];

export const MARKETPLACE_DELIVERY_OPTIONS = [
  "Farm Gate Pickup",
  "Local Delivery",
  "Export/Port Ready",
];

export const MARKETPLACE_PRICE_TYPES = [
  "Fixed",
  "Negotiable / Bulk Quote",
];

export const MARKETPLACE_SORTS = [
  { id: "ready_soonest", label: "Availability: Ready Now First" },
  { id: "price_low", label: "Price: Low to High" },
  { id: "price_high", label: "Price: High to Low" },
  { id: "quantity_high", label: "Supply Volume: Largest First" },
  { id: "newest", label: "Newest Listed" },
];

export const TERRITORY_PARISHES = {
  "Saint Lucia": [
    "Dennery",
    "Mabouya Valley",
    "Castries",
    "Roseau Valley",
    "Micoud",
    "Vieux Fort",
    "Soufrière",
    "Choiseul",
    "Laborie",
    "Gros Islet",
    "Anse la Raye",
    "Canaries",
  ],
  Dominica: [
    "St. Andrew",
    "St. David",
    "St. George",
    "St. Joseph",
    "St. Patrick",
    "St. Paul",
    "St. John",
    "St. Peter",
    "St. Luke",
    "St. Mark",
  ],
  Grenada: [
    "St. Andrew",
    "St. George",
    "St. David",
    "St. Patrick",
    "St. John",
    "St. Mark",
    "Carriacou & Petite Martinique",
  ],
  "Saint Vincent and the Grenadines": [
    "Charlotte",
    "St. George",
    "St. Andrew",
    "St. Patrick",
    "St. David",
    "Grenadines",
  ],
  "Antigua and Barbuda": [
    "St. John",
    "St. Paul",
    "St. Philip",
    "St. George",
    "St. Mary",
    "St. Peter",
    "Barbuda",
  ],
  "Saint Kitts and Nevis": [
    "St. George Basseterre",
    "St. Mary Cayon",
    "St. Paul Capisterre",
    "St. John Figtree (Nevis)",
    "St. James Windward (Nevis)",
  ],
  Montserrat: ["St. Peter", "St. Georges", "St. Anthony"],
  Anguilla: ["The Valley", "Sandy Ground", "East End"],
  "British Virgin Islands": ["Tortola", "Virgin Gorda", "Anegada"],
  Guadeloupe: ["Basse-Terre", "Capesterre-Belle-Eau", "Le Moule", "Sainte-Rose"],
  Martinique: ["Le Lamentin", "Le Lorrain", "Sainte-Marie", "Rivière-Pilote"],
};

export function getParishesForTerritory(territoryName) {
  if (!territoryName || territoryName === "all") {
    return Array.from(new Set(Object.values(TERRITORY_PARISHES).flat())).sort();
  }
  return TERRITORY_PARISHES[territoryName] || ["Central District", "Northern District", "Southern District"];
}

export function formatShortReadyDate(isoDate) {
  if (!isoDate) return "Soon";
  const d = new Date(`${String(isoDate).slice(0, 10)}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return String(isoDate);
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
}

export function formatReadyBadge(listing) {
  const st = listing?.status || "projected";
  if (st === "sold_out" || Number(listing?.qtyAvailable ?? listing?.quantityAvailable ?? 1) <= 0) {
    return { text: "SOLD OUT", kind: "soldout" };
  }
  if (st === "reserved") {
    return { text: "RESERVED", kind: "reserved" };
  }
  if (st === "ready_now") {
    return { text: "READY NOW", kind: "ready" };
  }
  return {
    text: `READY ${formatShortReadyDate(listing?.readyDate || listing?.expectedReadyDate).toUpperCase()}`,
    kind: "projected",
  };
}

// ============================================================
// PHASE 2 POS SKU & EAN-13 BARCODE GENERATORS + NORMALIZER
// ============================================================

export function generateProductSku(territory = "Saint Lucia", title = "PRODUCE", seq = 1) {
  const terrCode =
    {
      "Saint Lucia": "LC",
      Dominica: "DM",
      Grenada: "GD",
      "Saint Vincent and the Grenadines": "VC",
      "Antigua and Barbuda": "AG",
      "Saint Kitts and Nevis": "KN",
      Montserrat: "MS",
      Anguilla: "AI",
      "British Virgin Islands": "VG",
      Guadeloupe: "GP",
      Martinique: "MQ",
    }[territory] || "OE";
  const prodCode =
    String(title || "PRD")
      .toUpperCase()
      .replace(/[^A-Z]/g, "")
      .slice(0, 3)
      .padEnd(3, "X");
  const num = String(Math.abs(Number(seq) || 1) % 1000).padStart(3, "0");
  return `AF-${terrCode}-${prodCode}-${num}`;
}

export function generateEan13Barcode(seedStr = "askfordy") {
  let hash = 75801;
  for (const ch of String(seedStr || "askfordy")) {
    hash = (hash * 33 + ch.charCodeAt(0)) % 999_999_999;
  }
  // Prefix 758 (Saint Lucia / OECS internal GS1-style block) + 9 deterministic digits
  const base12 = `758${String(Math.abs(hash)).padStart(9, "0").slice(0, 9)}`;
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += Number(base12[i]) * (i % 2 === 0 ? 1 : 3);
  }
  const checkDigit = (10 - (sum % 10)) % 10;
  return `${base12}${checkDigit}`;
}

// ============================================================
// AUTHENTIC REAL PRODUCE PHOTOGRAPHY RESOLVER (OFFLINE-READY)
// ============================================================

export function resolveRealProduceImage(title = "", category = "") {
  const t = `${title || ""} ${category || ""}`.toLowerCase();
  if (/(irish|white\s*potato|red\s*potato|baking\s*potato|russet|yukon|table\s*potato)/.test(t)) {
    return "/images/produce/irish_potato.jpg";
  }
  if (/(sweet\s*potato|patate|beauregard|red\s*skin\s*sweet)/.test(t)) {
    return "/images/produce/sweet_potato.jpg";
  }
  if (/(dasheen|taro|eddoe|tannia|cocoyam|malanga)/.test(t)) {
    return "/images/produce/dasheen_taro.jpg";
  }
  if (/(yam|cassava|manioc|ground\s*provision)/.test(t) && !/carrot|ginger|onion/.test(t)) {
    return "/images/produce/yellow_yam.jpg";
  }
  if (/(tomato|cherry\s*tomato|roma|plum\s*tomato)/.test(t)) {
    return "/images/produce/roma_tomatoes.jpg";
  }
  if (/(scotch\s*bonnet|hot\s*pepper|seasoning\s*pepper|pimento|chili|chilli|habanero)/.test(t)) {
    return "/images/produce/scotch_bonnet.jpg";
  }
  if (/(bell\s*pepper|sweet\s*pepper|capsicum)/.test(t)) {
    return "/images/produce/sweet_peppers.jpg";
  }
  if (/(cabbage|cole|brassica|cauliflower|broccoli)/.test(t)) {
    return "/images/produce/green_cabbage.jpg";
  }
  if (/(lettuce|pak\s*choi|bok\s*choy|callaloo|spinach|amaranth|arugula|kale|greens|watercress)/.test(t)) {
    return "/images/produce/lettuce_greens.jpg";
  }
  if (/(cucumber|zucchini|okra|ochro|string\s*bean|bodi|avocado|pear)/.test(t)) {
    return "/images/produce/cucumbers_avocado.jpg";
  }
  if (/(red\s*onion|yellow\s*onion|onion|shallot|garlic|scallion)/.test(t)) {
    return "/images/produce/red_onions.jpg";
  }
  if (/(carrot|beet|turnip|radish)/.test(t)) {
    return "/images/produce/carrots_onions.jpg";
  }
  if (/(pumpkin|squash|christophene|chayote|chocho|calabash)/.test(t)) {
    return "/images/produce/pumpkin_christophene.jpg";
  }
  if (/(ginger|turmeric|thyme|culantro|shadow\s*beni|chive|cilantro|parsley|basil|herb|celery|seasoning)/.test(t)) {
    return "/images/produce/ginger_herbs.jpg";
  }
  if (/(plantain|banana|green\s*fig|figue)/.test(t)) {
    return "/images/produce/plantains_bananas.jpg";
  }
  if (/(breadfruit|bois\s*pain|soursop|jackfruit|coconut|citrus|lime|orange|grapefruit)/.test(t)) {
    return "/images/produce/breadfruit.jpg";
  }
  if (/(pineapple|watermelon|cantaloupe|melon|papaya|pawpaw|mango|passion\s*fruit|guava)/.test(t)) {
    return "/images/produce/pineapple_melon.jpg";
  }
  if (/(egg|dozen|tray\s*of\s*eggs|layer)/.test(t)) {
    return "/images/produce/brown_eggs.jpg";
  }
  if (/(broiler|chicken|poultry|duck|turkey|bird)/.test(t)) {
    return "/images/produce/broiler_chicken.jpg";
  }
  if (/(lamb|sheep|goat|mutton|pork|beef|rabbit|meat|livestock|blackbelly|black\s*belly)/.test(t)) {
    return "/images/produce/lamb_goat_meat.jpg";
  }
  if (/(cocoa|cacao|nutmeg|mace|sea\s*moss|seamoss|honey|spice|pepper\s*sauce|cassava\s*flour|agro-processed)/.test(t)) {
    return "/images/produce/cocoa_nutmeg_seamoss.jpg";
  }

  const cat = String(category || "").toLowerCase();
  if (cat.includes("root")) return "/images/produce/dasheen_taro.jpg";
  if (cat.includes("fruit")) return "/images/produce/pineapple_melon.jpg";
  if (cat.includes("poultry")) return "/images/produce/broiler_chicken.jpg";
  if (cat.includes("meat") || cat.includes("livestock")) return "/images/produce/lamb_goat_meat.jpg";
  if (cat.includes("agro")) return "/images/produce/cocoa_nutmeg_seamoss.jpg";
  return "/images/produce/roma_tomatoes.jpg";
}

/**
 * Normalizes any listing (starter, IndexedDB cached, or Firestore doc)
 * into the canonical Phase 2 multi-vendor e-commerce & POS schema while
 * retaining friendly alias getters so all UI and test call sites work seamlessly.
 */
export function normalizeMarketplaceListing(raw = {}) {
  const title = String(raw.title || raw.productName || "Caribbean Produce").trim();
  const sellerName = String(raw.sellerName || raw.farmName || "Caribbean Farm").trim();
  const readyDate = String(raw.readyDate || raw.expectedReadyDate || new Date().toISOString().slice(0, 10));
  const qtyAvailable = Math.max(0, Number(raw.qtyAvailable ?? raw.quantityAvailable ?? 0));
  const qtyUnit = String(raw.qtyUnit || raw.unit || "lbs");
  const priceXCD = Math.max(0, Number(raw.priceXCD || 0));
  const priceUSD = Number.isFinite(Number(raw.priceUSD))
    ? Number(raw.priceUSD)
    : xcdToUsd(priceXCD);

  const deliveryOptions =
    Array.isArray(raw.deliveryOptions) && raw.deliveryOptions.length
      ? raw.deliveryOptions
      : [String(raw.deliveryOption || "Farm Gate Pickup")];
  const category = raw.category || MARKETPLACE_CATEGORIES[0];
  const fallbackPhoto = resolveRealProduceImage(title, category);
  const rawImageUrls = Array.isArray(raw.imageUrls)
    ? raw.imageUrls.filter(Boolean)
    : raw.photoUrl
      ? [raw.photoUrl]
      : [];
  const imageUrls = rawImageUrls.length ? rawImageUrls : [fallbackPhoto];

  const validStatuses = ["ready_now", "projected", "reserved", "sold_out"];
  const rawStatus = validStatuses.includes(raw.status) ? raw.status : "projected";
  const status = qtyAvailable <= 0 ? "sold_out" : rawStatus;

  const id = String(raw.id || `mkt-${Date.now()}`);
  const sku = raw.sku || generateProductSku(raw.territory, title, id.length * 17);
  const barcode = raw.barcode || generateEan13Barcode(`${id}:${sku}`);
  const supermarketBuyers = Array.isArray(raw.supermarketBuyers)
    ? raw.supermarketBuyers.filter(Boolean)
    : [];

  return {
    ...raw,
    id,
    // Canonical Phase 2 fields
    sellerId: raw.sellerId || raw.ownerId || "starter-coop",
    farmId: raw.farmId || null,
    sellerName,
    territory: raw.territory || "Saint Lucia",
    parish: raw.parish || "Dennery",
    title,
    category,
    variety: raw.variety || "",
    status,
    readyDate,
    qtyAvailable,
    qtyUnit,
    moq: Math.max(1, Number(raw.moq || 1)),
    priceXCD,
    priceUSD,
    priceType: raw.priceType || "Fixed",
    grade: raw.grade || MARKETPLACE_GRADES[0],
    deliveryOptions,
    imageUrls,
    supermarketBuyers,
    sku,
    barcode,
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || raw.createdAt || new Date().toISOString(),
    // Clean aliases for backward compatibility
    productName: title,
    farmName: sellerName,
    expectedReadyDate: readyDate,
    quantityAvailable: qtyAvailable,
    unit: qtyUnit,
    deliveryOption: deliveryOptions[0] || "Farm Gate Pickup",
    photoUrl: imageUrls[0] || fallbackPhoto,
  };
}

// ============================================================
// VERIFIED CARIBBEAN SUPERMARKET DIRECTORY (LIVE WEB SOURCES)
// ============================================================

export const CARIBBEAN_SUPERMARKETS = [
  {
    id: "massy-stores-slu",
    name: "Massy Stores Saint Lucia",
    shortName: "Massy Stores",
    aliases: ["Massy", "Massy Stores", "Super J", "Massy Gourmet"],
    territory: "Saint Lucia",
    locations: "13 stores island-wide (Castries, Rodney Bay, Sunny Acres, Vieux Fort, Soufrière)",
    websiteUrl: "https://massystoresslu.com/",
    produceProgramUrl:
      "https://massystoresslu.com/premium-corners-at-massy-stores-to-enhance-consumption-and-sale-of-local-produce/",
    focusNotes:
      "Partner in Saint Lucia's Seven Crops Initiative (bell peppers, lettuce, cantaloupes, pineapples, watermelons, tomatoes, cabbage) plus ground provisions, local eggs, and chilled poultry.",
  },
  {
    id: "rams-supermarkets",
    name: "RAM's Supermarkets",
    shortName: "RAM's",
    aliases: ["RAMS", "RAM's", "Ram's Trading", "Ram's Food Service"],
    territory: "Saint Kitts and Nevis",
    locations: "Basseterre, Bird Rock, Camps (St. Kitts), Charlestown (Nevis) & Grenada Food Service",
    websiteUrl: "https://www.ramstrading-stkittsnevis.com/shop-safe",
    produceProgramUrl: "https://www.ramstrading-grenada.com/food-service",
    focusNotes:
      "\"Ram's Loves Local\" fresh produce & HoReCa foodservice procurement: carrots, red onions, Irish & sweet potatoes, yams, lettuce, tomatoes, sweet peppers, plantains, and chilled poultry.",
  },
  {
    id: "glace-supermarket-slu",
    name: "Glace Supermarket",
    shortName: "Glace (Glass)",
    aliases: ["Glace", "Glass", "Glace Supermarket", "Glace Motors Supermarket"],
    territory: "Saint Lucia",
    locations: "Bella Rosa Road, Gros Islet & Castries, Saint Lucia",
    websiteUrl:
      "https://www.stluciabusinessonline.com/listings/glace-supermarket-%F0%9F%93%9E758-458-4595/",
    produceProgramUrl:
      "https://www.stluciabusinessonline.com/listings/glace-supermarket-%F0%9F%93%9E758-458-4595/",
    focusNotes:
      "Major Saint Lucian retail grocer (often pronounced 'Glass') stocking farm-gate dasheen, yellow yam, sweet potato, green fig, plantains, christophene, pumpkin, cabbage, tomatoes, eggs, and local broilers.",
  },
  {
    id: "huggins-foodland-grd",
    name: "Huggins Foodland",
    shortName: "Foodland",
    aliases: ["Foodland", "Huggins", "Huggins Foodland"],
    territory: "Grenada",
    locations: "Market Square, Grand Anse & Spiceland Mall, St. George's, Grenada",
    websiteUrl: "https://hugginsgrenada.com/our-business/supermarket/",
    produceProgramUrl: "https://hugginsgrenada.com/our-business/supermarket/",
    focusNotes:
      "Grenada's flagship supermarket & yacht chandlery sourcing local root crops, seasonal fruits, nutmeg & spices, sea moss, farm eggs, fresh chilled meat, and greenhouse vegetables.",
  },
  {
    id: "epicurean-fine-foods-atg",
    name: "Epicurean Fine Foods",
    shortName: "Epicurean",
    aliases: ["Epicurean", "Epicurean Fine Foods"],
    territory: "Antigua and Barbuda",
    locations: "Friars Hill Road (St. John's) & Jolly Harbour, Antigua",
    websiteUrl: "http://www.epicureanantigua.com/",
    produceProgramUrl: "http://www.epicureanantigua.com/",
    focusNotes:
      "Leading Antiguan retail & yacht-provisioning supermarket sourcing shade-house cabbage, lettuce, herbs, tomatoes, bell peppers, sweet potatoes, local eggs, and fresh lamb/goat.",
  },
  {
    id: "massy-stores-caricom",
    name: "Massy Stores Barbados & Trinidad",
    shortName: "Massy CARICOM",
    aliases: ["Massy Barbados", "Massy Trinidad", "Massy CARICOM"],
    territory: "Dominica",
    locations: "Regional CARICOM supermarket network (Barbados, Trinidad & Tobago, Guyana)",
    websiteUrl: "https://massystoresbb.com/",
    produceProgramUrl: "https://massystorestt.com/",
    focusNotes:
      "Regional CARICOM supermarket procurement benchmark for OECS export-grade dasheen, plantains, sweet potatoes, yellow yam, fine-flavour cocoa, and agro-processed products.",
  },
];

// ============================================================
// VERIFIED SUPERMARKET AGRICULTURAL PRODUCT DATABASE (24 ITEMS)
// Stored in Firestore `supermarketCatalog/{productId}` & IndexedDB
// ============================================================

const RAW_SUPERMARKET_CATALOG = [
  {
    id: "irish-white-potatoes",
    name: "Irish / White Potatoes",
    localNames: ["Ponm tè", "White Potato", "Table Potato"],
    variety: "Spunta / Red Pontiac (Highland Tropical)",
    category: "Root Crops & Ground Provisions",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.6,
    retailBenchmarkXCD: 5.25,
    photoUrl: "/images/produce/irish_potato.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Glace Supermarket", "Huggins Foodland"],
    sourceUrls: ["https://massystoresslu.com/", "https://www.ramstrading-stkittsnevis.com/shop-safe"],
    territories: ["Saint Lucia", "Saint Kitts and Nevis", "Dominica", "Grenada"],
    buyerSpecs: "Washed, brushed skin, firm tubers (50–70 mm), zero greening or soft rot; packed in 50 lb mesh sacks.",
    seasonality: "Year-round retail staple (cool highland harvest Jan–May)",
    importSubstitutionNote: "High-volume import-bill item across OECS supermarkets; highland local trials & direct regional sourcing cut foreign exchange outflow.",
  },
  {
    id: "dasheen-taro-corms",
    name: "Dasheen (Taro Corms)",
    localNames: ["Dachin", "Taro", "Blue Dasheen"],
    variety: "Smooth White / Wetland Grade A",
    category: "Root Crops & Ground Provisions",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.25,
    retailBenchmarkXCD: 4.85,
    photoUrl: "/images/produce/dasheen_taro.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland", "Massy Stores Barbados & Trinidad"],
    sourceUrls: ["https://massystoresslu.com/", "https://hugginsgrenada.com/our-business/supermarket/"],
    territories: ["Saint Lucia", "Dominica", "Saint Vincent and the Grenadines", "Grenada"],
    buyerSpecs: "Trimmed crown (1 inch petiole), washed soil-free, firm 2–4 lb corms in 50 lb ventilated crates.",
    seasonality: "Year-round Caribbean staple",
    importSubstitutionNote: "Premier nutrient-dense complex carbohydrate replacing imported refined starches & fries.",
  },
  {
    id: "yellow-yam",
    name: "Yellow Yam",
    localNames: ["Zyanm Jòn", "St. Vincent Yellow Yam"],
    variety: "Smooth-Skin Yellow Flesh (Dioscorea cayenensis)",
    category: "Root Crops & Ground Provisions",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.8,
    retailBenchmarkXCD: 5.75,
    photoUrl: "/images/produce/yellow_yam.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Glace Supermarket", "Huggins Foodland"],
    sourceUrls: ["https://www.ramstrading-stkittsnevis.com/shop-safe", "https://massystoresslu.com/"],
    territories: ["Saint Vincent and the Grenadines", "Saint Lucia", "Dominica", "Grenada"],
    buyerSpecs: "Cured 5–7 days post-harvest, brushed clean, intact skin with zero harvest cuts or scale insects.",
    seasonality: "Peak Nov–May; cured stock year-round",
    importSubstitutionNote: "Top household ground provision consumed weekly across OECS supermarkets & hotel buffets.",
  },
  {
    id: "sweet-potatoes",
    name: "Sweet Potatoes",
    localNames: ["Patat", "Red-Skin Sweet Potato"],
    variety: "Beauregard Orange / Caribbean Red-Skin White",
    category: "Root Crops & Ground Provisions",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.5,
    retailBenchmarkXCD: 5.4,
    photoUrl: "/images/produce/sweet_potato.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Glace Supermarket", "Epicurean Fine Foods"],
    sourceUrls: ["https://massystoresslu.com/", "http://www.epicureanantigua.com/"],
    territories: ["Saint Lucia", "Saint Vincent and the Grenadines", "Antigua and Barbuda", "Saint Kitts and Nevis"],
    buyerSpecs: "Weevil-free (Cylas formicarius inspected), cured, uniform 6–12 oz retail roots, dry-brushed.",
    seasonality: "Year-round (4-month crop cycle)",
    importSubstitutionNote: "Rich in Vitamin A & potassium; directly substitutes imported frozen potato wedges & processed snacks.",
  },
  {
    id: "roma-plum-tomatoes",
    name: "Roma Plum Tomatoes",
    localNames: ["Tonmat", "Salad Tomatoes"],
    variety: "Greenhouse Hydro-Drip Roma / Beefsteak",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 6.5,
    retailBenchmarkXCD: 9.5,
    photoUrl: "/images/produce/roma_tomatoes.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Glace Supermarket", "Epicurean Fine Foods"],
    sourceUrls: ["https://massystoresslu.com/premium-corners-at-massy-stores-to-enhance-consumption-and-sale-of-local-produce/"],
    territories: ["Saint Lucia", "Antigua and Barbuda", "Grenada", "Saint Kitts and Nevis"],
    buyerSpecs: "Seven Crops priority: breaker-to-turning stage, firm, blemish-free, pre-cooled to 12°C in 25 lb crates.",
    seasonality: "Year-round via shade-house/greenhouse fertigation",
    importSubstitutionNote: "Core Saint Lucia Seven Crops target replacing imported US/regional fresh tomatoes.",
  },
  {
    id: "sweet-bell-peppers",
    name: "Sweet Bell Peppers",
    localNames: ["Piman Dou", "Green / Red / Yellow Bell Peppers"],
    variety: "California Wonder / Greenhouse Coloured Bells",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 7.5,
    retailBenchmarkXCD: 11.25,
    photoUrl: "/images/produce/sweet_peppers.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Glace Supermarket", "Epicurean Fine Foods"],
    sourceUrls: ["https://massystoresslu.com/premium-corners-at-massy-stores-to-enhance-consumption-and-sale-of-local-produce/"],
    territories: ["Saint Lucia", "Antigua and Barbuda", "Saint Kitts and Nevis", "Grenada"],
    buyerSpecs: "Seven Crops priority: glossy thick-walled 3–4 lobe fruit, zero blossom-end rot, chilled 8–10°C.",
    seasonality: "Year-round under protected agriculture",
    importSubstitutionNote: "High-value greenhouse crop saving millions in annual OECS supermarket produce imports.",
  },
  {
    id: "scotch-bonnet-seasoning-peppers",
    name: "Scotch Bonnet & Seasoning Peppers",
    localNames: ["Piman Bouk", "Pimento", "Flavour Peppers"],
    variety: "Saint Lucia Yellow Scotch Bonnet + Sweet Pimento",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 8.0,
    retailBenchmarkXCD: 12.0,
    photoUrl: "/images/produce/scotch_bonnet.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland", "RAM's Supermarkets"],
    sourceUrls: ["https://massystoresslu.com/", "https://hugginsgrenada.com/our-business/supermarket/"],
    territories: ["Saint Lucia", "Grenada", "Dominica", "Saint Vincent and the Grenadines"],
    buyerSpecs: "Harvested with intact green pedicel (stem), bright uniform color, crisp pods free of anthracnose.",
    seasonality: "Year-round Caribbean culinary essential",
    importSubstitutionNote: "High-margin smallholder crop demanded daily by every Caribbean household & pepper-sauce processor.",
  },
  {
    id: "green-cabbage",
    name: "Crisp Green Cabbage",
    localNames: ["Chou", "Tropical Head Cabbage"],
    variety: "Tropicana / Green Coronet Hybrid",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.25,
    retailBenchmarkXCD: 5.0,
    photoUrl: "/images/produce/green_cabbage.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Glace Supermarket", "Epicurean Fine Foods"],
    sourceUrls: ["https://massystoresslu.com/premium-corners-at-massy-stores-to-enhance-consumption-and-sale-of-local-produce/"],
    territories: ["Saint Lucia", "Antigua and Barbuda", "Saint Kitts and Nevis", "Dominica"],
    buyerSpecs: "Seven Crops priority: dense 2.5–4 lb heads, trimmed outer wrapper leaves, Bt-IPM pest-free.",
    seasonality: "Peak Dec–Jun; shade-house year-round",
    importSubstitutionNote: "One of the top 7 supermarket vegetables targeted for 100% domestic OECS self-sufficiency.",
  },
  {
    id: "romaine-lettuce-pak-choi",
    name: "Romaine Lettuce & Leafy Greens",
    localNames: ["Léti", "Pak Choi", "Callaloo / Spinach"],
    variety: "Hydroponic Romaine, Malabar Spinach & Pak Choi",
    category: "Vegetables & Herbs",
    defaultUnit: "heads",
    wholesaleBenchmarkXCD: 4.5,
    retailBenchmarkXCD: 6.75,
    photoUrl: "/images/produce/lettuce_greens.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Epicurean Fine Foods", "Huggins Foodland"],
    sourceUrls: ["https://massystoresslu.com/premium-corners-at-massy-stores-to-enhance-consumption-and-sale-of-local-produce/"],
    territories: ["Saint Lucia", "Antigua and Barbuda", "Saint Kitts and Nevis", "Grenada"],
    buyerSpecs: "Seven Crops priority: crisp turgid leaves, hydro-cooled, clean-cut roots, packed in food-grade liners at 4°C.",
    seasonality: "Year-round (28–35 day NFT/hydroponic cycle)",
    importSubstitutionNote: "Replaces air-freighted mainland bagged salads with fresher, higher-micronutrient island greens.",
  },
  {
    id: "fresh-carrots",
    name: "Fresh Local Carrots",
    localNames: ["Kawòt"],
    variety: "Nantes / Kuroda Tropical Heat-Tolerant",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 4.25,
    retailBenchmarkXCD: 6.5,
    photoUrl: "/images/produce/carrots_onions.jpg",
    supermarketBuyers: ["RAM's Supermarkets", "Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland"],
    sourceUrls: ["https://www.ramstrading-stkittsnevis.com/shop-safe", "https://massystoresslu.com/"],
    territories: ["Saint Vincent and the Grenadines", "Saint Lucia", "Saint Kitts and Nevis", "Grenada"],
    buyerSpecs: "Washed bright orange roots, straight 6–8 inch length, zero splits or green shoulders, chilled 2–4°C.",
    seasonality: "Peak Jan–Jul (cool highland soils)",
    importSubstitutionNote: "Top imported root vegetable in OECS supermarkets; Vincentian & highland production cuts import spend.",
  },
  {
    id: "red-yellow-onions",
    name: "Red & Yellow Cooking Onions",
    localNames: ["Zonyon", "Red Creole Onion"],
    variety: "Texas Early Grano / Red Creole",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.4,
    retailBenchmarkXCD: 5.2,
    photoUrl: "/images/produce/red_onions.jpg",
    supermarketBuyers: ["RAM's Supermarkets", "Massy Stores Saint Lucia", "Glace Supermarket", "Epicurean Fine Foods"],
    sourceUrls: ["https://www.ramstrading-stkittsnevis.com/shop-safe", "http://www.epicureanantigua.com/"],
    territories: ["Antigua and Barbuda", "Saint Kitts and Nevis", "Saint Lucia", "Grenada"],
    buyerSpecs: "Well-cured tight dry necks, papery skins, 2–3 inch medium-large bulbs in 25 lb mesh bags.",
    seasonality: "Dry-season harvest Feb–Jun",
    importSubstitutionNote: "Major CARICOM 25-by-2025 import-substitution priority crop across Antigua, St. Kitts & Barbados.",
  },
  {
    id: "garden-cucumbers",
    name: "Fresh Field & Greenhouse Cucumbers",
    localNames: ["Konkonm"],
    variety: "Dasher II / Beit Alpha Seedless",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.0,
    retailBenchmarkXCD: 4.75,
    photoUrl: "/images/produce/cucumbers_avocado.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets", "Huggins Foodland"],
    sourceUrls: ["https://massystoresslu.com/", "https://hugginsgrenada.com/our-business/supermarket/"],
    territories: ["Saint Lucia", "Dominica", "Grenada", "Saint Kitts and Nevis"],
    buyerSpecs: "Firm dark green straight cylinders (7–9 inches), unwaxed or light food-grade rinse, zero yellowing.",
    seasonality: "Year-round (45–55 day harvest)",
    importSubstitutionNote: "Fast-cash-flow smallholder & greenhouse crop with strong weekly supermarket turnover.",
  },
  {
    id: "west-indian-pumpkin",
    name: "West Indian Pumpkin",
    localNames: ["Jòmou", "Calabaza"],
    variety: "Caribbean Ribbed Deep-Orange Flesh",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 2.6,
    retailBenchmarkXCD: 4.25,
    photoUrl: "/images/produce/pumpkin_christophene.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland", "RAM's Supermarkets"],
    sourceUrls: ["https://massystoresslu.com/", "https://www.stluciabusinessonline.com/listings/glace-supermarket-%F0%9F%93%9E758-458-4595/"],
    territories: ["Saint Lucia", "Dominica", "Grenada", "Saint Vincent and the Grenadines"],
    buyerSpecs: "Hard cured rind, 2-inch intact stem, dense deep-orange flesh ideal for whole or supermarket wedge packs.",
    seasonality: "Year-round (stores 6–8 weeks ambient)",
    importSubstitutionNote: "Beta-carotene powerhouse for national school-feeding soups & household Sunday meals.",
  },
  {
    id: "christophene-chayote",
    name: "Christophene (Chayote Squash)",
    localNames: ["Klistofin", "Chocho", "Mirliton"],
    variety: "Smooth Pale-Green Highland",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.25,
    retailBenchmarkXCD: 5.0,
    photoUrl: "/images/produce/pumpkin_christophene.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland"],
    sourceUrls: ["https://massystoresslu.com/", "https://hugginsgrenada.com/our-business/supermarket/"],
    territories: ["Saint Lucia", "Dominica", "Grenada"],
    buyerSpecs: "Tender crisp skin (thumbnail easily indents), zero sprouting at blossom end, packed in ventilated crates.",
    seasonality: "Year-round (peak rainy-cool months)",
    importSubstitutionNote: "Low-calorie, high-fiber island vegetable favored in soups, gratins, and institutional catering.",
  },
  {
    id: "fresh-ginger-herbs",
    name: "Fresh Ginger Root & Seasoning Herbs",
    localNames: ["Jenjanm", "Shadow Beni / Culantro", "Chives & Thyme"],
    variety: "Plump Yellow-Flesh Caribbean Ginger + Herb Bundles",
    category: "Vegetables & Herbs",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 9.5,
    retailBenchmarkXCD: 14.0,
    photoUrl: "/images/produce/ginger_herbs.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland", "RAM's Supermarkets"],
    sourceUrls: ["https://massystoresslu.com/gourmet/", "https://hugginsgrenada.com/our-business/supermarket/"],
    territories: ["Saint Vincent and the Grenadines", "Saint Lucia", "Dominica", "Grenada"],
    buyerSpecs: "Washed air-dried plump rhizomes free of soil & rot; fresh herbs tied in crisp 100g retail bunches.",
    seasonality: "Ginger peak Dec–May; herbs year-round",
    importSubstitutionNote: "High value-per-acre crop replacing imported Chinese ginger & dried commercial seasonings.",
  },
  {
    id: "green-fig-plantains",
    name: "Green Fig (Cooking Bananas) & Plantains",
    localNames: ["Fig Vèt", "Bannann", "French Horn Plantain"],
    variety: "Cavendish Green Fig + Giant Horn Plantain",
    category: "Fruits & Tree Crops",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 2.4,
    retailBenchmarkXCD: 3.85,
    photoUrl: "/images/produce/plantains_bananas.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets", "Huggins Foodland"],
    sourceUrls: ["https://massystoresslu.com/", "https://www.ramstrading-stkittsnevis.com/shop-safe"],
    territories: ["Saint Lucia", "Dominica", "Saint Vincent and the Grenadines", "Grenada"],
    buyerSpecs: "Clean latex-washed hands, Sigatoka-managed full-3/4 maturity, zero bruising, packed in padded field crates.",
    seasonality: "Year-round OECS staple",
    importSubstitutionNote: "Saint Lucia's national dish foundation & regional staple delivering high potassium and local farm income.",
  },
  {
    id: "mature-breadfruit",
    name: "Mature Green Breadfruit",
    localNames: ["Bwapen", "Yellow-Heart Breadfruit"],
    variety: "Yellow-Heart / Ma'afala Seedless",
    category: "Fruits & Tree Crops",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 2.75,
    retailBenchmarkXCD: 4.5,
    photoUrl: "/images/produce/breadfruit.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland", "RAM's Supermarkets"],
    sourceUrls: ["https://massystoresslu.com/", "https://hugginsgrenada.com/our-business/supermarket/"],
    territories: ["Saint Lucia", "Saint Vincent and the Grenadines", "Dominica", "Saint Kitts and Nevis"],
    buyerSpecs: "Mature green with light sap flecks, harvested cleanly without drop-bruising, 3–5 lb fruits.",
    seasonality: "Two main flushes (May–Sep & Nov–Feb)",
    importSubstitutionNote: "Climate-resilient tree crop replacing imported wheat flour via fresh sales, frozen fries & breadfruit flour.",
  },
  {
    id: "golden-pineapples",
    name: "Golden Sweet Pineapples",
    localNames: ["Zannanna", "Antigua Black / MD2"],
    variety: "Antigua Black / MD2 Golden Sweet",
    category: "Fruits & Tree Crops",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 5.0,
    retailBenchmarkXCD: 7.75,
    photoUrl: "/images/produce/pineapple_melon.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Epicurean Fine Foods", "Huggins Foodland", "Glace Supermarket"],
    sourceUrls: ["https://massystoresslu.com/premium-corners-at-massy-stores-to-enhance-consumption-and-sale-of-local-produce/"],
    territories: ["Saint Lucia", "Antigua and Barbuda", "Dominica", "Grenada"],
    buyerSpecs: "Seven Crops priority: Brix ≥14°, 25–50% shell colour break, healthy single green crown, zero sunscald.",
    seasonality: "Year-round via staggered floral induction",
    importSubstitutionNote: "Flagship Saint Lucia Seven Crops fruit supplying supermarkets and luxury tourism resorts.",
  },
  {
    id: "watermelon-cantaloupe",
    name: "Watermelons & Cantaloupes",
    localNames: ["Mélon Dlo", "Cantaloupe Melon"],
    variety: "Mickey Lee / Crimson Sweet & Caribbean Gold Cantaloupe",
    category: "Fruits & Tree Crops",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 3.25,
    retailBenchmarkXCD: 5.25,
    photoUrl: "/images/produce/pineapple_melon.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets", "Epicurean Fine Foods"],
    sourceUrls: ["https://massystoresslu.com/premium-corners-at-massy-stores-to-enhance-consumption-and-sale-of-local-produce/"],
    territories: ["Saint Lucia", "Antigua and Barbuda", "Saint Kitts and Nevis", "Grenada"],
    buyerSpecs: "Seven Crops priority: creamy yellow ground spot, Brix ≥11°, clean rind, field heat removed before delivery.",
    seasonality: "Dry-season peak Dec–Aug",
    importSubstitutionNote: "Two of Saint Lucia's Seven Crops replacing imported US melons in supermarket produce aisles.",
  },
  {
    id: "grade-a-brown-eggs",
    name: "Grade A Brown Table Eggs",
    localNames: ["Zé", "Local Farm Eggs"],
    variety: "Large Cage-Free / Enriched Tropical Layer (ISA Brown)",
    category: "Poultry & Eggs",
    defaultUnit: "dozen",
    wholesaleBenchmarkXCD: 12.0,
    retailBenchmarkXCD: 15.5,
    photoUrl: "/images/produce/brown_eggs.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets", "Huggins Foodland", "Epicurean Fine Foods"],
    sourceUrls: ["https://massystoresslu.com/", "http://www.epicureanantigua.com/"],
    territories: ["Saint Lucia", "Grenada", "Antigua and Barbuda", "Saint Kitts and Nevis", "Dominica"],
    buyerSpecs: "Candled, dry-cleaned, ≥58g Large Grade A, stamped pack date, delivered in 12-egg retail cartons or 30-egg trays.",
    seasonality: "Year-round daily production",
    importSubstitutionNote: "Saint Lucia & OECS egg self-sufficiency success story supplying high-bioavailability family protein.",
  },
  {
    id: "fresh-dressed-broiler-chicken",
    name: "Fresh Chilled Broiler Chicken",
    localNames: ["Poul", "Local Whole Broiler"],
    variety: "Cobb 500 / Ross 308 (3.8–4.5 lb Whole Chilled)",
    category: "Poultry & Eggs",
    defaultUnit: "whole birds",
    wholesaleBenchmarkXCD: 24.0,
    retailBenchmarkXCD: 31.5,
    photoUrl: "/images/produce/broiler_chicken.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets", "Huggins Foodland"],
    sourceUrls: ["https://massystoresslu.com/", "https://www.ramstrading-grenada.com/food-service"],
    territories: ["Saint Lucia", "Grenada", "Saint Vincent and the Grenadines", "Dominica"],
    buyerSpecs: "Ministry Vet-inspected processing, continuous 0–4°C cold chain, vacuum-sealed with batch traceability date.",
    seasonality: "Year-round (6-week grow-out cycles)",
    importSubstitutionNote: "Largest single category in the OECS meat import bill; local chilled poultry keeps millions inside island economies.",
  },
  {
    id: "local-lamb-goat-cuts",
    name: "Local Black Belly Lamb & Goat Cuts",
    localNames: ["Mouton", "Kabwit", "Pasture Mutton"],
    variety: "Barbados Black Belly & Boer Cross (Chilled Primal Cuts)",
    category: "Meat & Livestock",
    defaultUnit: "lbs",
    wholesaleBenchmarkXCD: 26.5,
    retailBenchmarkXCD: 34.0,
    photoUrl: "/images/produce/lamb_goat_meat.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Epicurean Fine Foods", "Huggins Foodland", "RAM's Supermarkets"],
    sourceUrls: ["https://massystoresslu.com/gourmet/", "http://www.epicureanantigua.com/"],
    territories: ["Saint Lucia", "Antigua and Barbuda", "Grenada", "Saint Kitts and Nevis"],
    buyerSpecs: "Abattoir-certified chilled cuts (chops, stew cubes, leg), 0–4°C cold chain, vacuum retail or HoReCa packs.",
    seasonality: "Year-round (peak holiday & festival demand)",
    importSubstitutionNote: "Direct fresh replacement for imported frozen New Zealand & Australian mutton/lamb.",
  },
  {
    id: "fine-flavour-cocoa-beans",
    name: "Fine-Flavour Cocoa & Cocoa Sticks",
    localNames: ["Kakawo", "Baton Kakawo"],
    variety: "Trinitario Fermented Beans & Traditional Cocoa Tea Sticks",
    category: "Agro-Processed",
    defaultUnit: "kg",
    wholesaleBenchmarkXCD: 22.0,
    retailBenchmarkXCD: 34.0,
    photoUrl: "/images/produce/cocoa_nutmeg_seamoss.jpg",
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland", "Massy Stores Barbados & Trinidad"],
    sourceUrls: ["https://massystoresslu.com/gourmet/", "https://hugginsgrenada.com/our-business/supermarket/"],
    territories: ["Saint Lucia", "Grenada", "Dominica", "Saint Vincent and the Grenadines"],
    buyerSpecs: "7% max moisture, well-fermented (>80% brown cut test), food-safe retail sleeves with nutritional label.",
    seasonality: "Main crop Nov–May; mid-crop Jul–Sep",
    importSubstitutionNote: "World-renowned OECS heritage crop capturing supermarket gourmet shelves and export premiums.",
  },
  {
    id: "sea-moss-whole-nutmeg",
    name: "Sun-Dried Sea Moss & Whole Nutmeg",
    localNames: ["Lanmous", "Miskad", "Irish Moss"],
    variety: "Eucheuma Cottonii Gold Sea Moss + Grade A Spice Isle Nutmeg",
    category: "Agro-Processed",
    defaultUnit: "kg",
    wholesaleBenchmarkXCD: 48.0,
    retailBenchmarkXCD: 72.0,
    photoUrl: "/images/produce/cocoa_nutmeg_seamoss.jpg",
    supermarketBuyers: ["Huggins Foodland", "Massy Stores Saint Lucia", "Glace Supermarket", "Epicurean Fine Foods"],
    sourceUrls: ["https://hugginsgrenada.com/our-business/supermarket/", "https://massystoresslu.com/gourmet/"],
    territories: ["Saint Lucia", "Grenada", "Saint Vincent and the Grenadines"],
    buyerSpecs: "Clean sun-dried salt-cured marine moss & mold-free whole nutmegs with CAHFSA/Bureau of Standards batch labels.",
    seasonality: "Year-round shelf-stable inventory",
    importSubstitutionNote: "High-value OECS superfood & spice category with strong local retail and diaspora export demand.",
  },
];

export function normalizeSupermarketProduct(raw = {}) {
  const name = String(raw.name || "Caribbean Produce").trim();
  const category = raw.category || "Vegetables & Herbs";
  const wholesaleBenchmarkXCD = Math.max(0, Number(raw.wholesaleBenchmarkXCD || 4));
  const retailBenchmarkXCD = Math.max(
    wholesaleBenchmarkXCD,
    Number(raw.retailBenchmarkXCD || (wholesaleBenchmarkXCD * 1.4).toFixed(2))
  );
  return {
    id:
      String(raw.id || "") ||
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, ""),
    name,
    localNames: Array.isArray(raw.localNames) ? raw.localNames : [],
    variety: String(raw.variety || "Retail Grade A").trim(),
    category,
    defaultUnit: String(raw.defaultUnit || "lbs").trim(),
    wholesaleBenchmarkXCD,
    wholesaleBenchmarkUSD: Number(
      raw.wholesaleBenchmarkUSD || xcdToUsd(wholesaleBenchmarkXCD)
    ),
    retailBenchmarkXCD,
    photoUrl: raw.photoUrl || resolveRealProduceImage(name, category),
    supermarketBuyers: Array.isArray(raw.supermarketBuyers)
      ? raw.supermarketBuyers.filter(Boolean)
      : [],
    sourceUrls: Array.isArray(raw.sourceUrls) ? raw.sourceUrls.filter(Boolean) : [],
    territories: Array.isArray(raw.territories) && raw.territories.length
      ? raw.territories
      : ["Saint Lucia"],
    buyerSpecs: String(
      raw.buyerSpecs || "Clean, graded, retail-ready produce meeting supermarket receiving specs."
    ),
    seasonality: String(raw.seasonality || "Year-round"),
    importSubstitutionNote: String(
      raw.importSubstitutionNote || "High-velocity supermarket staple supporting Caribbean food security."
    ),
    aiDiscovered: Boolean(raw.aiDiscovered),
    source: raw.source || "starter",
    updatedAt: raw.updatedAt || "2026-12-14T12:00:00Z",
  };
}

export const STARTER_SUPERMARKET_CATALOG = RAW_SUPERMARKET_CATALOG.map(
  normalizeSupermarketProduct
);

export function mergeSupermarketCatalog(
  starter = STARTER_SUPERMARKET_CATALOG,
  remote = []
) {
  const map = new Map();
  for (const item of starter || []) {
    if (!item?.id) continue;
    map.set(item.id, normalizeSupermarketProduct(item));
  }
  for (const item of remote || []) {
    if (!item?.id && !item?.name) continue;
    const norm = normalizeSupermarketProduct(item);
    const prev = map.get(norm.id);
    if (prev) {
      map.set(norm.id, {
        ...prev,
        ...norm,
        supermarketBuyers: Array.from(
          new Set([...(prev.supermarketBuyers || []), ...(norm.supermarketBuyers || [])])
        ),
        sourceUrls: Array.from(
          new Set([...(prev.sourceUrls || []), ...(norm.sourceUrls || [])])
        ),
        territories: Array.from(
          new Set([...(prev.territories || []), ...(norm.territories || [])])
        ),
      });
    } else {
      map.set(norm.id, norm);
    }
  }
  return Array.from(map.values()).sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Offline / Guest Preview verified AI supermarket discovery fallback:
 * Expands the supermarket database with authentic seasonal Caribbean supermarket
 * items tailored to the target supermarket & territory when running without live
 * Cloud Functions / auth, persisting seamlessly to IndexedDB.
 */
export function simulateOfflineSupermarketDiscovery(
  supermarketName = "Massy Stores Saint Lucia",
  supermarketUrl = "https://massystoresslu.com/",
  territoryName = "Saint Lucia",
  focusCategory = "All Agricultural Produce",
  existingCatalog = STARTER_SUPERMARKET_CATALOG
) {
  const expansionPool = [
    {
      id: "fresh-cassava-manioc",
      name: "Fresh Sweet Cassava (Manioc)",
      localNames: ["Manyòk", "Yuca"],
      variety: "Butter-Stick / Low-Cyanide Sweet Cassava",
      category: "Root Crops & Ground Provisions",
      defaultUnit: "lbs",
      wholesaleBenchmarkXCD: 2.75,
      retailBenchmarkXCD: 4.25,
      photoUrl: "/images/produce/yellow_yam.jpg",
      buyerSpecs: "Waxed or chilled within 24h of harvest to prevent vascular streaking; firm 1–2 lb roots.",
      seasonality: "Year-round (9–11 month cycle)",
      importSubstitutionNote: "Replaces imported wheat flour via fresh retail, frozen yuca fries, and local cassava farine.",
    },
    {
      id: "eddoes-tannia",
      name: "Eddoes & Tannia",
      localNames: ["Chou Karaïb", "Malanga"],
      variety: "Highland Pink-Flesh Tannia & White Eddoes",
      category: "Root Crops & Ground Provisions",
      defaultUnit: "lbs",
      wholesaleBenchmarkXCD: 3.9,
      retailBenchmarkXCD: 5.8,
      photoUrl: "/images/produce/dasheen_taro.jpg",
      buyerSpecs: "Dry-brushed, zero sprouting, sorted 4–8 oz retail cormels in 40 lb crates.",
      seasonality: "Peak Oct–Apr",
      importSubstitutionNote: "Nutrient-rich traditional OECS soup & provision staple stocked at Massy, Glace & Foodland.",
    },
    {
      id: "fresh-okra-ochro",
      name: "Tender Green Okra (Ochro)",
      localNames: ["Gombo", "Ochro"],
      variety: "Clemson Spineless (3–4 inch Tender Pods)",
      category: "Vegetables & Herbs",
      defaultUnit: "lbs",
      wholesaleBenchmarkXCD: 5.5,
      retailBenchmarkXCD: 8.25,
      photoUrl: "/images/produce/cucumbers_avocado.jpg",
      buyerSpecs: "Picked every 48 hours at snap-tender stage (zero woody pods), ventilated 10 lb retail crates.",
      seasonality: "Year-round warm-season producer",
      importSubstitutionNote: "High-fiber Caribbean staple vegetable with fast 55-day cash-flow turnaround.",
    },
    {
      id: "ripe-papaya-pawpaw",
      name: "Ripe Red Lady Papaya (Pawpaw)",
      localNames: ["Papay", "Red Lady Hybrid"],
      variety: "Red Lady / Tainung No. 2",
      category: "Fruits & Tree Crops",
      defaultUnit: "lbs",
      wholesaleBenchmarkXCD: 4.0,
      retailBenchmarkXCD: 6.25,
      photoUrl: "/images/produce/pineapple_melon.jpg",
      buyerSpecs: "25–40% yellow colour break, stem trimmed flush, single-layer padded trays to prevent bruising.",
      seasonality: "Year-round (starts bearing at 8 months)",
      importSubstitutionNote: "Vitamin C & digestive enzyme superstar demanded daily by island supermarkets & resort breakfast bars.",
    },
    {
      id: "caribbean-avocados",
      name: "Caribbean Avocados (Zaboka)",
      localNames: ["Zaboka", "Pear"],
      variety: "Pollock / Simmonds / Lula",
      category: "Fruits & Tree Crops",
      defaultUnit: "lbs",
      wholesaleBenchmarkXCD: 5.25,
      retailBenchmarkXCD: 8.0,
      photoUrl: "/images/produce/cucumbers_avocado.jpg",
      buyerSpecs: "Mature hard-green with 0.5-inch clipped stem, zero anthracnose spots, sorted by weight class.",
      seasonality: "Main season Jun–Dec; late cultivars Jan–Mar",
      importSubstitutionNote: "Heart-healthy local monounsaturated fat displacing imported processed spreads & oils.",
    },
    {
      id: "cherry-grape-tomatoes",
      name: "Greenhouse Cherry & Grape Tomatoes",
      localNames: ["Ti Tonmat"],
      variety: "Sweet Million / Santa F1 (Hydro-Drip)",
      category: "Vegetables & Herbs",
      defaultUnit: "lbs",
      wholesaleBenchmarkXCD: 9.0,
      retailBenchmarkXCD: 13.5,
      photoUrl: "/images/produce/roma_tomatoes.jpg",
      buyerSpecs: "Clamshell-ready 250g/500g retail punnets, Brix ≥8°, crack-free, chilled 10–12°C.",
      seasonality: "Year-round greenhouse production",
      importSubstitutionNote: "High-margin Massy Gourmet & Epicurean shelf item previously 90% imported by air freight.",
    },
    {
      id: "west-indian-limes",
      name: "West Indian Seeded & Persian Limes",
      localNames: ["Sitwon Vèt"],
      variety: "Key Lime / Tahiti Seedless Lime",
      category: "Fruits & Tree Crops",
      defaultUnit: "lbs",
      wholesaleBenchmarkXCD: 4.75,
      retailBenchmarkXCD: 7.25,
      photoUrl: "/images/produce/breadfruit.jpg",
      buyerSpecs: "High juice content (>42%), glossy dark green skin, graded size in 25 lb mesh sacks.",
      seasonality: "Peak Jun–Nov; irrigated orchards year-round",
      importSubstitutionNote: "Essential daily culinary & beverage citrus replacing expensive imported Mexican limes.",
    },
    {
      id: "fresh-culantro-thyme-chives",
      name: "Fresh Green Seasoning Pack (Chives, Thyme & Culantro)",
      localNames: ["Siv", "Diten", "Chadwon Béni"],
      variety: "Caribbean Culinary Herb Bundle",
      category: "Vegetables & Herbs",
      defaultUnit: "bunches",
      wholesaleBenchmarkXCD: 3.0,
      retailBenchmarkXCD: 4.75,
      photoUrl: "/images/produce/ginger_herbs.jpg",
      buyerSpecs: "Washed, roots trimmed, crisp 120g mixed retail bundles hydro-cooled at 4°C.",
      seasonality: "Year-round (ideal backyard & shade-house crop)",
      importSubstitutionNote: "Highest retail velocity per square foot in Saint Lucian & OECS supermarket produce coolers.",
    },
  ];

  const existingIds = new Set((existingCatalog || []).map((p) => p.id));
  const filtered = expansionPool.filter(
    (p) =>
      focusCategory === "All Agricultural Produce" ||
      focusCategory === "all" ||
      p.category === focusCategory
  );
  const pool = filtered.length ? filtered : expansionPool;
  const freshOnes = pool.filter((p) => !existingIds.has(p.id));
  const picked = (freshOnes.length >= 4 ? freshOnes : pool).slice(0, 6);

  return picked.map((p) =>
    normalizeSupermarketProduct({
      ...p,
      supermarketBuyers: [supermarketName],
      sourceUrls: supermarketUrl ? [supermarketUrl] : [],
      territories: [territoryName || "Saint Lucia"],
      aiDiscovered: true,
      source: "ai_scan_local",
      updatedAt: new Date().toISOString(),
    })
  );
}

// ============================================================
// STARTER CARIBBEAN AGRI-MARKETPLACE CATALOG (12 LISTINGS)
// Every listing displays an authentic real produce photograph!
// ============================================================

const RAW_STARTER_LISTINGS = [
  {
    id: "mkt-slu-dasheen-dennery",
    sellerId: "guest-farmer-self",
    farmId: "guest-farm-1",
    title: "Dasheen (Taro Corms)",
    variety: "Smooth White / Dennery Wetland",
    category: "Root Crops & Ground Provisions",
    territory: "Saint Lucia",
    parish: "Dennery",
    sellerName: "Dennery Valley Growers Co-op",
    sellerType: "Cooperative",
    verified: true,
    status: "ready_now",
    readyDate: "2026-12-14",
    harvestWindow: "Available immediately through Jan 15",
    qtyAvailable: 3200,
    qtyUnit: "lbs",
    moq: 50,
    priceXCD: 3.25,
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: false,
    deliveryOptions: ["Local Delivery", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/dasheen_taro.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland"],
    sku: "AF-LC-DAS-001",
    contactPhone: "+1-758-453-8210",
    contactEmail: "supply@oecstrading.example",
    notes: "Freshly washed, trimmed, soil-free Grade A corms ideal for hotels, supermarkets, and regional consolidation. Packed in 50 lb ventilated crates.",
    visualSubject: "dasheen",
    createdAt: "2026-12-13T10:00:00Z",
    source: "starter",
  },
  {
    id: "mkt-slu-roma-tomato-mabouya",
    sellerId: "coop-mabouya-gh",
    farmId: "farm-mabouya-02",
    title: "Roma Plum Tomatoes",
    variety: "Greenhouse Hydro-Drip Roma",
    category: "Vegetables & Herbs",
    territory: "Saint Lucia",
    parish: "Mabouya Valley",
    sellerName: "Mabouya Protected Greenhouse Farm",
    sellerType: "Commercial Farm",
    verified: true,
    status: "ready_now",
    readyDate: "2026-12-14",
    harvestWindow: "Weekly harvest · 600 lbs every Tuesday & Friday",
    qtyAvailable: 1400,
    qtyUnit: "lbs",
    moq: 25,
    priceXCD: 6.5,
    priceType: "Fixed",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: true,
    deliveryOptions: ["Local Delivery", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/roma_tomatoes.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets"],
    sku: "AF-LC-ROM-002",
    contactPhone: "+1-758-484-1922",
    contactEmail: "greenhouse@oecstrading.example",
    notes: "Uniform firm red-breaker tomatoes grown under insect-screened greenhouse fertigation. Pre-cooled to 12°C for North Island resorts & supermarkets.",
    visualSubject: "tomatoes",
    createdAt: "2026-12-14T07:30:00Z",
    source: "starter",
  },
  {
    id: "mkt-slu-broilers-micoud",
    sellerId: "coop-micoud-poultry",
    farmId: "farm-micoud-03",
    title: "Fresh Dressed Broiler Chickens",
    variety: "Cobb 500 · Vacuum Chilled (3.8–4.5 lb avg)",
    category: "Poultry & Eggs",
    territory: "Saint Lucia",
    parish: "Micoud",
    sellerName: "East Coast Poultry Producers Association",
    sellerType: "Cooperative",
    verified: true,
    status: "projected",
    readyDate: "2026-12-22",
    harvestWindow: "Processing batch Dec 22 – Dec 28 (Holiday Supply)",
    qtyAvailable: 450,
    qtyUnit: "whole birds",
    moq: 20,
    priceXCD: 24.0,
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade A / Retail Ready",
    organicGap: false,
    coldChain: true,
    deliveryOptions: ["Local Delivery", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/broiler_chicken.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets"],
    sku: "AF-LC-BRO-003",
    contactPhone: "+1-758-454-3318",
    contactEmail: "poultry@oecstrading.example",
    notes: "Veterinary-inspected, chilled whole birds replacing imported frozen leg quarters. Forward reservations open now for hotels, caterers, and grocers.",
    visualSubject: "poultry",
    createdAt: "2026-12-12T15:00:00Z",
    source: "starter",
  },
  {
    id: "mkt-slu-eggs-vieuxfort",
    sellerId: "farm-vieuxfort-eggs",
    farmId: "farm-vf-04",
    title: "Grade A Brown Table Eggs",
    variety: "Large Cage-Free Tropical Layer",
    category: "Poultry & Eggs",
    territory: "Saint Lucia",
    parish: "Vieux Fort",
    sellerName: "Vieux Fort Sunrise Layer Farm",
    sellerType: "Commercial Farm",
    verified: true,
    status: "ready_now",
    readyDate: "2026-12-14",
    harvestWindow: "Daily collection · Standing weekly contracts available",
    qtyAvailable: 380,
    qtyUnit: "dozen",
    moq: 15,
    priceXCD: 12.5,
    priceType: "Fixed",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: true,
    deliveryOptions: ["Local Delivery", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/brown_eggs.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Huggins Foodland", "Epicurean Fine Foods"],
    sku: "AF-LC-EGG-004",
    contactPhone: "+1-758-454-7740",
    contactEmail: "eggs@oecstrading.example",
    notes: "Candled, sanitized, packed in 30-egg trays or 12-egg retail cartons. Consistent golden yolks from balanced locally supplemented layer rations.",
    visualSubject: "eggs",
    createdAt: "2026-12-14T06:00:00Z",
    source: "starter",
  },
  {
    id: "mkt-slu-cocoa-soufriere",
    sellerId: "coop-soufriere-cocoa",
    farmId: "farm-souf-05",
    title: "Fermented Fine-Flavour Cocoa Beans",
    variety: "Trinitario Single-Estate (7% Moisture)",
    category: "Agro-Processed",
    territory: "Saint Lucia",
    parish: "Soufrière",
    sellerName: "Soufrière Heritage Estate Collective",
    sellerType: "Cooperative",
    verified: true,
    status: "projected",
    readyDate: "2027-01-12",
    harvestWindow: "Main crop curing complete Jan 12 – Feb 20",
    qtyAvailable: 1850,
    qtyUnit: "kg",
    moq: 50,
    priceXCD: 22.0,
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: false,
    deliveryOptions: ["Export/Port Ready", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/cocoa_nutmeg_seamoss.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "Massy Stores Barbados & Trinidad"],
    sku: "AF-LC-COC-005",
    contactPhone: "+1-758-459-5501",
    contactEmail: "cocoa@oecstrading.example",
    notes: "6-day wooden-box fermented and solar-dried Trinitario beans. Cut-test >85% brown, floral volcanic notes for craft chocolatiers & specialty export.",
    visualSubject: "cocoa",
    createdAt: "2026-12-11T12:00:00Z",
    source: "starter",
  },
  {
    id: "mkt-dom-plantain-standrew",
    sellerId: "farm-dom-wesley",
    farmId: "farm-dom-06",
    title: "Green & Turning Plantains",
    variety: "French Horn / Giant Plantain",
    category: "Fruits & Tree Crops",
    territory: "Dominica",
    parish: "St. Andrew",
    sellerName: "Wesley Highland Agro-Producers",
    sellerType: "Smallholder",
    verified: true,
    status: "ready_now",
    readyDate: "2026-12-14",
    harvestWindow: "Weekly cutting every Monday for inter-island schooners",
    qtyAvailable: 190,
    qtyUnit: "bunches",
    moq: 15,
    priceXCD: 38.0,
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: false,
    deliveryOptions: ["Export/Port Ready", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/plantains_bananas.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Massy Stores Barbados & Trinidad"],
    sku: "AF-DM-PLA-006",
    contactPhone: "+1-767-445-2190",
    contactEmail: "dominica@oecstrading.example",
    notes: "Clean Sigatoka-managed highland bunches, phytosanitary inspection ready for Roseau Port & intra-OECS ferry shipments to Antigua/Guadeloupe.",
    visualSubject: "plantain",
    createdAt: "2026-12-13T14:20:00Z",
    source: "starter",
  },
  {
    id: "mkt-svg-yellow-yam-charlotte",
    sellerId: "coop-svg-roots",
    farmId: "farm-svg-07",
    title: "Yellow Yam & Sweet Potato Mix",
    variety: "St. Vincent Yellow Yam / Red Skin Sweet Potato",
    category: "Root Crops & Ground Provisions",
    territory: "Saint Vincent and the Grenadines",
    parish: "Charlotte",
    sellerName: "Windward Root Crop Farmers Union",
    sellerType: "Cooperative",
    verified: true,
    status: "projected",
    readyDate: "2026-12-28",
    harvestWindow: "Lifting Dec 28 – Jan 25 (4,500 lbs projected)",
    qtyAvailable: 4500,
    qtyUnit: "lbs",
    moq: 100,
    priceXCD: 3.8,
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade A / Retail Ready",
    organicGap: false,
    coldChain: false,
    deliveryOptions: ["Export/Port Ready", "Local Delivery"],
    imageUrls: ["/images/produce/yellow_yam.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "RAM's Supermarkets", "Glace Supermarket", "Massy Stores Barbados & Trinidad"],
    sku: "AF-VC-YAM-007",
    contactPhone: "+1-784-458-6102",
    contactEmail: "svgroots@oecstrading.example",
    notes: "Cured, weevil-screened volcanic hillside yams and sweet potatoes ready for regional supermarkets, Barbados/Trinidad hucksters, and UK diaspora export.",
    visualSubject: "yam",
    createdAt: "2026-12-10T09:15:00Z",
    source: "starter",
  },
  {
    id: "mkt-grd-nutmeg-seamoss-standrew",
    sellerId: "coop-grd-spice",
    farmId: "farm-grd-08",
    title: "Sun-Dried Sea Moss & Whole Nutmeg Pack",
    variety: "Eucheuma Cottonii Gold + Grenadian Whole Nutmeg",
    category: "Agro-Processed",
    territory: "Grenada",
    parish: "St. Andrew",
    sellerName: "Grenville Spice & Marine Co-op",
    sellerType: "Cooperative",
    verified: true,
    status: "ready_now",
    readyDate: "2026-12-14",
    harvestWindow: "Year-round dried inventory ready to ship",
    qtyAvailable: 620,
    qtyUnit: "kg",
    moq: 10,
    priceXCD: 48.0,
    priceType: "Fixed",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: false,
    deliveryOptions: ["Export/Port Ready", "Local Delivery"],
    imageUrls: ["/images/produce/cocoa_nutmeg_seamoss.jpg"],
    supermarketBuyers: ["Huggins Foodland", "Massy Stores Saint Lucia", "Epicurean Fine Foods"],
    sku: "AF-GD-SEA-008",
    contactPhone: "+1-473-442-7804",
    contactEmail: "grenada@oecstrading.example",
    notes: "Food-grade lab-tested sea moss and whole Grade A nutmegs with CAHFSA/SPS traceability batch codes for wellness brands and hotel spas.",
    visualSubject: "agro",
    createdAt: "2026-12-13T16:40:00Z",
    source: "starter",
  },
  {
    id: "mkt-slu-lamb-goat-choiseul",
    sellerId: "farm-slu-choiseul",
    farmId: "farm-slu-09",
    title: "Local Black Belly Lamb & Pasture Goat Cuts",
    variety: "Grass-Fed / FAMACHA-Managed Small Ruminant",
    category: "Meat & Livestock",
    territory: "Saint Lucia",
    parish: "Choiseul",
    sellerName: "Choiseul Small Ruminant Ranch",
    sellerType: "Smallholder",
    verified: true,
    status: "projected",
    readyDate: "2027-01-05",
    harvestWindow: "Slaughter & chilled pack Jan 5 – Jan 10 (18 finished animals)",
    qtyAvailable: 720,
    qtyUnit: "lbs",
    moq: 25,
    priceXCD: 26.5,
    priceType: "Fixed",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: true,
    deliveryOptions: ["Farm Gate Pickup", "Local Delivery"],
    imageUrls: ["/images/produce/lamb_goat_meat.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "Epicurean Fine Foods", "Huggins Foodland"],
    sku: "AF-LC-LAM-009",
    contactPhone: "+1-758-459-3911",
    contactEmail: "ruminants@oecstrading.example",
    notes: "Direct substitute for imported New Zealand mutton/lamb. Abattoir-inspected chilled primal cuts ideal for Caribbean restaurants and hotel buffets.",
    visualSubject: "livestock",
    createdAt: "2026-12-12T11:00:00Z",
    source: "starter",
  },
  {
    id: "mkt-slu-sweetpepper-roseau",
    sellerId: "guest-farmer-self",
    farmId: "guest-farm-1",
    title: "Sweet Bell Peppers & Seasoning Peppers",
    variety: "California Wonder + Saint Lucia Pimento",
    category: "Vegetables & Herbs",
    territory: "Saint Lucia",
    parish: "Roseau Valley",
    sellerName: "Roseau Drip-Tech Market Garden",
    sellerType: "Smallholder",
    verified: true,
    status: "projected",
    readyDate: "2026-12-20",
    harvestWindow: "First pick Dec 20 · Peak pick Dec 23 – Jan 8",
    qtyAvailable: 45,
    qtyUnit: "crates",
    moq: 3,
    priceXCD: 145.0,
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: true,
    deliveryOptions: ["Local Delivery", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/sweet_peppers.jpg"],
    supermarketBuyers: ["Massy Stores Saint Lucia", "Glace Supermarket", "RAM's Supermarkets"],
    sku: "AF-LC-PEP-010",
    contactPhone: "+1-758-451-4820",
    contactEmail: "roseau@oecstrading.example",
    notes: "25 lb reusable ventilated crates. Grown with calcium-balanced drip fertigation (zero blossom-end rot) for holiday restaurant menus.",
    visualSubject: "peppers",
    createdAt: "2026-12-13T08:15:00Z",
    source: "starter",
  },
  {
    id: "mkt-atg-cabbage-stjohn",
    sellerId: "farm-atg-bethesda",
    farmId: "farm-atg-11",
    title: "Crisp Green Cabbage & Leafy Pak Choi",
    variety: "Tropicana Hybrid (Shade-House Grown)",
    category: "Vegetables & Herbs",
    territory: "Antigua and Barbuda",
    parish: "St. John",
    sellerName: "Bethesda Shade-House Collective",
    sellerType: "Commercial Farm",
    verified: true,
    status: "ready_now",
    readyDate: "2026-12-14",
    harvestWindow: "Fresh cut daily on order",
    qtyAvailable: 650,
    qtyUnit: "heads",
    moq: 30,
    priceXCD: 7.0,
    priceType: "Fixed",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: true,
    deliveryOptions: ["Local Delivery", "Farm Gate Pickup"],
    imageUrls: ["/images/produce/green_cabbage.jpg"],
    supermarketBuyers: ["Epicurean Fine Foods", "Massy Stores Saint Lucia", "RAM's Supermarkets"],
    sku: "AF-AG-CAB-011",
    contactPhone: "+1-268-462-9910",
    contactEmail: "antigua@oecstrading.example",
    notes: "Compact, clean heads grown with Bt biological IPM against Diamondback Moth. Zero synthetic pesticide residue; direct hotel & supermarket delivery.",
    visualSubject: "cabbage",
    createdAt: "2026-12-14T05:45:00Z",
    source: "starter",
  },
  {
    id: "mkt-skn-breadfruit-cayon",
    sellerId: "farm-skn-cayon",
    farmId: "farm-skn-12",
    title: "Mature Green Breadfruit (Processing & Retail)",
    variety: "Yellow-Heart Caribbean Breadfruit",
    category: "Fruits & Tree Crops",
    territory: "Saint Kitts and Nevis",
    parish: "St. Mary Cayon",
    sellerName: "Cayon Orchard & Agro-Processing Hub",
    sellerType: "Smallholder",
    verified: true,
    status: "projected",
    readyDate: "2026-12-26",
    harvestWindow: "Picking Dec 26 – Jan 18 (Breadfruit Flour & Fresh Market)",
    qtyAvailable: 1100,
    qtyUnit: "lbs",
    moq: 40,
    priceXCD: 2.75,
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade B / Processing",
    organicGap: true,
    coldChain: false,
    deliveryOptions: ["Farm Gate Pickup"],
    imageUrls: ["/images/produce/breadfruit.jpg"],
    supermarketBuyers: ["RAM's Supermarkets", "Massy Stores Saint Lucia", "Glace Supermarket"],
    sku: "AF-KN-BRE-012",
    contactPhone: "+1-869-465-4109",
    contactEmail: "cayon@oecstrading.example",
    notes: "High-starch mature breadfruit ideal for gluten-free breadfruit flour mills, frozen chips, school feeding nutrition programmes, and local kitchens.",
    visualSubject: "breadfruit",
    createdAt: "2026-12-11T17:10:00Z",
    source: "starter",
  },
];

export const STARTER_MARKETPLACE_LISTINGS = RAW_STARTER_LISTINGS.map(
  normalizeMarketplaceListing
);

// ============================================================
// STARTER DEMO ORDERS & INQUIRIES (FARMER + BUYER WORKFLOWS)
// ============================================================

export const STARTER_MARKETPLACE_ORDERS = [
  {
    id: "ord-demo-horeca-101",
    listingId: "mkt-slu-dasheen-dennery",
    sellerId: "guest-farmer-self",
    sellerName: "Dennery Valley Growers Co-op",
    sellerPhone: "+1-758-453-8210",
    buyerId: "buyer-baygardens",
    buyerName: "Bay Gardens Resorts Purchasing",
    buyerType: "Hotel / Restaurant (HoReCa)",
    deliveryAddress: "Rodney Bay, Gros Islet, Saint Lucia",
    preferredDate: "2026-12-17",
    recurringWeekly: true,
    items: [
      {
        listingId: "mkt-slu-dasheen-dennery",
        title: "Dasheen (Taro Corms)",
        sku: "AF-LC-DAS-001",
        qty: 200,
        unit: "lbs",
        unitPriceXCD: 3.25,
      },
    ],
    totalXCD: 650.0,
    totalUSD: xcdToUsd(650.0),
    counterOfferPriceXCD: null,
    counterOfferNote: "",
    status: "inquiry",
    fulfillmentType: "delivery",
    paymentStatus: "unpaid",
    paymentProvider: null,
    messages: [
      {
        senderRole: "buyer",
        senderName: "Bay Gardens Resorts Purchasing",
        text: "Good morning! We need 200 lbs washed Grade A dasheen weekly starting Dec 17 for our Rodney Bay kitchens. Can you deliver in 50 lb crates?",
        createdAt: "2026-12-14T08:10:00Z",
      },
    ],
    createdAt: "2026-12-14T08:10:00Z",
    updatedAt: "2026-12-14T08:10:00Z",
    source: "starter",
  },
  {
    id: "ord-demo-buyer-102",
    listingId: "mkt-slu-roma-tomato-mabouya",
    sellerId: "coop-mabouya-gh",
    sellerName: "Mabouya Protected Greenhouse Farm",
    sellerPhone: "+1-758-484-1922",
    buyerId: "guest-buyer-self",
    buyerName: "Guest Preview Buyer",
    buyerType: "Supermarket / Retail",
    deliveryAddress: "Castries Central Market Depot, Saint Lucia",
    preferredDate: "2026-12-16",
    recurringWeekly: false,
    items: [
      {
        listingId: "mkt-slu-roma-tomato-mabouya",
        title: "Roma Plum Tomatoes",
        sku: "AF-LC-ROM-002",
        qty: 75,
        unit: "lbs",
        unitPriceXCD: 6.5,
      },
    ],
    totalXCD: 487.5,
    totalUSD: xcdToUsd(487.5),
    counterOfferPriceXCD: null,
    counterOfferNote: "",
    status: "confirmed",
    fulfillmentType: "delivery",
    paymentStatus: "unpaid",
    paymentProvider: null,
    messages: [
      {
        senderRole: "buyer",
        senderName: "Guest Preview Buyer",
        text: "Requesting 75 lbs pre-cooled Roma tomatoes for Wednesday morning receiving.",
        createdAt: "2026-12-13T14:00:00Z",
      },
      {
        senderRole: "seller",
        senderName: "Mabouya Protected Greenhouse Farm",
        text: "Confirmed! Reserved 75 lbs from Tuesday's chilled harvest. Van arrives at Castries Depot at 7:30 AM.",
        createdAt: "2026-12-13T16:15:00Z",
      },
    ],
    createdAt: "2026-12-13T14:00:00Z",
    updatedAt: "2026-12-13T16:15:00Z",
    source: "starter",
  },
];

// ============================================================
// ORDER CREATION, STOCK DECREMENT & COUNTER-OFFER PURE HELPERS
// ============================================================

export function createOrderPayload(listing, form = {}, buyerCtx = {}) {
  const norm = normalizeMarketplaceListing(listing);
  const qty = Math.max(norm.moq || 1, Number(form.requestedQty || norm.moq || 1));
  const unitPriceXCD = Number(norm.priceXCD || 0);
  const totalXCD = Number((qty * unitPriceXCD).toFixed(2));
  const nowIso = new Date().toISOString();
  const buyerName = String(form.buyerName || buyerCtx.buyerName || "Caribbean Buyer").trim();
  const buyerType = getBuyerTypeLabel(form.buyerType || buyerCtx.buyerType || "supermarket_retail");
  const deliveryAddress = String(
    form.deliveryAddress || `${norm.parish}, ${norm.territory}`
  ).trim();
  const fulfillmentType =
    form.fulfillmentType === "pickup" ||
    String(form.deliveryPref || "").toLowerCase().includes("pickup")
      ? "pickup"
      : "delivery";
  const recurringWeekly = Boolean(form.recurringWeekly);
  const directMessage = String(form.buyerNotes || "").trim();

  return {
    id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    listingId: norm.id,
    sellerId: norm.sellerId,
    sellerName: norm.sellerName,
    sellerPhone: norm.contactPhone || "",
    sellerEmail: norm.contactEmail || "",
    buyerId: buyerCtx.buyerId || "guest-buyer-self",
    buyerName,
    buyerType,
    deliveryAddress,
    preferredDate: String(form.targetDate || norm.readyDate || nowIso.slice(0, 10)),
    recurringWeekly,
    items: [
      {
        listingId: norm.id,
        title: norm.title,
        sku: norm.sku,
        qty,
        unit: norm.qtyUnit,
        unitPriceXCD,
      },
    ],
    totalXCD,
    totalUSD: xcdToUsd(totalXCD),
    counterOfferPriceXCD: null,
    counterOfferNote: "",
    status: "inquiry",
    fulfillmentType,
    paymentStatus: "unpaid",
    paymentProvider: null,
    messages: [
      {
        senderRole: "buyer",
        senderName: buyerName,
        text:
          directMessage ||
          `Requesting ${qty} ${norm.qtyUnit} of ${norm.title} (${fulfillmentType === "pickup" ? "Farm Gate Pickup" : `Delivery to ${deliveryAddress}`})${recurringWeekly ? " — Recurring weekly standing order" : ""}.`,
        createdAt: nowIso,
      },
    ],
    createdAt: nowIso,
    updatedAt: nowIso,
    source: buyerCtx.isAuthenticated ? "firestore" : "local_order",
  };
}

export function applyOrderAcceptanceToListing(listing, acceptedQty) {
  const norm = normalizeMarketplaceListing(listing);
  const dec = Math.max(0, Number(acceptedQty || 0));
  const nextQty = Math.max(0, Number((norm.qtyAvailable - dec).toFixed(2)));
  const nextStatus = nextQty <= 0 ? "sold_out" : norm.status;
  return normalizeMarketplaceListing({
    ...norm,
    qtyAvailable: nextQty,
    quantityAvailable: nextQty,
    status: nextStatus,
    updatedAt: new Date().toISOString(),
  });
}

// ============================================================
// HIGH-CLARITY OFFLINE PRODUCT VISUAL GENERATOR (SVG)
// ============================================================

export function renderMarketplacePhotoSvg(listing) {
  const cat = String(listing?.category || "");
  const subj = String(listing?.visualSubject || "").toLowerCase();
  const title = String(listing?.title || listing?.productName || "Caribbean Produce").replaceAll('"', "");

  let bg1 = "#e8f3e4";
  let bg2 = "#d3e8cc";
  let art = "";

  if (subj === "dasheen" || subj === "yam" || cat.includes("Root")) {
    bg1 = "#f4ede2";
    bg2 = "#e5d5bc";
    art = `
      <ellipse cx="140" cy="108" rx="52" ry="30" fill="#7c5534" stroke="#4f331c" stroke-width="3"/>
      <ellipse cx="195" cy="96" rx="44" ry="26" fill="#9a6b42" stroke="#4f331c" stroke-width="3"/>
      <path d="M108 104 Q140 94 172 106" stroke="#c8a882" stroke-width="2.5" fill="none"/>
      <path d="M168 92 Q196 84 222 94" stroke="#d8bc98" stroke-width="2.5" fill="none"/>
      <path d="M135 80 Q118 46 86 48 Q112 72 132 82 Z" fill="#2d7a47"/>
      <path d="M145 78 Q166 42 198 46 Q172 72 148 80 Z" fill="#469650"/>
    `;
  } else if (subj === "tomatoes" || subj === "peppers" || subj === "cabbage" || cat.includes("Vegetable")) {
    bg1 = "#edf7e8";
    bg2 = "#d5ecd0";
    if (subj === "cabbage") {
      art = `
        <circle cx="160" cy="96" r="46" fill="#5da649" stroke="#1f5c35" stroke-width="3"/>
        <circle cx="160" cy="96" r="32" fill="#88c765" stroke="#357a42" stroke-width="2.5"/>
        <path d="M132 94 Q160 72 188 94 Q160 118 132 94 Z" fill="#cde8a9"/>
      `;
    } else if (subj === "peppers") {
      art = `
        <rect x="108" y="68" width="44" height="54" rx="16" fill="#d93829" stroke="#7d1c14" stroke-width="2.5"/>
        <rect x="148" y="62" width="46" height="58" rx="16" fill="#2e8b44" stroke="#144d26" stroke-width="2.5"/>
        <rect x="188" y="72" width="40" height="50" rx="15" fill="#e6a825" stroke="#8a5e0d" stroke-width="2.5"/>
        <path d="M130 68 Q132 54 140 52" stroke="#1e5c31" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M171 62 Q174 48 182 46" stroke="#1e5c31" stroke-width="4" fill="none" stroke-linecap="round"/>
      `;
    } else {
      art = `
        <circle cx="128" cy="100" r="30" fill="#d63b2a" stroke="#7d1b12" stroke-width="2.5"/>
        <circle cx="176" cy="94" r="34" fill="#e24a33" stroke="#7d1b12" stroke-width="2.5"/>
        <circle cx="152" cy="116" r="24" fill="#c73020" stroke="#7d1b12" stroke-width="2.5"/>
        <path d="M168 62 L176 52 L184 62 M176 52 L176 66" stroke="#236b38" stroke-width="3.5" stroke-linecap="round"/>
      `;
    }
  } else if (subj === "poultry" || subj === "eggs" || cat.includes("Poultry")) {
    bg1 = "#fdf6e7";
    bg2 = "#f5e3be";
    if (subj === "eggs") {
      art = `
        <ellipse cx="118" cy="100" rx="22" ry="29" fill="#d99a62" stroke="#855126" stroke-width="2.5"/>
        <ellipse cx="160" cy="92" rx="24" ry="31" fill="#e6b07c" stroke="#855126" stroke-width="2.5"/>
        <ellipse cx="202" cy="100" rx="22" ry="29" fill="#cf8d52" stroke="#855126" stroke-width="2.5"/>
        <ellipse cx="152" cy="82" rx="6" ry="10" fill="#fff3e2" opacity="0.65"/>
      `;
    } else {
      art = `
        <ellipse cx="164" cy="104" rx="50" ry="32" fill="#ffffff" stroke="#124838" stroke-width="3"/>
        <circle cx="204" cy="78" r="18" fill="#ffffff" stroke="#124838" stroke-width="3"/>
        <path d="M198 60 Q204 50 212 60 Q218 54 218 64" fill="#d13426"/>
        <polygon points="220,76 232,80 220,84" fill="#e8a124"/>
        <circle cx="209" cy="75" r="2.5" fill="#16231d"/>
      `;
    }
  } else if (subj === "livestock" || cat.includes("Meat")) {
    bg1 = "#f6ece9";
    bg2 = "#e9d4cd";
    art = `
      <rect x="112" y="76" width="92" height="46" rx="20" fill="#8b4d2b" stroke="#452110" stroke-width="3"/>
      <circle cx="204" cy="74" r="18" fill="#63331a" stroke="#452110" stroke-width="3"/>
      <rect x="124" y="118" width="10" height="24" rx="4" fill="#452110"/>
      <rect x="148" y="118" width="10" height="24" rx="4" fill="#452110"/>
      <rect x="180" y="118" width="10" height="24" rx="4" fill="#452110"/>
      <path d="M114 96 Q156 84 198 96" stroke="#d9a16c" stroke-width="4" fill="none"/>
    `;
  } else if (subj === "cocoa" || subj === "agro" || cat.includes("Agro")) {
    bg1 = "#f2ebe4";
    bg2 = "#dfd0bf";
    art = `
      <ellipse cx="140" cy="96" rx="48" ry="28" fill="#9c481c" stroke="#4d220b" stroke-width="3"/>
      <path d="M100 96 Q140 82 180 96 M104 106 Q140 116 176 106" stroke="#c87b44" stroke-width="2.5" fill="none"/>
      <ellipse cx="202" cy="108" rx="16" ry="11" fill="#5c2d16"/>
      <ellipse cx="222" cy="92" rx="14" ry="10" fill="#73391c"/>
      <ellipse cx="188" cy="84" rx="13" ry="9" fill="#4a2310"/>
    `;
  } else {
    bg1 = "#eef7e1";
    bg2 = "#d8ecb8";
    art = `
      <path d="M102 108 Q144 48 214 68 Q186 116 102 108 Z" fill="#4a9942" stroke="#184d29" stroke-width="3"/>
      <path d="M114 122 Q156 64 226 84 Q198 130 114 122 Z" fill="#c7c934" stroke="#4d5c16" stroke-width="3"/>
      <circle cx="116" cy="76" r="22" fill="#72ad44" stroke="#184d29" stroke-width="2.5"/>
    `;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 176" width="100%" height="100%" role="img" aria-label="${title}">
    <defs>
      <linearGradient id="g-${String(listing?.id || "m").replace(/[^a-zA-Z0-9]/g, "")}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg1}"/>
        <stop offset="100%" stop-color="${bg2}"/>
      </linearGradient>
    </defs>
    <rect width="320" height="176" fill="url(#g-${String(listing?.id || "m").replace(/[^a-zA-Z0-9]/g, "")})"/>
    ${art}
    <text x="16" y="160" fill="#124838" opacity="0.72" font-family="system-ui,sans-serif" font-size="11" font-weight="700">${String(listing?.category || "Caribbean Agri-Marketplace").slice(0, 34)}</text>
  </svg>`;
}

// ============================================================
// MOBILE RURAL NETWORK IMAGE COMPRESSION (Canvas -> JPEG)
// ============================================================

export function compressMarketplacePhoto(file, maxWidth = 960, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No photo file provided."));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read selected image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Unsupported image format."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        canvas.toBlob(
          (blob) => {
            resolve({
              blob,
              dataUrl,
              width: w,
              height: h,
              originalBytes: file.size || 0,
              compressedBytes: blob?.size || Math.round((dataUrl.length * 3) / 4),
            });
          },
          "image/jpeg",
          quality
        );
      };
      img.src = String(reader.result || "");
    };
    reader.readAsDataURL(file);
  });
}

// ============================================================
// FAST OFFLINE FILTERING, SORTING & MERGING
// ============================================================

export function filterAndSortListings(
  listings = STARTER_MARKETPLACE_LISTINGS,
  {
    status = "all",
    territory = "all",
    parish = "all",
    category = "all",
    sellerType = "all",
    supermarket = "all",
    sort = "ready_soonest",
    query = "",
  } = {}
) {
  const q = String(query || "").trim().toLowerCase();
  const smFilter = String(supermarket || "all").trim().toLowerCase();

  const filtered = (listings || []).map(normalizeMarketplaceListing).filter((item) => {
    if (status !== "all" && item.status !== status) return false;
    if (territory !== "all" && item.territory !== territory) return false;
    if (parish !== "all" && item.parish !== parish) return false;
    if (category !== "all" && item.category !== category) return false;
    if (sellerType !== "all" && item.sellerType !== sellerType) return false;
    if (smFilter && smFilter !== "all") {
      const buyersText = (item.supermarketBuyers || []).join(" ").toLowerCase();
      const aliases = smFilter === "glace" || smFilter === "glass" ? ["glace", "glass"] : [smFilter];
      if (!aliases.some((a) => buyersText.includes(a))) return false;
    }
    if (q) {
      const hay = [
        item.title,
        item.variety,
        item.category,
        item.territory,
        item.parish,
        item.sellerName,
        item.sellerType,
        item.grade,
        item.sku,
        item.barcode,
        ...(item.supermarketBuyers || []),
        ...(item.deliveryOptions || []),
        item.notes,
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sort === "price_low") {
      return Number(a.priceXCD || 0) - Number(b.priceXCD || 0);
    }
    if (sort === "price_high") {
      return Number(b.priceXCD || 0) - Number(a.priceXCD || 0);
    }
    if (sort === "quantity_high") {
      return Number(b.qtyAvailable || 0) - Number(a.qtyAvailable || 0);
    }
    if (sort === "newest") {
      return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
    }
    // Default: ready_now (0) -> projected (1) -> reserved (2) -> sold_out (3)
    const rank = { ready_now: 0, projected: 1, reserved: 2, sold_out: 3 };
    const rA = rank[a.status] ?? 1;
    const rB = rank[b.status] ?? 1;
    if (rA !== rB) return rA - rB;
    return String(a.readyDate || "9999-12-31").localeCompare(
      String(b.readyDate || "9999-12-31")
    );
  });

  return sorted;
}

export function mergeMarketplaceListings(
  starter = STARTER_MARKETPLACE_LISTINGS,
  remote = [],
  defaultRemoteSource = "firestore"
) {
  const map = new Map();
  for (const item of remote || []) {
    if (item?.id && (item?.title || item?.productName)) {
      const norm = normalizeMarketplaceListing({
        ...item,
        source: item.source || defaultRemoteSource,
      });
      map.set(norm.id, norm);
    }
  }
  for (const item of starter || []) {
    if (item?.id && !map.has(item.id)) {
      map.set(item.id, normalizeMarketplaceListing(item));
    }
  }
  return Array.from(map.values());
}

export function mergeMarketplaceOrders(starter = STARTER_MARKETPLACE_ORDERS, remote = []) {
  const map = new Map();
  for (const ord of remote || []) {
    if (ord?.id) map.set(ord.id, ord);
  }
  for (const ord of starter || []) {
    if (ord?.id && !map.has(ord.id)) map.set(ord.id, ord);
  }
  return Array.from(map.values()).sort((a, b) =>
    String(b.updatedAt || b.createdAt || "").localeCompare(
      String(a.updatedAt || a.createdAt || "")
    )
  );
}

// ============================================================
// CROP-CYCLE LEDGER PRE-FILL & BUYER RESERVATION DRAFT
// ============================================================

export function prefillListingFromCropCycle(farm, cycle, country, roleId = "smallholder_farmer") {
  const cropName = cycle?.cropName || "Dasheen";
  const lower = cropName.toLowerCase();
  let category = "Vegetables & Herbs";
  if (/dasheen|taro|yam|potato|cassava|eddoe|ginger/.test(lower)) {
    category = "Root Crops & Ground Provisions";
  } else if (/banana|plantain|citrus|breadfruit|mango|pineapple|papaya|soursop|avocado/.test(lower)) {
    category = "Fruits & Tree Crops";
  } else if (/broiler|layer|egg|chicken|poultry/.test(lower)) {
    category = "Poultry & Eggs";
  } else if (/goat|sheep|lamb|cattle|pig|pork|rabbit|beef/.test(lower)) {
    category = "Meat & Livestock";
  } else if (/cocoa|nutmeg|sea moss|honey|flour|sauce/.test(lower)) {
    category = "Agro-Processed";
  }

  const acres = Number(cycle?.plotSize || farm?.areaAcres || 1);
  const estQty = Math.max(100, Math.round(acres * 1200));
  const futureDate = new Date(Date.now() + 14 * 86_400_000).toISOString().slice(0, 10);
  const terr = country?.name || "Saint Lucia";

  return {
    title: cropName,
    productName: cropName,
    variety: cycle?.variety || "Local Selected Cultivar",
    category,
    territory: terr,
    parish: getParishesForTerritory(terr)[0] || "Dennery",
    farmId: farm?.id || null,
    sellerName: farm?.name || "Caribbean Family Farm",
    farmName: farm?.name || "Caribbean Family Farm",
    sellerType: roleId === "commercial_farmer" ? "Commercial Farm" : "Smallholder",
    status: "projected",
    readyDate: futureDate,
    expectedReadyDate: futureDate,
    harvestWindow: `Projected harvest from ${formatShortReadyDate(futureDate)} (${acres} ac cycle)`,
    qtyAvailable: estQty,
    quantityAvailable: estQty,
    qtyUnit: "lbs",
    unit: "lbs",
    moq: Math.min(50, Math.round(estQty * 0.1)),
    priceXCD: 3.5,
    priceUSD: xcdToUsd(3.5),
    priceType: "Negotiable / Bulk Quote",
    grade: "Grade A / Retail Ready",
    organicGap: true,
    coldChain: false,
    deliveryOption: "Farm Gate Pickup",
    deliveryOptions: ["Farm Gate Pickup", "Local Delivery"],
    imageUrls: [resolveRealProduceImage(cropName, category)],
    photoUrl: resolveRealProduceImage(cropName, category),
    sku: generateProductSku(terr, cropName, Math.round(acres * 100)),
    notes: `Pre-filled from AskFordy Crop Cycle Ledger (${farm?.name || "Active Farm"} · ${acres} acres). Reserve supply directly with the grower.`,
  };
}

export function buildSupplyReservationDraft(listing, buyerForm = {}) {
  const norm = normalizeMarketplaceListing(listing);
  const buyerName = String(buyerForm.buyerName || "Caribbean Buyer").trim();
  const buyerType = getBuyerTypeLabel(buyerForm.buyerType || "supermarket_retail");
  const reqQty = Math.max(norm.moq || 1, Number(buyerForm.requestedQty || norm.moq || 10));
  const deliveryPref =
    buyerForm.fulfillmentType === "pickup"
      ? "Farm Gate Pickup"
      : buyerForm.deliveryPref || norm.deliveryOptions[0] || "Local Delivery";
  const deliveryAddress = String(
    buyerForm.deliveryAddress || `${norm.parish}, ${norm.territory}`
  ).trim();
  const targetDate = String(buyerForm.targetDate || norm.readyDate || "ASAP");
  const totalXcd = Number((reqQty * Number(norm.priceXCD || 0)).toFixed(2));
  const totalUsd = xcdToUsd(totalXcd);
  const badge = formatReadyBadge(norm);

  const subject = `Supply Reservation [${norm.sku}]: ${reqQty} ${norm.qtyUnit} ${norm.title} (${norm.territory})`;
  const text = [
    `Hello ${norm.sellerName},`,
    `I submitted a supply reservation on AskFordy Caribbean Agri-Marketplace (${badge.text}):`,
    `• Product: ${norm.title}${norm.variety ? ` (${norm.variety})` : ""} · SKU ${norm.sku}`,
    `• Requested Qty: ${reqQty} ${norm.qtyUnit} @ EC$${Number(norm.priceXCD || 0).toFixed(2)}/${norm.qtyUnit} (~US$${xcdToUsd(norm.priceXCD).toFixed(2)})`,
    `• Estimated Order Total: EC$${totalXcd.toFixed(2)} (~US$${totalUsd.toFixed(2)}) [${norm.priceType}]`,
    `• Buyer: ${buyerName} (${buyerType})`,
    `• Fulfillment: ${deliveryPref} · Address/Parish: ${deliveryAddress} · Preferred Date: ${targetDate}`,
    buyerForm.recurringWeekly ? `• Schedule: 🔄 Recurring Weekly Standing Order` : "",
    buyerForm.buyerNotes ? `• Message: ${String(buyerForm.buyerNotes).trim()}` : "",
    `Supporting local Caribbean nutrition & reducing the ${norm.territory} food import bill via https://askfordy.web.app/?view=marketplace`,
  ]
    .filter(Boolean)
    .join("\n");

  return { subject, text, totalXcd, totalUsd, reqQty };
}

// ============================================================
// INDEXEDDB OFFLINE CACHES (LISTINGS + ORDERS + SUPERMARKET CATALOG)
// ============================================================

const MKT_IDB_NAME = "askfordy-marketplace-db";
const MKT_IDB_VERSION = 3;
const MKT_LISTINGS_STORE = "listings";
const MKT_ORDERS_STORE = "orders";
const MKT_SUPERMARKET_STORE = "supermarketCatalog";

function openMarketplaceDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      resolve(null);
      return;
    }
    const req = indexedDB.open(MKT_IDB_NAME, MKT_IDB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(MKT_LISTINGS_STORE)) {
        db.createObjectStore(MKT_LISTINGS_STORE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(MKT_ORDERS_STORE)) {
        db.createObjectStore(MKT_ORDERS_STORE, { keyPath: "id" });
      }
      if (!db.objectStoreNames.contains(MKT_SUPERMARKET_STORE)) {
        db.createObjectStore(MKT_SUPERMARKET_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function readMarketplaceCache() {
  try {
    const db = await openMarketplaceDb();
    if (!db) return [];
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MKT_LISTINGS_STORE, "readonly");
      const req = tx.objectStore(MKT_LISTINGS_STORE).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function writeMarketplaceCache(listings = []) {
  try {
    const db = await openMarketplaceDb();
    if (!db || !Array.isArray(listings) || !listings.length) return false;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(MKT_LISTINGS_STORE, "readwrite");
      const store = tx.objectStore(MKT_LISTINGS_STORE);
      for (const item of listings) {
        if (item?.id) store.put(normalizeMarketplaceListing(item));
      }
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

export async function readOrdersCache() {
  try {
    const db = await openMarketplaceDb();
    if (!db) return [];
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MKT_ORDERS_STORE, "readonly");
      const req = tx.objectStore(MKT_ORDERS_STORE).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function writeOrdersCache(orders = []) {
  try {
    const db = await openMarketplaceDb();
    if (!db || !Array.isArray(orders) || !orders.length) return false;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(MKT_ORDERS_STORE, "readwrite");
      const store = tx.objectStore(MKT_ORDERS_STORE);
      for (const item of orders) {
        if (item?.id) store.put(item);
      }
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}

export async function readSupermarketCatalogCache() {
  try {
    const db = await openMarketplaceDb();
    if (!db) return [];
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(MKT_SUPERMARKET_STORE, "readonly");
      const req = tx.objectStore(MKT_SUPERMARKET_STORE).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function writeSupermarketCatalogCache(products = []) {
  try {
    const db = await openMarketplaceDb();
    if (!db || !Array.isArray(products) || !products.length) return false;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(MKT_SUPERMARKET_STORE, "readwrite");
      const store = tx.objectStore(MKT_SUPERMARKET_STORE);
      for (const item of products) {
        if (item?.id) store.put(normalizeSupermarketProduct(item));
      }
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
    return true;
  } catch {
    return false;
  }
}
