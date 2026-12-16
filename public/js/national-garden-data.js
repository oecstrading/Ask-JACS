/**
 * AskFordy National Backyard Gardening & Climate-Smart Greenhouse Project Blueprint
 * Grounded in CARDI Tropical Greenhouse Growers Manual, FAO Caribbean Protected Agriculture
 * & Digital Horticulture (2026), FAO Antigua & Barbuda Backyard Gardening / Zero Hunger
 * lessons, CARICOM 25-by-25, OECS FAST, and Leandre "Fordy" Rufus's extension methodology.
 */

export const NATIONAL_GARDEN_PROJECT = {
  title: "National Backyard Gardening & Climate-Smart Greenhouse Initiative",
  tagline:
    "Using AI and AskFordy as the operational backbone to launch a country-wide homestead food security & smallholder protected-agriculture programme across the OECS.",
  fordyPrinciple:
    "“Give a family a bag of vegetables and they eat for three days; give them a climate-smart backyard kit or shade-house backed by daily AI extension coaching and a replanting reserve, and they feed their household, cut the national food import bill, and build an agribusiness.” — Grounded in Leandre “Fordy” Rufus’s Farm Enterprise Development philosophy.",
  whyAiChangesEverything: [
    {
      challenge: "Extension Officer Bandwidth Bottleneck",
      legacyOutcome: "1 officer cannot visit 500 backyard growers and 60 shade-houses weekly; dropout rates spike after Month 2.",
      aiSolution: "AskFordy delivers 24/7 crop, soil, pest, and irrigation triage to every beneficiary phone while escalating only complex cases to Ministry officers.",
    },
    {
      challenge: "Tropical Heat Stress & Whitefly / Virus Losses",
      legacyOutcome: "Lowland greenhouses hit >40°C by 10 AM; unmonitored humidity and whiteflies wipe out sweet pepper and tomato cycles.",
      aiSolution: "Pairs CARDI passive-ventilation designs & FAO anti-thermic poly/sensors with AskFordy live Open-Meteo ET0/rain alerts and rapid IPM scouting checklists.",
    },
    {
      challenge: "Market Gluts & Uncoordinated Planting",
      legacyOutcome: "Every beneficiary harvests lettuce and cucumbers the exact same fortnight, crashing farm-gate prices.",
      aiSolution: "AI-staggered parish planting waves synchronize backyard surplus and greenhouse harvests with hotels, supermarkets, Marketing Boards, and School Feeding.",
    },
    {
      challenge: "Zero Record-Keeping & Unfunded Next Cycle",
      legacyOutcome: "Growers spend gross harvest cash without saving for new UV plastic, seedlings, or fertilizer, halting after 1 crop.",
      aiSolution: "AskFordy Farm Ledger runs offline on rural phones and automatically rings-fences a 25% Replanting & Structure Maintenance Reserve.",
    },
  ],
  backyardMethods: [
    {
      name: "Tropical Raised & Keyhole Compost Beds",
      fit: "Rural & peri-urban yards with heavy rainfall or clay soils",
      spec: "1.2m wide × 3m long raised beds (30–45cm high) with central kitchen-waste compost basket; drains tropical downpours and doubles root depth.",
      aiRole: "AskFordy guides bed soil-compost ratios, pH liming, and companion planting (marigold/chive pest borders).",
    },
    {
      name: "Self-Watering Wicking Beds & Vertical Towers",
      fit: "Concrete yards, urban apartments, & dry limestone islands (Antigua, Anguilla, Barbuda)",
      spec: "Sub-irrigated reservoir liner using recycled food-grade drums or vertical PVC/pocket towers — cuts evaporative water loss by up to 50%.",
      aiRole: "AskFordy calculates reservoir refill intervals using live plot ET0 and rainfall forecasts from Farm Map & GIS.",
    },
    {
      name: "Zero-Electricity Kratky Hydroponics",
      fit: "Schools, youth agri-preneurs, & fast-turn leafy greens/herbs",
      spec: "Passive floating-raft tubs under 30–50% shade cloth — no electric pump required; produces crisp lettuce, pak choi, and basil in 28–35 days.",
      aiRole: "AskFordy walks beginners step-by-step through nutrient EC/pH target ranges and root-oxygen air-gap checks.",
    },
    {
      name: "Micro-Rainwater Harvesting + Gravity Drip Kit",
      fit: "Every national backyard starter kit",
      spec: "Roof gutter diverter into a 400–1,000L covered food-grade tank elevated 1m feeding a 50-emitter gravity drip line + inline mesh filter.",
      aiRole: "AskFordy converts 10-minute emitter catch tests into exact L/hr watering schedules matched to weekly weather.",
    },
  ],
  greenhouseMethods: [
    {
      name: "CARDI / FAO Tropical Passive-Ventilation Architecture",
      fit: "Lowland & mid-elevation OECS plots (<500m)",
      spec: "Split-roof / saw-tooth leeward ridge vent (>=20% of floor area), sidewalls >=3.0m (10 ft) high, aligned to Easterly Trade Winds, clad with UV-diffused anti-thermic plastic & 50-mesh anti-insect screen.",
      aiRole: "AskFordy verifies plot orientation and slope via Farm Map & GIS (Google Earth 3D + OpenTopoMap) before foundations are poured.",
    },
    {
      name: "Hurricane-Resilient Anchoring & Storm Protocol",
      fit: "All 11 OECS hurricane-belt territories",
      spec: "Galvanized steel crossed-arch frames in concrete footings, reinforced bracing, quick-release wiggle-wire roof poly clips for Cat 2+ storms, and high-capacity gutters tied to 2,500–5,000L storage tanks.",
      aiRole: "AskFordy triggers a 72-hour NOAA/CIMH pre-storm greenhouse skinning & drainage checklist plus post-storm FAO Damage & Loss logging.",
    },
    {
      name: "Soilless Grow-Bags vs. Solarised Compost Raised Beds",
      fit: "Smallholder commercial houses (1,000–3,000 sq ft)",
      spec: "Use washed cocopeat/perlite grow-bags where affordable, or deeply composted, clear-plastic solarised raised beds (proven in Saint Lucia & Jamaica) to suppress bacterial wilt & nematodes.",
      aiRole: "AskFordy guides weekly handheld EC/pH logging, lime dosing adjustments, and fertigation splits across vegetative vs. fruiting stages.",
    },
    {
      name: "Digital Microclimate Sensors + Weekly IPM Scouting",
      fit: "FAO 2026 Caribbean Digital Horticulture standard",
      spec: "Low-cost temperature/humidity/soil-moisture loggers + yellow/blue sticky traps and double-door vestibule entry to exclude whiteflies, thrips, and aphids.",
      aiRole: "Farmers enter daily readings or pest counts into AskFordy for immediate VPD/heat mitigation and Ministry-approved IPM action steps.",
    },
  ],
  crops: [
    {
      id: "sweet_pepper",
      name: "Sweet Bell Pepper (Red / Yellow / Green)",
      system: "Climate-Smart Greenhouse (Primary Import-Substitution Crop)",
      daysToHarvest: "75–85 days (harvests for 4–6 months)",
      climateTargets: "22–30°C daytime · pH 5.8–6.4 · EC 1.8–2.4 mS/cm",
      pestWatch: "Whiteflies, broad mites, blossom-end rot (calcium/water stress), bacterial spot",
      marketChannel: "Hotels, supermarkets, SLMB / CMC / DEXIA (top OECS import bill item)",
      prompt:
        "Create a complete 1,500 sq ft Caribbean shade-house production, trellising, fertigation, and IPM scouting calendar for Sweet Bell Peppers, including blossom-end rot prevention and replanting reserve budgeting.",
    },
    {
      id: "tomato",
      name: "Heat-Tolerant Determinate / Indeterminate Tomato",
      system: "Greenhouse (year-round) or Rain-Sheltered Raised Bed",
      daysToHarvest: "65–80 days",
      climateTargets: "21–29°C · pH 6.0–6.5 · EC 2.0–2.8 mS/cm (high potassium at fruiting)",
      pestWatch: "TYLCV virus (whitefly vector), bacterial wilt, early blight, fruitworm",
      marketChannel: "Supermarkets, restaurants, school feeding, household food basket",
      prompt:
        "Design a tropical Caribbean greenhouse tomato management plan focusing on heat-tolerant varieties, 50-mesh whitefly exclusion, pruning/trellising, and weekly EC/pH checks.",
    },
    {
      id: "lettuce",
      name: "Crisphead, Romaine & Loose-Leaf Lettuce",
      system: "Backyard Kratky Hydroponics, Wicking Beds, or Shade-House Tables",
      daysToHarvest: "30–42 days (8–10 cycles/year!)",
      climateTargets: "30–50% shade cloth · Cool root zone <26°C · pH 5.8–6.2 · EC 0.8–1.4 mS/cm",
      pestWatch: "Tipburn (calcium/heat), bolting, aphids, slugs",
      marketChannel: "Weekly hotel/salad contracts, neighbourhood farm-gate, family nutrition",
      prompt:
        "Build a zero-electricity Kratky hydroponic and backyard wicking-bed staggered weekly lettuce production plan for a Caribbean household aiming to harvest 40 heads every week.",
    },
    {
      id: "herbs_seasoning",
      name: "Seasoning Peppers, Chive, Thyme, Basil & Shadow Beni",
      system: "Backyard Vertical Towers, Containers & Greenhouse Borders",
      daysToHarvest: "25–60 days (continuous cut-and-come-again)",
      climateTargets: "Well-drained compost mix · pH 6.0–6.8 · Moderate moisture",
      pestWatch: "Aphids, leaf miners, root rot in poorly drained pots",
      marketChannel: "Daily household savings (EC$40–80/wk), agro-processors (green seasoning), resorts",
      prompt:
        "Create a compact Caribbean backyard kitchen-garden layout for seasoning peppers, chive, thyme, basil, and shadow beni in containers and vertical towers with rainwater drip.",
    },
    {
      id: "greens",
      name: "Pak Choi, Callaloo (Amaranth/Dasheen Bush) & Kale",
      system: "Backyard Raised / Keyhole Beds & School Gardens",
      daysToHarvest: "28–40 days",
      climateTargets: "Rich nitrogen compost · Consistent soil moisture · pH 6.0–6.8",
      pestWatch: "Diamondback moth, flea beetles, caterpillars (Bt / neem IPM)",
      marketChannel: "Household nutrition security, School Feeding Programmes, Saturday markets",
      prompt:
        "Develop a School Garden & Backyard raised-bed rotation plan for Pak Choi, Callaloo, and bush beans using organic kitchen compost and safe IPM suitable for students and families.",
    },
    {
      id: "cucumber",
      name: "Seedless / Parthenocarpic Greenhouse Cucumber",
      system: "Climate-Smart Trellised Greenhouse (Fast Cash-Flow Cycle)",
      daysToHarvest: "45–55 days",
      climateTargets: "24–30°C · High airflow · pH 5.8–6.2 · EC 1.8–2.2 mS/cm",
      pestWatch: "Downy & powdery mildew, melonworm, spider mites, whiteflies",
      marketChannel: "Supermarkets, hotels, agro-tourism salad supply",
      prompt:
        "Outline a high-yield vertical-trellised Caribbean greenhouse cucumber cycle covering parthenocarpic seed selection, airflow/mildew prevention, and daily harvest grading.",
    },
  ],
  rolloutPhases: [
    {
      phase: "Phase 1 · Months 1–2",
      title: "GIS Site Screening, Standards & Facilitator Certification",
      actions: [
        "Cabinet / Ministry approval aligning targets with OECS FAST & CARICOM 25-by-25 import substitution.",
        "Certify district extension officers & community Backyard Garden Facilitators via AskFordy Academy (14-Module Curriculum + SALCC practicals).",
        "Use AskFordy Farm Map & GIS (Google Earth 3D, CHARIM flood/landslide maps, Open-Meteo rainfall) to screen safe, well-drained greenhouse & school sites.",
      ],
    },
    {
      phase: "Phase 2 · Months 3–4",
      title: "Standardized Kit & Shade-House Deployment + Ministry AI Vouchers",
      actions: [
        "Distribute standardized Backyard Starter Kits (raised-bed/wicking materials, 400L rainwater gravity drip, clean seedlings, compost guide) and cost-shared 1,500 sq ft hurricane-resilient greenhouses.",
        "Bundle an official AskFordy Ministry Sponsorship Voucher (e.g., SLU-GARDEN-2026) with every kit so beneficiaries unlock unlimited AskFordy AI & Cloud Ledger sync at $0 cost.",
        "Establish 1 Training Demonstration Centre & School Garden per agricultural district (following FAO Antigua & Barbuda Zero Hunger best practice).",
      ],
    },
    {
      phase: "Phase 3 · Months 5–9",
      title: "AI Daily Coaching, Pest Triage & Anti-Glut Staggered Harvests",
      actions: [
        "Assign parishes staggered 2-week planting waves inside AskFordy so sweet peppers, tomatoes, and lettuce reach hotels, supermarkets, and School Feeding steadily year-round.",
        "Beneficiaries log weekly water, EC/pH, pest scouting counts, and expenses offline in AskFordy Farm Ledger; AI flags heat-stress or whitefly spikes early.",
        "Hold bi-weekly 15-minute community demo clinics led by trained local contact farmers.",
      ],
    },
    {
      phase: "Phase 4 · Months 10–12",
      title: "Market Off-Take, Replanting Reserves & Cross-OECS Scaling",
      actions: [
        "Aggregate verified surplus from backyard clusters and commercial greenhouses into Marketing Boards (SLMB/CMC/DEXIA), hotel chains, and National School Feeding.",
        "Audit Season Close reports — require beneficiaries to retain their 25% Replanting & Poly-Replacement Reserve before Cycle 2 inputs.",
        "Publish national impact report (import bill saved, household nutrition gains, youth/women enterprise income) and replicate across OECS sister islands.",
      ],
    },
  ],
  references: [
    {
      title: "CARDI Tropical Greenhouse Growers Manual for the Caribbean",
      org: "CARDI · Protected Agriculture Engineering & Agronomy",
      url: "https://www.cardi.org/wp-content/uploads/2020/01/TROPICAL-GREENHOUSE-GROWERS-MANUAL.pdf",
      note: "Authoritative Caribbean engineering benchmarks: >=20% leeward split-roof vent area, >=3m sidewalls, 50-mesh insect screens, and tropical cooling.",
    },
    {
      title: "FAO · Antigua & Barbuda Backyard Gardening & Zero Hunger Challenge",
      org: "FAO & Ministry of Agriculture · Caribbean National Case Study",
      url: "https://openknowledge.fao.org/server/api/core/bitstreams/eb8ce7ce-b676-42b4-803d-c36ce278843c/content",
      note: "Proven OECS national rollout model combining 450+ household gardens, community facilitators, district demo centres, and school feeding linkages.",
    },
    {
      title: "FAO · Promoting Competitive, Resilient & Sustainable Protected Agriculture",
      org: "FAO Open Knowledge · Regional Protected Cultivation Guide",
      url: "https://openknowledge.fao.org/bitstreams/141401ae-6e14-4b3b-bd75-8c8ae91a2c90/download",
      note: "Policy, value-chain, climate-adapted cladding, and digital sensor lessons for Caribbean ministries and smallholder greenhouse operators.",
    },
  ],
};

/**
 * Pure national project economics & impact calculator (EC$ and US$ at 2.70 peg).
 * Illustrative planning benchmarks based on Caribbean smallholder averages:
 * - Backyard Starter Kit: EC$350 capex -> ~EC$1,800/yr household grocery savings & surplus (~300 lbs/yr)
 * - 1,500 sq ft Tropical Greenhouse: EC$22,000 capex -> ~EC$28,000/yr gross high-value crops (~4,200 lbs/yr)
 * - School / Community Demo Garden: EC$4,500 capex -> ~EC$6,000/yr school feeding value (~1,000 lbs/yr)
 * - AI & Extension Facilitation Layer: EC$85/beneficiary/yr (AskFordy Sponsored Voucher + facilitator clinics)
 */
export function calculateNationalProjectImpact({
  backyardKits = 1000,
  greenhouses = 60,
  schoolGardens = 20,
  kitCostXcd = 350,
  greenhouseCostXcd = 22000,
  schoolCostXcd = 4500,
} = {}) {
  const bk = Math.max(0, Math.round(Number(backyardKits) || 0));
  const gh = Math.max(0, Math.round(Number(greenhouses) || 0));
  const sg = Math.max(0, Math.round(Number(schoolGardens) || 0));

  const backyardCapex = bk * Math.max(0, Number(kitCostXcd) || 0);
  const greenhouseCapex = gh * Math.max(0, Number(greenhouseCostXcd) || 0);
  const schoolCapex = sg * Math.max(0, Number(schoolCostXcd) || 0);
  const totalBeneficiaries = bk + gh + sg;
  const aiExtensionCapex = totalBeneficiaries * 85;
  const totalBudgetXcd = backyardCapex + greenhouseCapex + schoolCapex + aiExtensionCapex;
  const totalBudgetUsd = Number((totalBudgetXcd / 2.7).toFixed(0));

  const annualHouseholdSavingsXcd = bk * 1800;
  const annualGreenhouseOutputXcd = gh * 28000;
  const annualSchoolOutputXcd = sg * 6000;
  const totalAnnualFoodValueXcd =
    annualHouseholdSavingsXcd + annualGreenhouseOutputXcd + annualSchoolOutputXcd;
  const totalAnnualProduceLbs = bk * 300 + gh * 4200 + sg * 1000;
  const estimatedDirectJobs = Math.round(gh * 2.2 + bk * 0.15 + sg * 1);
  const paybackMonths =
    totalAnnualFoodValueXcd > 0
      ? Number(((totalBudgetXcd / totalAnnualFoodValueXcd) * 12).toFixed(1))
      : 0;

  return {
    backyardKits: bk,
    greenhouses: gh,
    schoolGardens: sg,
    totalBeneficiaries,
    aiExtensionCapex,
    totalBudgetXcd,
    totalBudgetUsd,
    annualHouseholdSavingsXcd,
    annualGreenhouseOutputXcd,
    annualSchoolOutputXcd,
    totalAnnualFoodValueXcd,
    totalAnnualProduceLbs,
    estimatedDirectJobs,
    paybackMonths,
  };
}
