/**
 * AskJACS Central Knowledge Repositories Module (14 Premier Global & Regional Sources)
 * Provides guaranteed-valid, pre-filled deep-search URLs across Caribbean Authorities,
 * Global Crop & Plant Health Repositories, Global Livestock & Veterinary Authorities,
 * plus curated YouTube Extension Video demonstrations.
 */

export const REPOSITORY_GROUPS = [
  { id: "caribbean", label: "Caribbean Authorities", icon: "🌴", count: 4 },
  { id: "crops", label: "Global Crop & Plant Health", icon: "🌿", count: 6 },
  { id: "livestock", label: "Global Livestock & Veterinary", icon: "🐄", count: 4 },
];

export const KNOWLEDGE_REPOSITORIES = [
  // ============================================================
  // A. CARIBBEAN AUTHORITIES (4)
  // ============================================================
  {
    id: "cardi",
    name: "CARDI",
    fullName: "Caribbean Agricultural Research & Development Institute",
    domainHost: "cardi.org",
    group: "caribbean",
    scopes: ["crops", "livestock", "root_crops"],
    icon: "🌴",
    badge: "Caribbean Authority",
    description: "Regional crop manuals, root crop & small ruminant research, and Caribbean IPM fact sheets.",
    buildUrl: (query) => `https://www.cardi.org/?s=${encodeURIComponent(query)}`,
    homeUrl: "https://www.cardi.org/",
  },
  {
    id: "uwispace",
    name: "UWI Space",
    fullName: "The University of the West Indies Institutional Repository",
    domainHost: "uwispace.sta.uwi.edu",
    group: "caribbean",
    scopes: ["crops", "livestock", "root_crops"],
    icon: "🎓",
    badge: "Caribbean University",
    description: "Peer-reviewed Faculty of Food & Agriculture theses, tropical soil science, and livestock trials.",
    buildUrl: (query) =>
      `https://uwispace.sta.uwi.edu/simple-search?query=${encodeURIComponent(query)}`,
    homeUrl: "https://uwispace.sta.uwi.edu/",
  },
  {
    id: "iica",
    name: "IICA Repository",
    fullName: "Inter-American Institute for Cooperation on Agriculture",
    domainHost: "repositorio.iica.int",
    group: "caribbean",
    scopes: ["crops", "livestock", "root_crops"],
    icon: "🌎",
    badge: "Hemispheric Ag",
    description: "Caribbean agribusiness guides, value-chain resilience, climate-smart agriculture, and GAP manuals.",
    buildUrl: (query) =>
      `https://repositorio.iica.int/discover?query=${encodeURIComponent(query)}`,
    homeUrl: "https://repositorio.iica.int/",
  },
  {
    id: "ministry_slu",
    name: "Ministry of Agriculture Saint Lucia",
    fullName: "Ministry of Agriculture, Fisheries, Food Security & Rural Development (govt.lc)",
    domainHost: "govt.lc",
    group: "caribbean",
    scopes: ["crops", "livestock", "root_crops"],
    icon: "🇱🇨",
    badge: "National Ministry",
    description: "Official OECS/Saint Lucia extension advisories, plant quarantine notices, subsidies, and veterinary services.",
    buildUrl: (query) =>
      `https://www.govt.lc/search?q=${encodeURIComponent(query)}`,
    homeUrl: "https://www.govt.lc/",
  },

  // ============================================================
  // B. GLOBAL CROP & PLANT HEALTH (6)
  // ============================================================
  {
    id: "cabi",
    name: "CABI PlantwisePlus",
    fullName: "CABI PlantwisePlus Knowledge Bank",
    domainHost: "plantwiseplusknowledgebank.org",
    group: "crops",
    scopes: ["crops", "root_crops"],
    icon: "🔬",
    badge: "Global Plant Health",
    description: "World-leading Pest Management Decision Guides (PMDGs), green/yellow lists, and diagnostic fact sheets.",
    buildUrl: (query) =>
      `https://plantwiseplusknowledgebank.org/action/doSearch?AllField=${encodeURIComponent(query)}`,
    homeUrl: "https://plantwiseplusknowledgebank.org/",
  },
  {
    id: "fao_teca",
    name: "FAO TECA",
    fullName: "FAO Technologies and Practices for Small Agricultural Producers",
    domainHost: "teca.apps.fao.org",
    group: "crops",
    scopes: ["crops", "livestock", "root_crops"],
    icon: "🌍",
    badge: "Smallholder Tech",
    description: "Practical, field-tested smallholder technologies for tropical planting, IPM, composting, and beekeeping.",
    buildUrl: (query) =>
      `https://teca.apps.fao.org/en/technologies/?q=${encodeURIComponent(query)}`,
    homeUrl: "https://teca.apps.fao.org/en/",
  },
  {
    id: "fao_crop",
    name: "FAO Crop Information",
    fullName: "FAO Land & Water · Crop Water & Agronomy Portal",
    domainHost: "fao.org",
    group: "crops",
    scopes: ["crops", "root_crops"],
    icon: "🌾",
    badge: "UN FAO Agronomy",
    description: "Crop water requirements, FAO Kc/ET0 irrigation scheduling, soil fertility, and tropical production guides.",
    buildUrl: (query) =>
      `https://www.fao.org/search/en/?q=${encodeURIComponent(query)}`,
    homeUrl: "https://www.fao.org/land-water/databases-and-software/crop-information/en/",
  },
  {
    id: "plantvillage",
    name: "PlantVillage",
    fullName: "PlantVillage (Penn State Global Plant Health Platform)",
    domainHost: "plantvillage.psu.edu",
    group: "crops",
    scopes: ["crops", "root_crops"],
    icon: "📸",
    badge: "Visual Agronomy",
    description: "High-resolution crop disease symptom photo libraries, pest biology, and climate-smart cultivation guides.",
    buildUrl: (query) =>
      `https://plantvillage.psu.edu/search?query=${encodeURIComponent(query)}`,
    homeUrl: "https://plantvillage.psu.edu/",
  },
  {
    id: "cip",
    name: "International Potato Center (CIP)",
    fullName: "CIP — Global Authority on Sweet Potato, Roots & Tubers",
    domainHost: "cipotato.org",
    group: "crops",
    scopes: ["crops", "root_crops"],
    icon: "🍠",
    badge: "Root & Tuber Science",
    description: "Premier science on orange-fleshed sweet potato, weevil IPM, clean planting vines, and tropical root systems.",
    buildUrl: (query) =>
      `https://cipotato.org/?s=${encodeURIComponent(query)}`,
    homeUrl: "https://cipotato.org/",
  },
  {
    id: "usda_nal",
    name: "USDA NAL",
    fullName: "USDA National Agricultural Library & Extension",
    domainHost: "nal.usda.gov",
    group: "crops",
    scopes: ["crops", "livestock", "root_crops"],
    icon: "🏛️",
    badge: "USDA Research",
    description: "Open-access peer-reviewed agronomy, tropical fruit production, food safety, and soil conservation literature.",
    buildUrl: (query) =>
      `https://www.nal.usda.gov/search?search_api_fulltext=${encodeURIComponent(query)}`,
    homeUrl: "https://www.nal.usda.gov/",
  },

  // ============================================================
  // C. GLOBAL LIVESTOCK & VETERINARY (4)
  // ============================================================
  {
    id: "woah",
    name: "WOAH",
    fullName: "World Organisation for Animal Health",
    domainHost: "woah.org",
    group: "livestock",
    scopes: ["livestock"],
    icon: "🛡️",
    badge: "Global Animal Health",
    description: "International terrestrial animal disease codes, biosecurity standards, ASF/FMD/Newcastle alerts, and diagnostics.",
    buildUrl: (query) =>
      `https://www.woah.org/en/?s=${encodeURIComponent(query)}`,
    homeUrl: "https://www.woah.org/",
  },
  {
    id: "merck_vet",
    name: "Merck Veterinary Manual",
    fullName: "Merck Veterinary Manual (Global Clinical Reference)",
    domainHost: "merckvetmanual.com",
    group: "livestock",
    scopes: ["livestock"],
    icon: "🩺",
    badge: "Veterinary Clinical",
    description: "Authoritative veterinary clinical diagnosis, poultry/ruminant/swine pathology, parasitology, and herd medicine.",
    buildUrl: (query) =>
      `https://www.merckvetmanual.com/searchresults?query=${encodeURIComponent(query)}`,
    homeUrl: "https://www.merckvetmanual.com/",
  },
  {
    id: "fao_animal",
    name: "FAO Animal Production",
    fullName: "FAO Animal Production and Health Division",
    domainHost: "fao.org/animal-production",
    group: "livestock",
    scopes: ["livestock"],
    icon: "🐓",
    badge: "UN FAO Livestock",
    description: "Smallholder poultry housing, tropical dairy/goat nutrition, breed improvement, and livestock biosecurity manuals.",
    buildUrl: (query) =>
      `https://www.fao.org/search/en/?q=${encodeURIComponent(`${query} animal production`)}`,
    homeUrl: "https://www.fao.org/animal-production/en/",
  },
  {
    id: "ilri_cgspace",
    name: "ILRI CGSpace",
    fullName: "International Livestock Research Institute (CGIAR CGSpace)",
    domainHost: "cgspace.cgiar.org",
    group: "livestock",
    scopes: ["livestock"],
    icon: "🐑",
    badge: "Tropical Livestock",
    description: "Tropical hair sheep, dairy genetics, forage/pasture systems, and climate-resilient smallholder livestock research.",
    buildUrl: (query) =>
      `https://cgspace.cgiar.org/search?query=${encodeURIComponent(query)}`,
    homeUrl: "https://cgspace.cgiar.org/",
  },
];

const ROOT_TUBER_RE =
  /sweet potato|dasheen|taro|eddoe|tannia|yam|cassava|potato|root|tuber|corm|weevil|cylas|colocasia|xanthosoma|dioscorea|manihot/i;

const LIVESTOCK_RE =
  /livestock|poultry|broiler|layer|chicken|hen|egg|cattle|cow|dairy|beef|calf|sheep|blackbelly|lamb|goat|kid|pig|swine|hog|sow|rabbit|doe|buck|bee|honey|hive|apicultur|varroa|flock|herd|udder|mastitis|coccid|newcastle|fowl pox|haemonchus|famacha|swine fever|asf|fmd|foot.?and.?mouth|snuffles|veterinar|feed|ration|silage|forage|stocking/i;

const CROP_RE =
  /crop|plant|soil|clay|ridge|mound|spacing|fertiliz|compost|mulch|irrigat|greenhouse|seedling|vine|sucker|banana|plantain|cocoa|cacao|breadfruit|citrus|lime|orange|tomato|pepper|scotch bonnet|cabbage|lettuce|cucumber|watermelon|pumpkin|pineapple|passion fruit|sweet potato|dasheen|taro|eddoe|tannia|yam|cassava|sigatoka|moko|blight|wilt|weevil|moth|hlb|greening|rot|leaf|fruit|harvest/i;

/**
 * Clean a search query down to concise agricultural keywords so repository searches return high-relevance hits.
 */
export function buildCleanSearchTerm(rawTopic, maxWords = 5) {
  const cleaned = String(rawTopic || "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[^\p{L}\p{N}\s\-/']/gu, " ")
    .replace(
      /\b(please|help|me|my|the|in|on|for|with|and|or|are|is|how|to|do|i|can|what|why|about|this|should|best|way|prevent|manage|control|grow|plant|raise|keep|tell|explain|give|jacs|fordy|caribbean|saint|lucia|oecs)\b/gi,
      " "
    )
    .replace(/\s+/g, " ")
    .trim();
  const words = cleaned.split(" ").filter(Boolean).slice(0, maxWords);
  return words.length ? words.join(" ") : "tropical agriculture extension";
}

/**
 * Return repositories relevant to a given domain ("crops" | "livestock" | "mixed" | "all").
 */
export function getRepositoriesForDomain(domain = "all", isRootCrop = false) {
  if (domain === "all" || domain === "mixed") {
    return KNOWLEDGE_REPOSITORIES;
  }
  if (domain === "livestock") {
    return KNOWLEDGE_REPOSITORIES.filter(
      (r) => r.group === "caribbean" || r.group === "livestock" || r.id === "fao_teca" || r.id === "usda_nal"
    );
  }
  // crops
  const cropRepos = KNOWLEDGE_REPOSITORIES.filter(
    (r) => r.group === "caribbean" || r.group === "crops"
  );
  if (isRootCrop) {
    // Bubble CIP right up next to CARDI & CABI for root & tuber crops
    return [...cropRepos].sort((a, b) => {
      const rank = (id) =>
        id === "cip" ? 0 : id === "cardi" ? 1 : id === "cabi" ? 2 : id === "fao_teca" ? 3 : 10;
      return rank(a.id) - rank(b.id);
    });
  }
  return cropRepos;
}

/**
 * Build pre-filled search links across the premier repositories + YouTube extension video tutorials
 * for any Encyclopedia crop, livestock species, or disease/pest entry.
 */
export function buildRepositoryLinks({
  topic,
  scientificName = "",
  domain = "crops",
  isRootCrop = false,
  territory = "Saint Lucia",
  includeAll = false,
} = {}) {
  const baseTopic = String(topic || "Caribbean agriculture").trim();
  const rootMatch = Boolean(isRootCrop || ROOT_TUBER_RE.test(`${baseTopic} ${scientificName}`));
  const repos = includeAll
    ? KNOWLEDGE_REPOSITORIES
    : getRepositoriesForDomain(domain, rootMatch);

  const shortQuery = baseTopic.split(/[/(]/)[0].trim() || baseTopic;
  const sciShort = scientificName ? scientificName.split("(")[0].trim() : "";

  const links = repos.map((repo) => {
    const query =
      repo.id === "cabi" || repo.id === "plantvillage" || repo.id === "merck_vet"
        ? sciShort && shortQuery.length < 30
          ? `${shortQuery} ${sciShort.split(" ").slice(0, 2).join(" ")}`
          : shortQuery
        : repo.id === "ministry_slu"
          ? `${shortQuery} agriculture`
          : shortQuery;

    return {
      id: repo.id,
      source: repo.name,
      authority: repo.name,
      fullName: repo.fullName,
      domainHost: repo.domainHost,
      group: repo.group,
      badge: repo.badge,
      icon: repo.icon,
      title: `${repo.name} — ${shortQuery}`,
      description: repo.description,
      url: repo.buildUrl(query),
      type: "repository",
    };
  });

  const videoAuthority =
    domain === "livestock"
      ? "FAO CARDI UWI USDA livestock extension"
      : rootMatch
        ? "CARDI CIP FAO UWI cultivation IPM"
        : "CARDI FAO UWI USDA agriculture extension";

  const youtubeLink = {
    id: "youtube_extension",
    source: "YouTube Extension",
    authority: "YouTube (CARDI · FAO · UWI · CIP · USDA)",
    fullName: "Curated Agricultural Extension Video Demonstrations",
    domainHost: "youtube.com",
    group: "video",
    badge: "Video Tutorial",
    icon: "▶",
    title: `Watch ${shortQuery} Extension Guides (${territory})`,
    description: "Curated field demonstrations from CARDI, FAO, UWI, CIP, and USDA extension educators.",
    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortQuery} ${videoAuthority}`)}`,
    type: "video",
  };

  return {
    topic: shortQuery,
    domain,
    isRootCrop: rootMatch,
    repositories: links,
    youtubeLink,
    allLinks: [...links, youtubeLink],
  };
}

/**
 * Build structured `recommendedLinks` JSON array for ANY AskJACS AI question & answer
 * (agronomy, planting, livestock husbandry, pest/disease diagnostics, or farm resilience).
 */
export function buildRecommendedLinksForQuestion(
  question,
  replyText = "",
  territory = "Saint Lucia"
) {
  const combined = `${question || ""}\n${replyText || ""}`;
  const hasLivestock = LIVESTOCK_RE.test(combined);
  const hasCrops = CROP_RE.test(combined);
  const isRootCrop = ROOT_TUBER_RE.test(combined);

  const domain =
    hasLivestock && !hasCrops
      ? "livestock"
      : hasCrops && !hasLivestock
        ? "crops"
        : hasLivestock && hasCrops
          ? "mixed"
          : "crops";

  const cleanTopic = buildCleanSearchTerm(question, 5);
  const built = buildRepositoryLinks({
    topic: cleanTopic,
    domain,
    isRootCrop,
    territory,
    includeAll: false,
  });

  // Prioritize the highest-impact 6–8 repositories + YouTube tutorial for compact, rich chat cards
  const priorityIds =
    domain === "livestock"
      ? ["merck_vet", "woah", "fao_animal", "ilri_cgspace", "cardi", "uwispace", "iica", "ministry_slu"]
      : domain === "mixed"
        ? ["cardi", "cabi", "fao_teca", "merck_vet", "woah", "uwispace", "cip", "usda_nal"]
        : isRootCrop
          ? ["cip", "cabi", "cardi", "fao_teca", "uwispace", "plantvillage", "iica", "ministry_slu"]
          : ["cabi", "cardi", "fao_teca", "fao_crop", "plantvillage", "uwispace", "usda_nal", "ministry_slu"];

  const orderedRepos = priorityIds
    .map((id) => built.repositories.find((r) => r.id === id))
    .filter(Boolean);

  return {
    topic: cleanTopic,
    domain,
    isRootCrop,
    recommendedLinks: [...orderedRepos, built.youtubeLink],
  };
}

// ============================================================
// D. VERIFIED REGIONAL CARIBBEAN PARTNER PLATFORMS (+6 -> 20 TOTAL SOURCES · OG7)
// ============================================================
export const REGIONAL_PARTNER_PLATFORMS = [
  {
    id: "cardi_dr_agro",
    name: "CARDI Dr. Agro®",
    fullName: "CARDI + AGROSAVIA Dr. Agro® Caribbean Pest & Disease Tool (2026)",
    domainHost: "cardi.org",
    group: "caribbean_partner",
    scopes: ["crops", "root_crops"],
    icon: "🩺",
    badge: "CARDI Digital (2026)",
    description: "Photo diagnostic tool launched June 2026 covering 7 priority Caribbean crops (cassava, sweet potato, dasheen, hot pepper, watermelon, tomato, cabbage).",
    buildUrl: (query) => `https://www.cardi.org/?s=${encodeURIComponent(`Dr. Agro ${query}`)}`,
    homeUrl: "https://www.cardi.org/digital-innovation-launched-for-caribbean-agriculture/",
  },
  {
    id: "cardi_alimentro",
    name: "CARDI AlimenTro®",
    fullName: "CARDI + AGROSAVIA AlimenTro® Caribbean Livestock Feed & Forage Platform (2026)",
    domainHost: "cardi.org",
    group: "caribbean_partner",
    scopes: ["livestock"],
    icon: "🌾",
    badge: "Caribbean Forage (2026)",
    description: "Free-access tropical grasses, legumes, and local livestock feed nutrition database to reduce imported feed bills.",
    buildUrl: (query) => `https://www.cardi.org/?s=${encodeURIComponent(`AlimenTro ${query}`)}`,
    homeUrl: "https://www.cardi.org/projects/current-projects/digital-tools-for-the-agricultural-sector/",
  },
  {
    id: "fao_hih",
    name: "FAO Hand-in-Hand GIS",
    fullName: "FAO Hand-in-Hand Geospatial & Agroinformatics Platform",
    domainHost: "fao.org",
    group: "caribbean_partner",
    scopes: ["crops", "livestock", "root_crops", "blue"],
    icon: "🛰️",
    badge: "FAO Geospatial",
    description: "Open agroinformatics maps covering Caribbean soil fertility, climate risk, water productivity, and territorial value chains.",
    buildUrl: () => "https://www.fao.org/hih-geospatial-platform/en",
    homeUrl: "https://www.fao.org/hih-geospatial-platform/en",
  },
  {
    id: "cdb_csakip",
    name: "CDB CSAKIP",
    fullName: "Caribbean Development Bank Climate-Smart Agriculture Platform & Food Security",
    domainHost: "caribank.org",
    group: "caribbean_partner",
    scopes: ["crops", "livestock", "root_crops", "blue"],
    icon: "🏦",
    badge: "CDB Finance & CSA",
    description: "CDB Climate-Smart Agriculture Knowledge & Information Platform (CSAKIP) and concessional regional food-security facilities.",
    buildUrl: () => "https://www.caribank.org/our-work/sectors/food-security",
    homeUrl: "https://www.caribank.org/our-work/sectors/food-security",
  },
  {
    id: "crfm_fewer",
    name: "CRFM FEWER / BE-CLME+",
    fullName: "Caribbean Regional Fisheries Mechanism — FEWER Early Warning & BE-CLME+ Platform",
    domainHost: "crfm.int",
    group: "caribbean_partner",
    scopes: ["blue"],
    icon: "🌊",
    badge: "CRFM Blue Economy",
    description: "Regional marine early warning (FEWER-CDEMA), fisheries statistics, and BE-CLME+ Sea Moss traceability knowledge hub.",
    buildUrl: () => "https://www.crfm.int/",
    homeUrl: "https://www.crfm.int/",
  },
  {
    id: "iica_fablab",
    name: "IICA Caribbean Fab Lab",
    fullName: "IICA Digital Agriculture, AgTech Radar & Caribbean IoT Fab Lab",
    domainHost: "iica.int",
    group: "caribbean_partner",
    scopes: ["crops", "livestock", "root_crops"],
    icon: "🔧",
    badge: "IICA IoT & Market",
    description: "Caribbean AgTech innovation labs, Vision 25×2025+5 IoT prototyping, and IICA–CDB Agri-MSME retail market linkages.",
    buildUrl: () => "https://iica.int/en/",
    homeUrl: "https://iica.int/en/",
  },
];

export const ALL_KNOWLEDGE_SOURCES = [...KNOWLEDGE_REPOSITORIES, ...REGIONAL_PARTNER_PLATFORMS];

export function buildRegionalPartnerLinks(topic = "caribbean agriculture", domain = "all") {
  const q = buildCleanSearchTerm(topic, 4);
  return REGIONAL_PARTNER_PLATFORMS.filter((p) => domain === "all" || p.scopes.includes(domain)).map((p) => ({
    id: p.id,
    name: p.name,
    fullName: p.fullName,
    icon: p.icon,
    badge: p.badge,
    description: p.description,
    url: p.buildUrl(q),
    homeUrl: p.homeUrl,
  }));
}

