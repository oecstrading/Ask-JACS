/**
 * AskJACS Voice Assistant, Hearing Captions & Low-Vision Accessibility Engine
 * Designed specifically for older Caribbean farmers, low-vision growers,
 * hard-of-hearing users, and hands-free field work.
 */

export const A11Y_STORAGE_KEY = "askfordy-a11y-v1";

export const VISION_TEXT_SCALES = [100, 125, 150, 175];

export const WCAG_AAA_THEMES = [
  { id: "standard", label: "Standard Farm OS", desc: "Warm Alabaster & Forest Emerald" },
  { id: "daylight", label: "High-Contrast Daylight (AAA)", desc: "Pure Black on White (7:1+ outdoor sun)" },
  { id: "night", label: "High-Contrast Night (AAA)", desc: "Yellow & White on Pure Black (cataract & low-vision)" },
  { id: "amber", label: "Amber Low-Glare (AAA)", desc: "Warm Amber on Deep Charcoal (zero harsh glare)" },
];

export const DEFAULT_A11Y_PREFS = {
  visionFirstMode: false, // One-tap Vision-First single-column 20-22px UI + 56-64px touch targets
  textScale: 100, // 100 | 125 | 150 | 175 (legacy 120/140/160 supported)
  contrast: "standard", // "standard" | "daylight" | "night" | "amber" (legacy "high" | "dark" supported)
  easyMode: false, // Extra-large touch targets & bold outlines
  autoReadAnswers: true, // Automatically read AskJACS replies aloud
  announceScale: true, // Automatically announce Digital Scale weight & total aloud
  speechRate: 0.9, // 0.65 .. 1.3 (0.90 is clear and unhurried for older ears)
  speechPitch: 0.95, // 0.8 .. 1.2
  speechVolume: 1.0, // 0.5 .. 1.0
  voiceUri: "", // Preferred SpeechSynthesisVoice.voiceURI
  liveCaptions: true, // Large high-contrast visual caption bar for hearing support
  hapticsEnabled: true, // navigator.vibrate feedback on taps, voice capture & shutter
  wakePhraseEnabled: false, // Optional continuous "Hey JACS" / "Ask JACS" listening
  audioGuidedCamera: true, // Spoken brightness & focus guidance in Live Field Consult camera
  extensionWhatsApp: "", // Optional saved Extension Officer / Co-op WhatsApp number
  extensionEmail: "", // Optional saved Extension Officer / Buyer Gmail address
};

const HAPTIC_PATTERNS = {
  tap: 22,
  voice: [35, 25, 35],
  shutter: [40, 28, 70],
  confirm: [45, 35, 85],
  alert: [80, 40, 80, 40, 110],
};

export function triggerHaptic(kind = "tap", enabled = true) {
  if (!enabled) return false;
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      return Boolean(navigator.vibrate(HAPTIC_PATTERNS[kind] || HAPTIC_PATTERNS.tap));
    } catch {
      return false;
    }
  }
  return false;
}

export function announceScreenReader(message = "", priority = "polite") {
  if (typeof document === "undefined") return;
  const text = String(message || "").trim();
  if (!text) return;
  const id = priority === "assertive" ? "srAnnouncerAssertive" : "srAnnouncerPolite";
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = "";
  setTimeout(() => {
    el.textContent = text;
  }, 30);
}

export function normalizeContrastTheme(raw = "standard") {
  if (raw === "high") return "daylight";
  if (raw === "dark") return "night";
  if (["standard", "daylight", "night", "amber"].includes(raw)) return raw;
  return "standard";
}

export function loadA11yPrefs() {
  try {
    const raw = localStorage.getItem(A11Y_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_A11Y_PREFS };
    const parsed = JSON.parse(raw);
    const numScale = Number(parsed.textScale);
    const allowedScales = [100, 120, 125, 140, 150, 160, 175];
    return {
      ...DEFAULT_A11Y_PREFS,
      ...parsed,
      visionFirstMode: Boolean(parsed.visionFirstMode),
      textScale: allowedScales.includes(numScale) ? numScale : 100,
      contrast: normalizeContrastTheme(parsed.contrast),
      speechRate: Math.min(1.3, Math.max(0.65, Number(parsed.speechRate) || 0.9)),
      speechPitch: Math.min(1.2, Math.max(0.8, Number(parsed.speechPitch) || 0.95)),
      speechVolume: Math.min(1, Math.max(0.5, Number(parsed.speechVolume) || 1)),
    };
  } catch {
    return { ...DEFAULT_A11Y_PREFS };
  }
}

export function saveA11yPrefs(prefs) {
  try {
    localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage quota errors
  }
}

export function applyAccessibilityToDocument(prefs = DEFAULT_A11Y_PREFS) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const contrast = normalizeContrastTheme(prefs.contrast || "standard");
  root.setAttribute("data-vision-first", prefs.visionFirstMode ? "on" : "off");
  root.setAttribute("data-text-scale", String(prefs.textScale || 100));
  root.setAttribute("data-contrast", contrast);
  root.setAttribute("data-easy-mode", prefs.easyMode || prefs.visionFirstMode ? "on" : "off");
  root.setAttribute("data-captions", prefs.liveCaptions ? "on" : "off");
}

/**
 * Formats Caribbean agricultural & currency text for crisp, natural speech output.
 */
export function formatTextForSpeech(text = "") {
  return String(text || "")
    .replace(/[*_#`~>]+/g, " ")
    .replace(/https?:\/\/\S+/g, "link")
    .replace(/EC\$\s*([\d,]+(?:\.\d+)?)/gi, "$1 Eastern Caribbean dollars")
    .replace(/XCD\s*([\d,]+(?:\.\d+)?)/gi, "$1 Eastern Caribbean dollars")
    .replace(/US\$\s*([\d,]+(?:\.\d+)?)/gi, "$1 U S dollars")
    .replace(/USD\s*([\d,]+(?:\.\d+)?)/gi, "$1 U S dollars")
    .replace(/\blbs?\b/gi, "pounds")
    .replace(/\bkgs?\b/gi, "kilograms")
    .replace(/\bpH\b/g, "P H")
    .replace(/\bOECS\b/g, "O E C S")
    .replace(/\bCARICOM\b/g, "Caricom")
    .replace(/\bIPM\b/g, "I P M")
    .replace(/\bGIS\b/g, "G I S")
    .replace(/\bPOS\b/g, "point of sale")
    .replace(/\bET0\b/g, "evapotranspiration")
    .replace(/[•·|—–]/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
}

export function isSpeechSynthesisSupported() {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function isSpeechRecognitionSupported() {
  return (
    typeof window !== "undefined" &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
  );
}

export function getAvailableVoices(voicePrefix = "en") {
  if (!isSpeechSynthesisSupported()) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  const prefix = String(voicePrefix || "en").toLowerCase();
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  const pool = matching.length ? matching : voices.filter((v) => /^en/i.test(v.lang));
  return pool.sort((a, b) => {
    const score = (v) =>
      (/natural|neural|google|samantha|daniel|thomas|amelie|monica|paulina|karen|serena/i.test(v.name) ? 2 : 0) +
      (v.localService ? 1 : 0);
    return score(b) - score(a);
  });
}

export function stopSpeaking() {
  if (isSpeechSynthesisSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}

export function speakText(rawText, prefs = DEFAULT_A11Y_PREFS, callbacks = {}, langMeta = null) {
  const clean = formatTextForSpeech(rawText);
  if (!clean) return false;

  callbacks.onCaption?.(rawText);

  if (!isSpeechSynthesisSupported()) {
    callbacks.onEnd?.();
    return false;
  }

  stopSpeaking();
  const utter = new SpeechSynthesisUtterance(clean);
  const ttsLang = langMeta?.ttsLang || "en-GB";
  const voicePrefix = langMeta?.voicePrefix || "en";
  utter.lang = ttsLang;
  utter.rate = Math.min(1.3, Math.max(0.65, Number(prefs.speechRate) || 0.9));
  utter.pitch = Math.min(1.2, Math.max(0.8, Number(prefs.speechPitch) || 0.95));
  utter.volume = Math.min(1, Math.max(0.5, Number(prefs.speechVolume) || 1));

  const voices = getAvailableVoices(voicePrefix);
  if (prefs.voiceUri) {
    const allVoices = window.speechSynthesis.getVoices() || [];
    const picked = allVoices.find((v) => v.voiceURI === prefs.voiceUri);
    if (picked && picked.lang.toLowerCase().startsWith(voicePrefix)) {
      utter.voice = picked;
    } else if (voices.length) {
      utter.voice = voices[0];
    }
  } else if (voices.length) {
    utter.voice = voices[0];
  }

  utter.onstart = () => callbacks.onStart?.(clean);
  utter.onend = () => callbacks.onEnd?.();
  utter.onerror = () => callbacks.onEnd?.();

  try {
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    callbacks.onEnd?.();
    return false;
  }
}

let activeRecognition = null;

export function stopVoiceListening() {
  if (activeRecognition) {
    try {
      activeRecognition.stop();
    } catch {
      // ignore
    }
    activeRecognition = null;
  }
}

export function startVoiceListening({
  lang = "en-GB",
  onInterim,
  onFinal,
  onError,
  onEnd,
} = {}) {
  if (!isSpeechRecognitionSupported()) {
    onError?.(
      "Voice microphone is not supported in this browser. Use Chrome, Edge, or Safari on mobile or desktop."
    );
    return false;
  }

  stopVoiceListening();
  stopSpeaking();

  const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const rec = new Rec();
  rec.lang = lang;
  rec.continuous = false;
  rec.interimResults = true;
  rec.maxAlternatives = 1;

  let finalTranscript = "";
  let delivered = false;

  rec.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i += 1) {
      const piece = event.results[i][0]?.transcript || "";
      if (event.results[i].isFinal) {
        finalTranscript += piece;
      } else {
        interim += piece;
      }
    }
    const preview = (finalTranscript || interim).trim();
    if (preview) onInterim?.(preview);
    if (finalTranscript.trim() && !delivered) {
      delivered = true;
      onFinal?.(finalTranscript.trim());
    }
  };

  rec.onerror = (e) => {
    const code = e?.error || "unknown";
    if (code === "not-allowed") {
      onError?.("Microphone permission was denied. Allow microphone access in your browser settings.");
    } else if (code === "no-speech") {
      onError?.("No voice detected. Tap the microphone and speak clearly close to your phone.");
    } else if (code !== "aborted") {
      onError?.(`Voice listening paused (${code}). Tap the microphone to try again.`);
    }
  };

  rec.onend = () => {
    activeRecognition = null;
    if (!delivered && finalTranscript.trim()) {
      delivered = true;
      onFinal?.(finalTranscript.trim());
    }
    onEnd?.();
  };

  activeRecognition = rec;
  try {
    rec.start();
    return true;
  } catch (err) {
    activeRecognition = null;
    onError?.(err?.message || "Could not start voice microphone.");
    return false;
  }
}

/**
 * Natural-language Voice Command Parser so older farmers can control the entire app
 * or log farm transactions purely by speaking.
 *
 * Returns a structured intent:
 *  - { type: "navigate", target: "home"|"workflow"|"scale"|"ledger"|"tasks"|"gis"|"hub"|"standards"|"academy"|"plans", step?: string }
 *  - { type: "log_expense", amount: number, category: string, stage: string, notes: string }
 *  - { type: "scale_demo" }
 *  - { type: "read_summary" }
 *  - { type: "open_share", channel?: "whatsapp"|"gmail"|"qr"|"meet"|"teams" }
 *  - { type: "open_a11y" }
 *  - { type: "adjust_a11y", patch: object, spokenConfirmation: string }
 *  - { type: "stop_speaking" }
 *  - { type: "ask_fordy", question: string }
 */
export function parseVoiceCommand(rawTranscript = "") {
  const original = String(rawTranscript || "").trim();
  const s = original
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[?!.,]+$/g, "")
    .trim();
  if (!s) return { type: "noop" };

  // 1. Stop speaking (EN / FR / ES / Kwéyòl)
  if (/^(stop|quiet|be quiet|silence|stop talking|stop reading|mute|arrete|stoppe|silencio|detente|wete|pe bouch)\b/.test(s)) {
    return { type: "stop_speaking" };
  }

  // 1b. Switch language by voice
  if (/(switch to|speak|change to|use|parle|en|an)\s+(french|francais|fwanse)\b|^francais$|^french$/.test(s)) {
    return { type: "set_language", langId: "fr" };
  }
  if (/(switch to|speak|change to|use|habla|en|an)\s+(spanish|espanol|panyol)\b|^espanol$|^spanish$/.test(s)) {
    return { type: "set_language", langId: "es" };
  }
  if (/(switch to|speak|change to|use|pale|en|an)\s+(st\.?\s*lucia\s*)?(creole|kerole|kweyol|patois|patwa)\b|kweyol|kerole/.test(s)) {
    return { type: "set_language", langId: "acf" };
  }
  if (/(switch to|speak|change to|use|en|an)\s+(english|anglais|ingles|angle)\b|^english$/.test(s)) {
    return { type: "set_language", langId: "en" };
  }

  // 2. Voice-controlled accessibility adjustments (EN / FR / ES / Kwéyòl)
  if (/(bigger|larger|increase)\s+(text|font|letters|words)|zoom in|texte plus grand|texto m[aá]s grande|pli gwo l[eè]t/.test(s)) {
    return {
      type: "adjust_a11y",
      action: "increase_text",
      spokenConfirmation: "Increased text size so it is easier to read.",
    };
  }
  if (/(smaller|decrease|normal)\s+(text|font|letters|words)|reset text|texte plus petit|texto m[aá]s peque[nñ]o|pli piti l[eè]t/.test(s)) {
    return {
      type: "adjust_a11y",
      action: "decrease_text",
      spokenConfirmation: "Reduced text size.",
    };
  }
  if (/high contrast|dark mode|bright mode|black background|haut contraste|alto contraste|l[eè]t fons[eé]/.test(s)) {
    const dark = /dark|black|noir|negro|nw[eè]/.test(s);
    return {
      type: "adjust_a11y",
      patch: { contrast: dark ? "dark" : "high" },
      spokenConfirmation: dark
        ? "Switched to high contrast dark mode."
        : "Switched to high contrast light mode.",
    };
  }
  if (/standard (colors|colours|contrast|mode)|normal contrast/.test(s)) {
    return {
      type: "adjust_a11y",
      patch: { contrast: "standard" },
      spokenConfirmation: "Restored standard contrast.",
    };
  }
  if (/speak slower|talk slower|slower voice|slow down|parle plus lentement|habla m[aá]s lento|pal[eé] pli dousman/.test(s)) {
    return {
      type: "adjust_a11y",
      action: "slower_voice",
      spokenConfirmation: "Slowed down my voice so every word is clear.",
    };
  }
  if (/speak faster|talk faster|faster voice|speed up/.test(s)) {
    return {
      type: "adjust_a11y",
      action: "faster_voice",
      spokenConfirmation: "Increased voice speed slightly.",
    };
  }
  if (/senior mode|easy mode|big buttons|large buttons|mode facile|modo f[aá]cil|gran moun/.test(s)) {
    return {
      type: "adjust_a11y",
      patch: { easyMode: true, textScale: 140, liveCaptions: true },
      spokenConfirmation: "Turned on Senior Easy Mode with extra-large text, bigger buttons, and live captions.",
    };
  }
  if (/(open|show|ouvrir|abrir|wouv[eè]).*(accessibility|voice settings|vision settings|hearing settings|voix|visi[oó]n|vwa)/.test(s)) {
    return { type: "open_a11y" };
  }

  // 3. Share, QR code, WhatsApp, Gmail, Google Meet, Microsoft Teams
  if (/\b(qr code|show qr|scan code|share app|share ask jacs|share askjacs|share ask fordy|share askfordy|code qr|c[oó]digo qr|pataj[eé]|partager|compartir)\b/.test(s) && !/whatsapp|gmail|meet|teams/.test(s)) {
    return { type: "open_share", channel: "qr" };
  }
  if (/\b(whatsapp|whats app|send on whatsapp|share on whatsapp|message buyer|partager sur whatsapp|compartir en whatsapp|pataj[eé] anl[eè] whatsapp)\b/.test(s)) {
    return { type: "open_share", channel: "whatsapp" };
  }
  if (/\b(gmail|send email|email report|share by email|envoyer par gmail|enviar por gmail)\b/.test(s)) {
    return { type: "open_share", channel: "gmail" };
  }
  if (/\b(google meet|video call|call extension|microsoft teams|teams meeting|vid[eé]o|videollamada)\b/.test(s)) {
    return { type: "open_share", channel: /teams/.test(s) ? "teams" : "meet" };
  }

  // 4. Quick Voice Expense Logging (EN / FR / ES / Kwéyòl)
  const expMatch = s.match(
    /(?:log|record|add|spent|paid|buy|bought|enregistrer|d[eé]pense|d[eé]pans|registrar|gasto|gast[eé])\s+(?:an?\s+|une?\s+)?(?:expense\s+(?:of\s+)?|d[eé]pense\s+(?:de\s+)?)?(?:ec\$?|xcd|\$)?\s*(\d+(?:\.\d{1,2})?)\s*(?:dollars?|dola|ec|xcd)?\s*(?:for|on|to|pour|de|en|para|pou)?\s*(.+)?/i
  );
  if (expMatch && !/loan|deposit|pr[eê]t|pr[eé]stamo|pw[eé]/.test(s)) {
    const amount = Number(expMatch[1]);
    const item = (expMatch[2] || "field inputs").trim();
    if (Number.isFinite(amount) && amount > 0) {
      let stage = "cultivation";
      if (/plow|clear|tractor|lime|drain|land|bed|t[eè]|terre|tierra/.test(item)) stage = "land_prep";
      else if (/harvest|reap|crate|bag|haul|transport|truck|r[eé]colte|cosecha|r[eé]k[oò]lt/.test(item)) stage = "harvest";
      return {
        type: "log_expense",
        amount,
        stage,
        category: item.slice(0, 50),
        notes: `Voice log: ${original}`,
      };
    }
  }

  // 5. Read live farm profit, cash, nutrition & food import bill summary aloud
  if (
    /(read|tell|check|what is|how much|lire|leer|li).*(profit|income|balance|cash|summary|ledger|import bill|nutrition|servings|bilan|ganancia|resumen|pwofi)/.test(
      s
    )
  ) {
    return { type: "read_summary" };
  }

  // 6. Navigation & Workflow Stage Commands (EN / FR / ES / Kwéyòl)
  if (/\b(weigh|scale|sell produce|sell crop|weigh and sell|point of sale|peser et vendre|balance|pesar y vender|balanza|p[eé]z[eé]|balans)\b/.test(s)) {
    return { type: "navigate", target: "scale", step: "weigh_sell" };
  }
  if (/\b(reconcile|cash drawer|bank deposit|deposit cash|collect invoice|cash and bank|caisse et banque|caja y banco|kach|labank)\b/.test(s)) {
    return { type: "navigate", target: "workflow", step: "cash_bank" };
  }
  if (/\b(pay loan|loans|credit repayment|input credit|pr[eê]ts|pr[eé]stamos|p[eè]y[eé] pw[eé])\b/.test(s)) {
    return { type: "navigate", target: "workflow", step: "loans" };
  }
  if (/\b(savings|replanting reserve|save money|rollover|close season|[eé]pargne|ahorro|sov[eé] lajan)\b/.test(s)) {
    return { type: "navigate", target: "workflow", step: "save_reinvest" };
  }
  if (/\b(land prep|prepare land|pr[eé]paration|preparaci[oó]n|pw[eé]paw[eé] t[eè])\b/.test(s) && s.length < 40) {
    return { type: "navigate", target: "workflow", step: "land_prep" };
  }
  if (/\b(buy plants|buy seedlings|open workflow|farm workflow|parcours|flujo|twavay jaden)\b/.test(s) && s.length < 45) {
    return { type: "navigate", target: "workflow", step: "buy_plants" };
  }
  if (/\b(open ledger|show ledger|farm ledger|my accounts|journal agricole|libro agr[ií]cola|liv lajan)\b/.test(s)) {
    return { type: "navigate", target: "ledger" };
  }
  if (/\b(field tasks|open tasks|my tasks|notebook|t[aâ]ches|tareas|kay[eé] jaden)\b/.test(s)) {
    return { type: "navigate", target: "tasks" };
  }
  if (/\b(open map|satellite map|google earth|street view|my plot|check weather|gis|ouvrir la carte|carte|abrir mapa|mapa|wouv[eè] kat|sat[eé]lit)\b/.test(s)) {
    return { type: "navigate", target: "gis" };
  }
  if (/\b(open academy|training|school|backyard garden|greenhouse project|livestock|acad[eé]mie|academia|l[eé]k[oò]l)\b/.test(s) && s.length < 45) {
    return { type: "navigate", target: "academy" };
  }
  if (/\b(oecs hub|ministry|territories)\b/.test(s) && s.length < 35) {
    return { type: "navigate", target: "hub" };
  }
  if (/\b(open encyclopedia|encyclopedia|disease guide|pest guide|black sigatoka|moko|mastitis|coccidiosis|encyclopedie|enciclopedia|gid maladi|maladi)\b/.test(s) && s.length < 50) {
    return { type: "navigate", target: "encyclopedia" };
  }
  if (/\b(open marketplace|marketplace|agri.?marketplace|harvest directory|list product|post harvest|buy produce|marche agricole|mercado agricola|mache jaden)\b/.test(s) && s.length < 50) {
    return { type: "navigate", target: "marketplace" };
  }
  if (/\b(go home|ask jacs home|askjacs home|ask fordy home|accueil|inicio|lakay)\b/.test(s)) {
    return { type: "navigate", target: "home" };
  }

  // 7. Everything else is a real agricultural question for Ask JACS AI!
  return { type: "ask_fordy", question: original };
}
