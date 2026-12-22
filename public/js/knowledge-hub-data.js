/**
 * AskJACS Caribbean & Global Agricultural Encyclopedia — Complete 27-Species Knowledge Hub
 * Covers:
 *  A. 19 Caribbean Crops & Root/Tree Systems (Sweet Potato, Dasheen/Taro, Eddoes, Tannia, Yams,
 *     Cassava, Bananas & Plantains, Cocoa, Breadfruit, Citrus, Tomatoes, Sweet & Hot Peppers,
 *     Cabbage, Lettuce, Cucumber, Watermelon, Pumpkin, Pineapple, Passion Fruit)
 *  B. 8 Caribbean Livestock & Poultry Species (Broiler Poultry, Layer Hens, Cattle Dairy & Beef,
 *     Sheep / Barbados Blackbelly Hair Sheep, Goats, Pigs, Rabbits, Beekeeping)
 *
 * Every species is structured into 5 interactive sub-tabs:
 *  1. overview   — Overview & Varieties
 *  2. guide      — Planting / Husbandry Guide
 *  3. health     — Pests, Diseases & Disorders
 *  4. media      — Visual & Video Gallery
 *  5. literature — Verified World & Regional Literature (14 Premier Repositories)
 */

import {
  buildRepositoryLinks,
  buildRecommendedLinksForQuestion,
} from "./knowledgeRepositories.js";

export const KNOWLEDGE_HUB_SUBTABS = [
  { id: "overview", label: "Overview & Varieties", icon: "🌱" },
  { id: "guide", label: "Planting / Husbandry Guide", icon: "📋" },
  { id: "health", label: "Pests, Diseases & Disorders", icon: "🩺" },
  { id: "media", label: "Visual & Video Gallery", icon: "🎬" },
  { id: "literature", label: "Verified World & Regional Literature", icon: "🏛️" },
];

export const CROP_KNOWLEDGE_CATALOG = [
  {
    id: "sweet-potato",
    domain: "crops",
    subGroup: "Root & Tuber Crops",
    isRootCrop: true,
    name: "Sweet Potato",
    localNames: "Patat · Batata",
    scientificName: "Ipomoea batatas",
    photoUrl: "/images/produce/sweet_potato.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "3.5 – 4.5 months (105–135 days)",
    expectedYield: "12,000 – 18,000 lbs / acre (13 – 20 t/ha)",
    nutritionImportBillNote:
      "Orange-fleshed varieties supply critical Vitamin A and complex carbohydrates, directly replacing imported Irish potatoes and processed starches under CARICOM 25-by-25.",
    overview: {
      varieties: [
        "Beauregard / Covington (Orange-fleshed, high beta-carotene, 110 days)",
        "CARDI Red / Black Rock / St. Vincent Purple (Firm white/cream flesh, strong supermarket demand)",
        "Chicken Foot & Uplifter (Resilient Caribbean smallholder cultivars)",
      ],
      climateAndSoil:
        "Warm tropical climate (24–30°C), full sun, 750–1,200 mm annual rainfall. Thrives in well-drained sandy loam to volcanic clay loam at pH 5.5–6.5. On heavy Caribbean clay soils, HIGH ridges (35–45 cm) are essential to prevent waterlogging and soil cracking.",
      marketUse: "Fresh table market (Massy, RAM's, hotels), fries/chips agro-processing, and livestock vine forage.",
    },
    guide: {
      diagramLabel: "High-Ridge Clay Soil Layout",
      diagramSpacing: "90–100 cm between ridges × 30 cm along ridge",
      diagramDepth: "35–45 cm high ridge · bury 2–3 vine nodes",
      landPrepOrHousing: [
        "Plough and rotavate to 25–30 cm, incorporating 4–6 tonnes/acre of well-rotted compost or pen manure to loosen clay structure.",
        "Form high, firm ridges or mounds 35–45 cm tall and 90–100 cm apart along hillside contours to prevent erosion and root suffocation.",
        "Pre-irrigate or plant at the onset of light rains so soil settles firmly around cuttings without crusting.",
      ],
      spacingOrStocking: "90–100 cm between ridges × 30 cm between plants (~13,000–14,500 slips/acre).",
      propagationOrBreeding:
        "Use disease-free 25–30 cm apical (tip) vine cuttings taken from clean nursery plots—never from weevil-infested old fields. Bury 2–3 nodes at a 45° angle, leaving 2–3 leaves above soil.",
      fertilizationOrFeeding: [
        "Basal (at ridging): Apply 150–200 lbs/acre of high-potassium NPK (e.g. 12-12-17+2MgO or 8-16-24); avoid excess nitrogen which produces lush vines and tiny roots.",
        "Week 5–6 (before vines close canopy): Side-dress 100 lbs/acre Potassium Sulphate or 12-12-17 and mould up (earth up) soil over exposed crowns.",
      ],
      waterManagement: [
        "Maintain even soil moisture during Weeks 1–8 (root initiation & bulking) via drip or furrow irrigation; stop heavy watering 2–3 weeks before harvest to prevent cracking and rot.",
        "Crucial on clay soil: keep soil surface mulched or earthed up so dry-season cracks never open pathways for Sweet Potato Weevil.",
      ],
      harvestAndPostHarvest: [
        "Harvest at 105–135 days when leaves begin yellowing and sap from a cut tuber dries quickly without turning black.",
        "Lift gently with a fork on dry mornings without skinning; cure in a warm, shaded, ventilated room (29–30°C, 85% RH) for 5–7 days to heal skins and triple shelf life.",
      ],
    },
    relatedDiseaseIds: ["sweet-potato-weevil"],
    issues: [
      {
        name: "Sweet Potato Weevil (Cylas formicarius)",
        category: "Pest/Parasite",
        earlySigns: "Tiny feeding punctures on vine stems near the crown and shallow tunnels on exposed upper tuber shoulders.",
        advancedSigns: "Spongy, dark frass-filled galleries throughout flesh giving a bitter, unmarketable terpene odour.",
        management: "Plant clean tip cuttings, earth up ridges at weeks 4 & 8 to seal clay cracks, deploy sex-pheromone traps (2–4/acre), harvest promptly, and rotate with legumes or corn.",
      },
      {
        name: "Sweet Potato Virus Disease (SPVD) & Leaf Spot",
        category: "Viral",
        earlySigns: "Stunted shoots, vein clearing, pale mosaic mottling, and curled narrow leaves.",
        advancedSigns: "Severe dwarfing and 50–80% reduction in marketable storage roots.",
        management: "Rogue infected plants immediately, control whiteflies/aphids, and source clean tissue-culture nursery vines via CARDI or Ministry nurseries.",
      },
      {
        name: "Potassium Deficiency / Root Cracking",
        category: "Nutritional/Metabolic",
        earlySigns: "Yellowing and scorching along older leaf margins; thin pencil-like roots.",
        advancedSigns: "Longitudinal cracks on tubers after sudden rain following drought.",
        management: "Maintain consistent drip irrigation and balanced K:N nutrition (2:1 potassium-to-nitrogen ratio).",
      },
    ],
    videos: [
      { title: "Sweet Potato High-Ridge Planting & Weevil IPM", source: "CARDI / CIP", url: "https://www.youtube.com/results?search_query=Sweet+potato+planting+ridge+weevil+IPM+CARDI+CIP" },
      { title: "Curing & Post-Harvest Handling of Sweet Potatoes", source: "FAO / UWI", url: "https://www.youtube.com/results?search_query=Sweet+potato+curing+post+harvest+FAO+extension" },
    ],
  },
  {
    id: "dasheen-taro",
    domain: "crops",
    subGroup: "Root & Tuber Crops",
    isRootCrop: true,
    name: "Dasheen (Taro)",
    localNames: "Dachin · Malanga · Colocasia",
    scientificName: "Colocasia esculenta",
    photoUrl: "/images/produce/dasheen_taro.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "8 – 10 months",
    expectedYield: "14,000 – 22,000 lbs / acre (15 – 24 t/ha)",
    nutritionImportBillNote:
      "Premier Saint Lucian and Dominican export & domestic staple rich in dietary fibre, potassium, and Vitamin B6; leaves provide iron-rich callaloo greens.",
    overview: {
      varieties: [
        "White / Blue Dasheen (Saint Lucia & Dominica export standard, dense creamy-grey flesh)",
        "Purple / Pink Dasheen (High-antioxidant regional speciality)",
        "TLB-Tolerant Pacific/CARDI Selections (Evaluated for Taro Leaf Blight resilience)",
      ],
      climateAndSoil:
        "Humid tropical valleys and wet hillsides (1,800–2,500+ mm rain/yr, 24–30°C). Tolerates heavy moisture-retentive volcanic soils at pH 5.5–6.5 with rich organic matter.",
      marketUse: "Fresh corms for domestic supermarkets, regional/UK diaspora export, frozen vacuum-packed chunks, and callaloo leaves.",
    },
    guide: {
      diagramLabel: "Wetland / Hillside Dasheen Spacing",
      diagramSpacing: "90 cm rows × 60 cm in-row",
      diagramDepth: "Plant clean huli (corm-top) 12–15 cm deep",
      landPrepOrHousing: [
        "Clear bush cleanly without burning topsoil; dig contour drains on slopes to move excess storm runoff without washing out beds.",
        "Incorporate generous compost/pen manure (5–8 tonnes/acre) into planting holes or deep furrows.",
      ],
      spacingOrStocking: "90 cm × 60 cm (~7,400 plants/acre) or 75 cm × 75 cm for large export corms.",
      propagationOrBreeding:
        "Plant healthy 'huli' (top 2–3 cm of mother corm plus 20–25 cm of trimmed petiole) or disease-free suckers dipped in clean water/approved bio-fungicide.",
      fertilizationOrFeeding: [
        "Month 1: 150 lbs/acre NPK 12-24-12 or 15-15-15 plus organic mulch around each plant.",
        "Months 3 & 5: Side-dress 150 lbs/acre high-potassium NPK (12-12-17+2MgO) and de-sucker excess side shoots to concentrate energy into the main marketable corm.",
      ],
      waterManagement: [
        "Dasheen requires consistent moisture throughout its 8–10 month cycle; mulch heavily with banana trash or gliricidia prunings during dry spells.",
      ],
      harvestAndPostHarvest: [
        "Harvest at 8–10 months when lower leaves yellow and corm crown rises above soil; pull cleanly without bruising.",
        "Trim roots and leave 5 cm of petiole; wash in clean running water, air-dry in shade, and pack in ventilated crates to prevent storage soft rot.",
      ],
    },
    relatedDiseaseIds: ["taro-leaf-blight"],
    issues: [
      {
        name: "Taro Leaf Blight (Phytophthora colocasiae)",
        category: "Fungal",
        earlySigns: "Water-soaked purplish-brown circular leaf spots exuding amber droplets in morning dew.",
        advancedSigns: "Rapidly expanding coalescing lesions collapsing entire petioles within 5–7 days in wet weather.",
        management: "Prune and bag first spotted leaves immediately, widen spacing for airflow, rotate fields, and confirm Ministry-approved protectant/oomycete fungicides.",
      },
      {
        name: "Pythium Corm Soft Rot",
        category: "Fungal",
        earlySigns: "Stunted yellowing plants and soft foul-smelling basal decay.",
        advancedSigns: "Complete liquefaction of corms in stagnant anaerobic pockets.",
        management: "Improve bed drainage, avoid injured setts, and apply Trichoderma-enriched compost at planting.",
      },
      {
        name: "Dasheen Mosaic Virus (DsMV)",
        category: "Viral",
        earlySigns: "Feather-like pale green/yellow patterns along leaf veins.",
        advancedSigns: "Distorted narrowed leaves and smaller corms.",
        management: "Select virus-free mother plants only and manage aphid vectors with soap/neem sprays.",
      },
    ],
    videos: [
      { title: "Dasheen Production & Taro Leaf Blight Management", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=Dasheen+taro+cultivation+leaf+blight+CARDI+FAO" },
      { title: "Export-Grade Dasheen Post-Harvest Handling", source: "UWI / Ministry", url: "https://www.youtube.com/results?search_query=Dasheen+post+harvest+export+Caribbean+agriculture" },
    ],
  },
  {
    id: "eddoes",
    domain: "crops",
    subGroup: "Root & Tuber Crops",
    isRootCrop: true,
    name: "Eddoes",
    localNames: "Chou Chin · Small Taro",
    scientificName: "Colocasia esculenta var. antiquorum",
    photoUrl: "/images/produce/dasheen_taro.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "6 – 8 months",
    expectedYield: "10,000 – 15,000 lbs / acre",
    nutritionImportBillNote:
      "Fast-maturing, climate-resilient secondary corm crop that thrives on drier hillsides than dasheen and provides year-round rural household starch security.",
    overview: {
      varieties: [
        "Barbados / St. Vincent White Eddoe (Smooth round cormels, prized in supermarkets)",
        "Chinese / Purple-bud Eddoe (High cormel count per hill)",
      ],
      climateAndSoil:
        "More drought-tolerant than dasheen; prefers well-drained loams and sandy clays (pH 5.5–6.8) with 1,200–1,800 mm rainfall.",
      marketUse: "Soups, stews, boiled ground provisions, and UK/North American Caribbean diaspora exports.",
    },
    guide: {
      diagramLabel: "Raised-Bed Eddoe Moulding",
      diagramSpacing: "90 cm rows × 45 cm in-row",
      diagramDepth: "Plant 40–60 g clean cormels 8–10 cm deep",
      landPrepOrHousing: [
        "Form 25–30 cm raised beds or ridges incorporating composted manure so side cormels expand freely without deformity.",
      ],
      spacingOrStocking: "90 cm × 45 cm (~10,000 plants/acre).",
      propagationOrBreeding: "Use clean, firm medium cormels (40–60 g) free of soft rot or nematode lesions.",
      fertilizationOrFeeding: [
        "Apply 150 lbs/acre 12-24-12 at planting; top-dress 150 lbs/acre 12-12-17 at Weeks 8 and 14 followed by moulding up soil around the base.",
      ],
      waterManagement: ["Keep evenly moist during cormel initiation (Months 2–5); withhold irrigation 3 weeks prior to harvest."],
      harvestAndPostHarvest: ["Harvest at 6–8 months as foliage dies back; brush off dry soil (avoid excessive washing if storing), cure 3–4 days in shade."],
    },
    relatedDiseaseIds: ["taro-leaf-blight"],
    issues: [
      {
        name: "Taro Leaf Blight & Root-Knot Nematodes",
        category: "Pest/Parasite",
        earlySigns: "Leaf spots in rainy weeks; bumpy corky skin on harvested cormels.",
        advancedSigns: "Dry corky rot in storage and premature defoliation.",
        management: "Rotate with sweet corn or legumes, use clean seed cormels, and apply organic mulch/compost to suppress nematodes.",
      },
    ],
    videos: [
      { title: "Eddoes & Tannia Ridge Cultivation in the Caribbean", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=Eddoes+cultivation+Caribbean+CARDI+agriculture" },
    ],
  },
  {
    id: "tannia",
    domain: "crops",
    subGroup: "Root & Tuber Crops",
    isRootCrop: true,
    name: "Tannia",
    localNames: "Chou Karaïb · Cocoyam · Malanga",
    scientificName: "Xanthosoma sagittifolium",
    photoUrl: "/images/produce/dasheen_taro.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "9 – 12 months",
    expectedYield: "11,000 – 16,000 lbs / acre",
    nutritionImportBillNote:
      "High-value traditional Caribbean cocoyam with superior dry-matter texture and strong supermarket & export prices.",
    overview: {
      varieties: [
        "White Tannia (Creamy firm flesh, widely grown in Saint Lucia & Dominica)",
        "Pink / Red Tannia (Rich flavour, strong culinary demand)",
        "Yellow Tannia (High-carotenoid specialty line)",
      ],
      climateAndSoil:
        "Warm humid tropics (24–29°C), tolerates light partial shade (ideal intercrop with young cocoa/bananas). Requires WELL-DRAINED fertile loams at pH 5.5–6.5—never waterlogged soil.",
      marketUse: "Roasted/boiled ground provisions, flour/chips processing, and diaspora exports.",
    },
    guide: {
      diagramLabel: "Well-Drained Tannia Mound System",
      diagramSpacing: "100 cm × 75–90 cm",
      diagramDepth: "Plant clean head-setts 10–12 cm deep on raised ridges",
      landPrepOrHousing: [
        "Build raised 30 cm ridges with deep perimeter drains; waterlogging rapidly triggers Pythium Tannia Rapid Yellowing Disease.",
      ],
      spacingOrStocking: "100 cm × 80 cm (~5,000 plants/acre).",
      propagationOrBreeding: "Use clean mother-corm head pieces (100–150 g) or disease-free cormels from healthy fields with zero history of root rot.",
      fertilizationOrFeeding: [
        "Apply 5 tonnes/acre compost + 150 lbs/acre 12-24-12 at Month 1; side-dress 150 lbs/acre 12-12-17 at Months 3 and 6.",
      ],
      waterManagement: ["Even rainfall or drip irrigation with strict surface drainage; mulch heavily to keep roots cool."],
      harvestAndPostHarvest: ["Harvest cormels at 9–12 months when outer leaves senesce; cure 4–5 days in dry shade for 4–8 weeks shelf life."],
    },
    relatedDiseaseIds: ["taro-leaf-blight"],
    issues: [
      {
        name: "Tannia Rapid Yellowing / Pythium Root Rot (Pythium myriotylum)",
        category: "Fungal",
        earlySigns: "Sudden bright yellowing of older outer leaves and stunted petiole growth.",
        advancedSigns: "Blackened sloughing feeder roots and unmarketable shrivelled cormels.",
        management: "Never replant tannia in infected fields for 3+ years; use raised drains, clean tissue-culture/mother setts, and rich compost/Trichoderma.",
      },
    ],
    videos: [
      { title: "Tannia (Cocoyam) Production & Root Rot Prevention", source: "CARDI / UWI", url: "https://www.youtube.com/results?search_query=Tannia+Xanthosoma+cultivation+Pythium+CARDI+Caribbean" },
    ],
  },
  {
    id: "yams",
    domain: "crops",
    subGroup: "Root & Tuber Crops",
    isRootCrop: true,
    name: "Yams",
    localNames: "Yanm · Yellow Yam · White Lisbon · Cush-Cush",
    scientificName: "Dioscorea spp. (D. cayenensis, D. alata, D. trifida)",
    photoUrl: "/images/produce/yellow_yam.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "8 – 10 months",
    expectedYield: "12,000 – 20,000 lbs / acre (minisett high-density)",
    nutritionImportBillNote:
      "Cornerstone Caribbean dietary energy crop with strong hotel, supermarket, and international export demand.",
    overview: {
      varieties: [
        "Yellow Yam (Dioscorea cayenensis — Saint Lucia/Jamaica/SVG supermarket leader)",
        "White Lisbon & Plimbite (D. alata — smooth white flesh; select anthracnose-tolerant clones)",
        "Cush-Cush / Yampee (D. trifida — premium delicacy commanding top XCD/lb)",
      ],
      climateAndSoil:
        "Warm sunny tropics (25–30°C), 1,200–1,800 mm rainfall, deep friable well-drained loams (pH 5.5–6.5). Compact clay causes forked, misshapen tubers.",
      marketUse: "Fresh supermarkets, hotels, local markets, and regional/UK export.",
    },
    guide: {
      diagramLabel: "Minisett Ridge & Staking Blueprint",
      diagramSpacing: "100 cm ridges × 50–75 cm in-row",
      diagramDepth: "45 cm deep loose mound + 2–2.5 m bamboo/trellis stake",
      landPrepOrHousing: [
        "Deep-till to 35–40 cm and build high loose ridges/mounds (45 cm high) enriched with cured compost.",
        "Install bamboo stakes or overhead trellis wires (2–2.5 m) before vines reach 30 cm so leaves capture full sunlight and dry quickly after rain.",
      ],
      spacingOrStocking: "100 cm × 60–75 cm (~5,500–6,500 hills/acre; closer for 25–50 g minisetts).",
      propagationOrBreeding:
        "Use CARDI Minisett Technology: cut healthy tubers into 30–50 g setts with skin attached, dust cut surfaces with wood ash + approved bio-fungicide/fungicide dip, cure 24–48 hrs in shade, and pre-sprout in clean sawdust/coir.",
      fertilizationOrFeeding: [
        "Weeks 6–8 (vine establishment): 150 lbs/acre 12-12-17+2MgO placed in a ring 15 cm from stem.",
        "Weeks 14–16 (tuber bulking): 150 lbs/acre high-potassium NPK or Potassium Sulphate.",
      ],
      waterManagement: ["Critical moisture demand from Months 2 to 6; mulch ridges with dry grass to prevent soil overheating."],
      harvestAndPostHarvest: ["Harvest when vines dry brown (8–10 months); dig carefully without bruising, cure 5–7 days in shaded ventilated shed at 28–30°C."],
    },
    relatedDiseaseIds: ["yam-anthracnose"],
    issues: [
      {
        name: "Yam Anthracnose (Colletotrichum gloeosporioides)",
        category: "Fungal",
        earlySigns: "Small dark-brown pinpoint spots with yellow halos on young leaves during rainy spells.",
        advancedSigns: "Rapid 'scorched' blackening and dieback of entire staked vine canopy.",
        management: "Use clean minisetts, plant tolerant varieties (e.g., Plimbite/CARDI selections), stake high for airflow, and rotate approved fungicides per Ministry guidance.",
      },
      {
        name: "Yam Scale & Dry Rot Nematode (Scutellonema bradys)",
        category: "Pest/Parasite",
        earlySigns: "White crusty scales on tuber skin or shallow yellow-brown corky layer just under skin.",
        advancedSigns: "Deep dry cracking rot in storage and poor sprouting.",
        management: "Select clean planting material, treat setts with hot-water bath (50°C for 15–20 min where trained) or clean minisett nurseries, and rotate plots.",
      },
    ],
    videos: [
      { title: "CARDI Yam Minisett Technology & Staking Guide", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=CARDI+yam+minisett+technology+Caribbean+staking" },
      { title: "Controlling Yam Anthracnose in the Caribbean", source: "UWI / CABI", url: "https://www.youtube.com/results?search_query=Yam+anthracnose+management+Caribbean+CABI" },
    ],
  },
  {
    id: "cassava",
    domain: "crops",
    subGroup: "Root & Tuber Crops",
    isRootCrop: true,
    name: "Cassava",
    localNames: "Manyòk · Yuca · Farine Root",
    scientificName: "Manihot esculenta",
    photoUrl: "/images/produce/sweet_potato.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "8 – 12 months",
    expectedYield: "16,000 – 26,000 lbs / acre",
    nutritionImportBillNote:
      "Drought-hardy climate-change champion! Cassava flour and farine directly substitute up to 20–40% of imported wheat flour across OECS bakeries and schools.",
    overview: {
      varieties: [
        "Sweet / Table Cassava (CM 523-7, Butterstick, Blue Bud — low cyanide, boils soft)",
        "Bitter / Processing Cassava (High starch for Saint Lucian farine, cassava bread, and gluten-free flour)",
      ],
      climateAndSoil:
        "Thrives in dry-to-subhumid zones (600–1,500 mm rain/yr) and poor hillside soils where other crops fail; requires well-drained sandy loam to clay loam (pH 5.0–7.0).",
      marketUse: "Fresh peeled/frozen roots, traditional Saint Lucia farine, cassava bread, baking flour, and livestock chips.",
    },
    guide: {
      diagramLabel: "Cassava Ridge & Stake Orientation",
      diagramSpacing: "100 cm × 100 cm (or 100 cm × 80 cm)",
      diagramDepth: "Plant 20–25 cm woody stem stakes at 45° angle, buds facing UP",
      landPrepOrHousing: [
        "Plough and form 30 cm ridges on heavier soils; ensure zero standing water to prevent root rot.",
      ],
      spacingOrStocking: "100 cm × 80–100 cm (~4,000–5,000 stakes/acre).",
      propagationOrBreeding:
        "Cut 20–25 cm stakes with 5–7 healthy nodes from the middle woody section of disease-free 10–12 month mother stems; verify buds point UPWARD.",
      fertilizationOrFeeding: [
        "Month 1–2: 150 lbs/acre 12-12-17+2MgO; keep weed-free during the first 12 weeks until canopy closes.",
      ],
      waterManagement: ["Drought-tolerant once established after Month 2; avoid waterlogging at all stages."],
      harvestAndPostHarvest: [
        "Harvest sweet varieties at 8–10 months before roots turn woody; process or wax/freeze within 24–48 hours to avoid Post-Harvest Physiological Deterioration (vascular blue-black streaking).",
      ],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Cassava Bacterial Blight (Xanthomonas phaseoli pv. manihotis)",
        category: "Bacterial",
        earlySigns: "Angular water-soaked leaf spots with sticky gum exudate on stems.",
        advancedSigns: "Shoot tip wilting, defoliation, and stem dieback.",
        management: "Use clean planting stakes, sanitize cutlasses in 10% bleach, and plant tolerant CARDI/CIAT cultivars.",
      },
      {
        name: "Cassava Green Mite & Whiteflies",
        category: "Pest/Parasite",
        earlySigns: "Yellow stippling on young shoot leaves during dry season.",
        advancedSigns: "Candle-stick stunted shoot tips and reduced starch yield.",
        management: "Plant early in the rainy season, preserve predatory mites, and avoid broad-spectrum sprays that kill natural enemies.",
      },
    ],
    videos: [
      { title: "Cassava Climate-Smart Production & Value-Added Flour", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Cassava+planting+stakes+Caribbean+FAO+CARDI" },
    ],
  },
  {
    id: "bananas-plantains",
    domain: "crops",
    subGroup: "Fruit & Tree Systems",
    isRootCrop: false,
    name: "Bananas & Plantains",
    localNames: "Fig · Bannan · Macabou · Bluggoe",
    scientificName: "Musa acuminata × balbisiana",
    photoUrl: "/images/produce/plantains_bananas.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "9 – 12 months (first ratoon 6–7 months)",
    expectedYield: "18,000 – 30,000 lbs / acre / year",
    nutritionImportBillNote:
      "Backbone of OECS rural livelihoods and Caribbean potassium-rich nutrition across green fig & saltfish, boiled plantains, and regional exports.",
    overview: {
      varieties: [
        "Cavendish (Williams, Grand Nain — Windward Islands export & local green fig standard)",
        "French & Horn Plantain (High domestic & hotel price per lb)",
        "FHIA-21 & FHIA-01 (Black Sigatoka-tolerant plantain/banana hybrids)",
      ],
      climateAndSoil:
        "Humid tropics (24–30°C), 1,800–2,500 mm well-distributed rain, deep fertile alluvial or volcanic soils (pH 5.8–6.8) with excellent contour drainage.",
      marketUse: "Green fig, ripe fruit, supermarket plantains, chips, and UK/regional export.",
    },
    guide: {
      diagramLabel: "Banana Mat & Contour Drain Layout",
      diagramSpacing: "2.4 m × 2.4 m (or 2.0 m × 2.5 m)",
      diagramDepth: "45×45×45 cm hole · maintain 1 Mother + 1 Follower + 1 Peepers",
      landPrepOrHousing: [
        "Install deep contour drains (60 cm) every 15–20 m on valleys/slopes to keep water table below 90 cm.",
        "Dig 45 cm planting holes mixed with 5 kg cured compost and rock phosphate/limestone if soil pH < 5.5.",
      ],
      spacingOrStocking: "2.4 m × 2.4 m (~700 mats/acre) or double-row high density (~850 mats/acre).",
      propagationOrBreeding:
        "Prefer clean tissue-culture plantlets or pared, hot-water treated sword suckers (zero weevil tunnels or nematode red lesions).",
      fertilizationOrFeeding: [
        "Apply balanced high-potassium banana blend (e.g. 16-8-24+2MgO or 12-4-28) at 150–200 g/mat every 6–8 weeks in a 60 cm circle around the follower sucker.",
        "De-sucker strictly to 1 Mother + 1 selected Follower facing uphill to keep rows aligned and vigorous.",
      ],
      waterManagement: ["Requires 25–35 mm water/week; use micro-sprinklers/drip in dry season (Feb–May) and mulch heavily."],
      harvestAndPostHarvest: [
        "Bag bunches with perforated blue sleeves after male bud hand-removal (debudding prevents Moko & thrips); harvest at 75–85% full (three-quarters grade) without bruising latex onto fruit.",
      ],
    },
    relatedDiseaseIds: ["black-sigatoka", "moko-disease"],
    issues: [
      {
        name: "Black Sigatoka (Pseudocercospora fijiensis)",
        category: "Fungal",
        earlySigns: "Reddish-brown 1–2 mm specks on lower surface of leaves 3–4.",
        advancedSigns: "Black coalescing streaks with yellow halos collapsing canopy before bunch maturity.",
        management: "Weekly surgical de-leafing (lay face-down), drainage, potassium nutrition, and Ministry forecasting-guided FRAC fungicide rotation.",
      },
      {
        name: "Moko Disease (Ralstonia solanacearum Race 2)",
        category: "Bacterial",
        earlySigns: "Yellowing/collapse of youngest inner leaves and blackened male bud.",
        advancedSigns: "Dark central vascular discoloration and milky bacterial ooze in cut pseudostem.",
        management: "Sanitize cutlasses in 10% bleach between EVERY mat, hand-snap male buds (never cut), and report immediately to Plant Quarantine.",
      },
      {
        name: "Banana Weevil Borer (Cosmopolites sordidus) & Nematodes",
        category: "Pest/Parasite",
        earlySigns: "Tunnels in corm base; toppling of heavy bunch-bearing plants in light wind.",
        advancedSigns: "Rotten red-purple roots and stunted followers.",
        management: "Use tissue-culture plants, chop old pseudostems cleanly, deploy pheromone/pseudostem traps, and maintain mulch sanitation.",
      },
    ],
    videos: [
      { title: "Windward Islands Banana De-Leafing, De-Suckering & Sigatoka IPM", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Banana+de-leafing+Black+Sigatoka+Caribbean+FAO+CARDI" },
    ],
  },
  {
    id: "cocoa",
    domain: "crops",
    subGroup: "Fruit & Tree Systems",
    isRootCrop: false,
    name: "Cocoa",
    localNames: "Kakawo · Fine Flavour Cacao",
    scientificName: "Theobroma cacao",
    photoUrl: "/images/produce/cocoa_nutmeg_seamoss.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Perennial (bears Year 3–4; productive 30+ years)",
    expectedYield: "600 – 1,200 lbs dry beans / acre / year",
    nutritionImportBillNote:
      "World-renowned Saint Lucia, Grenada & Trinidad Fine/Flavour Cocoa commands premium bean-to-bar chocolate and cocoa-tea export earnings.",
    overview: {
      varieties: [
        "Trinitario Fine-Flavour Clones (TSH 919, TSH 1076, ICS 95 — CRC/UWI gold standard)",
        "Saint Lucia & Grenada Heritage Trinitario Selections (High aromatic profile)",
      ],
      climateAndSoil:
        "Warm humid sheltered valleys (22–30°C, 1,500–2,500 mm rain/yr), windbreaks essential. Deep well-drained volcanic soils (pH 5.5–6.8) under 30–40% temporary/permanent shade (bananas, gliricidia, immortelle).",
      marketUse: "Bean-to-bar craft chocolate, cocoa sticks/tea, cocoa butter, and agro-tourism estates.",
    },
    guide: {
      diagramLabel: "Shade-Grown Cocoa Estate Canopy",
      diagramSpacing: "3.0 m × 3.0 m (~440 trees/acre)",
      diagramDepth: "Maintain 3.5 m open goblet canopy · 30% filtered shade",
      landPrepOrHousing: [
        "Establish temporary nurse shade (plantains/bananas + pigeon peas) 6 months before transplanting young cocoa seedlings.",
      ],
      spacingOrStocking: "3.0 m × 3.0 m (~440 trees/acre).",
      propagationOrBreeding: "Use grafted/budded UWI/CRC TSH clones or certified Ministry nursery seedlings.",
      fertilizationOrFeeding: [
        "Apply 200–300 g/tree of 12-12-17+2MgO twice yearly (onset & mid rainy season) plus leaf-litter mulch; prune chupons and dead branches annually after peak harvest.",
      ],
      waterManagement: ["Avoid standing water; maintain thick leaf-litter mulch to protect shallow feeder roots."],
      harvestAndPostHarvest: [
        "Harvest ONLY fully ripe pods every 10–14 days with sharp secateurs (never damage flower cushions). Ferment wet beans in wooden sweat boxes for 5–7 days (turning every 48 hrs), then sun-dry slowly to 7% moisture.",
      ],
    },
    relatedDiseaseIds: ["cocoa-black-pod", "frosty-pod-rot"],
    issues: [
      {
        name: "Cocoa Black Pod Disease (Phytophthora palmivora)",
        category: "Fungal",
        earlySigns: "Small firm chocolate-brown spot on pod surface enlarging rapidly in wet weeks.",
        advancedSigns: "Entire pod blackens with dusty white spores and destroys beans inside.",
        management: "Prune canopy for sunlight/airflow, harvest ripe pods frequently, remove & bury mummified pods weekly, and apply Ministry-approved copper protectants before heavy rains.",
      },
      {
        name: "Frosty Pod Rot (Moniliophthora roreri) — Quarantine Watch",
        category: "Fungal",
        earlySigns: "Malformations/swellings on young pods followed by dark oily patches.",
        advancedSigns: "Thick cream-white powdery spore layer covering pods (billions of wind-blown spores).",
        management: "Strict regional quarantine! Never import uncertified pods/budwood; report any suspect frosty pod immediately to Ministry of Agriculture.",
      },
    ],
    videos: [
      { title: "Caribbean Cocoa Pruning, Black Pod IPM & Box Fermentation", source: "UWI CRC / CARDI", url: "https://www.youtube.com/results?search_query=Caribbean+cocoa+pruning+fermentation+UWI+CARDI" },
    ],
  },
  {
    id: "breadfruit",
    domain: "crops",
    subGroup: "Fruit & Tree Systems",
    isRootCrop: false,
    name: "Breadfruit",
    localNames: "Bwapen · Yanm Bwa",
    scientificName: "Artocarpus altilis",
    photoUrl: "/images/produce/breadfruit.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Perennial (bears Year 3–5; yields 50+ years)",
    expectedYield: "150 – 300 fruits / mature tree / year (~8–12 tonnes/acre)",
    nutritionImportBillNote:
      "Gluten-free super-tree! Breadfruit flour, roasted fruit, and vacuum-packed chunks slash imported wheat/potato bills while anchoring hurricane-resilient hillside orchards.",
    overview: {
      varieties: [
        "Yellow Heart / Kasava / Ma'afala (Compact tree height, superior sweet firm yellow flesh)",
        "White Heart / Local Saint Lucia & St. Vincent Selections (Large 1.5–2.5 kg fruits)",
      ],
      climateAndSoil:
        "Humid lowlands to 600 m elevation (22–32°C, 1,500–3,000 mm rainfall), deep fertile well-drained soils (pH 5.5–7.0).",
      marketUse: "Roasted breadfruit, supermarket fresh/chilled wedges, gluten-free breadfruit flour, and diaspora export.",
    },
    guide: {
      diagramLabel: "Managed Dwarf-Pruned Breadfruit Orchard",
      diagramSpacing: "8 m × 8 m to 10 m × 10 m (40–65 trees/acre)",
      diagramDepth: "Cap tree height at 4.5–5 m for safe harvesting & hurricane resilience",
      landPrepOrHousing: ["Dig 60×60×60 cm holes filled with topsoil + 10 kg compost; provide wind protection for first 2 years."],
      spacingOrStocking: "8 m × 8 m (managed pruned orchard) or 10 m × 10 m (traditional).",
      propagationOrBreeding: "Propagate from tissue-culture plants (e.g. Ma'afala) or clean root cuttings / air-layered shoots.",
      fertilizationOrFeeding: [
        "Young trees: 150 g 15-15-15 every 3 months. Bearing trees: 1–1.5 kg 12-12-17+2MgO split twice yearly + organic mulch.",
        "Annual height-control pruning keeps fruit reachable with picking poles and dramatically cuts hurricane blow-down.",
      ],
      waterManagement: ["Irrigate young trees in dry season; mature trees tolerate short dry spells when mulched."],
      harvestAndPostHarvest: ["Harvest mature-green when skin polygons flatten and light latex beads appear; catch cleanly (never drop!) and hydro-cool to extend shelf life."],
    },
    relatedDiseaseIds: ["yam-anthracnose"],
    issues: [
      {
        name: "Phytophthora / Colletotrichum Fruit Rot & Dieback",
        category: "Fungal",
        earlySigns: "Dark water-soaked sunken lesions on maturing fruit after heavy rain.",
        advancedSigns: "Mummified fruit hanging in canopy and twig dieback in poorly drained clay.",
        management: "Prune to open canopy airflow, strip & bury all rotted mummies, improve drainage around root zone, and avoid wounding fruit during picking.",
      },
    ],
    videos: [
      { title: "Breadfruit Orchard Pruning, Propagation & Flour Processing", source: "FAO / Trees That Feed / UWI", url: "https://www.youtube.com/results?search_query=Breadfruit+pruning+orchard+management+Caribbean+FAO" },
    ],
  },
  {
    id: "citrus",
    domain: "crops",
    subGroup: "Fruit & Tree Systems",
    isRootCrop: false,
    name: "Citrus",
    localNames: "Sitwon · Zòranj · Grapefruit · Lime · Tangerine",
    scientificName: "Citrus spp. (C. aurantiifolia, C. sinensis, C. paradisi)",
    photoUrl: "/images/produce/pineapple_melon.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Perennial (bears Year 3–4)",
    expectedYield: "10,000 – 18,000 lbs / acre (mature orchard)",
    nutritionImportBillNote:
      "Essential Vitamin C crop for households, hotels, and agro-processors; restoring HLB-resilient lime and orange groves cuts costly imported juice concentrates.",
    overview: {
      varieties: [
        "Tahiti / Persian Lime (Seedless, vigorous, strong tolerance & year-round hotel demand)",
        "West Indian / Key Lime (High aroma, local culinary staple)",
        "Valencia & Navel Oranges, Marsh/Ruby Grapefruit, Ortaniq/Tangerine (Grafted on Swingle Citrumelo or Volkameriana rootstock)",
      ],
      climateAndSoil:
        "Sunny well-drained loams (pH 6.0–7.0), 1,200–2,000 mm rainfall; avoid soggy heavy clay to prevent Phytophthora foot rot.",
      marketUse: "Fresh supermarkets, hotels/bars (limes), fresh juice, marmalades, and essential oils.",
    },
    guide: {
      diagramLabel: "Grafted Citrus Orchard Spacing",
      diagramSpacing: "5 m × 5 m (Limes) · 6 m × 6 m (Oranges/Grapefruit)",
      diagramDepth: "Keep graft union 20 cm ABOVE soil line to prevent foot rot",
      landPrepOrHousing: ["Plant on raised mounds (30 cm) on clay soils with graft union strictly above soil level."],
      spacingOrStocking: "5 m × 5 m (~160 lime trees/acre) or 6 m × 6 m (~110 orange trees/acre).",
      propagationOrBreeding: "Use ONLY certified HLB-free budded plants from screenhouse Ministry/CARDI nurseries.",
      fertilizationOrFeeding: [
        "Split 3–4 applications/year of 12-12-17+2MgO + micronutrients (Zinc, Boron, Magnesium foliar sprays during new flush—essential for HLB resilience!).",
      ],
      waterManagement: ["Drip irrigation during flowering and fruit set prevents fruit drop and maximizes juice content."],
      harvestAndPostHarvest: ["Clip fruit flush with calyx using citrus snips (never pull); wash, grade, and cool in ventilated crates."],
    },
    relatedDiseaseIds: ["citrus-greening"],
    issues: [
      {
        name: "Citrus Greening / Huanglongbing (HLB) & Asian Citrus Psyllid",
        category: "Bacterial",
        earlySigns: "Asymmetrical blotchy yellow mottling across leaf midribs and tiny waxy psyllid nymphs on tender flush.",
        advancedSigns: "Lopsided, small, bitter green-bottomed fruit and progressive twig dieback.",
        management: "Start with certified screenhouse trees, monitor & control Asian Citrus Psyllid during every new flush, maintain aggressive micronutrient (Zn/Mn/B/Mg) feeding, and coordinate with Ministry HLB programmes.",
      },
      {
        name: "Phytophthora Gummosis / Foot Rot & Citrus Tristeza",
        category: "Fungal",
        earlySigns: "Amber sap oozing from lower bark cracks near soil line.",
        advancedSigns: "Girdling trunk decay and sudden canopy decline.",
        management: "Keep graft union high, keep mulch/water away from trunk bark, and use tolerant rootstocks.",
      },
    ],
    videos: [
      { title: "Citrus Greening (HLB) Psyllid Scouting & Orchard Nutrition", source: "FAO / CARDI / USDA", url: "https://www.youtube.com/results?search_query=Citrus+greening+HLB+management+Caribbean+FAO+USDA" },
    ],
  },
  {
    id: "tomatoes",
    domain: "crops",
    subGroup: "Vegetables & Protected Agriculture",
    isRootCrop: false,
    name: "Tomatoes",
    localNames: "Tonmat · Roma · Salad Tomato",
    scientificName: "Solanum lycopersicum",
    photoUrl: "/images/produce/roma_tomatoes.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "70 – 90 days to first harvest (picks 6–12 weeks)",
    expectedYield: "15,000 – 35,000 lbs / acre (higher in shadehouse/greenhouse)",
    nutritionImportBillNote:
      "Top OECS supermarket & hotel vegetable; greenhouse and rain-shelter tomato production eliminates wet-season import spikes.",
    overview: {
      varieties: [
        "Heat Master / Hybrid 61 / Caraibe (Heat-tolerant open-field Caribbean hybrids)",
        "Roma / Plum Hybrids (Firm cooking & hotel sauce favourite)",
        "Indeterminate Greenhouse Hybrids (e.g., Sheila, Bella Rosa, TYLCV-resistant lines)",
      ],
      climateAndSoil:
        "Warm sunny days (22–30°C), well-drained raised beds or cocopeat grow-bags (pH 6.0–6.8). Rain shelters/greenhouses cut foliar blight by 70%.",
      marketUse: "Supermarkets (Massy, RAM's, Glace), hotels, restaurants, salads, and sauces.",
    },
    guide: {
      diagramLabel: "Staked Raised-Bed / Greenhouse Tomato System",
      diagramSpacing: "100 cm beds × 45–50 cm in-row",
      diagramDepth: "Plastic/organic mulch + drip line + vertical trellis string/stake",
      landPrepOrHousing: [
        "Raise 25–30 cm beds, mix 6 tonnes/acre compost + agricultural lime (calcium prevents Blossom-End Rot!), lay drip tape and silver-black reflective mulch to repel whiteflies.",
      ],
      spacingOrStocking: "100 cm × 45–50 cm (~8,000–9,000 plants/acre).",
      propagationOrBreeding: "Sow certified TYLCV- & bacterial-wilt-resistant F1 seed in 128-cell sterile peat/coir trays; transplant sturdy 25–30 day seedlings late afternoon.",
      fertilizationOrFeeding: [
        "Weeks 1–3: Balanced starter (20-20-20 or 12-24-12) for roots.",
        "Flowering & Fruiting: Alternate Calcium Nitrate + Potassium Nitrate / 12-12-17+TE weekly via drip fertigation to prevent Blossom-End Rot and maximize fruit brix.",
      ],
      waterManagement: ["Even daily drip irrigation is non-negotiable—erratic wet/dry cycles block calcium transport and trigger Blossom-End Rot and cracking."],
      harvestAndPostHarvest: ["Pick at breaker-pink stage for supermarket transport or vine-ripe for local markets; store in shaded ventilated crates at 13–15°C (never below 10°C)."],
    },
    relatedDiseaseIds: ["blossom-end-rot", "tomato-tylcv"],
    issues: [
      {
        name: "Tomato Yellow Leaf Curl Virus (TYLCV)",
        category: "Viral",
        earlySigns: "Upward cupping and yellow margins on youngest shoot tips after whitefly feeding.",
        advancedSigns: "Severe stunting, bushy dwarf tops, and blossom drop with zero fruit set.",
        management: "Use TYLCV-resistant hybrids, 50-mesh insect screen in nurseries/greenhouses, silver mulch, yellow sticky traps, and rogue infected plants early.",
      },
      {
        name: "Blossom-End Rot (Calcium Deficiency / Water Stress)",
        category: "Nutritional/Metabolic",
        earlySigns: "Water-soaked tan patch at the bottom blossom end of green fruit.",
        advancedSigns: "Sunken black leathery rot on lower third of fruit.",
        management: "Stabilize daily drip moisture, maintain soil pH 6.2–6.8 with lime, and feed Calcium Nitrate (never mix calcium directly in the same tank as phosphate/sulphate).",
      },
      {
        name: "Bacterial Wilt (Ralstonia solanacearum) & Early Blight",
        category: "Bacterial",
        earlySigns: "Sudden midday wilting of green plants that fails to recover overnight; brown concentric rings on lower leaves (Early Blight).",
        advancedSigns: "Milky bacterial streaming from cut stem placed in clear water.",
        management: "Rotate away from Solanaceae (tomato/pepper/eggplant) for 3 seasons, graft onto wilt-resistant rootstock, and prune lower leaves for airflow.",
      },
    ],
    videos: [
      { title: "Greenhouse & Open-Field Tomato Trellising, Fertigation & TYLCV Control", source: "CARDI / FAO / UWI", url: "https://www.youtube.com/results?search_query=Tomato+greenhouse+cultivation+Caribbean+CARDI+FAO" },
    ],
  },
  {
    id: "sweet-hot-peppers",
    domain: "crops",
    subGroup: "Vegetables & Protected Agriculture",
    isRootCrop: false,
    name: "Sweet & Hot Peppers",
    localNames: "Piman Dou · Scotch Bonnet · Seasoning Pepper (Piman Bouk)",
    scientificName: "Capsicum annuum & Capsicum chinense",
    photoUrl: "/images/produce/scotch_bonnet.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "75 – 95 days to first pick (harvests 4–8 months)",
    expectedYield: "10,000 – 22,000 lbs / acre",
    nutritionImportBillNote:
      "Sweet bell peppers are a top Caribbean hotel import item, while CARDI Green/West Indies Red Scotch Bonnet & Seasoning Peppers drive high-margin pepper-sauce exports.",
    overview: {
      varieties: [
        "CARDI Green & West Indies Red (High-pungency export Scotch Bonnet / Habanero)",
        "Caribbean Seasoning Pepper (Aromatic sweet-mild Capsicum chinense)",
        "California Wonder / Aristotle / Greenhouse Coloured Bell Hybrids (Sweet Peppers)",
      ],
      climateAndSoil:
        "Warm tropical sun (24–31°C), well-drained loamy soil (pH 6.0–6.8); greenhouse/shadehouse dramatically boosts Grade-A bell pepper size.",
      marketUse: "Supermarkets, hotels, pepper-sauce agro-processors, and fresh UK/US/Canada exports.",
    },
    guide: {
      diagramLabel: "Mulched Drip Pepper Bed",
      diagramSpacing: "100 cm rows × 50 cm in-row (Hot) · 45 cm (Bell)",
      diagramDepth: "Transplant 4–5 week nursery plugs · stake heavy branches",
      landPrepOrHousing: ["Build 25 cm raised beds with compost + lime; install drip irrigation and silver reflective mulch to deter thrips and aphids."],
      spacingOrStocking: "100 cm × 50 cm (~8,000 plants/acre).",
      propagationOrBreeding: "Start certified seed in clean insect-screened seedling trays (5–6 weeks); harden off 5 days before transplanting.",
      fertilizationOrFeeding: [
        "Basal 12-24-12 + compost; alternate Calcium Nitrate and 12-12-17+MgO every 10–14 days once flowering starts.",
      ],
      waterManagement: ["Uniform drip irrigation prevents flower abortion and Blossom-End Rot; avoid overhead watering during flowering."],
      harvestAndPostHarvest: ["Harvest with calyx stem intact using clean clippers to prevent stem rot; grade by size/colour and pack in ventilated cartons."],
    },
    relatedDiseaseIds: ["blossom-end-rot", "tomato-tylcv"],
    issues: [
      {
        name: "Broad Mites, Thrips & Pepper Mosaic Viruses",
        category: "Pest/Parasite",
        earlySigns: "Downward curling/bronzing of tender shoot leaves (broad mites) or silvery scarred fruit (thrips).",
        advancedSigns: "Deformed stunted shoots, corky scarred pods, and mosaic yellowing.",
        management: "Use blue/yellow sticky traps, neem/insecticidal soap or approved miticides in rotation, and weed border hosts cleanly.",
      },
      {
        name: "Anthracnose Fruit Rot & Bacterial Leaf Spot",
        category: "Fungal",
        earlySigns: "Sunken circular target spots on ripening fruit; water-soaked brown leaf specks.",
        advancedSigns: "Soft rot in crates and severe defoliation after tropical storms.",
        management: "Hot-water treated/certified seed, drip irrigation instead of overhead splash, and Ministry-approved copper/protectant rotation.",
      },
    ],
    videos: [
      { title: "CARDI Hot Pepper (Scotch Bonnet) & Sweet Pepper Production", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=CARDI+hot+pepper+Scotch+Bonnet+production+Caribbean" },
    ],
  },
  {
    id: "cabbage",
    domain: "crops",
    subGroup: "Vegetables & Protected Agriculture",
    isRootCrop: false,
    name: "Cabbage",
    localNames: "Chou · Green & Purple Head Cabbage",
    scientificName: "Brassica oleracea var. capitata",
    photoUrl: "/images/produce/green_cabbage.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "65 – 85 days from transplant",
    expectedYield: "18,000 – 28,000 lbs / acre",
    nutritionImportBillNote:
      "Year-round Caribbean household and catering staple; heat-tolerant lowland hybrids reduce seasonal supermarket imports.",
    overview: {
      varieties: [
        "Tropicana / KK Cross / Green Coronet (Proven tropical heat-tolerant flat/round heads)",
        "Red Acre / Ruby Ball (High-antioxidant purple cabbage for hotels & supermarkets)",
      ],
      climateAndSoil:
        "Prefers cooler elevations (18–26°C) or heat-tolerant hybrids in lowlands; fertile moisture-retentive loam at pH 6.2–7.0 (high pH suppresses Clubroot!).",
      marketUse: "Fresh supermarkets, coleslaw/catering, hotels, and household kitchens.",
    },
    guide: {
      diagramLabel: "Double-Row Raised Cabbage Bed",
      diagramSpacing: "45 cm × 45 cm on 1.0 m raised beds",
      diagramDepth: "Limed soil (pH 6.5+) + insect net tunnel for DBM exclusion",
      landPrepOrHousing: ["Incorporate lime to raise pH to 6.5–6.8 plus 6 tonnes/acre compost on 25 cm raised beds."],
      spacingOrStocking: "45 cm × 45 cm (~14,000–16,000 heads/acre).",
      propagationOrBreeding: "Transplant 25–28 day sturdy nursery seedlings; consider fine insect mesh tunnels to block Diamondback Moth completely.",
      fertilizationOrFeeding: [
        "Week 1: 150 lbs/acre 12-24-12. Weeks 3 & 5 (head initiation): 150 lbs/acre Calcium Ammonium Nitrate or 15-15-15 + Boron foliar trace spray to prevent hollow stem.",
      ],
      waterManagement: ["Even soil moisture via drip; sudden heavy rain after drought splits mature heads."],
      harvestAndPostHarvest: ["Cut firm dense heads early morning with 2–3 protective wrapper leaves; hydro-cool and pack gently."],
    },
    relatedDiseaseIds: ["diamondback-moth"],
    issues: [
      {
        name: "Diamondback Moth (Plutella xylostella)",
        category: "Pest/Parasite",
        earlySigns: "Translucent 'windowpane' scraped patches on lower leaf surfaces and tiny wriggling green larvae.",
        advancedSigns: "Riddled skeletonized wrapper leaves and frass-contaminated unmarketable heads.",
        management: "Scout twice weekly, apply Bacillus thuringiensis (Bt) late afternoon, preserve Diadegma/Cotesia parasitoids, use insect netting, and strictly rotate approved IRAC bio-rational insecticides.",
      },
      {
        name: "Black Rot (Xanthomonas campestris pv. campestris)",
        category: "Bacterial",
        earlySigns: "Yellow V-shaped lesions starting at leaf margins with blackened veins.",
        advancedSigns: "Slimy soft head rot in wet warm weeks.",
        management: "Use certified/hot-water treated seed, avoid working wet foliage, and rotate away from brassicas (cabbage, pak choi, broccoli) for 2–3 cycles.",
      },
    ],
    videos: [
      { title: "Cabbage Production & Diamondback Moth Biological IPM", source: "CARDI / CABI / FAO", url: "https://www.youtube.com/results?search_query=Cabbage+Diamondback+moth+Bt+IPM+Caribbean+CABI" },
    ],
  },
  {
    id: "lettuce",
    domain: "crops",
    subGroup: "Vegetables & Protected Agriculture",
    isRootCrop: false,
    name: "Lettuce",
    localNames: "Léti · Romaine · Iceberg · Leaf Lettuce",
    scientificName: "Lactuca sativa",
    photoUrl: "/images/produce/lettuce_greens.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "35 – 55 days from transplant",
    expectedYield: "18,000 – 26,000 heads / acre (6–8 cycles/year)",
    nutritionImportBillNote:
      "Fastest cash-flow crop for backyard gardens, shadehouses, and NFT hydroponics — directly replacing imported bagged salads in resorts and supermarkets.",
    overview: {
      varieties: [
        "Trinity / Eden / Summer Crisp (Heat-tolerant tropical bolt-resistant leaf & romaine)",
        "Mignonette / Butterhead / Red Oakleaf (High-value hotel & hydroponic gourmet varieties)",
      ],
      climateAndSoil:
        "Thrives under 30–40% shade cloth or cool highland breezes (18–26°C); loose humus-rich beds or NFT/Kratky hydroponics (pH 5.8–6.5, EC 1.2–1.6 mS/cm).",
      marketUse: "Supermarkets, hotels, salad bars, and backyard nutrition.",
    },
    guide: {
      diagramLabel: "30% Shadehouse / Hydroponic Lettuce Bed",
      diagramSpacing: "25 cm × 25 cm (Leaf) · 30 cm × 30 cm (Romaine)",
      diagramDepth: "Shallow root zone (15 cm) · cool morning irrigation",
      landPrepOrHousing: ["Use 30–40% shade cloth to lower leaf temperature 3–5°C and stop bitter bolting; build finely raked compost beds or sanitized NFT channels."],
      spacingOrStocking: "25–30 cm × 25–30 cm (~35,000–45,000 heads/acre in intensive beds).",
      propagationOrBreeding: "Sow pelleted heat-tolerant seed in clean coir trays; transplant at 18–21 days with crown level at soil surface.",
      fertilizationOrFeeding: ["Light weekly balanced liquid feed (NPK + Calcium) — excess nitrogen plus heat causes inner tip-burn."],
      waterManagement: ["Short frequent morning drip cycles keep roots cool; never leave water standing on crowns overnight."],
      harvestAndPostHarvest: ["Harvest at dawn before sun heats leaves; rinse in food-grade cold potable water, spin-dry gently, and chill immediately at 2–4°C."],
    },
    relatedDiseaseIds: ["blossom-end-rot"],
    issues: [
      {
        name: "Tip-Burn (Calcium / Heat Stress) & Bottom Rot (Rhizoctonia)",
        category: "Nutritional/Metabolic",
        earlySigns: "Brown papery scorching on inner heart leaf margins; reddish-brown rust lesions on lowest petioles touching wet soil.",
        advancedSigns: "Slimy crown collapse and bitter milky sap from heat bolting.",
        management: "Install 30–40% shade cloth, improve airflow, feed Calcium Nitrate, and avoid deep planting or late-evening overhead watering.",
      },
    ],
    videos: [
      { title: "Tropical Shadehouse & Hydroponic Lettuce Farming", source: "FAO / UWI / Extension", url: "https://www.youtube.com/results?search_query=Tropical+lettuce+hydroponic+shadehouse+Caribbean+FAO" },
    ],
  },
  {
    id: "cucumber",
    domain: "crops",
    subGroup: "Vegetables & Protected Agriculture",
    isRootCrop: false,
    name: "Cucumber",
    localNames: "Konkonm · Slicing & Greenhouse Cucumber",
    scientificName: "Cucumis sativus",
    photoUrl: "/images/produce/cucumbers_avocado.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "45 – 55 days to first pick (harvests 4–6 weeks)",
    expectedYield: "16,000 – 30,000 lbs / acre (trellised)",
    nutritionImportBillNote:
      "Fast 45-day income crop providing hydration, fibre, and steady supermarket & hotel supply year-round.",
    overview: {
      varieties: [
        "Dasher II / Poinsett 76 / Ashley (Proven open-field Caribbean slicing varieties)",
        "Parthenocarpic Greenhouse Hybrids (Seedless, high-yield, requires zero bees inside screened houses)",
      ],
      climateAndSoil: "Warm sunny climate (24–30°C), fertile well-drained soil (pH 6.0–6.8) with trellising to keep fruit straight and disease-free.",
      marketUse: "Supermarkets, hotels, salads, and fresh local markets.",
    },
    guide: {
      diagramLabel: "Vertical Trellis Cucumber System",
      diagramSpacing: "120 cm rows × 40 cm in-row",
      diagramDepth: "Direct-seed 2 cm deep + 1.8 m A-frame or vertical trellis",
      landPrepOrHousing: ["Raise 25 cm beds with rich compost and drip tape; erect 1.8 m trellis netting to double marketable Grade-A straight fruit and cut soil rot."],
      spacingOrStocking: "120 cm × 40 cm (~8,000 plants/acre).",
      propagationOrBreeding: "Direct-seed 2 seeds/hole (thin to 1) or transplant 14-day plugs carefully without disturbing roots.",
      fertilizationOrFeeding: ["Apply 12-24-12 at planting; switch to 12-12-17+MgO + Calcium every 10 days from flowering."],
      waterManagement: ["Consistent daily moisture is essential—water stress causes bitter, hooked, or pinched fruit."],
      harvestAndPostHarvest: ["Pick every 2 days at firm dark-green stage before seeds harden; keep shaded at 10–12°C."],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Downy Mildew (Pseudoperonospora cubensis) & Powdery Mildew",
        category: "Fungal",
        earlySigns: "Angular yellow vein-bounded patches on upper leaf with grey-purple fuzz underneath (Downy) or white powdery dust (Powdery).",
        advancedSigns: "Rapid browning and collapse of trellised canopy within 10 days.",
        management: "Plant resistant hybrids, trellis for rapid morning drying, avoid overhead evening watering, and apply Ministry-approved bio-fungicides/protectants early.",
      },
      {
        name: "Melonworm / Pickleworm (Diaphania spp.)",
        category: "Pest/Parasite",
        earlySigns: "Small green caterpillars feeding on flowers and boring neat entry holes into young fruit.",
        advancedSigns: "Hollowed-out fruit with wet frass.",
        management: "Scout blooms weekly, apply Bt (Bacillus thuringiensis) late afternoon, and remove infested fruit from field.",
      },
    ],
    videos: [
      { title: "Trellised Cucumber Farming & Downy Mildew Control", source: "FAO / CARDI / USDA", url: "https://www.youtube.com/results?search_query=Cucumber+trellis+cultivation+downy+mildew+Caribbean+FAO" },
    ],
  },
  {
    id: "watermelon",
    domain: "crops",
    subGroup: "Vegetables & Protected Agriculture",
    isRootCrop: false,
    name: "Watermelon",
    localNames: "Mélon Dlo · Patèk",
    scientificName: "Citrullus lanatus",
    photoUrl: "/images/produce/pineapple_melon.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "75 – 85 days",
    expectedYield: "20,000 – 32,000 lbs / acre",
    nutritionImportBillNote:
      "High-profit dry-season cash crop popular in hotels, supermarkets, and roadside stands across the OECS.",
    overview: {
      varieties: [
        "Mickeylee / Sugar Baby (Compact sweet icebox melons, strong supermarket demand)",
        "Crimson Sweet / Charleston Gray / Royal Majesty (Large striped 8–12 kg commercial fruits)",
      ],
      climateAndSoil:
        "Hot, sunny, low-humidity dry-season flatlands (25–33°C); deep well-drained sandy loam (pH 6.0–6.8). Bees are essential for pollination!",
      marketUse: "Supermarkets, hotel breakfast buffets, fresh juice, and roadside markets.",
    },
    guide: {
      diagramLabel: "Wide-Bed Drip Watermelon Layout",
      diagramSpacing: "2.4 m between rows × 1.0 m in-row",
      diagramDepth: "Plastic mulch + drip tape + 1–2 beehives/acre at bloom",
      landPrepOrHousing: ["Form wide raised beds with drip line and black/silver mulch; place straw pads under maturing melons to prevent belly rot."],
      spacingOrStocking: "2.4 m × 1.0 m (~1,600–1,800 hills/acre).",
      propagationOrBreeding: "Direct-seed or transplant 18-day plugs; protect pollinators—NEVER spray insecticides during morning bloom.",
      fertilizationOrFeeding: ["Starter 12-24-12; shift strongly to Potassium Nitrate / Potassium Sulphate during fruit sizing to boost Brix sweetness (>11° Brix)."],
      waterManagement: ["Steady drip through fruit set and sizing; taper water by 40% during the final 10 days before harvest to concentrate sugar and prevent splitting."],
      harvestAndPostHarvest: ["Harvest when the tendril opposite the fruit stem dries brown, the ground spot turns creamy yellow, and thumping yields a deep hollow tone."],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Gummy Stem Blight & Fusarium Wilt",
        category: "Fungal",
        earlySigns: "Brown leaf spots and amber gummy cracks on lower vines; one-sided runner wilting.",
        advancedSigns: "Sudden vine collapse before fruits sweeten.",
        management: "Use certified treated seed, 3-year crop rotation out of cucurbits, drip irrigation, and Fusarium-resistant hybrids.",
      },
    ],
    videos: [
      { title: "Watermelon Drip Irrigation, Pollination & Sweetness Guide", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Watermelon+farming+Caribbean+drip+irrigation+CARDI" },
    ],
  },
  {
    id: "pumpkin",
    domain: "crops",
    subGroup: "Vegetables & Protected Agriculture",
    isRootCrop: false,
    name: "Pumpkin",
    localNames: "Jòwmou · Calabaza · Caribbean Squash",
    scientificName: "Cucurbita moschata",
    photoUrl: "/images/produce/pumpkin_christophene.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "95 – 115 days",
    expectedYield: "16,000 – 25,000 lbs / acre",
    nutritionImportBillNote:
      "Beta-carotene powerhouse with 2–4 months ambient shelf life — key Caribbean soup staple and diaspora export crop.",
    overview: {
      varieties: [
        "Bodles Globe / Crapaud Back / Future / Local Flat Ribbed (Dense deep-orange sweet flesh, high export grade)",
      ],
      climateAndSoil: "Warm sunny tropics (24–30°C), well-drained loam/clay-loam (pH 6.0–6.8); vigorous vines suppress weeds naturally.",
      marketUse: "Supermarkets (whole & cut wedges), hotel soups, baby food purees, and UK/Canada/US exports.",
    },
    guide: {
      diagramLabel: "Wide-Vine Pumpkin Hill System",
      diagramSpacing: "2.5 m × 2.0 m hills",
      diagramDepth: "Compost-enriched mounds · 2 vines per hill",
      landPrepOrHousing: ["Prepare compost-rich planting mounds spaced 2.5 m × 2.0 m with good surface drainage."],
      spacingOrStocking: "2.5 m × 2.0 m (~800 hills/acre, 2 plants/hill).",
      propagationOrBreeding: "Direct-seed 3 seeds/mound from selected thick-fleshed mother fruits or certified Bodles Globe seed; thin to 2 strong vines.",
      fertilizationOrFeeding: ["Apply 150 g 12-24-12 per hill at Week 2; top-dress 150 g 12-12-17 at runner elongation and flowering."],
      waterManagement: ["Moderate regular moisture; avoid wetting fruit directly during late ripening."],
      harvestAndPostHarvest: ["Cut with 3–5 cm of woody stem (peduncle) attached when rind resists fingernail puncture; cure 7–10 days in warm shade for 2–4 months storage."],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Powdery Mildew, Silverleaf Whitefly & Pickleworm",
        category: "Fungal",
        earlySigns: "White talcum-like dust on older leaves or silvery sheen on leaves from whitefly feeding.",
        advancedSigns: "Premature vine senescence causing sunburned pale fruit.",
        management: "Provide wide airflow, neem/potassium bicarbonate or sulphur sprays (cool hours only) for powdery mildew, and Bt for fruit worms.",
      },
    ],
    videos: [
      { title: "Caribbean Pumpkin (Bodles Globe) Cultivation & Export Curing", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=Caribbean+pumpkin+cultivation+export+CARDI+FAO" },
    ],
  },
  {
    id: "pineapple",
    domain: "crops",
    subGroup: "Fruit & Tree Systems",
    isRootCrop: false,
    name: "Pineapple",
    localNames: "Zannanna · Black Antigua · MD-2",
    scientificName: "Ananas comosus",
    photoUrl: "/images/produce/pineapple_melon.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "14 – 18 months (plant crop); 12 months (ratoon)",
    expectedYield: "16,000 – 26,000 fruits / acre (high-density double row)",
    nutritionImportBillNote:
      "Iconic OECS fruit (Antigua Black, Saint Lucia & Grenada sweet pines) replacing imported canned/fresh pineapples across resorts and supermarkets.",
    overview: {
      varieties: [
        "Antigua Black (World-famous sweet, low-acid aromatic Caribbean treasure)",
        "MD-2 Gold (High-Vitamin C, uniform supermarket/export standard)",
        "Smooth Cayenne & Cowboy / Red Spanish (Vigorous regional cultivars)",
      ],
      climateAndSoil:
        "Warm sunny slopes (22–30°C), 1,000–1,500 mm rain/yr. Requires ACIDIC, strictly WELL-DRAINED sandy/volcanic soil at pH 4.5–5.5! Alkaline/soggy soils cause iron chlorosis and heart rot.",
      marketUse: "Fresh supermarkets, hotels, juices, jams, dried rings, and agro-tourism.",
    },
    guide: {
      diagramLabel: "Double-Row Raised Pineapple Bed",
      diagramSpacing: "60 cm × 30 cm double rows · 90 cm walkways",
      diagramDepth: "Plant cured slips/suckers 6–8 cm deep · keep heart free of soil",
      landPrepOrHousing: ["Form 30 cm raised contour beds with black mulch/weed mat; NEVER over-lime pineapple soils (target pH 4.5–5.5)."],
      spacingOrStocking: "Double-row 60 cm × 30 cm with 90 cm paths (~15,000–18,000 plants/acre).",
      propagationOrBreeding: "Grade uniform suckers (fastest: 14 mo), slips (16 mo), or crowns (18–20 mo); sun-cure bases 3–5 days before planting.",
      fertilizationOrFeeding: [
        "Foliar/basal high-potassium & nitrogen schedule (plus Iron/Zinc sprays if leaves yellow); stop nitrogen 2 months before flower forcing to ensure sweet fruit.",
        "Optional flower induction (forcing) at Month 10–12 when plants reach 2.5–3 kg weight for synchronized supermarket harvest.",
      ],
      waterManagement: ["Drought-hardy CAM plant, but dry-season drip boosts fruit weight 25–35%."],
      harvestAndPostHarvest: ["Harvest at 25–50% golden shell colour (pineapples do NOT get sweeter after picking!); handle gently to avoid internal bruising."],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Mealybug Wilt Disease & Phytophthora Heart Rot",
        category: "Pest/Parasite",
        earlySigns: "Reddening/curling leaf tips with pink mealybugs and tending ants at base; loose foul-smelling center whorl leaves (Heart Rot).",
        advancedSigns: "Complete plant collapse and unmarketable small fruits.",
        management: "Control ant colonies first, dip planting material cleanly before planting, build high drained beds, and never drop soil into the plant heart.",
      },
    ],
    videos: [
      { title: "Pineapple Double-Row Planting, Forcing & Mealybug Control", source: "CARDI / FAO / UWI", url: "https://www.youtube.com/results?search_query=Pineapple+farming+Caribbean+Antigua+Black+CARDI+FAO" },
    ],
  },
  {
    id: "passion-fruit",
    domain: "crops",
    subGroup: "Fruit & Tree Systems",
    isRootCrop: false,
    name: "Passion Fruit",
    localNames: "Ponm Lyann · Maracuya · Granadilla",
    scientificName: "Passiflora edulis f. flavicarpa",
    photoUrl: "/images/produce/pineapple_melon.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "7 – 9 months to first harvest (productive 3–4 years)",
    expectedYield: "10,000 – 16,000 lbs / acre / year",
    nutritionImportBillNote:
      "Fast-bearing vine crop with soaring hotel/supermarket juice and pulp demand — ideal for small 0.5-acre hillside farms.",
    overview: {
      varieties: [
        "Yellow Passion Fruit (Passiflora edulis f. flavicarpa — vigorous, tropical lowland champion, high juice yield)",
        "Purple / Hybrid Passion Fruit (Sweeter fresh-eating flavour suited to cooler Caribbean elevations >400 m)",
      ],
      climateAndSoil:
        "Warm tropical sun (22–30°C), 1,200–1,800 mm rainfall, well-drained fertile loams (pH 5.5–6.8). Requires carpenter bees or hand pollination for heavy fruit set!",
      marketUse: "Fresh juice, hotel cocktails/desserts, frozen pulp, jams, and local supermarkets.",
    },
    guide: {
      diagramLabel: "2-Wire T-Trellis Passion Fruit Curtain",
      diagramSpacing: "3.0 m between trellises × 3.0 m between vines",
      diagramDepth: "2.0 m treated posts · train 1 main stem to top wire, hang fruiting curtains",
      landPrepOrHousing: ["Install sturdy 2.0 m treated timber/galvanized posts every 5–6 m with high-tensile wire; maintain dead-wood bee nesting logs nearby to attract carpenter bees!"],
      spacingOrStocking: "3.0 m × 3.0 m (~440 vines/acre).",
      propagationOrBreeding: "Raise seedlings from ripe vigorous disease-free yellow fruit (or grafted onto Fusarium-tolerant wild rootstock) in 8-week nursery bags.",
      fertilizationOrFeeding: ["Apply 100–150 g 12-12-17+2MgO per vine every 2 months + organic mulch; prune tangled hanging curtains annually after main crop."],
      waterManagement: ["Regular dry-season watering prevents flower/young fruit drop and shrivelled fruit."],
      harvestAndPostHarvest: ["Collect naturally fallen ripe yellow fruit every 2 days from clean grass/mulch beneath trellises; store cool to preserve aroma."],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Fusarium Collar Rot & Passion Fruit Woodiness Virus",
        category: "Fungal",
        earlySigns: "Dark cracked bark at soil line causing sudden vine wilt; hard thick-skinned distorted fruits (Woodiness Virus).",
        advancedSigns: "Complete vine death along trellis.",
        management: "Never pile wet soil/mulch directly against the stem collar, disinfect pruning shears in bleach between vines, control aphids, and replant on fresh soil every 3–4 years.",
      },
    ],
    videos: [
      { title: "Passion Fruit Trellis Construction, Pruning & Pollination", source: "CARDI / FAO / Extension", url: "https://www.youtube.com/results?search_query=Passion+fruit+trellis+pruning+pollination+Caribbean+FAO" },
    ],
  },
];

export const LIVESTOCK_KNOWLEDGE_CATALOG = [
  {
    id: "broiler-poultry",
    domain: "livestock",
    subGroup: "Poultry Systems",
    isRootCrop: false,
    name: "Broiler Poultry",
    localNames: "Poul Chè · Meat Chickens",
    scientificName: "Gallus gallus domesticus (Cobb 500 / Ross 308)",
    photoUrl: "/images/produce/broiler_chicken.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "6 – 7 weeks (42–49 days to 4.5–5.5 lbs live)",
    expectedYield: "FCR 1.75–1.95 · 4.5–5.5 lbs live / 3.4–4.0 lbs dressed",
    nutritionImportBillNote:
      "Poultry meat is the #1 single meat import across OECS islands; efficient local broiler batches cut millions in annual food imports while turning rapid 7-week cash flow.",
    overview: {
      varieties: [
        "Cobb 500 (Fast-growing, strong breast yield, top Caribbean commercial standard)",
        "Ross 308 (Robust leg health and heat resilience in open-sided tropical houses)",
      ],
      climateAndSoil:
        "Open-sided East–West oriented Caribbean poultry house with ridge ventilation, reflective roof overhang, wire mesh walls, footbath biosecurity, and 7–10 cm dry wood-shaving deep litter.",
      marketUse: "Whole chilled birds, cuts, supermarkets (Massy, RAM's), hotels, restaurants, and household sales.",
    },
    guide: {
      diagramLabel: "Tropical Open-Sided Broiler House Blueprint",
      diagramSpacing: "1.0 – 1.25 sq ft per mature bird (tropical heat allowance)",
      diagramDepth: "East–West roof · 32°C Week 1 brooding · All-In / All-Out biosecurity",
      landPrepOrHousing: [
        "Practice strict All-In / All-Out management with 10–14 days wash-out, disinfection, and rest between batches.",
        "Pre-heat brooder ring to 32°C (Week 1), dropping 3°C per week to ambient 26°C; judge comfort by chick spread (even spread = right temp; huddling = cold; panting at edges = hot).",
      ],
      spacingOrStocking: "1.0–1.25 sq ft/bird (8–10 birds/m²) in warm Caribbean humid seasons — overcrowding triggers heat stress and wet litter.",
      propagationOrBreeding: "Source vaccinated, vigorous Day-Old Chicks (DOC) from certified regional hatcheries; inspect navels and alert eyes on arrival.",
      fertilizationOrFeeding: [
        "Days 1–14: Broiler Starter Crumble (22–23% Crude Protein) ad lib + vitamins/electrolytes Days 1–3.",
        "Days 15–28: Broiler Grower Pellet (20–21% CP).",
        "Days 29–42+: Broiler Finisher Pellet (18–19% CP — withdrawal feed with ZERO coccidiostat for the final 5–7 days before slaughter!).",
      ],
      waterManagement: ["Birds drink 2× more water than feed by weight (up to 3× in hot weather); flush bell/nipple drinkers daily with cool clean water and electrolytes during heat waves."],
      harvestAndPostHarvest: ["Withdraw feed 8–10 hours before processing (keep water on!) for clean evisceration; chill carcasses rapidly to <4°C within 2 hours for Grade-A supermarket shelf life."],
    },
    relatedDiseaseIds: ["coccidiosis", "newcastle-disease", "fowl-pox"],
    issues: [
      {
        name: "Coccidiosis (Eimeria spp.)",
        category: "Pest/Parasite",
        earlySigns: "Ruffled hunched chicks, pale combs, watery orange/mucoid droppings around Weeks 2–5.",
        advancedSigns: "Bloody droppings, sudden mortality spikes, and ballooned haemorrhagic caeca.",
        management: "Keep litter bone-dry around drinkers (fix leaks immediately!), maintain stocking density, use starter/grower coccidiostat or coccidiosis vaccine, and consult a licensed vet for amprolium/toltrazuril respecting withdrawal periods.",
      },
      {
        name: "Newcastle Disease & Heat Stress",
        category: "Viral",
        earlySigns: "Gasping/panting, greenish diarrhoea, sudden drop in feed intake.",
        advancedSigns: "Twisted necks (torticollis), wing paralysis, and high flock mortality.",
        management: "Strict footbaths, zero visitor entry, routine Lasota/Hitchner B1 vaccination per Veterinary Services schedule, and immediate notifiable reporting.",
      },
    ],
    videos: [
      { title: "Tropical Broiler Brooding, Litter Care & Coccidiosis Prevention", source: "FAO / CARDI / UWI", url: "https://www.youtube.com/results?search_query=Broiler+poultry+brooding+coccidiosis+tropical+FAO+extension" },
    ],
  },
  {
    id: "layer-hens",
    domain: "livestock",
    subGroup: "Poultry Systems",
    isRootCrop: false,
    name: "Layer Hens",
    localNames: "Poul Ponnèz · Egg Layers",
    scientificName: "Gallus gallus domesticus (ISA Brown / Hy-Line Brown)",
    photoUrl: "/images/produce/brown_eggs.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Point-of-lay at 18–20 weeks; lays 52–60+ weeks",
    expectedYield: "290 – 320 Grade-A brown eggs / hen / year",
    nutritionImportBillNote:
      "Saint Lucia and several OECS states achieved near self-sufficiency in shell eggs — daily cash flow and affordable complete animal protein for families.",
    overview: {
      varieties: [
        "ISA Brown & Hy-Line Brown (Calm temperament, >300 large brown eggs/year, top Caribbean performers)",
        "Lohmann Brown (Strong shell quality in warm tropical temperatures)",
      ],
      climateAndSoil:
        "Cool, breezy East–West layer house with deep litter + slatted roosts or enriched cages, 1 nest box per 4–5 hens, and 16 hours total daily light during lay.",
      marketUse: "Grade-A brown egg trays (supermarkets, bakeries, hotels, households) and end-of-lay stewing hens.",
    },
    guide: {
      diagramLabel: "Caribbean Layer House & Nest Box Layout",
      diagramSpacing: "1.5 – 2.0 sq ft/hen (deep litter) · 1 nest per 4–5 hens",
      diagramDepth: "16 hrs steady daylight/LED light · clean roll-away/shaded nests",
      landPrepOrHousing: ["Provide clean dry nesting boxes darkened slightly in cool house corners; collect eggs 3× daily to stop cracking and egg-eating."],
      spacingOrStocking: "1.5–2.0 sq ft/bird on deep litter; 10 cm feeder space/bird.",
      propagationOrBreeding: "Purchase vaccinated 16–18 week Point-of-Lay (POL) pullets or raise chicks on strict Newcastle, Gumboro, Marek's, and Fowl Pox schedules.",
      fertilizationOrFeeding: [
        "Weeks 18+: Layer Mash/Pellet (16–17% CP, 3.8–4.2% Calcium) at ~115–125 g/hen/day + free-choice oyster-shell grit in late afternoon for strong shells.",
      ],
      waterManagement: ["Continuous cool clean water — even a 6-hour water outage can crash egg production for 2 weeks!"],
      harvestAndPostHarvest: ["Collect 3× daily, dry-clean light specks (avoid soaking), grade by weight, pack pointed-end DOWN, and store cool."],
    },
    relatedDiseaseIds: ["newcastle-disease", "fowl-pox", "coccidiosis"],
    issues: [
      {
        name: "Fowl Pox (Mosquito-Borne) & Soft-Shelled Eggs",
        category: "Viral",
        earlySigns: "Warty yellowish-brown scabs on combs/wattles; sudden drop in shell strength.",
        advancedSigns: "Diphtheritic yellow mouth plaques blocking breathing and sharp egg drop.",
        management: "Wing-web Fowl Pox vaccination during pullet rearing, eliminate stagnant mosquito water around pens, and supplement calcium + Vitamin D3/electrolytes during heat.",
      },
    ],
    videos: [
      { title: "Layer Hen Management, Lighting & Egg Quality in the Tropics", source: "FAO / Merck / Extension", url: "https://www.youtube.com/results?search_query=Layer+hen+management+tropical+egg+production+FAO" },
    ],
  },
  {
    id: "cattle-dairy-beef",
    domain: "livestock",
    subGroup: "Ruminant Livestock",
    isRootCrop: false,
    name: "Cattle (Dairy & Beef)",
    localNames: "Bèf · Vach · Tropical Dairy & Beef",
    scientificName: "Bos taurus × Bos indicus (Senepol / Jamaica Hope / Brahman Cross)",
    photoUrl: "/images/produce/lamb_goat_meat.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Dairy: 305-day lactation · Beef: 18–24 months finish",
    expectedYield: "Dairy: 12–20 L milk/day · Beef: 450–550 kg live weight",
    nutritionImportBillNote:
      "Milk powder and beef are among the Caribbean's largest import drains; tropical forage banks (mulato, king grass, gliricidia) unlock profitable local milk and beef.",
    overview: {
      varieties: [
        "Senepol & Jamaica Red Poll (Slick-haired, heat-tolerant Caribbean beef champions)",
        "Jamaica Hope & Holstein × Zebu Crosses (Heat-resilient tropical milk yield)",
      ],
      climateAndSoil:
        "Rotational paddocks with shade trees, clean water troughs, and concrete-floored ventilated milking/handling crush.",
      marketUse: "Fresh pasteurized milk, yogurt/cheese, prime local beef cuts, and composted farmyard manure.",
    },
    guide: {
      diagramLabel: "Rotational Paddock & Protein-Bank System",
      diagramSpacing: "1–1.5 head/acre (improved pasture) · 21–28 day paddock rest",
      diagramDepth: "70% tropical grass + 30% legume protein bank (Gliricidia/Leucaena)",
      landPrepOrHousing: ["Establish cut-and-carry King Grass / Brachiaria Mulato II + Gliricidia protein banks to survive Caribbean dry seasons without expensive imported grain."],
      spacingOrStocking: "1–1.5 mature head/acre on improved rotational pasture; 4–5 m² shaded loafing floor/cow.",
      propagationOrBreeding: "Use Ministry Artificial Insemination (AI) with proven heat-tolerant bulls or record clean bull service dates; target 12–13 month calving interval.",
      fertilizationOrFeeding: [
        "Daily dry-matter intake ~2.5–3% of body weight (chopped grass + legume foliage + molasses-urea block + dairy concentrate 1 kg per 2.5 L milk above maintenance).",
        "Provide trace mineral salt licks continuously and dry-cow anionic/calcium balance pre-calving to prevent Milk Fever.",
      ],
      waterManagement: ["A lactating tropical cow drinks 50–80 litres of clean cool water daily."],
      harvestAndPostHarvest: ["Practice hygienic pre- & post-teat dipping, strip-cup check every milking, cool raw milk immediately to 4°C, and respect strict antibiotic milk/meat withdrawal periods."],
    },
    relatedDiseaseIds: ["mastitis", "milk-fever", "foot-and-mouth"],
    issues: [
      {
        name: "Mastitis & Tropical Bont Tick (Amblyomma variegatum)",
        category: "Bacterial",
        earlySigns: "Clots/flakes on strip cup, warm swollen quarter, positive CMT paddle test; large patterned ticks on udder/dewlap.",
        advancedSigns: "Hard fibrous udder, severe Dermatophilosis ('rain scald' skin crusts), and lost milk yield.",
        management: "Strict milking hygiene (clean towel per cow, post-milking iodine teat dip), regular tick control per Veterinary Services, and vet-prescribed intramammary treatment respecting milk withdrawal.",
      },
      {
        name: "Foot-and-Mouth Disease (FMD) Awareness — CARICOM Biosecurity",
        category: "Viral",
        earlySigns: "Excessive ropy drooling, smacking lips, fever, and sudden lameness.",
        advancedSigns: "Ruptured blisters on tongue, gums, and coronary band of hooves.",
        management: "OECS/CARICOM is FMD-free — NEVER feed untreated ship/airline swill or smuggle meat/animals; report any blistered mouth/hoof immediately to Chief Veterinary Officer.",
      },
    ],
    videos: [
      { title: "Tropical Dairy Mastitis CMT Testing & Forage Bank Management", source: "FAO / ILRI / UWI", url: "https://www.youtube.com/results?search_query=Tropical+dairy+cattle+mastitis+forage+FAO+ILRI" },
    ],
  },
  {
    id: "hair-sheep",
    domain: "livestock",
    subGroup: "Ruminant Livestock",
    isRootCrop: false,
    name: "Sheep (Barbados Blackbelly / Hair Sheep)",
    localNames: "Mouton · Barbados Blackbelly · Katahdin",
    scientificName: "Ovis aries (Barbados Blackbelly)",
    photoUrl: "/images/produce/lamb_goat_meat.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "6 – 8 months to market lamb (30–38 kg live)",
    expectedYield: "1.8 – 2.2 lambs/ewe/lambing · 3 lambings in 2 years",
    nutritionImportBillNote:
      "The Barbados Blackbelly is a world-famous Caribbean heritage breed — prolific, heat-adapted, and central to replacing imported New Zealand mutton and lamb.",
    overview: {
      varieties: [
        "Barbados Blackbelly (Prolific twins/triplets, natural parasite resilience, zero wool shearing)",
        "Blackbelly × Dorper / Katahdin Crosses (Higher muscular carcass weight for hotels & supermarkets)",
      ],
      climateAndSoil:
        "Elevated slatted-floor wooden sheep pens (keeps sheep off wet manure-borne worm larvae!) paired with rotational dry-grass grazing after morning dew dries.",
      marketUse: "Prime Caribbean lamb cuts, hotel racks, weekend soups/curries, and certified breeding stock.",
    },
    guide: {
      diagramLabel: "Elevated Slatted-Floor Tropical Sheep Pen",
      diagramSpacing: "1.5 – 2.0 m² slatted floor per adult ewe",
      diagramDepth: "Slats 1.5–1.8 cm gap · 1.2 m off ground for clean manure harvest",
      landPrepOrHousing: ["Build raised slatted-floor housing (1.2 m high) with rain-proof roof and feed troughs outside slats so manure drops safely below for garden compost."],
      spacingOrStocking: "1.5–2.0 m²/ewe in pen; 6–8 ewes/acre on improved rotational pasture with 35-day rest.",
      propagationOrBreeding: "Avoid inbreeding by rotating unrelated rams every 18–24 months; flush ewes with extra nutrition 2 weeks pre-breeding.",
      fertilizationOrFeeding: [
        "Chopped guinea/mulato grass + 25–30% protein leaves (Gliricidia, Leucaena, Mulberry) + 250–400 g/day grain supplement for pregnant/lactating ewes and growing lambs.",
        "Always supply sheep-specific trace minerals (LOW copper — cattle mineral blocks can poison sheep!).",
      ],
      waterManagement: ["Clean elevated troughs refreshed daily (5–8 L/ewe/day)."],
      harvestAndPostHarvest: ["Market ram lambs at 6–8 months (30–38 kg) for tender hotel-grade lamb; trim hooves quarterly."],
    },
    relatedDiseaseIds: ["haemonchus-worms", "mastitis"],
    issues: [
      {
        name: "Barber's Pole Worm (Haemonchus contortus)",
        category: "Pest/Parasite",
        earlySigns: "Pale pink-to-white lower eyelid mucosa (FAMACHA score 4–5), weight loss, and soft swelling under jaw ('bottle jaw').",
        advancedSigns: "Severe blood-loss anaemia and sudden death in lambs/ewes during rainy months.",
        management: "Score eyelids every 2 weeks with FAMACHA card, drench ONLY anaemic animals (preserves refugia & stops drug resistance!), graze after morning dew dries, and feed tannin-rich Gliricidia/Leucaena.",
      },
    ],
    videos: [
      { title: "Barbados Blackbelly Sheep Housing & FAMACHA Worm Control", source: "CARDI / UWI / FAO", url: "https://www.youtube.com/results?search_query=Barbados+Blackbelly+sheep+FAMACHA+parasite+CARDI+Caribbean" },
    ],
  },
  {
    id: "goats",
    domain: "livestock",
    subGroup: "Ruminant Livestock",
    isRootCrop: false,
    name: "Goats",
    localNames: "Kabwit · Boer · Anglo-Nubian · Alpine",
    scientificName: "Capra aegagrus hircus",
    photoUrl: "/images/produce/lamb_goat_meat.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "6 – 9 months to meat kid (28–35 kg); Dairy 240–300 days",
    expectedYield: "1.6 – 2.0 kids/doe · Dairy: 2–3.5 L milk/day",
    nutritionImportBillNote:
      "High-demand Caribbean curry-goat meat and hypoallergenic artisanal goat milk/cheese thrive on hillside browse and elevated zero-grazing pens.",
    overview: {
      varieties: [
        "Boer & Boer Crosses (Heavy muscled meat leader across OECS)",
        "Anglo-Nubian (Dual-purpose heat-tolerant meat & creamy high-butterfat milk)",
        "Saanen / Alpine Crosses (High dairy yield for specialty island cheeses)",
      ],
      climateAndSoil:
        "Goats HATE rain and wet mud — elevated slatted-floor pens with dry roof overhangs and elevated hay/browse racks are mandatory.",
      marketUse: "Fresh local goat meat, hotel specialties, goat milk/feta/chèvre cheese, and manure compost.",
    },
    guide: {
      diagramLabel: "Zero-Grazing Elevated Goat Unit",
      diagramSpacing: "1.5 – 2.0 m² slatted floor per doe",
      diagramDepth: "Elevated hanging browse feeders (prevents worm re-infection)",
      landPrepOrHousing: ["Elevate slatted floor 1.2 m above ground; hang all browse branches (Gliricidia, Mulberry, Hibiscus) off the floor so goats never eat fouled forage."],
      spacingOrStocking: "1.5–2.0 m²/doe; separate buck pen downwind so milk never absorbs buck odour.",
      propagationOrBreeding: "Breed does at ≥65% mature weight (8–10 months); gestation 150 days; ensure newborn kids drink colostrum within 2 hours.",
      fertilizationOrFeeding: [
        "Natural browsers: 50% woody legume/shrub foliage + 35% wilted grass + 15% balanced dairy/grower ration + loose goat minerals.",
      ],
      waterManagement: ["Goats refuse dirty water — scrub buckets daily and provide 4–6 L fresh water/day."],
      harvestAndPostHarvest: ["Trim hooves every 6–8 weeks to prevent footrot; chill dressed meat cleanly at 2–4°C."],
    },
    relatedDiseaseIds: ["haemonchus-worms", "mastitis", "milk-fever"],
    issues: [
      {
        name: "Internal Parasites (Haemonchus) & Footrot",
        category: "Pest/Parasite",
        earlySigns: "Pale eyelids (FAMACHA 4–5), dull coat, limping with foul-smelling interdigital hoof skin.",
        advancedSigns: "Bottle jaw, severe diarrhoea/dehydration, and recumbency.",
        management: "Elevated slatted pens, FAMACHA-targeted deworming (vet-guided goat dosages — never under-dose!), routine hoof trimming, and copper/zinc sulphate footbaths.",
      },
    ],
    videos: [
      { title: "Caribbean Slatted-Floor Goat Farming & Browse Nutrition", source: "CARDI / FAO / ILRI", url: "https://www.youtube.com/results?search_query=Caribbean+goat+farming+elevated+slatted+house+CARDI+FAO" },
    ],
  },
  {
    id: "pigs",
    domain: "livestock",
    subGroup: "Monogastric Livestock",
    isRootCrop: false,
    name: "Pigs",
    localNames: "Kochon · Pork Production",
    scientificName: "Sus scrofa domesticus (Large White / Landrace / Duroc)",
    photoUrl: "/images/produce/lamb_goat_meat.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "5 – 6 months from birth to 85–100 kg market pig",
    expectedYield: "9 – 12 piglets weaned/litter · 2.1 litters/sow/year",
    nutritionImportBillNote:
      "Local pork production utilizes culled bananas, dasheen peelings, and brewers' grain (safely cooked!) to convert farm by-products into high-value supermarket pork.",
    overview: {
      varieties: [
        "Large White × Landrace (Prolific mothering sows with large litters)",
        "Duroc / Hampshire Terminal Sires (Fast growth, marbled lean pork, strong heat hardiness)",
      ],
      climateAndSoil:
        "Cool shaded concrete/deep-litter piggery with sloped drainage to biodigester/compost lagoon, misting/wallow cooling, and STRICT perimeter fencing for ASF biosecurity.",
      marketUse: "Supermarket pork cuts, hotels, smoked ham/sausage processors, and biogas manure energy.",
    },
    guide: {
      diagramLabel: "Biosecure Caribbean Piggery & Biodigester",
      diagramSpacing: "1.0 m² per grower · 6–8 m² farrowing pen with guard rails",
      diagramDepth: "Perimeter fence + disinfectant footbath + zero uncooked swill",
      landPrepOrHousing: [
        "Install locked perimeter fence, dedicated farm boots, and disinfectant footbaths at EVERY entry — African Swine Fever (ASF) is in the Caribbean basin!",
        "Fit farrowing pens with piglet creep boxes and guard rails to prevent crushing.",
      ],
      spacingOrStocking: "0.8–1.0 m²/finisher pig; never overcrowd in tropical heat.",
      propagationOrBreeding: "Gestation 114 days (3 months, 3 weeks, 3 days); give iron dextran injection to piglets at Day 3 on concrete floors; wean cleanly at 28–35 days.",
      fertilizationOrFeeding: [
        "Phase-feed: Creep/Starter (20% CP) → Grower (16–17% CP) → Finisher (14–15% CP).",
        "CRITICAL BIOSECURITY RULE: NEVER feed uncooked food scraps or pork-containing swill! If using kitchen/crop by-products, boil continuously ≥70°C for 30+ minutes (or strictly feed certified grain/cooked root crops only).",
      ],
      waterManagement: ["Pigs cannot sweat! Provide continuous nipple drinkers (8–20 L/day) plus midday cool roof ventilation or drip cooling."],
      harvestAndPostHarvest: ["Transport calmly in cool early morning to licensed abattoir; capture effluent in a biodigester to produce free cooking gas and rich liquid crop fertilizer."],
    },
    relatedDiseaseIds: ["african-swine-fever"],
    issues: [
      {
        name: "African Swine Fever (ASF) — Urgent Caribbean Quarantine Biosecurity",
        category: "Viral",
        earlySigns: "High fever (40.5–42°C), huddling, loss of appetite, and reddening/purpling of ears, belly, and legs.",
        advancedSigns: "Bloody diarrhoea, abortions, and 80–100% sudden mortality — NO vaccine or cure exists.",
        management: "Zero raw swill feeding, locked biosecure pens, dedicated boots/clothes, quarantine new pigs 30 days, and report ANY unexplained pig deaths immediately to Ministry Veterinary Services.",
      },
    ],
    videos: [
      { title: "African Swine Fever Biosecurity & Tropical Pig Production", source: "FAO / WOAH / CARDI", url: "https://www.youtube.com/results?search_query=African+Swine+Fever+biosecurity+pig+farming+FAO+WOAH" },
    ],
  },
  {
    id: "rabbits",
    domain: "livestock",
    subGroup: "Backyard & Small-Stock Systems",
    isRootCrop: false,
    name: "Rabbits",
    localNames: "Lapen · Backyard Meat Rabbits",
    scientificName: "Oryctolagus cuniculus",
    photoUrl: "/images/produce/lamb_goat_meat.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "10 – 12 weeks to 2.0–2.4 kg fryer",
    expectedYield: "25 – 35 market fryers / doe / year",
    nutritionImportBillNote:
      "Ideal backyard & youth-agriculture micro-livestock: silent, low-footprint, high-protein lean white meat that turns yard grasses and vegetable trimmings into food & cold-compost manure.",
    overview: {
      varieties: [
        "New Zealand White & Californian (Top commercial meat fryers, calm mothers, 8–10 kits/litter)",
        "Flemish Giant & Local Tropical Crosses (Vigorous backyard adaptability)",
      ],
      climateAndSoil:
        "Shaded, breezy, predator-proof elevated all-wire cages (75×60×45 cm per doe) protected from direct rain, stray dogs, and afternoon heat (>30°C).",
      marketUse: "Lean gourmet restaurant meat, household nutrition, and premium 'cold' garden fertilizer pellets.",
    },
    guide: {
      diagramLabel: "Shaded Elevated Wire-Hutch Rabbitry",
      diagramSpacing: "75 cm × 60 cm × 45 cm cage per breeding doe",
      diagramDepth: "1 m off ground · removable solid resting mat to prevent sore hocks",
      landPrepOrHousing: ["Hang welded wire cages 1 m above floor under high shaded roof; provide solid plastic/wood resting mats and wooden nest boxes at Day 27 of gestation."],
      spacingOrStocking: "1 adult per cage; 4–5 weaned fryers per grow-out cage.",
      propagationOrBreeding: "Always bring the DOE to the BUCK's cage (never vice versa); gestation 31 days; wean kits at 4–5 weeks.",
      fertilizationOrFeeding: [
        "Combine 100–140 g/day commercial rabbit pellets with wilted tropical forage (sweet potato vines, kudzu, mulberry, elephant grass — always wilt 12 hrs to avoid bloat!).",
      ],
      waterManagement: ["Clean ceramic crocks or nipple lines refreshed daily — dehydration kills young litters rapidly."],
      harvestAndPostHarvest: ["Process humanely at 10–12 weeks (2.0–2.4 kg); rabbit manure can be applied directly around vegetable crops without burning roots."],
    },
    relatedDiseaseIds: ["rabbit-ear-mites-snuffles", "coccidiosis"],
    issues: [
      {
        name: "Ear Mites (Psoroptes cuniculi), Snuffles (Pasteurella) & Coccidiosis",
        category: "Pest/Parasite",
        earlySigns: "Head shaking and crusty tan scabs inside ears; white nasal discharge and matted inner front paws (Snuffles); bloated belly/diarrhoea in weaners.",
        advancedSigns: "Wry neck (head tilt), pneumonia, and heavy weaner mortality.",
        management: "Keep wire floors spotless and breezy (zero ammonia buildup!), isolate sneezing rabbits immediately, treat ear mites per vet advice, and never feed wet/mouldy grass.",
      },
    ],
    videos: [
      { title: "Tropical Backyard Rabbit Farming, Feeding & Disease Prevention", source: "FAO / CARDI / Extension", url: "https://www.youtube.com/results?search_query=Tropical+rabbit+farming+backyard+housing+FAO+Caribbean" },
    ],
  },
  {
    id: "beekeeping",
    domain: "livestock",
    subGroup: "Apiculture & Pollination",
    isRootCrop: false,
    name: "Beekeeping",
    localNames: "Myèl · Apikilti · Honeybees",
    scientificName: "Apis mellifera (Caribbean Ecotypes)",
    photoUrl: "/images/produce/cocoa_nutmeg_seamoss.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Main honey flows Feb–June (2–3 harvests/year)",
    expectedYield: "25 – 45 lbs pure raw honey / hive / year + 30% crop pollination boost",
    nutritionImportBillNote:
      "Pure Caribbean island honey commands premium retail & tourism prices while multiplying yields of pumpkin, watermelon, citrus, avocado, and passion fruit across surrounding farms!",
    overview: {
      varieties: [
        "Gentle Caribbean European-derived Apis mellifera (Saint Lucia, Dominica, Grenada, Tobago)",
        "Stingless Melipona Bees (Specialty medicinal honey & greenhouse pollination)",
      ],
      climateAndSoil:
        "Quiet, shaded morning-sun apiary site within 1–2 km of diverse nectar trees (Logwood/Kanpèch, Mango, Citrus, Coconut, Gliricidia), 50+ m from busy roads/homes, with clean water nearby.",
      marketUse: "Bottled raw island honey, beeswax balms/candles, propolis, royal jelly, and paid orchard pollination.",
    },
    guide: {
      diagramLabel: "Langstroth Hive & Ant-Proof Stand",
      diagramSpacing: "1.5 – 2.0 m between hives · facing East/South-East",
      diagramDepth: "45 cm ant-moat stand · 1 brood box + queen excluder + honey supers",
      landPrepOrHousing: ["Set Langstroth hives on 45 cm metal stands with oil/water ant moats; clear tall grass around entrances so cane toads cannot eat guard bees at night."],
      spacingOrStocking: "Start with 3–5 nucleus hives (nucs); scale to 15–25 hives per floral site.",
      propagationOrBreeding: "Split strong double-brood colonies before dry-season swarming; requeen every 18–24 months for calm, productive hives.",
      fertilizationOrFeeding: [
        "During rainy-season nectar dearth (Aug–Nov), feed 1:1 sugar syrup internally ONLY if honey stores drop below 2 full frames — NEVER feed sugar while honey supers are on!",
      ],
      waterManagement: ["Place shallow water dish with floating corks/pebbles near apiary so bees never drown."],
      harvestAndPostHarvest: ["Harvest ONLY frames ≥80% capped with white wax (moisture <18.5% prevents fermentation); extract in a clean screened honey house using stainless radial extractor."],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Varroa Mite (Varroa destructor) & Small Hive Beetle",
        category: "Pest/Parasite",
        earlySigns: "Reddish-brown pinhead mites on bee thoraxes/brood, deformed shrivelled wings; small dark beetles scurrying on top bars.",
        advancedSigns: "Spotty brood collapse, slimed fermented combs, and colony absconding.",
        management: "Run quarterly sugar-roll/sticky-board mite counts, keep colonies strong with zero extra empty boxes, use oil beetle traps, and apply organic/approved varroa treatments strictly outside honey flow per Ministry Apiculture Officer.",
      },
    ],
    videos: [
      { title: "Caribbean Beekeeping: Langstroth Hives, Honey Extraction & Varroa IPM", source: "FAO TECA / IICA / CARDI", url: "https://www.youtube.com/results?search_query=Caribbean+beekeeping+Langstroth+Varroa+FAO+TECA" },
    ],
  },
];

export const ALL_SPECIES_KNOWLEDGE = [
  ...CROP_KNOWLEDGE_CATALOG,
  ...LIVESTOCK_KNOWLEDGE_CATALOG,
];

export function filterSpeciesCatalog(
  catalog = ALL_SPECIES_KNOWLEDGE,
  { domain = "all", query = "", subGroup = "all" } = {}
) {
  const q = String(query || "").trim().toLowerCase();
  return catalog.filter((item) => {
    if (domain !== "all" && item.domain !== domain) return false;
    if (subGroup !== "all" && item.subGroup !== subGroup) return false;
    if (!q) return true;
    const blob = [
      item.name,
      item.localNames,
      item.scientificName,
      item.subGroup,
      item.nutritionImportBillNote,
      ...(item.overview?.varieties || []),
      item.overview?.climateAndSoil || "",
      ...(item.issues || []).map((i) => `${i.name} ${i.earlySigns} ${i.management}`),
    ]
      .join(" ")
      .toLowerCase();
    return blob.includes(q);
  });
}

/**
 * High-clarity SVG Agronomic / Husbandry Schematic for Tab 2 & Tab 4 of every species profile.
 */
export function renderSpeciesDiagramSvg(species) {
  const isLivestock = species.domain === "livestock";
  const accent = isLivestock ? "#9a4b1f" : "#124838";
  const soft = isLivestock ? "#fdf3ea" : "#eef6ef";
  const title = (species.guide?.diagramLabel || `${species.name} Blueprint`).slice(0, 44);
  const spacing = (species.guide?.diagramSpacing || "").slice(0, 48);
  const depth = (species.guide?.diagramDepth || "").slice(0, 48);

  if (isLivestock) {
    return `<svg viewBox="0 0 420 175" role="img" aria-label="${title}" style="width:100%;height:auto;border-radius:10px;border:1px solid #d9e2d8;background:${soft}">
      <rect x="0" y="0" width="420" height="32" fill="${accent}"/>
      <text x="14" y="21" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">🏗️ ${title}</text>
      <!-- Ventilated Tropical Roof -->
      <polygon points="40,76 210,42 380,76" fill="#2d6a4f" opacity="0.88"/>
      <polygon points="180,48 210,36 240,48" fill="#5e8f24"/>
      <text x="210" y="65" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">East–West Ridge Vent Roof (Heat Relief)</text>
      <!-- Elevated Slatted / Biosecure Floor -->
      <rect x="65" y="76" width="290" height="52" fill="#ffffff" stroke="${accent}" stroke-width="2" rx="4"/>
      <line x1="65" y1="114" x2="355" y2="114" stroke="${accent}" stroke-width="3" stroke-dasharray="10 4"/>
      <rect x="82" y="86" width="84" height="22" rx="4" fill="#eaf4ec" stroke="#124838"/>
      <text x="124" y="100" text-anchor="middle" fill="#124838" font-size="9.5" font-weight="700">Clean Feed/Water</text>
      <rect x="180" y="86" width="90" height="22" rx="4" fill="#fef5e7" stroke="#9a4b1f"/>
      <text x="225" y="100" text-anchor="middle" fill="#7c3a16" font-size="9.5" font-weight="700">Optimal Stocking</text>
      <rect x="282" y="86" width="60" height="22" rx="4" fill="#fdecec" stroke="#a62b2b"/>
      <text x="312" y="100" text-anchor="middle" fill="#8b1e1e" font-size="9.5" font-weight="700">Footbath</text>
      <!-- Footer Specs -->
      <text x="14" y="147" fill="#1b3026" font-size="11" font-weight="700">Spacing / Density: ${spacing}</text>
      <text x="14" y="164" fill="#486055" font-size="10.5">Key Spec: ${depth}</text>
    </svg>`;
  }

  return `<svg viewBox="0 0 420 175" role="img" aria-label="${title}" style="width:100%;height:auto;border-radius:10px;border:1px solid #d9e2d8;background:${soft}">
    <rect x="0" y="0" width="420" height="32" fill="${accent}"/>
    <text x="14" y="21" fill="#ffffff" font-family="Plus Jakarta Sans, sans-serif" font-size="12.5" font-weight="700">📐 ${title}</text>
    <!-- Raised Ridges / Contour Beds -->
    <path d="M 24 126 Q 68 82 112 126 L 146 126 Q 190 82 234 126 L 268 126 Q 312 82 356 126 L 396 126 L 396 134 L 24 134 Z" fill="#8b5a2b" opacity="0.78"/>
    <!-- Plants on Ridges -->
    <circle cx="68" cy="74" r="14" fill="#3a7d44"/><line x1="68" y1="88" x2="68" y2="104" stroke="#124838" stroke-width="3"/>
    <circle cx="190" cy="74" r="14" fill="#3a7d44"/><line x1="190" y1="88" x2="190" y2="104" stroke="#124838" stroke-width="3"/>
    <circle cx="312" cy="74" r="14" fill="#3a7d44"/><line x1="312" y1="88" x2="312" y2="104" stroke="#124838" stroke-width="3"/>
    <!-- Spacing Arrows -->
    <line x1="74" y1="52" x2="184" y2="52" stroke="#124838" stroke-width="1.8" stroke-dasharray="4 3"/>
    <text x="129" y="48" text-anchor="middle" fill="#124838" font-size="9.5" font-weight="700">Row Spacing</text>
    <text x="129" y="122" text-anchor="middle" fill="#1b5e91" font-size="9" font-weight="700">Contour Drain</text>
    <text x="251" y="122" text-anchor="middle" fill="#1b5e91" font-size="9" font-weight="700">Contour Drain</text>
    <!-- Footer Specs -->
    <text x="14" y="151" fill="#1b3026" font-size="11" font-weight="700">Spacing: ${spacing}</text>
    <text x="14" y="167" fill="#486055" font-size="10.5">Bed / Planting Spec: ${depth}</text>
  </svg>`;
}

/**
 * Build a Structured Master Answer offline / in Guest Preview for ANY crop agronomy or livestock
 * husbandry question so every user sees AskJACS’s structured format + interactive repository links.
 */
export function buildOfflineMasterGuideAnswer(question, country, role = "smallholder_farmer") {
  const q = String(question || "").toLowerCase();
  const matchedSpecies = ALL_SPECIES_KNOWLEDGE.find((sp) => {
    const tokens = [
      sp.name.toLowerCase(),
      ...sp.localNames.toLowerCase().split("·").map((s) => s.trim()),
      sp.id.replace(/-/g, " "),
    ].filter((t) => t.length > 3);
    return tokens.some((tok) => q.includes(tok));
  });

  if (!matchedSpecies) return null;

  const isTech = /extension|ministry|student|scientist/i.test(String(role));
  const prepSteps = (matchedSpecies.guide.landPrepOrHousing || []).slice(0, 2).join(" ");
  const feedFert = (matchedSpecies.guide.fertilizationOrFeeding || []).slice(0, 2).join(" ");
  const water = (matchedSpecies.guide.waterManagement || [])[0] || "";
  const harvest = (matchedSpecies.guide.harvestAndPostHarvest || [])[0] || "";
  const topIssue = (matchedSpecies.issues || [])[0];
  const varieties = (matchedSpecies.overview.varieties || []).slice(0, 2).join("; ");

  const lines = [
    `1. Direct Practical Answer & Step-by-Step Protocol (${matchedSpecies.name} — ${matchedSpecies.scientificName})`,
    `• Recommended Caribbean Varieties / Breeds: ${varieties}.`,
    `• Spacing / Stocking & Setup: ${matchedSpecies.guide.spacingOrStocking}. ${prepSteps}`,
    `• Propagation / Stocking: ${matchedSpecies.guide.propagationOrBreeding}`,
    `• Fertility / Feeding Schedule: ${feedFert}`,
    `• Harvest & Post-Harvest: ${harvest}`,
    ``,
    `2. Caribbean Soil, Climate & Biosecurity Considerations (${country?.name || "OECS"})`,
    `• Soil / Climate / Housing Fit: ${matchedSpecies.overview.climateAndSoil}`,
    `• Water Management: ${water}`,
    topIssue
      ? `• Key Health & Pest Watch (${topIssue.name}): Look early for ${topIssue.earlySigns} Action: ${topIssue.management}`
      : `• Maintain weekly field scouting and strict farm-gate biosecurity.`,
    isTech
      ? `• Extension / Scientific Note: Expected yield benchmark is ${matchedSpecies.expectedYield} over ${matchedSpecies.cycleDuration}. Verify soil pH/diagnostic lab confirmation and locally registered inputs with ${country?.ministry || "your local Ministry of Agriculture"} or a licensed veterinarian.`
      : `• Ministry & Input Check: Always confirm locally approved agro-chemicals, veterinary medicines, withdrawal periods, and active input subsidies directly with ${country?.ministry || "your local Ministry of Agriculture"}.`,
    ``,
    `3. Interactive Knowledge Links & Farm Security Impact`,
    `• Food Security & Nutrition: ${matchedSpecies.nutritionImportBillNote}`,
    `• Use the clickable CABI PlantwisePlus, CARDI, CIP, FAO TECA, Merck Vet, WOAH, UWI Space, and YouTube Extension cards directly below to verify manuals and watch field demonstrations.`,
  ];

  return {
    reply: lines.join("\n"),
    speciesId: matchedSpecies.id,
    speciesName: matchedSpecies.name,
    ...buildRecommendedLinksForQuestion(question, lines.join("\n"), country?.name || "Saint Lucia"),
  };
}

/**
 * Return full repository links for a specific species profile (for Sub-Tab 5).
 */
export function getSpeciesRepositoryBundle(species, territory = "Saint Lucia") {
  return buildRepositoryLinks({
    topic: species.name,
    scientificName: species.scientificName,
    domain: species.domain,
    isRootCrop: Boolean(species.isRootCrop),
    territory,
    includeAll: false,
  });
}
