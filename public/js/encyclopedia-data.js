/**
 * AskFordy Caribbean Disease & Pest Encyclopedia
 * Rich offline-first diagnostic catalog covering high-priority Caribbean Crops,
 * Livestock & Poultry, Early vs. Advanced visual diagnostic SVG diagrams,
 * curated CARDI/FAO/UWI/USDA videos, CABI/WOAH/FAO/CARDI/UWI references,
 * fast offline search/filtering, and IndexedDB persistence for rural connectivity.
 */

export const ENCYCLOPEDIA_DOMAINS = [
  { id: "all", label: "All Domains", icon: "📚" },
  { id: "crops", label: "Crops", icon: "🌿" },
  { id: "livestock", label: "Livestock & Poultry", icon: "🐄" },
];

export const ENCYCLOPEDIA_CATEGORIES = [
  { id: "all", label: "All Categories" },
  { id: "Fungal", label: "Fungal" },
  { id: "Bacterial", label: "Bacterial" },
  { id: "Viral", label: "Viral" },
  { id: "Pest/Parasite", label: "Pest / Parasite" },
  { id: "Nutritional/Metabolic", label: "Nutritional / Metabolic" },
];

export const ENCYCLOPEDIA_TERRITORIES = [
  { id: "all", label: "All Territories" },
  { id: "Saint Lucia", label: "Saint Lucia" },
  { id: "OECS", label: "OECS" },
  { id: "Wider CARICOM", label: "Wider CARICOM" },
];

export const CROP_SPECIES_LIST = [
  "Bananas/Plantains",
  "Cocoa",
  "Dasheen/Taro",
  "Sweet Potato",
  "Tomatoes",
  "Peppers",
  "Citrus",
  "Breadfruit",
  "Yam",
  "Cabbage",
  "Leafy Greens",
];

export const LIVESTOCK_SPECIES_LIST = [
  "Broilers",
  "Layers",
  "Cattle/Dairy",
  "Sheep",
  "Goats",
  "Pigs",
  "Rabbits",
];

export const STARTER_ENCYCLOPEDIA_ENTRIES = [
  // ============================================================
  // CROPS (11 High-Priority Caribbean Entries)
  // ============================================================
  {
    id: "black-sigatoka",
    domain: "crops",
    commonName: "Black Sigatoka (Black Leaf Streak)",
    scientificName: "Pseudocercospora fijiensis (Mycosphaerella fijiensis)",
    category: "Fungal",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Bananas/Plantains"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#3a7d44", "#c8a33a", "#2b1d14"],
      subject: "leaf_streaks",
      earlyCaption: "Tiny reddish-brown 1–2 mm specks on the lower surface of leaf 3–4, elongating parallel to leaf veins.",
      advancedCaption: "Dark brown to black coalescing necrotic streaks with yellow halos; premature leaf collapse leaving <4 functional leaves at bunch shooting.",
    },
    summary: "The most destructive foliar disease of Caribbean bananas and plantains, causing premature fruit ripening and up to 50% yield loss if defoliation goes unchecked.",
    symptoms: [
      "Stage 1 (Early): Minute reddish-brown specks on the underside of the 3rd or 4th open leaf, turning into rusty-brown streaks parallel to veins.",
      "Stage 2 (Intermediate): Streaks darken to dark brown/black, visible on both leaf surfaces, widening into elliptical spots.",
      "Stage 3 (Advanced): Spots merge into large black dead patches with bright yellow margins; leaves collapse rapidly.",
      "Bunch Impact: Premature ripening in transit ('mixed ripe') and small fingers when fewer than 6 healthy leaves remain at harvest.",
    ],
    fieldDiagnosis: "Hold the 3rd and 4th unfurled leaves against sunlight and inspect the underside for fine rust-red streaks running parallel to the veins. Count the Youngest Leaf Spotted (YLS) weekly across 10 sentinel plants per acre.",
    prevention: [
      "Perform weekly surgical de-leafing: excise necrotic tips/margins or remove severely spotted leaves and lay them face-down on the ground to trap ascospore release.",
      "Maintain clean hillside contour drainage to lower canopy humidity and avoid standing water.",
      "Use balanced potassium and calcium nutrition plus clean tissue-culture planting stock; evaluate tolerant FHIA plantain/banana lines where accepted by buyers.",
    ],
    biologicalIpm: [
      "Follow Ministry/WINFRESH regional disease forecasting alerts based on rainfall and leaf emergence rate before spraying.",
      "Use horticultural mineral oil (agricultural spray oil) in rotation with approved bio-fungicides to slow resistance.",
    ],
    chemicalVetProtocol: "Rotate FRAC fungicide groups strictly (protectants such as mancozeb/chlorothalonil alternated with approved systemic modes of action) only when scouting thresholds are crossed. Respect Pre-Harvest Intervals (PHI) and confirm currently registered products with the Saint Lucia / OECS Pesticides Control Board and Ministry of Agriculture.",
    foodSecurityNote: "Protecting banana and plantain canopies secures a staple Caribbean complex carbohydrate and preserves export & local farm incomes.",
    videos: [
      { title: "Black Sigatoka Scouting & De-leafing in Caribbean Bananas", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Black+Sigatoka+banana+management+FAO+CARDI" },
      { title: "Integrated Management of Black Leaf Streak Disease", source: "UWI / Extension", url: "https://www.youtube.com/results?search_query=Black+Sigatoka+Pseudocercospora+fijiensis+banana+extension" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Black Sigatoka (Pseudocercospora fijiensis)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.35278" },
      { title: "CARDI Caribbean Banana & Plantain Production Guides", authority: "CARDI", url: "https://www.cardi.org/" },
      { title: "FAO TECA — Banana Disease Management", authority: "FAO", url: "https://www.fao.org/teca/en/" },
    ],
  },
  {
    id: "moko-disease",
    domain: "crops",
    commonName: "Moko Disease (Bacterial Wilt of Banana)",
    scientificName: "Ralstonia solanacearum (Race 2 / R. syzygii phylotype II)",
    category: "Bacterial",
    severity: "Critical · Quarantine",
    notifiable: true,
    affectedSpecies: ["Bananas/Plantains"],
    territories: ["OECS", "Wider CARICOM", "Saint Lucia"],
    visualTheme: {
      palette: ["#4a7c3f", "#d6b843", "#4e2a1b"],
      subject: "pseudostem_vascular",
      earlyCaption: "Yellowing and collapse of the youngest inner leaves; blackened male flower bud (bract/peduncle) on insect-transmitted Bluggoe/plantain.",
      advancedCaption: "Cross-section of pseudostem and fruit shows dark reddish-brown vascular discoloration and sticky greyish-white bacterial ooze.",
    },
    summary: "A devastating quarantine bacterial wilt transmitted by contaminated cutlasses/pruning knives, infected suckers, soil movement, and visiting insects on open flower buds.",
    symptoms: [
      "Youngest 1–3 leaves turn pale green to yellow and collapse sharply near the petiole base while older leaves may still appear green.",
      "Cutting the pseudostem or fruit peduncle reveals concentrated dark brown to black vascular strands in the central core.",
      "Bacterial ooze test: cut stem end placed in clear water releases milky-white threads of bacteria within 2–5 minutes.",
      "Fruit fingers ripen unevenly and show dry, firm, reddish-brown internal rot inside the pulp.",
    ],
    fieldDiagnosis: "Perform the clear-glass bacterial streaming test on a cut vascular strand, then IMMEDIATELY disinfect the cutlass in 10% household bleach (1:9) or 2% Virkon before touching any other plant. Report immediately to the Plant Quarantine / Extension Officer.",
    prevention: [
      "Strict tool sanitation: dip cutlasses, de-suckering spades, and pruning knives in 10% bleach or quaternary ammonium disinfectant between EVERY single mat.",
      "Debudding: snap off the male flower bud by hand (never with a knife!) as soon as the last female hand sets to block insect transmission.",
      "Never transport suckers, soil, or banana leaves out of suspected or quarantined fields.",
    ],
    biologicalIpm: [
      "Quarantine buffer eradication: cordon off the infected mat plus a 5–10 m radius per Ministry protocol and fallow/rotate with non-host grasses for at least 12–18 months.",
      "Control Heliconia and wild Musa weeds that harbour the bacterium.",
    ],
    chemicalVetProtocol: "No curative bactericide exists for Moko Disease. Follow official Ministry of Agriculture Plant Quarantine eradication protocols strictly; do not attempt unauthorized chemical drenches.",
    foodSecurityNote: "Early reporting and cutlass disinfection prevent island-wide devastation of plantain and banana food supplies across Saint Lucia, Grenada, and SVG.",
    videos: [
      { title: "Moko Disease Identification & Tool Disinfection Biosecurity", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=Moko+disease+banana+Ralstonia+Caribbean+CARDI+FAO" },
      { title: "Bacterial Streaming Test in the Field", source: "USDA / Extension", url: "https://www.youtube.com/results?search_query=Ralstonia+solanacearum+bacterial+streaming+test+banana" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Moko Disease of Banana", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.45009" },
      { title: "UWI Faculty of Food & Agriculture — Plant Pathology", authority: "UWI", url: "https://sta.uwi.edu/ffa/" },
      { title: "CARDI Pest & Disease Biosecurity Resources", authority: "CARDI", url: "https://www.cardi.org/" },
    ],
  },
  {
    id: "frosty-pod-rot",
    domain: "crops",
    commonName: "Frosty Pod Rot (Moniliasis)",
    scientificName: "Moniliophthora roreri",
    category: "Fungal",
    severity: "Critical · Quarantine",
    notifiable: true,
    affectedSpecies: ["Cocoa"],
    territories: ["Wider CARICOM", "OECS", "Saint Lucia"],
    visualTheme: {
      palette: ["#6d8a3c", "#7c4724", "#ece9dc"],
      subject: "cocoa_pod",
      earlyCaption: "Irregular swellings/humps on young cherelles (<3 months) and premature ripening patches; internal beans already watery and clumped.",
      advancedCaption: "Dark chocolate-brown necrotic lesion expanding over the pod, soon blanketed by a dense cream-white 'frosty' powdery spore mat.",
    },
    summary: "A major quarantine fungal threat to Caribbean fine-flavour cocoa (present in parts of Jamaica/Latin America; high-alert exclusion pest for Saint Lucia, Grenada, Trinidad & Dominica).",
    symptoms: [
      "Young pods (<3 months) develop abnormal bulges, distortions, or premature yellow/orange ripening spots.",
      "Irregular dark chocolate-brown lesions with uneven borders expand rapidly across the pod husk.",
      "Within 3–5 days of browning, a thick white-to-cream powdery spore layer ('frost') covers the lesion — releasing billions of wind-borne spores.",
      "Pods feel noticeably heavier than healthy pods; internal beans fuse into a dark watery mass.",
    ],
    fieldDiagnosis: "Look for white powdery frost on dark pod lesions and inspect internal beans of swollen young pods. NEVER shake or carry sporulating pods through the estate — bag gently in place and alert Plant Quarantine immediately.",
    prevention: [
      "Strict quarantine: never import untreated cocoa pods, budwood, or seedlings from regions with Frosty Pod Rot.",
      "Weekly sanitation rounds (before white spores appear): cut off diseased pods during dry morning hours and bury or cover with mulch on-site.",
      "Prune shade trees and cocoa canopies to improve airflow and lower relative humidity below 85%.",
    ],
    biologicalIpm: [
      "Research-backed biocontrol fungi (Trichoderma spp., Clonostachys rosea) applied as protective pod sprays in affected territories.",
      "Source certified resistant clonal selections via UWI Cocoa Research Centre (CRC) and Ministry nurseries.",
    ],
    chemicalVetProtocol: "In areas where present, copper-based protectant fungicides applied to young developing pods (<60 days) complement weekly sanitation. In Frosty-Pod-free OECS islands, notify the Ministry of Agriculture Plant Protection Unit immediately on suspicion.",
    foodSecurityNote: "Safeguards the Caribbean's premium fine-flavour cocoa heritage, export earnings, and agro-tourism chocolate industry.",
    videos: [
      { title: "Frosty Pod Rot (Moniliophthora roreri) Field Recognition", source: "USDA / FAO", url: "https://www.youtube.com/results?search_query=Frosty+Pod+Rot+cocoa+Moniliophthora+roreri+USDA" },
      { title: "Caribbean Cocoa Disease Biosecurity & Pruning", source: "UWI CRC / CARDI", url: "https://www.youtube.com/results?search_query=UWI+Cocoa+Research+Centre+disease+management" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Frosty Pod Rot (Moniliophthora roreri)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.34779" },
      { title: "UWI Cocoa Research Centre & Faculty of Food & Agriculture", authority: "UWI", url: "https://sta.uwi.edu/ffa/" },
      { title: "CARDI Cocoa Resilience Programmes", authority: "CARDI", url: "https://www.cardi.org/" },
    ],
  },
  {
    id: "cocoa-black-pod",
    domain: "crops",
    commonName: "Cocoa Black Pod Rot",
    scientificName: "Phytophthora palmivora / P. megakarya",
    category: "Fungal",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Cocoa"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#7f9c3e", "#5b3218", "#1d140f"],
      subject: "cocoa_pod",
      earlyCaption: "Small circular translucent brown spot anywhere on the pod, expanding with a smooth, clearly defined border after heavy rain.",
      advancedCaption: "Entire pod turns jet-black and mummifies within 10–14 days, with faint whitish sporangia dusting in humid wet spells and possible stem canker.",
    },
    summary: "The #1 endemic cocoa disease across Saint Lucia, Grenada, Dominica, and Trinidad during the rainy season, spread by rain splash, ants, and infected mummified pods.",
    symptoms: [
      "Small brown water-soaked spot starting at the pod tip, base, or side, with a crisp, smooth margin.",
      "Lesion rapidly blackens the entire pod within 10–14 days during continuous wet weather.",
      "Faint white downy bloom appears only under very wet conditions (much thinner than Frosty Pod Rot's thick chalky crust).",
      "Can invade the flower cushion and bark, causing reddish-brown bleeding stem cankers.",
    ],
    fieldDiagnosis: "Check for smooth-edged chocolate-to-black rot progressing cleanly across the pod surface without pod swelling. Scrape suspect dark bark gently to check for wine-red underlying canker.",
    prevention: [
      "Harvest ripe pods every 2 weeks and remove ALL blackened/mummified pods from the tree — never leave black pods hanging.",
      "Prune canopy height to ~3.5 m and thin overhead shade so morning sun dries pods quickly.",
      "Clear weeds around trunks and mulch soil to prevent rain-splash of soil spores onto low pods.",
    ],
    biologicalIpm: [
      "Compost removed diseased pods away from producing trees (cover with lime or leaf litter) to stop spore splash.",
      "Control ants and crawling insects that carry spores up trunks from soil.",
    ],
    chemicalVetProtocol: "During peak rainy months (June–November), protect young pods with approved copper hydroxide or copper oxychloride sprays at 3–4 week intervals per label directions. Confirm approved copper formulations and PHI with your local Ministry of Agriculture.",
    foodSecurityNote: "Consistent sanitary harvesting cuts cocoa pod losses by 40–60%, boosting rural household cash reserves across OECS hillsides.",
    videos: [
      { title: "Managing Cocoa Black Pod Rot (Phytophthora)", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Cocoa+Black+Pod+Phytophthora+management+FAO" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Black Pod of Cocoa (Phytophthora palmivora)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.40979" },
      { title: "UWI Faculty of Food & Agriculture", authority: "UWI", url: "https://sta.uwi.edu/ffa/" },
    ],
  },
  {
    id: "taro-leaf-blight",
    domain: "crops",
    commonName: "Taro Leaf Blight (Dasheen Blight)",
    scientificName: "Phytophthora colocasiae",
    category: "Fungal",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Dasheen/Taro"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#2f7a4b", "#5c3b63", "#38261a"],
      subject: "taro_leaf",
      earlyCaption: "Small purple-brown water-soaked circular spots near leaf margins where dew collects, oozing amber droplets in early morning.",
      advancedCaption: "Rapidly expanding dark concentric rings with yellow halos; entire dasheen canopy melts down in 5–7 wet days, slashing corm size.",
    },
    summary: "Fast-moving oomycete blight of dasheen/taro that thrives in warm, wet Caribbean valleys (e.g. Dennery, Roseau, Layou) and can destroy an unprotected plot in one rainy week.",
    symptoms: [
      "Small dark purple-brown, water-soaked spots appearing on older leaves where rainwater pools.",
      "Clear yellow-amber liquid droplets ooze from spots at dawn, drying into small orange-brown beads.",
      "Spots enlarge rapidly into irregular concentric brown-purple blotches with bright yellow edges and faint white spore rings underneath.",
      "Petioles collapse and corms stay small or suffer post-harvest corm rot if harvested wet.",
    ],
    fieldDiagnosis: "Scout dasheen plots early morning after warm night rains; look for purple-brown spots with tiny dried orange ooze beads on the leaf edge.",
    prevention: [
      "Remove and bury the first few infected leaves immediately at disease onset (sanitation rogueing) before rain splashes spores across the bed.",
      "Use wider plant spacing (at least 75×75 cm) and raised drainage beds to improve airflow.",
      "Plant clean corms/suckers from disease-free plots and rotate dasheen with legumes, sweet potato, or vegetables.",
    ],
    biologicalIpm: [
      "Adopt CARDI / Ministry Taro Leaf Blight-tolerant dasheen selections where available.",
      "Avoid working or walking through wet dasheen fields during morning dew to prevent spreading spores on clothing and boots.",
    ],
    chemicalVetProtocol: "When rainy-season scouting detects early lesions, apply approved copper-based protectant or registered oomycete fungicides in strict rotation, observing Pre-Harvest Intervals and local Ministry / Pesticides Control Board approval.",
    foodSecurityNote: "Dasheen is a cornerstone nutritious low-GI Caribbean root crop — protecting yields keeps local staples abundant and cuts imported starch bills.",
    videos: [
      { title: "Taro Leaf Blight Identification & Management", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Taro+Leaf+Blight+Phytophthora+colocasiae+management" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Taro Leaf Blight (Phytophthora colocasiae)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.40955" },
      { title: "CARDI Root & Tuber Crops Research", authority: "CARDI", url: "https://www.cardi.org/" },
      { title: "FAO TECA — Root Crop Protection", authority: "FAO", url: "https://www.fao.org/teca/en/" },
    ],
  },
  {
    id: "citrus-greening-hlb",
    domain: "crops",
    commonName: "Citrus Greening (Huanglongbing / HLB)",
    scientificName: "Candidatus Liberibacter asiaticus (Vector: Diaphorina citri)",
    category: "Bacterial",
    severity: "Critical · Quarantine",
    notifiable: true,
    affectedSpecies: ["Citrus"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#3a7a3e", "#d4c33f", "#809441"],
      subject: "citrus_leaf",
      earlyCaption: "Blotchy, ASYMMETRICAL yellow-green leaf mottling (unlike zinc deficiency which is symmetric across the midrib) on one shoot ('yellow dragon').",
      advancedCaption: "Twig dieback, small lopsided bitter fruit that stay green at the stylar end, aborted dark seeds, and tree decline.",
    },
    summary: "Incurable phloem-blocking bacterial disease spread by the Asian Citrus Psyllid (Diaphorina citri) that has devastated Caribbean lime, orange, and grapefruit orchards.",
    symptoms: [
      "Asymmetrical blotchy yellowing across the leaf midrib — the key signature separating HLB from symmetrical zinc/iron deficiency.",
      "Bright yellow shoots ('yellow dragon') appearing on one side of an otherwise green citrus tree.",
      "Fruit are small, lopsided/misshapen, bitter/salty in taste, and fail to colour evenly (green bottom end).",
      "Cutting fruit longitudinally shows curved central axis and dark, aborted tiny seeds.",
    ],
    fieldDiagnosis: "Hold a mottled leaf up to light: if the yellow blotches do NOT mirror each other left-to-right across the central vein, suspect HLB. Inspect young tender flush for tiny brown tilted-tail psyllids and white waxy nymph tubules.",
    prevention: [
      "Plant ONLY certified HLB-free citrus trees grown in insect-proof screenhouse nurseries approved by your Ministry of Agriculture.",
      "Remove ornamental Orange Jasmine (Murraya paniculata) hedges near orchards — they are a prime breeding host for the Asian Citrus Psyllid.",
      "Rogue and destroy confirmed severely infected trees after psyllid suppression so they do not infect healthy neighbours.",
    ],
    biologicalIpm: [
      "Conserve and support natural psyllid parasitoids (Tamarixia radiata) and ladybird beetles; avoid broad-spectrum sprays during flowering.",
      "Use horticultural oil sprays on tender flush and maintain optimal foliar micronutrient + root-zone health to prolong productive life.",
    ],
    chemicalVetProtocol: "No chemical cures HLB once inside a tree. Control the Asian Citrus Psyllid vector on synchronized flush cycles using Ministry-approved selective insecticides or horticultural oils, rotating modes of action and respecting PHI and pollinator safety.",
    foodSecurityNote: "Citrus supplies vital Vitamin C across Caribbean households — screenhouse nursery stock and psyllid IPM rebuild local lime and orange production.",
    videos: [
      { title: "Identifying Citrus Greening (HLB) vs. Nutrient Deficiency", source: "USDA / FAO", url: "https://www.youtube.com/results?search_query=Citrus+Greening+HLB+identification+USDA+extension" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Huanglongbing (Citrus Greening)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.16567" },
      { title: "CARDI Citrus Integrated Management", authority: "CARDI", url: "https://www.cardi.org/" },
      { title: "FAO Plant Production & Protection — HLB", authority: "FAO", url: "https://www.fao.org/agriculture/crops/en/" },
    ],
  },
  {
    id: "sweet-potato-weevil",
    domain: "crops",
    commonName: "Sweet Potato Weevil (Jacobs / Scarabee)",
    scientificName: "Cylas formicarius / Euscepes postfasciatus",
    category: "Pest/Parasite",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Sweet Potato"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#9c4b39", "#d6a46c", "#42271b"],
      subject: "tuber_tunnels",
      earlyCaption: "Tiny pinhole feeding punctures on vine crowns and exposed roots; ant-like metallic blue-black & reddish adult weevils near soil cracks.",
      advancedCaption: "White legless grubs tunnel through the tuber flesh, filling galleries with dark frass and bitter terpenoid compounds — inedible even for livestock.",
    },
    summary: "The single most destructive insect pest of Caribbean sweet potatoes; even light tunnelling triggers bitter defensive toxins that render tubers unmarketable.",
    symptoms: [
      "Small oval feeding punctures on stems and exposed storage roots near the soil surface.",
      "Yellowing and cracking at the vine crown when larvae tunnel inside the basal stem.",
      "Slicing harvested tubers reveals winding dark frass-filled tunnels and legless cream-white larvae.",
      "Distinct bitter odour and taste in damaged roots even after cooking.",
    ],
    fieldDiagnosis: "Inspect soil cracks around sweet potato mounds during dry spells and slice 5 sample tubers at harvest for internal tunnels. Hang pheromone traps at plot edges to monitor male Cylas formicarius flights.",
    prevention: [
      "Plant ONLY top 25–30 cm vine tip cuttings (free of eggs/larvae) — never plant basal stem pieces or sprouted old tubers.",
      "Hilling / Molding up: keep ridges well-molded and soil cracks closed through mulching and steady moisture so adult weevils cannot crawl down to tubers.",
      "Harvest promptly at maturity (14–16 weeks) and destroy all crop residues and volunteer vines before rotating to another crop.",
    ],
    biologicalIpm: [
      "Deploy species-specific sex pheromone traps (1 trap per 0.25–0.5 acre) to mass-trap males and time interventions.",
      "Apply entomopathogenic fungi (Beauveria bassiana) or beneficial nematodes where locally registered.",
    ],
    chemicalVetProtocol: "Dip clean vine cuttings in an approved bio-insecticide or Ministry-registered pre-plant treatment if planting into high-pressure fields. Avoid late-season soil insecticides; confirm approved options and PHI with your Extension Officer.",
    foodSecurityNote: "Orange-fleshed and white Caribbean sweet potatoes are nutrient-dense Vitamin A superfoods that directly displace imported Irish potatoes.",
    videos: [
      { title: "Sweet Potato Weevil IPM & Pheromone Trapping", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=Sweet+Potato+Weevil+Cylas+formicarius+IPM+CARDI" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Sweet Potato Weevil (Cylas formicarius)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.17408" },
      { title: "CARDI Sweet Potato Production Manual", authority: "CARDI", url: "https://www.cardi.org/" },
    ],
  },
  {
    id: "tomato-pepper-ber",
    domain: "crops",
    commonName: "Blossom-End Rot (Calcium & Moisture Stress)",
    scientificName: "Physiological Calcium Deficiency (Non-Pathogenic)",
    category: "Nutritional/Metabolic",
    severity: "Moderate",
    notifiable: false,
    affectedSpecies: ["Tomatoes", "Peppers"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#c93b2b", "#d98d38", "#2d211b"],
      subject: "fruit_rot",
      earlyCaption: "Small pale water-soaked sunken tan patch at the blossom end (bottom) of rapidly growing green tomatoes or sweet peppers.",
      advancedCaption: "Patch enlarges into a flat, leathery dark-brown/black sunken cap; secondary moulds may colonize the dead tissue.",
    },
    summary: "The most frequent misdiagnosed fruit disorder in Caribbean greenhouses and open fields — caused by uneven soil moisture or excess ammonium/potassium blocking calcium uptake, NOT a fungus.",
    symptoms: [
      "Sunken, light-tan water-soaked spot at the exact bottom (blossom end) of developing green or turning fruit.",
      "Lesion turns dark brown to black and feels dry and leathery (unless invaded by secondary wet rot).",
      "Occurs most severely during hot dry spells, erratic hand-watering, or overly acid soils (pH < 5.8).",
    ],
    fieldDiagnosis: "Check lesion position: strictly at the blossom end (or lower side wall on bell peppers) with no concentric fungal target rings and healthy foliage. Check soil pH and drip irrigation uniformity.",
    prevention: [
      "Test soil pH and apply agricultural limestone before planting to keep root-zone pH between 6.2 and 6.8.",
      "Maintain steady, even soil moisture using gravity drip irrigation and organic mulch — avoid wild dry-to-flood watering swings.",
      "Avoid excessive ammonium nitrogen or potassium fertilizer surges during early fruit set.",
    ],
    biologicalIpm: [
      "Use compost-enriched raised beds or well-buffered cocopeat/perlite greenhouse bags with monitored EC (1.8–2.2 mS/cm).",
      "Shade-cloth (30%) lowers heat-driven transpiration spikes that starve fruits of calcium.",
    ],
    chemicalVetProtocol: "No fungicide is needed (fungicides will NOT cure Blossom-End Rot). Apply calcium nitrate via fertigation or approved chelated calcium-boron foliar sprays during early fruit set per extension nutrient schedule.",
    foodSecurityNote: "Tomatoes and sweet peppers are the #1 OECS protected-agriculture import-substitution crops — stopping BER protects Grade-A hotel & supermarket revenue.",
    videos: [
      { title: "Stopping Blossom-End Rot in Greenhouse Tomatoes & Peppers", source: "UWI / Extension", url: "https://www.youtube.com/results?search_query=Blossom+End+Rot+tomato+bell+pepper+calcium+irrigation+extension" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Blossom-End Rot of Tomato & Pepper", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.20167800459" },
      { title: "CARDI Protected Agriculture Greenhouse Manual", authority: "CARDI", url: "https://www.cardi.org/" },
    ],
  },
  {
    id: "tylcv-tomato-pepper",
    domain: "crops",
    commonName: "Tomato Yellow Leaf Curl Virus (TYLCV)",
    scientificName: "Begomovirus (Vector: Silverleaf Whitefly, Bemisia tabaci)",
    category: "Viral",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Tomatoes", "Peppers"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#3f8245", "#d9c23b", "#6e7a34"],
      subject: "curled_leaf",
      earlyCaption: "Upward cupping and bright yellow edges on youngest crown leaves; tiny whiteflies fluttering when foliage is tapped.",
      advancedCaption: "Severe stunting ('bushy top'), small crumpled yellow leaves, heavy flower drop, and up to 90% loss of marketable fruit.",
    },
    summary: "Major whitefly-transmitted viral disease of Caribbean open-field and unscreened greenhouse tomatoes and peppers, especially destructive during warm dry months.",
    symptoms: [
      "New top leaves curl sharply upward (cup-shaped), shrink in size, and turn bright yellow along margins.",
      "Plants become stunted with shortened internodes and bushy, upright shoots.",
      "Blossoms drop heavily before setting fruit; early-infected plants yield almost nothing.",
    ],
    fieldDiagnosis: "Gently tap the top shoot early morning: clouds of tiny whiteflies (Bemisia tabaci) rise from leaf undersides. Confirm upward leaf cupping + yellow margins starting at the growing crown.",
    prevention: [
      "Raise seedlings inside fine 50-mesh insect-proof nursery cages so transplants enter the field 100% virus-free.",
      "Plant TYLCV-tolerant hybrid tomato varieties recommended by CARDI / Ministry Extension.",
      "Use reflective silver mulch during the first 4–6 weeks to repel incoming whiteflies and rogue early-infected plants into sealed bags.",
    ],
    biologicalIpm: [
      "Hang yellow sticky traps (1 per 200 sq ft in greenhouses) for early whitefly monitoring and mass trapping.",
      "Apply approved neem oil, insecticidal soap, or Beauveria bassiana directed at leaf undersides in early morning/dusk.",
    ],
    chemicalVetProtocol: "No chemical cures a plant virus. Manage whitefly vectors early using Ministry-approved selective modes of action in strict rotation to prevent resistance, observing PHI and protecting bees.",
    foodSecurityNote: "Virus-free 50-mesh seedling nurseries double local tomato output, keeping fresh lycopene-rich produce on Caribbean tables year-round.",
    videos: [
      { title: "Managing Tomato Yellow Leaf Curl Virus & Whiteflies", source: "FAO / CARDI", url: "https://www.youtube.com/results?search_query=Tomato+Yellow+Leaf+Curl+Virus+whitefly+IPM+FAO" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Tomato Yellow Leaf Curl Virus", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.55402" },
      { title: "UWI Faculty of Food & Agriculture", authority: "UWI", url: "https://sta.uwi.edu/ffa/" },
    ],
  },
  {
    id: "diamondback-moth",
    domain: "crops",
    commonName: "Diamondback Moth (DBM)",
    scientificName: "Plutella xylostella",
    category: "Pest/Parasite",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Cabbage", "Leafy Greens"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#4a8d57", "#b8d48b", "#5c4d2d"],
      subject: "chewed_leaf",
      earlyCaption: "Translucent 'window-pane' scraped patches on the underside of cabbage/pak choi leaves; tiny pale-green caterpillars that wriggle and drop on silk threads.",
      advancedCaption: "Leaves skeletonized into lace-like holes, dark green frass contaminating cabbage heads, rendering greens unmarketable.",
    },
    summary: "Notorious insecticide-resistant pest of Caribbean cabbage, pak choi, broccoli, and leafy brassicas — capable of completing a life cycle in just 14 days in tropical warmth.",
    symptoms: [
      "Small clear 'window-pane' feeding patches where young larvae eat the underside but leave upper leaf skin intact.",
      "Small (8–10 mm) green caterpillars that violently wriggle backward and drop on a silk thread when touched.",
      "Older larvae chew jagged holes through developing heads and leave dark green droppings inside leaf folds.",
    ],
    fieldDiagnosis: "Turn over 10 random cabbage/pak choi leaves per bed and count wriggling green larvae and lacy silk cocoons on leaf undersides. Threshold: >1–2 larvae per plant before heading.",
    prevention: [
      "Use fine insect-exclusion netting over nursery beds and young cabbage/pak choi beds.",
      "Intercrop with aromatic trap/repellent rows (mustard trap border, chives, or marigolds) and avoid planting continuous brassica cycles back-to-back.",
      "Overhead sprinkler bursts at dusk disrupt moth mating and wash eggs off leaves.",
    ],
    biologicalIpm: [
      "Prioritize Bacillus thuringiensis (Bt kurstaki / aizawai) applied late afternoon with a spreader-sticker — safe for beneficial parasitoid wasps (Cotesia vestalis / Diadegma).",
      "Rotate with approved neem (azadirachtin) or spinosad biologicals rather than calendar broad-spectrum sprays.",
    ],
    chemicalVetProtocol: "DBM develops rapid resistance to synthetic pyrethroids and organophosphates. Rotate IRAC modes of action strictly, never exceed label rates, respect Pre-Harvest Intervals (especially on fast-harvest leafy greens), and verify approved products with your local Ministry Pesticides Board.",
    foodSecurityNote: "Clean IPM cabbage and pak choi supply bioavailable calcium, iron, and folate for Caribbean school feeding and family kitchens without pesticide residues.",
    videos: [
      { title: "Diamondback Moth IPM in Caribbean Cabbage & Brassicas", source: "CARDI / USDA", url: "https://www.youtube.com/results?search_query=Diamondback+Moth+cabbage+IPM+Bt+Caribbean" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Diamondback Moth (Plutella xylostella)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.42318" },
      { title: "CARDI Integrated Pest Management", authority: "CARDI", url: "https://www.cardi.org/" },
    ],
  },
  {
    id: "yam-anthracnose-breadfruit-rot",
    domain: "crops",
    commonName: "Yam Anthracnose & Breadfruit Fruit Rot",
    scientificName: "Colletotrichum gloeosporioides / Phytophthora palmivora",
    category: "Fungal",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Yam", "Breadfruit"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#437c3f", "#8a5a2b", "#1e1a18"],
      subject: "leaf_streaks",
      earlyCaption: "Small dark brown/black pinpoint spots on young yam leaves & vine stems, or water-soaked dark brown patches on maturing breadfruit skin.",
      advancedCaption: "Yam vines blacken and scorch ('burn-back') before tuber bulking; breadfruit develops velvety white spore bloom and drops prematurely.",
    },
    summary: "Two major wet-season Caribbean staple diseases that slash yam tuber yields ('yam scorch') and cause heavy premature fruit drop in backyard and orchard breadfruit.",
    symptoms: [
      "Yam: Small dark brown-to-black spots with yellow halos on young leaves and petioles that merge and blacken the entire vine ('scorch').",
      "Breadfruit: Water-soaked dark brown lesion on fruit surface that expands rapidly with a white powdery border, causing premature fruit drop and mummification.",
      "Both flare sharply during prolonged tropical rainstorms and high humidity.",
    ],
    fieldDiagnosis: "Inspect yam vines after 2+ days of rain for blackened leaf tips/petioles; inspect fallen breadfruit for firm dark brown rot with whitish fungal margin.",
    prevention: [
      "Yam: Use clean mini-sett planting material, stake vines cleanly off wet soil for airflow, and plant CARDI-evaluated tolerant varieties (e.g. Plimbite / Oriental types).",
      "Breadfruit: Prune tall crowns to improve sunlight penetration and collect/bury all fallen rotten breadfruit immediately so spores do not splash upward.",
    ],
    biologicalIpm: [
      "Mulch under breadfruit trees and yam mounds to dampen rain-splash of soil spores.",
      "Rotate yam plots every season and avoid planting downwind of old infected yam stakes.",
    ],
    chemicalVetProtocol: "For high-value commercial yam seed plots, apply Ministry-approved protectant fungicides preventatively before extended wet fronts, rotating modes of action and observing all Pre-Harvest Intervals.",
    foodSecurityNote: "Yam and breadfruit are iconic, climate-resilient, gluten-free Caribbean complex-carb staples vital to reducing imported wheat and rice dependence.",
    videos: [
      { title: "Yam Mini-Sett Clean Seed & Anthracnose Control", source: "CARDI / UWI", url: "https://www.youtube.com/results?search_query=Yam+anthracnose+mini+sett+CARDI+Caribbean" },
    ],
    references: [
      { title: "CABI PlantwisePlus: Yam Anthracnose (Colletotrichum gloeosporioides)", authority: "CABI PlantwisePlus", url: "https://plantwiseplusknowledgebank.org/doi/10.1079/pwkb.species.14896" },
      { title: "CARDI Root Crops & Breadfruit Resources", authority: "CARDI", url: "https://www.cardi.org/" },
    ],
  },

  // ============================================================
  // LIVESTOCK & POULTRY (9 High-Priority Caribbean Entries)
  // ============================================================
  {
    id: "newcastle-disease",
    domain: "livestock",
    commonName: "Newcastle Disease (ND)",
    scientificName: "Avian orthoavulavirus 1 (APMV-1)",
    category: "Viral",
    severity: "Critical · Notifiable",
    notifiable: true,
    affectedSpecies: ["Broilers", "Layers"],
    territories: ["OECS", "Wider CARICOM", "Saint Lucia"],
    visualTheme: {
      palette: ["#8c3d2b", "#d9a74a", "#263238"],
      subject: "poultry_alert",
      earlyCaption: "Sudden drop in feed/water intake, gasping/sneezing, greenish watery diarrhoea, and sudden 30–50% drop in egg production with soft-shelled eggs.",
      advancedCaption: "Twisted neck (torticollis), drooping wings, leg paralysis, swollen dark comb/head, and sudden high flock mortality (up to 90% in unvaccinated birds).",
    },
    summary: "Highly contagious WOAH-notifiable viral disease of broilers, layers, and backyard poultry capable of wiping out unvaccinated Caribbean flocks within days.",
    symptoms: [
      "Respiratory: Gasping, coughing, rattling breath, and nasal/eye discharge.",
      "Digestive: Bright greenish-white watery diarrhoea and rapid dehydration.",
      "Neurological (Advanced): Twisted neck ('star-gazing' / torticollis), circling, tremors, or wing/leg paralysis.",
      "Layers: Sharp collapse in egg lay with thin, rough, or shell-less eggs; sudden high mortality.",
    ],
    fieldDiagnosis: "Sudden multi-system illness (respiratory + green diarrhoea + twisted necks + high mortality) is an immediate red flag. Isolate the coop, stop all bird/egg/tray movement, and call the Veterinary Services Division immediately.",
    prevention: [
      "Follow a strict Ministry-approved vaccination schedule (e.g. Hitchner B1 / LaSota eye-drop or drinking-water vaccination, with thermostable I-2 for village/backyard flocks).",
      "Enforce strict coop biosecurity: dedicated footbaths (disinfectant changed daily), lock out wild birds, and quarantine new chicks/pullets for 21 days.",
      "Never reuse unwashed egg trays or live-bird crates from markets across farms.",
    ],
    biologicalIpm: [
      "All-in / All-out broiler batch management with thorough cleaning, disinfection, and 10–14 days empty rest period between flocks.",
      "Provide clean, chlorine-free water when administering live vaccines so the vaccine remains effective.",
    ],
    chemicalVetProtocol: "No antiviral drug cures Newcastle Disease — antibiotics do NOT treat viruses. Contact your Ministry of Agriculture Veterinary Officer immediately for laboratory confirmation, vaccination guidance, and movement control.",
    foodSecurityNote: "Poultry meat and eggs are the single largest protein component of CARICOM's food import bill — vaccination and biosecurity protect island protein sovereignty.",
    videos: [
      { title: "Newcastle Disease Recognition & Flock Vaccination", source: "FAO / WOAH", url: "https://www.youtube.com/results?search_query=Newcastle+Disease+poultry+vaccination+FAO+biosecurity" },
    ],
    references: [
      { title: "WOAH: Newcastle Disease Technical Portal", authority: "WOAH", url: "https://www.woah.org/en/disease/newcastle-disease/" },
      { title: "FAO Animal Production & Health — Poultry Health", authority: "FAO", url: "https://www.fao.org/animal-health/en/" },
    ],
  },
  {
    id: "poultry-coccidiosis",
    domain: "livestock",
    commonName: "Coccidiosis (Poultry & Rabbits)",
    scientificName: "Eimeria spp. (E. tenella, E. acervulina, E. maxima / E. stiedae)",
    category: "Pest/Parasite",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Broilers", "Layers", "Rabbits"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#9b2c2c", "#d69e2e", "#4a3728"],
      subject: "poultry_alert",
      earlyCaption: "Chicks or kits huddle ruffled near heat/corners, feed conversion drops, and droppings become watery or mucus-streaked.",
      advancedCaption: "Blood-stained brownish-red droppings on damp litter, pale combs, rapid dehydration, and rising mortality (3–6 week old broilers).",
    },
    summary: "Ubiquitous microscopic protozoan gut parasite that explodes in warm, damp Caribbean poultry litter or soiled rabbit hutches, slashing weight gain and causing bloody scours.",
    symptoms: [
      "Huddled, depressed birds with ruffled feathers, closed eyes, and drooping wings.",
      "Watery, brownish, or visibly bloody droppings (especially Eimeria tenella in caeca).",
      "Poor growth rate, pale combs/wattles, and wet caked litter around drinkers.",
      "In Rabbits: bloated belly, watery diarrhoea, rapid weight loss, and sudden weaning-age mortality.",
    ],
    fieldDiagnosis: "Inspect litter under bell/nipple drinkers for fresh blood-streaked droppings and check litter moisture (squeeze a handful — if it stays clumped, it is too wet). Veterinary necropsy confirms swollen blood-filled caeca.",
    prevention: [
      "Keep poultry litter bone-dry: fix leaking drinkers immediately, use nipple drinkers where possible, raise drinker height to bird back level, and top up fresh wood shavings.",
      "Maintain proper stocking density and strong cross-ventilation in tropical poultry houses.",
      "In Rabbits: use raised wire-mesh floors that drop faeces cleanly away from feed/water, and sanitize cages between litters.",
    ],
    biologicalIpm: [
      "Use starter feeds with approved coccidiostat programmes (or coccidiosis vaccine at hatchery) followed by a clean finisher ration.",
      "Support gut recovery with electrolytes and Vitamin K / B-complex after veterinarian-guided treatment.",
    ],
    chemicalVetProtocol: "Administer veterinarian-prescribed anticoccidial water therapy (e.g. amprolium or toltrazuril) strictly at label dosage. ALWAYS observe mandatory meat and egg withdrawal periods (typically 5–14 days depending on product) before slaughter or egg sale, per local Veterinary Services.",
    foodSecurityNote: "Preventing coccidiosis keeps local broiler feed conversion profitable so Caribbean farmers compete fairly against imported frozen chicken.",
    videos: [
      { title: "Poultry Coccidiosis Prevention & Dry Litter Management", source: "FAO / Extension", url: "https://www.youtube.com/results?search_query=poultry+coccidiosis+litter+management+FAO+extension" },
    ],
    references: [
      { title: "FAO Animal Production & Health — Poultry Disease Manual", authority: "FAO", url: "https://www.fao.org/animal-health/en/" },
      { title: "CABI PlantwisePlus / Animal Health Knowledge", authority: "CABI", url: "https://plantwiseplusknowledgebank.org/" },
    ],
  },
  {
    id: "fowl-pox",
    domain: "livestock",
    commonName: "Fowl Pox (Yaws / Wart Disease)",
    scientificName: "Avipoxvirus (Fowlpox virus)",
    category: "Viral",
    severity: "Moderate",
    notifiable: false,
    affectedSpecies: ["Broilers", "Layers"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#a83232", "#5e3c24", "#d9b95b"],
      subject: "poultry_alert",
      earlyCaption: "Small pale yellow-white blisters on unfeathered comb, wattles, and eyelids following mosquito surges after rainy spells.",
      advancedCaption: "Dark brown wart-like scabs around eyes/beak (dry pox) or cheesy yellow plaques inside mouth/throat causing gasping (wet/diphtheritic pox).",
    },
    summary: "Slow-spreading mosquito-borne viral disease common across humid Caribbean islands after heavy rains; lowers egg lay and causes high mortality if the 'wet' throat form develops.",
    symptoms: [
      "Dry Form: Raised pale blisters turning into rough dark-brown warty scabs on comb, wattles, face, and eyelids.",
      "Wet Form (Severe): Yellowish-white cheesy membranes inside the mouth, tongue, and windpipe causing choking and gasping.",
      "Temporary drop in egg production (10–25%) and slowed broiler growth.",
    ],
    fieldDiagnosis: "Check combs/eyelids for crusty dark scabs AND gently open the beak of gasping birds to check for cheesy yellow throat lesions. Distinguish from fungal/Vitamin A deficiency.",
    prevention: [
      "Vaccinate replacement pullets/layers via wing-web stab at 6–10 weeks of age (check for a small 'take' swelling 7 days later).",
      "Eliminate standing water, old tyres, and blocked gutters around poultry houses to break mosquito breeding cycles.",
      "Screen coop sides where feasible and isolate affected birds immediately to stop pecking transmission.",
    ],
    biologicalIpm: [
      "Do NOT forcefully scrape off scabs (releases infectious virus onto litter); allow scabs to dry and heal while keeping birds comfortable.",
      "Boost recovery with Vitamin A + electrolytes in drinking water and soft mash feed for birds with sore beaks.",
    ],
    chemicalVetProtocol: "No specific antiviral drug exists. A veterinarian may recommend gentle antiseptic iodine dabbing on external scabs and supportive antibiotics ONLY if secondary bacterial infection occurs, observing full meat/egg withdrawal periods.",
    foodSecurityNote: "Simple wing-web vaccination and mosquito drainage safeguard backyard and commercial Caribbean egg supplies.",
    videos: [
      { title: "Fowl Pox Symptoms, Mosquito Control & Wing-Web Vaccination", source: "FAO / Extension", url: "https://www.youtube.com/results?search_query=Fowl+Pox+poultry+wing+web+vaccination+extension" },
    ],
    references: [
      { title: "WOAH Terrestrial Manual — Fowlpox", authority: "WOAH", url: "https://www.woah.org/en/what-we-do/standards/codes-and-manuals/" },
      { title: "FAO TECA — Backyard Poultry Healthcare", authority: "FAO", url: "https://www.fao.org/teca/en/" },
    ],
  },
  {
    id: "foot-and-mouth-awareness",
    domain: "livestock",
    commonName: "Foot-and-Mouth Disease (FMD — Biosecurity Awareness)",
    scientificName: "Aphthovirus (Picornaviridae)",
    category: "Viral",
    severity: "Critical · Quarantine",
    notifiable: true,
    affectedSpecies: ["Cattle/Dairy", "Sheep", "Goats", "Pigs"],
    territories: ["Wider CARICOM", "OECS", "Saint Lucia"],
    visualTheme: {
      palette: ["#7f4f24", "#c94a38", "#e6d8c3"],
      subject: "ruminant_alert",
      earlyCaption: "Sudden high fever (40–41°C), reluctance to eat, excessive ropey drooling/salivation, and smacking lips.",
      advancedCaption: "Ruptured painful blisters (vesicles) on tongue, gums, nostrils, teats, and between hoof claws causing severe lameness.",
    },
    summary: "CARICOM and the OECS are historically FMD-free — maintaining strict vigilance, border quarantine, and instant veterinary reporting protects the entire region's livestock industry.",
    symptoms: [
      "High fever, sharp sudden drop in milk yield, and depression.",
      "Fluid-filled blisters (vesicles) on the tongue, gums, dental pad, teats, and coronary band of hooves.",
      "Profuse stringy drooling, lip-smacking, and acute lameness (animals lying down or lifting hooves).",
      "In Sheep & Goats: signs can be milder — watch for sudden lameness across multiple animals at once.",
    ],
    fieldDiagnosis: "ANY simultaneous outbreak of mouth blisters, heavy drooling, and hoof lameness in cloven-hoofed animals is a national veterinary emergency. STOP all farm traffic immediately and telephone the Chief Veterinary Officer / Ministry of Agriculture.",
    prevention: [
      "NEVER feed untreated international ship/airline food waste or unboiled swill to pigs or ruminants.",
      "Only purchase livestock with official veterinary health certificates through legal border channels.",
      "Maintain perimeter fencing, visitor boot-dip stations, and vehicle wash-downs at livestock gates.",
    ],
    biologicalIpm: [
      "Keep an up-to-date movement log of all animals, feed trucks, and visitors entering your farm.",
      "Quarantine any newly purchased livestock for 21–30 days in a separate paddock before mixing with the main herd.",
    ],
    chemicalVetProtocol: "FMD is strictly governed by national emergency veterinary law and WOAH protocols. Never attempt home remedies or move sick animals to market — await immediate official Veterinary Services inspection and sampling.",
    foodSecurityNote: "Keeping the Caribbean FMD-free protects regional dairy, beef, pork, and small-ruminant trade and national nutrition security.",
    videos: [
      { title: "Recognizing Foot-and-Mouth Disease (FMD) Clinical Signs", source: "FAO / WOAH", url: "https://www.youtube.com/results?search_query=Foot+and+Mouth+Disease+clinical+signs+FAO+WOAH" },
    ],
    references: [
      { title: "WOAH: Foot and Mouth Disease Portal", authority: "WOAH", url: "https://www.woah.org/en/disease/foot-and-mouth-disease/" },
      { title: "FAO EuFMD & Animal Health Resources", authority: "FAO", url: "https://www.fao.org/animal-health/en/" },
    ],
  },
  {
    id: "mastitis",
    domain: "livestock",
    commonName: "Mastitis (Dairy Cattle, Goats & Sheep)",
    scientificName: "Staphylococcus aureus, Streptococcus agalactiae, E. coli",
    category: "Bacterial",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Cattle/Dairy", "Goats", "Sheep"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#a33b3b", "#e8c87d", "#4a3228"],
      subject: "ruminant_alert",
      earlyCaption: "Subclinical: udder looks normal, but California Mastitis Test (CMT) gels up and milk yield quietly drops 15–25%.",
      advancedCaption: "Hot, swollen, painful hard udder quarter; milk becomes watery, flaky, clotted, yellow, or blood-tinged.",
    },
    summary: "Inflammation and bacterial infection of the mammary gland — the #1 economic loss in Caribbean dairy cattle and dairy goat herds, directly impacting milk safety and family nutrition.",
    symptoms: [
      "Clinical Mastitis: Hot, red, swollen, painful udder quarter; animal kicks when touched.",
      "Abnormal milk: Clots, white flakes, watery serum, yellowish pus, or blood streaks on a strip-cup.",
      "Severe systemic (E. coli): Fever, shivering, off-feed, dehydration, and rapid collapse.",
      "Subclinical Mastitis: No visible clots, but high somatic cell count detected by California Mastitis Test (CMT).",
    ],
    fieldDiagnosis: "Check the first 3 squirts of milk from every teat onto a dark strip-cup BEFORE milking every day. Run a California Mastitis Test (CMT) paddle monthly on all lactating cows and does.",
    prevention: [
      "Clean milking hygiene: wash teats with clean warm water, dry each animal with an individual clean towel, and milk infected animals LAST.",
      "Pre- and post-milking teat dipping in approved iodine or chlorhexidine teat dip seals the teat canal after milking.",
      "Provide clean, dry, mud-free loafing/bedding areas so cows/does do not lie down in manure while teat sphincters are still open (feed right after milking so they stay standing 30 min).",
    ],
    biologicalIpm: [
      "Regularly check milking machine vacuum/liners (if used) to prevent teat-end bruising.",
      "Maintain clean dry-off management and adequate Vitamin E + Selenium nutrition.",
    ],
    chemicalVetProtocol: "Consult a licensed veterinarian for targeted intramammary antibiotic therapy (guided by culture/sensitivity where possible). STRICTLY discard milk from treated animals for the full label withdrawal period (typically 72–96+ hours) so zero antibiotic residues enter the food chain.",
    foodSecurityNote: "Healthy udders deliver clean, protein- and calcium-rich local milk and cheese, cutting Caribbean dairy import costs.",
    videos: [
      { title: "Strip-Cup Checking, CMT & Clean Milking to Prevent Mastitis", source: "FAO / USDA", url: "https://www.youtube.com/results?search_query=mastitis+prevention+California+Mastitis+Test+FAO+dairy" },
    ],
    references: [
      { title: "FAO Dairy Production & Mastitis Control Guide", authority: "FAO", url: "https://www.fao.org/dairy-production-products/en/" },
      { title: "UWI School of Veterinary Medicine / FFA", authority: "UWI", url: "https://sta.uwi.edu/ffa/" },
    ],
  },
  {
    id: "haemonchus-parasites",
    domain: "livestock",
    commonName: "Barber's Pole Worm (Internal Parasites)",
    scientificName: "Haemonchus contortus (Gastrointestinal Nematodes)",
    category: "Pest/Parasite",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Sheep", "Goats"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#9e2b2b", "#e3a6a1", "#59483b"],
      subject: "ruminant_alert",
      earlyCaption: "Lower eyelid membrane fades from bright salmon-red (FAMACHA 1–2) to pale pink (FAMACHA 3); coat roughens and weight gain stalls.",
      advancedCaption: "Porcelain-white inner eyelid (FAMACHA 4–5 = severe anaemia), fluid swelling under the jaw ('bottle jaw'), weakness, and sudden death.",
    },
    summary: "Blood-sucking stomach worm — the single deadliest constraint to Caribbean Blackbelly sheep and Boer/Nubian goat farming in warm, wet tropical pastures.",
    symptoms: [
      "Anaemia: Pale pink to pure white inner lower eyelid (FAMACHA score 4 or 5).",
      "'Bottle jaw': Soft, cool fluid swelling hanging beneath the lower jaw (low blood protein).",
      "Rough staring coat, lethargy, lagging behind the flock, poor lamb/kid growth, and sudden death (often WITHOUT diarrhoea!).",
    ],
    fieldDiagnosis: "Check the lower inner eyelid using the 5-point FAMACHA anaemia card every 2 weeks during the rainy season (and before lambing/kidding). Submit pooled faecal samples to your Ministry Veterinary Lab for Faecal Egg Counts (FEC).",
    prevention: [
      "Rotational grazing: move sheep/goats every 3–4 days and rest pastures 35–45 days so worm larvae die before animals return.",
      "Do not overgraze below 10–15 cm grass height (80% of infective worm larvae sit in the bottom 5 cm of wet grass) and avoid grazing during heavy early-morning dew.",
      "Provide elevated browse/cut-and-carry forage (Gliricidia, Leucaena, Mulberry, King grass) to keep muzzles off contaminated ground.",
    ],
    biologicalIpm: [
      "Use Targeted Selective Treatment (treat ONLY animals scoring FAMACHA 4–5 or clinically ill) to preserve worm refugia and slow dewormer resistance!",
      "Cull repeat chronic worm-susceptible animals and breed resilient Caribbean Barbados Blackbelly / adapted local genetics.",
    ],
    chemicalVetProtocol: "Because anthelmintic resistance is widespread across the Caribbean, work with your Veterinary Officer to test dewormer efficacy (FECRT) and rotate approved classes properly, dosing accurately by true scale weight (never under-dose!). Observe full meat and milk withdrawal periods.",
    foodSecurityNote: "Healthy small ruminants supply prized local lamb, mutton, and chevon — replacing millions in imported red meat across the OECS.",
    videos: [
      { title: "FAMACHA Eyelid Scoring for Haemonchus in Sheep & Goats", source: "USDA / CARDI", url: "https://www.youtube.com/results?search_query=FAMACHA+scoring+Haemonchus+contortus+sheep+goats+extension" },
    ],
    references: [
      { title: "CARDI Small Ruminant Production & Health Guides", authority: "CARDI", url: "https://www.cardi.org/" },
      { title: "FAO TECA — Integrated Parasite Management in Small Ruminants", authority: "FAO", url: "https://www.fao.org/teca/en/" },
    ],
  },
  {
    id: "african-swine-fever",
    domain: "livestock",
    commonName: "African Swine Fever (ASF — Regional Biosecurity Alert)",
    scientificName: "African Swine Fever Virus (Asfarviridae)",
    category: "Viral",
    severity: "Critical · Quarantine",
    notifiable: true,
    affectedSpecies: ["Pigs"],
    territories: ["Wider CARICOM", "OECS", "Saint Lucia"],
    visualTheme: {
      palette: ["#8f1d1d", "#b5493a", "#302323"],
      subject: "swine_alert",
      earlyCaption: "Sudden high fever (40.5–42°C), pigs huddling together, total loss of appetite, and weakness.",
      advancedCaption: "Purplish-red skin blotches on ears, snout, belly, and legs; bloody diarrhoea/vomiting, abortions, and 80–100% sudden mortality.",
    },
    summary: "High-alert Caribbean biosecurity threat (detected in Hispaniola since 2021; OECS islands remain ASF-free). Harmless to humans, but up to 100% fatal in pigs with no widely available commercial vaccine.",
    symptoms: [
      "Sudden high fever (40.5–42°C), refusal to eat, lethargy, and pigs piling on top of each other.",
      "Reddening or dark bluish-purple blotches on the ears, tail, abdomen, and lower legs.",
      "Bloody diarrhoea, vomiting, laboured breathing, and sudden abortions in pregnant sows.",
      "Rapid sudden death within 2–10 days affecting pigs of all ages.",
    ],
    fieldDiagnosis: "ANY unexplained sudden pig deaths with high fever or purple skin blotches must be reported IMMEDIATELY to the Ministry of Agriculture Veterinary Services Division. Do NOT sell, slaughter, or move sick pigs!",
    prevention: [
      "NEVER feed uncooked kitchen scraps, hotel swill, or imported pork products to pigs (ASF virus survives months in cured/frozen pork!). If swill is legally permitted, boil thoroughly at 100°C for at least 30–60 minutes.",
      "Strict double-barrier biosecurity: perimeter fencing, dedicated pen boots & coveralls, footbaths at every pen entrance, and zero unauthorized visitors.",
      "Never buy pigs from unknown sources or transport trucks without disinfection.",
    ],
    biologicalIpm: [
      "Control soft ticks (Ornithodoros spp.), rodents, and feral pigs around piggeries.",
      "Quarantine replacement gilts/boars in an isolated pen for at least 30 days.",
    ],
    chemicalVetProtocol: "There is NO treatment for African Swine Fever. Disinfect pens/equipment with WOAH-approved virucidal disinfectants (e.g. sodium hypochlorite, citric acid, potassium peroxymonosulfate) under official Veterinary Services guidance.",
    foodSecurityNote: "Keeping OECS piggeries ASF-free protects thousands of smallholder pig farmers and ensures safe, affordable local pork for Caribbean households.",
    videos: [
      { title: "African Swine Fever Biosecurity for Caribbean Pig Farmers", source: "FAO / WOAH", url: "https://www.youtube.com/results?search_query=African+Swine+Fever+biosecurity+Caribbean+FAO+WOAH" },
    ],
    references: [
      { title: "WOAH: African Swine Fever Official Disease Portal", authority: "WOAH", url: "https://www.woah.org/en/disease/african-swine-fever/" },
      { title: "FAO ASF Prevention & Preparedness in the Caribbean", authority: "FAO", url: "https://www.fao.org/animal-health/en/" },
    ],
  },
  {
    id: "milk-fever-hypocalcaemia",
    domain: "livestock",
    commonName: "Milk Fever (Periparturient Hypocalcaemia)",
    scientificName: "Acute Metabolic Calcium Deficiency",
    category: "Nutritional/Metabolic",
    severity: "High",
    notifiable: false,
    affectedSpecies: ["Cattle/Dairy", "Goats", "Sheep"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#4a6b53", "#c79a3b", "#3a2e25"],
      subject: "ruminant_alert",
      earlyCaption: "Within 24–72 hours of calving/kidding: nervousness, muscle trembling, cold ears, and unsteady stiff walking.",
      advancedCaption: "Animal goes down on chest with head tucked to flank ('S-curve' neck), cool skin, dry muzzle, bloat risk, and coma if untreated.",
    },
    summary: "Life-threatening metabolic drop in blood calcium right around calving, kidding, or lambing in high-yielding dairy cows, does, and ewes.",
    symptoms: [
      "Stage 1: Restlessness, fine muscle tremors, cold ears/extremities, and stiff wobbly gait within 72 hours of giving birth.",
      "Stage 2: Unable to stand, lying on brisket with head turned back against the flank, dry muzzle, low rectal temperature.",
      "Stage 3: Lying flat on side, bloat developing rapidly, weak pulse — emergency veterinary intervention needed.",
    ],
    fieldDiagnosis: "Classic timing (0–72 hours post-calving/kidding) + cold ears + downer cow/doe with head tucked to flank and low/normal temperature (NOT a fever!).",
    prevention: [
      "Feed a low-calcium, well-balanced mineral ration during the last 3 weeks of the dry period so the cow's parathyroid hormone is primed to mobilize bone calcium.",
      "Provide clean magnesium and Vitamin D supplementation in late pregnancy and avoid over-conditioned (obese) dry cows.",
      "Offer warm water and palatable forage immediately after calving/kidding.",
    ],
    biologicalIpm: [
      "Prop downer animals upright on their brisket using hay bales to prevent fatal bloat while awaiting the vet.",
      "Administer oral calcium gel/boluses ONLY if the animal is alert and can swallow normally (never drench a semi-conscious animal).",
    ],
    chemicalVetProtocol: "Emergency slow intravenous calcium borogluconate administered by a veterinarian or trained animal health officer reverses Milk Fever rapidly (monitor heart rate carefully during infusion). Zero milk withdrawal for standard calcium solutions — confirm with your local vet.",
    foodSecurityNote: "Preventing periparturient losses saves high-producing Caribbean dairy cows and keeps fresh milk flowing to local families.",
    videos: [
      { title: "Recognizing & Preventing Milk Fever in Dairy Cows & Goats", source: "FAO / Extension", url: "https://www.youtube.com/results?search_query=Milk+Fever+hypocalcaemia+dairy+cow+goat+extension" },
    ],
    references: [
      { title: "FAO Dairy Nutrition & Metabolic Health", authority: "FAO", url: "https://www.fao.org/dairy-production-products/en/" },
      { title: "UWI Faculty of Food & Agriculture — Livestock Extension", authority: "UWI", url: "https://sta.uwi.edu/ffa/" },
    ],
  },
  {
    id: "rabbit-ear-mites-snuffles",
    domain: "livestock",
    commonName: "Rabbit Ear Canker (Mites) & Snuffles",
    scientificName: "Psoroptes cuniculi / Pasteurella multocida",
    category: "Pest/Parasite",
    severity: "Moderate",
    notifiable: false,
    affectedSpecies: ["Rabbits"],
    territories: ["Saint Lucia", "OECS", "Wider CARICOM"],
    visualTheme: {
      palette: ["#8a6a53", "#b84a39", "#d4c3a3"],
      subject: "rabbit_alert",
      earlyCaption: "Frequent head shaking, ear scratching, flaky beige crusts deep inside ear canal, or clear sneezing with damp front paws.",
      advancedCaption: "Thick honey-brown crusty scabs filling inner ears (ear canker) or thick white nasal discharge matting forepaws & head tilt (snuffles).",
    },
    summary: "The two most frequent health issues in Caribbean backyard and commercial rabbitries — easily prevented with dry, ventilated hutches, quarantine, and early ear inspection.",
    symptoms: [
      "Ear Mites: Intense head-shaking, scratching ears, drooping ear, and thick crusty brownish-tan scabs lining the inner ear canal.",
      "Snuffles (Pasteurellosis): Persistent sneezing, white/cream mucus from nostrils, and matted dirty fur on the inside of front paws from wiping the nose.",
      "Severe untreated infections can progress to inner-ear infection (wry neck / head tilt).",
    ],
    fieldDiagnosis: "Inspect inside both ears weekly with a flashlight for dry flakes/crusts, and check the inside of front wrists for matted nasal mucus.",
    prevention: [
      "Ensure cool, draft-free cross-ventilation (ammonia buildup from urine triggers Snuffles!) and scrub manure trays/wire floors weekly.",
      "Quarantine all new breeding bucks/does for 21 days and check ears and noses before introducing them to the rabbitry.",
      "Keep stress low during hot midday hours with shade, cool clean water, and fresh wilted Caribbean forage (Mulberry, Gliricidia, Kudzu).",
    ],
    biologicalIpm: [
      "For mild early ear mites: gentle food-grade mineral oil drops soften crusts (never yank dry crusts — causes painful bleeding).",
      "Cull chronically sneezing breeding stock so Pasteurella does not pass to newborn kits.",
    ],
    chemicalVetProtocol: "Consult your Veterinary Officer for approved rabbit-safe miticide treatment (e.g. veterinary ivermectin/selamectin protocols — NEVER use fipronil on rabbits, it is fatal!) or rabbit-safe antibiotics for acute snuffles. Strictly follow meat withdrawal periods (typically 21–28 days for ivermectin).",
    foodSecurityNote: "Rabbits are one of the highest-efficiency backyard lean-protein animals for OECS households — healthy hutches turn local greens into nutritious meat at low cost.",
    videos: [
      { title: "Caribbean Rabbit Housing, Ear Mite Care & Biosecurity", source: "CARDI / FAO", url: "https://www.youtube.com/results?search_query=rabbit+ear+mites+snuffles+care+tropical+FAO" },
    ],
    references: [
      { title: "FAO TECA — Small-Scale Rabbit Production & Health", authority: "FAO", url: "https://www.fao.org/teca/en/" },
      { title: "CARDI Livestock & Small-Stock Resources", authority: "CARDI", url: "https://www.cardi.org/" },
    ],
  },
];

// ============================================================
// VISUAL DIAGNOSTIC SVG GENERATOR (EARLY VS. ADVANCED SYMPTOMS)
// 100% offline-ready, crisp scientific schematic illustrations.
// ============================================================

export function renderDiseaseStageSvg(entry, stage = "early") {
  const isAdv = stage === "advanced";
  const [c1, c2, c3] = entry.visualTheme?.palette || ["#3a7d44", "#c8a33a", "#2b1d14"];
  const subj = entry.visualTheme?.subject || "leaf_streaks";
  const badgeText = isAdv ? "STAGE 2 · ADVANCED" : "STAGE 1 · EARLY";
  const badgeBg = isAdv ? "#9e2a20" : "#124838";

  let artwork = "";
  if (subj === "leaf_streaks" || subj === "taro_leaf" || subj === "citrus_leaf" || subj === "curled_leaf" || subj === "chewed_leaf") {
    const leafFill = isAdv ? c2 : c1;
    const spots =
      subj === "leaf_streaks"
        ? isAdv
          ? `<rect x="64" y="46" width="88" height="10" rx="5" fill="${c3}"/><rect x="52" y="64" width="112" height="14" rx="6" fill="${c3}"/><rect x="74" y="84" width="90" height="11" rx="5" fill="${c3}"/><ellipse cx="110" cy="71" rx="62" ry="26" fill="none" stroke="#f0c94b" stroke-width="4" stroke-dasharray="6 4"/>`
          : `<line x1="78" y1="54" x2="104" y2="54" stroke="${c3}" stroke-width="3" stroke-linecap="round"/><line x1="92" y1="68" x2="124" y2="68" stroke="${c2}" stroke-width="3" stroke-linecap="round"/><line x1="112" y1="80" x2="136" y2="80" stroke="${c3}" stroke-width="2.5" stroke-linecap="round"/>`
        : subj === "taro_leaf"
          ? isAdv
            ? `<circle cx="90" cy="64" r="24" fill="${c3}" stroke="#f2cf4e" stroke-width="4"/><circle cx="136" cy="82" r="20" fill="${c3}" stroke="#f2cf4e" stroke-width="3"/><circle cx="90" cy="64" r="12" fill="none" stroke="#d8b9e6" stroke-width="2"/>`
            : `<circle cx="84" cy="62" r="7" fill="${c2}"/><circle cx="138" cy="76" r="6" fill="${c2}"/><circle cx="84" cy="72" r="2.5" fill="#f5a623"/>`
          : subj === "citrus_leaf"
            ? isAdv
              ? `<path d="M55 70 Q110 24 170 70 Q110 116 55 70 Z" fill="${c2}" opacity="0.7"/><circle cx="84" cy="56" r="14" fill="${c1}"/><circle cx="136" cy="82" r="16" fill="#f0d946"/><circle cx="164" cy="96" r="14" fill="${c3}" stroke="#c9d64f" stroke-width="3"/>`
              : `<ellipse cx="86" cy="56" rx="18" ry="10" fill="${c2}"/><ellipse cx="134" cy="80" rx="14" ry="8" fill="${c2}"/>`
            : subj === "chewed_leaf"
              ? isAdv
                ? `<circle cx="86" cy="60" r="12" fill="#f8f9f5"/><circle cx="118" cy="78" r="14" fill="#f8f9f5"/><circle cx="142" cy="58" r="9" fill="#f8f9f5"/><circle cx="102" cy="86" r="3" fill="${c3}"/><circle cx="128" cy="64" r="3" fill="${c3}"/>`
                : `<rect x="88" y="56" width="14" height="8" rx="3" fill="#e9f2d5" opacity="0.9"/><rect x="120" y="74" width="16" height="8" rx="3" fill="#e9f2d5" opacity="0.9"/><path d="M98 78 Q106 74 114 78" stroke="#85d645" stroke-width="4" fill="none" stroke-linecap="round"/>`
              : isAdv
                ? `<path d="M62 72 Q110 38 158 72 Q110 92 62 72 Z" fill="${c2}" stroke="#f2df4e" stroke-width="5"/><circle cx="94" cy="68" r="3" fill="#fff"/><circle cx="126" cy="66" r="3" fill="#fff"/>`
                : `<path d="M72 68 Q110 48 148 68" fill="none" stroke="#f2df4e" stroke-width="4"/><circle cx="130" cy="56" r="2.5" fill="#fff"/>`;
    artwork = `
      <path d="M36 74 Q112 18 192 70 Q114 124 36 74 Z" fill="${leafFill}" stroke="#124838" stroke-width="2.5"/>
      <line x1="36" y1="74" x2="188" y2="70" stroke="#e4f2d8" stroke-width="2.5" opacity="0.8"/>
      ${spots}
    `;
  } else if (subj === "pseudostem_vascular") {
    artwork = `
      <circle cx="110" cy="72" r="46" fill="#d8e3c5" stroke="${c1}" stroke-width="5"/>
      <circle cx="110" cy="72" r="32" fill="#edf2df" stroke="${c1}" stroke-width="2"/>
      <circle cx="110" cy="72" r="18" fill="${isAdv ? "#e6d0b8" : "#f4f7ec"}" stroke="${c2}" stroke-width="2"/>
      ${
        isAdv
          ? `<circle cx="104" cy="68" r="5" fill="${c3}"/><circle cx="118" cy="76" r="6" fill="${c3}"/><circle cx="108" cy="82" r="4.5" fill="${c3}"/><circle cx="115" cy="64" r="4" fill="${c3}"/><path d="M110 86 Q114 102 110 114" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`
          : `<circle cx="106" cy="70" r="2.5" fill="${c3}"/><circle cx="115" cy="75" r="2.5" fill="${c3}"/>`
      }
    `;
  } else if (subj === "cocoa_pod" || subj === "fruit_rot" || subj === "tuber_tunnels") {
    artwork = `
      <ellipse cx="110" cy="74" rx="58" ry="38" fill="${c1}" stroke="#1f2d24" stroke-width="2.5"/>
      <path d="M62 60 Q110 48 158 60 M62 88 Q110 100 158 88" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
      ${
        subj === "tuber_tunnels"
          ? isAdv
            ? `<path d="M74 68 Q94 56 112 74 T148 76" fill="none" stroke="${c3}" stroke-width="8" stroke-linecap="round"/><path d="M84 86 Q108 78 134 90" fill="none" stroke="${c3}" stroke-width="6" stroke-linecap="round"/><ellipse cx="118" cy="74" rx="6" ry="3.5" fill="#fffdf5"/>`
            : `<circle cx="88" cy="66" r="3" fill="${c3}"/><circle cx="102" cy="72" r="2.5" fill="${c3}"/><circle cx="122" cy="64" r="3" fill="${c3}"/>`
          : isAdv
            ? `<ellipse cx="122" cy="78" rx="34" ry="26" fill="${c3}"/><ellipse cx="124" cy="78" rx="22" ry="16" fill="${c2}" opacity="0.65"/>`
            : `<ellipse cx="134" cy="80" rx="14" ry="11" fill="${c2}"/>`
      }
    `;
  } else {
    // Livestock / Poultry / Rabbit clinical diagnostic schematic
    artwork = `
      <rect x="44" y="34" width="132" height="76" rx="16" fill="${isAdv ? "#fdf0ed" : "#eef6f0"}" stroke="${isAdv ? "#9e2a20" : "#124838"}" stroke-width="2.5"/>
      <circle cx="84" cy="72" r="22" fill="${isAdv ? c1 : c2}" opacity="0.9"/>
      <circle cx="84" cy="72" r="10" fill="${isAdv ? "#fff5f5" : "#ffffff"}"/>
      <rect x="116" y="52" width="46" height="8" rx="4" fill="${c1}"/>
      <rect x="116" y="68" width="38" height="8" rx="4" fill="${c2}"/>
      <rect x="116" y="84" width="44" height="8" rx="4" fill="${c3}"/>
    `;
  }

  const badgeW = isAdv ? 136 : 110;
  const badgeCx = 10 + badgeW / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 132" width="100%" role="img" aria-label="${String(entry.commonName).replaceAll('"', "")} ${stage} symptoms schematic">
    <rect width="220" height="132" rx="12" fill="#f8f9f5"/>
    ${artwork}
    <rect x="10" y="8" width="${badgeW}" height="20" rx="10" fill="${badgeBg}"/>
    <text x="${badgeCx}" y="21" text-anchor="middle" fill="#ffffff" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700">${badgeText}</text>
  </svg>`;
}

// ============================================================
// FAST OFFLINE SEARCH & MULTI-FACET FILTERING
// ============================================================

export function filterEncyclopediaEntries(
  entries = STARTER_ENCYCLOPEDIA_ENTRIES,
  {
    domain = "all",
    species = "all",
    category = "all",
    territory = "all",
    query = "",
  } = {}
) {
  const q = String(query || "").trim().toLowerCase();
  return entries.filter((item) => {
    if (domain !== "all" && item.domain !== domain) return false;
    if (species !== "all" && !(item.affectedSpecies || []).includes(species)) return false;
    if (category !== "all" && item.category !== category) return false;
    if (territory !== "all" && !(item.territories || []).includes(territory)) return false;
    if (q) {
      const hay = [
        item.commonName,
        item.scientificName,
        item.category,
        item.summary,
        ...(item.affectedSpecies || []),
        ...(item.territories || []),
        ...(item.symptoms || []),
        item.fieldDiagnosis || "",
      ]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function mergeEncyclopediaEntries(
  starter = STARTER_ENCYCLOPEDIA_ENTRIES,
  remote = [],
  defaultRemoteSource = "firestore"
) {
  const map = new Map();
  for (const item of starter) {
    if (item?.id) map.set(item.id, item);
  }
  for (const item of remote || []) {
    if (item?.id && item?.commonName) {
      const prev = map.get(item.id);
      const nextSource =
        item.source === "field_note"
          ? "field_note"
          : item.source || (prev ? prev.source || defaultRemoteSource : defaultRemoteSource);
      map.set(item.id, { ...prev, ...item, source: nextSource });
    }
  }
  return Array.from(map.values());
}

// ============================================================
// DIAGNOSTIC SOURCES, VIDEO GUIDES & ROLE-TAILORED OFFLINE ENGINE
// Mirrors functions/src/fordyPrompt.ts with zero broken URLs.
// ============================================================

const CLIENT_DIAGNOSTIC_KEYWORDS =
  /disease|pest|fung|bacteri|virus|viral|blight|wilt|rot|spot|streak|moth|weevil|mite|worm|parasit|yellow|curl|lesion|scab|ooze|symptom|diagnos|treat|spray|fungicid|insecticid|biosecur|quarantin|vet|veterinar|vaccin|antibiot|withdrawal|mastitis|coccid|newcastle|sigatoka|moko|hlb|greening|asf|fmd|haemonchus|famacha|diarrh|cough|sneez|limp|udder|comb|wattle|broiler|layer|poultry|chicken|pig|swine|goat|sheep|cattle|cow|rabbit|sick|dying|mortality|deficienc|necrosis|chlorosis|aphid|whitefly|thrip|nematode|borer|armyworm|snuffles|milk fever|fowl pox|anthracnose|blossom/i;

const CLIENT_LIVESTOCK_KEYWORDS =
  /livestock|poultry|broiler|layer|chicken|hen|rooster|duck|cattle|cow|dairy|calf|bull|goat|kid|sheep|lamb|ewe|ram|pig|swine|hog|sow|piglet|rabbit|doe|buck|herd|flock|udder|milk|egg|feather|comb|wattle|hoof|ruminant|vet|veterinar|famacha|mastitis|newcastle|coccid|fowl pox|haemonchus|swine fever|foot.?and.?mouth|snuffles|pasteurella|tick|deworm|drench|manure|litter/i;

const CLIENT_CROP_KEYWORDS =
  /crop|plant|leaf|leaves|stem|root|tuber|corm|pod|fruit|flower|blossom|seedling|sucker|banana|plantain|cocoa|cacao|dasheen|taro|eddoe|sweet potato|yam|cassava|tomato|pepper|citrus|lime|orange|grapefruit|breadfruit|cabbage|lettuce|pak choi|spinach|herb|greenhouse|soil|fung|blight|wilt|sigatoka|moko|weevil|moth|whitefly|aphid|thrip|nematode|spray|prun|de.?leaf/i;

function matchCatalogEntryForQuestion(text, catalog = STARTER_ENCYCLOPEDIA_ENTRIES) {
  const lower = String(text || "").toLowerCase();
  let best = null;
  let bestScore = 0;

  for (const entry of catalog || []) {
    if (!entry?.id || entry.source === "field_note") continue;
    let score = 0;
    const idTokens = entry.id.split("-").filter((t) => t.length >= 3);
    const commonLower = String(entry.commonName || "").toLowerCase();
    const sciLower = String(entry.scientificName || "").toLowerCase();

    if (lower.includes(commonLower.split("(")[0].trim())) score += 8;
    for (const part of sciLower.split(/[\s(/),]+/)) {
      if (part.length >= 5 && lower.includes(part)) score += 6;
    }
    for (const tok of idTokens) {
      if (lower.includes(tok)) score += 3;
    }
    for (const sp of entry.affectedSpecies || []) {
      const spWords = sp.toLowerCase().split(/[/\s]+/).filter((w) => w.length >= 4);
      if (spWords.some((w) => lower.includes(w))) score += 1;
    }
    if (score > bestScore && score >= 4) {
      bestScore = score;
      best = entry;
    }
  }
  return best;
}

function extractCleanDiagnosticTopic(question) {
  const cleaned = String(question || "")
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[^\p{L}\p{N}\s\-/']/gu, " ")
    .replace(
      /\b(please|help|me|my|the|in|on|for|with|and|or|are|is|how|to|do|i|can|what|why|about|this|disease|caribbean|saint lucia|oecs|tell|explain|give|fordy|check|confirm|field|symptoms)\b/gi,
      " "
    )
    .replace(/\s+/g, " ")
    .trim();
  const words = cleaned.split(" ").filter(Boolean).slice(0, 6);
  return words.length ? words.join(" ") : "Caribbean crop livestock disease management";
}

export function buildClientDiagnosticResources(
  question,
  replyText = "",
  territoryName = "Caribbean",
  catalogEntries = STARTER_ENCYCLOPEDIA_ENTRIES
) {
  const combined = `${question || ""}\n${replyText || ""}`;
  const matchedEntry = matchCatalogEntryForQuestion(combined, catalogEntries);
  const isDiagnostic = Boolean(matchedEntry) || CLIENT_DIAGNOSTIC_KEYWORDS.test(combined);

  const hasLivestock =
    matchedEntry?.domain === "livestock" || CLIENT_LIVESTOCK_KEYWORDS.test(combined);
  const hasCrops =
    matchedEntry?.domain === "crops" || CLIENT_CROP_KEYWORDS.test(combined);

  const domain = matchedEntry
    ? matchedEntry.domain
    : hasLivestock && !hasCrops
      ? "livestock"
      : hasCrops && !hasLivestock
        ? "crops"
        : hasLivestock && hasCrops
          ? "mixed"
          : "crops";

  const topicTitle = matchedEntry
    ? matchedEntry.commonName
    : extractCleanDiagnosticTopic(question);
  const searchQuery = matchedEntry
    ? `${matchedEntry.commonName.split("(")[0].trim()} ${matchedEntry.scientificName.split("(")[0].trim().split(" ").slice(0, 2).join(" ")}`.trim()
    : extractCleanDiagnosticTopic(question);

  const encQ = encodeURIComponent(searchQuery);
  const encShort = encodeURIComponent(searchQuery.split(" ").slice(0, 4).join(" "));

  const sources = [];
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

  const videos = [
    {
      source: "CARDI · FAO · UWI Extension",
      title: `${topicTitle} — ${territoryName || "Caribbean"} Extension Identification & Management`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${searchQuery} CARDI FAO UWI extension`)}`,
    },
    {
      source: "University Extension Demo",
      title:
        domain === "livestock"
          ? `${topicTitle} — Veterinary Biosecurity & Clinical Exam`
          : `${topicTitle} — Scouting, IPM & Disease Control Demo`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(
        domain === "livestock"
          ? `${searchQuery} veterinary extension biosecurity treatment`
          : `${searchQuery} university extension diagnosis management`
      )}`,
    },
  ];

  return {
    isDiagnostic,
    domain,
    topicTitle,
    searchQuery,
    matchedEntryId: matchedEntry?.id || null,
    sources,
    videos,
  };
}

export function buildOfflineDiagnosticAnswer(
  question,
  country,
  roleId = "smallholder_farmer",
  catalogEntries = STARTER_ENCYCLOPEDIA_ENTRIES
) {
  const res = buildClientDiagnosticResources(
    question,
    "",
    country?.name || "Saint Lucia",
    catalogEntries
  );
  if (!res.isDiagnostic) return null;

  const isTech = roleId === "extension_officer" || roleId === "ministry_admin";
  const matched = res.matchedEntryId
    ? catalogEntries.find((e) => e.id === res.matchedEntryId)
    : null;
  const ministry = country?.ministry || "your local Ministry of Agriculture";

  if (matched) {
    const techExtra = isTech
      ? `\n- Taxonomy & Epidemiology (${roleId === "ministry_admin" ? "Ministry / Surveillance" : "Extension / Scientific"} Mode): ${matched.scientificName} (${matched.category}, ${matched.severity || "Regional priority"}). Affected hosts: ${(matched.affectedSpecies || []).join(", ")}. Confirm via structured scouting/differential diagnosis against look-alike nutrient, abiotic, or secondary opportunistic disorders.`
      : "";
    const notifiableAlert = matched.notifiable
      ? `\n- URGENT QUARANTINE / NOTIFIABLE PROTOCOL: Stop all off-farm movement of suspect plants, animals, soil, or crates immediately and alert ${ministry} / Plant & Veterinary Quarantine Services.`
      : "";

    return `1. Likely Condition(s) & Pathogen/Cause
- ${matched.commonName} — caused by ${matched.scientificName} (${matched.category}).
- ${matched.summary}${techExtra}

2. Key Field Symptoms to Confirm
${(matched.symptoms || []).map((s) => `- ${s}`).join("\n")}
- Quick Field Check: ${matched.fieldDiagnosis}

3. Immediate Biosecurity & Containment Steps
${(matched.prevention || []).map((p) => `- ${p}`).join("\n")}${notifiableAlert}

4. Treatment & Management Options
- Cultural & Husbandry: Apply the sanitation, drainage, ventilation, and resistant/clean planting or herd-isolation measures above before escalating inputs.
- Biological & IPM / Herd Health: ${(matched.biologicalIpm || []).join(" ")}
- Chemical / Veterinary & Safety Verification: ${matched.chemicalVetProtocol} Always verify approved products, label rates, and Pre-Harvest Intervals (PHI) or meat/milk/egg withdrawal periods with ${ministry} or a licensed veterinarian.

5. Credible Reference & Video Links
- Explore the verified CABI PlantwisePlus, FAO, CARDI${matched.domain === "livestock" ? ", WOAH, Merck Veterinary Manual" : ""}, USDA Extension repositories and CARDI/FAO/UWI YouTube demonstrations in the Credible Sources & Video Guides card below.`;
  }

  const isLivestock = res.domain === "livestock";
  const techLine = isTech
    ? isLivestock
      ? "\n- Differential & Surveillance Note (Extension / Scientific Mode): Record rectal temperature, mucous membrane colour (FAMACHA), respiratory/enteric signs, flock/herd morbidity vs. mortality %, and collect sterile swabs/faecal or serum samples for Veterinary Diagnostic Lab confirmation."
      : "\n- Differential & Surveillance Note (Extension / Scientific Mode): Distinguish biotic pathogens (fungal, bacterial, viral, oomycete) from abiotic stress (waterlogging, pH imbalance, nutrient lockout) by checking spatial pattern (patchy vs. uniform), stem vascular streaking, and conducting a water bacterial-ooze test."
    : "";

  return `1. Likely Condition(s) & Pathogen/Cause
- Working Caribbean Field Assessment for: ${res.topicTitle} (${isLivestock ? "Livestock & Poultry Health" : "Crop Health & Plant Pathology"}).
- Multiple tropical ${isLivestock ? "infectious (viral, bacterial, protozoal, helminth) or metabolic/heat-stress" : "fungal, bacterial, viral, pest, or soil-nutrition"} agents can produce overlapping field signs in humid OECS/CARICOM conditions.${techLine}

2. Key Field Symptoms to Confirm
${
  isLivestock
    ? "- Check appetite, water intake, droppings/manure consistency, respiratory sounds, nasal/eye discharge, skin/comb lesions, udder warmth, or pale eyelids (FAMACHA).\n- Count how many animals are affected out of total flock/herd size and note age group plus recent new arrivals or feed changes."
    : "- Inspect upper and lower leaf surfaces, stem/collar base, roots/tubers, and fruit for lesions, water-soaking, powdery mildew, insect frass, or vascular browning.\n- Map whether symptoms started on lower/older leaves or new growing tips, and note recent heavy rain, irrigation, or fertilizer applications."
}

3. Immediate Biosecurity & Containment Steps
${
  isLivestock
    ? `- Isolate sick animals immediately into a separate pen with clean water and shade; care for healthy pens FIRST and sick pens LAST.\n- Disinfect boots, crates, feeders, and hands between pens. If sudden high mortality, neurological signs, or blistering occurs, report immediately to ${ministry} Veterinary Services.`
    : `- Remove and bag heavily infected leaves/plants (do not leave diseased debris in waterways or compost heaps).\n- Sanitize cutlasses, secateurs, and boots between rows with 10% bleach solution; avoid working wet foliage to prevent mechanical pathogen spread.`
}

4. Treatment & Management Options
- Cultural & Husbandry: ${isLivestock ? "Dry wet litter, improve airflow/shade, ensure clean drinking water, and review mineral/forage balance." : "Improve contour drainage, adjust drip irrigation timing to early morning, prune for airflow, and verify soil pH (6.0–6.5)."}
- Biological & IPM / Herd Health: ${isLivestock ? "Maintain core vaccination schedules, targeted selective deworming (FAMACHA), and vector/mosquito control." : "Scout weekly before spraying; prioritize resistant varieties, neem/Bt/horticultural oil bio-controls, and beneficial insects."}
- Chemical / Veterinary & Safety Verification: Confirm exact diagnosis before applying fungicides, insecticides, antibiotics, or anthelmintics. Always verify locally registered products, label rates, and Pre-Harvest Intervals (PHI) or meat/milk/egg withdrawal periods with ${ministry} or a licensed veterinarian.

5. Credible Reference & Video Links
- Review the verified CABI PlantwisePlus, FAO, CARDI${isLivestock ? ", WOAH, Merck Veterinary Manual" : ""}, USDA Extension guides and CARDI/FAO/UWI YouTube extension videos in the Credible Sources & Video Guides card below.`;
}

export function convertTurnToFieldNoteEntry(
  turn,
  diagnostic,
  territoryName = "Saint Lucia",
  roleLabel = "Smallholder Farmer"
) {
  const diag =
    diagnostic ||
    buildClientDiagnosticResources(turn?.q || "", turn?.r || "", territoryName);
  const slug = String(diag.topicTitle || "field-note")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 32);
  const id = `field-note-${slug || "report"}-${Math.abs(
    Array.from(`${turn?.q || ""}|${turn?.r || ""}`).reduce(
      (acc, ch) => (acc * 31 + ch.charCodeAt(0)) | 0,
      7
    )
  ).toString(36)}`;

  const lines = String(turn?.r || "")
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  return {
    id,
    source: "field_note",
    savedAt: new Date().toISOString(),
    domain: diag.domain === "livestock" ? "livestock" : "crops",
    commonName: `${diag.topicTitle} (Field Note)`,
    scientificName: `Saved AI Consultation · ${roleLabel} · ${territoryName}`,
    category: diag.domain === "livestock" ? "Pest/Parasite" : "Fungal",
    severity: "Field Note",
    notifiable: /notifiable|quarantine|moko|african swine fever|foot-and-mouth|newcastle/i.test(
      `${turn?.q || ""} ${turn?.r || ""}`
    ),
    affectedSpecies: [
      diag.domain === "livestock" ? "Livestock & Poultry" : "Caribbean Crops",
    ],
    territories: [territoryName, "OECS", "Wider CARICOM"].filter(
      (v, i, a) => Boolean(v) && a.indexOf(v) === i
    ),
    visualTheme: {
      palette: diag.domain === "livestock" ? ["#124838", "#b36b19", "#8c2d19"] : ["#3a7d44", "#c8a33a", "#2b1d14"],
      subject: diag.domain === "livestock" ? "livestock_alert" : "leaf_streaks",
      earlyCaption: `Question logged: ${String(turn?.q || "").slice(0, 140)}`,
      advancedCaption: `Saved from AskFordy Diagnostic Consultation (${new Date().toLocaleDateString()}).`,
    },
    summary: `Question: ${turn?.q || ""}`,
    symptoms: lines.slice(0, 6),
    fieldDiagnosis: String(turn?.r || ""),
    prevention: [
      "Follow immediate biosecurity, isolation, and tool sanitation steps listed in the saved diagnostic report.",
      "Log follow-up observations and photos in AskFordy Field Tasks & Farm Ledger.",
    ],
    biologicalIpm: [
      "Prioritize cultural and biological IPM / herd health practices before chemical or veterinary escalation.",
    ],
    chemicalVetProtocol:
      "Always verify approved agro-chemicals, veterinary medicines, label rates, and Pre-Harvest / Withdrawal Periods with your local Ministry of Agriculture or a licensed veterinarian.",
    foodSecurityNote:
      "Saved via AskFordy Caribbean Farm OS to strengthen local nutrition and reduce the OECS/CARICOM food import bill.",
    videos: (diag.videos || []).map((v) => ({
      title: v.title,
      source: v.source,
      url: v.url,
    })),
    references: (diag.sources || []).map((s) => ({
      title: s.title,
      authority: s.authority,
      url: s.url,
    })),
  };
}

export function formatDiagnosticTextSheet(turn, diagnostic, territoryName = "Saint Lucia") {
  const diag =
    diagnostic ||
    buildClientDiagnosticResources(turn?.q || "", turn?.r || "", territoryName);
  const dateStr = new Date().toISOString().slice(0, 10);
  const sourceLines = (diag.sources || [])
    .map((s) => `- [${s.authority}] ${s.title}: ${s.url}`)
    .join("\n");
  const videoLines = (diag.videos || [])
    .map((v) => `- [${v.source}] ${v.title}: ${v.url}`)
    .join("\n");

  return [
    "================================================================",
    "ASKFORDY · CARIBBEAN AGRICULTURAL & VETERINARY DIAGNOSTIC SHEET",
    "The OECS AI Institute · OECS Trading & Investment Company LLC",
    'Knowledge Lead: Leandre "Fordy" Rufus (Former Chief Agricultural Extension Officer, Saint Lucia)',
    "================================================================",
    `Date: ${dateStr}`,
    `Territory: ${territoryName}`,
    `Context: ${turn?.label || "AskFordy Advisory"}`,
    `Topic: ${diag.topicTitle}`,
    "",
    "QUESTION / FIELD OBSERVATION:",
    turn?.q || "",
    "",
    "DIAGNOSTIC & EXTENSION REPORT:",
    turn?.r || "",
    "",
    "CREDIBLE REFERENCE REPOSITORIES:",
    sourceLines,
    "",
    "CURATED YOUTUBE EXTENSION VIDEO GUIDES:",
    videoLines,
    "",
    "SAFETY & VERIFICATION NOTICE:",
    "Always verify approved agro-chemicals, veterinary drugs, withdrawal periods (PHI/meat/milk/egg), and active subsidy programmes with your local Ministry of Agriculture or a licensed veterinarian.",
    "Platform: https://askfordy.web.app",
  ].join("\n");
}

export function buildDiagnosticPrintHtml(turn, diagnostic, territoryName = "Saint Lucia") {
  const diag =
    diagnostic ||
    buildClientDiagnosticResources(turn?.q || "", turn?.r || "", territoryName);
  const escapeHtml = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const dateStr = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>AskFordy Diagnostic Report — ${escapeHtml(diag.topicTitle)}</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; color: #16231d; margin: 28px auto; max-width: 820px; line-height: 1.55; }
    .hdr { border-bottom: 3px solid #124838; padding-bottom: 12px; margin-bottom: 18px; }
    .hdr h1 { margin: 0 0 4px; color: #124838; font-size: 22px; }
    .meta { font-size: 13px; color: #475950; }
    .box { background: #f4f7f2; border: 1px solid #d5e2d8; border-radius: 10px; padding: 14px 16px; margin-bottom: 16px; }
    .body-text { white-space: pre-wrap; font-size: 14.5px; }
    h2 { color: #124838; font-size: 15px; margin: 18px 0 8px; text-transform: uppercase; letter-spacing: .04em; }
    ul { margin: 6px 0 12px; padding-left: 20px; font-size: 13.5px; }
    li { margin-bottom: 5px; }
    a { color: #124838; word-break: break-all; }
    .notice { border-left: 4px solid #b36b19; background: #fff9ef; padding: 10px 14px; font-size: 13px; margin-top: 18px; }
    @media print { body { margin: 12px; } }
  </style>
</head>
<body>
  <div class="hdr">
    <h1>AskFordy · Caribbean Diagnostic &amp; Extension Report</h1>
    <div class="meta"><strong>Topic:</strong> ${escapeHtml(diag.topicTitle)} &nbsp;|&nbsp; <strong>Territory:</strong> ${escapeHtml(territoryName)} &nbsp;|&nbsp; <strong>Date:</strong> ${escapeHtml(dateStr)}</div>
    <div class="meta">${escapeHtml(turn?.label || "")} · The OECS AI Institute · Leandre “Fordy” Rufus Extension Methodology</div>
  </div>
  <div class="box">
    <strong>Field Question:</strong><br>${escapeHtml(turn?.q || "")}
  </div>
  <div class="body-text">${escapeHtml(turn?.r || "")}</div>
  <h2>Credible Reference Repositories</h2>
  <ul>
    ${(diag.sources || []).map((s) => `<li><strong>${escapeHtml(s.authority)}:</strong> <a href="${escapeHtml(s.url)}">${escapeHtml(s.title)}</a></li>`).join("")}
  </ul>
  <h2>Educational Extension Video Guides (YouTube)</h2>
  <ul>
    ${(diag.videos || []).map((v) => `<li><strong>${escapeHtml(v.source)}:</strong> <a href="${escapeHtml(v.url)}">${escapeHtml(v.title)}</a></li>`).join("")}
  </ul>
  <div class="notice">
    <strong>Ministry &amp; Veterinary Verification Notice:</strong> Always confirm locally approved agro-chemicals, veterinary medicines, label rates, and Pre-Harvest / Withdrawal Periods with your local Ministry of Agriculture or a licensed veterinarian.
  </div>
  <script>window.onload = () => window.print();</script>
</body>
</html>`;
}

// ============================================================
// INDEXEDDB OFFLINE CACHE FOR RURAL ACCESS (askfordy-encyclopedia-db)
// ============================================================

const IDB_NAME = "askfordy-encyclopedia-db";
const IDB_STORE = "entries";
const IDB_VERSION = 1;

function openEncyclopediaDb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      resolve(null);
      return;
    }
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function readEncyclopediaCache() {
  try {
    const db = await openEncyclopediaDb();
    if (!db) return [];
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readonly");
      const req = tx.objectStore(IDB_STORE).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function writeEncyclopediaCache(entries = []) {
  try {
    const db = await openEncyclopediaDb();
    if (!db || !Array.isArray(entries) || !entries.length) return false;
    await new Promise((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, "readwrite");
      const store = tx.objectStore(IDB_STORE);
      for (const item of entries) {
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
