// GFP-Grow, Finance Prosper — Sea Moss Academy, General Knowledge & Credible Global Repository
// Powered by The OECS AI Institute · Aligned with FAO, CRFM, CANARI, UWI CERMES, IICA, SLBS & World Bank

export const SEAMOSS_ACADEMY_META = {
  title: "Caribbean & Global Sea Moss Training Academy & Knowledge Repository",
  subtitle:
    "Science-based cultivation, climate-resilient biosecurity, hygienic solar drying, food safety, value addition, and BE-CLME+ traceability training curated from FAO, CRFM, CANARI, UWI CERMES, IICA, World Bank, Codex Alimentarius, and Saint Lucia authorities.",
  totalHours: 14,
  notice:
    "Advisory & Regulatory Notice: All cultivation, biosecurity, food-safety, and export practices in this academy align with international guidelines (FAO, Codex Alimentarius, Safe Seaweed Coalition) and Caribbean regional references (CRFM, CANARI, UWI CERMES, SLBS). Producers must confirm local marine zoning permits (e.g., PSEPA / Department of Fisheries), SLBS national standards, and destination-country import rules before commercial export.",
};

export const SEAMOSS_KEY_PARAMETERS = [
  {
    label: "Primary Caribbean Species",
    value: "Eucheuma cottonii & Gracilaria spp.",
    detail: "Kappaphycus alvarezii (export/gel carrageenan workhorse) & native Gracilaria crassissima / domingensis (agar/traditional beverage moss).",
  },
  {
    label: "Optimal Water Conditions",
    value: "28–35 ppt · 26–30°C",
    detail: "Clear reef-sheltered coastal water with steady tidal exchange; avoid river mouths, heavy siltation, and freshwater runoff.",
  },
  {
    label: "Cultivation Cycle Length",
    value: "45–60 Days",
    detail: "Vegetative cuttings (50–100 g seedlings) grow 5–8× in weight on off-bottom monolines, floating rafts, or tubular nets.",
  },
  {
    label: "Wet-to-Dry Yield Ratio",
    value: "8:1 to 10:1",
    detail: "100 kg freshly harvested clean wet sea moss typically yields 10–12.5 kg of clean, export-ready sun/solar-dried sea moss.",
  },
  {
    label: "GMP Drying Target Moisture",
    value: "≤ 15–18% MC",
    detail: "Verified by digital moisture meter on elevated hygienic racks to prevent mould, salt crystallization, and rancidity in storage.",
  },
  {
    label: "Traceability Standard",
    value: "10 CTE Stages · Zero-Fee QR",
    detail: "Farm plot to retail/export SKU parent-child batch linkage with 100% KDE audit readiness and zero third-party QR fees.",
  },
];

export const SEAMOSS_GENERAL_GUIDE = [
  {
    id: "biology",
    badge: "Species & Biology",
    title: "What Is Caribbean Sea Moss? (Eucheuma vs. Native Gracilaria)",
    points: [
      "Caribbean sea moss refers primarily to cultivated marine red macroalgae (Rhodophyta): introduced Kappaphycus alvarezii / Eucheuma cottonii (rich in kappa-carrageenan, prized for gels, beverages, nutraceuticals, and thickeners) and native Gracilaria species (rich in agar, deeply rooted in Saint Lucian and Eastern Caribbean culinary heritage).",
      "Unlike terrestrial crops, sea moss requires zero freshwater irrigation, zero arable land, and zero synthetic fertilizers—absorbing dissolved marine nutrients and carbon directly from clean seawater while providing juvenile habitat for reef fish.",
      "Healthy seedstock selection is critical: always propagate crisp, firm, brightly pigmented thalli free from epiphytes, bleaching, or soft 'ice-ice' tissue.",
    ],
  },
  {
    id: "farming",
    badge: "Cultivation Systems",
    title: "Site Selection & Coastal Farming Methods (Praslin, Savannes Bay, Eau Piquant)",
    points: [
      "Off-Bottom Monoline (Stakes & Rope): Stakes driven into sandy-coral seabed in shallow sheltered lagoons (0.5–1.5 m at low tide) with polypropylene lines spaced 0.5–1.0 m apart—ideal for low-wave coastal bays.",
      "Floating Longlines & Bamboo/PVC Rafts: Suspended lines anchored in deeper coastal water (2–5 m), allowing farms to adjust depth during surface warming or heavy rain runoff.",
      "Routine Farm Husbandry: Inspect lines every 3–4 days to shake off silt, remove competing epiphytic algae (Enteromorpha, Polysiphonia), repair grazed ties, and lower lines ahead of tropical waves or hurricane swells.",
    ],
  },
  {
    id: "biosecurity",
    badge: "Climate & Biosecurity",
    title: "Managing Ice-Ice Syndrome, Heat Stress & Sargassum Influxes",
    points: [
      "Ice-Ice Syndrome is a physiological stress response (not a single contagious pathogen) triggered by abrupt salinity drops after heavy rain, sea-surface temperatures above 31°C, or stagnant water, causing white soft bleaching and tissue breakage.",
      "Immediate Response: Harvest stressed lines early, move healthy seedstock to deeper/cooler nursery lines, maintain a shore/deep-water seed bank, and avoid reusing bleached thalli as propagules.",
      "Sargassum & Marine Debris Protocol: Install perimeter deflection buoys where authorized, clear trapped mats promptly to prevent shading and oxygen depletion, and log all climate anomalies inside the farm CTE record.",
    ],
  },
  {
    id: "postharvest",
    badge: "Post-Harvest & Value Addition",
    title: "Hygienic Washing, Solar Drying, SLBS Food Safety & Premium Products",
    points: [
      "Never dry sea moss directly on bare beach sand or soil—use elevated food-grade mesh racks or covered solar dryers to eliminate sand, animal contact, insect contamination, and rain re-wetting.",
      "Wash thoroughly in clean seawater immediately at harvest to remove debris, epiphytes, and epibionts; use potable water for controlled final rinse/soaking when producing culinary gel or powder.",
      "Value-Added Pathways: Raw Sun-Dried Moss (wholesale/export bales), Pasteurized Flavoured & Gold Sea Moss Gel (hospitality/retail jars), Micronized Sea Moss Powder & Capsules (nutraceutical export), Functional Beverages, and Marine Skincare/Cosmetics.",
    ],
  },
];

export const SEAMOSS_TRAINING_MODULES = [
  {
    id: "sm-01",
    code: "SM-01",
    hours: 2.0,
    audience: "New & Practicing Sea Moss Farmers · Youth Entrants",
    authority: "FAO · CANARI · Saint Lucia Dept. of Fisheries",
    title: "Sea Moss Biology, Species Selection & Sustainable Coastal Site Assessment",
    objective:
      "Distinguish Eucheuma cottonii and native Gracilaria spp., assess salinity/temperature/water-flow criteria, and respect marine protected area co-management zones (including PSEPA).",
    checklist: [
      "Measure baseline salinity (28–35 ppt) with an optical refractometer and record depth at low/high tide.",
      "Verify plot zoning and licensing with the Department of Fisheries / local Sea Moss Farmers Association.",
      "Select disease-free vegetative seedstock (50–100 g cuttings) and establish a backup nursery line.",
    ],
    aiPrompt:
      "Teach me how to assess a coastal bay in Saint Lucia for sustainable sea moss (Eucheuma cottonii and Gracilaria) cultivation, including salinity, water movement, and healthy seedstock selection.",
  },
  {
    id: "sm-02",
    code: "SM-02",
    hours: 2.5,
    audience: "Coastal Producers · Cooperative Field Supervisors",
    authority: "FAO Fisheries · CRFM · FISHAdapt",
    title: "Climate-Smart Cultivation Systems, Line Management & Ice-Ice Biosecurity",
    objective:
      "Build and maintain off-bottom monolines, floating longlines, and tubular nets while applying early-warning protocols for marine heatwaves, heavy rainfall salinity drops, and Sargassum influxes.",
    checklist: [
      "Compare off-bottom stakes vs. floating longlines for depth adjustment during hot spells.",
      "Run twice-weekly line maintenance: shake sediment, prune epiphytes, and check herbivorous fish grazing.",
      "Apply pre-storm hurricane line-lowering SOP and post-rain Ice-Ice triage procedures.",
    ],
    aiPrompt:
      "What causes Ice-Ice disease in Caribbean sea moss farms after heavy rain or high sea temperatures, and what step-by-step biosecurity actions should farmers take to save their crop and seedstock?",
  },
  {
    id: "sm-03",
    code: "SM-03",
    hours: 2.5,
    audience: "Harvesters · Women & Youth Drying Hub Operators",
    authority: "SLBS · Codex Alimentarius · FAO TECA",
    title: "Hygienic Harvesting, Washing, Solar Drying & Moisture Control (≤18% MC)",
    objective:
      "Eliminate sand, microbial contamination, and moisture spoilage by implementing Good Manufacturing Practices (GMP) from boat landing through elevated solar drying and moisture verification.",
    checklist: [
      "Harvest at 45–60 days maturity using food-grade crates; keep wet moss shaded and off bilge water.",
      "Dry exclusively on elevated stainless/food-grade mesh solar racks; never on beach sand or ground.",
      "Verify ≤15–18% moisture content with a calibrated digital moisture meter prior to airtight bagging.",
    ],
    aiPrompt:
      "Give a step-by-step Good Manufacturing Practice (GMP) SOP for washing, solar drying, testing moisture content, and safely storing Caribbean sea moss to meet Saint Lucia Bureau of Standards (SLBS) and export quality.",
  },
  {
    id: "sm-04",
    code: "SM-04",
    hours: 2.5,
    audience: "All Value-Chain Actors · Extension & Fisheries Officers",
    authority: "CRFM · GEF BE-CLME+ · GFP-Grow, Finance Prosper",
    title: "10-Stage Farm-to-Market Traceability, Batch Coding & Zero-Fee QR Labelling",
    objective:
      "Operate the 10-stage Critical Tracking Event (CTE) and Key Data Element (KDE) workflow—including multi-plot aggregation, waterproof paper backup, internal ISO QR printing, and 15-minute mock recalls.",
    checklist: [
      "Assign unique Operator IDs and standardized Batch IDs linking Praslin/Savannes raw lots to Vieux Fort finished SKUs.",
      "Reconcile waterproof paper CTE logs into the offline mobile app whenever signal returns.",
      "Execute a simulated trace-back and trace-forward mock recall drill verifying 100% KDE completeness and Zero-PII public QR safety.",
    ],
    aiPrompt:
      "Explain how a Saint Lucia sea moss cooperative can run a 10-stage CTE/KDE traceability system from harvest to gel/powder packaging, handle multi-farm aggregation, and pass a buyer mock recall audit.",
  },
  {
    id: "sm-05",
    code: "SM-05",
    hours: 2.5,
    audience: "Agro-Processors · Exporters · Hospitality Suppliers",
    authority: "Export Saint Lucia · IICA · Codex · Safe Seaweed Coalition",
    title: "Value-Added Sea Moss Processing (Gel, Powder, Cosmetics) & Export Readiness",
    objective:
      "Transform dried sea moss into high-margin hospitality and export SKUs while meeting labelling, heavy-metal/microbial testing, shelf-life stability, and customs documentation standards.",
    checklist: [
      "Calculate conversion yields and batch unit costs across Dried Moss, Pasteurized Gel, Powder, and Cosmetic grades.",
      "Verify periodic laboratory testing (microbial safety, iodine & heavy metals per Codex/importing market thresholds).",
      "Prepare export labels with lot/batch code, origin bay, net weight, best-before date, and scannable public QR code.",
    ],
    aiPrompt:
      "What food safety tests, labelling requirements, and processing controls are needed to export value-added Saint Lucia sea moss gel and powder to CARICOM hotels, the US, UK, or EU?",
  },
  {
    id: "sm-06",
    code: "SM-06",
    hours: 2.0,
    audience: "Co-op Boards · Women/Youth Entrepreneurs · Credit Unions",
    authority: "CRFM · CANARI · World Bank · The OECS AI Institute",
    title: "Cooperative Governance, Gender & Youth Enterprise Economics & Blue Finance",
    objective:
      "Build bankable sea moss business records using double-entry accounting, fair cooperative aggregation pricing, climate-risk savings reserves, and Digital Enterprise Passports for credit union financing.",
    checklist: [
      "Track wet/dry harvest yields, line material depreciation, drying fees, and net margin per 45-day cycle.",
      "Structure transparent cooperative member settlements with women and youth leadership representation.",
      "Compile verified financial statements and traceability history into a Digital Enterprise Passport for working-capital loans.",
    ],
    aiPrompt:
      "Help a Caribbean sea moss cooperative calculate unit economics, fair farmer payout pricing, and working-capital financing readiness using verifiable production and traceability records.",
  },
];

export const SEAMOSS_GLOBAL_REPOSITORIES = [
  // Caribbean Regional & Saint Lucia Authorities
  {
    id: "crfm",
    category: "caribbean",
    categoryLabel: "Caribbean & Saint Lucia",
    org: "CRFM — Caribbean Regional Fisheries Mechanism",
    title: "Regional Sea Moss Policy, BE-CLME+ & CARICOM Fisheries Resources",
    desc: "Official intergovernmental agency coordinating Caribbean fisheries, aquaculture, sea moss value-chain development, and the GEF BE-CLME+ Saint Lucia Sea Moss Traceability Demonstration Project.",
    url: "https://www.crfm.int/",
    tags: ["BE-CLME+", "CARICOM", "Traceability", "Policy"],
  },
  {
    id: "canari",
    category: "caribbean",
    categoryLabel: "Caribbean & Saint Lucia",
    org: "CANARI — Caribbean Natural Resources Institute",
    title: "Saint Lucia Sea Moss Co-Management, PSEPA & Rural Enterprise Guides",
    desc: "Pioneering Caribbean research and participatory manuals on Saint Lucia sea moss farming, Pointe Sable Environmental Protection Area (PSEPA) co-management, and women/youth coastal livelihoods.",
    url: "https://canari.org/",
    tags: ["Saint Lucia", "PSEPA", "Co-Management", "Livelihoods"],
  },
  {
    id: "slu-dof",
    category: "caribbean",
    categoryLabel: "Caribbean & Saint Lucia",
    org: "Government of Saint Lucia — Department of Fisheries",
    title: "National Ocean Policy (NOP-IPFA), Fisheries Licensing & Sea Moss Advisories",
    desc: "Saint Lucia national authority overseeing coastal aquaculture zoning, sea moss producer registration, FISHAdapt climate resilience, and the 2026 Sea Moss Value Chain Development Plan.",
    url: "https://www.govt.lc/",
    tags: ["Saint Lucia", "NOP-IPFA", "Licensing", "FISHAdapt"],
  },
  {
    id: "uwi-cermes",
    category: "caribbean",
    categoryLabel: "Caribbean & Saint Lucia",
    org: "UWI CERMES — University of the West Indies",
    title: "Caribbean Marine Resource Management, Sea Moss & Sargassum Research",
    desc: "Centre for Resource Management and Environmental Studies (Cave Hill) open-access technical reports on Caribbean coastal governance, marine spatial planning, Sargassum management, and small-scale fisheries.",
    url: "https://www.cavehill.uwi.edu/cermes/home.aspx",
    tags: ["Academic Research", "Sargassum", "MSP", "UWI"],
  },
  {
    id: "iica-seaweed",
    category: "caribbean",
    categoryLabel: "Caribbean & Saint Lucia",
    org: "IICA — Inter-American Institute for Cooperation on Agriculture",
    title: "IICA Repository: Caribbean Sea Moss Cultivation, Processing & Agribusiness",
    desc: "Direct search across IICA's institutional repository for Caribbean sea moss production manuals, agro-processing value-chain studies, and rural cooperative training guides.",
    url: "https://repositorio.iica.int/discover?query=seaweed+OR+seamoss",
    tags: ["Value Chain", "Processing", "Manuals"],
  },
  {
    id: "clmeplus",
    category: "caribbean",
    categoryLabel: "Caribbean & Saint Lucia",
    org: "CLME+ / GEF BE-CLME+ Programme Hub",
    title: "Caribbean & North Brazil Shelf Large Marine Ecosystems Knowledge Hub",
    desc: "Regional ocean governance, Marine Spatial Planning (MSP), and Blue Economy demonstration documentation supporting sustainable marine value chains across the Wider Caribbean.",
    url: "https://clmeplus.org/",
    tags: ["GEF", "Blue Economy", "MSP"],
  },

  // UN & Global Fisheries / Seaweed Organizations
  {
    id: "fao-fishery",
    category: "global",
    categoryLabel: "UN & Global Fisheries",
    org: "FAO — Fisheries and Aquaculture Division",
    title: "Global Status of Seaweed Production, Trade & Aquaculture Technical Guidelines",
    desc: "Authoritative UN technical manuals covering Eucheuma/Kappaphycus and Gracilaria farming methods, global seaweed trade statistics, biosecurity, and aquatic food traceability.",
    url: "https://www.fao.org/fishery/en",
    tags: ["UN FAO", "Global Data", "Aquaculture"],
  },
  {
    id: "fao-okr-seaweed",
    category: "global",
    categoryLabel: "UN & Global Fisheries",
    org: "FAO Open Knowledge Repository",
    title: "Peer-Reviewed Seaweed Cultivation, Eucheuma & Gracilaria Technical Papers",
    desc: "Direct pre-filtered search to downloadable FAO manuals on tropical seaweed farming, post-harvest handling, Ice-Ice mitigation, and seaweed food safety.",
    url: "https://openknowledge.fao.org/search?query=seaweed+cultivation+Eucheuma+Gracilaria",
    tags: ["Downloadable PDFs", "Eucheuma", "Gracilaria"],
  },
  {
    id: "fao-teca",
    category: "global",
    categoryLabel: "UN & Global Fisheries",
    org: "FAO TECA — Technologies & Practices for Small Producers",
    title: "Practical Field Technologies for Small-Scale Aquaculture & Drying",
    desc: "Step-by-step illustrated field technologies for smallholder coastal producers, solar drying innovations, and climate adaptation.",
    url: "https://teca.apps.fao.org/en/technologies/",
    tags: ["Smallholder", "Solar Drying", "Field Guides"],
  },
  {
    id: "safe-seaweed",
    category: "global",
    categoryLabel: "UN & Global Fisheries",
    org: "Global Seaweed Coalition (Safe Seaweed Coalition · UN Global Compact / CNRS)",
    title: "Global Seaweed Safety, Biosecurity, Quality Standards & Industry Guidance",
    desc: "International coalition advancing safe, sustainable seaweed production with open guidance on food safety, heavy-metal monitoring, biosecurity, and responsible scaling.",
    url: "https://www.safeseaweedcoalition.org/",
    tags: ["Biosecurity", "Food Safety", "Global Coalition"],
  },

  // Food Safety, Standards & Markets
  {
    id: "codex",
    category: "standards",
    categoryLabel: "Food Safety & Standards",
    org: "Codex Alimentarius Commission (FAO / WHO)",
    title: "International Food Hygiene (GHP/GMP), HACCP & Traceability Standards",
    desc: "Global benchmark standards for food hygiene, contaminants, food labelling, and product tracing/recall systems referenced by international importers and Caribbean national bureaus.",
    url: "https://www.fao.org/fao-who-codexalimentarius/en/",
    tags: ["Codex", "HACCP", "Traceability", "Export"],
  },
  {
    id: "slbs",
    category: "standards",
    categoryLabel: "Food Safety & Standards",
    org: "SLBS — Saint Lucia Bureau of Standards",
    title: "Saint Lucia National Food Safety, Labelling & Quality Standards",
    desc: "National standards body for Saint Lucia governing pre-packaged food labelling, hygienic food processing certification, metrology/scale calibration, and sea moss quality compliance.",
    url: "https://www.slbs.org/",
    tags: ["Saint Lucia", "SLBS", "Labelling", "Calibration"],
  },
  {
    id: "world-bank-seaweed",
    category: "markets",
    categoryLabel: "Blue Economy & Markets",
    org: "The World Bank — Blue Economy & PROBLUE",
    title: "Global Seaweed: New and Emerging Markets Report",
    desc: "Comprehensive global market intelligence on high-value seaweed segments (biostimulants, nutraceuticals, food ingredients, cosmetics, carbon & climate-resilient coastal jobs).",
    url: "https://www.worldbank.org/en/topic/environment/publication/global-seaweed-new-and-emerging-markets-report-2023",
    tags: ["Market Intelligence", "Export Growth", "Investment"],
  },
  {
    id: "export-slu",
    category: "markets",
    categoryLabel: "Blue Economy & Markets",
    org: "Export Saint Lucia",
    title: "Saint Lucia Sea Moss Export Development, Trade Promotion & Buyer Access",
    desc: "Saint Lucia's national trade promotion agency supporting sea moss exporters with packaging design, market entry, international trade missions, and buyer linkages.",
    url: "https://www.exportsaintlucia.org/",
    tags: ["Saint Lucia", "Exporters", "Packaging", "Trade"],
  },
  {
    id: "youtube-seamoss",
    category: "global",
    categoryLabel: "UN & Global Fisheries",
    org: "Verified Extension Video Demonstrations (YouTube)",
    title: "Caribbean & Saint Lucia Sea Moss Cultivation, Solar Drying & Value-Addition Videos",
    desc: "Curated search for practical visual demonstrations from Caribbean producers, FAO, CRFM, and regional extension teams showing line tying, harvesting, washing, and gel/powder processing.",
    url: "https://www.youtube.com/results?search_query=Saint+Lucia+Caribbean+sea+moss+Eucheuma+Gracilaria+cultivation+drying+FAO+CRFM",
    tags: ["Video Training", "Visual Field Guide"],
  },
];
