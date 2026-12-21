/**
 * AskFordy Offline ISO/IEC 18004 QR Code Generator (Byte Mode, ECC Level M)
 * + WhatsApp, Gmail, Google Meet, Google Calendar, Microsoft Teams & SMS Share Hub
 * + AI-Ready Zero-Typing Message Drafts for Caribbean Farmers.
 */

// ============================================================
// PURE-JS ISO/IEC 18004 QR CODE ENCODER (VERSIONS 1..6, ECC M)
// Works 100% offline with zero external CDN or API calls.
// ============================================================

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i += 1) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i += 1) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a, b) {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function rsGeneratorPoly(degree) {
  let poly = [1];
  for (let i = 0; i < degree; i += 1) {
    const next = new Array(poly.length + 1).fill(0);
    for (let j = 0; j < poly.length; j += 1) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], GF_EXP[i]);
    }
    poly = next;
  }
  return poly;
}

function rsEncode(data, ecLen) {
  const gen = rsGeneratorPoly(ecLen);
  const res = new Uint8Array(data.length + ecLen);
  res.set(data);
  for (let i = 0; i < data.length; i += 1) {
    const factor = res[i];
    if (factor !== 0) {
      for (let j = 0; j < gen.length; j += 1) {
        res[i + j] ^= gfMul(gen[j], factor);
      }
    }
  }
  return Array.from(res.slice(data.length));
}

// Version specs for Error Correction Level M (15% recovery)
// [version, size, totalDataBytes, ecPerBlock, numBlocks, alignmentCoords]
const QR_VERSIONS_M = [
  { v: 1, size: 21, dataBytes: 16, ecPerBlock: 10, blocks: 1, align: [] },
  { v: 2, size: 25, dataBytes: 28, ecPerBlock: 16, blocks: 1, align: [6, 18] },
  { v: 3, size: 29, dataBytes: 44, ecPerBlock: 26, blocks: 1, align: [6, 22] },
  { v: 4, size: 33, dataBytes: 64, ecPerBlock: 18, blocks: 2, align: [6, 26] },
  { v: 5, size: 37, dataBytes: 86, ecPerBlock: 24, blocks: 2, align: [6, 30] },
  { v: 6, size: 41, dataBytes: 108, ecPerBlock: 16, blocks: 4, align: [6, 34] },
];

// Precomputed 15-bit BCH(15,5) format strings for ECC Level M (00) + mask 0..7, XORed with 0x5412
const FORMAT_BITS_M = [
  0x5412, 0x5125, 0x5e7c, 0x5b4b, 0x45f9, 0x40ce, 0x4f97, 0x4aa0,
];

function encodeBytePayload(bytes, spec) {
  const bits = [];
  const pushBits = (val, len) => {
    for (let i = len - 1; i >= 0; i -= 1) {
      bits.push((val >>> i) & 1);
    }
  };

  // Mode indicator 0100 (Byte), length (8 bits for versions 1..9)
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  const maxBits = spec.dataBytes * 8;
  const term = Math.min(4, maxBits - bits.length);
  pushBits(0, term);
  while (bits.length % 8 !== 0) bits.push(0);

  const out = [];
  for (let i = 0; i < bits.length; i += 8) {
    let v = 0;
    for (let j = 0; j < 8; j += 1) v = (v << 1) | bits[i + j];
    out.push(v);
  }
  const padBytes = [0xec, 0x11];
  let p = 0;
  while (out.length < spec.dataBytes) {
    out.push(padBytes[p % 2]);
    p += 1;
  }

  // Split into blocks, compute RS ECC, interleave data then ECC
  const blockLen = spec.dataBytes / spec.blocks;
  const dataBlocks = [];
  const ecBlocks = [];
  for (let b = 0; b < spec.blocks; b += 1) {
    const slice = out.slice(b * blockLen, (b + 1) * blockLen);
    dataBlocks.push(slice);
    ecBlocks.push(rsEncode(slice, spec.ecPerBlock));
  }

  const finalBytes = [];
  for (let i = 0; i < blockLen; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) finalBytes.push(dataBlocks[b][i]);
  }
  for (let i = 0; i < spec.ecPerBlock; i += 1) {
    for (let b = 0; b < spec.blocks; b += 1) finalBytes.push(ecBlocks[b][i]);
  }
  return finalBytes;
}

function buildQrBaseGrid(spec) {
  const n = spec.size;
  const grid = Array.from({ length: n }, () => new Int8Array(n)); // 0 empty, 1 dark, -1 light
  const isFunc = Array.from({ length: n }, () => new Uint8Array(n));

  const setFunc = (r, c, dark) => {
    if (r < 0 || c < 0 || r >= n || c >= n) return;
    grid[r][c] = dark ? 1 : -1;
    isFunc[r][c] = 1;
  };

  // Finder patterns + 1-module white separator
  const drawFinder = (r0, c0) => {
    for (let dr = -1; dr <= 7; dr += 1) {
      for (let dc = -1; dc <= 7; dc += 1) {
        const r = r0 + dr;
        const c = c0 + dc;
        if (r < 0 || c < 0 || r >= n || c >= n) continue;
        const inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
        const dark =
          inBox &&
          (dr === 0 ||
            dr === 6 ||
            dc === 0 ||
            dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4));
        setFunc(r, c, dark);
      }
    }
  };
  drawFinder(0, 0);
  drawFinder(0, n - 7);
  drawFinder(n - 7, 0);

  // Timing patterns
  for (let i = 8; i < n - 8; i += 1) {
    setFunc(6, i, i % 2 === 0);
    setFunc(i, 6, i % 2 === 0);
  }

  // Alignment patterns
  for (const r of spec.align) {
    for (const c of spec.align) {
      if (isFunc[r][c]) continue;
      for (let dr = -2; dr <= 2; dr += 1) {
        for (let dc = -2; dc <= 2; dc += 1) {
          const dist = Math.max(Math.abs(dr), Math.abs(dc));
          setFunc(r + dr, c + dc, dist === 2 || dist === 0);
        }
      }
    }
  }

  // Reserve format info cells & dark module
  for (let i = 0; i < 9; i += 1) {
    if (i !== 6) {
      isFunc[8][i] = 1;
      isFunc[i][8] = 1;
    }
  }
  for (let i = 0; i < 8; i += 1) {
    isFunc[8][n - 1 - i] = 1;
    isFunc[n - 1 - i][8] = 1;
  }
  setFunc(n - 8, 8, true); // dark module

  return { grid, isFunc };
}

function applyFormatBits(grid, mask) {
  const n = grid.length;
  const bits = FORMAT_BITS_M[mask];
  const bitAt = (i) => ((bits >>> i) & 1 ? 1 : -1);

  // Around top-left finder
  const tlCoords = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  for (let i = 0; i < 15; i += 1) {
    const [r, c] = tlCoords[i];
    grid[r][c] = bitAt(14 - i);
  }

  // Split around bottom-left & top-right
  for (let i = 0; i < 7; i += 1) {
    grid[n - 1 - i][8] = bitAt(14 - i);
  }
  for (let i = 0; i < 8; i += 1) {
    grid[8][n - 8 + i] = bitAt(7 - i);
  }
}

function maskCondition(mask, r, c) {
  switch (mask) {
    case 0: return (r + c) % 2 === 0;
    case 1: return r % 2 === 0;
    case 2: return c % 3 === 0;
    case 3: return (r + c) % 3 === 0;
    case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
  }
}

function scoreMask(grid) {
  const n = grid.length;
  let penalty = 0;
  for (let r = 0; r < n; r += 1) {
    let run = 1;
    for (let c = 1; c < n; c += 1) {
      if (grid[r][c] === grid[r][c - 1]) {
        run += 1;
        if (run === 5) penalty += 3;
        else if (run > 5) penalty += 1;
      } else {
        run = 1;
      }
    }
  }
  for (let c = 0; c < n; c += 1) {
    let run = 1;
    for (let r = 1; r < n; r += 1) {
      if (grid[r][c] === grid[r - 1][c]) {
        run += 1;
        if (run === 5) penalty += 3;
        else if (run > 5) penalty += 1;
      } else {
        run = 1;
      }
    }
  }
  return penalty;
}

/**
 * Generates an ISO/IEC 18004 QR code boolean matrix (size x size) for any URL up to 105 UTF-8 bytes.
 */
export function generateQrMatrix(text) {
  const encoded = new TextEncoder().encode(String(text || "https://askfordy.web.app"));
  const spec =
    QR_VERSIONS_M.find((s) => encoded.length <= s.dataBytes - 2) ||
    QR_VERSIONS_M[QR_VERSIONS_M.length - 1];
  const bytes = encoded.slice(0, spec.dataBytes - 2);
  const codewords = encodeBytePayload(bytes, spec);
  const { grid: base, isFunc } = buildQrBaseGrid(spec);
  const n = spec.size;

  // Place data bits in standard zigzag upward/downward columns
  const placed = base.map((row) => Int8Array.from(row));
  let bitIdx = 0;
  const totalBits = codewords.length * 8;
  let upward = true;
  for (let right = n - 1; right >= 1; right -= 2) {
    if (right === 6) right = 5;
    for (let step = 0; step < n; step += 1) {
      const r = upward ? n - 1 - step : step;
      for (let offset = 0; offset < 2; offset += 1) {
        const c = right - offset;
        if (isFunc[r][c]) continue;
        let dark = false;
        if (bitIdx < totalBits) {
          const byte = codewords[bitIdx >>> 3];
          dark = Boolean((byte >>> (7 - (bitIdx & 7))) & 1);
          bitIdx += 1;
        }
        placed[r][c] = dark ? 1 : -1;
      }
    }
    upward = !upward;
  }

  let bestGrid = null;
  let bestScore = Infinity;
  for (let mask = 0; mask < 8; mask += 1) {
    const candidate = placed.map((row) => Int8Array.from(row));
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (!isFunc[r][c] && maskCondition(mask, r, c)) {
          candidate[r][c] = candidate[r][c] === 1 ? -1 : 1;
        }
      }
    }
    applyFormatBits(candidate, mask);
    const s = scoreMask(candidate);
    if (s < bestScore) {
      bestScore = s;
      bestGrid = candidate;
    }
  }

  return bestGrid.map((row) => Array.from(row, (v) => v === 1));
}

export function renderQrSvg(text, sizePx = 220, darkColor = "#124838") {
  const matrix = generateQrMatrix(text);
  const n = matrix.length;
  const quiet = 4;
  const full = n + quiet * 2;
  const rects = [];
  for (let r = 0; r < n; r += 1) {
    for (let c = 0; c < n; c += 1) {
      if (matrix[r][c]) {
        rects.push(`<rect x="${c + quiet}" y="${r + quiet}" width="1" height="1"/>`);
      }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${full} ${full}" width="${sizePx}" height="${sizePx}" role="img" aria-label="QR code for ${String(text).replaceAll('"', "")}" shape-rendering="crispEdges"><rect width="${full}" height="${full}" fill="#ffffff"/><g fill="${darkColor}">${rects.join("")}</g></svg>`;
}

// ============================================================
// WHATSAPP, GMAIL, GOOGLE MEET, MICROSOFT TEAMS & SMS HUB
// ============================================================

export function sanitizePhoneDigits(phone = "") {
  return String(phone || "").replace(/[^\d]/g, "");
}

export function buildShareLinks({
  url = "https://askfordy.web.app",
  subject = "AskFordy · Caribbean AI Farm Companion",
  text = "",
  phone = "",
  email = "",
  meetingTitle = "AskFordy Farm Extension Consultation",
} = {}) {
  const fullMessage = text ? `${text}\n\nOpen AskFordy: ${url}` : `Open AskFordy: ${url}`;
  const digits = sanitizePhoneDigits(phone);
  const waBase = digits ? `https://wa.me/${digits}` : "https://wa.me/";
  const toEmail = String(email || "").trim();

  return {
    whatsapp: `${waBase}?text=${encodeURIComponent(fullMessage)}`,
    gmail: `https://mail.google.com/mail/?view=cm&fs=1${toEmail ? `&to=${encodeURIComponent(toEmail)}` : ""}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullMessage)}`,
    mailto: `mailto:${encodeURIComponent(toEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullMessage)}`,
    sms: `sms:${digits ? digits : ""}?body=${encodeURIComponent(fullMessage)}`,
    googleMeet: `https://meet.google.com/new`,
    googleCalendar: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(meetingTitle)}&details=${encodeURIComponent(fullMessage)}`,
    msTeams: `https://teams.microsoft.com/l/meeting/new?subject=${encodeURIComponent(meetingTitle)}&content=${encodeURIComponent(fullMessage)}`,
  };
}

/**
 * Generates zero-typing, AI-ready Caribbean farmer messages from live farm, scale & ledger data.
 */
export function buildSmartDraft(kind, ctx = {}) {
  const lang = ctx.language || "en";
  const farmName = ctx.farmName || "My Caribbean Farm";
  const territory = ctx.territory || "Saint Lucia";
  const cropName = ctx.cropName || "Dasheen & Sweet Pepper";
  const unit = ctx.unit || "XCD";
  const net = Number(ctx.netIncome || 0).toFixed(2);
  const sales = Number(ctx.sales || 0).toFixed(2);
  const costs = Number(ctx.costs || 0).toFixed(2);
  const reserve = Number(ctx.reserve || 0).toFixed(2);
  const lbs = Number(ctx.totalLbsProduced || 0).toLocaleString();
  const servings = Number(ctx.healthyServingsSupplied || 0).toLocaleString();
  const importXcd = Number(ctx.importBillReplacedXcd || 0).toFixed(2);
  const lat = Number(ctx.lat || 13.9142).toFixed(5);
  const lng = Number(ctx.lng || -60.8965).toFixed(5);
  const latestAdvice = ctx.latestAdvice
    ? String(ctx.latestAdvice).slice(0, 420)
    : "AskFordy Caribbean AI Extension.";

  if (lang === "fr") {
    if (kind === "harvest_offer") {
      return {
        subject: `Récolte Locale Fraîche Disponible — ${cropName} (${farmName}, ${territory})`,
        text: [
          `Bonjour ! Des produits locaux frais (${cropName}) sont prêts à ${farmName} (${territory}).`,
          ctx.lastSaleSummary
            ? `Dernier lot pesé : ${ctx.lastSaleSummary}`
            : `Production locale enregistrée : ${lbs} lbs (~${servings} portions nutritives).`,
          `Acheter local améliore la nutrition et remplace EC$${importXcd} d'importations alimentaires.`,
          `Répondez ici sur WhatsApp ou Gmail pour réserver vos caisses.`,
        ].join("\n\n"),
      };
    }
    if (kind === "extension_help") {
      return {
        subject: `Demande d'Appui Technique — ${farmName} (${territory})`,
        text: [
          `Bonjour, je souhaite un conseil agricole pour ${farmName} à ${territory} (${cropName}).`,
          `Position GPS : https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
          `Note préliminaire AskFordy :\n${latestAdvice}`,
          `Pouvons-nous échanger sur WhatsApp, Gmail ou en appel Google Meet / Teams ?`,
        ].join("\n\n"),
      };
    }
    if (kind === "ministry_bank_report") {
      return {
        subject: `Bilan Agricole & Sécurité Alimentaire AskFordy — ${farmName} (${territory})`,
        text: [
          `BILAN DE SAISON ASKFORDY · ${farmName} (${territory})`,
          `Culture : ${cropName}`,
          `Ventes : ${unit} ${sales} | Coûts : ${unit} ${costs} | Revenu net : ${unit} ${net}`,
          `Réserve de replantation : ${unit} ${reserve}`,
          `Impact nutrition & importations : ${lbs} lbs (~${servings} portions) remplaçant EC$${importXcd} d'importations.`,
          `Généré avec AskFordy · The OECS AI Institute.`,
        ].join("\n"),
      };
    }
    return {
      subject: `Découvrez AskFordy — Application Agricole IA & Voix (${territory})`,
      text: [
        `Essayez AskFordy — l'application mobile gratuite pour les agriculteurs et étudiants des Caraïbes !`,
        `• Posez vos questions à la voix et écoutez les réponses en français, anglais, espagnol ou créole`,
        `• Grand texte, haut contraste, balance Bluetooth/USB, reçus WhatsApp et suivi de la réduction des importations alimentaires.`,
      ].join("\n"),
    };
  }

  if (lang === "es") {
    if (kind === "harvest_offer") {
      return {
        subject: `Cosecha Local Fresca Disponible — ${cropName} (${farmName}, ${territory})`,
        text: [
          `¡Buen día! Tenemos ${cropName} fresco y local listo en ${farmName} (${territory}).`,
          ctx.lastSaleSummary
            ? `Último lote pesado: ${ctx.lastSaleSummary}`
            : `Producción local registrada: ${lbs} lbs (~${servings} porciones nutritivas).`,
          `Comprar local mejora la nutrición y reemplaza EC$${importXcd} en importaciones de alimentos.`,
          `Responda por WhatsApp o Gmail para reservar sus cajas.`,
        ].join("\n\n"),
      };
    }
    if (kind === "extension_help") {
      return {
        subject: `Solicitud de Apoyo de Extensión — ${farmName} (${territory})`,
        text: [
          `Hola, solicito orientación agrícola para ${farmName} en ${territory} (${cropName}).`,
          `Ubicación GPS: https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
          `Nota preliminar de AskFordy:\n${latestAdvice}`,
          `¿Podemos revisarlo por WhatsApp, Gmail o videollamada de Google Meet / Teams?`,
        ].join("\n\n"),
      };
    }
    if (kind === "ministry_bank_report") {
      return {
        subject: `Informe Agrícola y Seguridad Alimentaria AskFordy — ${farmName} (${territory})`,
        text: [
          `RESUMEN DE TEMPORADA ASKFORDY · ${farmName} (${territory})`,
          `Cultivo: ${cropName}`,
          `Ventas: ${unit} ${sales} | Costos: ${unit} ${costs} | Ingreso neto: ${unit} ${net}`,
          `Reserva de resiembra: ${unit} ${reserve}`,
          `Impacto nutricional e importaciones: ${lbs} lbs (~${servings} porciones) reemplazando EC$${importXcd} en importaciones.`,
          `Preparado con AskFordy · The OECS AI Institute.`,
        ].join("\n"),
      };
    }
    return {
      subject: `Pruebe AskFordy — App Agrícola con Voz e IA para el Caribe (${territory})`,
      text: [
        `Conozca AskFordy — la app móvil gratuita para agricultores y estudiantes agrícolas del Caribe.`,
        `• Haga preguntas con su voz y escuche respuestas claras en español, inglés, francés o criollo`,
        `• Texto extra grande, alto contraste, balanza Bluetooth/USB, recibos por WhatsApp y seguimiento de seguridad alimentaria.`,
      ].join("\n"),
    };
  }

  if (lang === "acf") {
    if (kind === "harvest_offer") {
      return {
        subject: `Manjé Lokal Fwèch Pwé Pou Vann — ${cropName} (${farmName}, ${territory})`,
        text: [
          `Bonjou ! Nou ni bèl ${cropName} lokal ki fwèch anlè ${farmName} (${territory}).`,
          ctx.lastSaleSummary
            ? `Dènyé pwa nou pézé : ${ctx.lastSaleSummary}`
            : `Pwodwi lokal nou anréjistré : ${lbs} liv (~${servings} pòsyon bon manjé).`,
          `Lè ou achté lokal, sa ka bay bon lasanté èk i ka sové EC$${importXcd} anlè bòl enpòtasyon peyi-a.`,
          `Wéponn mwen anlè WhatsApp oben Gmail pou wèzèvé bwat-ou.`,
        ].join("\n\n"),
      };
    }
    if (kind === "extension_help") {
      return {
        subject: `Mandé Èd Ofisyé Agrikilti — ${farmName} (${territory})`,
        text: [
          `Bonjou Ofisyé, mwen ka mandé an ti konsèy pou ${farmName} an ${territory} (${cropName}).`,
          `Pozisyon GPS jaden-an : https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
          `Pwèmyé nòt AskFordy :\n${latestAdvice}`,
          `Ès nou sa palé anlè WhatsApp, Gmail oben anlè an vidéo Google Meet / Teams ?`,
        ].join("\n\n"),
      };
    }
    if (kind === "ministry_bank_report") {
      return {
        subject: `Bilan Jaden & Sékirité Manjé AskFordy — ${farmName} (${territory})`,
        text: [
          `BILAN SÉZON ASKFORDY · ${farmName} (${territory})`,
          `Plantasyon : ${cropName}`,
          `Vant : ${unit} ${sales} | Dépans : ${unit} ${costs} | Pwofi nèk : ${unit} ${net}`,
          `Rézèv pou wiplanté : ${unit} ${reserve}`,
          `Bon manjé & enpòtasyon : ${lbs} liv pwodwi lokal (~${servings} pòsyon) ki wèplasé EC$${importXcd} manjé déwò.`,
          `Pwépawé épi AskFordy · The OECS AI Institute.`,
        ].join("\n"),
      };
    }
    return {
      subject: `Éséyé AskFordy — Aplikasyon Jaden Gratis An Kwéyòl (${territory})`,
      text: [
        `Gadé AskFordy — aplikasyon télèfòn gratis pou kiltivatè èk élèv agrikilti an Karayib-la !`,
        `• Palé épi vwa-ou èk kouté konsèy Fordy an Kwéyòl Sent Lisi, Anglé, Fwansé oben Panyòl`,
        `• Gwo lèt pou zié fèb, balans Bluetooth/USB, resi WhatsApp, liv lajan èk kalkil enpòtasyon manjé.`,
      ].join("\n"),
    };
  }

  switch (kind) {
    case "harvest_offer":
      return {
        subject: `Fresh Local Harvest Available — ${cropName} (${farmName}, ${territory})`,
        text: [
          `Good day! Fresh local ${cropName} is ready for harvest from ${farmName} (${territory}).`,
          ctx.lastSaleSummary
            ? `Latest weighed batch: ${ctx.lastSaleSummary}`
            : `Season supply logged so far: ${lbs} lbs (~${servings} fresh Caribbean servings).`,
          `Buying local delivers better nutrition and helps replace EC$${importXcd} on our island's food import bill.`,
          `Reply here on WhatsApp or email to reserve your crates and confirm delivery.`,
        ].join("\n\n"),
      };
    case "extension_help":
      return {
        subject: `Field Extension Support Request — ${farmName} (${territory})`,
        text: [
          `Hello Extension Officer, I am requesting quick field advice for ${farmName} in ${territory} (${cropName}).`,
          `Farm GPS Pin: https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
          `AskFordy AI Preliminary Note:\n${latestAdvice}`,
          `Can we review this via WhatsApp, Gmail, or a quick Google Meet / Teams video call?`,
        ].join("\n\n"),
      };
    case "ministry_bank_report":
      return {
        subject: `AskFordy Farm Performance & Food Security Summary — ${farmName} (${territory})`,
        text: [
          `ASKFORDY SEASON SUMMARY · ${farmName} (${territory})`,
          `Crop Cycle: ${cropName}`,
          `Harvest Sales: ${unit} ${sales} | Costs: ${unit} ${costs} | Net Crop Income: ${unit} ${net}`,
          `Replanting Reserve Target: ${unit} ${reserve}`,
          `Nutrition & Import-Bill Impact: ${lbs} lbs local produce (~${servings} fresh nutritious servings) replacing EC$${importXcd} in food imports.`,
          `Prepared automatically with AskFordy · The OECS AI Institute.`,
        ].join("\n"),
      };
    case "invite":
    default:
      return {
        subject: `Try AskFordy — Free Voice-Powered Caribbean Farm App (${territory})`,
        text: [
          `Check out AskFordy — the free mobile app built for Caribbean farmers and agriculture students!`,
          `• Speak your questions out loud & hear clear voice answers from Fordy in English, French, Spanish, or St. Lucia Kwéyòl`,
          `• Extra-large text & high-contrast mode for easy reading outdoors`,
          `• Weigh & sell with a Bluetooth/USB scale, send WhatsApp receipts, track cash/bank/loans, and measure how your farm reduces our national food import bill.`,
        ].join("\n"),
      };
  }
}
