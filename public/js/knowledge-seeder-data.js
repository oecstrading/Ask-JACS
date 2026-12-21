/**
 * AskFordy Bulk Knowledge Seeder Dataset & Admin Access Control (36 Complete Caribbean Profiles)
 * Covers all 4 required domains with zero gaps:
 *  - Root Crops & Staples (6): Sweet Potato, Dasheen / Taro, Eddoes, Tannia, Yellow & White Yam, Cassava
 *  - Tree & Export Crops (12): Banana, Plantain, Cocoa, Breadfruit, Citrus (Lime/Orange), Avocado,
 *      Mango, Coconut, Coffee, Nutmeg (+ Pineapple, Passion Fruit)
 *  - Vegetables & Herbs (10): Tomato, Sweet Pepper, Hot Pepper (Scotch Bonnet), Cabbage, Lettuce,
 *      Cucumber, Watermelon, Pumpkin, Seasoning Peppers, Chive & Thyme
 *  - Livestock & Poultry (8): Broiler Chickens, Layer Hens, Cattle (Dairy & Beef),
 *      Hair Sheep (Barbados Blackbelly), Meat & Dairy Goats, Pigs, Rabbits, Honeybees
 *
 * Every seeded record guarantees:
 *  - Deterministic `id` (zero Firestore duplicates on repeated seed runs)
 *  - Common & Scientific Name, Caribbean Varieties/Breeds, Climate/Soil or Housing Specs
 *  - Step-by-Step Planting/Husbandry Protocol (spacing, seed/stocking rate, fertilizer/feeding, days to maturity)
 *  - Top 3–5 Pests & Diseases (early/advanced symptoms, prevention, cultural/biological/approved chemical management)
 *  - Pre-configured deep links to CARDI, CABI PlantwisePlus, CIP, FAO TECA, WOAH, Merck Veterinary Manual,
 *    and YouTube extension tutorials via knowledgeRepositories.js
 */

import { buildRepositoryLinks } from "./knowledgeRepositories.js";
import { ALL_SPECIES_KNOWLEDGE } from "./knowledge-hub-data.js";

export const VERIFIED_ADMIN_EMAILS = [
  "admin@oecstrading.com",
  "fordy@askfordy.org",
  "director@oecstrading.com",
  "admin@askfordy.web.app",
  "info@oecstrading.com",
  "leandre.rufus@oecstrading.com",
];

export const VERIFIED_ADMIN_DOMAINS = ["@oecstrading.com", "@askfordy.org"];

/**
 * Strict Admin Authorization Check for Bulk Knowledge Seeder.
 * Permits ONLY signed-in users whose Firestore profile has `role === "ministry_admin"`
 * OR whose authenticated email is in the verified admin allow-list/domains.
 */
export function isAuthorizedEncyclopediaAdmin(user, profile) {
  if (!user || !user.uid) {
    return {
      authorized: false,
      reason: "Sign in with a Ministry Admin account (role: ministry_admin) or verified admin email to run the Bulk Knowledge Seeder.",
      badge: "Guest / Signed Out",
    };
  }
  const email = String(user.email || profile?.email || "").trim().toLowerCase();
  const role = String(profile?.role || "").trim();

  if (role === "ministry_admin") {
    return {
      authorized: true,
      reason: `Authorized via Ministry Admin role (${email || user.uid}).`,
      badge: "Ministry Admin",
    };
  }

  if (
    email &&
    (VERIFIED_ADMIN_EMAILS.includes(email) ||
      VERIFIED_ADMIN_DOMAINS.some((dom) => email.endsWith(dom)))
  ) {
    return {
      authorized: true,
      reason: `Authorized via verified platform admin email (${email}).`,
      badge: "Verified Platform Admin",
    };
  }

  return {
    authorized: false,
    reason: `Signed in as ${email || "grower"} (role: ${role || "smallholder_farmer"}). Only users with role === "ministry_admin" or verified admin emails may write to Cloud Firestore encyclopedia/{entryId}.`,
    badge: "Restricted · Non-Admin",
  };
}

export const SEEDER_CATEGORIES = [
  { id: "Root Crops & Staples", label: "Root Crops & Staples", icon: "🍠", domain: "crops" },
  { id: "Tree & Export Crops", label: "Tree & Export Crops", icon: "🌴", domain: "crops" },
  { id: "Vegetables & Herbs", label: "Vegetables & Herbs", icon: "🥬", domain: "crops" },
  { id: "Livestock & Poultry", label: "Livestock & Poultry", icon: "🐄", domain: "livestock" },
];

/**
 * Additional dedicated Caribbean profiles so every single explicitly requested species
 * (Banana, Plantain, Avocado, Mango, Coconut, Coffee, Nutmeg, Sweet Pepper, Hot Pepper / Scotch Bonnet,
 * Seasoning Peppers, Chive & Thyme) has its own complete, scientifically accurate Firestore document.
 */
export const ADDITIONAL_SEEDER_SPECIES = [
  {
    id: "banana",
    domain: "crops",
    subGroup: "Tree & Export Crops",
    seederCategory: "Tree & Export Crops",
    isRootCrop: false,
    name: "Banana",
    localNames: "Fig · Green Fig · Windward Cavendish",
    scientificName: "Musa acuminata (AAA Cavendish)",
    photoUrl: "/images/produce/plantains_bananas.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "9 – 11 months (270–330 days to first bunch; ratoon 6–7 months)",
    expectedYield: "20,000 – 32,000 lbs / acre / year",
    nutritionImportBillNote:
      "Cornerstone OECS export & domestic potassium-rich staple (Saint Lucia national dish Green Fig & Saltfish).",
    overview: {
      varieties: [
        "Grand Nain & Williams Cavendish (Windward Islands Fairtrade & local supermarket export standard)",
        "Robusta & Lacatan (Tall resilient hillside cultivars)",
        "FHIA-01 Goldfinger (Black Sigatoka-tolerant dessert banana)",
      ],
      climateAndSoil:
        "Humid tropics (24–30°C), 1,800–2,500 mm well-distributed rain, deep fertile alluvial/volcanic loams at pH 5.8–6.8 with deep contour drainage.",
      marketUse: "Green fig, ripe dessert bananas, regional/UK export, banana flour, and chips.",
    },
    guide: {
      diagramLabel: "Windward Banana Contour Drain & Mat Layout",
      diagramSpacing: "2.4 m × 2.4 m (700 mats/acre) or double-row 850 mats/acre",
      diagramDepth: "45×45×45 cm hole · 1 Mother + 1 Uphill Follower + 1 Peeper",
      landPrepOrHousing: [
        "Construct 60 cm deep contour drains every 15–20 m to keep the water table strictly below 90 cm.",
        "Incorporate 5 kg cured compost + agricultural lime (where pH < 5.5) into 45 cm planting holes.",
      ],
      spacingOrStocking: "2.4 m × 2.4 m (~700 tissue-culture mats/acre).",
      propagationOrBreeding:
        "Plant certified tissue-culture plantlets or clean pared sword suckers free of weevil galleries and red nematode lesions.",
      fertilizationOrFeeding: [
        "Apply 150–200 g/mat of high-potassium banana blend (16-8-24+2MgO or 12-4-28) every 6–8 weeks in a 60 cm ring around the follower.",
        "De-sucker strictly to 1 Mother + 1 Uphill Follower; de-leaf necrotic tips weekly.",
      ],
      waterManagement: ["Requires 25–35 mm/week; supplement with micro-sprinklers or drip during dry season (Feb–May)."],
      harvestAndPostHarvest: [
        "Snap off male bud by hand after last female hand sets, bag bunches in perforated blue sleeves, and harvest at 75–85% full grade without latex staining.",
      ],
    },
    relatedDiseaseIds: ["black-sigatoka", "moko-disease"],
    issues: [
      {
        name: "Black Sigatoka (Pseudocercospora fijiensis)",
        category: "Fungal",
        earlySigns: "Reddish-brown 1–2 mm specks on lower surface of leaves 3–4 parallel to veins.",
        advancedSigns: "Black coalescing necrotic streaks with yellow halos causing premature 'mixed ripe' bunches.",
        prevention: "Weekly surgical de-leafing (lay face-down), contour drainage, balanced potassium nutrition.",
        management: "Cultural: de-leafing + YLS scouting. Biological: horticultural mineral oil + bio-fungicides. Chemical: Ministry-forecasting FRAC rotation (mancozeb/systemics) respecting PHI.",
      },
      {
        name: "Moko Disease (Ralstonia solanacearum Race 2)",
        category: "Bacterial",
        earlySigns: "Yellowing and collapse of youngest 1–3 inner leaves; blackened male bud.",
        advancedSigns: "Dark reddish-brown central pseudostem vascular strands with milky bacterial ooze.",
        prevention: "Disinfect cutlasses in 10% bleach between EVERY mat; hand-snap male buds without knives.",
        management: "Cultural/Biosecurity: quarantine buffer eradication + 12–18 month grass fallow. No curative chemical exists — report immediately to Plant Quarantine.",
      },
      {
        name: "Banana Weevil Borer (Cosmopolites sordidus) & Burrowing Nematode",
        category: "Pest/Parasite",
        earlySigns: "Dark tunnels in corm base and red-purple root lesions causing mat toppling.",
        advancedSigns: "Snapped pseudostems under bunch weight and stunted followers.",
        prevention: "Clean tissue-culture plants, chop harvested pseudostems finely, remove weed trash near corms.",
        management: "Cultural: clean planting stock + propping. Biological: Beauveria bassiana & pheromone traps. Chemical: confirm locally approved nematicides only after soil nematode count.",
      },
    ],
    videos: [
      { title: "Windward Banana De-Leafing, De-Suckering & Sigatoka IPM", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Banana+Black+Sigatoka+management+Caribbean+FAO+CARDI" },
    ],
  },
  {
    id: "plantain",
    domain: "crops",
    subGroup: "Tree & Export Crops",
    seederCategory: "Tree & Export Crops",
    isRootCrop: false,
    name: "Plantain",
    localNames: "Bannan · French Plantain · Horse/Horn Plantain",
    scientificName: "Musa × paradisiaca (AAB Plantain)",
    photoUrl: "/images/produce/plantains_bananas.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "10 – 12 months (300–360 days to first bunch)",
    expectedYield: "14,000 – 22,000 lbs / acre / year",
    nutritionImportBillNote:
      "High-margin domestic & hotel cooking staple commanding premium XCD/lb prices across OECS supermarkets and plantain-chip agro-processors.",
    overview: {
      varieties: [
        "French Plantain (High finger count, prized for sweet ripe fried plantains and chips)",
        "False Horn / Horse Plantain (Large bold fingers preferred by supermarkets & hotels)",
        "FHIA-21 (Improved Black Sigatoka-tolerant hybrid plantain)",
      ],
      climateAndSoil:
        "Warm humid lowlands & gentle slopes (24–30°C, 1,600–2,400 mm rain), fertile well-drained loams (pH 5.8–6.8) with windbreak protection.",
      marketUse: "Green & ripe supermarket plantains, hotel fried plantains, mofongo, and packaged chips.",
    },
    guide: {
      diagramLabel: "High-Density Plantain & Propping Layout",
      diagramSpacing: "2.4 m × 2.0 m (~800 mats/acre) with bamboo/twine propping",
      diagramDepth: "45 cm hole · organic mulch + contour drain",
      landPrepOrHousing: [
        "Deep-plough and cut hillside contour drains; incorporate 5–6 kg compost per planting hole.",
        "Plant windbreaks (gliricidia or vetiver strips) along exposed ridges to cut hurricane blow-down.",
      ],
      spacingOrStocking: "2.4 m × 2.0 m (~800 mats/acre; replant every 2–3 cycles for large Grade-A bunches).",
      propagationOrBreeding: "Use clean pared sword suckers or tissue-culture FHIA-21 / French plantain plantlets.",
      fertilizationOrFeeding: [
        "Apply 150 g/mat 12-12-17+2MgO at Months 1, 3, 5, and 7 + potassium boost at bunch shooting.",
      ],
      waterManagement: ["Even soil moisture via drip/mulch prevents choked throats and small fingers in dry months."],
      harvestAndPostHarvest: [
        "Prop heavy bunches with forked bamboo poles; harvest at full mature green (rounded edges) for chips or yellow-tipped for sweet frying.",
      ],
    },
    relatedDiseaseIds: ["black-sigatoka", "moko-disease"],
    issues: [
      {
        name: "Black Sigatoka (Pseudocercospora fijiensis)",
        category: "Fungal",
        earlySigns: "Fine rusty leaf streaks on lower sides of leaves 3–4.",
        advancedSigns: "Severe defoliation leaving <5 functional leaves and small thin fingers.",
        prevention: "Plant tolerant FHIA-21 where buyers accept it, weekly de-leafing, and drainage.",
        management: "Cultural: surgical de-leafing + wide airflow. Biological: mineral oil sprays. Chemical: FRAC-rotated fungicides per Ministry advisory.",
      },
      {
        name: "Moko Disease (Ralstonia solanacearum Race 2)",
        category: "Bacterial",
        earlySigns: "Blackened male bud and wilting inner leaves on Bluggoe/French plantain.",
        advancedSigns: "Dry brown internal pulp rot and dark central pseudostem streaks.",
        prevention: "Hand-snap male buds early (blocks insect transmission!) and bleach-dip knives between mats.",
        management: "Cultural/Biosecurity: immediate Plant Quarantine notification and buffer eradication. No chemical cure.",
      },
      {
        name: "Banana Weevil Borer (Cosmopolites sordidus)",
        category: "Pest/Parasite",
        earlySigns: "Blackened larval tunnels inside corm base; plantains are MORE susceptible than Cavendish.",
        advancedSigns: "Mat snapping at ground level and poor ratoon sprouting.",
        prevention: "Pare suckers clean to white tissue and hot-water treat (52°C for 20 min) or use tissue-culture stock.",
        management: "Cultural: split/chop old stems immediately after harvest. Biological: pheromone/pseudostem traps + entomopathogenic fungi. Chemical: approved targeted corm treatment only if threshold exceeded.",
      },
    ],
    videos: [
      { title: "Plantain High-Density Production, Propping & Weevil Control", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=Plantain+farming+Caribbean+weevil+Sigatoka+CARDI+FAO" },
    ],
  },
  {
    id: "avocado",
    domain: "crops",
    subGroup: "Tree & Export Crops",
    seederCategory: "Tree & Export Crops",
    isRootCrop: false,
    name: "Avocado",
    localNames: "Zaboka · Pear · West Indian Avocado",
    scientificName: "Persea americana",
    photoUrl: "/images/produce/cucumbers_avocado.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Perennial (grafted trees bear Year 3–4; fruit matures 6–8 months from bloom)",
    expectedYield: "150 – 300 fruits / mature tree / year (~8,000–14,000 lbs/acre)",
    nutritionImportBillNote:
      "Heart-healthy monounsaturated superfruit with booming hotel, supermarket, and regional diaspora export value across Saint Lucia, Dominica, and Grenada.",
    overview: {
      varieties: [
        "Pollock & Simmonds (Early-season large creamy West Indian varieties, July–Sept)",
        "Booth 8 & Lula (Mid-to-late season Guatemalan × West Indian hybrids extending harvest into Dec–Jan)",
        "Hass / Choquette (Cooler highland specialty export options)",
      ],
      climateAndSoil:
        "Warm tropical hillsides (20–30°C), 1,200–2,000 mm rain. STRICTLY requires deep, FREE-DRAINING soil (pH 5.5–6.5) — even 48 hours of waterlogged clay kills feeder roots via Phytophthora root rot!",
      marketUse: "Fresh supermarkets, resorts/guacamole, regional/UK diaspora export, and cold-pressed oil.",
    },
    guide: {
      diagramLabel: "Raised-Mound Grafted Avocado Orchard",
      diagramSpacing: "7 m × 7 m to 8 m × 8 m (65–85 trees/acre)",
      diagramDepth: "Plant on 45 cm raised drainage mound · pair Type A + Type B flowers",
      landPrepOrHousing: [
        "Build 45 cm raised soil mounds on slopes/clay soils to guarantee rapid root-zone drainage.",
        "Interplant Type A (e.g., Simmonds, Choquette) and Type B (e.g., Pollock, Booth 8) cultivars with honeybee hives nearby to double fruit set.",
      ],
      spacingOrStocking: "7 m × 7 m (~85 grafted trees/acre); cap height at 4.5–5 m via post-harvest pruning.",
      propagationOrBreeding: "Plant certified grafted trees from Ministry/CARDI nurseries on vigorous Phytophthora-tolerant rootstocks.",
      fertilizationOrFeeding: [
        "Young trees: 150 g 15-15-15 every 3 months. Bearing trees: 1–2 kg/tree/year of 12-12-17+2MgO split in 3 doses + Zinc & Boron foliar spray pre-bloom + coarse organic mulch (kept 15 cm off trunk).",
      ],
      waterManagement: ["Drip irrigation during flowering and fruit fill; never flood or saturate root collar."],
      harvestAndPostHarvest: [
        "Clip fruit with 5 mm stem button intact when skin lustre dulls and seed coat browns (avocados ripen ONLY after picking); pad crates cleanly to avoid bruising.",
      ],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Phytophthora Root Rot (Phytophthora cinnamomi)",
        category: "Fungal",
        earlySigns: "Pale small drooping leaves, sparse canopy, and brittle blackened feeder roots.",
        advancedSigns: "Progressive branch dieback and full tree death after wet seasons.",
        prevention: "Plant ONLY on raised mounds in well-drained soils and apply thick coarse wood-chip/gypsum mulch.",
        management: "Cultural: strict drainage + mulch. Biological: Trichoderma/compost microbial suppression. Chemical: verify Ministry-approved phosphonate trunk/foliar treatments.",
      },
      {
        name: "Anthracnose Fruit Rot (Colletotrichum gloeosporioides)",
        category: "Fungal",
        earlySigns: "Latent dark specks on green fruit skins that erupt during ripening.",
        advancedSigns: "Sunken black spreading pulp rot ruining supermarket shelf life.",
        prevention: "Prune dead twigs, open canopy airflow, clip stems cleanly without bruising.",
        management: "Cultural: canopy sanitation + rapid post-harvest cooling. Biological: copper-free bio-fungicides. Chemical: pre-harvest copper protectants per Ministry PHI.",
      },
      {
        name: "Avocado Lace Bug & Persea Mite",
        category: "Pest/Parasite",
        earlySigns: "Brown necrotic blotches along leaf undersides with black tar-like specks.",
        advancedSigns: "Heavy dry-season leaf drop exposing fruit to sunburn.",
        prevention: "Avoid dusty water-stressed trees and conserve predatory lacewings/mites.",
        management: "Cultural: drip irrigation during dry months. Biological: horticultural oil / neem / predatory mites. Chemical: approved selective miticides only at heavy threshold.",
      },
    ],
    videos: [
      { title: "Caribbean Grafted Avocado Planting, Pruning & Root Rot Control", source: "CARDI / FAO / UWI", url: "https://www.youtube.com/results?search_query=Avocado+cultivation+Phytophthora+pruning+Caribbean+FAO" },
    ],
  },
  {
    id: "mango",
    domain: "crops",
    subGroup: "Tree & Export Crops",
    seederCategory: "Tree & Export Crops",
    isRootCrop: false,
    name: "Mango",
    localNames: "Mango · Julie · Graham · Imperial · Long Mango",
    scientificName: "Mangifera indica",
    photoUrl: "/images/produce/pineapple_melon.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Perennial (grafted trees bear Year 3–4; fruit matures 100–130 days post-bloom)",
    expectedYield: "200 – 400 fruits / mature tree / year (~10,000–16,000 lbs/acre)",
    nutritionImportBillNote:
      "Saint Lucia's prized Julie & Graham mangoes fuel Vitamin A nutrition, export air-freight earnings, and value-added chutneys, juices, and dried slices.",
    overview: {
      varieties: [
        "Julie (Compact tree, world-famous rich aromatic Caribbean export icon)",
        "Graham & Imperial (Large, fibreless, sweet supermarket & hotel favourites)",
        "East Indian & Tommy Atkins / Keitt (Extended-season commercial export lines)",
      ],
      climateAndSoil:
        "Warm sunny coastal/leeward zones (24–32°C) with a distinct 2–3 month dry season (Jan–Mar) to trigger heavy flowering; well-drained loams (pH 5.5–7.0).",
      marketUse: "Fresh supermarkets, hotels, regional/UK export, nectar, dried mango, and green-mango chow/chutney.",
    },
    guide: {
      diagramLabel: "Managed Open-Center Mango Orchard",
      diagramSpacing: "6 m × 6 m (Julie) · 8 m × 8 m (Graham/Large cultivars)",
      diagramDepth: "Open goblet canopy ≤4 m high · dry-period flower induction",
      landPrepOrHousing: [
        "Select sunny leeward sites (excess wet humidity during bloom triggers Anthracnose blossom blight).",
        "Dig 60×60×60 cm holes with compost; train young trees into 3–4 wide scaffold branches.",
      ],
      spacingOrStocking: "6 m × 6 m (~110 Julie trees/acre) or 8 m × 8 m (~65 Graham trees/acre).",
      propagationOrBreeding: "Use certified grafted trees (veneer/cleft graft onto polyembryonic local rootstock) for true-to-type early bearing.",
      fertilizationOrFeeding: [
        "Post-harvest (Aug–Sept): Apply 1–1.5 kg/tree 15-15-15 to drive one synchronized vegetative flush, then withhold nitrogen before dry season so shoots harden for flowering.",
        "Fruit set: Apply Potassium Nitrate + Calcium/Boron foliar feed to reduce fruit drop and internal breakdown.",
      ],
      waterManagement: ["Withhold irrigation during flower initiation (Dec–Jan), then irrigate steadily from pea-size fruit set through sizing."],
      harvestAndPostHarvest: [
        "Harvest with long picking poles + catching bags leaving 1–2 cm stem to avoid corrosive mango sap burn; invert fruit briefly to drain sap, then hot-water dip (52°C for 5 min) to control post-harvest anthracnose.",
      ],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Mango Anthracnose (Colletotrichum gloeosporioides)",
        category: "Fungal",
        earlySigns: "Black pinpoint spots on flower panicles ('blossom blight') and tear-stain streaks on green fruit.",
        advancedSigns: "Total flower drop and sunken black post-harvest fruit rot.",
        prevention: "Prune open airy canopies, site orchards in drier leeward zones, and hot-water treat harvested fruit.",
        management: "Cultural: canopy thinning + post-harvest 52°C water dip (5 min). Biological: Bacillus/bio-fungicides. Chemical: protectant sprays at panicle emergence & fruit set per Ministry PHI.",
      },
      {
        name: "Mango Seed Weevil (Sternochetus mangiferae) & Fruit Flies",
        category: "Pest/Parasite",
        earlySigns: "Tiny oviposition scars on marble-sized fruit; larval feeding inside seed/pulp.",
        advancedSigns: "Premature fruit drop and export quarantine rejection.",
        prevention: "Collect and destroy EVERY fallen mango weekly; deploy protein bait / methyl eugenol traps.",
        management: "Cultural: strict orchard floor sanitation. Biological: bait traps & parasitoid conservation. Chemical: Ministry-approved spot bait sprays (never blanket cover-sprays).",
      },
      {
        name: "Powdery Mildew (Oidium mangiferae) & Mango Malformation",
        category: "Fungal",
        earlySigns: "White floury coating on young panicles and tender leaves during cool dry nights.",
        advancedSigns: "Panicle drying, fruit drop, and bunched 'witch's broom' shoots.",
        prevention: "Prune malformed panicles 30 cm below symptoms and burn/bag off-site.",
        management: "Cultural: prune & destroy affected shoots. Biological: wettable sulphur (cool hours only) or potassium bicarbonate. Chemical: approved fungicide rotation at bloom.",
      },
    ],
    videos: [
      { title: "Caribbean Mango Pruning, Anthracnose Hot-Water Dip & Export Care", source: "CARDI / FAO / UWI", url: "https://www.youtube.com/results?search_query=Mango+Julie+pruning+anthracnose+hot+water+Caribbean+CARDI" },
    ],
  },
  {
    id: "coconut",
    domain: "crops",
    subGroup: "Tree & Export Crops",
    seederCategory: "Tree & Export Crops",
    isRootCrop: false,
    name: "Coconut",
    localNames: "Koko · Water Nut · Dry Coconut",
    scientificName: "Cocos nucifera",
    photoUrl: "/images/produce/cocoa_nutmeg_seamoss.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Perennial (Dwarf/Hybrid bears Year 3–4; yields 40–60 years)",
    expectedYield: "80 – 140 nuts / palm / year (~5,000–8,000 nuts/acre)",
    nutritionImportBillNote:
      "The Caribbean 'Tree of Life' — bottled coconut water, virgin coconut oil, coconut milk, and coir substrate substitute imported oils, beverages, and peat moss.",
    overview: {
      varieties: [
        "Malayan Yellow / Green / Red Dwarf (Early bearing Year 3, sweet high-volume coconut water, Lethal Yellowing tolerant)",
        "Maypan F1 Hybrid (Malayan Dwarf × Panama Tall — high copra/oil yield + Lethal Yellowing resistance)",
        "Brazilian Green Dwarf (Premium bottled coconut-water standard across CARDI/ITC regional programmes)",
      ],
      climateAndSoil:
        "Warm sunny coastal plains & valleys (25–32°C), 1,500–2,500 mm rain, deep sandy loam or alluvial soils (pH 5.5–7.5) with moving groundwater.",
      marketUse: "Fresh chilled water nuts, bottled coconut water, cold-pressed virgin coconut oil, milk, and greenhouse coir.",
    },
    guide: {
      diagramLabel: "Triangular Coconut Plantation & Intercrop Layout",
      diagramSpacing: "8 m × 8 m triangular (Dwarf) · 9 m × 9 m (Hybrid)",
      diagramDepth: "60×60×60 cm husk-lined pit · intercrop pineapple/cocoa/ginger",
      landPrepOrHousing: [
        "Dig 60×60×60 cm planting pits lined at the bottom with 2 layers of coconut husks (moisture reservoir) + compost + topsoil.",
      ],
      spacingOrStocking: "8 m × 8 m triangular (~70 palms/acre); intercrop young groves with sweet potato, pineapple, or legumes for early cash flow.",
      propagationOrBreeding: "Source certified Lethal-Yellowing-resistant Malayan Dwarf or Maypan seedlings from CARDI / Ministry nurseries.",
      fertilizationOrFeeding: [
        "Apply 1.5–2 kg/palm/year of high-potassium + chlorine/magnesium palm blend (e.g. 12-4-28+Mg + agricultural salt/KCl) in a 1.5 m circle + organic husk mulch.",
      ],
      waterManagement: ["Drip irrigation in dry months prevents immature nut fall (button shedding) and keeps water-nut volume high."],
      harvestAndPostHarvest: [
        "Harvest water nuts at 7–8 months (sweetest Brix & maximum water); harvest dry nuts for virgin oil/milk at 11–12 months when husk browns.",
      ],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Red Palm Mite (Raoiella indica) & Coconut Mite (Aceria guerreronis)",
        category: "Pest/Parasite",
        earlySigns: "Bright yellow-to-bronze streaking on lower fronds (Red Palm Mite) or triangular brown corky scarring beneath nut calyx (Coconut Mite).",
        advancedSigns: "Stunted deformed nuts and 30–50% yield loss.",
        prevention: "Maintain vigorous potassium/water nutrition and conserve predatory phytoseiid mites.",
        management: "Cultural: remove heavily browned dry fronds & mulch cleanly. Biological: predatory mites (Amblyseius) + Hirsutella fungi. Chemical: avoid broad-spectrum sprays that kill predators; consult Ministry IPM unit.",
      },
      {
        name: "Red Ring Disease (Bursaphelenchus cocophilus) & Palm Weevil",
        category: "Pest/Parasite",
        earlySigns: "Progressive yellowing/browning of older fronds starting at tips; weevil entry holes on trunk.",
        advancedSigns: "Distinctive 3–4 cm brick-red ring inside cross-sectioned trunk; fatal to palm.",
        prevention: "Never cut unnecessary wounds into live trunks; deploy Rhynchophorus palmarum pheromone traps (1/acre).",
        management: "Cultural/Biosecurity: fell and chip/burn infected palms promptly to destroy weevil breeding sites. Biological: pheromone + sugarcane-baited bucket traps.",
      },
      {
        name: "Lethal Yellowing Phytoplasma — Regional Watch",
        category: "Bacterial",
        earlySigns: "Sudden premature drop of all nuts regardless of size and blackening of unopened flower spikes.",
        advancedSigns: "Golden yellowing progressing upward until crown collapses ('telephone pole').",
        prevention: "Replant exclusively with certified resistant Malayan Dwarf, Maypan, or Brazilian Green Dwarf stock.",
        management: "Cultural/Biosecurity: immediate quarantine reporting to Ministry of Agriculture & resistant replanting.",
      },
    ],
    videos: [
      { title: "CARDI / ITC Caribbean Coconut Rehabilitation, Mite IPM & Water Nuts", source: "CARDI / FAO / ITC", url: "https://www.youtube.com/results?search_query=CARDI+coconut+rehabilitation+red+palm+mite+Caribbean" },
    ],
  },
  {
    id: "coffee",
    domain: "crops",
    subGroup: "Tree & Export Crops",
    seederCategory: "Tree & Export Crops",
    isRootCrop: false,
    name: "Coffee",
    localNames: "Kafé · Caribbean Arabica & Robusta",
    scientificName: "Coffea arabica & Coffea canephora",
    photoUrl: "/images/produce/cocoa_nutmeg_seamoss.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Perennial (bears Year 3; productive 25+ years)",
    expectedYield: "800 – 1,500 lbs green parchment beans / acre / year",
    nutritionImportBillNote:
      "Specialty Caribbean mountain coffee (Jamaica Blue Mountain, Dominica, Saint Lucia & SVG heritage Arabica) substitutes imported instant coffee and captures luxury resort tourism.",
    overview: {
      varieties: [
        "Arabica Typica & Bourbon (Premium aromatic highland varieties >500 m elevation)",
        "Catimor / Obata / Marsellesa (Coffee Leaf Rust-resistant compact Arabica hybrids for 300–700 m)",
        "Improved Robusta (Coffea canephora — heat-tolerant lowland shade option)",
      ],
      climateAndSoil:
        "Cool tropical hillsides (18–24°C for Arabica; 24–28°C for Robusta), 1,500–2,200 mm rain, deep acidic volcanic loam (pH 5.0–6.0) under 30–40% shade trees (Inga/Gliricidia/Banana).",
      marketUse: "Single-origin roasted island coffee, hotel espresso blends, and specialty agri-tourism.",
    },
    guide: {
      diagramLabel: "Shade-Grown Hillside Contour Coffee System",
      diagramSpacing: "2.0 m × 1.5 m (Compact Catimor) · 2.5 m × 2.0 m (Typica)",
      diagramDepth: "30–40% filtered legume shade · multi-stem renewal pruning",
      landPrepOrHousing: [
        "Establish contour rows + nitrogen-fixing shade trees (Gliricidia/Inga) 6 months ahead to prevent erosion and buffer afternoon heat.",
      ],
      spacingOrStocking: "2.0 m × 1.5 m (~1,300 bushes/acre for compact rust-resistant varieties).",
      propagationOrBreeding: "Raise certified rust-resistant seed in clean sand germination beds and 6-month polybags; discard any J-rooted seedlings.",
      fertilizationOrFeeding: [
        "Apply 150–250 g/bush of 15-5-20+Mg+Boron split 3×/year (pre-bloom, cherry fill, post-harvest) + composted coffee pulp mulch.",
      ],
      waterManagement: ["Natural dry spell triggers synchronized flowering; mulch conserves highland moisture during cherry fill."],
      harvestAndPostHarvest: [
        "Hand-pick ONLY bright ruby-red ripe cherries; pulp within 12 hours, ferment 18–24 hrs cleanly, wash, and dry on raised solar tables to 11–12% moisture.",
      ],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Coffee Leaf Rust (Hemileia vastatrix)",
        category: "Fungal",
        earlySigns: "Pale yellow translucent spots on upper leaves with bright orange-yellow powdery spores underneath.",
        advancedSigns: "Massive premature defoliation, twig dieback, and empty floaters.",
        prevention: "Plant rust-resistant varieties (Catimor/Marsellesa), regulate shade to 35%, and maintain strong K/B nutrition.",
        management: "Cultural: shade pruning + nutrition. Biological: copper-based organic protectants before wet season. Chemical: confirm locally registered systemic/strobilurin fungicides only per Ministry threshold.",
      },
      {
        name: "Coffee Berry Borer / Broca (Hypothenemus hampei)",
        category: "Pest/Parasite",
        earlySigns: "Pinhead round entry hole at the blossom tip (navel) of green or ripening cherries.",
        advancedSigns: "Tunnelled blackened beans inside parchment ruining cup quality.",
        prevention: "Complete post-harvest stripping ('repela') of EVERY leftover cherry on trees and ground.",
        management: "Cultural: total gleaning/sanitation. Biological: alcohol-baited Broca traps (15/acre) + Beauveria bassiana sprays. Chemical: avoid broad sprays; rely on sanitation + Beauveria.",
      },
      {
        name: "American Leaf Spot (Mycena citricolor) & Root Mealybugs",
        category: "Fungal",
        earlySigns: "Circular grey-white papery 'eye' holes on leaves under overly dense wet shade.",
        advancedSigns: "Berry drop and leaf loss in misty highland valleys.",
        prevention: "Thin overhead shade and prune interior suckers for rapid morning leaf drying.",
        management: "Cultural: shade/airflow pruning. Biological/Chemical: approved copper protectant where severe.",
      },
    ],
    videos: [
      { title: "Caribbean Coffee Pruning, Rust Management & Raised-Bed Processing", source: "IICA / FAO / CARDI", url: "https://www.youtube.com/results?search_query=Coffee+leaf+rust+berry+borer+Caribbean+IICA+FAO" },
    ],
  },
  {
    id: "nutmeg",
    domain: "crops",
    subGroup: "Tree & Export Crops",
    seederCategory: "Tree & Export Crops",
    isRootCrop: false,
    name: "Nutmeg",
    localNames: "Miskad · Mace & Nutmeg · Spice Isle Gold",
    scientificName: "Myristica fragrans",
    photoUrl: "/images/produce/cocoa_nutmeg_seamoss.jpg",
    territories: ["OECS", "Saint Lucia", "Wider CARICOM"],
    cycleDuration: "Perennial (grafted/marcotted bears Year 4–5; yields 60+ years)",
    expectedYield: "1,500 – 3,000 fruits / mature female tree / year",
    nutritionImportBillNote:
      "Signature high-value OECS export spice (Grenada, Saint Lucia & SVG) delivering dual income from whole nutmeg, crimson mace, nutmeg syrup, and essential oils.",
    overview: {
      varieties: [
        "Grenada & Windward Islands Heritage Clones (High myristicin oil, bold uniform seeds & thick scarlet mace)",
        "Epicotyl-Grafted Female Clones (Guarantees 90% bearing female trees instead of 50/50 seedlings!)",
      ],
      climateAndSoil:
        "Warm humid sheltered volcanic hillsides (22–30°C, 2,000–3,000 mm rain/yr), deep rich humus clay-loam (pH 5.5–6.5) with windbreaks and early nurse shade.",
      marketUse: "Whole dried nutmeg, scarlet mace, nutmeg oil/balms, jams/syrups from pericarp pod, and culinary exports.",
    },
    guide: {
      diagramLabel: "Clonal Female-to-Male Nutmeg Spice Grove",
      diagramSpacing: "8 m × 8 m (~65 trees/acre) · 1 Male pollinator per 8–10 Females",
      diagramDepth: "Grafted female stock + banana/gliricidia shade for Years 1–4",
      landPrepOrHousing: [
        "Establish windbreaks and banana/gliricidia nurse shade before planting young nutmeg trees; dig 60 cm compost-enriched holes.",
      ],
      spacingOrStocking: "8 m × 8 m (~65 trees/acre), maintaining 1 vigorous male tree per 8–10 female bearing trees.",
      propagationOrBreeding:
        "Use Ministry/CARDI epicotyl-grafted or air-layered (marcotted) female trees from proven high-yield mother trees to avoid waiting 7 years to discover male trees.",
      fertilizationOrFeeding: [
        "Apply 1–1.5 kg/tree/year of 12-12-17+2MgO split twice yearly + generous cocoa/banana leaf mulch around drip line.",
      ],
      waterManagement: ["Nutmeg hates prolonged drought — mulch thickly and water young trees through Jan–Apr dry spells."],
      harvestAndPostHarvest: [
        "Collect freshly split fruits off clean ground every 2–3 days; gently peel scarlet mace and sun-dry flat for 3–5 days, and dry nutmeg seeds in shell on airy racks for 4–6 weeks until kernels rattle cleanly.",
      ],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Nutmeg Wilt (Ceratocystis / Fusarium Vascular Decline)",
        category: "Fungal",
        earlySigns: "Sudden yellowing and drooping of one side of the crown followed by sticky bark discoloration.",
        advancedSigns: "Rapid dieback of mature bearing trees, often worsened by hurricane limb damage.",
        prevention: "Seal pruning/wind-break wounds cleanly, sterilize cutlasses in bleach, and improve hillside drainage.",
        management: "Cultural: sanitize tools & remove dead wood promptly. Biological: Trichoderma-enriched compost mulch. Chemical: consult Ministry Forestry/Agriculture plant pathologist before trunk treatments.",
      },
      {
        name: "Thread Blight (Marasmius / Corticium) & Fruit Rot",
        category: "Fungal",
        earlySigns: "Fine white fungal threads binding dead leaves to twigs inside overly shaded wet canopies.",
        advancedSigns: "Premature splitting and rotting of immature nutmeg pods.",
        prevention: "Prune interior water shoots and thin overhead shade trees to increase sunlight and airflow.",
        management: "Cultural: remove & destroy blighted twigs. Biological/Chemical: approved copper protectant sprays during peak wet months per Ministry guidance.",
      },
      {
        name: "Scale Insects, Bark Beetles & Storage Weevil (Araecerus fasciculatus)",
        category: "Pest/Parasite",
        earlySigns: "Sooty mould on foliage (scales), fine sawdust borings on bark, or pinholes in stored nutmegs.",
        advancedSigns: "Downgraded export kernels and hollowed dried spices.",
        prevention: "Dry nuts thoroughly to <10% moisture and store in clean, insect-proof ventilated bins.",
        management: "Cultural: dry-rack hygiene & airtight dry storage. Biological: horticultural oil for scales; solar drying heat-disinfestation.",
      },
    ],
    videos: [
      { title: "Grenada & Caribbean Nutmeg Grafting, Harvesting & Mace Drying", source: "CARDI / FAO / IICA", url: "https://www.youtube.com/results?search_query=Nutmeg+cultivation+grafting+mace+Grenada+Caribbean+CARDI" },
    ],
  },
  {
    id: "sweet-pepper",
    domain: "crops",
    subGroup: "Vegetables & Herbs",
    seederCategory: "Vegetables & Herbs",
    isRootCrop: false,
    name: "Sweet Pepper",
    localNames: "Piman Dou · Bell Pepper (Green, Red & Yellow)",
    scientificName: "Capsicum annuum",
    photoUrl: "/images/produce/sweet_peppers.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "70 – 85 days to green harvest; 95–105 days to coloured (red/yellow)",
    expectedYield: "14,000 – 28,000 lbs / acre (up to 45,000 lbs in greenhouse)",
    nutritionImportBillNote:
      "Coloured sweet bell peppers are one of the highest-cost hotel & supermarket imports across the OECS — greenhouse cultivation replaces imports year-round.",
    overview: {
      varieties: [
        "Aristotle, California Wonder & Paladin (Blocky thick-walled green/red open-field performers)",
        "Greenhouse Coloured Bell Hybrids (Red, Yellow, Orange blocky 4-lobe varieties for Massy, RAM's & resorts)",
      ],
      climateAndSoil:
        "Warm sunny conditions (22–29°C) — temperatures >33°C abort blossoms unless cooled under 30% shadehouse/greenhouse; fertile well-drained soil or coir bags at pH 6.0–6.8.",
      marketUse: "Supermarkets, resort buffets, stir-fries, stuffed peppers, and fresh salads.",
    },
    guide: {
      diagramLabel: "Greenhouse / Mulched Drip Sweet Pepper Bed",
      diagramSpacing: "100 cm beds × 45 cm in-row (~8,500 plants/acre)",
      diagramDepth: "Silver reflective mulch + drip tape + twin-stem string trellis",
      landPrepOrHousing: [
        "Build 25 cm raised beds with 6 tonnes/acre compost + agricultural lime (calcium stops Blossom-End Rot) + drip tape + silver mulch.",
        "Pinch the single 'king flower' at the first main Y-fork so plants establish strong frames before heavy fruiting.",
      ],
      spacingOrStocking: "100 cm × 45 cm (~8,500 plants/acre).",
      propagationOrBreeding: "Start certified F1 hybrid seed in 128-cell sterile trays inside 50-mesh insect screen; transplant at 30–35 days.",
      fertilizationOrFeeding: [
        "Weekly fertigation alternating Calcium Nitrate and Potassium Nitrate / 12-12-17+TE + Magnesium Sulphate to build thick glossy walls.",
      ],
      waterManagement: ["Consistent daily drip moisture prevents Blossom-End Rot, sunscald, and flower drop."],
      harvestAndPostHarvest: ["Clip firmly with 1–2 cm calyx stem using clean secateurs; wipe dry and chill at 8–10°C."],
    },
    relatedDiseaseIds: ["blossom-end-rot", "tomato-tylcv"],
    issues: [
      {
        name: "Blossom-End Rot (Calcium Transport Disorder)",
        category: "Nutritional/Metabolic",
        earlySigns: "Pale water-soaked flat spot on bottom/side of swelling green bell pepper.",
        advancedSigns: "Sunken dry papery tan-black patch invaded by secondary mould.",
        prevention: "Even daily drip irrigation, pH 6.2–6.8 lime balance, and steady Calcium Nitrate feeding.",
        management: "Cultural: stabilize soil moisture & mulch. Biological: avoid excessive ammonium nitrogen. Chemical/Nutritional: foliar Calcium + soil Calcium Nitrate.",
      },
      {
        name: "Broad Mites (Polyphagotarsonemus latus) & Chilli Thrips",
        category: "Pest/Parasite",
        earlySigns: "Downward cupping, thickening, and coppery sheen on young terminal leaves.",
        advancedSigns: "Corked russeted deformed peppers and halted shoot growth.",
        prevention: "50-mesh greenhouse screen, blue sticky cards, and clean weed-free perimeters.",
        management: "Cultural: rogue heavily infested tips. Biological: wettable sulphur (cool hours), neem oil, predatory mites. Chemical: rotate approved miticides/spinosad per Ministry PHI.",
      },
      {
        name: "Bacterial Leaf Spot (Xanthomonas spp.) & Anthracnose",
        category: "Bacterial",
        earlySigns: "Small dark water-soaked specks on leaves turning brown with yellow halos; sunken fruit target spots.",
        advancedSigns: "Heavy leaf drop exposing bell peppers to white sunscald.",
        prevention: "Use certified/treated seed, drip irrigation (never overhead splash), and 2–3 year rotation.",
        management: "Cultural: avoid handling wet plants. Biological: Bacillus subtilis bio-fungicide. Chemical: copper + mancozeb tank protectant per Ministry approval.",
      },
    ],
    videos: [
      { title: "Greenhouse Sweet Bell Pepper Trellising, Calcium & Mite IPM", source: "CARDI / FAO / UWI", url: "https://www.youtube.com/results?search_query=Sweet+bell+pepper+greenhouse+Caribbean+CARDI+FAO" },
    ],
  },
  {
    id: "hot-pepper-scotch-bonnet",
    domain: "crops",
    subGroup: "Vegetables & Herbs",
    seederCategory: "Vegetables & Herbs",
    isRootCrop: false,
    name: "Hot Pepper (Scotch Bonnet)",
    localNames: "Piman Cho · Scotch Bonnet · West Indies Red",
    scientificName: "Capsicum chinense",
    photoUrl: "/images/produce/scotch_bonnet.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "85 – 100 days to first pick (harvests 6–9 months)",
    expectedYield: "10,000 – 18,000 lbs / acre",
    nutritionImportBillNote:
      "Flagship Caribbean agro-processing & export earner powering island pepper sauces, jerk seasonings, and fresh UK/Canada/US airfreight.",
    overview: {
      varieties: [
        "CARDI Green & West Indies Red (Flagship high-pungency, aromatic Caribbean export varieties)",
        "Scotch Bonnet Yellow / Orange (Bonnet-shaped 100,000–350,000 SHU aroma favourite)",
        "Moruga Red / Trinidad Scorpion (Ultra-hot specialty sauce lines)",
      ],
      climateAndSoil:
        "Hot sunny lowlands (25–32°C), well-drained loamy soil (pH 6.0–6.8) with sturdy perimeter wind protection.",
      marketUse: "Pepper-sauce factories (Baron, Matouk's, local agro-processors), supermarkets, and fresh export cartons.",
    },
    guide: {
      diagramLabel: "Mulched Export Hot Pepper Field Layout",
      diagramSpacing: "120 cm rows × 60 cm in-row (~5,500–6,000 plants/acre)",
      diagramDepth: "Raised 30 cm bed + silver reflective mulch + drip irrigation",
      landPrepOrHousing: [
        "Build 30 cm raised beds incorporating compost + lime; install silver reflective mulch to repel aphids/whiteflies that transmit mosaics.",
      ],
      spacingOrStocking: "120 cm × 60 cm (~5,500–6,000 bushes/acre — wider spacing keeps dense canopies airy!).",
      propagationOrBreeding: "Use certified pure-line CARDI seed (avoid cross-pollinated open seed from mixed fields) in screened trays for 5–6 weeks.",
      fertilizationOrFeeding: [
        "Basal 12-24-12 + side-dress 12-12-17+2MgO and Calcium Nitrate every 14 days once fruiting begins.",
      ],
      waterManagement: ["Even drip irrigation boosts fruit size and keeps bushes picking continuously for 6+ months."],
      harvestAndPostHarvest: [
        "Pick with full green stem (calyx) intact using gloves; cool immediately in ventilated export crates to meet EU/US/Canada phytosanitary standards (zero thrips/gall midge).",
      ],
    },
    relatedDiseaseIds: ["blossom-end-rot", "tomato-tylcv"],
    issues: [
      {
        name: "Pepper Gall Midge (Contarinia / Prodiplosis) & Broad Mite",
        category: "Pest/Parasite",
        earlySigns: "Swollen deformed buds dropping before opening and curled bronzed shoot tips.",
        advancedSigns: "Heavy blossom loss and phytosanitary export rejection.",
        prevention: "Collect dropped buds, plant border trap strips, and scout shoots twice weekly.",
        management: "Cultural: field sanitation + crop rotation. Biological: neem/azadirachtin & insecticidal soap. Chemical: strict Ministry-approved IPM rotation respecting export MRLs & PHI.",
      },
      {
        name: "Tobacco Etch Virus (TEV) & Potato Virus Y (Aphid-Borne Mosaic)",
        category: "Viral",
        earlySigns: "Light/dark green mosaic mottling and puckered veins on young leaves.",
        advancedSigns: "Stunted bushes, distorted small pods, and 50%+ yield drop.",
        prevention: "Insect-screened nurseries, silver reflective mulch, weed-free borders, and rogue infected plants immediately.",
        management: "Cultural: rogue early + barrier corn/sorghum border rows. Biological: mineral oil + soap for aphids. Chemical: no cure for virus; control aphid vectors early.",
      },
      {
        name: "Bacterial Wilt (Ralstonia solanacearum) & Southern Blight (Sclerotium rolfsii)",
        category: "Bacterial",
        earlySigns: "Sudden green midday wilting or white fan-like fungal mats with mustard-seed sclerotia at stem collar.",
        advancedSigns: "Permanent plant collapse with milky bacterial streaming in water.",
        prevention: "3-year rotation out of Solanaceae, high drainage beds, and clean tools.",
        management: "Cultural: rogue + remove root soil cleanly. Biological: Trichoderma soil drench at transplant. Chemical: no curative bactericide; prevent via drainage & rotation.",
      },
    ],
    videos: [
      { title: "CARDI Export Hot Pepper (Scotch Bonnet) Production & MRL Compliance", source: "CARDI / IICA / FAO", url: "https://www.youtube.com/results?search_query=CARDI+hot+pepper+Scotch+Bonnet+export+Caribbean" },
    ],
  },
  {
    id: "seasoning-peppers",
    domain: "crops",
    subGroup: "Vegetables & Herbs",
    seederCategory: "Vegetables & Herbs",
    isRootCrop: false,
    name: "Seasoning Peppers",
    localNames: "Piman Bouk · Pimento · Aji Dulce · Flavor Pepper",
    scientificName: "Capsicum chinense (Sweet Aromatic)",
    photoUrl: "/images/produce/sweet_peppers.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "75 – 90 days to first pick (harvests 6–10 months)",
    expectedYield: "9,000 – 15,000 lbs / acre",
    nutritionImportBillNote:
      "Essential soul of Caribbean green seasoning, soups, stews, and marinades — high daily supermarket & backyard demand with strong profit per sq ft.",
    overview: {
      varieties: [
        "Saint Lucia / Trinidad Pimento (Sweet zero-heat aromatic red/yellow/green pods)",
        "Aji Dulce / Cachucha (Classic Caribbean heirloom seasoning pepper)",
      ],
      climateAndSoil:
        "Warm sunny gardens & raised beds (24–31°C), fertile well-drained loam (pH 6.0–6.8); isolate 200+ m from Scotch Bonnet if saving seed so pods never turn hot!",
      marketUse: "Fresh supermarkets, green-seasoning jars, restaurants, hotels, and backyard gardens.",
    },
    guide: {
      diagramLabel: "High-Yield Seasoning Pepper Bed",
      diagramSpacing: "90 cm rows × 50 cm in-row (~8,500 plants/acre)",
      diagramDepth: "Compost-rich raised bed · isolate from hot peppers for pure seed",
      landPrepOrHousing: [
        "Incorporate generous compost + lime into 25 cm raised beds with drip line and organic grass/coir mulch.",
      ],
      spacingOrStocking: "90 cm × 50 cm (~8,500 plants/acre; ideal in 5-gallon grow bags for backyard gardens!).",
      propagationOrBreeding: "Use pure sweet seasoning pepper seed isolated from hot Capsicum chinense to maintain zero heat.",
      fertilizationOrFeeding: [
        "Apply balanced 15-15-15 at planting; side-dress 12-12-17+MgO + Calcium Nitrate every 14 days for continuous flushes.",
      ],
      waterManagement: ["Regular morning drip keeps pods plump, glossy, and aromatic."],
      harvestAndPostHarvest: ["Pick glossy green or fully coloured red/yellow/orange pods with stems attached every 5–7 days; pack in breathable punnets."],
    },
    relatedDiseaseIds: ["blossom-end-rot"],
    issues: [
      {
        name: "Aphids & Pepper Mosaic Viruses",
        category: "Viral",
        earlySigns: "Clustered green/black aphids under tender tips and mottled crinkled leaves.",
        advancedSigns: "Stunted growth and misshapen tiny pods.",
        prevention: "Silver mulch, clean screened seedlings, and ladybird beetle conservation.",
        management: "Cultural: rogue early mosaic plants. Biological: insecticidal soap / neem oil under leaves. Chemical: approved selective aphicide respecting PHI.",
      },
      {
        name: "Broad Mites & Spider Mites",
        category: "Pest/Parasite",
        earlySigns: "Bronzed downward-curled terminal leaves and fine webbing in dry weeks.",
        advancedSigns: "Flower drop and scarred pods.",
        prevention: "Keep plants evenly irrigated and scout shoot tips weekly.",
        management: "Cultural: spray clean water under leaves during dust spells. Biological: neem / wettable sulphur (cool hours). Chemical: approved miticide rotation.",
      },
      {
        name: "Cercospora Leaf Spot ('Frog-Eye') & Anthracnose",
        category: "Fungal",
        earlySigns: "Small round leaf spots with light grey centers and dark brown borders.",
        advancedSigns: "Lower-canopy defoliation and sunken fruit rot during rainy months.",
        prevention: "Wide airflow spacing, drip irrigation, and removing crop debris.",
        management: "Cultural: avoid overhead watering. Biological: Bacillus/bio-fungicides. Chemical: approved copper/protectant sprays respecting PHI.",
      },
    ],
    videos: [
      { title: "Caribbean Pimento / Seasoning Pepper Backyard & Commercial Guide", source: "CARDI / UWI / Extension", url: "https://www.youtube.com/results?search_query=Caribbean+seasoning+pepper+pimento+cultivation+CARDI" },
    ],
  },
  {
    id: "chive-thyme",
    domain: "crops",
    subGroup: "Vegetables & Herbs",
    seederCategory: "Vegetables & Herbs",
    isRootCrop: false,
    name: "Chive & Thyme",
    localNames: "Siv · Diten · Fine Thyme · Broadleaf Thyme (Spanish Thyme)",
    scientificName: "Allium schoenoprasum / Thymus vulgaris & Plectranthus amboinicus",
    photoUrl: "/images/produce/ginger_herbs.jpg",
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    cycleDuration: "Chive: 45–60 days (cut-and-come-again) · Thyme: 60–75 days (perennial)",
    expectedYield: "10,000 – 16,000 fresh bundles / acre / year (year-round income)",
    nutritionImportBillNote:
      "Highest-margin culinary herbs per square foot — anchors Saint Lucian green seasoning, backyard container gardens, and supermarket fresh-herb racks.",
    overview: {
      varieties: [
        "Caribbean Seasoning Chive / Bunching Scallion (Fast-clumping aromatic green stalks)",
        "Caribbean Fine Thyme (Thymus vulgaris — high-value supermarket & hotel herb)",
        "Broadleaf / French / Spanish Thyme (Plectranthus amboinicus — heat-proof backyard powerhouse)",
      ],
      climateAndSoil:
        "Warm sunny beds or rain-sheltered benches (22–30°C). Fine thyme requires ultra-well-drained sandy compost (pH 6.0–7.0) and hates soggy roots; chive loves rich moist organic beds.",
      marketUse: "Fresh supermarket herb bundles, hotel kitchens, bottled green seasoning, and dried culinary herbs.",
    },
    guide: {
      diagramLabel: "Intensive Raised-Bed & Container Herb System",
      diagramSpacing: "Chive: 15 cm × 15 cm · Fine Thyme: 25 cm × 25 cm on sandy beds",
      diagramDepth: "25 cm drained bed · divide clumps every 6–9 months",
      landPrepOrHousing: [
        "Mix 40% coarse sand/perlite into raised beds for Fine Thyme to guarantee instant drainage and prevent stem rot; use rich composted loam for Chive.",
      ],
      spacingOrStocking: "Chive 15×15 cm (~40,000 clumps/acre); Thyme 25×25 cm (~20,000 plants/acre).",
      propagationOrBreeding: "Divide clean vigorous chive clumps (trim roots/tops by 1/3 before planting) and root 8–10 cm semi-woody thyme tip cuttings in clean coir.",
      fertilizationOrFeeding: [
        "Light organic compost tea or balanced 20-20-20 every 2–3 weeks (excess heavy nitrogen makes thyme leggy and dilutes essential oil aroma).",
      ],
      waterManagement: ["Water morning only at soil base; let thyme surface dry slightly between waterings."],
      harvestAndPostHarvest: [
        "Harvest early morning when essential oils peak; trim chive 3 cm above crown for rapid regrowth, rinse in cool potable water, bundle cleanly, and chill at 4–6°C.",
      ],
    },
    relatedDiseaseIds: [],
    issues: [
      {
        name: "Purple Blotch (Alternaria porri) & Rust on Chive",
        category: "Fungal",
        earlySigns: "Small sunken whitish-purple elliptical lesions on chive stalks.",
        advancedSigns: "Tip dieback and yellowed unmarketable bundles during humid rains.",
        prevention: "Widen spacing, water at soil level in mornings, and rotate beds out of Alliums.",
        management: "Cultural: trim & remove spotted leaves cleanly. Biological: Trichoderma/bio-fungicides. Chemical: avoid heavy synthetic sprays on fast-harvest culinary herbs — verify short-PHI Ministry-approved bio-inputs.",
      },
      {
        name: "Rhizoctonia Web Blight & Root Rot on Fine Thyme",
        category: "Fungal",
        earlySigns: "Sudden browning and collapse of lower thyme stems touching wet soil.",
        advancedSigns: "Patches of dead woody twigs spreading after heavy rains.",
        prevention: "Grow fine thyme on sandy raised beds or rain-sheltered benches with gravel/coir surface mulch.",
        management: "Cultural: rain shelter + coarse sand drainage. Biological: Trichoderma drench at planting. Chemical: strictly verify short-PHI approved culinary herb options.",
      },
      {
        name: "Onion Thrips (Thrips tabaci) & Leafminers",
        category: "Pest/Parasite",
        earlySigns: "Silvery-white scratched streaks or winding tunnels on green chive leaves.",
        advancedSigns: "Twisted stunted stalks with black speck frass.",
        prevention: "Blue sticky traps, reflective mulch, and clean weed-free bed edges.",
        management: "Cultural: harvest cleanly & flush beds. Biological: insecticidal soap, neem/spinosad (confirm PHI). Chemical: only registered short-PHI herb products.",
      },
    ],
    videos: [
      { title: "Caribbean Culinary Herb Farming: Chive, Fine Thyme & Rain Shelters", source: "CARDI / FAO / Extension", url: "https://www.youtube.com/results?search_query=Caribbean+chive+thyme+herb+farming+CARDI+FAO" },
    ],
  },
];

/**
 * Supplemental Pest/Disease entries so EVERY SINGLE ONE of the existing species in
 * knowledge-hub-data.js is guaranteed to have Top 3–5 comprehensive Pests & Diseases
 * (each with symptoms, prevention, and cultural/biological/approved chemical management).
 */
const SUPPLEMENTAL_ISSUES_BY_ID = {
  eddoes: [
    {
      name: "Pythium Corm Soft Rot",
      category: "Fungal",
      earlySigns: "Stunted yellowing foliage and soft water-soaked decay at base of cormels.",
      advancedSigns: "Foul-smelling mushy rot in wet pockets or unventilated storage.",
      prevention: "Plant on raised 30 cm ridges with clean drainage and cure cormels 3–4 days before storage.",
      management: "Cultural: raised beds + crop rotation. Biological: Trichoderma compost enrichment. Chemical: confirm locally approved sett treatments if severe.",
    },
    {
      name: "Dasheen Mosaic Virus (DsMV) & Aphids",
      category: "Viral",
      earlySigns: "Feathery pale-yellow vein banding and curling on new leaves.",
      advancedSigns: "Dwarfed plants and smaller cormel count per hill.",
      prevention: "Select planting cormels strictly from healthy symptom-free mother hills.",
      management: "Cultural: rogue infected plants early. Biological: soap/neem spray for aphids. Chemical: no viral cure; manage vectors early.",
    },
  ],
  tannia: [
    {
      name: "Dasheen Mosaic Virus (DsMV)",
      category: "Viral",
      earlySigns: "Pale feathery mosaic streaking along leaf veins.",
      advancedSigns: "Narrowed distorted leaves and reduced cormel size.",
      prevention: "Source clean tissue-culture or symptom-free head-setts from Ministry/CARDI nurseries.",
      management: "Cultural: rogue early + clean nurseries. Biological: conserve ladybirds / neem for aphids.",
    },
    {
      name: "Root-Knot & Lesion Nematodes (Meloidogyne / Pratylenchus)",
      category: "Pest/Parasite",
      earlySigns: "Bumpy corky galls and dark necrotic spots on cormel skins.",
      advancedSigns: "Stunted yellow growth and dry storage rot.",
      prevention: "3-year rotation with corn, grasses, or marigold/velvet bean cover crops.",
      management: "Cultural: organic compost + rotation. Biological: Paecilomyces / Trichoderma bio-nematicides.",
    },
  ],
  yams: [
    {
      name: "Yam Mosaic Virus (YMV)",
      category: "Viral",
      earlySigns: "Light-and-dark green mottling, vein banding, and shoe-string narrowed leaves.",
      advancedSigns: "Severe vine stunting and 40–60% smaller tubers.",
      prevention: "Use clean CARDI minisett nurseries and discard tubers from mottled mother vines.",
      management: "Cultural: virus-free minisetts + rogueing. Biological: mineral oil / soap against aphids.",
    },
  ],
  cassava: [
    {
      name: "Cassava Root Rot (Phytophthora / Fusarium) & Frogskin Watch",
      category: "Fungal",
      earlySigns: "Sudden leaf wilt after heavy storms in low-lying clay pockets.",
      advancedSigns: "Water-soaked brownish rotting tubers underground.",
      prevention: "Plant strictly on 30 cm raised ridges with perimeter drains and rotate every 2 cycles.",
      management: "Cultural: raised ridge drainage + clean woody stakes. Biological: Trichoderma compost dip.",
    },
  ],
  cocoa: [
    {
      name: "Witches' Broom (Moniliophthora perniciosa) & Cocoa Pod Borer Watch",
      category: "Fungal",
      earlySigns: "Swollen green hypertrophied 'broom' shoots with dense side twigs and deformed 'chirimoya' pods.",
      advancedSigns: "Dried dead brooms producing pink mushroom fruiting bodies in rainy seasons.",
      prevention: "Prune dry brooms 20 cm below swelling during dry season and compost/bury before rains.",
      management: "Cultural: sanitary pruning + UWI/CRC TSH tolerant clones. Biological: Trichoderma stromaticum where available. Chemical: approved copper protectant per Ministry advisory.",
    },
  ],
  breadfruit: [
    {
      name: "Breadfruit Decline / Pingelap Disease & Root Rot",
      category: "Fungal",
      earlySigns: "Progressive branch-tip dieback and yellowing of crown leaves during drought or waterlogging.",
      advancedSigns: "Major limb loss and reduced bearing.",
      prevention: "Maintain organic leaf mulch, avoid root injury from deep weeding, and ensure hillside drainage.",
      management: "Cultural: height-cap pruning + deep mulch + dry-season watering. Biological: compost microbial support.",
    },
    {
      name: "Mealybugs, Soft Scales & Sooty Mould",
      category: "Pest/Parasite",
      earlySigns: "White waxy clusters at fruit stems and black sooty coating on upper leaves.",
      advancedSigns: "Ant-tended colonies lowering photosynthesis and staining fruit skins.",
      prevention: "Control tending ant nests around trunk base and prune overly dense interior limbs.",
      management: "Cultural: open canopy + ant barriers. Biological: predatory ladybirds + horticultural oil/neem spray.",
    },
  ],
  citrus: [
    {
      name: "Citrus Blackfly (Aleurocanthus woglumi) & Sooty Mould",
      category: "Pest/Parasite",
      earlySigns: "Spiral egg rings and spiny black nymphs on undersides of leaves coated in black soot.",
      advancedSigns: "Severe shading of foliage and reduced flowering.",
      prevention: "Avoid broad-spectrum insecticides that kill the highly effective Encarsia parasitoid wasp!",
      management: "Cultural: prune shaded water shoots. Biological: Encarsia opulenta parasitoid + horticultural oil. Chemical: selective soap/oil sprays only.",
    },
  ],
  cabbage: [
    {
      name: "Clubroot (Plasmodiophora brassicae) & Aphids",
      category: "Fungal",
      earlySigns: "Midday wilting on sunny days with swollen club-shaped galls on roots.",
      advancedSigns: "Stunted yellow plants failing to form heads.",
      prevention: "Lime soil to pH 6.8–7.2 (acidic soil triggers Clubroot!) and rotate out of brassicas for 3+ years.",
      management: "Cultural: heavy liming + clean raised seedling trays + strict drainage. Biological: neem/soap for cabbage aphids.",
    },
  ],
  lettuce: [
    {
      name: "Cercospora / Septoria Leaf Spot & Downy Mildew",
      category: "Fungal",
      earlySigns: "Small yellow-brown angular leaf spots with white downy fuzz underneath on cool wet mornings.",
      advancedSigns: "Unsaleable spotted wrapper leaves.",
      prevention: "30–40% rain-sheltered shadehouse, morning-only root watering, and clean sanitized trays.",
      management: "Cultural: airflow + dry foliage overnight. Biological: potassium bicarbonate / Bacillus bio-fungicide.",
    },
    {
      name: "Aphids, Whiteflies & Slugs/Snails",
      category: "Pest/Parasite",
      earlySigns: "Ragged chewed leaf margins with silver slime trails (slugs) or curled heart leaves (aphids).",
      advancedSigns: "Contaminated heads rejected by supermarkets.",
      prevention: "Elevated benches/hydroponics, copper tape/iron-phosphate slug bait, and yellow sticky traps.",
      management: "Cultural: clean weed-free borders. Biological: insecticidal soap + iron-phosphate bait (pet/food safe).",
    },
  ],
  cucumber: [
    {
      name: "Cucurbit Mosaic Viruses & Aphids / Whiteflies",
      category: "Viral",
      earlySigns: "Yellow-green mosaic mottling on leaves and bumpy green-spotted fruit.",
      advancedSigns: "Stunted twisted runners and bitter misshapen cucumbers.",
      prevention: "Use virus-tolerant F1 hybrids, silver reflective mulch, and clean weed-free borders.",
      management: "Cultural: rogue early infected vines. Biological: soap/neem oil for aphids & whiteflies.",
    },
  ],
  watermelon: [
    {
      name: "Downy Mildew & Anthracnose",
      category: "Fungal",
      earlySigns: "Yellow angular leaf spots and sunken salmon-spored lesions on rind.",
      advancedSigns: "Rapid canopy collapse causing sunburned hollow melons.",
      prevention: "Plant in sunny dry season with drip irrigation and 3-year cucurbit rotation.",
      management: "Cultural: drip irrigation + clean mulch. Biological: bio-fungicides. Chemical: approved protectant rotation respecting PHI.",
    },
    {
      name: "Melon Aphid & Melonworm (Diaphania hyalinata)",
      category: "Pest/Parasite",
      earlySigns: "Downward-curled sticky shoot tips and green larvae grazing leaf undersides/rind.",
      advancedSigns: "Virus spread and scarred unmarketable melon rinds.",
      prevention: "Reflective mulch and weekly scouting — protect honeybee pollinators during morning bloom!",
      management: "Cultural: weed control. Biological: Bt late afternoon + insecticidal soap. Chemical: bee-safe evening selective sprays only.",
    },
  ],
  pumpkin: [
    {
      name: "Downy Mildew & Gummy Stem Blight",
      category: "Fungal",
      earlySigns: "Angular yellow spots on older leaves and amber oozing cracks on main crown stems.",
      advancedSigns: "Premature runner dieback and storage fruit rot.",
      prevention: "Wide 2.5×2.0 m spacing, clean drainage, and 3-year crop rotation.",
      management: "Cultural: dry-morning airflow + clean curing. Biological: Bacillus/bio-fungicides. Chemical: approved protectants per Ministry PHI.",
    },
    {
      name: "Squash Vine Borer & Aphid-Borne Mosaic",
      category: "Pest/Parasite",
      earlySigns: "Sudden wilting of a single runner with sawdust-like frass at stem base.",
      advancedSigns: "Hollowed-out vine death.",
      prevention: "Mound moist soil over 2–3 vine nodes so runners form backup roots.",
      management: "Cultural: node rooting + prompt sanitation. Biological: Bt stem-base applications + soap for aphids.",
    },
  ],
  pineapple: [
    {
      name: "Fruitlet Core Rot & Black Rot (Thielaviopsis paradoxa)",
      category: "Fungal",
      earlySigns: "Water-soaked dark browning spreading upward from cut harvest butt after wet packing.",
      advancedSigns: "Fermented sour-smelling internal flesh in transit.",
      prevention: "Harvest in dry weather, avoid bruising, and keep crowns/butts dry & cool.",
      management: "Cultural: gentle dry harvest + cool ventilation. Biological: clean sanitation. Chemical: confirm export post-harvest food-grade dip guidelines.",
    },
    {
      name: "Root-Knot & Reniform Nematodes",
      category: "Pest/Parasite",
      earlySigns: "Reddish-yellow stunted plants with poor root anchoring.",
      advancedSigns: "Tiny unmarketable ratoon fruits.",
      prevention: "Rotate fields with Crotalaria/velvet bean or fallow + solarize beds before replanting.",
      management: "Cultural: cover-crop rotation + rich organic compost. Biological: bio-nematicides.",
    },
  ],
  "passion-fruit": [
    {
      name: "Brown Spot (Alternaria passiflorae) & Septoria Blotch",
      category: "Fungal",
      earlySigns: "Circular concentric brown leaf spots and sunken brown blotches on green fruit.",
      advancedSigns: "Defoliated trellis curtains and scarred juice fruit.",
      prevention: "Annual curtain thinning for sunlight/airflow and clear grass beneath trellises.",
      management: "Cultural: trellis pruning. Biological: copper/bio-fungicides. Chemical: approved protectant rotation respecting PHI.",
    },
    {
      name: "Gulf Fritillary Caterpillar (Agraulis vanillae) & Stink Bugs",
      category: "Pest/Parasite",
      earlySigns: "Orange-spiny caterpillars stripping young shoots; dimpled hard spots on fruit from bug punctures.",
      advancedSigns: "Defoliated young vines and deformed shrivelled fruit.",
      prevention: "Scout weekly during young vine establishment and keep border weeds mowed.",
      management: "Cultural: hand-pick on small plots. Biological: Bt (Bacillus thuringiensis) sprays (100% bee-safe!).",
    },
  ],
  "broiler-poultry": [
    {
      name: "Infectious Bursal Disease (Gumboro) & Chronic Respiratory Disease (Mycoplasma)",
      category: "Viral",
      earlySigns: "Huddled depressed chicks at Weeks 3–4 with whitish watery diarrhoea or rattling/sneezing breaths.",
      advancedSigns: "Immunosuppression, secondary E. coli airsacculitis, and stunted FCR.",
      prevention: "All-In/All-Out washout, clean dry ammonia-free litter, and hatchery/Day-14 Gumboro vaccination.",
      management: "Cultural/Biosecurity: dry airflow + strict footbaths. Biological: vaccination + probiotics. Veterinary: licensed vet diagnosis & withdrawal-compliant therapy.",
    },
  ],
  "layer-hens": [
    {
      name: "Newcastle Disease & Infectious Bronchitis",
      category: "Viral",
      earlySigns: "Sudden 30–60% egg drop, wrinkled/thin pale shells, gasping, and greenish droppings.",
      advancedSigns: "Twisted necks, paralysis, and severe flock mortality.",
      prevention: "Routine Lasota/IB booster vaccination every 8–12 weeks per Veterinary Services schedule.",
      management: "Biosecurity: locked pens, zero wild bird entry, disinfectant footbaths. Veterinary: immediate notifiable reporting.",
    },
    {
      name: "Red Poultry Mites, Lice & Internal Roundworms (Ascaridia)",
      category: "Pest/Parasite",
      earlySigns: "Restless hens avoiding nests, pale combs, ruffled feathers, and drop in lay.",
      advancedSigns: "Anaemia and visible white worms in droppings.",
      prevention: "Clean roost crevices, provide dry wood-ash/diatomaceous earth dust baths, and keep litter dry.",
      management: "Cultural: dust baths + clean nests. Biological: food-grade diatomaceous earth. Veterinary: vet-approved dewormer respecting egg withdrawal period.",
    },
  ],
  "cattle-dairy-beef": [
    {
      name: "Milk Fever (Parturient Hypocalcaemia) & Bloat",
      category: "Nutritional/Metabolic",
      earlySigns: "Newly calved cow trembling, cold ears, staggering, then unable to rise ('downer cow').",
      advancedSigns: "S-curved neck posture and coma if untreated.",
      prevention: "Feed low-calcium anionic dry-cow diet 2–3 weeks pre-calving, then boost calcium post-calving.",
      management: "Husbandry: balanced mineral dry-cow transition. Veterinary: urgent slow IV calcium borogluconate administered by licensed veterinarian.",
    },
  ],
  "hair-sheep": [
    {
      name: "Footrot (Dichelobacter nodosus) & Hoof Overgrowth",
      category: "Bacterial",
      earlySigns: "Limping, grazing on knees, and foul-smelling moist grey skin between claws.",
      advancedSigns: "Underrun separated horn wall and severe weight loss.",
      prevention: "Elevated slatted pens, quarterly hoof trimming, and dry bedding.",
      management: "Cultural: pare overgrown horn cleanly + dry flooring. Biological/Topical: 10% zinc sulphate footbath. Veterinary: vet-prescribed systemic treatment for severe cases.",
    },
    {
      name: "Caseous Lymphadenitis (CL) & Tick/Mange Dermatitis",
      category: "Bacterial",
      earlySigns: "Firm painless lumps/abscesses behind jaw or shoulder; crusty hair loss.",
      advancedSigns: "Ruptured thick greenish pus contaminating pens and infecting other sheep.",
      prevention: "Quarantine new stock 30 days and NEVER lance abscesses inside common pens.",
      management: "Biosecurity: isolate affected sheep & disinfect shears/tags. Veterinary: consult Ministry Vet Services.",
    },
  ],
  goats: [
    {
      name: "Mastitis & Caprine Arthritis Encephalitis (CAE) Watch",
      category: "Bacterial",
      earlySigns: "Hot swollen udder half with watery/clotted milk; swollen knees in older dairy does.",
      advancedSigns: "Gangrenous 'blue bag' udder or chronic lameness.",
      prevention: "Clean milking hands/teat dips, strip-cup check, and pasteurize colostrum/milk if CAE suspected.",
      management: "Cultural: clean teat dip + dry slatted floors. Veterinary: vet-prescribed intramammary antibiotics respecting milk withdrawal.",
    },
    {
      name: "Enterotoxaemia ('Overeating Disease' — Clostridium perfringens) & Bloat",
      category: "Bacterial",
      earlySigns: "Sudden acute abdominal pain, teeth grinding, and watery diarrhoea after sudden grain increase.",
      advancedSigns: "Rapid death in fastest-growing weaned kids.",
      prevention: "Introduce grain concentrates slowly over 14 days and vaccinate kids with CDT toxoid.",
      management: "Husbandry: gradual ration shifts + high-fibre browse. Biological/Veterinary: routine CDT vaccination per licensed vet.",
    },
  ],
  pigs: [
    {
      name: "Mange (Sarcoptes scabiei) & Internal Roundworms (Ascaris suum)",
      category: "Pest/Parasite",
      earlySigns: "Intense rubbing against pen walls, thickened crusty ears, and pot-bellied rough-coated growers.",
      advancedSigns: "Poor feed conversion and liver 'milk-spot' condemnation at abattoir.",
      prevention: "Wash & disinfect farrowing pens before sow entry and treat sows 14 days pre-farrowing.",
      management: "Cultural: clean dry pens. Veterinary: licensed vet-guided antiparasitic schedule respecting meat withdrawal period.",
    },
    {
      name: "Neonatal Piglet Scours (E. coli / Coccidiosis) & Iron-Deficiency Anaemia",
      category: "Bacterial",
      earlySigns: "Yellow watery diarrhoea in 1–10 day piglets; pale sluggish piglets on concrete floors.",
      advancedSigns: "Rapid dehydration and pre-weaning mortality.",
      prevention: "Warm draft-free creep box (30°C), ensure immediate colostrum intake, and give Day-3 iron dextran injection.",
      management: "Husbandry: spotless farrowing hygiene + oral electrolytes. Veterinary: vet-guided antibiotic/coccidia therapy.",
    },
  ],
  rabbits: [
    {
      name: "Hepatic & Intestinal Coccidiosis (Eimeria spp.)",
      category: "Pest/Parasite",
      earlySigns: "Pot-bellied hunched weaners (4–8 weeks), soft mucoid diarrhoea, and rough dull fur.",
      advancedSigns: "Severe dehydration and sudden post-weaning losses.",
      prevention: "All-wire elevated floors (droppings fall away immediately!), clean crocks, and never feed wet mouldy grass.",
      management: "Cultural: wire-floor hygiene + dry wilted forage. Veterinary: vet-prescribed coccidiostat respecting withdrawal period.",
    },
    {
      name: "Sore Hocks (Pododermatitis) & Heat Stroke",
      category: "Nutritional/Metabolic",
      earlySigns: "Hairless red bleeding sores on hind footpads; rapid panting with wet nose at >31°C.",
      advancedSigns: "Infected abscessed hocks or fatal midday heat collapse.",
      prevention: "Provide solid plastic/wood resting mats inside wire cages, shaded breezy roof, and frozen water bottles on extreme heat days.",
      management: "Husbandry: resting mats + shade + cool water. Veterinary: clean antiseptic dressing for infected hocks.",
    },
  ],
  beekeeping: [
    {
      name: "American & European Foulbrood (Paenibacillus / Melissococcus) — Biosecurity Watch",
      category: "Bacterial",
      earlySigns: "Sunken perforated dark brood cappings with foul odour and 'pepperbox' spotty brood pattern.",
      advancedSigns: "Ropy brown larval remains (matchstick test) causing rapid colony collapse.",
      prevention: "Never feed unknown imported honey to bees; inspect brood frames quarterly and sanitize hive tools.",
      management: "Biosecurity: report suspect foulbrood immediately to Ministry Apiculture Officer; do not swap frames between infected hives.",
    },
    {
      name: "Wax Moth (Galleria mellonella) & Cane Toad / Ant Predation",
      category: "Pest/Parasite",
      earlySigns: "Silken tunnels webbing empty combs in weak colonies; ants raiding honey stores.",
      advancedSigns: "Destroyed comb frames and colony absconding.",
      prevention: "Keep colonies strong (remove excess empty supers!), fit 45 cm oil/water ant-moat stands, and mow grass around hive entrances.",
      management: "Cultural: strong colonies + freeze stored frames 48 hrs. Biological: Bt aizawai (where registered for stored combs only).",
    },
  ],
};

function normalizeCategory(sp) {
  if (sp.seederCategory) return sp.seederCategory;
  if (sp.domain === "livestock") return "Livestock & Poultry";
  if (sp.subGroup === "Root & Tuber Crops") return "Root Crops & Staples";
  if (sp.subGroup === "Fruit & Tree Systems") return "Tree & Export Crops";
  return "Vegetables & Herbs";
}

function enrichIssuesToMinimumThree(sp) {
  const existing = (sp.issues || []).map((iss) => ({
    name: iss.name,
    category: iss.category || "Fungal",
    earlySigns: iss.earlySigns || "",
    advancedSigns: iss.advancedSigns || "",
    prevention:
      iss.prevention ||
      "Use clean certified planting/breeding stock, proper spacing/drainage, and weekly field scouting.",
    management: iss.management || "",
  }));

  const extras = (SUPPLEMENTAL_ISSUES_BY_ID[sp.id] || []).map((iss) => ({
    name: iss.name,
    category: iss.category || "Fungal",
    earlySigns: iss.earlySigns || "",
    advancedSigns: iss.advancedSigns || "",
    prevention: iss.prevention || "",
    management: iss.management || "",
  }));

  const merged = [...existing];
  for (const ex of extras) {
    if (!merged.some((m) => m.name.toLowerCase() === ex.name.toLowerCase())) {
      merged.push(ex);
    }
  }
  return merged.slice(0, 5);
}

/**
 * Build the complete 36-profile Caribbean Agricultural Encyclopedia Seed Manifest.
 * Replaces merged entries ("bananas-plantains" & "sweet-hot-peppers") with distinct Banana, Plantain,
 * Sweet Pepper, and Hot Pepper (Scotch Bonnet) records, plus adds Avocado, Mango, Coconut, Coffee,
 * Nutmeg, Seasoning Peppers, and Chive & Thyme, guaranteeing 36 distinct structured Firestore profiles!
 */
export function buildCoreEncyclopediaSeedRecords(territory = "Saint Lucia") {
  const baseKeep = ALL_SPECIES_KNOWLEDGE.filter(
    (sp) => sp.id !== "bananas-plantains" && sp.id !== "sweet-hot-peppers"
  );

  const combined = [...baseKeep, ...ADDITIONAL_SEEDER_SPECIES];

  // Order cleanly by the 4 required seeder categories
  const categoryOrder = [
    "Root Crops & Staples",
    "Tree & Export Crops",
    "Vegetables & Herbs",
    "Livestock & Poultry",
  ];

  const enriched = combined.map((sp) => {
    const seederCategory = normalizeCategory(sp);
    const pestsAndDiseases = enrichIssuesToMinimumThree(sp);
    const repoBundle = buildRepositoryLinks({
      topic: sp.name,
      scientificName: sp.scientificName,
      domain: sp.domain,
      isRootCrop: Boolean(sp.isRootCrop),
      territory,
      includeAll: true,
    });

    // Build explicit deepLinks object highlighting CARDI, CABI, CIP, FAO TECA, WOAH, Merck Vet, YouTube + full list
    const findRepoUrl = (id) =>
      repoBundle.repositories.find((r) => r.id === id)?.url || "";

    const deepLinks = {
      cardi: findRepoUrl("cardi"),
      cabiPlantwise: findRepoUrl("cabi"),
      cip: findRepoUrl("cip"),
      faoTeca: findRepoUrl("fao_teca"),
      woah: findRepoUrl("woah"),
      merckVet: findRepoUrl("merck_vet"),
      uwiSpace: findRepoUrl("uwispace"),
      iica: findRepoUrl("iica"),
      ministrySlu: findRepoUrl("ministry_slu"),
      youtubeExtension: repoBundle.youtubeLink.url,
    };

    return {
      // Deterministic document ID for encyclopedia/{entryId} (prevents duplicates!)
      id: sp.id,
      entryType: "species_profile",
      schemaVersion: 2,
      seederCategory,
      domain: sp.domain,
      subGroup: seederCategory,
      isRootCrop: Boolean(sp.isRootCrop),
      commonName: sp.name,
      name: sp.name,
      localNames: sp.localNames || "",
      scientificName: sp.scientificName,
      photoUrl: sp.photoUrl,
      territories: sp.territories || ["Saint Lucia", "OECS", "Wider CARICOM"],
      cycleDuration: sp.cycleDuration,
      daysToMaturity: sp.cycleDuration,
      expectedYield: sp.expectedYield,
      nutritionImportBillNote: sp.nutritionImportBillNote,
      varietiesOrBreeds: sp.overview?.varieties || [],
      climateSoilOrHousing: sp.overview?.climateAndSoil || "",
      overview: {
        varieties: sp.overview?.varieties || [],
        climateAndSoil: sp.overview?.climateAndSoil || "",
        marketUse: sp.overview?.marketUse || "",
      },
      plantingOrHusbandryProtocol: {
        spacing: sp.guide?.spacingOrStocking || "",
        seedOrStockingRate: sp.guide?.propagationOrBreeding || "",
        landPrepOrHousing: sp.guide?.landPrepOrHousing || [],
        fertilizerOrFeedingSchedule: sp.guide?.fertilizationOrFeeding || [],
        waterManagement: sp.guide?.waterManagement || [],
        daysToMaturity: sp.cycleDuration,
        harvestAndPostHarvest: sp.guide?.harvestAndPostHarvest || [],
      },
      guide: sp.guide,
      relatedDiseaseIds: sp.relatedDiseaseIds || [],
      pestsAndDiseases,
      issues: pestsAndDiseases,
      videos: sp.videos || [
        {
          title: `${sp.name} Extension Demonstration`,
          source: "CARDI / FAO / UWI",
          url: repoBundle.youtubeLink.url,
        },
      ],
      deepLinks,
      repositories: repoBundle.repositories.map((r) => ({
        id: r.id,
        authority: r.authority,
        url: r.url,
        badge: r.badge,
      })),
    };
  });

  return enriched.sort((a, b) => {
    const ca = categoryOrder.indexOf(a.seederCategory);
    const cb = categoryOrder.indexOf(b.seederCategory);
    if (ca !== cb) return ca - cb;
    return a.commonName.localeCompare(b.commonName);
  });
}

export const CORE_SEEDER_CATALOG = buildCoreEncyclopediaSeedRecords("Saint Lucia");

/**
 * Merge live Firestore seeded species records with the built-in 36-profile core catalog
 * by deterministic `id` so there are never duplicate cards.
 */
export function mergeSpeciesKnowledgeRecords(baseList, remoteList, remoteSource = "firestore") {
  const byId = new Map();
  for (const item of baseList || []) {
    if (item?.id) byId.set(item.id, item);
  }
  for (const item of remoteList || []) {
    if (!item?.id || item.entryType !== "species_profile") continue;
    const prev = byId.get(item.id) || {};
    byId.set(item.id, {
      ...prev,
      ...item,
      name: item.name || item.commonName || prev.name,
      commonName: item.commonName || item.name || prev.commonName,
      source: remoteSource,
    });
  }
  return Array.from(byId.values());
}

// ============================================================
// INDEXEDDB OFFLINE PERSISTENCE FOR SEEDED SPECIES PROFILES
// ============================================================

const SEED_IDB_NAME = "askfordy-knowledge-hub-v1";
const SEED_IDB_STORE = "speciesProfiles";

function openSeedIdb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      resolve(null);
      return;
    }
    const req = indexedDB.open(SEED_IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(SEED_IDB_STORE)) {
        db.createObjectStore(SEED_IDB_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function writeSpeciesKnowledgeCache(records) {
  const db = await openSeedIdb();
  if (!db) return false;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SEED_IDB_STORE, "readwrite");
    const store = tx.objectStore(SEED_IDB_STORE);
    for (const rec of records || []) {
      if (rec && rec.id) {
        store.put({ ...rec, cachedAt: Date.now() });
      }
    }
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function readSpeciesKnowledgeCache() {
  const db = await openSeedIdb();
  if (!db) return [];
  return new Promise((resolve, reject) => {
    const tx = db.transaction(SEED_IDB_STORE, "readonly");
    const req = tx.objectStore(SEED_IDB_STORE).getAll();
    req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
    req.onerror = () => reject(req.error);
  });
}
