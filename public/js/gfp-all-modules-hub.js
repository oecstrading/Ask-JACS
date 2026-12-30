// GFP-Grow, Finance Prosper — Complete All-Modules, Cards & Resources Directory
// Powered by The OECS AI Institute · Ensures 100% of platform views, hubs, tools & launch docs are 1-tap accessible

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const ALL_PLATFORM_DIRECTORY_CATEGORIES = [
  { id: "all", label: "All Modules & Docs" },
  { id: "blue", label: "Blue & Green Economy" },
  { id: "core", label: "Core Operations" },
  { id: "finance", label: "Finance & Credit Union" },
  { id: "knowledge", label: "AI, Knowledge & Standards" },
  { id: "commercial", label: "Commercial V4 & Admin" },
  { id: "docs", label: "Manuals, Brochures & RFP" },
];

export const ALL_PLATFORM_DIRECTORY_ITEMS = [
  // Core Operations
  {
    id: "askjacs-ai",
    category: "core",
    icon: "✦",
    badge: "Public AI",
    title: "AskJACS AI Advisor",
    desc: "Multilingual Caribbean extension & business AI (English, Kwéyòl, French, Spanish) with verified repository links.",
    action: "__AF.go(0)",
  },
  {
    id: "farm-mgmt",
    category: "core",
    icon: "🚜",
    badge: "7-Step ERP",
    title: "Farm Management & Digital Scale POS",
    desc: "Land prep to reaping, Bluetooth/USB scale weighing, cash reconciliation, receipts, and nutrition tracking.",
    action: "__AF.go(3)",
  },
  {
    id: "field-tasks",
    category: "core",
    icon: "✅",
    badge: "Field Ops",
    title: "Field Tasks & Crew Checklist",
    desc: "Daily farm & vessel crew checklists, crop-stage reminders, and offline field execution.",
    action: "__AF.go(5)",
  },
  {
    id: "marketplace",
    category: "core",
    icon: "🛒",
    badge: "Commerce",
    title: "Caribbean Agri-Marketplace",
    desc: "Live harvest listings, upcoming supply reservations, hotel/supermarket buyer catalog & order tracking.",
    action: "__AF.go(2)",
  },
  {
    id: "farm-automation",
    category: "core",
    icon: "🤖",
    badge: "Solar IoT",
    title: "Farm & Livestock Automation Hub",
    desc: "Solar drip irrigation, greenhouse shading, poultry THI/NH₃ cooling, pasture fence/trough guard, LoRaWAN/ESP32/Shelly/Tuya webhooks & Credit Union ROI.",
    action: "__AF.openBlueGreenTab('automation')",
  },
  {
    id: "offline-vision-triage",
    category: "core",
    icon: "⚡",
    badge: "Zero-Signal AI",
    title: "Offline On-Device Vision Triage",
    desc: "Instant client-side Canvas photo + symptom triage for Top 15 OECS crop, livestock & sea moss issues with zero internet.",
    action: "__AF.openBlueGreenTab('offline_triage')",
  },
  {
    id: "caribbean-market-prices",
    category: "core",
    icon: "📊",
    badge: "SLUMPA · NAMIS",
    title: "Caribbean Market Price Feed Hub",
    desc: "Farmgate, wholesale & retail spreads across Saint Lucia, T&T (NAMIS), Jamaica (JAMIS) & OECS + offline extension enumerator log.",
    action: "__AF.openBlueGreenTab('market_prices')",
  },
  {
    id: "verifier-workbench",
    category: "core",
    icon: "🛡️",
    badge: "SHA-256 Sign-Off",
    title: "Accredited Verifier & Registry Workbench",
    desc: "Extension & Fisheries SHA-256 Passport attestation queue + official Ministry Farmer/Vessel ID CSV bulk importer.",
    action: "__AF.openBlueGreenTab('verifier_hub')",
  },
  {
    id: "easy-field-mode",
    category: "core",
    icon: "🗣️",
    badge: "Zero Typing",
    title: "Zero-Effort Field & Water Mode",
    desc: "Giant 3-tap workflows & 1-word/Kwéyòl voice commands designed for blind, low-vision & vocally challenged users.",
    action: "__AF.zeOpen()",
  },

  // Blue & Green Economy (Unified Category)
  {
    id: "blue-green-hub",
    category: "blue",
    icon: "🌊",
    badge: "Unified Hub",
    title: "Blue & Green Economy Hub",
    desc: "Fisheries ERP, aquaculture, sea moss, green crop budgets, marine safety, cooperatives, insurance, grants & MRV.",
    action: "__AF.go(17)",
  },
  {
    id: "seamoss-trace",
    category: "blue",
    icon: "🪸",
    badge: "Blue · BE-CLME+",
    title: "Saint Lucia Sea Moss Traceability",
    desc: "10-stage CTE/KDE lineage (Praslin · Savannes Bay · Vieux Fort), zero-fee internal QR codes & mock recall.",
    action: "__AF.go(20)",
  },
  {
    id: "seamoss-academy",
    category: "blue",
    icon: "🌊",
    badge: "Blue · 15 Orgs",
    title: "Sea Moss Academy & Global Repo",
    desc: "6 Sea Moss training modules + verified FAO, CRFM, CANARI, UWI CERMES, IICA, Codex, SLBS & World Bank hub.",
    action: "__AF.openSeaMossAcademy(false)",
  },
  {
    id: "production-harvest",
    category: "blue",
    icon: "🌱",
    badge: "Green · Budgets",
    title: "Green Economy · Production & Harvest Budgets",
    desc: "Enterprise crop cycles, yield projections, input cost tracking, and seasonal break-even schedules.",
    action: "__AF.go(15)",
  },
  {
    id: "national-greenhouse",
    category: "blue",
    icon: "🏡",
    badge: "Green · National",
    title: "National Backyard & Greenhouse Project",
    desc: "Country-wide AI-powered backyard gardening & shade-house programme reducing the Caribbean food import bill.",
    action: "__AF.setAcademyTab('national');__AF.go(9)",
  },
  {
    id: "climate-gis",
    category: "blue",
    icon: "🌦️",
    badge: "Green & Blue GIS",
    title: "Climate Intelligence & Plot GIS",
    desc: "Island satellite maps, Google Earth / Street View plot locator, weather alerts & agro-meteorological portals.",
    action: "__AF.go(6)",
  },

  // Finance & Credit Union
  {
    id: "finance-ledger",
    category: "finance",
    icon: "📒",
    badge: "Double-Entry",
    title: "Finance & Double-Entry Accounting",
    desc: "Balanced journals, Trial Balance, Income Statement, Balance Sheet, Cash Flow & bank reconciliation.",
    action: "__AF.go(4)",
  },
  {
    id: "digital-passport",
    category: "finance",
    icon: "🪪",
    badge: "QR Verified",
    title: "Digital Farm & Enterprise Passport",
    desc: "Tamper-evident enterprise credentials, consent-controlled sharing, and Zero-PII QR verification.",
    action: "__AF.go(11)",
  },
  {
    id: "ai-loan-ecpcgc-pack",
    category: "finance",
    icon: "✨",
    badge: "ECPCGC · v4.6",
    title: "AI Auto-Fill Loan & ECPCGC Dossier",
    desc: "Zero-effort completed Bank, SLDB, Credit Union (Emortelle) & ECPCGC Guarantee (Classic/MSME Growth/TaiwanICDF 85% + Tier 1/2 E&S) PDF Pack.",
    action: "__AF.openLoanPack('sldb')",
  },
  {
    id: "loans-financing",
    category: "finance",
    icon: "💳",
    badge: "50-Farm Pool",
    title: "Loans, Credit Readiness & Lender Portal",
    desc: "50-farm portfolio analytics, DSCR stress testing, amortization schedules & loan application packages.",
    action: "__AF.go(12)",
  },
  {
    id: "laborie-cu",
    category: "finance",
    icon: "🏦",
    badge: "EC$1.25M Demo",
    title: "Credit Union Edition · Laborie Pilot",
    desc: "Isolated fictional Laborie Credit Union workspace with Maker-Checker approvals & Mock Emortelle gateway.",
    action: "__AF.go(16)",
  },
  {
    id: "reports-analytics",
    category: "finance",
    icon: "📊",
    badge: "Forecasting",
    title: "Reports, Analytics & Investment Plans",
    desc: "Multi-season cash projections, break-even forecasts, and institutional exportable management reports.",
    action: "__AF.go(10)",
  },

  // AI, Knowledge & Standards
  {
    id: "encyclopedia-36",
    category: "knowledge",
    icon: "📖",
    badge: "36 Species",
    title: "36-Species Encyclopedia & Calculators",
    desc: "Complete Caribbean crop & livestock profiles, pest/disease library, agronomy calculators & 14 global repos.",
    action: "__AF.go(1)",
  },
  {
    id: "academy-extension",
    category: "knowledge",
    icon: "🎓",
    badge: "14+ Modules",
    title: "AskJACS Extension Academy",
    desc: "14-module AI extension curriculum, Livestock Keynote, SALCC syllabus, National Greenhouse & Sea Moss Academy.",
    action: "__AF.go(9)",
  },
  {
    id: "tele-consult",
    category: "knowledge",
    icon: "🩺",
    badge: "Live Camera",
    title: "Live Tele-Agronomy & Tele-Vet Exam",
    desc: "4-angle guided field camera diagnosis, clinical triage vitals, severity alerts & printable prescriptions.",
    action: "__AF.openTeleConsult()",
  },
  {
    id: "oecs-standards",
    category: "knowledge",
    icon: "🛡️",
    badge: "Compliance",
    title: "OECS Standards & Biosecurity",
    desc: "Regional sanitary/phytosanitary protocols, chemical withdrawal rules, and CAHFSA/SLBS compliance guides.",
    action: "__AF.go(8)",
  },
  {
    id: "oecs-hub",
    category: "knowledge",
    icon: "🌐",
    badge: "Institutions",
    title: "OECS Agricultural Institutions Hub",
    desc: "Directory of OECS/CARICOM Ministries of Agriculture, CARDI, IICA, FAO, credit unions & extension partners.",
    action: "__AF.go(7)",
  },
  {
    id: "contributor-studio",
    category: "knowledge",
    icon: "✍️",
    badge: "Peer Review",
    title: "Verified Contributor & Field Guide Studio",
    desc: "Extension officers & scientists submit peer-reviewed field notes, trial photos & regional pest advisories.",
    action: "__AF.openContributorStudio()",
  },

  // Commercial V4 & Admin
  {
    id: "commercial-v4",
    category: "commercial",
    icon: "🏢",
    badge: "P56–P65",
    title: "Commercial V4 · 8 Workspaces Hub",
    desc: "AI onboarding agent, OCR document migration, equipment sharing marketplace, payments, IoT & SaaS ops.",
    action: "__AF.go(18)",
  },
  {
    id: "admin-governance",
    category: "commercial",
    icon: "⚙️",
    badge: "Governance",
    title: "Administration, Audit & Interop",
    desc: "Tenant isolation governance, RBAC permissions matrix, audit logs, interoperability & pilot KPIs.",
    action: "__AF.go(13)",
  },
  {
    id: "update-publish",
    category: "commercial",
    icon: "🚀",
    badge: "Live Release",
    title: "Update & Publish Center",
    desc: "Check for newest app features, safely refresh offline cache, and access the GitHub Actions publish pipeline.",
    action: "__AF.openPublishCenter()",
  },

  // Manuals, Brochures & RFP
  {
    id: "doc-manual",
    category: "docs",
    icon: "📘",
    badge: "Printable PDF",
    title: "Complete Platform User Manual",
    desc: "Full illustrated user guide for farmers, fishers, credit unions, buyers & government teams.",
    href: "/docs/manual.html",
  },
  {
    id: "doc-deck",
    category: "docs",
    icon: "🎞️",
    badge: "Executive Deck",
    title: "Platform Features Presentation Deck",
    desc: "Investor, ministry & credit-union briefing slides covering all GFP-Grow, Finance Prosper capabilities.",
    href: "/docs/deck.html",
  },
  {
    id: "doc-launch-kit",
    category: "docs",
    icon: "📣",
    badge: "Launch Kit",
    title: "Launch Center, Brochure & Letters",
    desc: "Downloadable marketing brochure, ministerial/corporate launch letters, and QR share kits.",
    href: "/launch/index.html",
  },
  {
    id: "doc-seamoss-manual",
    category: "docs",
    icon: "📘",
    badge: "Illustrated PDF",
    title: "Sea Moss Traceability Illustrated Manual",
    desc: "Visual operations guide with 5 SVG figures: Saint Lucia cluster map, 10-CTE flowchart, DAG, Zero-PII QR & recall SOP.",
    href: "/docs/seamoss-manual.html",
  },
  {
    id: "doc-seamoss-deck",
    category: "docs",
    icon: "📽️",
    badge: "12-Slide Deck",
    title: "Sea Moss Evaluation Presentation Deck",
    desc: "12-slide evaluation deck with SVG charts, Women/Youth ring, US$0/yr QR TCO chart, 8-mo Gantt & 4 live QR codes.",
    href: "/docs/seamoss-presentation.html",
  },
  {
    id: "doc-seamoss-rfp",
    category: "docs",
    icon: "📄",
    badge: "BE-CLME+ Bid",
    title: "Saint Lucia Sea Moss RFP Proposal",
    desc: "Print/PDF-ready Technical & Financial Proposal (US$113,000 · Products 1–8) with live demo QR code.",
    href: "/docs/seamoss-rfp-proposal.html",
  },
];

export function renderAllModulesDirectory(activeCat = "all") {
  const cat = ALL_PLATFORM_DIRECTORY_CATEGORIES.some((c) => c.id === activeCat) ? activeCat : "all";
  const visible = ALL_PLATFORM_DIRECTORY_ITEMS.filter((item) => cat === "all" || item.category === cat);

  const pillsHtml = ALL_PLATFORM_DIRECTORY_CATEGORIES.map((c) => {
    const count =
      c.id === "all"
        ? ALL_PLATFORM_DIRECTORY_ITEMS.length
        : ALL_PLATFORM_DIRECTORY_ITEMS.filter((i) => i.category === c.id).length;
    return `<button type="button" class="${cat === c.id ? "on" : ""}" onclick="__AF.setDirectoryCategory('${c.id}')">${esc(c.label)} (${count})</button>`;
  }).join("");

  const cardsHtml = visible
    .map((item) => {
      const inner = `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;">
          <span style="font-size:20px;line-height:1;" aria-hidden="true">${item.icon}</span>
          <span class="pill" style="font-size:10.5px;">${esc(item.badge)}</span>
        </div>
        <strong style="display:block;font-size:13.5px;color:#103D30;margin-bottom:4px;">${esc(item.title)}</strong>
        <p style="margin:0 0 8px;font-size:12px;color:#355260;line-height:1.45;">${esc(item.desc)}</p>
        <span style="font-size:12px;font-weight:800;color:#0E4D64;">${item.href ? "Open Document ↗" : "Open Module →"}</span>
      `;
      if (item.href) {
        return `<a href="${esc(item.href)}" target="_blank" rel="noopener" style="text-decoration:none;display:flex;flex-direction:column;justify-content:space-between;padding:13px;border:1px solid #D5E2DC;border-radius:14px;background:#fff;transition:transform 0.12s ease;">${inner}</a>`;
      }
      return `<button type="button" onclick="${item.action}" style="text-align:left;display:flex;flex-direction:column;justify-content:space-between;padding:13px;border:1px solid #D5E2DC;border-radius:14px;background:#fff;cursor:pointer;">${inner}</button>`;
    })
    .join("");

  return `
    <section id="gfpAllModulesHub" class="surface-card" aria-label="Complete GFP-Grow, Finance Prosper Platform Directory" style="padding:18px;border:1px solid #C8DDD4;background:linear-gradient(180deg,#F9FCFB 0%,#FFFFFF 100%);">
      <div class="row between" style="align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
        <div>
          <span class="pill" style="background:#103D30;color:#fff;border-color:#103D30;font-size:10.5px;">COMPLETE PLATFORM DIRECTORY · ${ALL_PLATFORM_DIRECTORY_ITEMS.length} MODULES, TOOLS &amp; DOCS</span>
          <h2 style="margin:6px 0 3px;color:#103D30;font-size:19px;">🗂️ Every Tab, Workspace, Tool &amp; Launch Resource — 1 Tap Away</h2>
          <small style="color:var(--muted);">Nothing hidden: access all 21 interactive modules, AI tools, Credit Union pilot, Commercial V4 workspaces, Sea Moss hub, and downloadable manuals directly.</small>
        </div>
        <button type="button" class="ghost" style="font-size:12px;" onclick="__AF.setUiMode('executive')">🏛️ Switch to Executive Dashboard</button>
      </div>

      <div class="stage-pills" role="tablist" aria-label="Filter platform directory by category" style="margin-bottom:12px;">
        ${pillsHtml}
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(225px,1fr));gap:10px;">
        ${cardsHtml}
      </div>
    </section>
  `;
}
