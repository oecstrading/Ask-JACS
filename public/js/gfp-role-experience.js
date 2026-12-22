/**
 * GFP-Grow, Finance Prosper — Role-Based End-User UI Engine (Mobile & Laptop)
 *
 * Delivers clean, clutter-free, day-to-day operational interfaces tailored to
 * what each regular user actually sees on their smartphone or laptop:
 *   1. Farmer (Smallholder / Commercial)
 *   2. Agricultural Scientist / Researcher
 *   3. Extension Officer / Field Verifier
 *   4. Fisher / Seamoss & Aquaculture Producer (Blue Economy)
 *   5. Credit Union Loan Officer / Lender
 *   6. Commercial Buyer (Supermarket / Hotel / Exporter)
 *   7. Agricultural Student / Trainee (SALCC & Academy)
 *
 * ZERO Firebase SDK dependency — 100% deterministic, offline-safe, and portable.
 */

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export const USER_EXPERIENCE_ROLES = [
  {
    id: "farmer",
    label: "Farmer",
    icon: "🌱",
    badge: "Daily Farm App",
    personaName: "Marcus Gabriel",
    personaOrg: "Green Valley Farm · Dennery, Saint Lucia (5.0 ac)",
    greetingSub: "Your plots, daily cash flow, harvest sales & AskJACS field advisor in one place.",
    accent: "#103D30",
    accentSoft: "#E9F4EE",
    sidebarModules: ["dashboard", "askjacs", "farm", "production", "finance", "passport", "marketplace", "climate", "academy"],
    mobileTabs: [
      { id: "home", label: "My Farm", icon: "🌱", page: 14, action: "__AF.go(14)" },
      { id: "ask", label: "AskJACS", icon: "✦", page: 0, action: "__AF.go(0)" },
      { id: "scale", label: "Weigh & Sell", icon: "⚖️", page: 3, action: "__AF.openScalePos()", primary: true },
      { id: "ledger", label: "Cash", icon: "📒", page: 4, action: "__AF.go(4)" },
      { id: "market", label: "Market", icon: "🛒", page: 2, action: "__AF.go(2)" },
    ],
    quickActions: [
      { icon: "🎙️", title: "AskJACS AI", sub: "Voice or text agronomy help", action: "__AF.go(0)", tone: "forest" },
      { icon: "🩺", title: "Scan Leaf / Animal", sub: "Live camera field diagnosis", action: "__AF.openTeleConsult()", tone: "teal" },
      { icon: "⚖️", title: "Weigh & Sell", sub: "Scale POS & receipt to ledger", action: "__AF.openScalePos()", tone: "gold" },
      { icon: "📒", title: "Log Expense / Sale", sub: "Auto double-entry bookkeeping", action: "__AF.go(4)", tone: "sage" },
    ],
    alertBanner: {
      tone: "amber",
      icon: "🌦️",
      title: "Dennery Parish Agro-Advisory · Moderate Tropical Moisture",
      detail: "Elevated humidity increases Taro Leaf Blight & Late Blight pressure over the next 48 hours. Inspect lower dasheen leaves and clear field drains before afternoon showers.",
      ctaLabel: "Open Climate & Alerts →",
      ctaAction: "__AF.go(6)",
    },
    tasks: [
      { id: "f-t1", label: "Scout Block A Roma Tomatoes for whitefly & early blight", meta: "Due Today · 0.8 ac · Block A", done: false, action: "__AF.openTeleConsult()" },
      { id: "f-t2", label: "Weigh & pack 180 lb Grade A Sweet Peppers for Friday delivery", meta: "Order PO-SLU-402 · EC$1,080", done: false, action: "__AF.openScalePos()" },
      { id: "f-t3", label: "Record EC$240 NPK 12-12-17 fertilizer receipt to ledger", meta: "Cultivation Stage · Offline Ready", done: true, action: "__AF.go(4)" },
      { id: "f-t4", label: "Upload latest soil pH slip to Digital Farm Passport", meta: "Boosts Credit Readiness +4 pts", done: false, action: "__AF.go(11)" },
    ],
  },
  {
    id: "scientist",
    label: "Scientist",
    icon: "🔬",
    badge: "Research & Pathology",
    personaName: "Dr. Nadia Charles",
    personaOrg: "Plant Pathology & Agronomy Lead · OECS / UWI Research Network",
    greetingSub: "Pathogen taxonomy, differential diagnostics, 14 global repositories, IoT trials & peer-reviewed authoring.",
    accent: "#173B56",
    accentSoft: "#E8F1F8",
    sidebarModules: ["dashboard", "askjacs", "academy", "climate", "production", "reports"],
    mobileTabs: [
      { id: "home", label: "Lab Desk", icon: "🔬", page: 14, action: "__AF.go(14)" },
      { id: "ask", label: "AskJACS", icon: "✦", page: 0, action: "__AF.go(0)" },
      { id: "enc", label: "36 Species", icon: "📖", page: 1, action: "__AF.go(1)", primary: true },
      { id: "climate", label: "Climate", icon: "🌦️", page: 6, action: "__AF.go(6)" },
      { id: "reports", label: "Analytics", icon: "📊", page: 10, action: "__AF.go(10)" },
    ],
    quickActions: [
      { icon: "🧪", title: "Differential AI Query", sub: "Scientific taxonomy & epidemiology", action: "__AF.go(0)", tone: "blue" },
      { icon: "📖", title: "36-Species Hub", sub: "14 global & CARDI repositories", action: "__AF.go(1)", tone: "forest" },
      { icon: "✍️", title: "Publish Field Guide", sub: "Submit peer-reviewed advisory", action: "__AF.openContributorStudio()", tone: "gold" },
      { icon: "🌦️", title: "Climate & GIS Data", sub: "Soil, rainfall & Copernicus maps", action: "__AF.go(6)", tone: "teal" },
    ],
    alertBanner: {
      tone: "blue",
      icon: "🧬",
      title: "Regional Pathogen Surveillance · OECS Active Watchlist",
      detail: "3 field submissions awaiting scientific review: Phytophthora colocasiae (Dennery clay), Mycosphaerella fijiensis spore index (Roseau Valley), and Haemonchus contortus resistance note.",
      ctaLabel: "Open Encyclopedia & Submissions →",
      ctaAction: "__AF.go(1)",
    },
    tasks: [
      { id: "s-t1", label: "Review peer submission: Dasheen raised-bed drainage protocol (Dennery)", meta: "Encyclopedia Queue · Pending Verification", done: false, action: "__AF.openContributorStudio()" },
      { id: "s-t2", label: "Cross-check CABI PlantwisePlus & CIP citations for Sweet Potato Weevil", meta: "APA 7th & Harvard Export Ready", done: false, action: "__AF.go(1)" },
      { id: "s-t3", label: "Inspect multi-angle Tele-Agronomy lesion photos from Vieux Fort", meta: "Differential: Bacterial Spot vs Early Blight", done: false, action: "__AF.openTeleConsult()" },
      { id: "s-t4", label: "Export anonymized Saint Lucia parish yield variance summary", meta: "50-Farm Research Benchmark", done: true, action: "__AF.go(10)" },
    ],
  },
  {
    id: "extension",
    label: "Extension Officer",
    icon: "📋",
    badge: "Field Verification",
    personaName: "Devon Emmanuel",
    personaOrg: "Agricultural Extension Officer · Vieux Fort & Micoud Districts",
    greetingSub: "Parish farm visits, independent Passport verification (segregation of duties) & escalated farmer triage.",
    accent: "#1F5E43",
    accentSoft: "#E7F5EE",
    sidebarModules: ["dashboard", "askjacs", "passport", "academy", "climate", "farm", "reports"],
    mobileTabs: [
      { id: "home", label: "Field Desk", icon: "📋", page: 14, action: "__AF.go(14)" },
      { id: "consult", label: "Triage", icon: "🩺", page: 0, action: "__AF.openTeleConsult()", primary: true },
      { id: "passport", label: "Verify", icon: "🪪", page: 11, action: "__AF.go(11)" },
      { id: "enc", label: "Guides", icon: "📖", page: 1, action: "__AF.go(1)" },
      { id: "climate", label: "Alerts", icon: "🌦️", page: 6, action: "__AF.go(6)" },
    ],
    quickActions: [
      { icon: "🪪", title: "Verify Farm Evidence", sub: "Independent hash sign-off", action: "__AF.go(11)", tone: "forest" },
      { icon: "🩺", title: "Live Field Triage", sub: "Camera & Kwéyòl voice exam", action: "__AF.openTeleConsult()", tone: "teal" },
      { icon: "✍️", title: "Dictate Field Note", sub: "Voice-to-Encyclopedia advisory", action: "__AF.openContributorStudio()", tone: "gold" },
      { icon: "🎓", title: "Farmer Training Hub", sub: "Backyard, Greenhouse & SALCC", action: "__AF.go(9)", tone: "sage" },
    ],
    alertBanner: {
      tone: "green",
      icon: "🛡️",
      title: "Independent Verifier Controls Active · Segregation of Duties Enforced",
      detail: "All evidence sign-offs log reviewer ID, timestamp, conflict-of-interest check, and SHA-256 document hash. Self-verification by farm owners is blocked on the server.",
      ctaLabel: "Open Verification Queue →",
      ctaAction: "__AF.go(11)",
    },
    tasks: [
      { id: "e-t1", label: "Verify 5.0-acre lease & irrigation inspection for Green Valley Farm", meta: "Digital Farm Passport · Tier 4 Check", done: false, action: "__AF.go(11)" },
      { id: "e-t2", label: "Follow up on escalated broiler coccidiosis case (Micoud Co-op)", meta: "7-Day Tele-Vet Recovery Check", done: false, action: "__AF.openTeleConsult()" },
      { id: "e-t3", label: "Deliver Greenhouse Drip-Fertigation clinic to 14 backyard growers", meta: "National Backyard & Greenhouse Programme", done: false, action: "__AF.go(9)" },
      { id: "e-t4", label: "Log GPS-tagged post-rainfall drainage inspection report", meta: "Offline Queue Synced", done: true, action: "__AF.go(6)" },
    ],
  },
  {
    id: "fisher",
    label: "Fisher / Blue",
    icon: "⚓",
    badge: "Blue Economy ERP",
    personaName: "Kendra Hippolyte",
    personaOrg: "MV Piton Star (28ft Pirogue) & Praslin Seamoss Plot · Saint Lucia",
    greetingSub: "Offline fishing trips, crew share settlements, seamoss & aquaculture economics, and marine safety.",
    accent: "#0E4D64",
    accentSoft: "#E6F4F9",
    sidebarModules: ["dashboard", "production", "finance", "marketplace", "passport", "climate", "askjacs"],
    mobileTabs: [
      { id: "home", label: "Dock Home", icon: "⚓", page: 14, action: "__AF.go(14)" },
      { id: "blue", label: "Trip & Catch", icon: "🐟", page: 17, action: "__AF.go(17)", primary: true },
      { id: "cash", label: "Settlements", icon: "📒", page: 4, action: "__AF.go(4)" },
      { id: "market", label: "Hotels", icon: "🛒", page: 2, action: "__AF.go(2)" },
      { id: "weather", label: "Marine", icon: "🌊", page: 6, action: "__AF.go(6)" },
    ],
    quickActions: [
      { icon: "⛵", title: "Log Fishing Trip", sub: "Fuel, ice, catch & crew shares", action: "__AF.go(17)", tone: "blue" },
      { icon: "🪸", title: "Sea Moss Traceability", sub: "10-stage CTE, QR & Mock Recall", action: "__AF.go(20)", tone: "teal" },
      { icon: "🛒", title: "Boat-to-Hotel Sale", sub: "Cold-chain QR & hotel POs", action: "__AF.go(2)", tone: "gold" },
      { icon: "🪪", title: "Blue Passport", sub: "Vessel licence & safety checks", action: "__AF.go(11)", tone: "forest" },
    ],
    alertBanner: {
      tone: "blue",
      icon: "🌊",
      title: "Official Met Office Marine Notice · East Coast Swells 1.8m",
      detail: "Small-craft caution for open Atlantic waters after 16:00. Log an optional shore-contact float plan before departure. Disclaimer: GFP-Grow, Finance Prosper is not a marine navigation or rescue service.",
      ctaLabel: "Open Blue Hub & Safety Checklist →",
      ctaAction: "__AF.go(17)",
    },
    tasks: [
      { id: "fi-t1", label: "Record morning FAD trip catch: 145 lb Mahi-Mahi & 62 lb Yellowfin", meta: "Auto-splits 50% Vessel / 50% Crew", done: false, action: "__AF.go(17)" },
      { id: "fi-t2", label: "Weigh dried Eucheuma seamoss batch (Praslin Plot #3)", meta: "Target moisture < 32% · Export Grade", done: false, action: "__AF.go(17)" },
      { id: "fi-t3", label: "Set aside EC$180 into Outboard Engine Maintenance Reserve", meta: "200-Hour Service Due in 14 hrs", done: false, action: "__AF.go(4)" },
      { id: "fi-t4", label: "Print cold-chain traceability QR label for Soufrière Resort delivery", meta: "2.1°C Chill Log Attached", done: true, action: "__AF.go(17)" },
    ],
  },
  {
    id: "lender",
    label: "Loan Officer",
    icon: "🏦",
    badge: "Credit Union Desk",
    personaName: "Cheryl Augustin",
    personaOrg: "Agricultural Credit Officer · Laborie Co-op Credit Union (Demo)",
    greetingSub: "Consent-gated farmer passports, stressed DSCR underwriting, 9-stage loan pipeline & PAR 30/90 monitoring.",
    accent: "#173B56",
    accentSoft: "#EAF1F7",
    sidebarModules: ["dashboard", "loans", "passport", "reports", "climate"],
    mobileTabs: [
      { id: "home", label: "Credit Desk", icon: "🏦", page: 14, action: "__AF.go(14)" },
      { id: "loans", label: "Pipeline", icon: "💳", page: 12, action: "__AF.go(12)", primary: true },
      { id: "cu", label: "Credit Union", icon: "🏛️", page: 16, action: "__AF.go(16)" },
      { id: "passport", label: "Passports", icon: "🪪", page: 11, action: "__AF.go(11)" },
      { id: "reports", label: "PAR Risk", icon: "📊", page: 10, action: "__AF.go(10)" },
    ],
    quickActions: [
      { icon: "🏦", title: "Credit Union Desk", sub: "50-member portfolio & committee", action: "__AF.go(16)", tone: "blue" },
      { icon: "🪪", title: "Verify Passports", sub: "Consent-gated borrower packs", action: "__AF.go(11)", tone: "forest" },
      { icon: "📉", title: "DSCR Stress Lab", sub: "Drought & price-shock testing", action: "__AF.go(12)", tone: "gold" },
      { icon: "📊", title: "PAR 30/90 Report", sub: "Aging & repayment reconciliation", action: "__AF.go(10)", tone: "teal" },
    ],
    alertBanner: {
      tone: "amber",
      icon: "⚖️",
      title: "Credit Readiness Policy · Human Committee Decision Required",
      detail: "GFP-Grow, Finance Prosper Credit Readiness scores (0–100) are operational decision aids only — never automated credit approvals. Maker-Checker second sign-off is enforced for all disbursements.",
      ctaLabel: "Open Laborie Credit Union Workspace →",
      ctaAction: "__AF.go(16)",
    },
    tasks: [
      { id: "l-t1", label: "Underwrite Green Valley Farm EC$25,000 working-capital facility", meta: "CRI 78.1 · Drought DSCR 1.13x · Consent Active", done: false, action: "__AF.go(12)" },
      { id: "l-t2", label: "Route MV Piton Star outboard motor loan to Independent Approver", meta: "Maker-Checker Control Active", done: false, action: "__AF.go(16)" },
      { id: "l-t3", label: "Review 3 borrowers in 31–60 day arrears bucket (PAR30: 11.3%)", meta: "Seasonal Cash-Flow Restructuring Check", done: false, action: "__AF.go(10)" },
      { id: "l-t4", label: "Verify Mock Emortelle disbursement batch idempotency log", meta: "0 Duplicate Transfers · Reconciled", done: true, action: "__AF.go(16)" },
    ],
  },
  {
    id: "buyer",
    label: "Buyer / Market",
    icon: "🛒",
    badge: "Procurement Hub",
    personaName: "Andre Joseph",
    personaOrg: "Fresh Produce Buyer · Island Fresh Markets & HoReCa (Demo)",
    greetingSub: "Live island harvest availability, forward supply reservations, quality receiving & traceability QR scans.",
    accent: "#3D6B35",
    accentSoft: "#ECF5EA",
    sidebarModules: ["dashboard", "marketplace", "finance", "reports", "climate"],
    mobileTabs: [
      { id: "home", label: "Sourcing", icon: "🛒", page: 14, action: "__AF.go(14)" },
      { id: "market", label: "Harvests", icon: "🥬", page: 2, action: "__AF.go(2)", primary: true },
      { id: "po", label: "Orders", icon: "📦", page: 18, action: "__AF.openCommercialWorkspace('market')" },
      { id: "pay", label: "Invoices", icon: "💳", page: 4, action: "__AF.go(4)" },
      { id: "reports", label: "Suppliers", icon: "📊", page: 10, action: "__AF.go(10)" },
    ],
    quickActions: [
      { icon: "🥬", title: "Browse Live Harvests", sub: "Ready Now & Upcoming Crops", action: "__AF.go(2)", tone: "forest" },
      { icon: "📦", title: "Farm & Boat POs", sub: "Reservations, grading & disputes", action: "__AF.openCommercialWorkspace('market')", tone: "gold" },
      { icon: "💳", title: "Pay & Reconcile", sub: "Invoices, receipts & settlements", action: "__AF.go(4)", tone: "blue" },
      { icon: "🌦️", title: "Supply Weather Risk", sub: "Check parish harvest disruptions", action: "__AF.go(6)", tone: "teal" },
    ],
    alertBanner: {
      tone: "green",
      icon: "📦",
      title: "Fresh Supply Match · 12 Verified Island Listings Ready This Week",
      detail: "Roma Tomatoes (600 lb · Dennery), Yellow Yam (850 lb · Choiseul), Dasheen (500 lb · Babonneau), and Fresh Mahi-Mahi (145 lb · Soufrière) are open for reservation.",
      ctaLabel: "Open Live Marketplace →",
      ctaAction: "__AF.go(2)",
    },
    tasks: [
      { id: "b-t1", label: "Confirm Grade A receiving inspection for 200 lb Roma Tomatoes", meta: "PO-SLU-402 · Green Valley Farm", done: false, action: "__AF.go(2)" },
      { id: "b-t2", label: "Reserve next week's Sweet Pepper & Lettuce standing order", meta: "Recurring Hotel Kitchen Schedule", done: false, action: "__AF.go(2)" },
      { id: "b-t3", label: "Scan batch cold-chain QR for Praslin Seafood delivery", meta: "Public Origin Verified · No Producer PII", done: false, action: "__AF.openCommercialWorkspace('market')" },
      { id: "b-t4", label: "Settle verified farmer invoice EC$1,420 via bank transfer", meta: "Matched to GRN #2026-118", done: true, action: "__AF.go(4)" },
    ],
  },
  {
    id: "student",
    label: "Student",
    icon: "🎓",
    badge: "Academy & Study",
    personaName: "Tiana Jn Baptiste",
    personaOrg: "SALCC Agricultural Science Diploma · Year 2, Castries",
    greetingSub: "36-species Caribbean agronomy encyclopedia, AskJACS AI tutor, field calculators & printable APA study sheets.",
    accent: "#5A3E85",
    accentSoft: "#F1ECF9",
    sidebarModules: ["dashboard", "askjacs", "academy", "climate", "production"],
    mobileTabs: [
      { id: "home", label: "Study Hub", icon: "🎓", page: 14, action: "__AF.go(14)" },
      { id: "ask", label: "AI Tutor", icon: "✦", page: 0, action: "__AF.go(0)", primary: true },
      { id: "enc", label: "Encyclopedia", icon: "📖", page: 1, action: "__AF.go(1)" },
      { id: "academy", label: "SALCC", icon: "🏫", page: 9, action: "__AF.go(9)" },
      { id: "climate", label: "Maps/GIS", icon: "🗺️", page: 6, action: "__AF.go(6)" },
    ],
    quickActions: [
      { icon: "✦", title: "AskJACS Tutor", sub: "Step-by-step crop & vet study help", action: "__AF.go(0)", tone: "forest" },
      { icon: "📖", title: "36-Species Guides", sub: "Varieties, spacing, pests & videos", action: "__AF.go(1)", tone: "blue" },
      { icon: "🏫", title: "SALCC & Academy", sub: "Livestock, Greenhouse & Backyard", action: "__AF.go(9)", tone: "gold" },
      { icon: "🩺", title: "Practice Field Exam", sub: "Camera symptom identification", action: "__AF.openTeleConsult()", tone: "teal" },
    ],
    alertBanner: {
      tone: "blue",
      icon: "📚",
      title: "Study Streak Active · 4 of 6 Core Caribbean Extension Modules Complete",
      detail: "Every AskJACS answer includes verified links to CARDI, CABI PlantwisePlus, FAO TECA, UWI Space, and WOAH — plus 1-click APA 7th & Harvard citations for assignments.",
      ctaLabel: "Continue Academy Module →",
      ctaAction: "__AF.go(9)",
    },
    tasks: [
      { id: "st-t1", label: "Complete SALCC Livestock Nutrition & Small Ruminant Parasite unit", meta: "Haemonchus FAMACHA Scoring Quiz", done: false, action: "__AF.go(9)" },
      { id: "st-t2", label: "Run Sweet Potato plant-population & NPK calculator for 0.5-acre plot", meta: "Interactive Field Calculator", done: false, action: "__AF.go(1)" },
      { id: "st-t3", label: "Export APA citation & Field Fact Sheet on Taro Leaf Blight", meta: "Printable Study PDF", done: false, action: "__AF.go(1)" },
      { id: "st-t4", label: "Review National Backyard Gardening & Protected Agriculture blueprint", meta: "Food Security Assignment", done: true, action: "__AF.go(9)" },
    ],
  },
];

export function getRoleExperienceConfig(roleId) {
  const clean = String(roleId || "farmer").toLowerCase().trim();
  return USER_EXPERIENCE_ROLES.find((r) => r.id === clean) || USER_EXPERIENCE_ROLES[0];
}

export function mapUserProfileToExperienceRole(authRole) {
  const r = String(authRole || "farmer").toLowerCase().trim();
  if (r === "scientist" || r === "researcher") return "scientist";
  if (r === "extension_officer" || r === "verifier") return "extension";
  if (r === "fisher" || r === "aquaculture" || r === "blue_producer") return "fisher";
  if (["loan_officer", "committee", "lender_admin", "accountant", "lender"].includes(r)) return "lender";
  if (r === "buyer" || r === "supermarket" || r === "hotel") return "buyer";
  if (r === "student" || r === "trainee") return "student";
  return "farmer";
}

export function getVisibleSidebarModuleIds(roleId, uiMode = "user") {
  if (uiMode === "executive") return null; // null = show all 12 executive modules
  const cfg = getRoleExperienceConfig(roleId);
  return cfg.sidebarModules;
}

export function renderRoleMobileBottomNav(roleId, activePage) {
  const cfg = getRoleExperienceConfig(roleId);
  return cfg.mobileTabs
    .map((tab) => {
      const isOn = activePage === tab.page;
      const cls = [tab.primary ? "scale-cta" : "", isOn ? "on" : ""].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" aria-label="${esc(tab.label)}" onclick="${tab.action}">
        <span class="mbn-ico" aria-hidden="true">${tab.icon}</span>
        <span>${esc(tab.label)}</span>
      </button>`;
    })
    .join("");
}

function buildRoleKpis(roleId, ctx) {
  const rev = Number(ctx.statements?.revenueXcd ?? 120000);
  const cash = Number(ctx.statements?.cashXcd ?? 60000);
  const cri = Number(ctx.readiness?.score ?? 78);
  const encCount = Number(ctx.encyclopediaCount ?? 36);
  const mktCount = Number(ctx.marketplaceCount ?? 12);
  const fieldVisits = Number(ctx.fieldVisitsCount ?? 4);
  const portXcd = Number(ctx.portfolio?.totalOutstandingXcd ?? 1403300);
  const par30 = Number(ctx.portfolio?.par30Pct ?? 11.3);

  switch (roleId) {
    case "scientist":
      return [
        { label: "Encyclopedia Profiles", value: `${encCount} Species`, sub: "Crops, livestock & 14 repositories", tone: "forest" },
        { label: "Pending Peer Reviews", value: "3 Guides", sub: "Field trials & pathology notes", tone: "blue" },
        { label: "Verified Repositories", value: "14 Global", sub: "CARDI · CABI · FAO · WOAH · UWI", tone: "gold" },
        { label: "Active Trial Dataset", value: "50 Farms", sub: "24-month Saint Lucia benchmark", tone: "sage" },
      ];
    case "extension":
      return [
        { label: "Scheduled Field Visits", value: `${Math.max(3, fieldVisits)} Farms`, sub: "Vieux Fort & Micoud route", tone: "forest" },
        { label: "Passport Verifications", value: "5 Pending", sub: "Independent hash sign-offs", tone: "blue" },
        { label: "Escalated Tele-Consults", value: "2 Cases", sub: "1 Crop · 1 Poultry recovery", tone: "gold" },
        { label: "Published Field Guides", value: `${encCount} Guides`, sub: "Offline synced for rural tablets", tone: "sage" },
      ];
    case "fisher":
      return [
        { label: "Recent Catch Margin", value: "EC$2,140", sub: "After fuel, ice & 50% crew share", tone: "blue" },
        { label: "Seamoss Dried Stock", value: "38 kg", sub: "EC$6,032 net cycle margin", tone: "forest" },
        { label: "Engine Reserve Fund", value: "EC$1,620", sub: "81% of 200-hr service goal", tone: "gold" },
        { label: "Marine Advisory", value: "1.8m Swell", sub: "Official Met Office · Caution 16:00", tone: "sage" },
      ];
    case "lender":
      return [
        { label: "Active Loan Portfolio", value: `EC$${(portXcd / 1000000).toFixed(2)}M`, sub: "50 fictional pilot borrowers", tone: "blue" },
        { label: "Portfolio at Risk (30d)", value: `${par30.toFixed(1)}%`, sub: "PAR90: 3.3% · Monitored daily", tone: "gold" },
        { label: "Awaiting Committee", value: "5 Apps", sub: "Maker-Checker sign-off required", tone: "forest" },
        { label: "Verified Passports", value: "42 / 50", sub: "Revocable farmer consent active", tone: "sage" },
      ];
    case "buyer":
      return [
        { label: "Live Ready Listings", value: `${Math.max(12, mktCount)} Lots`, sub: "Root crops, veg, eggs & seafood", tone: "forest" },
        { label: "Open Purchase Orders", value: "4 Active", sub: "EC$8,450 scheduled this week", tone: "gold" },
        { label: "On-Time Grade A Rate", value: "94.2%", sub: "Across 18 verified island farms", tone: "sage" },
        { label: "Traceable Batches", value: "100% QR", sub: "Cold-chain & origin verified", tone: "blue" },
      ];
    case "student":
      return [
        { label: "Course Completion", value: "67% (4/6)", sub: "SALCC & OECS AI Academy", tone: "forest" },
        { label: "Practice Quiz Average", value: "88%", sub: "IPM, Soil pH & Herd Health", tone: "gold" },
        { label: "Saved Field Notes", value: "9 Guides", sub: "Available offline on phone", tone: "blue" },
        { label: "Reference Library", value: `${encCount} Species`, sub: "1-click APA & Harvard citations", tone: "sage" },
      ];
    case "farmer":
    default:
      return [
        { label: "Season Revenue (YTD)", value: `EC$${rev.toLocaleString()}`, sub: "Double-entry ledger synced", tone: "forest" },
        { label: "Available Farm Cash", value: `EC$${cash.toLocaleString()}`, sub: "Reconciled with bank book", tone: "sage" },
        { label: "Credit Readiness", value: `${cri}/100`, sub: "Digital Farm Passport active", tone: "gold" },
        { label: "Active Crop Cycles", value: "3 Plots", sub: "Tomatoes · Yam · Dasheen", tone: "blue" },
      ];
  }
}

function buildRoleSecondaryPanel(roleId) {
  switch (roleId) {
    case "scientist":
      return {
        title: "Active Research & Differential Watchlist",
        badge: "Scientific Mode",
        rows: [
          { title: "Taro Leaf Blight (Phytophthora colocasiae)", sub: "Dennery Valley · High humidity sporulation alert · CABI & CARDI protocol", tag: "High Risk", tagTone: "amber", action: "__AF.go(1)" },
          { title: "Sweet Potato Weevil (Cylas formicarius)", sub: "Vieux Fort dry-belt trial · Pheromone trap + ridge hilling comparison", tag: "Active Trial", tagTone: "blue", action: "__AF.go(1)" },
          { title: "Haemonchus contortus (Hair Sheep)", sub: "Barbados Blackbelly flock FAMACHA chart & rotational grazing study", tag: "Peer Review", tagTone: "green", action: "__AF.go(1)" },
        ],
        footerCta: "Open Full 36-Species Encyclopedia & 14 Repositories →",
        footerAction: "__AF.go(1)",
      };
    case "extension":
      return {
        title: "Pending Independent Verification Requests",
        badge: "Segregation of Duties",
        rows: [
          { title: "Green Valley Farm — 5.0 ac Lease & Plot GPS", sub: "Submitted by Marcus Gabriel · SHA-256 hash attached · Ready for Tier 4 check", tag: "Verify Now", tagTone: "green", action: "__AF.go(11)" },
          { title: "Belle Vue Poultry — Biosecurity & Withdrawal Log", sub: "Broiler cycle #14 · Medication withdrawal date verified safe", tag: "Review", tagTone: "amber", action: "__AF.go(11)" },
          { title: "Micoud Banana Co-op — Sigatoka Scouting Sheet", sub: "12 smallholder plots requesting Ministry advisory endorsement", tag: "Field Visit", tagTone: "blue", action: "__AF.go(9)" },
        ],
        footerCta: "Open Digital Farm Passport Verification Desk →",
        footerAction: "__AF.go(11)",
      };
    case "fisher":
      return {
        title: "Vessel, Gear & Seamoss Production Pulse",
        badge: "Offline Ready",
        rows: [
          { title: "MV Piton Star · 28ft Pirogue (SLU-F-204)", sub: "Licence valid through Dec 2027 · Safety flares & VHF checked · 186 / 200 eng hrs", tag: "Sea-Ready", tagTone: "green", action: "__AF.go(17)" },
          { title: "Praslin Seamoss Plot #3 (Eucheuma cottonii)", sub: "Day 42 of 56-day cycle · Projected 240 kg wet → 38 kg dried (EC$185/kg)", tag: "Harvest Soon", tagTone: "blue", action: "__AF.go(17)" },
          { title: "Soufrière Bay Resort Standing Seafood Order", sub: "100 lb chilled Mahi-Mahi fillets @ EC$18/lb · Cold-chain QR required", tag: "EC$1,800 PO", tagTone: "amber", action: "__AF.go(2)" },
        ],
        footerCta: "Open Full Blue Economy Fisheries & Seamoss ERP →",
        footerAction: "__AF.go(17)",
      };
    case "lender":
      return {
        title: "Active Agricultural Credit Pipeline",
        badge: "Maker-Checker",
        rows: [
          { title: "Green Valley Farm — EC$25,000 Working Capital", sub: "CRI 78.1 · Drought DSCR 1.13x · Passport Consent Active · 6/7 Docs Verified", tag: "Committee", tagTone: "green", action: "__AF.go(12)" },
          { title: "MV Piton Star — EC$32,000 Outboard & Cold Box", sub: "Blue Passport Verified · Vessel Insurance Quote Attached · Seasonal Schedule", tag: "Underwriting", tagTone: "blue", action: "__AF.go(16)" },
          { title: "Choiseul Root Crop Co-op — EC$65,000 Tractor Share", sub: "Group collateral + 18 active member ledgers · Mock Emortelle Ready", tag: "2nd Sign-Off", tagTone: "amber", action: "__AF.go(16)" },
        ],
        footerCta: "Open Credit Union & Loan Origination Suite →",
        footerAction: "__AF.go(16)",
      };
    case "buyer":
      return {
        title: "Ready Now & Upcoming Island Harvests",
        badge: "Direct Farm Gate",
        rows: [
          { title: "Roma Tomatoes · Grade A Retail Ready", sub: "Green Valley Farm (Dennery) · 600 lb available · EC$5.00/lb · GAP Verified", tag: "READY NOW", tagTone: "green", action: "__AF.go(2)" },
          { title: "Yellow Yam & Dasheen · Export / Supermarket", sub: "Choiseul Growers Co-op · 1,350 lb projected · EC$4.25/lb · Cold-chain opt", tag: "READY IN 4D", tagTone: "amber", action: "__AF.go(2)" },
          { title: "Chilled Mahi-Mahi & Seamoss Gel · Traceable", sub: "Praslin Fishers · 145 lb fresh catch · QR Batch #SLU-B26-09", tag: "BOAT FRESH", tagTone: "blue", action: "__AF.go(2)" },
        ],
        footerCta: "Open Full Caribbean Agri-Marketplace →",
        footerAction: "__AF.go(2)",
      };
    case "student":
      return {
        title: "My Courses, Study Guides & Calculators",
        badge: "SALCC · OECS",
        rows: [
          { title: "Module 4: Tropical Livestock & Poultry Health", sub: "Broiler biosecurity, FAMACHA worm scoring & vaccine withdrawal dates", tag: "In Progress", tagTone: "blue", action: "__AF.go(9)" },
          { title: "National Backyard & Greenhouse Agriculture", sub: "Drip fertigation, shade-house ventilation & CARICOM 25-by-25 food security", tag: "Completed ✓", tagTone: "green", action: "__AF.go(9)" },
          { title: "Agronomy & Feed Calculator Lab", sub: "Compute plant spacing, NPK kg/acre, feed conversion ratio & harvest date", tag: "Interactive", tagTone: "amber", action: "__AF.go(1)" },
        ],
        footerCta: "Open Academy, SALCC Syllabus & Encyclopedia →",
        footerAction: "__AF.go(9)",
      };
    case "farmer":
    default:
      return {
        title: "Active Crop Cycles & Harvest Countdown",
        badge: "5.0 Acres Active",
        rows: [
          { title: "Roma Tomatoes · Block A (1.5 ac)", sub: "Week 9 of 11 · Projected 2,400 lb · Est. EC$12,000 · Buyer PO Linked", tag: "82% Ready", tagTone: "green", action: "__AF.go(15)" },
          { title: "Yellow Yam · Block B (2.0 ac)", sub: "Month 5 of 8 · Raised mounds healthy · Next NPK side-dress in 9 days", tag: "64% Growth", tagTone: "blue", action: "__AF.go(15)" },
          { title: "Dasheen (Taro) · Block C (1.5 ac)", sub: "Month 4 of 8 · Watch leaf blight after rain · Soil moisture optimal", tag: "48% Growth", tagTone: "amber", action: "__AF.go(15)" },
        ],
        footerCta: "Manage All Plots, Budgets & Harvests →",
        footerAction: "__AF.go(15)",
      };
  }
}

/**
 * Renders the clean, responsive Mobile & Laptop Regular User Interface
 * tailored to the active user's role (Farmer, Scientist, Extension Officer,
 * Fisher, Loan Officer, Buyer, or Student).
 */
export function renderRegularUserWorkspace(ctx = {}) {
  const roleId = getRoleExperienceConfig(ctx.activeExperienceRole || "farmer").id;
  const cfg = getRoleExperienceConfig(roleId);
  const kpis = buildRoleKpis(roleId, ctx);
  const secondary = buildRoleSecondaryPanel(roleId);
  const completedSet = ctx.completedTasks instanceof Set ? ctx.completedTasks : new Set();

  const greetingName = ctx.isAuthenticated && ctx.userName ? ctx.userName : cfg.personaName;
  const territoryLabel = `${ctx.countryFlag || "🇱🇨"} ${ctx.territoryName || "Saint Lucia"}`;
  const modeLabel = ctx.isAuthenticated ? "Live Account" : `${cfg.badge} · Role Preview`;

  const roleSwitcherPills = USER_EXPERIENCE_ROLES.map((r) => {
    const active = r.id === roleId;
    return `<button type="button" class="gfp-role-pill ${active ? "active" : ""}" aria-pressed="${active}" onclick="__AF.setExperienceRole('${r.id}')">
      <span aria-hidden="true">${r.icon}</span>
      <span>${esc(r.label)}</span>
    </button>`;
  }).join("");

  const quickActionHtml = cfg.quickActions
    .map(
      (qa) => `<button type="button" class="gfp-quick-card tone-${qa.tone}" onclick="${qa.action}">
        <span class="gfp-quick-ico" aria-hidden="true">${qa.icon}</span>
        <span class="gfp-quick-text">
          <strong>${esc(qa.title)}</strong>
          <small>${esc(qa.sub)}</small>
        </span>
      </button>`
    )
    .join("");

  const kpiHtml = kpis
    .map(
      (k) => `<article class="gfp-kpi-card tone-${k.tone}">
        <span class="gfp-kpi-label">${esc(k.label)}</span>
        <strong class="gfp-kpi-val">${esc(k.value)}</strong>
        <small class="gfp-kpi-sub">${esc(k.sub)}</small>
      </article>`
    )
    .join("");

  const tasksHtml = cfg.tasks
    .map((t) => {
      const isDone = completedSet.has(t.id) ? !t.done : t.done;
      return `<div class="gfp-task-row ${isDone ? "done" : ""}">
        <button type="button" class="gfp-task-check" aria-label="Toggle task ${esc(t.label)}" aria-pressed="${isDone}" onclick="__AF.toggleRoleTask('${t.id}')">
          ${isDone ? "✓" : ""}
        </button>
        <div class="gfp-task-body" onclick="${t.action}">
          <strong>${esc(t.label)}</strong>
          <small>${esc(t.meta)}</small>
        </div>
        <button type="button" class="gfp-task-open" aria-label="Open task action" onclick="${t.action}">→</button>
      </div>`;
    })
    .join("");

  const secondaryRowsHtml = secondary.rows
    .map(
      (row) => `<button type="button" class="gfp-list-row" onclick="${row.action}">
        <div class="gfp-list-main">
          <strong>${esc(row.title)}</strong>
          <small>${esc(row.sub)}</small>
        </div>
        <span class="gfp-badge tone-${row.tagTone}">${esc(row.tag)}</span>
      </button>`
    )
    .join("");

  return `
    <div class="gfp-user-shell" data-role-view="${esc(roleId)}">
      <!-- Role & Mode Switcher Strip (Compact on Mobile, Single Row on Laptop) -->
      <section class="gfp-role-switcher" aria-label="Preview Regular User Interface by Role">
        <div class="gfp-role-switcher-head">
          <div>
            <span class="gfp-eyebrow">GFP-GROW, FINANCE PROSPER · REGULAR USER APP VIEW (MOBILE &amp; LAPTOP)</span>
            <p class="gfp-switcher-sub">Tap any role below to experience the exact daily screen, sidebar, and mobile bottom bar that user sees.</p>
          </div>
          <div class="gfp-mode-actions">
            <button type="button" class="gfp-mode-btn" style="background:linear-gradient(135deg,#0B3242,#103D30);color:#fff;border-color:#0E4D64;" onclick="__AF.go(17)">🌊🌿 Blue &amp; Green Economy</button>
            <button type="button" class="gfp-mode-btn" onclick="__AF.jumpToAllModules()">🗂️ All Modules &amp; Docs</button>
            <button type="button" class="gfp-mode-btn" onclick="__AF.setUiMode('executive')">🏛️ Executive Overview</button>
            <button type="button" class="gfp-mode-btn ghost" onclick="__AF.openShare()">📲 Share QR</button>
          </div>
        </div>
        <div class="gfp-role-pill-bar" role="tablist" aria-label="Select User Role Workspace">
          ${roleSwitcherPills}
        </div>
      </section>

      <!-- Unified Blue & Green Economy Quick Launcher Banner -->
      <section class="surface-card" aria-label="Blue and Green Economy Workspace" style="padding:13px 16px;border:1px solid #BCD7DF;background:linear-gradient(135deg,#F1FAFC 0%,#ECF7F2 100%);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;">
        <div style="flex:1 1 320px;min-width:0;">
          <span class="pill" style="background:linear-gradient(135deg,#0E4D64,#103D30);color:#fff;border-color:#0E4D64;font-size:10.5px;">🌊 BLUE &amp; 🌿 GREEN ECONOMY TAB</span>
          <div style="font-weight:800;font-size:14.5px;color:#0E4D64;margin-top:4px;">Unified Blue &amp; Green Economy Hub — Sea Moss, Fisheries, Aquaculture, Green Crops &amp; Climate MRV</div>
          <small style="color:#355260;">All Blue Economy (Saint Lucia Sea Moss Traceability, 15-Org Repo, Fisheries, Boat-to-Hotel) &amp; Green Economy (Crop Budgets, National Greenhouse, Climate GIS, Carbon MRV) cards live under one tab.</small>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" class="go" style="font-size:12.5px;padding:8px 13px;" onclick="__AF.go(17)">🌊🌿 Open Blue &amp; Green Economy →</button>
          <button type="button" class="ghost" style="font-size:12.5px;padding:8px 12px;" onclick="__AF.openBlueGreenTab('seamoss_trace')">🪸 Sea Moss Traceability</button>
          <button type="button" class="ghost" style="font-size:12.5px;padding:8px 12px;" onclick="__AF.openBlueGreenTab('green_economy')">🌿 Green Economy Hub</button>
        </div>
      </section>

      <!-- Personalized Role Welcome Banner -->
      <section class="gfp-greeting-card" style="--role-accent:${cfg.accent};--role-soft:${cfg.accentSoft};">
        <div class="gfp-greeting-main">
          <div class="gfp-greeting-badges">
            <span class="gfp-role-chip">${cfg.icon} ${esc(cfg.label)} Workspace</span>
            <span class="gfp-status-chip">${esc(territoryLabel)} · ${esc(modeLabel)}</span>
            <span class="gfp-status-chip offline-ok">● Offline Ready</span>
          </div>
          <h1 class="gfp-greeting-title">Good day, ${esc(greetingName)}</h1>
          <p class="gfp-greeting-org">${esc(ctx.isAuthenticated ? `${cfg.badge} · ${ctx.territoryName || "Saint Lucia"}` : cfg.personaOrg)}</p>
          <p class="gfp-greeting-sub">${esc(cfg.greetingSub)}</p>
        </div>
        <div class="gfp-greeting-voice">
          <button type="button" class="gfp-voice-cta" onclick="__AF.zeOpen('${roleId === "fisher" ? "fisher" : "farmer"}')">
            <span class="gfp-voice-ico" aria-hidden="true">🗣️</span>
            <span>
              <strong>Easy Field &amp; Water Mode</strong>
              <small>No typing · Giant taps &amp; 1-word voice</small>
            </span>
          </button>
          <button type="button" class="gfp-vision-cta" onclick="__AF.toggleVisionFirstMode()">
            👁️ Vision-First High Contrast
          </button>
        </div>
      </section>

      <!-- Role-Specific Live Advisory / Compliance Banner -->
      <section class="gfp-advisory-banner tone-${cfg.alertBanner.tone}" role="status">
        <div class="gfp-advisory-body">
          <span class="gfp-advisory-ico" aria-hidden="true">${cfg.alertBanner.icon}</span>
          <div>
            <strong>${esc(cfg.alertBanner.title)}</strong>
            <p>${esc(cfg.alertBanner.detail)}</p>
          </div>
        </div>
        <button type="button" class="gfp-advisory-btn" onclick="${cfg.alertBanner.ctaAction}">${esc(cfg.alertBanner.ctaLabel)}</button>
      </section>

      <!-- 4 Big Thumb-Friendly Quick Actions (2x2 on Phone, 4-across on Laptop) -->
      <section class="gfp-section" aria-label="Quick Actions">
        <div class="gfp-sec-head">
          <h2>Quick Actions</h2>
          <span>Designed for 1-tap field &amp; laptop workflows</span>
        </div>
        <div class="gfp-quick-grid">
          ${quickActionHtml}
        </div>
      </section>

      <!-- Role KPIs (2x2 on Phone, 4-across on Laptop) -->
      <section class="gfp-section" aria-label="Key Metrics">
        <div class="gfp-kpi-grid">
          ${kpiHtml}
        </div>
      </section>

      <!-- Main 2-Column Laptop / Stacked Mobile Operational Grid -->
      <div class="gfp-work-grid">
        <section class="gfp-panel" aria-label="Today's Priority Actions">
          <div class="gfp-panel-head">
            <div>
              <h3>Today’s Priorities</h3>
              <small>Tap checkbox to complete or tap any row to open the tool</small>
            </div>
            <span class="gfp-pill-soft">${cfg.tasks.length} items</span>
          </div>
          <div class="gfp-task-list">
            ${tasksHtml}
          </div>
        </section>

        <section class="gfp-panel" aria-label="${esc(secondary.title)}">
          <div class="gfp-panel-head">
            <div>
              <h3>${esc(secondary.title)}</h3>
              <small>Live operational items for ${esc(cfg.label)} accounts</small>
            </div>
            <span class="gfp-pill-soft">${esc(secondary.badge)}</span>
          </div>
          <div class="gfp-list-stack">
            ${secondaryRowsHtml}
          </div>
          <button type="button" class="gfp-panel-foot-btn" onclick="${secondary.footerAction}">${esc(secondary.footerCta)}</button>
        </section>
      </div>

      <!-- AskJACS Instant Field Prompt Bar (Always 1 Tap Away on Phone & Laptop) -->
      <section class="gfp-ask-bar" aria-label="Quick AskJACS AI Bar">
        <div class="gfp-ask-bar-left">
          <span class="gfp-ask-spark" aria-hidden="true">✦</span>
          <div>
            <strong>AskJACS AI · ${esc(cfg.label)} Assistant</strong>
            <small>Powered by The OECS AI Institute · Grounded in 14 global &amp; Caribbean repositories · EN / Kwéyòl / FR / ES</small>
          </div>
        </div>
        <div class="gfp-ask-bar-actions">
          <button type="button" class="af-btn-gold" onclick="__AF.go(0)">Ask a Question →</button>
          <button type="button" class="ghost" onclick="__AF.openTeleConsult()">🩺 Camera Exam</button>
          <a class="ghost" href="/launch/index.html" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center;padding:8px 12px;border-radius:10px;font-size:12.5px;font-weight:700;border:1px solid rgba(255,255,255,0.28);">📣 Brochure &amp; Manual</a>
        </div>
      </section>
    </div>
  `;
}
