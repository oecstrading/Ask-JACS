/**
 * AskJACS · "Hey JACS" Hands-Free Voice Command Router & Audio-Guided Camera Engine
 *
 * Built specifically for blind and visually impaired Caribbean farmers and
 * Knowledge Lead The OECS AI Institute operating exclusively on smartphones
 * without a physical keyboard:
 * - Wake-phrase detection ("Hey JACS" / "Ask JACS")
 * - Instant spoken navigation, Encyclopedia lookup & read-aloud
 * - Natural-language Voice Ledger Logging with spoken confirmation ("Say 'Confirm' to save")
 * - Hands-free Voice Expert Contribution dictation into structured Encyclopedia Field Notes
 * - Real-time camera brightness & focus analyzer for Audio-Guided Tele-Consult capture
 */

const WAKE_PHRASE_RE = /^(?:hey|ok|okay|hello|hi|ask)\s+(?:jacs|jacks|jax|fordy)[\s,.:;-]*/i;
const BARE_FORDY_RE = /^(?:jacs|jacks|jax|fordy)[\s,.:;-]+/i;

export function detectWakePhrase(rawTranscript = "") {
  const clean = String(rawTranscript || "").trim();
  if (!clean) return { triggered: false, remainder: "" };
  if (WAKE_PHRASE_RE.test(clean)) {
    return {
      triggered: true,
      remainder: clean.replace(WAKE_PHRASE_RE, "").trim(),
    };
  }
  if (BARE_FORDY_RE.test(clean)) {
    return {
      triggered: true,
      remainder: clean.replace(BARE_FORDY_RE, "").trim(),
    };
  }
  return { triggered: false, remainder: clean };
}

function titleCase(str = "") {
  return String(str || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");
}

/**
 * Parses spoken farm ledger commands such as:
 * - "Log expense 150 dollars for fertilizer on sweet potatoes"
 * - "Record sale 320 dollars for dasheen"
 * - "Save reserve 80 dollars"
 */
export function parseVoiceLedgerCommand(text = "") {
  const raw = String(text || "").trim();
  const lower = raw.toLowerCase();

  const isLedgerVerb =
    /\b(log|record|add|enter|save|put|spend|spent|paid|sold|deposit)\b/i.test(lower) &&
    /\b(expense|cost|spent|paid|sale|sold|revenue|income|deposit|bank|reserve|replant|dollars?|xcd|ec\$?|\$)\b/i.test(
      lower
    );

  if (!isLedgerVerb) return null;

  const amountMatch = raw.match(
    /(?:ec\$|\$|xcd\s*)?(\d+(?:,\d{3})*(?:\.\d{1,2})?)\s*(?:dollars?|xcd|ec\b)?/i
  );
  if (!amountMatch) return null;

  const amount = Number(amountMatch[1].replace(/,/g, ""));
  if (!Number.isFinite(amount) || amount <= 0) return null;

  const isSale = /\b(sale|sold|revenue|income|buyer|supermarket|hotel)\b/i.test(lower);
  const isBank = /\b(bank|deposit)\b/i.test(lower);
  const isReserve = /\b(reserve|replant|savings?)\b/i.test(lower);

  let entryType = "Cash Expense";
  let stage = "cultivation";
  let stageLabel = "Cultivation";
  let account = "Cash";
  let kindWord = "expense";

  if (isReserve) {
    entryType = "Replanting Reserve";
    stage = "replanting_reserve";
    stageLabel = "Replanting Reserve";
    kindWord = "replanting reserve";
  } else if (isBank) {
    entryType = "Bank Deposit";
    stage = "banking";
    stageLabel = "Banking";
    kindWord = "bank deposit";
  } else if (isSale) {
    entryType = "Cash Sale";
    stage = "sales";
    stageLabel = "Sales";
    kindWord = "sale";
  } else {
    if (/\b(plough|plow|tractor|clear|land|drain|ridge|bed|cutlass|fork|lime)\b/i.test(lower)) {
      stage = "land_prep";
      stageLabel = "Land Preparation";
    } else if (/\b(harvest|reap|crate|bag|pick|transport|labour|labor)\b/i.test(lower)) {
      stage = "harvest";
      stageLabel = "Harvest";
    } else {
      stage = "cultivation";
      stageLabel = "Cultivation";
    }
  }

  // Extract item/category ("for fertilizer") and optional crop ("on sweet potatoes")
  let category = "";
  let cropHint = "";
  const forOnMatch = raw.match(/\bfor\s+([^,.]+?)\s+\b(?:on|for crop|in)\s+([^,.]+)$/i);
  if (forOnMatch) {
    category = titleCase(forOnMatch[1]);
    cropHint = titleCase(forOnMatch[2]);
  } else {
    const forOnly = raw.match(/\bfor\s+([^,.]+)$/i);
    if (forOnly) {
      category = titleCase(forOnly[1]);
    }
    const onOnly = raw.match(/\bon\s+([^,.]+)$/i);
    if (onOnly) {
      cropHint = titleCase(onOnly[1]);
    }
  }

  if (!category) {
    category = isSale
      ? cropHint
        ? `${cropHint} Harvest Sale`
        : "Produce Sale"
      : isReserve
        ? "Next-Season Replanting Reserve"
        : isBank
          ? "Bank Cash Deposit"
          : "Farm Input Expense";
  }

  const notes = cropHint
    ? `Voice logged: ${category} on ${cropHint}`
    : `Voice logged: ${category}`;

  const confirmationSpeech = `Ready to save: $${amount} XCD ${kindWord} under ${stageLabel}${
    cropHint ? ` for ${cropHint}` : ""
  } (${category}). Say 'Confirm' to save, or 'Cancel' to discard.`;

  return {
    entryType,
    stage,
    stageLabel,
    amount,
    currency: "XCD",
    account,
    category,
    cropHint,
    notes,
    date: new Date().toISOString().slice(0, 10),
    confirmationSpeech,
  };
}

/**
 * Parses hands-free spoken Field Notes & Advisories dictated by verified Extension Leads
 * such asThe OECS AI Institute into structured Encyclopedia entries.
 */
export function parseVoiceExpertContribution(
  text = "",
  speciesProfiles = [],
  countryName = "Saint Lucia"
) {
  const raw = String(text || "").trim();
  const triggerMatch = raw.match(
    /^(?:dictate|record|publish|create|add|save)\s+(?:a\s+)?(?:new\s+)?(?:field note|advisory|extension note|guide|alert)[\s:,-]*(.*)$/i
  );
  if (!triggerMatch) return null;

  const body = (triggerMatch[1] || "").trim();
  if (body.length < 10) {
    return {
      needsMoreDetail: true,
      spokenPrompt:
        "Voice Field Note studio is ready. Speak the crop or animal, parish, and your full field recommendation, and I will format it into an Encyclopedia entry.",
    };
  }

  const lower = body.toLowerCase();
  const matchedSpecies = (speciesProfiles || []).find((sp) => {
    if (!sp) return false;
    const fullName = String(sp.name || "").toLowerCase();
    const baseName = fullName.replace(/\s*\([^)]*\)/g, "").trim();
    const idWords = String(sp.id || "").replace(/-/g, " ").toLowerCase();
    const altNames = String(sp.localNames || "")
      .toLowerCase()
      .split(/[,/|]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 3);
    const slashParts = baseName
      .split(/[\/&]+/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 3);
    return (
      (fullName && lower.includes(fullName)) ||
      (baseName && lower.includes(baseName)) ||
      (idWords && lower.includes(idWords)) ||
      slashParts.some((p) => lower.includes(p)) ||
      altNames.some((p) => lower.includes(p))
    );
  });

  const parishMatch = body.match(
    /\bin\s+(Castries|Dennery|Vieux Fort|Soufri[eè]re|Micoud|Choiseul|Gros Islet|Anse La Raye|Laborie|Canaries|Roseau|Portsmouth|St\.?\s*George|Kingstown|Basseterre|[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)/i
  );
  const parish = parishMatch ? parishMatch[1].trim() : "National / All Parishes";

  const sentences = body
    .split(/(?<=[.!?])\s+|\s+and\s+then\s+|\s*;\s*/i)
    .map((s) => s.trim())
    .filter((s) => s.length > 6);

  const title = matchedSpecies
    ? `${matchedSpecies.name} Field Advisory — ${parish} (${countryName})`
    : `Caribbean Extension Field Note — ${parish} (${countryName})`;

  const summary = sentences[0] || body;
  const protocolSteps =
    sentences.length > 1
      ? sentences.slice(0, 4)
      : [
          body,
          `Verify any regulated agro-chemicals or veterinary treatments with your local Ministry of Agriculture (${countryName}).`,
        ];

  const category = /pest|disease|blight|sigatoka|weevil|coccid|mastitis|alert|warning/i.test(lower)
    ? "Regional Pest & Disease Alert"
    : "Field Extension Advisory";

  const confirmationSpeech = `Formatted voice field note: "${title}". Summary: ${summary}. Say 'Confirm' to publish to the Encyclopedia, or 'Cancel' to discard.`;

  return {
    needsMoreDetail: false,
    title,
    targetSpeciesId: matchedSpecies?.id || null,
    targetSpeciesName: matchedSpecies?.name || "General Caribbean Agronomy",
    territory: countryName,
    parish,
    category,
    summary,
    protocolSteps,
    biosecurityNote: `Dictated via AskJACS Hands-Free Voice Studio (${countryName}). Confirm regulated input registrations and withdrawal periods with local Ministry of Agriculture.`,
    rawDictation: body,
    confirmationSpeech,
  };
}

function findEncyclopediaMatch(queryText, speciesProfiles = [], encyclopediaEntries = []) {
  const q = String(queryText || "")
    .toLowerCase()
    .replace(/^(?:for|about|on|the|a|an)\s+/i, "")
    .replace(/[?.!,]+$/g, "")
    .trim();
  if (!q) return null;

  // 1. Exact or full disease name match (e.g., "sweet potato weevil", "black sigatoka", "coccidiosis")
  for (const entry of encyclopediaEntries || []) {
    if (!entry || entry.source === "field_note") continue;
    const cn = String(entry.commonName || "").toLowerCase();
    const idWords = String(entry.id || "").replace(/-/g, " ");
    if (cn === q || q.includes(cn) || q.includes(idWords)) {
      return { matchKind: "disease", matchId: entry.id, label: entry.commonName };
    }
  }

  // 2. Species match (exact, base name, or local name)
  for (const sp of speciesProfiles || []) {
    if (!sp) continue;
    const name = String(sp.name || "").toLowerCase();
    const baseName = name.replace(/\s*\([^)]*\)/g, "").trim();
    const local = String(sp.localNames || "").toLowerCase();
    const idWords = String(sp.id || "").replace(/-/g, " ");
    if (
      name === q ||
      baseName === q ||
      q.includes(baseName) ||
      name.includes(q) ||
      q.includes(idWords) ||
      (local && local.includes(q))
    ) {
      return { matchKind: "species", matchId: sp.id, label: sp.name };
    }
  }

  // 3. Partial disease name match (e.g., "sigatoka" -> "Black Sigatoka")
  for (const entry of encyclopediaEntries || []) {
    if (!entry || entry.source === "field_note") continue;
    const cn = String(entry.commonName || "").toLowerCase();
    if (cn.includes(q)) {
      return { matchKind: "disease", matchId: entry.id, label: entry.commonName };
    }
  }

  // Secondary token scoring
  const tokens = q.split(/\s+/).filter((t) => t.length > 2);
  let best = null;
  let bestScore = 0;

  for (const entry of encyclopediaEntries || []) {
    if (!entry || entry.source === "field_note") continue;
    const hay = `${entry.commonName} ${entry.scientificName} ${(entry.affectedSpecies || []).join(" ")}`.toLowerCase();
    const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 2 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = { matchKind: "disease", matchId: entry.id, label: entry.commonName };
    }
  }

  for (const sp of speciesProfiles || []) {
    if (!sp) continue;
    const hay = `${sp.name} ${sp.scientificName} ${sp.localNames || ""}`.toLowerCase();
    const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 2 : 0), 0);
    if (score > bestScore) {
      bestScore = score;
      best = { matchKind: "species", matchId: sp.id, label: sp.name };
    }
  }

  return bestScore >= 2 ? best : null;
}

/**
 * Master Hands-Free Voice Command Router for AskJACS Voice OS.
 */
export function routeVoiceCommand(
  rawTranscript = "",
  {
    speciesProfiles = [],
    encyclopediaEntries = [],
    country = { name: "Saint Lucia" },
    hasPendingLedger = false,
    hasPendingVoiceNote = false,
  } = {}
) {
  const { remainder } = detectWakePhrase(rawTranscript);
  const cleaned = (remainder || String(rawTranscript || "")).trim();
  const lower = cleaned.toLowerCase();

  if (!cleaned) {
    return {
      type: "empty",
      spokenCue: "I am listening. Say a command like Open Encyclopedia, Start Field Consult, or ask a farming question.",
    };
  }

  // 1. Pending Hands-Free Confirmation (Ledger or Voice Expert Contribution)
  if (hasPendingLedger) {
    if (/^(?:confirm|yes|save|save it|go ahead|ok|okay|do it)\b/i.test(lower)) {
      return { type: "confirm_ledger" };
    }
    if (/^(?:cancel|no|discard|stop|never ?mind)\b/i.test(lower)) {
      return { type: "cancel_ledger" };
    }
  }
  if (hasPendingVoiceNote) {
    if (/^(?:confirm|publish|yes|save|save note|go ahead)\b/i.test(lower)) {
      return { type: "confirm_voice_note" };
    }
    if (/^(?:cancel|no|discard|stop|never ?mind)\b/i.test(lower)) {
      return { type: "cancel_voice_note" };
    }
  }

  // 2. Immediate Speech & Accessibility Controls
  if (/\b(stop speaking|stop talking|be quiet|silence|mute|shut up|stop audio|stop reading)\b/i.test(lower)) {
    return { type: "stop_speaking" };
  }
  if (/\b(read last answer|repeat last|read again|say that again|repeat answer)\b/i.test(lower)) {
    return { type: "read_last_answer" };
  }
  if (/\b(vision.?first|vision mode|blind mode|high contrast|daylight mode|night mode|amber mode|low glare)\b/i.test(lower)) {
    if (/\boff\b|disable|standard/i.test(lower)) {
      return { type: "accessibility_theme", visionFirstMode: false, contrastTheme: "standard" };
    }
    if (/night|black|dark/i.test(lower)) {
      return { type: "accessibility_theme", visionFirstMode: true, contrastTheme: "night" };
    }
    if (/amber|glare/i.test(lower)) {
      return { type: "accessibility_theme", visionFirstMode: true, contrastTheme: "amber" };
    }
    return { type: "accessibility_theme", visionFirstMode: true, contrastTheme: "daylight" };
  }

  // 2b. Financial Statements, Tasks & Loan Balance Read-Aloud (Prompt 04)
  if (/\b(read|tell me|what is)\s+(?:my\s+|the\s+)?(income statement|balance sheet|trial balance|cash flow|financial statements?)\b/i.test(lower)) {
    const stmtMatch = lower.match(/(income statement|balance sheet|trial balance|cash flow)/i);
    return {
      type: "read_statement",
      statement: stmtMatch ? stmtMatch[1].toLowerCase() : "income statement",
    };
  }
  if (/\b(read|list|what are)\s+(?:my\s+|the\s+)?(tasks?|reminders?|to.?do)\b/i.test(lower)) {
    return { type: "read_tasks" };
  }
  if (/\b(read|check|what is)\s+(?:my\s+|the\s+)?(loan balance|loan status|debt|repayment|dscr|credit readiness)\b/i.test(lower)) {
    return { type: "read_loan_balance" };
  }

  // 3. Voice Expert Contribution Dictation (The OECS AI Institute & Verified Extension Leads)
  const voiceNote = parseVoiceExpertContribution(cleaned, speciesProfiles, country.name);
  if (voiceNote) {
    return { type: "voice_expert_note", note: voiceNote };
  }

  // 4. Voice Ledger Logging ("Log expense 150 dollars for fertilizer on sweet potatoes")
  const ledgerEntry = parseVoiceLedgerCommand(cleaned);
  if (ledgerEntry) {
    return { type: "voice_ledger_log", entry: ledgerEntry };
  }

  // 5. Direct Navigation Commands (GFP-Grow, Finance Prosper Modules + AskJACS Parity)
  if (/\b(start field consult|open field consult|live field consult|tele.?consult|open camera|inspect plant|inspect animal|examine leaf|examine crop)\b/i.test(lower)) {
    return { type: "open_tele_consult" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(encyclopedia|knowledge hub|disease guide|pest guide)\b/i.test(lower)) {
    return { type: "navigate", page: 1, label: "Agricultural Encyclopedia" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(marketplace|market|buyers|supermarket|procurement)\b/i.test(lower)) {
    return { type: "navigate", page: 2, label: "GFP-Grow, Finance Prosper Market" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(scale|weigh|workflow|sell produce|farm erp)\b/i.test(lower)) {
    return { type: "navigate", page: 3, label: "Farm ERP and Digital Scale" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(farm ledger|ledger|finance|accounting|accounts?|finances?|cashbook)\b/i.test(lower)) {
    return { type: "navigate", page: 4, label: "Finance and Double-Entry Accounting" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(tasks?|reminders?|follow.?ups?)\b/i.test(lower)) {
    return { type: "navigate", page: 5, label: "Field Tasks" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(map|gis|weather|plot map|climate)\b/i.test(lower)) {
    return { type: "navigate", page: 6, label: "Climate and GIS Map" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(passport|farm passport|verification|evidence)\b/i.test(lower)) {
    return { type: "navigate", page: 11, label: "Digital Farm Passport" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(capital|loans?|lender|credit|portfolio)\b/i.test(lower)) {
    return { type: "navigate", page: 12, label: "Capital and Lender Portfolio" };
  }
  if (/\b(open|go to|show)\s+(?:the\s+)?(investment|financial model|demo|business case)\b/i.test(lower)) {
    return { type: "navigate", page: 10, label: "Investment and Pricing Model" };
  }
  if (/\b(go home|open home|main screen|home screen|back home|askjacs)\b/i.test(lower)) {
    return { type: "navigate", page: 0, label: "AskJACS AI Home" };
  }

  // 6. Encyclopedia & Agronomy Lookup ("Search encyclopedia for sweet potato" / "Tell me how to plant dasheen")
  const encSearchMatch = cleaned.match(
    /^(?:search\s+encyclopedia\s+for|look\s*up\s+(?:in\s+encyclopedia\s+)?|open\s+guide\s+for|tell\s+me\s+how\s+to\s+(?:plant|grow|raise|manage|treat)|how\s+do\s+i\s+(?:plant|grow|raise))\s+(.+)$/i
  );
  if (encSearchMatch) {
    const queryTerm = encSearchMatch[1].trim();
    const match = findEncyclopediaMatch(queryTerm, speciesProfiles, encyclopediaEntries);
    if (match) {
      return {
        type: "encyclopedia_lookup",
        matchKind: match.matchKind,
        matchId: match.matchId,
        label: match.label,
        query: queryTerm,
      };
    }
  }

  // 7. Default: Route straight to Ask JACS AI (and read answer aloud)
  return {
    type: "ask_ai",
    question: cleaned,
  };
}

/**
 * Lightweight real-time brightness & edge-sharpness analyzer for the Audio-Guided Camera
 * inside the Live Tele-Agronomy & Tele-Vet Consultation Room.
 */
export function analyzeVideoFrameQuality(videoEl) {
  if (
    !videoEl ||
    typeof document === "undefined" ||
    !videoEl.videoWidth ||
    !videoEl.videoHeight
  ) {
    return {
      status: "unavailable",
      avgLuma: 0,
      focusScore: 0,
      spokenCue: "Camera is warming up. Point the rear lens toward the leaf, root, or animal.",
      shouldEnableTorch: false,
    };
  }

  const w = 160;
  const h = 120;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(videoEl, 0, 0, w, h);
  const { data } = ctx.getImageData(0, 0, w, h);

  const luma = new Float32Array(w * h);
  let sumLuma = 0;
  for (let i = 0, p = 0; i < data.length; i += 4, p += 1) {
    const y = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    luma[p] = y;
    sumLuma += y;
  }
  const avgLuma = sumLuma / (w * h);

  // Compute simple horizontal + vertical edge gradient variance for focus sharpness
  let edgeSum = 0;
  let count = 0;
  for (let y = 1; y < h - 1; y += 2) {
    for (let x = 1; x < w - 1; x += 2) {
      const idx = y * w + x;
      const gx = Math.abs(luma[idx + 1] - luma[idx - 1]);
      const gy = Math.abs(luma[idx + w] - luma[idx - w]);
      edgeSum += gx + gy;
      count += 1;
    }
  }
  const focusScore = count > 0 ? edgeSum / count : 0;

  if (avgLuma < 52) {
    return {
      status: "too_dark",
      avgLuma: Math.round(avgLuma),
      focusScore: Number(focusScore.toFixed(1)),
      spokenCue: "Too dark — turning on flashlight.",
      shouldEnableTorch: true,
    };
  }
  if (avgLuma > 240) {
    return {
      status: "too_bright",
      avgLuma: Math.round(avgLuma),
      focusScore: Number(focusScore.toFixed(1)),
      spokenCue: "Too bright — shade the leaf or tilt the phone slightly.",
      shouldEnableTorch: false,
    };
  }
  if (focusScore < 14) {
    return {
      status: "blurry",
      avgLuma: Math.round(avgLuma),
      focusScore: Number(focusScore.toFixed(1)),
      spokenCue: "Move slightly closer and hold steady so I can see the symptom clearly.",
      shouldEnableTorch: false,
    };
  }

  return {
    status: "good",
    avgLuma: Math.round(avgLuma),
    focusScore: Number(focusScore.toFixed(1)),
    spokenCue: "Clear view detected. Hold steady, capturing photo.",
    shouldEnableTorch: false,
  };
}
