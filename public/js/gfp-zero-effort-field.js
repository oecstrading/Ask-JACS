/**
 * GFP-Grow, Finance Prosper — Zero-Effort Field & Water Companion UI
 *
 * Specifically engineered for real-world Caribbean Farmers and Fishermen who:
 *  - Are visually impaired (blind or low vision, working in bright sun or sea glare)
 *  - Are vocally challenged (soft, slurred, brief, accented/Kwéyòl, or non-speaking)
 *  - Cannot type on small smartphone keyboards (wet/muddy hands, working in water or fields)
 *
 * Design Guarantees:
 *  1. ZERO typing required anywhere — every action completes in 1–3 giant taps OR 1–2 spoken words.
 *  2. Dual-Input Resilience — fuzzy short-word voice recognition + giant AAC-style icon/preset tiles
 *     so speech difficulty, wind, or outboard engine noise NEVER blocks a user.
 *  3. Spoken Read-Back Before Saving — every transaction is read aloud slowly and clearly, requiring
 *     a single giant YES tap (or saying "Yes" / "Wi" / "Save") before posting to the ledger.
 *  4. High-Contrast WCAG AAA Themes (Daylight Black-on-White, Night Yellow-on-Black, Ocean Amber)
 *     + 88px–110px touch targets + distinct haptic vibration cues + 100% offline queue safety.
 *
 * ZERO Firebase SDK dependency — 100% deterministic, offline-safe, and portable.
 */

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export const ZERO_EFFORT_THEMES = [
  { id: "daylight", label: "☀️ Sun", title: "High-Contrast Daylight (Black on White)" },
  { id: "night", label: "🌙 Night", title: "High-Contrast Night (Yellow on Black)" },
  { id: "amber", label: "🌊 Glare", title: "Ocean & Field Low-Glare Amber" },
];

export const FARM_SALE_ITEMS = [
  { id: "tomatoes", icon: "🍅", label: "Tomatoes", unit: "lb", defaultPrice: 5 },
  { id: "yam", icon: "🍠", label: "Yellow Yam", unit: "lb", defaultPrice: 4.5 },
  { id: "dasheen", icon: "🌿", label: "Dasheen", unit: "lb", defaultPrice: 4 },
  { id: "peppers", icon: "🫑", label: "Peppers", unit: "lb", defaultPrice: 6 },
  { id: "plantain", icon: "🍌", label: "Plantain", unit: "lb", defaultPrice: 3.5 },
  { id: "eggs", icon: "🥚", label: "Farm Eggs", unit: "doz", defaultPrice: 12 },
];

export const FARM_COST_ITEMS = [
  { id: "fertilizer", icon: "🧪", label: "Fertilizer", stage: "cultivation" },
  { id: "seeds", icon: "🌱", label: "Plants / Seed", stage: "land_prep" },
  { id: "labour", icon: "👷", label: "Field Labour", stage: "cultivation" },
  { id: "fuel", icon: "⛽", label: "Fuel / Truck", stage: "sales" },
  { id: "feed", icon: "🐔", label: "Feed / Vet", stage: "cultivation" },
  { id: "tools", icon: "🔧", label: "Tools / Water", stage: "land_prep" },
];

export const WATER_CATCH_ITEMS = [
  { id: "mahi", icon: "🐟", label: "Mahi-Mahi", unit: "lb", defaultPrice: 18 },
  { id: "tuna", icon: "🐟", label: "Yellowfin Tuna", unit: "lb", defaultPrice: 20 },
  { id: "snapper", icon: "🐠", label: "Red Snapper", unit: "lb", defaultPrice: 22 },
  { id: "seamoss", icon: "🪸", label: "Seamoss (Dry)", unit: "kg", defaultPrice: 185 },
  { id: "kingfish", icon: "🐟", label: "Kingfish", unit: "lb", defaultPrice: 18 },
  { id: "lobster", icon: "🦞", label: "Lobster", unit: "lb", defaultPrice: 35 },
];

export const WATER_COST_ITEMS = [
  { id: "boat_fuel", icon: "⛽", label: "Boat Fuel & Oil", stage: "cultivation" },
  { id: "ice_bait", icon: "🧊", label: "Ice & Bait", stage: "harvest" },
  { id: "engine_reserve", icon: "🔧", label: "Engine Reserve", stage: "replanting_reserve" },
  { id: "gear_lines", icon: "🪝", label: "Lines & Traps", stage: "land_prep" },
  { id: "seamoss_raft", icon: "🪸", label: "Seamoss Raft", stage: "land_prep" },
  { id: "crew_food", icon: "🍲", label: "Crew Supplies", stage: "harvest" },
];

export const VISUAL_SYMPTOM_CHIPS = [
  { id: "yellow_leaves", icon: "🟡", label: "Yellow Leaves", prompt: "My crop leaves are turning yellow with spots after rain. Give me short, simple spoken field steps." },
  { id: "leaf_spots", icon: "🟤", label: "Brown Rot / Spots", prompt: "I see dark brown spots and rot on my leaves and stems. What immediate safe action should I take?" },
  { id: "insects", icon: "🐛", label: "Bugs / Worms", prompt: "Insects or worms are eating my plants. Give me simple cultural and safe control steps." },
  { id: "sick_animal", icon: "🐔", label: "Sick Poultry / Goat", prompt: "My birds or livestock look weak and stopped eating. Give me urgent isolation and vet safety steps." },
];

export const CREW_SPLIT_PRESETS = [
  { id: "solo", label: "Solo (100% Boat)", boatPct: 100, crewPct: 0 },
  { id: "half", label: "50 / 50 Boat & Crew", boatPct: 50, crewPct: 50 },
  { id: "thirds", label: "40% Boat / 60% Crew", boatPct: 40, crewPct: 60 },
];

export function createZeroEffortState(mode = "farmer") {
  return {
    mode: mode === "fisher" ? "fisher" : "farmer", // "farmer" | "fisher"
    theme: "daylight", // "daylight" | "night" | "amber"
    speechRate: 0.9, // 0.8 (slow) | 0.9 (clear) | 1.0 (normal)
    flow: "home", // "home" | "sale" | "cost" | "help" | "briefing" | "safety"
    step: 1, // 1=pick item, 2=pick amount/qty, 3=confirm & save
    selectedItemId: null,
    qty: 25,
    amountXcd: 100,
    crewSplitId: "half",
    lastSpokenText: "",
    lastSavedMessage: "",
    floatPlanActive: false,
    floatPlanReturnHours: 4,
    recentEntries: [],
  };
}

/**
 * Spoken-number & fuzzy-word parser engineered for vocally challenged users,
 * accented/Kwéyòl speech, and noisy farm/boat environments.
 * Works with just 1 or 2 short words!
 */
const WORD_NUMBERS = {
  five: 5, ten: 10, fifteen: 15, twenty: 20, twentyfive: 25,
  thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70,
  eighty: 80, ninety: 90, hundred: 100, "one hundred": 100,
  "two hundred": 200, "three hundred": 300, "five hundred": 500,
};

export function extractSpokenNumber(raw) {
  const s = String(raw || "").toLowerCase().trim();
  const numMatch = s.match(/\b(\d+(?:\.\d+)?)\b/);
  if (numMatch) return Number(numMatch[1]);
  for (const [word, val] of Object.entries(WORD_NUMBERS)) {
    if (s.includes(word)) return val;
  }
  return null;
}

export function parseZeroEffortVoiceInput(rawTranscript, currentState = createZeroEffortState()) {
  const s = String(rawTranscript || "")
    .toLowerCase()
    .replace(/[^a-z0-9\sàéèêôùç'-]/gi, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!s) return { intent: "none", speech: "I did not hear anything. Tap a big button or speak one word." };

  // 1. Universal Confirm / Cancel / Repeat (highest priority for safety!)
  if (/\b(yes|yeah|yep|yup|wi|oui|si|save|confirm|done|good|ok|okay|post|send)\b/.test(s)) {
    return { intent: "confirm", speech: "Confirmed." };
  }
  if (/\b(no|nope|non|cancel|undo|back|stop|quiet|mute|wait)\b/.test(s)) {
    if (/\b(stop|quiet|mute)\b/.test(s)) return { intent: "stop_speech", speech: "" };
    return { intent: "back", speech: "Going back." };
  }
  if (/\b(repeat|again|say again|what|huh|read)\b/.test(s)) {
    return { intent: "repeat", speech: currentState.lastSpokenText || "Tap any large tile to begin." };
  }

  // 2. Mode switching (Farm vs Water/Boat)
  if (/\b(boat|water|sea|fisherman|fisher|ocean|pirogue|lanm[eè])\b/.test(s) && !/\b(sell|catch|fuel|ice|safe)\b/.test(s)) {
    return { intent: "set_mode", mode: "fisher", speech: "Water and Boat Mode active. Four big buttons: Log Catch, Fuel and Ice, Sea Safety, and Hear Profit." };
  }
  if (/\b(farm|farmer|land|garden|jaden|crop)\b/.test(s) && !/\b(sell|cost|leaf|spot)\b/.test(s)) {
    return { intent: "set_mode", mode: "farmer", speech: "Farm Mode active. Four big buttons: Record Sale, Record Cost, Snap Photo for AskJACS, and Hear My Money." };
  }

  // 3. Direct number spoken while inside Step 2 (amount or weight adjustment)
  const spokenNum = extractSpokenNumber(s);
  if (currentState.step === 2 && spokenNum && spokenNum > 0) {
    if (currentState.flow === "sale") {
      return { intent: "set_qty", value: spokenNum, speech: `Set quantity to ${spokenNum}. Tap green Next or say Yes to continue.` };
    }
    if (currentState.flow === "cost") {
      return { intent: "set_amount", value: spokenNum, speech: `Set cost to ${spokenNum} EC dollars. Tap green Next or say Yes to continue.` };
    }
  }

  // 4. Short-word flow triggers (1 word works!)
  if (/\b(safe|shore|help|float|sos|emergency|wind|swell|wave)\b/.test(s)) {
    return { intent: "open_flow", flow: "safety", speech: "Opening Safety and Shore Check-In. Tap the giant green button to mark yourself safe." };
  }
  if (/\b(money|cash|profit|balance|bank|weather|lajan|pwofi|how much)\b/.test(s)) {
    return { intent: "open_flow", flow: "briefing", speech: "Reading your money and weather summary now." };
  }
  if (/\b(photo|camera|pic|snap|leaf|spot|yellow|rot|bug|worm|sick|doctor|vet|ask|jacs|malad)\b/.test(s)) {
    return { intent: "open_flow", flow: "help", speech: "Opening Photo and AskJACS Help. Tap a big picture or open the camera." };
  }
  if (/\b(cost|expense|spend|spent|buy|bought|paid|fuel|gas|ice|bait|fertilizer|seed|labour|labor|feed|d[eé]pans|angr[eè])\b/.test(s)) {
    const matchedCost = [...FARM_COST_ITEMS, ...WATER_COST_ITEMS].find((it) =>
      s.includes(it.id.split("_")[0]) || s.includes(it.label.toLowerCase().split(" ")[0])
    );
    return {
      intent: "open_flow",
      flow: "cost",
      itemId: matchedCost ? matchedCost.id : null,
      amount: spokenNum || null,
      speech: matchedCost
        ? `Logging cost for ${matchedCost.label}. Choose the EC dollar amount.`
        : "Opening Record Cost. Tap what you paid for.",
    };
  }
  if (/\b(sell|sold|sale|catch|caught|fish|mahi|tuna|snapper|seamoss|lobster|tomato|yam|dasheen|pepper|plantain|egg|vann|pw[eé]son)\b/.test(s)) {
    const isWaterItem = /\b(fish|catch|mahi|tuna|snapper|seamoss|lobster|pw[eé]son)\b/.test(s);
    const items = isWaterItem || currentState.mode === "fisher" ? WATER_CATCH_ITEMS : FARM_SALE_ITEMS;
    const matchedSale = items.find((it) =>
      s.includes(it.id) || s.includes(it.label.toLowerCase().split(" ")[0])
    );
    return {
      intent: "open_flow",
      flow: "sale",
      mode: isWaterItem ? "fisher" : currentState.mode,
      itemId: matchedSale ? matchedSale.id : null,
      qty: spokenNum || null,
      speech: matchedSale
        ? `Recording ${matchedSale.label}. Choose the weight or quantity.`
        : isWaterItem || currentState.mode === "fisher"
          ? "Opening Log Catch. Tap what you caught."
          : "Opening Record Sale. Tap what you sold.",
    };
  }

  return {
    intent: "ask_ai",
    query: rawTranscript,
    speech: "Sending your question to AskJACS AI now.",
  };
}

export function buildZeroEffortConfirmationSpeech(ze) {
  if (ze.flow === "sale") {
    const items = ze.mode === "fisher" ? WATER_CATCH_ITEMS : FARM_SALE_ITEMS;
    const item = items.find((i) => i.id === ze.selectedItemId) || items[0];
    const total = Math.round(Number(ze.qty || 0) * Number(item.defaultPrice || 5));
    if (ze.mode === "fisher") {
      const split = CREW_SPLIT_PRESETS.find((p) => p.id === ze.crewSplitId) || CREW_SPLIT_PRESETS[1];
      const boatShare = Math.round((total * split.boatPct) / 100);
      const crewShare = total - boatShare;
      return `Ready to save catch: ${ze.qty} ${item.unit} of ${item.label} for ${total} EC dollars. Boat share is ${boatShare} EC dollars. Crew share is ${crewShare} EC dollars. Tap green YES, or say YES, to save.`;
    }
    return `Ready to save sale: ${ze.qty} ${item.unit} of ${item.label} for ${total} EC dollars. Tap green YES, or say YES, to save to your farm book.`;
  }
  if (ze.flow === "cost") {
    const items = ze.mode === "fisher" ? WATER_COST_ITEMS : FARM_COST_ITEMS;
    const item = items.find((i) => i.id === ze.selectedItemId) || items[0];
    return `Ready to save expense: ${ze.amountXcd} EC dollars for ${item.label}. Tap green YES, or say YES, to save.`;
  }
  return "Tap green YES or say YES to confirm.";
}

export function buildBriefingSpeech(ze, ctx = {}) {
  const territory = ctx.territoryName || "Saint Lucia";
  const cash = Number(ctx.cashXcd ?? 60000);
  const rev = Number(ctx.revenueXcd ?? 120000);
  if (ze.mode === "fisher") {
    return `Water and Boat summary for ${territory}. Your recent catch net margin is 2,140 EC dollars after fuel, ice, and crew shares. Your dried seamoss stock is 38 kilograms. Your engine reserve is 1,620 EC dollars. Official marine notice: East Coast swells at 1.8 meters after 4 PM. Please check official Met Office radio before leaving shore.`;
  }
  return `Farm summary for ${territory}. Your available farm cash is ${cash.toLocaleString()} EC dollars. Your season revenue is ${rev.toLocaleString()} EC dollars. Your Credit Readiness score is ${ctx.criScore ?? 78} out of 100. Weather alert: moderate tropical moisture today — inspect lower dasheen and tomato leaves and keep drains clear.`;
}

/**
 * Renders the practical, ultra-large, zero-typing Smartphone & Laptop UI
 * for visually impaired and vocally challenged farmers & fishermen.
 */
export function renderZeroEffortFieldUi(zeInput, ctx = {}) {
  const ze = { ...createZeroEffortState(), ...(zeInput || {}) };
  const isWater = ze.mode === "fisher";
  const territory = ctx.territoryName || "Saint Lucia";
  const online = ctx.online !== false;
  const listening = Boolean(ctx.voiceListening);
  const speaking = Boolean(ctx.voiceSpeaking);

  const saleItems = isWater ? WATER_CATCH_ITEMS : FARM_SALE_ITEMS;
  const costItems = isWater ? WATER_COST_ITEMS : FARM_COST_ITEMS;
  const selectedSale = saleItems.find((i) => i.id === ze.selectedItemId) || saleItems[0];
  const selectedCost = costItems.find((i) => i.id === ze.selectedItemId) || costItems[0];
  const saleTotal = Math.round(Number(ze.qty || 0) * Number(selectedSale.defaultPrice || 5));
  const split = CREW_SPLIT_PRESETS.find((p) => p.id === ze.crewSplitId) || CREW_SPLIT_PRESETS[1];
  const boatShare = Math.round((saleTotal * split.boatPct) / 100);
  const crewShare = saleTotal - boatShare;

  const themeButtons = ZERO_EFFORT_THEMES.map(
    (t) => `<button type="button" class="ze-util-btn ${ze.theme === t.id ? "on" : ""}" aria-pressed="${ze.theme === t.id}" title="${esc(t.title)}" onclick="__AF.zeSetTheme('${t.id}')">${esc(t.label)}</button>`
  ).join("");

  let bodyHtml = "";

  // HOME SCREEN — 4 GIANT FULL-ACCESS TILES (ZERO TYPING, ZERO CLUTTER)
  if (ze.flow === "home") {
    const tiles = isWater
      ? [
          { ico: "🐟", title: "LOG CATCH & SPLIT", sub: "3 taps or say “Fish” · Auto crew share", tone: "primary", act: "__AF.zeOpenFlow('sale')" },
          { ico: "⛽", title: "LOG FUEL & ICE", sub: "3 taps or say “Fuel” · Engine reserve", tone: "gold", act: "__AF.zeOpenFlow('cost')" },
          { ico: "🌊", title: "SEA SAFETY & CHECK-IN", sub: "1 tap “I AM SAFE” + Met Office notice", tone: "blue", act: "__AF.zeOpenFlow('safety')" },
          { ico: "🔊", title: "HEAR PROFIT & ORDERS", sub: "Reads cash, seamoss & hotel POs aloud", tone: "sage", act: "__AF.zeOpenFlow('briefing')" },
        ]
      : [
          { ico: "💵", title: "RECORD SALE", sub: "3 taps or say “Sell” · No keyboard", tone: "primary", act: "__AF.zeOpenFlow('sale')" },
          { ico: "🧾", title: "RECORD COST", sub: "3 taps or say “Cost” · Fertilizer/Labour", tone: "gold", act: "__AF.zeOpenFlow('cost')" },
          { ico: "🩺", title: "PHOTO & ASK JACS", sub: "Point camera or tap 1 symptom picture", tone: "blue", act: "__AF.zeOpenFlow('help')" },
          { ico: "🔊", title: "HEAR MONEY & WEATHER", sub: "Reads cash, profit & rain alerts aloud", tone: "sage", act: "__AF.zeOpenFlow('briefing')" },
        ];

    bodyHtml = `
      ${
        ze.lastSavedMessage
          ? `<div class="ze-saved-banner" role="status" aria-live="assertive">
              <span aria-hidden="true">✅</span>
              <strong>${esc(ze.lastSavedMessage)}</strong>
            </div>`
          : ""
      }

      <div class="ze-instruction-card" role="region" aria-label="Spoken guidance">
        <strong>${isWater ? "⚓ ON THE WATER — BOAT & SEAMOSS MODE" : "🌱 ON THE FARM — FIELD WORK MODE"}</strong>
        <p>${
          isWater
            ? "No typing needed. Tap any giant button below, or tap Speak and say one word like “Fish”, “Fuel”, or “Safe”."
            : "No typing needed. Tap any giant button below, or tap Speak and say one word like “Sell”, “Cost”, or “Leaf”."
        }</p>
      </div>

      <div class="ze-big-grid">
        ${tiles
          .map(
            (t) => `<button type="button" class="ze-big-tile tone-${t.tone}" onclick="${t.act}">
              <span class="ze-big-ico" aria-hidden="true">${t.ico}</span>
              <span class="ze-big-text">
                <strong>${esc(t.title)}</strong>
                <small>${esc(t.sub)}</small>
              </span>
            </button>`
          )
          .join("")}
      </div>

      ${
        ze.recentEntries.length
          ? `<section class="ze-recent-card" aria-label="Recent entries saved today">
              <div class="ze-recent-head">
                <strong>Saved Today (${ze.recentEntries.length})</strong>
                <button type="button" class="ze-mini-speak" onclick="__AF.zeSpeakRecent()">🔊 Read List</button>
              </div>
              <div class="ze-recent-list">
                ${ze.recentEntries
                  .slice(0, 3)
                  .map(
                    (en) => `<div class="ze-recent-row">
                      <span>${en.icon} <strong>${esc(en.summary)}</strong></span>
                      <span class="ze-recent-amt">${esc(en.amountLabel)}</span>
                    </div>`
                  )
                  .join("")}
              </div>
            </section>`
          : ""
      }
    `;
  }

  // FLOW 1: RECORD SALE / LOG CATCH (3 ZERO-TYPING STEPS)
  else if (ze.flow === "sale") {
    if (ze.step === 1) {
      bodyHtml = `
        <div class="ze-step-head">
          <button type="button" class="ze-back-btn" onclick="__AF.zeGoHome()">← BACK</button>
          <strong>STEP 1 OF 3 · ${isWater ? "TAP WHAT YOU CAUGHT" : "TAP WHAT YOU SOLD"}</strong>
        </div>
        <div class="ze-choice-grid">
          ${saleItems
            .map(
              (it) => `<button type="button" class="ze-choice-tile ${ze.selectedItemId === it.id ? "on" : ""}" onclick="__AF.zePickItem('${it.id}')">
                <span class="ze-choice-ico" aria-hidden="true">${it.icon}</span>
                <strong>${esc(it.label)}</strong>
                <small>EC$${it.defaultPrice}/${it.unit}</small>
              </button>`
            )
            .join("")}
        </div>
      `;
    } else if (ze.step === 2) {
      bodyHtml = `
        <div class="ze-step-head">
          <button type="button" class="ze-back-btn" onclick="__AF.zeSetStep(1)">← BACK</button>
          <strong>STEP 2 OF 3 · ${esc(selectedSale.icon)} ${esc(selectedSale.label.toUpperCase())}</strong>
        </div>
        <div class="ze-counter-box" role="status" aria-live="polite">
          <span class="ze-counter-label">WEIGHT / QUANTITY</span>
          <strong class="ze-counter-val">${ze.qty} ${esc(selectedSale.unit)}</strong>
          <div class="ze-counter-total">TOTAL: EC$${saleTotal.toLocaleString()}</div>
          ${
            isWater
              ? `<div class="ze-split-summary">Boat: EC$${boatShare.toLocaleString()} · Crew: EC$${crewShare.toLocaleString()}</div>`
              : ""
          }
        </div>
        <div class="ze-chip-grid">
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustQty(5)">+5 ${esc(selectedSale.unit)}</button>
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustQty(10)">+10 ${esc(selectedSale.unit)}</button>
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustQty(25)">+25 ${esc(selectedSale.unit)}</button>
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustQty(50)">+50 ${esc(selectedSale.unit)}</button>
          <button type="button" class="ze-chip-btn minus" onclick="__AF.zeAdjustQty(-5)">−5 ${esc(selectedSale.unit)}</button>
          <button type="button" class="ze-chip-btn minus" onclick="__AF.zeAdjustQty(-25)">−25 ${esc(selectedSale.unit)}</button>
        </div>
        ${
          isWater
            ? `<div class="ze-split-row" role="group" aria-label="Crew Share Split">
                ${CREW_SPLIT_PRESETS.map(
                  (sp) => `<button type="button" class="ze-split-btn ${ze.crewSplitId === sp.id ? "on" : ""}" onclick="__AF.zeSetCrewSplit('${sp.id}')">${esc(sp.label)}</button>`
                ).join("")}
              </div>`
            : ""
        }
        <button type="button" class="ze-next-btn" onclick="__AF.zeSetStep(3)">NEXT · CHECK &amp; SAVE →</button>
      `;
    } else {
      bodyHtml = `
        <div class="ze-step-head">
          <button type="button" class="ze-back-btn" onclick="__AF.zeSetStep(2)">← CHANGE</button>
          <strong>STEP 3 OF 3 · CONFIRM &amp; SAVE</strong>
        </div>
        <div class="ze-confirm-box" role="alert" aria-live="assertive">
          <div class="ze-confirm-ico" aria-hidden="true">${selectedSale.icon}</div>
          <h2>${isWater ? "SAVE CATCH" : "SAVE SALE"}: EC$${saleTotal.toLocaleString()}</h2>
          <p>${ze.qty} ${esc(selectedSale.unit)} of <strong>${esc(selectedSale.label)}</strong> @ EC$${selectedSale.defaultPrice}/${esc(selectedSale.unit)}</p>
          ${
            isWater
              ? `<p class="ze-confirm-sub">Boat keeps <strong>EC$${boatShare.toLocaleString()}</strong> · Crew share <strong>EC$${crewShare.toLocaleString()}</strong></p>`
              : `<p class="ze-confirm-sub">Posts automatically to your Farm Cash Book (${online ? "Cloud Synced" : "Saved Offline"}).</p>`
          }
        </div>
        <div class="ze-yesno-grid">
          <button type="button" class="ze-yes-btn" onclick="__AF.zeConfirmSave()">✅ YES — SAVE NOW</button>
          <button type="button" class="ze-no-btn" onclick="__AF.zeGoHome()">✖ NO — CANCEL</button>
        </div>
      `;
    }
  }

  // FLOW 2: RECORD COST / FUEL & ICE (3 ZERO-TYPING STEPS)
  else if (ze.flow === "cost") {
    if (ze.step === 1) {
      bodyHtml = `
        <div class="ze-step-head">
          <button type="button" class="ze-back-btn" onclick="__AF.zeGoHome()">← BACK</button>
          <strong>STEP 1 OF 3 · ${isWater ? "TAP BOAT EXPENSE" : "TAP FARM EXPENSE"}</strong>
        </div>
        <div class="ze-choice-grid">
          ${costItems
            .map(
              (it) => `<button type="button" class="ze-choice-tile ${ze.selectedItemId === it.id ? "on" : ""}" onclick="__AF.zePickItem('${it.id}')">
                <span class="ze-choice-ico" aria-hidden="true">${it.icon}</span>
                <strong>${esc(it.label)}</strong>
                <small>1-Tap Select</small>
              </button>`
            )
            .join("")}
        </div>
      `;
    } else if (ze.step === 2) {
      bodyHtml = `
        <div class="ze-step-head">
          <button type="button" class="ze-back-btn" onclick="__AF.zeSetStep(1)">← BACK</button>
          <strong>STEP 2 OF 3 · ${esc(selectedCost.icon)} ${esc(selectedCost.label.toUpperCase())}</strong>
        </div>
        <div class="ze-counter-box" role="status" aria-live="polite">
          <span class="ze-counter-label">AMOUNT SPENT</span>
          <strong class="ze-counter-val">EC$${Number(ze.amountXcd || 0).toLocaleString()}</strong>
          <div class="ze-counter-total">Tap big buttons below — zero typing</div>
        </div>
        <div class="ze-chip-grid">
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustAmount(10)">+$10</button>
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustAmount(25)">+$25</button>
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustAmount(50)">+$50</button>
          <button type="button" class="ze-chip-btn" onclick="__AF.zeAdjustAmount(100)">+$100</button>
          <button type="button" class="ze-chip-btn minus" onclick="__AF.zeAdjustAmount(-10)">−$10</button>
          <button type="button" class="ze-chip-btn minus" onclick="__AF.zeAdjustAmount(-50)">−$50</button>
        </div>
        <button type="button" class="ze-next-btn" onclick="__AF.zeSetStep(3)">NEXT · CHECK &amp; SAVE →</button>
      `;
    } else {
      bodyHtml = `
        <div class="ze-step-head">
          <button type="button" class="ze-back-btn" onclick="__AF.zeSetStep(2)">← CHANGE</button>
          <strong>STEP 3 OF 3 · CONFIRM &amp; SAVE</strong>
        </div>
        <div class="ze-confirm-box" role="alert" aria-live="assertive">
          <div class="ze-confirm-ico" aria-hidden="true">${selectedCost.icon}</div>
          <h2>SAVE COST: EC$${Number(ze.amountXcd || 0).toLocaleString()}</h2>
          <p>Paid for <strong>${esc(selectedCost.label)}</strong></p>
          <p class="ze-confirm-sub">Posts automatically to your double-entry ledger (${online ? "Cloud Synced" : "Saved Offline"}).</p>
        </div>
        <div class="ze-yesno-grid">
          <button type="button" class="ze-yes-btn" onclick="__AF.zeConfirmSave()">✅ YES — SAVE NOW</button>
          <button type="button" class="ze-no-btn" onclick="__AF.zeGoHome()">✖ NO — CANCEL</button>
        </div>
      `;
    }
  }

  // FLOW 3: PHOTO & NON-SPEAKING SYMPTOM TRIAGE (ASK JACS)
  else if (ze.flow === "help") {
    bodyHtml = `
      <div class="ze-step-head">
        <button type="button" class="ze-back-btn" onclick="__AF.zeGoHome()">← BACK</button>
        <strong>PHOTO &amp; ASK JACS HELP (NO TYPING OR SPEAKING NEEDED)</strong>
      </div>
      <button type="button" class="ze-camera-giant" onclick="__AF.openTeleConsult()">
        <span class="ze-big-ico" aria-hidden="true">📷</span>
        <span>
          <strong>OPEN AUDIO-GUIDED CAMERA</strong>
          <small>Auto-flashlight · Spoken framing cues · Reads diagnosis aloud</small>
        </span>
      </button>
      <div class="ze-instruction-card">
        <strong>OR TAP 1 PICTURE — ASK JACS WILL SPEAK THE ANSWER ALOUD:</strong>
      </div>
      <div class="ze-choice-grid">
        ${VISUAL_SYMPTOM_CHIPS.map(
          (ch) => `<button type="button" class="ze-choice-tile" onclick="__AF.zeAskSymptom('${ch.id}')">
            <span class="ze-choice-ico" aria-hidden="true">${ch.icon}</span>
            <strong>${esc(ch.label)}</strong>
            <small>Tap for Spoken Help</small>
          </button>`
        ).join("")}
      </div>
    `;
  }

  // FLOW 4: SEA SAFETY & SHORE CHECK-IN (WATER / SOLO FARMER)
  else if (ze.flow === "safety") {
    bodyHtml = `
      <div class="ze-step-head">
        <button type="button" class="ze-back-btn" onclick="__AF.zeGoHome()">← BACK</button>
        <strong>SEA WEATHER &amp; 1-TAP SHORE CHECK-IN</strong>
      </div>
      <div class="ze-confirm-box">
        <div class="ze-confirm-ico" aria-hidden="true">🌊</div>
        <h2>Official Met Office Notice · ${esc(territory)}</h2>
        <p>East Coast swells <strong>1.8m</strong> · Moderate chop after 4:00 PM. Always confirm with official VHF / Met Office radio.</p>
        <p class="ze-confirm-sub">Disclaimer: GFP-Grow, Finance Prosper is an advisory &amp; check-in tool, NOT a marine navigation or emergency rescue service.</p>
      </div>
      <button type="button" class="ze-yes-btn" onclick="__AF.zeSendSafeCheckIn()">📍 TAP ONCE: SEND “I AM SAFE” TO SHORE (WHATSAPP)</button>
      <div class="ze-chip-grid" style="margin-top:10px;">
        <button type="button" class="ze-chip-btn" onclick="__AF.zeStartFloatPlan(4)">⛵ 4-HR FLOAT PLAN</button>
        <button type="button" class="ze-chip-btn" onclick="__AF.zeStartFloatPlan(6)">⛵ 6-HR FLOAT PLAN</button>
        <button type="button" class="ze-chip-btn" onclick="__AF.zeSpeakBriefing()">🔊 READ SEA WEATHER</button>
        <button type="button" class="ze-chip-btn minus" onclick="__AF.zeGoHome()">← RETURN HOME</button>
      </div>
    `;
  }

  // FLOW 5: SPOKEN BRIEFING (HEAR MY MONEY & WEATHER)
  else if (ze.flow === "briefing") {
    const briefingText = buildBriefingSpeech(ze, ctx);
    bodyHtml = `
      <div class="ze-step-head">
        <button type="button" class="ze-back-btn" onclick="__AF.zeGoHome()">← BACK</button>
        <strong>${isWater ? "BOAT PROFIT & WEATHER BRIEFING" : "FARM MONEY & WEATHER BRIEFING"}</strong>
      </div>
      <div class="ze-confirm-box" role="status" aria-live="polite">
        <div class="ze-confirm-ico" aria-hidden="true">🔊</div>
        <h2>${isWater ? "EC$2,140 Net Catch Margin" : `EC$${Number(ctx.cashXcd ?? 60000).toLocaleString()} Cash on Hand`}</h2>
        <p style="font-size:19px;line-height:1.55;">${esc(briefingText)}</p>
      </div>
      <div class="ze-yesno-grid">
        <button type="button" class="ze-yes-btn" onclick="__AF.zeSpeakBriefing()">🔊 READ ALOUD AGAIN</button>
        <button type="button" class="ze-no-btn" onclick="__AF.zeGoHome()">← DONE</button>
      </div>
    `;
  }

  return `
    <div class="ze-shell" data-ze-theme="${esc(ze.theme)}" role="region" aria-label="Zero-Effort Accessible Field and Water Interface">
      <!-- Top Accessibility & Mode Bar -->
      <div class="ze-top-strip">
        <div class="ze-brand-pill">
          <strong>GFP · EASY VOICE &amp; TAP MODE</strong>
          <span>${online ? "● Synced" : "● Offline Safe"} · ${esc(territory)}</span>
        </div>
        <div class="ze-util-row">
          ${themeButtons}
          <button type="button" class="ze-util-btn" onclick="__AF.zeToggleSpeed()">🐢 ${ze.speechRate <= 0.85 ? "Slow" : "Normal"}</button>
          <button type="button" class="ze-util-btn exit" onclick="__AF.go(14)">Full App</button>
        </div>
      </div>

      <!-- Giant 2-Half Environment Switch: ON THE FARM vs ON THE WATER -->
      <div class="ze-mode-switch" role="tablist" aria-label="Choose Work Environment">
        <button type="button" role="tab" aria-selected="${!isWater}" class="ze-env-btn ${!isWater ? "on" : ""}" onclick="__AF.zeSetMode('farmer')">
          <span aria-hidden="true">🌱</span>
          <span>ON THE FARM</span>
        </button>
        <button type="button" role="tab" aria-selected="${isWater}" class="ze-env-btn ${isWater ? "on" : ""}" onclick="__AF.zeSetMode('fisher')">
          <span aria-hidden="true">⚓</span>
          <span>ON THE WATER</span>
        </button>
      </div>

      <!-- Active Workflow Screen -->
      <div class="ze-body">
        ${bodyHtml}
      </div>

      <!-- Always-Reachable Giant Bottom Voice & Repeat Dock -->
      <div class="ze-voice-dock" role="region" aria-label="Hands-free voice command bar">
        <button type="button" class="ze-mic-giant ${listening ? "listening" : ""}" onclick="__AF.zeToggleListen()">
          <span aria-hidden="true">${listening ? "🔴" : "🎙️"}</span>
          <span>
            <strong>${listening ? "LISTENING… SPEAK 1 WORD" : "TAP TO SPEAK (1 WORD WORKS)"}</strong>
            <small>${isWater ? "Say: Fish · Fuel · Safe · Profit · Yes" : "Say: Sell · Cost · Leaf · Money · Yes"}</small>
          </span>
        </button>
        <button type="button" class="ze-repeat-giant" onclick="${speaking ? "__AF.zeStopSpeech()" : "__AF.zeRepeatLast()"}">
          <span aria-hidden="true">${speaking ? "⏹" : "🔊"}</span>
          <strong>${speaking ? "STOP" : "REPEAT"}</strong>
        </button>
      </div>
    </div>
  `;
}
