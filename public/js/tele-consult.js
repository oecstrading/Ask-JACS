/**
 * AskFordy · Live Tele-Agronomy & Tele-Vet Consultation Room Engine
 *
 * Powers the interactive telemedicine-style field exam room for plants,
 * livestock/poultry, soil/water, and pests/general farm issues:
 * - 4 Subject Modes with smart camera framing guides & 4-slot multi-angle trays
 * - Guided 3-vital tap-to-answer clinical triage intake tailored to each mode
 * - Structured telemedicine prompt builder for Gemini Multimodal Vision
 * - Rich offline/guest clinical triage engine & printable clinical report generator
 */

import { buildOfflineVisionDiagnosis } from "./precision-ag.js";

export const MAX_TELE_CONSULT_PHOTOS = 4;
export const FREE_MONTHLY_TELE_CONSULT_LIMIT = 2;

export function getCaribbeanMonthKey(now = new Date()) {
  try {
    const formatted = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/St_Lucia",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(now);
    return formatted.slice(0, 7);
  } catch {
    return now.toISOString().slice(0, 7);
  }
}

export function evaluateClientTeleConsultQuota(
  plan = "free",
  monthlyUsage = null,
  activeCaseId = null,
  now = new Date()
) {
  const monthKey = getCaribbeanMonthKey(now);
  const isUnlimited = plan === "pro" || plan === "sponsored";
  const sameMonth = !monthlyUsage?.month || monthlyUsage.month === monthKey;
  const usedThisMonth = sameMonth
    ? Math.max(0, Math.floor(Number(monthlyUsage?.teleConsultCount || 0)))
    : 0;
  const activeCaseIds =
    sameMonth && Array.isArray(monthlyUsage?.activeCaseIds)
      ? monthlyUsage.activeCaseIds.filter(Boolean)
      : [];
  const isActiveFollowUp = Boolean(activeCaseId && activeCaseIds.includes(activeCaseId));

  if (isUnlimited) {
    return {
      allowed: true,
      isUnlimited: true,
      isFollowUp: isActiveFollowUp,
      monthKey,
      usedThisMonth,
      remainingThisMonth: null,
      monthlyLimit: null,
      badgeLabel: plan === "sponsored" ? "🏛️ Sponsored Unlimited" : "⭐ Pro Unlimited",
      badgeTone: "pro",
    };
  }

  const remaining = Math.max(0, FREE_MONTHLY_TELE_CONSULT_LIMIT - usedThisMonth);
  const allowed = isActiveFollowUp || usedThisMonth < FREE_MONTHLY_TELE_CONSULT_LIMIT;
  return {
    allowed,
    code: allowed ? null : "QUOTA_EXCEEDED",
    isUnlimited: false,
    isFollowUp: isActiveFollowUp,
    monthKey,
    usedThisMonth,
    remainingThisMonth: remaining,
    monthlyLimit: FREE_MONTHLY_TELE_CONSULT_LIMIT,
    badgeLabel: `Free Plan: ${remaining} of ${FREE_MONTHLY_TELE_CONSULT_LIMIT} Visual Exams Remaining This Month`,
    badgeTone: remaining === 0 ? "exhausted" : remaining === 1 ? "warn" : "free",
  };
}

export const PRO_UPGRADE_TRIGGERS = {
  tele_quota: {
    kicker: "Monthly Free Visual Exam Limit Reached (2 of 2 Used)",
    title: "Unlock Unlimited AI Crop & Livestock Camera Diagnostics",
    body: "You have used both of your free AI visual Tele-Consultations this month (follow-ups inside your 2 active cases remain free!). Upgrade to AskFordy Pro or redeem a Ministry/Co-op voucher for unlimited multi-angle photo exams all season.",
  },
  specialist_escalation: {
    kicker: "Pro & Ministry-Sponsored Specialist Feature",
    title: "Escalate Cases Directly to Your Local Extension Officer or Vet",
    body: "Generate verified one-tap WhatsApp, Email, and shareable clinical case packets for District Agricultural Extension Officers and Veterinarians with AskFordy Pro or a Ministry/Co-op Sponsorship Voucher.",
  },
  clinical_print: {
    kicker: "Pro & Ministry-Sponsored Clinical Record Feature",
    title: "Export Official Printable Field Prescription PDFs",
    body: "Download & print official OECS AI Institute Field Prescriptions (with photos, biosecurity steps, PPE & withdrawal periods) for farm compliance, export audits, or loan documentation.",
  },
};

export const TELE_CONSULT_SUBJECTS = [
  {
    id: "crop",
    label: "Crop / Leaf / Root",
    shortLabel: "Crop / Leaf",
    icon: "🌿",
    roleTitle: "Live Tele-Agronomy Plant Exam",
    sampleVoicePrompt:
      "Fordy, look at these yellow spots on my dasheen leaves—started after Tuesday's rain.",
    angleSlots: [
      {
        index: 0,
        key: "lesion_closeup",
        label: "1. Close-Up Lesion",
        shortLabel: "Close-Up",
        framingGuide: "Hold 15–20 cm from the leaf spot, streak, stem ooze, or root lesion in bright indirect light.",
        reticleHint: "Center the clearest lesion or discoloration inside the frame",
      },
      {
        index: 1,
        key: "whole_plant",
        label: "2. Whole Plant",
        shortLabel: "Whole Plant",
        framingGuide: "Step back 1–2 metres to show overall plant canopy, wilt pattern, and neighboring mats/rows.",
        reticleHint: "Capture full plant posture from base to crown",
      },
      {
        index: 2,
        key: "leaf_underside",
        label: "3. Leaf Underside",
        shortLabel: "Underside",
        framingGuide: "Tilt an affected leaf up to show undersides for spores, downy mildew, whiteflies, aphids, or mites.",
        reticleHint: "Show underside veins and any powder, webbing, or insects",
      },
      {
        index: 3,
        key: "soil_base",
        label: "4. Stem Base & Soil",
        shortLabel: "Soil Base",
        framingGuide: "Angle down at the collar/crown, mulch, ridge cracks, or standing water around the root zone.",
        reticleHint: "Show collar rot, soil cracking, or drainage pooling",
      },
    ],
    triageQuestions: [
      {
        id: "duration",
        label: "1. Duration of symptoms",
        icon: "⏱️",
        options: [
          "24–48 hrs (Sudden)",
          "3–7 days",
          "1–2+ weeks",
          "Since transplanting",
        ],
      },
      {
        id: "recent_weather_input",
        label: "2. Recent rain / fertilizer / spray",
        icon: "🌧️",
        options: [
          "Heavy rain / wet soil",
          "Dry spell / heat wave",
          "Recent NPK / spray",
          "Normal weather / none",
        ],
      },
      {
        id: "spread_pattern",
        label: "3. Spread pattern in plot",
        icon: "🗺️",
        options: [
          "Single plant / spot",
          "Low wet patch",
          "Spreading across rows",
          "New top leaves first",
        ],
      },
    ],
  },
  {
    id: "livestock",
    label: "Livestock / Poultry",
    shortLabel: "Livestock / Vet",
    icon: "🐄",
    roleTitle: "Live Tele-Vet Flock & Herd Exam",
    sampleVoicePrompt:
      "Fordy, my 3-week-old broilers are huddling with ruffled feathers and reddish droppings in the damp corner.",
    angleSlots: [
      {
        index: 0,
        key: "symptom_closeup",
        label: "1. Eye / Comb / Lesion",
        shortLabel: "Close-Up",
        framingGuide: "Hold steady 20–30 cm from eye/nostril discharge, comb scabs, inner eyelid (FAMACHA), udder, or hoof lesion.",
        reticleHint: "Use flashlight in dim pens; keep head, eye, or lesion sharp",
      },
      {
        index: 1,
        key: "posture_flock",
        label: "2. Animal Posture / Flock",
        shortLabel: "Posture / Flock",
        framingGuide: "Capture whole animal stance, huddling, panting, limping, or spacing across the pen/paddock.",
        reticleHint: "Frame full body posture and pen stocking density",
      },
      {
        index: 2,
        key: "droppings_litter",
        label: "3. Droppings / Litter / Milk",
        shortLabel: "Droppings / Litter",
        framingGuide: "Show fresh droppings (blood, mucus, watery diarrhoea), wet litter crust, or abnormal milk clots.",
        reticleHint: "Capture droppings color and litter moisture clearly",
      },
      {
        index: 3,
        key: "housing_feed",
        label: "4. Pen, Water & Feed",
        shortLabel: "Pen & Water",
        framingGuide: "Show drinkers, feeders, ventilation curtains, bedding, or pasture grass height.",
        reticleHint: "Show drinker height, airflow, and hygiene conditions",
      },
    ],
    triageQuestions: [
      {
        id: "appetite_water",
        label: "1. Appetite & water intake",
        icon: "💧",
        options: [
          "Off feed & water",
          "Panting / high water intake",
          "Reduced appetite",
          "Eating & drinking normally",
        ],
      },
      {
        id: "age_group",
        label: "2. Age & flock / herd size",
        icon: "🐣",
        options: [
          "Young / chicks (<4 wk)",
          "Grower / finisher batch",
          "Adult / layers / dairy",
          "Multiple ages affected",
        ],
      },
      {
        id: "vaccination_status",
        label: "3. Vaccination & deworming status",
        icon: "💉",
        options: [
          "Up to date",
          "Overdue / partial",
          "Unvaccinated / unknown",
          "Recent antibiotic / med",
        ],
      },
    ],
  },
  {
    id: "soil",
    label: "Soil / Water",
    shortLabel: "Soil / Water",
    icon: "🪨",
    roleTitle: "Live Soil Health & Irrigation Exam",
    sampleVoicePrompt:
      "Fordy, this heavy clay hillside cracks when dry and pools water after heavy showers—how should I prep ridges?",
    angleSlots: [
      {
        index: 0,
        key: "soil_surface",
        label: "1. Surface & Tilth",
        shortLabel: "Surface",
        framingGuide: "Point down at soil crusting, cracking, white salt deposits, algae, or mulch cover.",
        reticleHint: "Include your hand or a machete handle for scale",
      },
      {
        index: 1,
        key: "soil_profile",
        label: "2. 15 cm Clod / Profile",
        shortLabel: "15 cm Profile",
        framingGuide: "Hold a handful of moist dug soil (15 cm deep) to show color, clay ribboning, roots, or earthworms.",
        reticleHint: "Show soil texture, compaction layer, and root color",
      },
      {
        index: 2,
        key: "drainage_water",
        label: "3. Drainage / Water Source",
        shortLabel: "Drainage",
        framingGuide: "Capture contour drains, ponding, erosion gullies, drip lines, or rainwater tank/river intake.",
        reticleHint: "Show slope direction and water runoff path",
      },
      {
        index: 3,
        key: "indicator_plants",
        label: "4. Indicator Crops / Weeds",
        shortLabel: "Nearby Plants",
        framingGuide: "Capture crop yellowing, stunting, or indicator weeds growing on this exact bed.",
        reticleHint: "Frame both soil bed and plant response together",
      },
    ],
    triageQuestions: [
      {
        id: "soil_texture_drainage",
        label: "1. Soil drainage & texture",
        icon: "🧱",
        options: [
          "Heavy sticky clay / pooling",
          "Sandy / dries very fast",
          "Compacted / crusted top",
          "Steep slope / erosion",
        ],
      },
      {
        id: "soil_amendments",
        label: "2. Recent lime, compost or NPK",
        icon: "🧪",
        options: [
          "No lime / untested pH",
          "Recent lime or compost",
          "Heavy synthetic NPK",
          "Sour / waterlogged smell",
        ],
      },
      {
        id: "water_source",
        label: "3. Irrigation & water source",
        icon: "🚰",
        options: [
          "Rainfed only",
          "River / spring gravity",
          "Rainwater tank / drip",
          "Municipal / well water",
        ],
      },
    ],
  },
  {
    id: "pest",
    label: "Pest / Insect / General Issue",
    shortLabel: "Pest / Issue",
    icon: "🪲",
    roleTitle: "Live Pest, Insect & Farm Issue Exam",
    sampleVoicePrompt:
      "Fordy, small caterpillars are chewing holes right through my cabbage hearts and leaving green frass.",
    angleSlots: [
      {
        index: 0,
        key: "pest_closeup",
        label: "1. Close-Up Pest / Fault",
        shortLabel: "Close-Up",
        framingGuide: "Zoom carefully onto the insect, larvae, eggs, weevil tunnel, or damaged irrigation/greenhouse part.",
        reticleHint: "Hold steady 10–15 cm away; use flashlight for shade",
      },
      {
        index: 1,
        key: "damage_pattern",
        label: "2. Feeding / Damage Sign",
        shortLabel: "Damage Sign",
        framingGuide: "Show chewing holes, leaf mines, sap-sucking curl, frass droppings, or cracked tubing/fittings.",
        reticleHint: "Highlight fresh damage vs. older healed tissue",
      },
      {
        index: 2,
        key: "host_overview",
        label: "3. Host Plant / Structure",
        shortLabel: "Host / Setup",
        framingGuide: "Step back to show the full plant, greenhouse vent/screen, or sprayer/drip manifold.",
        reticleHint: "Show entry points or overall crop canopy",
      },
      {
        index: 3,
        key: "plot_border",
        label: "4. Plot Border & Weeds",
        shortLabel: "Border / Weeds",
        framingGuide: "Show nearby volunteer crops, border weeds, ant trails, or storage shed hygiene.",
        reticleHint: "Capture surrounding pest habitat or shelter",
      },
    ],
    triageQuestions: [
      {
        id: "pest_visibility",
        label: "1. What is visible in the field?",
        icon: "🔍",
        options: [
          "Active insects / larvae seen",
          "Chewing holes / webs / frass",
          "Damage appears overnight",
          "Equipment / greenhouse fault",
        ],
      },
      {
        id: "outbreak_severity",
        label: "2. Severity across plot / unit",
        icon: "📊",
        options: [
          "Early (<10% affected)",
          "Moderate (10–40%)",
          "Heavy outbreak (>40%)",
          "Post-harvest / storage",
        ],
      },
      {
        id: "recent_control",
        label: "3. Controls already tried",
        icon: "🛡️",
        options: [
          "None yet",
          "Neem / Bt / insecticidal soap",
          "Synthetic pesticide spray",
          "Traps / hand-picking / netting",
        ],
      },
    ],
  },
];

export function getTeleConsultSubject(modeId = "crop") {
  return (
    TELE_CONSULT_SUBJECTS.find((s) => s.id === modeId) ||
    TELE_CONSULT_SUBJECTS[0]
  );
}

export function inferSubjectModeFromContext({ domain = "", category = "", text = "" } = {}) {
  const combined = `${domain} ${category} ${text}`.toLowerCase();
  if (
    domain === "livestock" ||
    /livestock|poultry|broiler|layer|cattle|dairy|sheep|goat|pig|swine|rabbit|bee|mastitis|coccid|newcastle|haemonchus|fowl pox|foot.?and.?mouth/i.test(
      combined
    )
  ) {
    return "livestock";
  }
  if (/soil|drainage|water|irrigation|compaction|ph|salinity|clay|erosion/i.test(combined)) {
    return "soil";
  }
  if (/pest|insect|weevil|moth|aphid|whitefly|mite|worm|borer|caterpillar|equipment|greenhouse/i.test(combined)) {
    return "pest";
  }
  return "crop";
}

export function countAnsweredVitals(subjectMode, triageAnswers = {}) {
  const subject = getTeleConsultSubject(subjectMode);
  const total = subject.triageQuestions.length;
  const answered = subject.triageQuestions.filter((q) => Boolean(triageAnswers?.[q.id])).length;
  return { answered, total };
}

export function formatVitalsSummaryLines(subjectMode, triageAnswers = {}) {
  const subject = getTeleConsultSubject(subjectMode);
  return subject.triageQuestions
    .map((q) => {
      const val = triageAnswers?.[q.id];
      return val ? `${q.label}: ${val}` : null;
    })
    .filter(Boolean);
}

export function buildTeleConsultClinicalPrompt({
  subjectMode = "crop",
  triageAnswers = {},
  transcript = "",
  contextLabel = "",
  photos = [],
  territoryName = "Saint Lucia",
  roleLabel = "Farmer",
} = {}) {
  const subject = getTeleConsultSubject(subjectMode);
  const vitalsLines = formatVitalsSummaryLines(subjectMode, triageAnswers);
  const photoLabels = (photos || [])
    .filter(Boolean)
    .map((p, idx) => `#${idx + 1} ${p.angleLabel || `Angle ${idx + 1}`}`);

  const lines = [
    `LIVE TELE-CONSULTATION (${subject.roleTitle} · ${territoryName} · ${roleLabel})`,
  ];
  if (contextLabel) {
    lines.push(`Linked Encyclopedia Focus: ${contextLabel}`);
  }
  if (photoLabels.length) {
    lines.push(`Attached Visual Exam Angles (${photoLabels.length}/${MAX_TELE_CONSULT_PHOTOS}): ${photoLabels.join(" | ")}`);
  }
  if (vitalsLines.length) {
    lines.push(`Clinical Triage Vitals: ${vitalsLines.join(" • ")}`);
  }
  const spoken = String(transcript || "").trim();
  lines.push(
    spoken
      ? `Farmer Field Observation: "${spoken}"`
      : `Farmer Field Observation: Please examine the captured ${subject.label.toLowerCase()} views and vitals, provide Top 3 differential diagnoses, confidence notes, immediate biosecurity/containment steps, and practical treatment options.`
  );
  return lines.join("\n");
}

/**
 * Offline / Guest Preview Tele-Agronomy & Tele-Vet Clinical Engine
 * Enriches visual triage with Subject Mode, multi-angle coverage, and guided triage vitals.
 */
export function buildOfflineTeleConsultDiagnosis({
  subjectMode = "crop",
  triageAnswers = {},
  transcript = "",
  contextLabel = "",
  photos = [],
  country = { name: "Saint Lucia", ministry: "Ministry of Agriculture" },
  encyclopediaEntries = [],
  clarifyingResponse = "",
  isSevenDayFollowUp = false,
} = {}) {
  const subject = getTeleConsultSubject(subjectMode);
  const vitalsLines = formatVitalsSummaryLines(subjectMode, triageAnswers);
  const combinedQuery = [
    transcript,
    contextLabel,
    subject.label,
    ...vitalsLines,
  ]
    .filter(Boolean)
    .join(" ");

  const photoCount = (photos || []).filter(Boolean).length;

  // Special-case Soil / Water Mode for ultra-practical Caribbean soil & irrigation advice
  if (subjectMode === "soil" && !/sigatoka|moko|blight|weevil|coccid|mastitis|newcastle/i.test(combinedQuery)) {
    const isClay = /clay|pooling|waterlogged|sour/i.test(combinedQuery);
    const isDry = /sandy|dries|dry/i.test(combinedQuery);
    const topDiagnoses = [
      {
        rank: 1,
        condition: isClay
          ? "Poor Internal Drainage & Root-Zone Anaerobiosis (Heavy Clay)"
          : isDry
            ? "Low Water-Holding Capacity & Rapid Moisture Stress"
            : "Soil Compaction, pH Imbalance & Organic Matter Deficit",
        scientificName: isClay
          ? "Tropical Clay Waterlogging / Phytophthora Risk"
          : "Soil Structure & Fertility Constraint",
        confidence: "High Clinical Match (From Vitals & Field Views)",
        keyVisualSigns: isClay
          ? "Surface crusting, standing water in furrows, dark mottled subsoil, or sour root odour."
          : "Rapid bed drying, shallow root spread, or uneven crop vigor.",
        matchedEntryId: "taro-leaf-blight",
        biosecurityAction:
          "Cut 45–60 cm contour interceptor drains immediately before planting or fertilizing.",
      },
      {
        rank: 2,
        condition: "Acidic Tropical Subsoil (pH < 5.5) Locking Out Phosphorus & Calcium",
        scientificName: "Al³⁺ Toxicity / Calcium Transport Limitation",
        confidence: "Moderate Differential",
        keyVisualSigns: "Stunted root tips, purple leaf undersides, or blossom-end rot on fruiting vegetables.",
        matchedEntryId: "blossom-end-rot",
        biosecurityAction: `Submit a composite 0–15 cm soil sample to ${country.ministry} lab before liming.`,
      },
      {
        rank: 3,
        condition: "Fertilizer Salt Buildup or Uneven Drip Emitter Distribution",
        scientificName: "Electrical Conductivity (EC) / Moisture Imbalance",
        confidence: "Rule-Out Differential",
        keyVisualSigns: "White surface crusting near drip lines or scorched leaf margins.",
        matchedEntryId: null,
        biosecurityAction: "Flush drip lines weekly and split NPK applications with well-cured compost.",
      },
    ];

    const immediateBiosecurity = [
      isClay
        ? "Build 30–40 cm raised cambered beds / high ridges along the contour and clear outlet drains before the next rain shower."
        : "Apply 5–8 cm dry grass or coconut-husk mulch to cut soil evaporation by up to 40% and prevent surface crusting.",
      "Incorporate 4–6 tonnes/acre of fully composted pen manure or cocoa-pod compost to restore crumb structure and beneficial microbes.",
      `Request a soil pH & EC test through ${country.ministry} / CARDI extension before applying agricultural limestone (typical rate 1–2 t/acre when pH < 5.5).`,
    ];

    const replyText = [
      `🩺 AskFordy ${subject.roleTitle} (${country.name})`,
      `Exam Coverage: ${photoCount} angle photo${photoCount === 1 ? "" : "s"} · ${vitalsLines.length}/${subject.triageQuestions.length} clinical vitals recorded`,
      vitalsLines.length ? `Vitals: ${vitalsLines.join(" | ")}` : "",
      ``,
      `1. Top 3 Clinical Assessments`,
      ...topDiagnoses.map(
        (d) => `• #${d.rank} ${d.condition} (${d.scientificName}) — ${d.confidence}. Look for: ${d.keyVisualSigns}`
      ),
      ``,
      `2. Immediate Soil & Water Action Plan`,
      ...immediateBiosecurity.map((b) => `• ${b}`),
      ``,
      `3. Follow-Up Monitoring`,
      `• Re-check soil moisture at 10 cm depth after 48 hours and log lime/compost inputs in your AskFordy Farm Ledger. Sign in for live multi-image Gemini Multimodal Vision analysis.`,
    ]
      .filter(Boolean)
      .join("\n");

    const soilDiag = {
      topDiagnoses,
      immediateBiosecurity,
      matchedEncyclopediaId: topDiagnoses[0].matchedEntryId,
      matchedEncyclopediaName: topDiagnoses[0].condition,
      confidenceSummary: `Tele-Agronomy Soil/Water intake completed (${photoCount} angle${photoCount === 1 ? "" : "s"}, ${vitalsLines.length} vitals). Sign in for live Gemini Vision analysis.`,
      replyText,
    };
    soilDiag.fieldPrescription = buildFieldPrescriptionPlan({
      subjectMode,
      triageAnswers,
      transcript,
      contextLabel,
      photos,
      visionDiagnosis: soilDiag,
      country,
      clarifyingResponse,
      isSevenDayFollowUp,
    });
    return soilDiag;
  }

  // Filter candidate Encyclopedia entries by subject domain first when appropriate
  const domainFiltered = (encyclopediaEntries || []).filter((e) => {
    if (!e || e.source === "field_note") return false;
    if (subjectMode === "livestock") return e.domain === "livestock";
    if (subjectMode === "crop") return e.domain === "crops";
    return true;
  });
  const pool = domainFiltered.length >= 3 ? domainFiltered : encyclopediaEntries;

  const base = buildOfflineVisionDiagnosis(
    `${combinedQuery} ${clarifyingResponse || ""}`,
    `${contextLabel} ${(photos || []).map((p) => p?.angleLabel || "").join(" ")}`,
    country,
    pool
  );

  const vitalTips = [];
  if (/heavy rain|wet soil/i.test(combinedQuery)) {
    vitalTips.push("Wet-weather trigger noted: stop working wet foliage, open drainage channels, and protect against fungal/oomycete spore splash.");
  }
  if (/dry spell|heat wave|panting/i.test(combinedQuery)) {
    vitalTips.push("Heat/dry-spell stress noted: increase cool clean water + electrolytes (livestock) or mulch & seal soil cracks (crops) immediately.");
  }
  if (/recent antibiotic|recent med/i.test(combinedQuery)) {
    vitalTips.push("Recent medication noted: verify strict drug withdrawal dates in the AskFordy Field Calculator before selling meat, eggs, or milk.");
  }
  if (/off feed|unvaccinated/i.test(combinedQuery)) {
    vitalTips.push("High clinical priority: isolate sick animals into a separate sick pen immediately and alert your District Veterinary Officer.");
  }
  if (clarifyingResponse) {
    vitalTips.push(`Clarification incorporated ("${clarifyingResponse}"): differential ranking & field prescription narrowed accordingly.`);
  }
  if (isSevenDayFollowUp) {
    vitalTips.push("7-Day Follow-Up Progress Check logged: compare new tissue growth / flock vigor against Day 1 before ending isolation or withdrawal.");
  }

  const enrichedBiosecurity = [
    ...vitalTips,
    ...(base.immediateBiosecurity || []),
  ].slice(0, 4);

  const enrichedReply = [
    `🩺 AskFordy ${subject.roleTitle} (${country.name})`,
    `Exam Coverage: ${photoCount} angle photo${photoCount === 1 ? "" : "s"} · ${vitalsLines.length}/${subject.triageQuestions.length} clinical vitals recorded`,
    vitalsLines.length ? `Clinical Vitals: ${vitalsLines.join(" | ")}` : "",
    clarifyingResponse ? `Clarifying Answer: "${clarifyingResponse}"` : "",
    ``,
    base.replyText,
    vitalTips.length ? `\n4. Vital-Specific Clinical Adjustments\n${vitalTips.map((t) => `• ${t}`).join("\n")}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const result = {
    ...base,
    immediateBiosecurity: enrichedBiosecurity,
    confidenceSummary: `${subject.roleTitle} complete (${photoCount} angle${photoCount === 1 ? "" : "s"}, ${vitalsLines.length}/${subject.triageQuestions.length} vitals). Sign in for live multi-angle Gemini Multimodal Vision.`,
    replyText: enrichedReply,
  };
  result.fieldPrescription = buildFieldPrescriptionPlan({
    subjectMode,
    triageAnswers,
    transcript,
    contextLabel,
    photos,
    visionDiagnosis: result,
    country,
    clarifyingResponse,
    isSevenDayFollowUp,
  });
  return result;
}

export const SEVERITY_TRIAGE_META = {
  routine: {
    level: "routine",
    label: "Routine Management",
    icon: "🟢",
    color: "#124838",
    description: "Manageable with standard cultural & IPM practices; monitor over 7 days.",
  },
  urgent: {
    level: "urgent",
    label: "Urgent Action Needed",
    icon: "🟠",
    color: "#b45309",
    description: "Act within 24–48 hours to isolate spread and protect plot yield or flock health.",
  },
  critical: {
    level: "critical",
    label: "Critical Biosecurity / Reportable Disease Alert",
    icon: "🚨",
    color: "#b91c1c",
    description: "Stop off-farm movement immediately and report to Ministry of Agriculture / Veterinary Services.",
  },
};

export const TELE_CASE_STATUSES = [
  { id: "monitoring", label: "Monitoring", icon: "👁️" },
  { id: "resolved", label: "Resolved", icon: "✅" },
  { id: "escalated", label: "Escalated", icon: "👨‍⚕️" },
];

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

export function buildFieldPrescriptionPlan({
  subjectMode = "crop",
  triageAnswers = {},
  transcript = "",
  contextLabel = "",
  photos = [],
  visionDiagnosis = null,
  country = { name: "Saint Lucia", ministry: "Ministry of Agriculture" },
  clarifyingResponse = "",
  isSevenDayFollowUp = false,
} = {}) {
  const validPhotos = (photos || []).filter(Boolean);
  const top3 = visionDiagnosis?.topDiagnoses || [];
  const primary = top3[0] || {
    rank: 1,
    condition: contextLabel || "Localized Field Stress / Condition",
    scientificName: "Confirm in field",
    confidence: "Moderate Likelihood",
    matchedEntryId: null,
  };
  const combined = [
    transcript,
    contextLabel,
    clarifyingResponse,
    primary.condition,
    primary.scientificName,
    ...Object.values(triageAnswers || {}),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const isReportable =
    Boolean(primary.matchedEntryId && REPORTABLE_CRITICAL_IDS.has(primary.matchedEntryId)) ||
    /newcastle|african swine fever|\basf\b|foot.?and.?mouth|\bfmd\b|\bmoko\b|citrus greening|\bhlb\b|frosty pod|reportable|notifiable/i.test(
      combined
    );

  const isUrgent =
    !isReportable &&
    (Boolean(primary.matchedEntryId && URGENT_DISEASE_IDS.has(primary.matchedEntryId)) ||
      /off feed|bloody|heavy outbreak|urgent|wilt|blight|mastitis|coccid|sigatoka|black pod/i.test(
        combined
      ));

  const severityLevel = isReportable ? "critical" : isUrgent ? "urgent" : "routine";
  const sevMeta = SEVERITY_TRIAGE_META[severityLevel];
  const isLivestock =
    subjectMode === "livestock" ||
    /broiler|layer|poultry|chicken|cattle|dairy|goat|sheep|pig|swine|rabbit|mastitis|coccid|newcastle|haemonchus/i.test(
      combined
    );

  const retakeSuggested = validPhotos.length === 0;
  const angleList = validPhotos.map((p) => p.angleLabel).join(", ");
  const visualObservation =
    validPhotos.length > 0
      ? `Fordy inspected ${validPhotos.length} angle${validPhotos.length === 1 ? "" : "s"} (${angleList}) alongside your ${country.name} vitals. Observed cues align with ${primary.condition} (${primary.scientificName || "field verification recommended"})${isSevenDayFollowUp ? " — 7-day progress comparison recorded." : "."}`
      : `No close-up photo was attached yet — Fordy evaluated your voice note & triage vitals. For higher precision, please snap a crisp daylight close-up (${isLivestock ? "eye/comb/droppings & flock stance" : "leaf spot, leaf underside & stem base"}).`;

  const clarifyingQuestions = clarifyingResponse
    ? [
        isLivestock
          ? "After 48 hours of isolation and supportive hydration, has flock/herd feed & water intake started climbing back to normal?"
          : "After pruning and improving drainage, are newly emerging leaves/shoots staying completely clean over the next 7 days?",
      ]
    : isLivestock
      ? [
          "Have you seen sudden deaths, gasping, twisted necks, or blood/mucus in fresh droppings over the past 24 hours?",
          "Were any new birds/animals introduced, or any antibiotics/coccidiostats/dewormers given in the last 14 days?",
        ]
      : subjectMode === "soil"
        ? [
            "Does rainwater stay pooled in the furrows more than 4 hours after heavy showers, and when was lime or compost last applied?",
            "When you dig 15 cm down, are crop roots crisp white or dark, soft, and sour-smelling?",
          ]
        : [
            "Checking the underside of freshly spotted leaves or slicing a stem/tuber, do you see powdery spores, bacterial ooze, or insect larvae/tunnels?",
            "Did symptoms start in the wettest low spot of the plot or immediately after heavy rain, NPK fertilization, or spraying?",
          ];

  const biosecurityProtocol = isReportable
    ? [
        "STOP ALL OFF-FARM MOVEMENT IMMEDIATELY: Do not sell, lend, or transport suspect plants, animals, eggs, milk, crates, or soil.",
        `REPORT TODAY: Notify ${country.ministry} (Veterinary Services or Plant Quarantine) immediately for official sampling.`,
        "Set up a 10% household bleach / registered disinfectant footbath and tool dip at the entrance; tend healthy plots/pens FIRST.",
        "Hold isolated stock or uprooted material securely on-site for official inspection — never dump in streams or bush.",
      ]
    : (visionDiagnosis?.immediateBiosecurity?.length
        ? visionDiagnosis.immediateBiosecurity
        : [
            "Isolate symptomatic plants or separate sick animals into a dedicated recovery pen before working healthy units.",
            "Sanitize cutlasses, pruning shears, boots, and drinkers in 10% household bleach between rows or pens.",
            `Verify locally approved inputs and quarantine advice with ${country.ministry}.`,
          ]);

  const treatmentProtocol = isLivestock
    ? {
        cultural: [
          "Move symptomatic animals into a dry, shaded, well-ventilated isolation pen with fresh dry litter and cool clean drinking water.",
          "Open curtains/vents to relieve tropical heat stress, scrub drinkers twice daily, and clean wet caked bedding immediately.",
        ],
        biological: [
          "Provide oral poultry/livestock electrolytes, Vitamin C & B-complex, and probiotics to protect gut lining and hydration.",
          "For small ruminants, rotate paddocks after morning dew dries and use FAMACHA eyelid scoring for targeted parasite control.",
        ],
        chemicalOrVet: [
          isReportable
            ? "DO NOT self-medicate suspected notifiable disease — await official Veterinary Services diagnostic confirmation."
            : "Consult a licensed veterinarian to confirm exact therapeutic class (coccidiostat, antimicrobial, or dewormer) and exact body-weight dosage.",
        ],
        dosageAndPpeSafety:
          "Dose strictly by live body weight using calibrated syringes/measures — never overdose. Wear disposable gloves, dedicated pen boots, and wash hands/coveralls thoroughly after handling sick stock.",
        withdrawalWarning: `MANDATORY WITHDRAWAL PERIOD: Do NOT sell or consume meat, eggs, or milk until the full label withdrawal period (typically 5–28 days) is cleared in the AskFordy Field Calculator. Always verify regulated veterinary drugs with a licensed veterinarian or ${country.ministry}.`,
      }
    : {
        cultural: [
          "De-leaf/prune heavily infected tissue during dry morning hours (bag & remove off-plot) and clear 45–60 cm contour drains.",
          "Avoid overhead watering late in the day, earth up & mulch ridges to seal soil cracks, and rotate out of susceptible host crops.",
        ],
        biological: [
          "Apply preventative Caribbean IPM bio-inputs where registered: Trichoderma root drenches, Bacillus thuringiensis (Bt) for caterpillars, or cold-pressed neem/potassium soap sprayed late afternoon to protect bees.",
          "Use yellow/blue sticky traps, pheromone lures, and clean certified cuttings/seedlings.",
        ],
        chemicalOrVet: [
          isReportable
            ? "Follow official Plant Quarantine eradication/containment directives; sprays cannot cure systemic quarantine pathogens."
            : "If action threshold is exceeded, rotate FRAC/IRAC modes of action using ONLY agro-chemicals registered by your local Pesticides Control Board.",
        ],
        dosageAndPpeSafety:
          "Calibrate knapsack sprayers and measure exact label dilution rates per gallon/litre. Always wear chemical-resistant gloves, mask/respirator, safety goggles, long sleeves, and rubber boots when mixing or spraying.",
        withdrawalWarning: `MANDATORY PRE-HARVEST INTERVAL (PHI): Observe the full label harvest waiting period (typically 3–21 days) before reaping crops for home nutrition or the AskFordy Marketplace. Confirm all regulated agro-chemicals with ${country.ministry}.`,
      };

  return {
    severityLevel,
    severityBadge: sevMeta.label,
    isReportable,
    visualObservation,
    retakeSuggested,
    clarifyingQuestions,
    primaryDiagnosis: {
      condition: primary.condition,
      scientificName: primary.scientificName || "",
      likelihood: primary.confidence || "Primary Suspect (High Likelihood)",
      matchedEntryId: primary.matchedEntryId || null,
    },
    differentialDiagnoses: top3,
    biosecurityProtocol,
    treatmentProtocol,
  };
}

export function computeFollowUpDateIso(daysAhead = 7) {
  const dt = new Date();
  dt.setDate(dt.getDate() + Math.max(1, Number(daysAhead) || 7));
  return dt.toISOString().slice(0, 10);
}

export function buildSpecialistEscalationReport({
  caseRecord,
  country = { name: "Saint Lucia", ministry: "Ministry of Agriculture" },
  roleLabel = "Farmer",
  farmName = "Caribbean Farm",
  baseUrl = "https://askfordy.web.app/",
} = {}) {
  const fp = caseRecord?.fieldPrescription || {};
  const sevMeta = SEVERITY_TRIAGE_META[fp.severityLevel || "routine"] || SEVERITY_TRIAGE_META.routine;
  const caseId = caseRecord?.id || `case-${Date.now()}`;
  const subject = getTeleConsultSubject(caseRecord?.subjectMode || "crop");
  const vitals = formatVitalsSummaryLines(
    caseRecord?.subjectMode || "crop",
    caseRecord?.triageAnswers || {}
  );
  const shareUrl = `${baseUrl.replace(/\/$/, "")}/?view=consult&case=${encodeURIComponent(caseId)}&territory=${encodeURIComponent(country.name)}`;
  const primaryName = fp.primaryDiagnosis?.condition || caseRecord?.contextLabel || subject.roleTitle;

  const summaryLines = [
    `🩺 ASKFORDY TELE-AGRONOMY / TELE-VET SPECIALIST ESCALATION`,
    `Case ID: ${caseId} | Status: ${(caseRecord?.status || "escalated").toUpperCase()}`,
    `Severity: ${sevMeta.icon} ${sevMeta.label}`,
    `Territory: ${country.name} | Farm: ${farmName} | Role: ${roleLabel}`,
    `Exam Mode: ${subject.roleTitle}`,
    `Primary Suspect: ${primaryName}${fp.primaryDiagnosis?.scientificName ? ` (${fp.primaryDiagnosis.scientificName})` : ""}`,
    vitals.length ? `Clinical Vitals: ${vitals.join(" • ")}` : "",
    caseRecord?.transcript ? `Farmer Observation: "${caseRecord.transcript}"` : "",
    fp.biosecurityProtocol?.[0] ? `Immediate Containment: ${fp.biosecurityProtocol[0]}` : "",
    `Open Clinical Case Summary: ${shareUrl}`,
    `— Sent via AskFordy · The OECS AI Institute`,
  ].filter(Boolean);

  const summaryText = summaryLines.join("\n");
  return {
    caseId,
    shareUrl,
    summaryText,
    whatsappUrl: `https://wa.me/?text=${encodeURIComponent(summaryText)}`,
    mailtoUrl: `mailto:?subject=${encodeURIComponent(
      `[AskFordy Escalation · ${sevMeta.label}] ${primaryName} (${country.name})`
    )}&body=${encodeURIComponent(summaryText)}`,
  };
}

export function buildTeleConsultPrintHtml({
  assessment,
  subjectMode = "crop",
  triageAnswers = {},
  transcript = "",
  photos = [],
  country = { name: "Saint Lucia", ministry: "Ministry of Agriculture" },
  roleLabel = "Farmer",
  caseId = "",
  caseStatus = "monitoring",
  followUpDueAt = null,
} = {}) {
  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const subject = getTeleConsultSubject(subjectMode);
  const vitals = formatVitalsSummaryLines(subjectMode, triageAnswers);
  const dateStr = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  const validPhotos = (photos || []).filter(Boolean);
  const fp =
    assessment?.fieldPrescription ||
    buildFieldPrescriptionPlan({
      subjectMode,
      triageAnswers,
      transcript,
      photos,
      visionDiagnosis: assessment?.visionDiagnosis,
      country,
    });
  const sevMeta = SEVERITY_TRIAGE_META[fp.severityLevel || "routine"] || SEVERITY_TRIAGE_META.routine;
  const top3 = fp.differentialDiagnoses || assessment?.visionDiagnosis?.topDiagnoses || [];

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>AskFordy Field Prescription · ${esc(fp.primaryDiagnosis?.condition || subject.roleTitle)}</title>
  <style>
    body{font-family:'Segoe UI',system-ui,sans-serif;color:#172b22;margin:26px;line-height:1.48}
    .hdr{border-bottom:3px solid #124838;padding-bottom:12px;margin-bottom:14px;display:flex;justify-content:space-between;align-items:flex-end;gap:12px}
    .hdr h1{margin:4px 0 2px;color:#124838;font-size:20px}
    .badge{display:inline-block;background:#124838;color:#fff;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:700}
    .sev{padding:10px 14px;border-radius:10px;font-weight:700;margin-bottom:14px;color:#fff;background:${sevMeta.color}}
    .box{background:#f5fbf5;border:1px solid #cce0d2;border-radius:10px;padding:12px 14px;margin-bottom:12px}
    .warn{background:#fff5f5;border:1.5px solid #dc2626;border-radius:10px;padding:10px 14px;margin-bottom:12px;color:#7f1d1d}
    .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:10px 0}
    .card{border:1px solid #c9dcd0;border-radius:8px;padding:10px;background:#fff}
    .photos{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:10px;margin:10px 0}
    .photos figure{margin:0;border:1px solid #d7e2da;border-radius:8px;overflow:hidden;background:#fff}
    .photos img{width:100%;height:110px;object-fit:cover;display:block}
    .photos figcaption{padding:4px 7px;font-size:11px;font-weight:700;color:#124838}
    ul{margin:6px 0 0;padding-left:18px;font-size:12.5px}
    pre{white-space:pre-wrap;font-family:inherit;font-size:12.5px;margin:6px 0 0}
    .foot{margin-top:16px;border-top:1px solid #d7e2da;padding-top:10px;font-size:11px;color:#4a6056}
    @media print{.no-print{display:none}}
  </style>
</head>
<body>
  <div class="hdr">
    <div>
      <span class="badge">The OECS AI Institute · AskFordy Field Prescription &amp; Action Plan</span>
      <h1>${esc(subject.icon)} ${esc(fp.primaryDiagnosis?.condition || subject.roleTitle)}</h1>
      <div style="font-size:12px;color:#4a6056">
        Territory: <strong>${esc(country.name)}</strong> · Role: <strong>${esc(roleLabel)}</strong>
        ${caseId ? ` · Case: <strong>${esc(caseId)}</strong>` : ""} · Status: <strong>${esc(String(caseStatus).toUpperCase())}</strong>
        ${followUpDueAt ? ` · 7-Day Follow-Up: <strong>${esc(followUpDueAt)}</strong>` : ""} · ${esc(dateStr)}
      </div>
    </div>
    <button class="no-print" onclick="window.print()" style="padding:8px 14px;background:#124838;color:#fff;border:none;border-radius:8px;font-weight:700;cursor:pointer">🖨️ Print / Save PDF</button>
  </div>

  <div class="sev">${sevMeta.icon} SEVERITY TRIAGE: ${esc(fp.severityBadge)} — ${esc(sevMeta.description)}</div>

  <div class="box">
    <strong>👁️ Visual Inspection Observation &amp; Recorded Vitals</strong>
    <div style="margin-top:4px;font-size:12.5px">${esc(fp.visualObservation)}</div>
    ${vitals.length ? `<div style="margin-top:6px;font-size:12px"><strong>Vitals:</strong> ${esc(vitals.join(" | "))}</div>` : ""}
    ${transcript ? `<div style="margin-top:4px;font-size:12px"><strong>Farmer Observation:</strong> “${esc(transcript)}”</div>` : ""}
  </div>

  ${
    validPhotos.length
      ? `<div class="photos">${validPhotos
          .map(
            (p) =>
              `<figure><img src="${p.dataUrl}" alt="${esc(p.angleLabel)}"><figcaption>${esc(p.angleLabel)}</figcaption></figure>`
          )
          .join("")}</div>`
      : ""
  }

  ${
    top3.length
      ? `<div><strong>Top 3 Primary &amp; Differential Diagnoses</strong>
          <div class="grid3">
            ${top3
              .map(
                (d) => `<div class="card">
                  <div style="font-size:11px;font-weight:700;color:#124838">#${d.rank} · ${esc(d.confidence)}</div>
                  <div style="font-weight:700;margin:3px 0">${esc(d.condition)}</div>
                  <div style="font-size:11.5px;font-style:italic;color:#4a6056">${esc(d.scientificName || "")}</div>
                </div>`
              )
              .join("")}
          </div>
        </div>`
      : ""
  }

  <div class="box">
    <strong>🛡️ Immediate Isolation &amp; Biosecurity Protocol</strong>
    <ul>${(fp.biosecurityProtocol || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
  </div>

  <div>
    <strong>💊 Treatment &amp; Recovery Protocol</strong>
    <div class="grid3">
      <div class="card">
        <strong style="color:#124838">🌱 Cultural</strong>
        <ul>${(fp.treatmentProtocol?.cultural || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <strong style="color:#124838">🐞 Biological / IPM</strong>
        <ul>${(fp.treatmentProtocol?.biological || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
      <div class="card">
        <strong style="color:#124838">🧪 Approved Chemical / Vet</strong>
        <ul>${(fp.treatmentProtocol?.chemicalOrVet || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
    </div>
  </div>

  <div class="warn">
    <strong>⚠️ Dosage, PPE Safety &amp; Mandatory Withdrawal Period</strong>
    <div style="font-size:12.5px;margin-top:4px">${esc(fp.treatmentProtocol?.dosageAndPpeSafety || "")}</div>
    <div style="font-size:12.5px;margin-top:6px;font-weight:700">${esc(fp.treatmentProtocol?.withdrawalWarning || "")}</div>
  </div>

  <div class="box">
    <strong>Fordy's Detailed Field Notes</strong>
    <pre>${esc(assessment?.reply || "")}</pre>
  </div>

  <div class="foot">
    <strong>The OECS AI Institute · OECS Trading &amp; Investment Company LLC</strong> · Knowledge Lead: Leandre “Fordy” Rufus.<br>
    Always confirm registered agro-chemicals, veterinary prescriptions, withdrawal periods, and notifiable pest/disease reporting with ${esc(country.ministry)} or a licensed veterinarian.
  </div>
</body>
</html>`;
}

