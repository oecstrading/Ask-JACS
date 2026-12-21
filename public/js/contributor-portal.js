/**
 * AskFordy Verified Contributor & Extension Portal Engine
 * Powers:
 *  - Role verification (`farmer`, `student`, `extension_officer`, `scientist`, `ministry_admin`)
 *  - "Contribute Field Guide / Advisory" Studio (new encyclopedia entries + Regional Field Notes)
 *  - Pending Review Queue (`encyclopediaSubmissions/{subId}`) with 1-click Knowledge Lead / Ministry Admin approval
 *  - Gold/Green "Verified by OECS Extension Lead / Official Research" badge metadata
 *  - APA (7th ed.) & Harvard Academic Citation Generator
 *  - Printable / PDF OECS AI Institute & AskFordy Field Extension Fact Sheet Builder
 *  - Offline IndexedDB caching for verified regional contributions
 */

import { isAuthorizedEncyclopediaAdmin } from "./knowledge-seeder-data.js";

export const CONTRIBUTION_TYPES = [
  { id: "new_entry", label: "New Encyclopedia Field Guide / Pest Alert / Trial", icon: "📘" },
  { id: "regional_field_note", label: "Regional Field Note (Attached to Existing Crop / Livestock Page)", icon: "📍" },
];

export const CONTRIBUTION_CATEGORIES = [
  "Field Guide",
  "Regional Pest Alert",
  "Agronomy Trial / Research Paper",
  "Regional Field Note",
  "Livestock & Veterinary Advisory",
  "Soil & Climate Bulletin",
];

export const SEASONAL_RELEVANCE_OPTIONS = [
  "Year-Round",
  "Dry Season (Jan–May)",
  "Wet / Hurricane Season (Jun–Nov)",
  "Peak Harvest Window",
  "Post-Storm Recovery",
  "Cool Highland Season (Nov–Feb)",
];

export const TERRITORY_PARISH_PRESETS = {
  "Saint Lucia": [
    "Castries",
    "Vieux Fort",
    "Soufrière",
    "Dennery",
    "Micoud",
    "Choiseul",
    "Laborie",
    "Anse La Raye",
    "Canaries",
    "Gros Islet",
    "Island-Wide (All 8 Regions)",
  ],
  Dominica: ["Roseau", "Portsmouth", "Marigot", "La Plaine", "Grand Bay", "Island-Wide"],
  Grenada: ["St. George", "St. Andrew", "St. David", "St. Patrick", "St. John", "Carriacou", "Island-Wide"],
  "St. Vincent & the Grenadines": ["Kingstown", "Georgetown", "Mesopotamia Valley", "Barrouallie", "Island-Wide"],
  "Antigua & Barbuda": ["St. John's", "Bethesda / Christian Valley", "Parham", "Barbuda", "Island-Wide"],
  "St. Kitts & Nevis": ["Basseterre", "Cayon", "Sandy Point", "Charlestown (Nevis)", "Island-Wide"],
  "Wider OECS / CARICOM": ["Regional OECS", "Windward Islands", "Leeward Islands", "CARICOM-Wide"],
};

/**
 * Role verification matrix for the Verified Contributor & Extension Portal.
 * - `ministry_admin` or verified admin emails ("Fordy" / Knowledge Lead):
 *     Full studio access + direct publish + 1-click approve/reject on `encyclopediaSubmissions/{subId}`.
 * - `scientist`:
 *     Studio access to publish/submit peer-reviewed advisories & trials (`pending_review` unless admin).
 * - `extension_officer` & `student`:
 *     Studio access to submit field guides, regional field notes, photos & PDFs into `"pending_review"` queue.
 * - `farmer` / `smallholder_farmer` / `commercial_farmer` / guest:
 *     Read-only access to all Verified Contributions, Citations & PDF Fact Sheets; studio submission restricted.
 */
export function evaluateContributorAccess(user, profile, guestRole = null) {
  const adminCheck = isAuthorizedEncyclopediaAdmin(user, profile);
  const role = String(profile?.role || guestRole || "farmer").trim();

  if (adminCheck.authorized) {
    return {
      canOpenStudio: true,
      canSubmit: true,
      canApprove: true,
      directPublish: true,
      defaultStatus: "approved",
      role,
      roleLabel: "Ministry Admin / Knowledge Lead",
      badge: "Verified Approver · Direct Publish",
      reason: adminCheck.reason,
    };
  }

  if (!user || !user.uid) {
    return {
      canOpenStudio: true, // Allow browsing verified portal & inspecting studio requirements
      canSubmit: false,
      canApprove: false,
      directPublish: false,
      defaultStatus: "pending_review",
      role,
      roleLabel: "Guest Preview",
      badge: "Sign In Required to Submit",
      reason:
        "Sign in with an Extension Officer, Agricultural Scientist, Student, or Ministry Admin account to submit field guides, photos, and PDF bulletins.",
    };
  }

  if (role === "scientist") {
    return {
      canOpenStudio: true,
      canSubmit: true,
      canApprove: false,
      directPublish: false,
      defaultStatus: "pending_review",
      role,
      roleLabel: "Agricultural Scientist / Researcher",
      badge: "Scientist Contributor · Peer Review Queue",
      reason:
        "Your peer-reviewed advisories, trial data, and PDF papers enter the Extension Lead verification queue for official OECS publication.",
    };
  }

  if (role === "extension_officer") {
    return {
      canOpenStudio: true,
      canSubmit: true,
      canApprove: false,
      directPublish: false,
      defaultStatus: "pending_review",
      role,
      roleLabel: "Ministry Extension Officer",
      badge: "Extension Contributor · Pending Review Queue",
      reason:
        "Submissions enter encyclopediaSubmissions (status: pending_review) for 1-click approval by Ministry Admin / Knowledge Lead (Fordy).",
    };
  }

  if (role === "student") {
    return {
      canOpenStudio: true,
      canSubmit: true,
      canApprove: false,
      directPublish: false,
      defaultStatus: "pending_review",
      role,
      roleLabel: "Agricultural Science Student",
      badge: "Student Contributor · Pending Review Queue",
      reason:
        "Student field observations and SALCC/UWI trial notes enter the pending_review queue for mentor & Extension Lead approval.",
    };
  }

  return {
    canOpenStudio: true,
    canSubmit: false,
    canApprove: false,
    directPublish: false,
    defaultStatus: "pending_review",
    role,
    roleLabel: "Farmer Account",
    badge: "Farmer Read-Only · Upgrade Role in Profile",
    reason:
      "Only Extension Officers, Agricultural Scientists, Students, and Ministry Admins can submit encyclopedia publications. Farmers can cite & download all verified PDF fact sheets.",
  };
}

/**
 * Starter peer-reviewed contributions verified by Leandre "Fordy" Rufus & OECS Extension Leads.
 * Pre-loaded offline so farmers & students immediately benefit from regional alerts and field notes.
 */
export const STARTER_VERIFIED_CONTRIBUTIONS = [
  {
    id: "contrib-fordy-sweet-potato-dennery-clay",
    entryType: "verified_contribution",
    contributionType: "regional_field_note",
    targetSpeciesId: "sweet-potato",
    targetSpeciesName: "Sweet Potato",
    title: "High-Ridge Clay Drainage & Weevil Crack-Sealing Protocol for Dennery & Mabouya Valley",
    scientificName: "Ipomoea batatas · Cylas formicarius",
    category: "Regional Field Note",
    domain: "crops",
    territory: "Saint Lucia",
    parish: "Dennery",
    seasonality: "Dry Season (Jan–May)",
    status: "approved",
    authorName: 'Leandre "Fordy" Rufus',
    authorRole: "ministry_admin",
    authorCredentials: "Former Chief Agricultural Extension Officer, Saint Lucia · Knowledge Lead, The OECS AI Institute",
    verifiedBy: 'Leandre "Fordy" Rufus · OECS Extension Lead',
    publishedDate: "2026-11-18",
    photoUrl: "/images/produce/sweet_potato.jpg",
    photoCaption: "Clean, unblemished Caribbean sweet potato roots harvested from 40 cm mulched clay ridges.",
    pdfUrl: "",
    pdfFileName: "",
    summary:
      "Heavy alluvial clay in Saint Lucia's Dennery and Mabouya valleys shrinks and cracks during February–April dry spells, opening direct entry tunnels for adult Sweet Potato Weevils. Building 40 cm high ridges and earthing-up at Weeks 4 & 8 cut weevil cull rates from 38% to under 6% across smallholder demonstration plots.",
    fieldObservations: [
      "Clay soil cracks >5 mm wide appear within 10 rainless days on unmulched flat beds.",
      "Exposing upper tuber shoulders triggers rapid oviposition and bitter terpene spoilage.",
      "Clean apical vine tips (30 cm) dipped cleanly and planted at 45° establish 94%+ stand survival.",
    ],
    recommendedProtocol: [
      "Form firm 40–45 cm contour ridges spaced 95 cm apart incorporating 5 tonnes/acre cured pen manure.",
      "Apply 150 lbs/acre 12-12-17+2MgO basal; side-dress 100 lbs/acre Potassium Sulphate at Week 5 before canopy closure.",
      "Mould up soil firmly over ridges at Weeks 4 and 8 and lay dry grass mulch between rows to stop clay cracking.",
      "Deploy 2–4 Cylas pheromone traps/acre and harvest promptly at 110–120 days; cure 5–7 days in shaded ventilated shed.",
    ],
  },
  {
    id: "contrib-oecs-black-sigatoka-soufriere-alert",
    entryType: "verified_contribution",
    contributionType: "new_entry",
    targetSpeciesId: "banana",
    targetSpeciesName: "Banana",
    title: "Regional Wet-Season Pest Alert: Accelerated Black Sigatoka Ascospore Surge in Windward Valleys",
    scientificName: "Pseudocercospora fijiensis",
    category: "Regional Pest Alert",
    domain: "crops",
    territory: "Saint Lucia",
    parish: "Soufrière",
    seasonality: "Wet / Hurricane Season (Jun–Nov)",
    status: "approved",
    authorName: "Dr. Marissa Charles, PhD",
    authorRole: "scientist",
    authorCredentials: "Plant Pathologist · OECS Regional Plant Health & CARDI Collaborator",
    verifiedBy: 'Leandre "Fordy" Rufus · OECS Extension Lead',
    publishedDate: "2026-11-29",
    photoUrl: "/images/produce/plantains_bananas.jpg",
    photoCaption: "Windward Islands banana canopy protection — maintaining ≥6 functional leaves at bunch shooting.",
    pdfUrl: "",
    pdfFileName: "",
    summary:
      "Sustained nocturnal relative humidity >90% across Soufrière, Roseau, and Dominica's wet valleys accelerates Black Sigatoka streak coalescence by 4–6 days. Immediate weekly surgical de-leafing and strict FRAC mode-of-action rotation are essential to prevent 'mixed-ripe' fruit rejection.",
    fieldObservations: [
      "Youngest Leaf Spotted (YLS) dropped from Leaf 7 to Leaf 4 within 14 days in unpruned shaded mats.",
      "Standing water in blocked hillside drains doubles morning dew duration on lower leaf surfaces.",
    ],
    recommendedProtocol: [
      "Clear all 60 cm contour drains before tropical waves to lower canopy humidity.",
      "Perform weekly surgical de-leafing: excise necrotic tips/margins and lay cut leaves face-down on soil.",
      "Alternate protectant sprays with Ministry-forecasted systemic FRAC groups plus horticultural mineral oil; strictly obey Pre-Harvest Intervals.",
    ],
  },
  {
    id: "contrib-vieuxfort-broiler-heat-coccidiosis",
    entryType: "verified_contribution",
    contributionType: "regional_field_note",
    targetSpeciesId: "broiler-poultry",
    targetSpeciesName: "Broiler Chickens",
    title: "Dry-Season Heat-Index Ventilation & Litter Moisture Control for Vieux Fort Broiler Houses",
    scientificName: "Gallus gallus domesticus · Eimeria spp.",
    category: "Livestock & Veterinary Advisory",
    domain: "livestock",
    territory: "Saint Lucia",
    parish: "Vieux Fort",
    seasonality: "Dry Season (Jan–May)",
    status: "approved",
    authorName: "Dr. Andre Baptiste, DVM",
    authorRole: "scientist",
    authorCredentials: "Veterinary Extension Specialist · Caribbean Poultry & Small Ruminant Health",
    verifiedBy: 'Leandre "Fordy" Rufus · OECS Extension Lead',
    publishedDate: "2026-12-04",
    photoUrl: "/images/produce/broiler_chicken.jpg",
    photoCaption: "Healthy Cobb 500 tropical broilers raised on dry wood-shaving litter at 1.25 sq ft/bird.",
    pdfUrl: "",
    pdfFileName: "",
    summary:
      "Coastal heat peaks in Vieux Fort and southern Saint Lucia cause broilers to splash bell drinkers, creating damp caked litter rings that ignite Eimeria coccidiosis outbreaks at Days 18–26. Raising drinker lip height to back-level and capping stocking at 1.25 sq ft/bird eliminated late-stage mortality in 12 cooperative pens.",
    fieldObservations: [
      "Litter moisture >30% around drinkers correlates directly with bloody caecal droppings at Week 3.",
      "Midday feed withdrawal (11:30 AM–3:00 PM) with cool Vitamin C + electrolyte water prevents heat-stroke collapse.",
    ],
    recommendedProtocol: [
      "Cap tropical stocking density at 1.25 sq ft per mature broiler and keep East–West ridge vents unobstructed.",
      "Adjust drinker height every 4 days to bird back level and fork out wet caked patches daily.",
      "Enforce strict 5–7 day coccidiostat-free finisher withdrawal feed prior to processing and confirm veterinary drug withdrawal rules with Ministry Veterinary Services.",
    ],
  },
];

/**
 * Starter pending submission demonstrating the live `pending_review` queue for Ministry Admins / Fordy.
 */
export const STARTER_PENDING_SUBMISSIONS = [
  {
    id: "sub-salcc-dasheen-mulch-trial-2026",
    entryType: "encyclopedia_submission",
    contributionType: "regional_field_note",
    targetSpeciesId: "dasheen-taro",
    targetSpeciesName: "Dasheen (Taro)",
    title: "SALCC Agronomy Trial: Gliricidia Leaf Mulch vs. Bare Soil on Castries Hillside Dasheen Corm Weight",
    scientificName: "Colocasia esculenta",
    category: "Agronomy Trial / Research Paper",
    domain: "crops",
    territory: "Saint Lucia",
    parish: "Castries",
    seasonality: "Wet / Hurricane Season (Jun–Nov)",
    status: "pending_review",
    authorName: "Kendra Augustin (SALCC Ag-Science)",
    authorRole: "student",
    authorCredentials: "Final-Year Agricultural Science Student · Sir Arthur Lewis Community College (SALCC)",
    submittedAt: "2026-12-12",
    photoUrl: "/images/produce/dasheen_taro.jpg",
    photoCaption: "Trial plot export-grade White Dasheen corms harvested at 8.5 months under gliricidia mulch.",
    pdfUrl: "",
    pdfFileName: "",
    summary:
      "Eight-month randomized smallholder hillside trial comparing 10 cm Gliricidia sepium prunings mulch against bare soil plots on sloped volcanic loam in Castries. Mulched plots increased mean marketable corm weight by 22% (from 1.35 kg to 1.65 kg) while reducing weeding labour by 45% and soil splash-borne Taro Leaf Blight incidence.",
    fieldObservations: [
      "Gliricidia mulch kept top 10 cm soil 3.2°C cooler during dry intervals in July.",
      "Reduced raindrop soil splash cut early Phytophthora colocasiae spotting on lower petioles.",
    ],
    recommendedProtocol: [
      "Lay 8–10 cm freshly lopped Gliricidia branches around dasheen bases at Month 1 and replenish at Month 4.",
      "Keep mulch 5 cm clear of the direct petiole collar to avoid slug harbourage.",
      "Combine with 90×60 cm spacing and split potassium fertilization for export-grade corms.",
    ],
  },
];

/**
 * Generate publication-ready APA (7th ed.), Harvard, and BibTeX citations for ANY
 * Encyclopedia Species Profile, Disease/Pest Diagnostic Profile, or Verified Extension Contribution.
 */
export function buildEntryCitations(entry, canonicalUrl = "https://askfordy.web.app/?view=encyclopedia") {
  const now = new Date();
  const year = entry?.publishedDate
    ? String(entry.publishedDate).slice(0, 4)
    : String(now.getFullYear());
  const accessedIso = now.toISOString().slice(0, 10);
  const accessedHuman = now.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const rawTitle = entry?.title || entry?.commonName || entry?.name || "Caribbean Agricultural Guide";
  const sci = entry?.scientificName ? ` (${entry.scientificName})` : "";
  const fullTitle = `${rawTitle}${sci}`;

  const hasCustomAuthor = Boolean(entry?.authorName);
  const apaAuthor = hasCustomAuthor
    ? formatApaAuthorName(entry.authorName)
    : 'Rufus, L. "Fordy", & The OECS AI Institute';
  const harvardAuthor = hasCustomAuthor
    ? formatApaAuthorName(entry.authorName)
    : 'Rufus, L. "Fordy" and The OECS AI Institute';

  const territoryTag = [entry?.parish, entry?.territory].filter(Boolean).join(", ");
  const regionNote = territoryTag ? ` [${territoryTag}]` : " [OECS & CARICOM]";
  const platformName = "AskFordy · Caribbean & Global Agricultural Encyclopedia";
  const publisher = "The OECS AI Institute, OECS Trading & Investment Company LLC";

  const apa = `${apaAuthor}. (${year}). ${fullTitle}${regionNote}. In ${platformName}. ${publisher}. Retrieved ${accessedHuman}, from ${canonicalUrl}`;
  const harvard = `${harvardAuthor} (${year}) '${fullTitle}'${territoryTag ? ` (${territoryTag})` : ""}, ${platformName}, ${publisher}. Available at: ${canonicalUrl} (Accessed: ${accessedHuman}).`;

  const citeKey = `askfordy_${String(entry?.id || "entry").replace(/[^a-z0-9]/gi, "_")}_${year}`;
  const bibtex = `@misc{${citeKey},
  author = {${hasCustomAuthor ? entry.authorName : 'Leandre "Fordy" Rufus and The OECS AI Institute'}},
  title = {${fullTitle}},
  year = {${year}},
  howpublished = {${platformName}},
  publisher = {${publisher}},
  note = {Accessed ${accessedIso}},
  url = {${canonicalUrl}}
}`;

  return {
    title: fullTitle,
    year,
    accessedHuman,
    canonicalUrl,
    apa,
    harvard,
    bibtex,
  };
}

function formatApaAuthorName(fullName) {
  const clean = String(fullName || "").replace(/\([^)]*\)/g, "").trim();
  if (!clean) return 'Rufus, L. "Fordy"';
  if (clean.toLowerCase().includes("fordy")) return 'Rufus, L. "Fordy"';
  const stripped = clean.replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s+/i, "").replace(/,\s*(PhD|DVM|MSc|BSc).*$/i, "").trim();
  const parts = stripped.split(/\s+/).filter(Boolean);
  if (parts.length < 2) return stripped;
  const last = parts[parts.length - 1];
  const initials = parts
    .slice(0, -1)
    .map((p) => `${p[0].toUpperCase()}.`)
    .join(" ");
  return `${last}, ${initials}`;
}

function escHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/**
 * Build a publication-grade printable / Save-as-PDF Field Extension Fact Sheet
 * formatted with The OECS AI Institute & AskFordy letterhead, Verified Extension Seal,
 * full technical protocol, and APA/Harvard academic citations.
 */
export function buildExtensionFactSheetHtml(entry, country, extra = {}) {
  const canonicalUrl =
    extra.canonicalUrl ||
    `https://askfordy.web.app/?view=encyclopedia&entry=${encodeURIComponent(entry?.id || "")}`;
  const citations = buildEntryCitations(entry, canonicalUrl);
  const territory = entry?.territory || country?.name || "Saint Lucia";
  const parish = entry?.parish ? ` · ${entry.parish}` : "";
  const ministry =
    country?.ministry || "Ministry of Agriculture, Fisheries, Food Security and Rural Development";
  const isVerifiedContrib = entry?.entryType === "verified_contribution" || entry?.status === "approved";

  const title = entry?.title || entry?.commonName || entry?.name || "Caribbean Field Extension Guide";
  const sci = entry?.scientificName || "";
  const authorLine = entry?.authorName
    ? `${entry.authorName}${entry.authorCredentials ? ` — ${entry.authorCredentials}` : ""}`
    : 'Leandre "Fordy" Rufus — Former Chief Agricultural Extension Officer, Saint Lucia · The OECS AI Institute';
  const pubDate = entry?.publishedDate || new Date().toISOString().slice(0, 10);

  // Build flexible body blocks for Species Profile, Disease Diagnostic, OR Verified Extension Contribution
  let bodySections = "";

  if (entry?.overview && entry?.guide) {
    // 5-Tab Species Profile
    const isLive = entry.domain === "livestock";
    bodySections = `
      <div class="kpi-strip">
        <div><span>Production Cycle</span><strong>${escHtml(entry.cycleDuration || "")}</strong></div>
        <div><span>Target Yield</span><strong>${escHtml(entry.expectedYield || "")}</strong></div>
        <div><span>Category</span><strong>${escHtml(entry.seederCategory || entry.subGroup || "")}</strong></div>
      </div>
      <div class="box"><strong>🥗 Nutrition &amp; CARICOM 25-by-25 Impact:</strong> ${escHtml(entry.nutritionImportBillNote || "")}</div>
      <h2>1. Recommended Caribbean ${isLive ? "Breeds & Genetic Lines" : "Varieties & Cultivars"}</h2>
      <ul>${(entry.overview.varieties || []).map((v) => `<li>${escHtml(v)}</li>`).join("")}</ul>
      <p><strong>${isLive ? "Housing & Climate Specs:" : "Climate & Soil Requirements:"}</strong> ${escHtml(entry.overview.climateAndSoil || "")}</p>
      <h2>2. Step-by-Step ${isLive ? "Husbandry & Biosecurity" : "Planting & Agronomy"} Protocol</h2>
      <p><strong>${isLive ? "Stocking Density:" : "Spacing:"}</strong> ${escHtml(entry.guide.spacingOrStocking || "")}</p>
      <p><strong>${isLive ? "Breeding / Stocking:" : "Propagation:"}</strong> ${escHtml(entry.guide.propagationOrBreeding || "")}</p>
      <ul>${[
        ...(entry.guide.landPrepOrHousing || []),
        ...(entry.guide.fertilizationOrFeeding || []),
        ...(entry.guide.waterManagement || []),
        ...(entry.guide.harvestAndPostHarvest || []),
      ]
        .map((step) => `<li>${escHtml(step)}</li>`)
        .join("")}</ul>
      <h2>3. Top Pests, Diseases &amp; Disorders</h2>
      <ul>${(entry.pestsAndDiseases || entry.issues || [])
        .map(
          (i) =>
            `<li><strong>${escHtml(i.name)} (${escHtml(i.category || "")}):</strong> Early: ${escHtml(i.earlySigns || "")} | Advanced: ${escHtml(i.advancedSigns || "")} | <em>Management:</em> ${escHtml(i.management || "")}</li>`
        )
        .join("")}</ul>`;
  } else if (entry?.symptoms || entry?.prevention) {
    // Disease & Pest Diagnostic Profile
    bodySections = `
      <div class="box"><strong>Summary:</strong> ${escHtml(entry.summary || "")}</div>
      <h2>1. Key Field Symptoms &amp; Diagnosis</h2>
      <ul>${(entry.symptoms || []).map((s) => `<li>${escHtml(s)}</li>`).join("")}</ul>
      <p><strong>Quick Field Check:</strong> ${escHtml(entry.fieldDiagnosis || "")}</p>
      <h2>2. Prevention, Biosecurity &amp; Integrated Management</h2>
      <ul>${[...(entry.prevention || []), ...(entry.biologicalIpm || [])]
        .map((p) => `<li>${escHtml(p)}</li>`)
        .join("")}</ul>
      <div class="warn-box"><strong>Approved Chemical / Veterinary Protocol &amp; Withdrawal Notice:</strong> ${escHtml(entry.chemicalVetProtocol || "")}</div>`;
  } else {
    // Verified Regional Contribution / Pest Alert / Trial Document
    bodySections = `
      <div class="box"><strong>Executive Field Summary:</strong> ${escHtml(entry?.summary || "")}</div>
      ${
        entry?.fieldObservations?.length
          ? `<h2>1. Regional Field Observations &amp; Trial Findings</h2>
             <ul>${entry.fieldObservations.map((o) => `<li>${escHtml(o)}</li>`).join("")}</ul>`
          : ""
      }
      ${
        entry?.recommendedProtocol?.length
          ? `<h2>2. Verified Extension Action Protocol</h2>
             <ul>${entry.recommendedProtocol.map((p) => `<li>${escHtml(p)}</li>`).join("")}</ul>`
          : ""
      }
      ${
        entry?.pdfUrl
          ? `<p><strong>Attached Official PDF Bulletin:</strong> <a href="${escHtml(entry.pdfUrl)}">${escHtml(entry.pdfFileName || entry.pdfUrl)}</a></p>`
          : ""
      }`;
  }

  const repoLinks = Array.isArray(extra.repoLinks) ? extra.repoLinks : [];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>OECS AI Institute · AskFordy Extension Fact Sheet — ${escHtml(title)}</title>
  <style>
    * { box-sizing: border-box; }
    body { font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif; color: #162921; margin: 0; padding: 24px; background: #f4f7f2; line-height: 1.55; }
    .sheet { max-width: 840px; margin: 0 auto; background: #ffffff; border: 1px solid #d2dfd4; border-radius: 14px; overflow: hidden; box-shadow: 0 8px 28px rgba(18,72,56,.08); }
    .toolbar { max-width: 840px; margin: 0 auto 14px; display: flex; justify-content: space-between; align-items: center; gap: 10px; flex-wrap: wrap; }
    .toolbar button { padding: 9px 16px; border-radius: 9px; border: 0; background: #124838; color: #fff; font-weight: 700; cursor: pointer; font-size: 13.5px; }
    .header { background: linear-gradient(135deg, #0d3a2d 0%, #124838 62%, #246338 100%); color: #fff; padding: 22px 26px; }
    .eyebrow { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #d7f2a8; }
    .header h1 { margin: 6px 0 4px; font-size: 24px; line-height: 1.25; }
    .header .sci { font-style: italic; opacity: 0.9; font-size: 14px; }
    .verified-seal { display: inline-flex; align-items: center; gap: 8px; margin-top: 12px; padding: 6px 12px; border-radius: 999px; background: linear-gradient(90deg, #f3d26b 0%, #e7f6d5 100%); color: #10382a; font-weight: 700; font-size: 12px; border: 1px solid #d4af37; }
    .meta-bar { display: flex; flex-wrap: wrap; gap: 12px; padding: 12px 26px; background: #eef6ee; border-bottom: 1px solid #d5e3d7; font-size: 12.5px; color: #204234; }
    .content { padding: 22px 26px 26px; }
    h2 { color: #124838; font-size: 16.5px; margin: 18px 0 8px; padding-bottom: 4px; border-bottom: 2px solid #e4efe5; }
    ul { padding-left: 20px; margin: 6px 0 12px; }
    li { margin-bottom: 6px; font-size: 13.5px; }
    p { font-size: 13.5px; margin: 6px 0 10px; }
    .kpi-strip { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-bottom: 14px; }
    .kpi-strip > div { background: #f5f9f3; border: 1px solid #d7e4d8; border-radius: 9px; padding: 10px 12px; }
    .kpi-strip span { display: block; font-size: 11px; text-transform: uppercase; color: #526b5e; font-weight: 700; }
    .kpi-strip strong { font-size: 13.5px; color: #124838; }
    .box { background: #f4f9f1; border-left: 4px solid #5e8f24; padding: 11px 14px; border-radius: 8px; margin: 10px 0 14px; font-size: 13.5px; }
    .warn-box { background: #fff8ea; border-left: 4px solid #c98617; padding: 11px 14px; border-radius: 8px; margin: 12px 0; font-size: 13px; }
    .cite-box { background: #f8faf8; border: 1px solid #d2dfd4; border-radius: 10px; padding: 12px 15px; margin-top: 16px; font-size: 12px; }
    .cite-box p { font-size: 12px; margin: 4px 0 8px; }
    .footer { padding: 14px 26px; background: #f2f6f0; border-top: 1px solid #d7e4d8; font-size: 11.5px; color: #476054; display: flex; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
    @media print {
      body { background: #fff; padding: 0; }
      .toolbar { display: none !important; }
      .sheet { box-shadow: none; border: none; border-radius: 0; }
    }
  </style>
</head>
<body>
  <div class="toolbar">
    <span style="font-size:13px;font-weight:700;color:#124838">📄 Official Field Extension Fact Sheet · Ready for PDF / Print</span>
    <button onclick="window.print()">🖨️ Print / Save as PDF</button>
  </div>
  <article class="sheet">
    <header class="header">
      <div class="eyebrow">❧ The OECS AI Institute · OECS Trading &amp; Investment Company LLC · AskFordy Caribbean Farm OS</div>
      <h1>${escHtml(title)}</h1>
      ${sci ? `<div class="sci">${escHtml(sci)}</div>` : ""}
      <div class="verified-seal">
        🏅 ${isVerifiedContrib ? "Verified by OECS Extension Lead / Official Research" : "AskFordy Verified Caribbean Extension Reference"}
      </div>
    </header>
    <div class="meta-bar">
      <span><strong>Author / Lead:</strong> ${escHtml(authorLine)}</span>
      <span><strong>Territory:</strong> ${escHtml(territory)}${escHtml(parish)}</span>
      ${entry?.seasonality ? `<span><strong>Season:</strong> ${escHtml(entry.seasonality)}</span>` : ""}
      <span><strong>Published:</strong> ${escHtml(pubDate)}</span>
    </div>
    <div class="content">
      ${bodySections}
      ${
        repoLinks.length
          ? `<h2>Verified Regional &amp; Global Repositories</h2>
             <ul>${repoLinks.slice(0, 8).map((r) => `<li><strong>${escHtml(r.authority || r.source)}:</strong> ${escHtml(r.url)}</li>`).join("")}</ul>`
          : ""
      }
      <div class="warn-box">
        <strong>Ministry &amp; Veterinary Verification Notice:</strong> Always confirm locally registered agro-chemicals, veterinary medicines, Pre-Harvest Intervals (PHI), withdrawal periods, and active government subsidy programmes with <strong>${escHtml(ministry)}</strong> or a licensed veterinarian.
      </div>
      <div class="cite-box">
        <strong>📝 Academic &amp; Extension Citations</strong>
        <p><strong>APA (7th ed.):</strong> ${escHtml(citations.apa)}</p>
        <p style="margin-bottom:0"><strong>Harvard:</strong> ${escHtml(citations.harvard)}</p>
      </div>
    </div>
    <footer class="footer">
      <span><strong>AskFordy · Caribbean &amp; Global Agricultural Encyclopedia</strong> · https://askfordy.web.app</span>
      <span>Advancing Caribbean Food Security, Nutrition &amp; CARICOM 25-by-25</span>
    </footer>
  </article>
</body>
</html>`;
}

export function mergeContributions(baseList, remoteList, sourceTag = "firestore") {
  const byId = new Map();
  for (const item of baseList || []) {
    if (item?.id) byId.set(item.id, item);
  }
  for (const item of remoteList || []) {
    if (!item?.id) continue;
    const prev = byId.get(item.id) || {};
    byId.set(item.id, { ...prev, ...item, source: sourceTag });
  }
  return Array.from(byId.values()).sort((a, b) =>
    String(b.publishedDate || b.submittedAt || "").localeCompare(
      String(a.publishedDate || a.submittedAt || "")
    )
  );
}

// ============================================================
// INDEXEDDB OFFLINE CACHE FOR VERIFIED REGIONAL CONTRIBUTIONS
// ============================================================

const CONTRIB_IDB_NAME = "askfordy-contributor-portal-v1";
const CONTRIB_IDB_STORE = "contributions";

function openContribIdb() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      resolve(null);
      return;
    }
    const req = indexedDB.open(CONTRIB_IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(CONTRIB_IDB_STORE)) {
        db.createObjectStore(CONTRIB_IDB_STORE, { keyPath: "id" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function writeContributionsCache(items) {
  const db = await openContribIdb();
  if (!db) return false;
  return new Promise((resolve, reject) => {
    const tx = db.transaction(CONTRIB_IDB_STORE, "readwrite");
    const store = tx.objectStore(CONTRIB_IDB_STORE);
    for (const item of items || []) {
      if (item && item.id) store.put({ ...item, cachedAt: Date.now() });
    }
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => reject(tx.error);
  });
}

export async function readContributionsCache() {
  const db = await openContribIdb();
  if (!db) return [];
  return new Promise((resolve, reject) => {
    const tx = db.transaction(CONTRIB_IDB_STORE, "readonly");
    const req = tx.objectStore(CONTRIB_IDB_STORE).getAll();
    req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
    req.onerror = () => reject(req.error);
  });
}
