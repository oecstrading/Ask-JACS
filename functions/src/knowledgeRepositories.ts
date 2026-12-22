/**
 * AskJACS Server-Side Knowledge Repositories Module (14 Premier Global & Regional Sources)
 * Mirrors public/js/knowledgeRepositories.js so Cloud Function `askFordy` returns
 * guaranteed-valid, structured `recommendedLinks` for every crop, livestock, and disease query.
 */

export type RepositoryGroupId = "caribbean" | "crops" | "livestock";

export interface KnowledgeRepositoryDef {
  id: string;
  name: string;
  fullName: string;
  domainHost: string;
  group: RepositoryGroupId;
  scopes: Array<"crops" | "livestock" | "root_crops">;
  icon: string;
  badge: string;
  description: string;
  buildUrl: (query: string) => string;
  homeUrl: string;
}

export interface RecommendedKnowledgeLink {
  id: string;
  source: string;
  authority: string;
  fullName: string;
  domainHost: string;
  group: RepositoryGroupId | "video";
  badge: string;
  icon: string;
  title: string;
  description: string;
  url: string;
  type: "repository" | "video";
}

export const KNOWLEDGE_REPOSITORIES: KnowledgeRepositoryDef[] = [
  // Caribbean Authorities (4)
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
    buildUrl: (q) => `https://www.cardi.org/?s=${encodeURIComponent(q)}`,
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
    buildUrl: (q) => `https://uwispace.sta.uwi.edu/simple-search?query=${encodeURIComponent(q)}`,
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
    description: "Caribbean agribusiness guides, climate-smart agriculture, and Good Agricultural Practices manuals.",
    buildUrl: (q) => `https://repositorio.iica.int/discover?query=${encodeURIComponent(q)}`,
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
    description: "Official Saint Lucia/OECS extension advisories, plant quarantine notices, subsidies, and veterinary services.",
    buildUrl: (q) => `https://www.govt.lc/search?q=${encodeURIComponent(q)}`,
    homeUrl: "https://www.govt.lc/",
  },

  // Global Crop & Plant Health (6)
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
    buildUrl: (q) =>
      `https://plantwiseplusknowledgebank.org/action/doSearch?AllField=${encodeURIComponent(q)}`,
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
    description: "Field-tested smallholder technologies for tropical planting, IPM, composting, and beekeeping.",
    buildUrl: (q) => `https://teca.apps.fao.org/en/technologies/?q=${encodeURIComponent(q)}`,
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
    buildUrl: (q) => `https://www.fao.org/search/en/?q=${encodeURIComponent(q)}`,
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
    buildUrl: (q) => `https://plantvillage.psu.edu/search?query=${encodeURIComponent(q)}`,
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
    description: "Premier science on sweet potato, weevil IPM, clean planting vines, and tropical root & tuber systems.",
    buildUrl: (q) => `https://cipotato.org/?s=${encodeURIComponent(q)}`,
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
    buildUrl: (q) =>
      `https://www.nal.usda.gov/search?search_api_fulltext=${encodeURIComponent(q)}`,
    homeUrl: "https://www.nal.usda.gov/",
  },

  // Global Livestock & Veterinary (4)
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
    buildUrl: (q) => `https://www.woah.org/en/?s=${encodeURIComponent(q)}`,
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
    buildUrl: (q) => `https://www.merckvetmanual.com/searchresults?query=${encodeURIComponent(q)}`,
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
    buildUrl: (q) =>
      `https://www.fao.org/search/en/?q=${encodeURIComponent(`${q} animal production`)}`,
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
    buildUrl: (q) => `https://cgspace.cgiar.org/search?query=${encodeURIComponent(q)}`,
    homeUrl: "https://cgspace.cgiar.org/",
  },
];

const ROOT_TUBER_RE =
  /sweet potato|dasheen|taro|eddoe|tannia|yam|cassava|potato|root|tuber|corm|weevil|cylas|colocasia|xanthosoma|dioscorea|manihot/i;

const LIVESTOCK_RE =
  /livestock|poultry|broiler|layer|chicken|hen|egg|cattle|cow|dairy|beef|calf|sheep|blackbelly|lamb|goat|kid|pig|swine|hog|sow|rabbit|doe|buck|bee|honey|hive|apicultur|varroa|flock|herd|udder|mastitis|coccid|newcastle|fowl pox|haemonchus|famacha|swine fever|asf|fmd|foot.?and.?mouth|snuffles|veterinar|feed|ration|silage|forage|stocking/i;

const CROP_RE =
  /crop|plant|soil|clay|ridge|mound|spacing|fertiliz|compost|mulch|irrigat|greenhouse|seedling|vine|sucker|banana|plantain|cocoa|cacao|breadfruit|citrus|lime|orange|tomato|pepper|scotch bonnet|cabbage|lettuce|cucumber|watermelon|pumpkin|pineapple|passion fruit|sweet potato|dasheen|taro|eddoe|tannia|yam|cassava|sigatoka|moko|blight|wilt|weevil|moth|hlb|greening|rot|leaf|fruit|harvest/i;

export function buildCleanSearchTerm(rawTopic: string, maxWords = 5): string {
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

export function buildRecommendedLinksForQuestion(
  question: string,
  replyText = "",
  territory = "Saint Lucia",
  overrideTopic?: string,
  overrideDomain?: "crops" | "livestock" | "mixed"
): {
  topic: string;
  domain: "crops" | "livestock" | "mixed";
  isRootCrop: boolean;
  recommendedLinks: RecommendedKnowledgeLink[];
} {
  const combined = `${question || ""}\n${replyText || ""}`;
  const hasLivestock = LIVESTOCK_RE.test(combined);
  const hasCrops = CROP_RE.test(combined);
  const isRootCrop = ROOT_TUBER_RE.test(combined);

  const domain: "crops" | "livestock" | "mixed" = overrideDomain
    ? overrideDomain
    : hasLivestock && !hasCrops
      ? "livestock"
      : hasCrops && !hasLivestock
        ? "crops"
        : hasLivestock && hasCrops
          ? "mixed"
          : "crops";

  const cleanTopic = overrideTopic || buildCleanSearchTerm(question, 5);
  const shortQuery = cleanTopic.split(/[/(]/)[0].trim() || cleanTopic;

  const priorityIds =
    domain === "livestock"
      ? ["merck_vet", "woah", "fao_animal", "ilri_cgspace", "cardi", "uwispace", "iica", "ministry_slu"]
      : domain === "mixed"
        ? ["cardi", "cabi", "fao_teca", "merck_vet", "woah", "uwispace", "cip", "usda_nal"]
        : isRootCrop
          ? ["cip", "cabi", "cardi", "fao_teca", "uwispace", "plantvillage", "iica", "ministry_slu"]
          : ["cabi", "cardi", "fao_teca", "fao_crop", "plantvillage", "uwispace", "usda_nal", "ministry_slu"];

  const repoLinks: RecommendedKnowledgeLink[] = priorityIds
    .map((id) => KNOWLEDGE_REPOSITORIES.find((r) => r.id === id))
    .filter((r): r is KnowledgeRepositoryDef => Boolean(r))
    .map((repo) => {
      const q = repo.id === "ministry_slu" ? `${shortQuery} agriculture` : shortQuery;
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
        url: repo.buildUrl(q),
        type: "repository",
      };
    });

  const videoAuthority =
    domain === "livestock"
      ? "FAO CARDI UWI USDA livestock extension"
      : isRootCrop
        ? "CARDI CIP FAO UWI cultivation IPM"
        : "CARDI FAO UWI USDA agriculture extension";

  const youtubeLink: RecommendedKnowledgeLink = {
    id: "youtube_extension",
    source: "YouTube Extension",
    authority: "YouTube (CARDI · FAO · UWI · CIP · USDA)",
    fullName: "Curated Agricultural Extension Video Demonstrations",
    domainHost: "youtube.com",
    group: "video",
    badge: "Video Tutorial",
    icon: "▶",
    title: `Watch ${shortQuery} Extension Guides (${territory})`,
    description: "Field demonstrations from CARDI, FAO, UWI, CIP, and USDA agricultural extension channels.",
    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${shortQuery} ${videoAuthority}`)}`,
    type: "video",
  };

  return {
    topic: shortQuery,
    domain,
    isRootCrop,
    recommendedLinks: [...repoLinks, youtubeLink],
  };
}
