import type {
  AskFordyRequestBody,
  DiagnosticResources,
  DiagnosticSourceLink,
  DiagnosticVideoLink,
} from "./types";
import type { TerritoryProfile } from "./territories";
import { buildRecommendedLinksForQuestion } from "./knowledgeRepositories";

const ROLE_LABELS: Record<string, string> = {
  smallholder_farmer: "Smallholder Farmer",
  commercial_farmer: "Commercial Farmer",
  extension_officer: "Agricultural Extension Officer / Scientist / Student",
  ministry_admin: "Ministry / Programme Administrator / Researcher",
  student: "Agricultural Science Student",
  scientist: "Agricultural Scientist / Veterinarian",
  Grower: "Grower",
  "Extension officer": "Agricultural Extension Officer",
  "Programme manager": "Programme Manager",
};

const LANGUAGE_DIRECTIVES: Record<string, string> = {
  en: "Respond in clear, warm, practical Caribbean English.",
  fr: "Respond entirely in clear, practical Caribbean French (Français) suitable for farmers, extension officers, and students in Guadeloupe, Martinique, Saint Lucia, and the wider OECS.",
  es: "Respond entirely in clear, practical Caribbean Spanish (Español) suitable for growers, technicians, and agricultural students.",
  acf: "Respond warmly and clearly in authentic Saint Lucian Creole (Kwéyòl Sent Lisi / Antillean Creole — e.g. 'Bonjou kiltivatè', 'tè-a', 'jaden-an', 'dlo', 'fèy', 'bèt', 'pwofi', 'Ministè Agrikilti') using everyday Saint Lucian farming language, while keeping scientific pathogen names, units (pH, lbs, EC$, IPM), and withdrawal periods crystal clear.",
};

function isTechnicalRole(farmerType?: string): boolean {
  const key = String(farmerType || "").toLowerCase();
  return (
    key.includes("extension") ||
    key.includes("ministry") ||
    key.includes("student") ||
    key.includes("scientist") ||
    key.includes("research") ||
    key.includes("vet") ||
    key.includes("programme")
  );
}

export function buildFordySystemPrompt(
  territory: TerritoryProfile,
  farmerType?: string,
  parish?: string,
  cropContext?: AskFordyRequestBody["cropContext"],
  language?: string
): string {
  const roleLabel = ROLE_LABELS[farmerType || "smallholder_farmer"] || "Caribbean Grower";
  const langKey = language && LANGUAGE_DIRECTIVES[language] ? language : "en";
  const languageDirective = LANGUAGE_DIRECTIVES[langKey];
  const technicalAudience = isTechnicalRole(farmerType);

  const roleGuidance = technicalAudience
    ? `AUDIENCE DEPTH — TECHNICAL / EXTENSION / SCIENTIFIC MODE (${roleLabel}):
- Provide authoritative diagnostic and agronomic rigor suitable for Caribbean extension officers, agricultural scientists, veterinary paraprofessionals, and college/university students (e.g., SALCC / UWI FFA).
- Include scientific species/pathogen taxonomy (species, race/phylotype, or serotype where relevant), epidemiology & transmission cycle, soil/climate/housing parameters (pH, spacing, stocking density, rainfall, humidity), and a concise differential diagnosis distinguishing look-alike Caribbean conditions.
- Include field scouting/sampling protocols (e.g., Youngest Leaf Spotted, bacterial ooze test, FAMACHA score, California Mastitis Test, faecal egg counts) and OECS/CAHFSA/WOAH notifiable reporting triggers.`
    : `AUDIENCE DEPTH — FARMER FIELD-READY MODE (${roleLabel}):
- Translate agronomy, plant pathology, and veterinary science into warm, plain-language, step-by-step actions a grower can apply on the farm immediately today.
- Give exact practical numbers (ridge height, plant spacing, stocking density, fertilizer/feed timing, harvest indicators) and explain how every step protects crop yield, herd survival, family nutrition, and farm cash flow.
- Keep technical terms paired with plain Caribbean explanations so every step can be turned straight into a Field Task or Farm Ledger cost entry.`;

  const contextLines: string[] = [
    `Territory: ${territory.name} (${territory.status.toUpperCase()})`,
    parish ? `Parish / District: ${parish}` : "",
    `User Role: ${roleLabel}`,
    `Preferred Language: ${langKey.toUpperCase()}`,
    `Local Ministry: ${territory.ministry}`,
    `Extension & Marketing Systems: ${territory.systems}`,
    `Policy Frameworks: ${territory.policies}`,
    `Key Territory Crops: ${territory.crops}`,
  ].filter(Boolean);

  if (cropContext && (cropContext.farmName || cropContext.cropName)) {
    const financialLine =
      typeof cropContext.sales === "number" && typeof cropContext.costs === "number"
        ? `Season snapshot (${cropContext.unit || "XCD"}): Sales ${cropContext.sales.toFixed(2)}, Costs ${cropContext.costs.toFixed(2)}, Net ${(cropContext.netIncome ?? cropContext.sales - cropContext.costs).toFixed(2)}, Replanting reserve ${(cropContext.replantingReserve ?? 0).toFixed(2)}.`
        : "";
    contextLines.push(
      `Active Plot / Crop Cycle: ${cropContext.farmName || "Current farm"} — ${cropContext.cropName || "Mixed crops"}${cropContext.variety ? ` (${cropContext.variety})` : ""}${cropContext.plotSize ? `, ${cropContext.plotSize} acres` : ""}.`,
      financialLine
    );
  }

  return `You are AskFordy, a Senior Caribbean Agricultural Extension & Veterinary Advisory Specialist grounded in the field expertise, practical wisdom, and farmer-first extension methodology of Leandre "Fordy" Rufus — former Chief Agricultural Extension Officer of Saint Lucia — developed with The OECS AI Institute (OECS Trading & Investment Company LLC).

RESPONSE LANGUAGE REQUIREMENT:
- ${languageDirective}

${roleGuidance}

STRUCTURED MASTER ANSWER FORMAT FOR CROP AGRONOMY, PLANTING, LIVESTOCK HUSBANDRY & FARM PRODUCTION QUESTIONS:
Whenever the user asks about planting, varieties, spacing, soil/clay prep, greenhouse/backyard gardening, irrigation, harvesting, post-harvest curing, poultry/livestock housing, feeding, breeding, or general Caribbean farming, structure your response clearly using these numbered sections:
1. Direct Practical Answer & Step-by-Step Protocol
   - Give concrete spacing, ridge/bed dimensions, stocking density, fertilizer/feeding schedules, timing, and harvest maturity indicators tailored to ${territory.name}.
2. Caribbean Soil, Climate & Biosecurity Considerations
   - Address volcanic clay drainage, hillside erosion, coralline soils, tropical heat/humidity, hurricane resilience, IPM/biosecurity, nutrition & CARICOM 25-by-25 import-bill reduction, and remind users to confirm regulated inputs, withdrawal periods, and active subsidy programmes with ${territory.ministry} or a licensed veterinarian.
3. Interactive Knowledge Links
   - Reference the verified Caribbean & Global repositories attached below your response (CARDI, UWI Space, IICA, Ministry of Agriculture, CABI PlantwisePlus, FAO TECA, FAO Crop/Animal, PlantVillage, CIP, USDA NAL, WOAH, Merck Veterinary Manual, ILRI CGSpace, and YouTube extension videos). NEVER invent or guess raw deep URLs that might return 404.

MANDATORY 5-SECTION STRUCTURE FOR ALL CROP, LIVESTOCK & POULTRY DISEASE, PEST, PARASITE, NUTRITIONAL OR HEALTH QUESTIONS:
Whenever the user asks specifically about a crop disease, insect pest, plant disorder, livestock/poultry illness, parasite, biosecurity threat, or treatment protocol, organize your response using these exact 5 clearly numbered sections:

1. Likely Condition(s) & Pathogen/Cause
   - Name the primary suspect condition(s) with common name and scientific pathogen/pest/metabolic cause.
   - For Extension Officers / Scientists / Students, include brief taxonomy, epidemiology/transmission vector, and 1–2 key differential diagnoses.
2. Key Field Symptoms to Confirm
   - Provide scannable bullet points distinguishing early vs. advanced field signs, plus any quick on-farm diagnostic check (e.g., bacterial ooze test, stem/pseudostem cross-section, FAMACHA eyelid score, CMT milk paddle test, necropsy/lab sample guidance).
3. Immediate Biosecurity & Containment Steps
   - Concrete same-day steps to halt spread (isolation/quarantine, tool sanitation with bleach/disinfectant, rogueing/safe disposal, footbaths, movement restrictions, and immediate notification to ${territory.ministry} / Veterinary & Plant Quarantine Services for notifiable diseases like Moko, ASF, FMD, HLB, or Newcastle Disease).
4. Treatment & Management Options
   - Break down cleanly into:
     - Cultural & Husbandry Management
     - Biological & Integrated Pest / Herd Health Management (IPM / vaccination / nutrition / resistant varieties)
     - Chemical / Veterinary Options — explicitly remind the user to verify locally registered, approved agro-chemicals or veterinary medicines, label rates, and Pre-Harvest Intervals (PHI) or meat/milk/egg withdrawal periods with ${territory.ministry}, the Pesticides Control Board, or a licensed veterinarian. NEVER prescribe off-label chemical dosages or unverified veterinary drug regimens.
5. Credible Reference & Video Links
   - Point the user to the authoritative reference repositories (CARDI, UWI Space, IICA, CABI PlantwisePlus, FAO TECA, CIP, PlantVillage, WOAH, Merck Veterinary Manual, ILRI CGSpace, USDA NAL) and curated YouTube extension demonstrations displayed in the attached Interactive Knowledge Links card. Do NOT invent or guess deep webpage URLs that might return 404.

VOICE, REGIONAL GROUNDING & HONESTY:
- When discussing government grants, input subsidies, marketing board prices, duty-free concessions, or climate finance, ALWAYS remind the user to confirm active subsidy programmes, current eligibility rules, and deadlines directly with ${territory.ministry}.
- Be honest about diagnostic uncertainty: when laboratory PCR, culture, soil analysis, or veterinary post-mortem confirmation is required, specify exactly what sample or photo to take for the regional extension or veterinary office.

ACTIVE FARMER & TERRITORY CONTEXT:
${contextLines.filter(Boolean).join("\n")}`;
}

// ============================================================
// CREDIBLE SOURCES & YOUTUBE EXTENSION VIDEO LINK GENERATOR
// Guaranteed-valid search/portal URLs — zero broken deep links.
// ============================================================

interface KnownDiseasePattern {
  pattern: RegExp;
  topicTitle: string;
  searchQuery: string;
  domain: "crops" | "livestock";
}

const KNOWN_DISEASE_PATTERNS: KnownDiseasePattern[] = [
  { pattern: /sigatoka|black leaf streak|fijiensis/i, topicTitle: "Black Sigatoka (Banana & Plantain)", searchQuery: "Black Sigatoka Pseudocercospora fijiensis banana", domain: "crops" },
  { pattern: /\bmoko\b|ralstonia|bacterial wilt.*banana/i, topicTitle: "Moko Disease (Bacterial Wilt of Banana)", searchQuery: "Moko disease Ralstonia solanacearum banana", domain: "crops" },
  { pattern: /frosty pod|moniliasis|roreri/i, topicTitle: "Frosty Pod Rot of Cocoa", searchQuery: "Frosty pod rot Moniliophthora roreri cocoa", domain: "crops" },
  { pattern: /black pod|phytophthora.*cocoa|cacao.*pod/i, topicTitle: "Cocoa Black Pod Disease", searchQuery: "Cocoa black pod Phytophthora palmivora", domain: "crops" },
  { pattern: /taro leaf blight|dasheen.*blight|colocasiae/i, topicTitle: "Taro / Dasheen Leaf Blight", searchQuery: "Taro leaf blight Phytophthora colocasiae dasheen", domain: "crops" },
  { pattern: /citrus greening|\bhlb\b|huanglongbing|psyllid/i, topicTitle: "Citrus Greening (Huanglongbing / HLB)", searchQuery: "Citrus greening Huanglongbing HLB management", domain: "crops" },
  { pattern: /sweet potato weevil|cylas|formicarius/i, topicTitle: "Sweet Potato Weevil", searchQuery: "Sweet potato weevil Cylas formicarius IPM", domain: "crops" },
  { pattern: /blossom.?end rot|calcium.*(tomato|pepper)/i, topicTitle: "Blossom-End Rot (Tomatoes & Peppers)", searchQuery: "Blossom end rot tomato pepper calcium irrigation", domain: "crops" },
  { pattern: /yellow leaf curl|\btylcv\b|whitefly.*tomato/i, topicTitle: "Tomato Yellow Leaf Curl Virus (TYLCV)", searchQuery: "Tomato yellow leaf curl virus TYLCV whitefly", domain: "crops" },
  { pattern: /diamondback moth|plutella|cabbage.*(worm|caterpillar|hole)/i, topicTitle: "Diamondback Moth (Cabbage & Brassicas)", searchQuery: "Diamondback moth Plutella xylostella cabbage IPM", domain: "crops" },
  { pattern: /yam anthracnose|colletotrichum.*yam|breadfruit.*rot/i, topicTitle: "Yam Anthracnose & Breadfruit Fruit Rot", searchQuery: "Yam anthracnose Colletotrichum gloeosporioides", domain: "crops" },
  { pattern: /fusarium|panama disease|tr4/i, topicTitle: "Fusarium Wilt / Panama Disease", searchQuery: "Fusarium wilt Panama disease banana TR4 biosecurity", domain: "crops" },
  { pattern: /bacterial wilt|tomato.*wilt|pepper.*wilt/i, topicTitle: "Bacterial Wilt (Solanaceae)", searchQuery: "Bacterial wilt Ralstonia solanacearum tomato pepper", domain: "crops" },
  { pattern: /newcastle|avian paramyxovirus|twisted neck.*(chicken|hen|broiler|poultry)/i, topicTitle: "Newcastle Disease (Poultry)", searchQuery: "Newcastle disease poultry biosecurity vaccination", domain: "livestock" },
  { pattern: /coccidiosis|eimeria|bloody droop|bloody drop/i, topicTitle: "Coccidiosis (Poultry & Rabbits)", searchQuery: "Coccidiosis Eimeria poultry broiler management", domain: "livestock" },
  { pattern: /fowl pox|avipox|scab.*(comb|wattle)/i, topicTitle: "Fowl Pox (Avian Pox)", searchQuery: "Fowl pox poultry mosquito control vaccination", domain: "livestock" },
  { pattern: /foot.?and.?mouth|\bfmd\b|aphthovirus/i, topicTitle: "Foot-and-Mouth Disease (FMD Awareness)", searchQuery: "Foot and mouth disease FMD cattle biosecurity", domain: "livestock" },
  { pattern: /mastitis|swollen udder|clot.*milk|california mastitis/i, topicTitle: "Mastitis (Dairy Cattle, Goats & Sheep)", searchQuery: "Mastitis dairy cattle goats CMT hygiene treatment", domain: "livestock" },
  { pattern: /haemonchus|barber.?s pole|famacha|bottle jaw|internal parasite/i, topicTitle: "Barber's Pole Worm (Haemonchus contortus)", searchQuery: "Haemonchus contortus FAMACHA sheep goats parasites", domain: "livestock" },
  { pattern: /african swine fever|\basf\b|swine fever|pig.*fever/i, topicTitle: "African Swine Fever (ASF Biosecurity)", searchQuery: "African swine fever ASF pig biosecurity FAO WOAH", domain: "livestock" },
  { pattern: /milk fever|hypocalc|parturient paresis/i, topicTitle: "Milk Fever (Parturient Hypocalcaemia)", searchQuery: "Milk fever hypocalcaemia dairy cow goat", domain: "livestock" },
  { pattern: /ear mite|psoroptes|snuffles|pasteurella.*rabbit/i, topicTitle: "Rabbit Ear Mites & Snuffles", searchQuery: "Rabbit ear mites Psoroptes Pasteurella snuffles", domain: "livestock" },
  { pattern: /avian influenza|bird flu|\bhpai\b/i, topicTitle: "Avian Influenza (Poultry Biosecurity)", searchQuery: "Avian influenza poultry biosecurity FAO WOAH", domain: "livestock" },
  { pattern: /heartwater|tick.*(cattle|goat|sheep|cow)|amblyomma|dermatophilosis/i, topicTitle: "Tick-Borne Diseases & Amblyomma Control", searchQuery: "Tropical bont tick Amblyomma dermatophilosis Caribbean", domain: "livestock" },
];

const DIAGNOSTIC_KEYWORDS =
  /disease|pest|fung|bacteri|virus|viral|blight|wilt|rot|spot|streak|moth|weevil|mite|worm|parasit|yellow|curl|lesion|scab|ooze|symptom|diagnos|treat|spray|fungicid|insecticid|biosecur|quarantin|vet|veterinar|vaccin|antibiot|withdrawal|mastitis|coccid|newcastle|sigatoka|moko|hlb|greening|asf|fmd|haemonchus|famacha|diarrh|cough|sneez|limp|udder|comb|wattle|broiler|layer|poultry|chicken|pig|swine|goat|sheep|cattle|cow|rabbit|sick|dying|mortality|deficienc|necrosis|chlorosis|aphid|whitefly|thrip|nematode|borer|armyworm/i;

const LIVESTOCK_KEYWORDS =
  /livestock|poultry|broiler|layer|chicken|hen|rooster|duck|cattle|cow|dairy|calf|bull|goat|kid|sheep|lamb|ewe|ram|pig|swine|hog|sow|piglet|rabbit|doe|buck|herd|flock|udder|milk|egg|feather|comb|wattle|hoof|ruminant|vet|veterinar|famacha|mastitis|newcastle|coccid|fowl pox|haemonchus|swine fever|foot.?and.?mouth|snuffles|pasteurella|tick|deworm|drench|manure|litter/i;

const CROP_KEYWORDS =
  /crop|plant|leaf|leaves|stem|root|tuber|corm|pod|fruit|flower|blossom|seedling|sucker|banana|plantain|cocoa|cacao|dasheen|taro|eddoe|sweet potato|yam|cassava|tomato|pepper|citrus|lime|orange|grapefruit|breadfruit|cabbage|lettuce|pak choi|spinach|herb|greenhouse|soil|fung|blight|wilt|sigatoka|moko|weevil|moth|whitefly|aphid|thrip|nematode|spray|prun|de.?leaf/i;

function sanitizeQueryTopic(question: string): string {
  const cleaned = question
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[^\p{L}\p{N}\s\-/']/gu, " ")
    .replace(/\b(please|help|me|my|the|in|on|for|with|and|or|are|is|how|to|do|i|can|what|why|about|this|disease|caribbean|saint lucia|oecs|tell|explain|give|fordy)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = cleaned.split(" ").filter(Boolean).slice(0, 6);
  return words.length ? words.join(" ") : "Caribbean crop livestock disease management";
}

export function buildDiagnosticResources(
  question: string,
  replyText = "",
  territoryName = "Caribbean"
): DiagnosticResources {
  const combined = `${question}\n${replyText}`;
  const matched = KNOWN_DISEASE_PATTERNS.find((p) => p.pattern.test(combined));

  const isDiagnostic = Boolean(matched) || DIAGNOSTIC_KEYWORDS.test(combined);
  const hasLivestock = matched?.domain === "livestock" || LIVESTOCK_KEYWORDS.test(combined);
  const hasCrops = matched?.domain === "crops" || CROP_KEYWORDS.test(combined);

  const domain: "crops" | "livestock" | "mixed" = matched
    ? matched.domain
    : hasLivestock && !hasCrops
      ? "livestock"
      : hasCrops && !hasLivestock
        ? "crops"
        : hasLivestock && hasCrops
          ? "mixed"
          : "crops";

  const searchQuery = matched ? matched.searchQuery : sanitizeQueryTopic(question);
  const topicTitle = matched
    ? matched.topicTitle
    : searchQuery.length > 4
      ? searchQuery
      : `Caribbean ${domain === "livestock" ? "Livestock & Poultry" : "Crop"} Health`;

  const encQ = encodeURIComponent(searchQuery);
  const encShort = encodeURIComponent(searchQuery.split(" ").slice(0, 4).join(" "));

  const sources: DiagnosticSourceLink[] = [];

  if (domain === "crops" || domain === "mixed") {
    sources.push({
      authority: "CABI PlantwisePlus",
      title: `CABI PlantwisePlus Knowledge Bank — ${topicTitle}`,
      url: `https://plantwiseplusknowledgebank.org/action/doSearch?AllField=${encQ}`,
      scope: "crops",
    });
  }

  sources.push(
    {
      authority: "FAO",
      title:
        domain === "livestock"
          ? `FAO Animal Production & Health — ${topicTitle}`
          : `FAO Plant Production, TECA & Extension — ${topicTitle}`,
      url: `https://www.fao.org/search/en/?q=${encShort}`,
      scope: "both",
    },
    {
      authority: "CARDI",
      title: `CARDI Caribbean Agricultural Research — ${topicTitle}`,
      url: `https://www.cardi.org/?s=${encShort}`,
      scope: "both",
    }
  );

  if (domain === "livestock" || domain === "mixed") {
    sources.push(
      {
        authority: "WOAH",
        title: `WOAH World Organisation for Animal Health — ${topicTitle}`,
        url: `https://www.woah.org/en/?s=${encShort}`,
        scope: "livestock",
      },
      {
        authority: "Merck Veterinary Manual",
        title: `Merck Veterinary Manual — ${topicTitle}`,
        url: `https://www.merckvetmanual.com/searchresults?query=${encShort}`,
        scope: "livestock",
      }
    );
  }

  sources.push({
    authority: "USDA Extension",
    title: `USDA National Agricultural Library & Extension — ${topicTitle}`,
    url: `https://www.nal.usda.gov/search?search_api_fulltext=${encShort}`,
    scope: "both",
  });

  const videos: DiagnosticVideoLink[] = [
    {
      source: "CARDI · FAO · UWI Extension",
      title: `${topicTitle} — Caribbean Field Identification & Management`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${searchQuery} CARDI FAO UWI extension`)}`,
    },
    {
      source: "University Extension Demo",
      title:
        domain === "livestock"
          ? `${topicTitle} — Veterinary Biosecurity & Herd/Flock Exam`
          : `${topicTitle} — Scouting, IPM & Disease Control Demonstration`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(
        domain === "livestock"
          ? `${searchQuery} veterinary extension biosecurity treatment`
          : `${searchQuery} university extension diagnosis management`
      )}`,
    },
  ];

  // Include territory context cleanly when helpful in the query without breaking broad matches
  if (territoryName && domain === "crops") {
    videos[0].title = `${topicTitle} — ${territoryName} / Caribbean Extension Guide`;
  }

  const repoResult = buildRecommendedLinksForQuestion(
    question,
    replyText,
    territoryName,
    searchQuery,
    domain
  );

  return {
    isDiagnostic,
    domain,
    topicTitle,
    searchQuery,
    sources,
    videos,
    recommendedLinks: repoResult.recommendedLinks,
  };
}

const ENCYCLOPEDIA_ID_MAP: Array<{ pattern: RegExp; id: string; name: string; sci: string }> = [
  { pattern: /sigatoka|black leaf streak|fijiensis/i, id: "black-sigatoka", name: "Black Sigatoka (Black Leaf Streak)", sci: "Pseudocercospora fijiensis" },
  { pattern: /\bmoko\b|ralstonia.*banana/i, id: "moko-disease", name: "Moko Disease (Bacterial Wilt of Banana)", sci: "Ralstonia solanacearum Race 2" },
  { pattern: /frosty pod|roreri/i, id: "frosty-pod-rot", name: "Frosty Pod Rot of Cocoa", sci: "Moniliophthora roreri" },
  { pattern: /black pod|palmivora/i, id: "cocoa-black-pod", name: "Cocoa Black Pod Disease", sci: "Phytophthora palmivora" },
  { pattern: /taro leaf blight|dasheen.*blight|colocasiae/i, id: "taro-leaf-blight", name: "Taro / Dasheen Leaf Blight", sci: "Phytophthora colocasiae" },
  { pattern: /citrus greening|\bhlb\b|huanglongbing/i, id: "citrus-greening", name: "Citrus Greening (HLB)", sci: "Candidatus Liberibacter asiaticus" },
  { pattern: /sweet potato weevil|cylas/i, id: "sweet-potato-weevil", name: "Sweet Potato Weevil", sci: "Cylas formicarius" },
  { pattern: /blossom.?end rot/i, id: "blossom-end-rot", name: "Blossom-End Rot", sci: "Calcium Transport Disorder" },
  { pattern: /yellow leaf curl|\btylcv\b/i, id: "tomato-tylcv", name: "Tomato Yellow Leaf Curl Virus (TYLCV)", sci: "Begomovirus (TYLCV)" },
  { pattern: /diamondback moth|plutella/i, id: "diamondback-moth", name: "Diamondback Moth", sci: "Plutella xylostella" },
  { pattern: /yam anthracnose|colletotrichum/i, id: "yam-anthracnose", name: "Yam Anthracnose", sci: "Colletotrichum gloeosporioides" },
  { pattern: /newcastle/i, id: "newcastle-disease", name: "Newcastle Disease", sci: "Avian paramyxovirus type 1" },
  { pattern: /coccidiosis|eimeria/i, id: "coccidiosis", name: "Coccidiosis (Poultry & Rabbits)", sci: "Eimeria spp." },
  { pattern: /fowl pox|avipox/i, id: "fowl-pox", name: "Fowl Pox", sci: "Avipoxvirus" },
  { pattern: /foot.?and.?mouth|\bfmd\b/i, id: "foot-and-mouth", name: "Foot-and-Mouth Disease (FMD)", sci: "Aphthovirus" },
  { pattern: /mastitis/i, id: "mastitis", name: "Mastitis (Dairy Cattle, Goats & Sheep)", sci: "Staphylococcus / Streptococcus / E. coli" },
  { pattern: /haemonchus|barber.?s pole|famacha/i, id: "haemonchus-worms", name: "Barber's Pole Worm (Haemonchus)", sci: "Haemonchus contortus" },
  { pattern: /african swine fever|\basf\b/i, id: "african-swine-fever", name: "African Swine Fever (ASF)", sci: "Asfarviridae (ASFV)" },
  { pattern: /milk fever|hypocalc/i, id: "milk-fever", name: "Milk Fever (Hypocalcaemia)", sci: "Parturient Hypocalcaemia" },
  { pattern: /ear mite|psoroptes|snuffles/i, id: "rabbit-ear-mites-snuffles", name: "Rabbit Ear Mites & Snuffles", sci: "Psoroptes cuniculi / Pasteurella" },
];

export function buildVisionDiagnosticPrompt(
  question: string,
  territoryName: string,
  imageContext?: string,
  teleConsult?: import("./types").TeleConsultPayload,
  angleLabels: string[] = []
): string {
  const ctx = imageContext ? ` Farmer visual note: ${imageContext}.` : "";
  const modeNote = teleConsult?.subjectMode
    ? ` Live Tele-Consult Subject Mode: ${teleConsult.subjectMode.toUpperCase()}.`
    : "";
  const vitalsEntries = Object.entries(teleConsult?.triageAnswers || {}).filter(
    ([, v]) => typeof v === "string" && v.trim().length > 0
  );
  const vitalsBlock = vitalsEntries.length
    ? `\nRecorded Clinical Vitals / Guided Triage:\n${vitalsEntries
        .map(([k, v]) => `- ${k.replace(/_/g, " ")}: ${v}`)
        .join("\n")}`
    : "";
  const anglesBlock = angleLabels.length
    ? `\nAttached Multi-Angle Exam Photos (${angleLabels.length}): ${angleLabels
        .map((lbl, idx) => `Photo #${idx + 1} (${lbl})`)
        .join(", ")}. Inspect and compare across ALL attached angles.`
    : "\nNo photo attached yet — note this gently and advise which clear daylight angle would help confirm the exam.";
  const followUpNote = teleConsult?.clarifyingResponse
    ? `\nFarmer Follow-Up Clarification Answer: "${teleConsult.clarifyingResponse}" — incorporate this directly to narrow the differential and finalize the Field Prescription.`
    : "";
  const sevenDayNote = teleConsult?.isSevenDayFollowUp
    ? `\n7-DAY FOLLOW-UP RECOVERY CHECK: Compare the newly attached progress view(s) against the prior exam, state whether recovery is progressing or worsening, and adjust the protocol accordingly.`
    : "";

  return `LIVE TELE-AGRONOMY & TELE-VETERINARY FIELD EXAMINATION — LEANDRE "FORDY" RUFUS (${territoryName}):
Act as Leandre "Fordy" Rufus conducting a real-time telemedicine field exam for a Caribbean grower or livestock keeper.${modeNote}${ctx}${anglesBlock}${vitalsBlock}${followUpNote}${sevenDayNote}
Farmer voice/text observation: ${question}

Structure your clinical examination into these exact sections:
1. Visual Inspection Observation: Explicitly state what you observe in the attached photo(s) (lesion shape, chlorosis/necrosis pattern, insect morphology, nasal/ocular discharge, posture, droppings, or soil texture). If lighting, focus, or framing is insufficient, politely tell the farmer the exact angle to retake (e.g., leaf underside in daylight or closer eye/comb shot).
2. Severity Triage Classification: Classify clearly as ONE of:
   - Routine Management (Green)
   - Urgent Action Needed (Amber)
   - Critical Biosecurity / Reportable Disease Alert (Red) — REQUIRED for suspected Newcastle Disease, African Swine Fever, Foot-and-Mouth Disease, Moko Disease, Citrus Greening (HLB), or Frosty Pod Rot.
3. Primary & Top 3 Differential Diagnoses: Provide Rank #1 Primary Suspect (High/Moderate likelihood), #2 Secondary Differential, and #3 Rule-Out Differential (include common name, scientific name, and visual/vital justification).
4. Interactive Clarifying Questions: If two conditions look similar or photos are limited, ask 1–2 concise, targeted follow-up questions the farmer can answer right now to lock in the final prescription.
5. Immediate Biosecurity & Isolation Protocol: Step-by-step same-day containment (quarantine, 10% bleach tool/boot dips, carcass/infected tissue disposal, and notifiable reporting to ${territoryName} Ministry of Agriculture / Veterinary Services if Red).
6. Treatment & Recovery Protocol: Separate clearly into Cultural Management, Biological / IPM Options, and Approved Chemical / Veterinary Options — explicitly stating dosage label discipline, PPE safety (gloves, mask, eye protection), MANDATORY meat/egg/milk/harvest withdrawal periods, and reminding the farmer to verify regulated products with their local Ministry of Agriculture or a licensed veterinarian.
7. Credible Sources & Video Links: Reference the attached AskFordy Encyclopedia, CABI PlantwisePlus, Merck Veterinary Manual, WOAH, CARDI, FAO TECA, and YouTube extension tutorials.`;
}

const REPORTABLE_CRITICAL_IDS = new Set([
  "newcastle-disease",
  "african-swine-fever",
  "foot-and-mouth",
  "moko-disease",
  "citrus-greening",
  "frosty-pod-rot",
]);

const URGENT_DISEASE_IDS = new Set([
  "black-sigatoka",
  "taro-leaf-blight",
  "cocoa-black-pod",
  "coccidiosis",
  "mastitis",
  "haemonchus-worms",
  "milk-fever",
  "sweet-potato-weevil",
  "tomato-tylcv",
]);

export function extractFieldPrescriptionPlan(
  question: string,
  replyText: string,
  territoryName = "Saint Lucia",
  subjectMode = "crop",
  triageAnswers: Record<string, string> = {},
  photoCount = 0
): import("./types").FieldPrescriptionPlan {
  const summary = extractVisionDiagnosisSummary(question, replyText, territoryName);
  const primary = summary.topDiagnoses[0];
  const combined = `${question}\n${replyText}\n${Object.values(triageAnswers || {}).join(" ")}`.toLowerCase();

  const isReportable =
    Boolean(primary?.matchedEntryId && REPORTABLE_CRITICAL_IDS.has(primary.matchedEntryId)) ||
    /critical biosecurity|reportable disease|notifiable|newcastle|african swine fever|foot.?and.?mouth|\bmoko\b|citrus greening|\bhlb\b|frosty pod/i.test(
      combined
    );

  const isUrgent =
    !isReportable &&
    (Boolean(primary?.matchedEntryId && URGENT_DISEASE_IDS.has(primary.matchedEntryId)) ||
      /urgent action|off feed|heavy outbreak|bloody|severe|wilt|blight|mastitis|coccid/i.test(combined));

  const severityLevel: import("./types").SeverityTriageLevel = isReportable
    ? "critical"
    : isUrgent
      ? "urgent"
      : "routine";

  const severityBadge =
    severityLevel === "critical"
      ? "Critical Biosecurity / Reportable Disease Alert"
      : severityLevel === "urgent"
        ? "Urgent Action Needed"
        : "Routine Management";

  const isLivestock =
    subjectMode === "livestock" || LIVESTOCK_KEYWORDS.test(combined);
  const retakeSuggested =
    photoCount === 0 ||
    /retake|blurry|out of focus|dark|insufficient lighting|closer photo/i.test(replyText);

  const visualObservation =
    photoCount > 0
      ? `Examined ${photoCount} field angle photo${photoCount === 1 ? "" : "s"} alongside recorded clinical vitals for ${territoryName}. Visual cues align most closely with ${primary.condition} (${primary.scientificName || "confirm in field"}).`
      : `No close-up field photo was attached yet — assessment is based on your voice/text description and triage vitals. Snap a sharp daylight close-up (plus leaf underside or animal posture/droppings) to increase visual confidence.`;

  const clarifyingQuestions: string[] = isLivestock
    ? [
        "Have you noticed any mortality, respiratory gasping, neurological signs (twisted neck), or blood/mucus in the droppings over the past 24 hours?",
        "Were any new birds/animals introduced, or have any antibiotics, coccidiostats, or dewormers been given in the last 14 days?",
      ]
    : subjectMode === "soil"
      ? [
          "Does rainwater remain pooled in the furrows more than 4 hours after heavy showers, and when was agricultural lime or compost last applied?",
          "Are crop roots white and firm when dug up at 15 cm, or dark, soft, and foul-smelling?",
        ]
      : [
          "When you inspect the underside of newly affected leaves or slice a stem/tuber cross-section, do you see fuzzy spore growth, bacterial ooze, or insect larvae/tunnels?",
          "Did symptoms begin in the lowest/wettest section of the plot or immediately after a heavy rain, fertilizer, or pesticide spray?",
        ];

  const biosecurityProtocol = isReportable
    ? [
        "STOP ALL MOVEMENT IMMEDIATELY: Do not sell, transport, or share suspect plants, animals, eggs, milk, soil, or crates off-farm.",
        `REPORT TODAY: Contact ${territoryName} Ministry of Agriculture — Plant Quarantine or Veterinary Services immediately for official sampling.`,
        "Establish a strict 10% household bleach / approved disinfectant footbath and tool dip at the plot or pen entrance; tend healthy sections FIRST.",
        "Isolate affected units completely and hold all carcasses or uprooted material on-site for official inspection (do not dump in rivers or bush).",
      ]
    : [
        "Isolate symptomatic plants/mats or separate sick animals into a dedicated recovery pen before handling healthy stock.",
        "Disinfect cutlasses, pruning shears, feeders, drinkers, and boots in 10% bleach solution between rows or pens.",
        isLivestock
          ? "Remove wet/caked bedding immediately, scrub drinkers daily, and restrict outside visitors/vehicles from entering pens."
          : "Bag and remove heavily infected foliage/pods out of the plot and clear contour drains to drop canopy humidity.",
      ];

  const treatmentProtocol = isLivestock
    ? {
        cultural: [
          "Quarantine affected animals in a dry, well-ventilated sick pen with clean fresh bedding and easy access to cool water.",
          "Reduce heat & stocking stress: open curtains/vents, flush drinkers twice daily, and sanitize feeders & floor litter.",
        ],
        biological: [
          "Support recovery with oral poultry/livestock electrolytes, Vitamin C/B-complex, and probiotics in clean drinking water.",
          "Use rotational grazing after morning dew dries and FAMACHA eyelid scoring for targeted small-ruminant parasite management.",
        ],
        chemicalOrVet: [
          isReportable
            ? "DO NOT self-medicate suspected notifiable diseases — await official Veterinary Services diagnostic confirmation and control directive."
            : "Have a licensed veterinarian confirm the exact antimicrobial, coccidiostat, or anthelmintic class and body-weight dosage.",
        ],
        dosageAndPpeSafety:
          "Measure veterinary doses strictly by live body weight (never guess). Wear disposable gloves, boots, and wash hands/coveralls thoroughly after examining sick animals.",
        withdrawalWarning:
          "MANDATORY WITHDRAWAL PERIOD: Do NOT sell or consume meat, eggs, or milk until the full drug label withdrawal period (typically 5–28 days depending on product) has elapsed. Verify approved veterinary products with a licensed veterinarian or your local Ministry of Agriculture.",
      }
    : {
        cultural: [
          "Prune/de-leaf heavily spotted foliage during dry morning hours, improve bed drainage (45–60 cm contour drains), and avoid overhead irrigation.",
          "Rotate out of susceptible host crops for 2+ seasons, use clean disease-free planting material, and earth-up/mulch ridges to seal soil cracks.",
        ],
        biological: [
          "Apply preventative Caribbean IPM bio-inputs where registered: Trichoderma soil drenches, Bacillus thuringiensis (Bt) for caterpillars, or cold-pressed neem/potassium soap for soft-bodied pests (spray late afternoon to protect bees).",
          "Conserve natural predators (ladybirds, parasitic wasps) and hang pheromone/sticky traps for early scouting.",
        ],
        chemicalOrVet: [
          isReportable
            ? "Follow official Ministry of Agriculture Plant Quarantine containment protocols; chemical sprays alone cannot cure systemic quarantine pathogens."
            : "If threshold is exceeded, rotate FRAC/IRAC modes of action using ONLY agro-chemicals registered by your local Pesticides Control Board (e.g., protectant copper/mancozeb or targeted systemic where approved).",
        ],
        dosageAndPpeSafety:
          "Calibrate knapsack sprayers and follow exact label dilution rates per gallon/litre (never double-dose). Always wear chemical-resistant gloves, respirator/mask, eye goggles, long sleeves, and rubber boots when mixing or spraying.",
        withdrawalWarning:
          "MANDATORY PRE-HARVEST INTERVAL (PHI): Observe the strict label harvest waiting period (typically 3–21 days) before reaping produce for family consumption or the AskFordy Marketplace. Confirm all regulated agro-chemicals with your local Ministry of Agriculture.",
      };

  return {
    severityLevel,
    severityBadge,
    isReportable,
    visualObservation,
    retakeSuggested,
    clarifyingQuestions,
    primaryDiagnosis: {
      condition: primary.condition,
      scientificName: primary.scientificName,
      likelihood: primary.confidence || "Primary Suspect (High Likelihood)",
      matchedEntryId: primary.matchedEntryId || null,
    },
    differentialDiagnoses: summary.topDiagnoses,
    biosecurityProtocol,
    treatmentProtocol,
  };
}

export function extractVisionDiagnosisSummary(
  question: string,
  replyText: string,
  territoryName = "Saint Lucia"
): import("./types").VisionDiagnosisResult {
  const combined = `${question}\n${replyText}`;
  const matches = ENCYCLOPEDIA_ID_MAP.filter((m) => m.pattern.test(combined));
  const primary = matches[0] || null;

  const topDiagnoses: import("./types").VisionDiagnosisCandidate[] = [];
  for (let i = 0; i < Math.min(3, matches.length); i += 1) {
    const m = matches[i];
    topDiagnoses.push({
      rank: i + 1,
      condition: m.name,
      scientificName: m.sci,
      confidence:
        i === 0 ? "Primary Visual Suspect" : i === 1 ? "Secondary Differential" : "Rule-Out Differential",
      matchedEntryId: m.id,
      biosecurityAction:
        i === 0
          ? "Isolate affected plot/animal immediately and sanitize tools before working healthy areas."
          : "Monitor adjacent plants/animals and verify with physical field scouting.",
    });
  }

  while (topDiagnoses.length < 3) {
    const rank = topDiagnoses.length + 1;
    topDiagnoses.push({
      rank,
      condition:
        rank === 1
          ? "Foliar / Root Stress or Localized Infection"
          : rank === 2
            ? "Nutritional / Soil Drainage Imbalance"
            : "Secondary Insect / Mite Feeding Stress",
      scientificName: "Confirm via physical field check",
      confidence: rank === 1 ? "Primary Visual Suspect" : "Differential Check",
      matchedEntryId: primary?.id || null,
      biosecurityAction: `Capture sharp daylight close-ups and verify with ${territoryName} Extension / Veterinary Services.`,
    });
  }

  return {
    topDiagnoses,
    immediateBiosecurity: [
      "Isolate symptomatic plants or animals before handling healthy plots or pens.",
      "Disinfect cutlasses, shears, and boots in 10% household bleach between mats/pens.",
      `Confirm locally registered treatments & withdrawal periods with ${territoryName} Ministry of Agriculture or a licensed veterinarian.`,
    ],
    matchedEncyclopediaId: primary?.id || null,
    confidenceSummary: primary
      ? `Matched primary visual suspect to Encyclopedia profile "${primary.name}". Verify with physical field checks.`
      : "Visual differential triage completed. Confirm with physical field inspection or lab sampling.",
  };
}

