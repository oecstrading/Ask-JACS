/**
 * GFP-Grow, Finance Prosper
 * Portable Executive UI Shell, 12-Module Sidebar Registry, Public Landing,
 * 6 Role-Based Dashboards, Interactive Vector Charts, and Production & Harvest Module.
 *
 * ZERO Firebase SDK dependency — 100% deterministic, offline-safe, and portable.
 */

import { renderQrSvg } from "./qr-share.js";

export const AGRIFORTE_SIDEBAR_MODULES = [
  {
    id: "dashboard",
    group: "Core",
    label: "Dashboard",
    shortLabel: "Dashboard",
    page: 14,
    matchPages: [14, 18],
    access: "public_or_authenticated",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>`,
  },
  {
    id: "askjacs",
    group: "Core",
    label: "AskJACS AI",
    shortLabel: "AskJACS AI",
    page: 0,
    matchPages: [0],
    access: "public_qa_allowed",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M5 19l1 2 1-2 2-1-2-1-1-2-1 2-2 1 2 1z"/></svg>`,
  },
  {
    id: "farm",
    group: "Operations",
    label: "Farm Management",
    shortLabel: "Farm Mgmt",
    page: 3,
    matchPages: [3, 5],
    access: "farmer_and_ops",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6"/><path d="M5 10v10h14V10"/><path d="M9 20v-6h6v6"/></svg>`,
  },
  {
    id: "production",
    group: "Operations",
    label: "Production and Harvest",
    shortLabel: "Production",
    page: 15,
    matchPages: [15, 17],
    access: "farmer_and_ops",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
  },
  {
    id: "finance",
    group: "Finance & Capital",
    label: "Finance and Accounting",
    shortLabel: "Finance",
    page: 4,
    matchPages: [4],
    access: "farmer_and_accountant",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M8 15h4"/><path d="M15 15h2"/></svg>`,
  },
  {
    id: "passport",
    group: "Finance & Capital",
    label: "Digital Farm Passport",
    shortLabel: "Passport",
    page: 11,
    matchPages: [11],
    access: "consent_or_verifier",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2.5"/><circle cx="12" cy="10" r="3"/><path d="M8 17h8"/></svg>`,
  },
  {
    id: "loans",
    group: "Finance & Capital",
    label: "Loans and Financing",
    shortLabel: "Loans",
    page: 12,
    matchPages: [12, 16],
    access: "farmer_lender_committee",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M3 10h18"/><path d="M5 6l7-3 7 3"/><path d="M6 10v11"/><path d="M10 10v11"/><path d="M14 10v11"/><path d="M18 10v11"/></svg>`,
  },
  {
    id: "marketplace",
    group: "Markets & Climate",
    label: "Marketplace",
    shortLabel: "Marketplace",
    page: 2,
    matchPages: [2],
    access: "public_catalog_and_buyers",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l2-5h14l2 5"/><path d="M3 9h18v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9z"/><path d="M9 14v7"/><path d="M15 14v7"/></svg>`,
  },
  {
    id: "climate",
    group: "Markets & Climate",
    label: "Climate Intelligence",
    shortLabel: "Climate",
    page: 6,
    matchPages: [6],
    access: "public_advisory",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9z"/><path d="M12 13v4"/><path d="M10 15h4"/></svg>`,
  },
  {
    id: "academy",
    group: "Knowledge & Analytics",
    label: "Academy and Extension",
    shortLabel: "Academy",
    page: 9,
    matchPages: [9, 1, 7, 8],
    access: "public_knowledge",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>`,
  },
  {
    id: "reports",
    group: "Knowledge & Analytics",
    label: "Reports and Analytics",
    shortLabel: "Reports",
    page: 10,
    matchPages: [10],
    access: "stakeholder_analytics",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="0.5"/><rect x="12" y="8" width="3" height="10" rx="0.5"/><rect x="17" y="5" width="3" height="13" rx="0.5"/></svg>`,
  },
  {
    id: "admin",
    group: "Governance",
    label: "Administration",
    shortLabel: "Admin",
    page: 13,
    matchPages: [13],
    access: "admin_enforced",
    icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 4v6c0 5-3.5 9.5-7 10-3.5-.5-7-5-7-10V6l7-4z"/><path d="M9 12l2 2 4-4"/></svg>`,
  },
];

export const ROLE_DASHBOARD_PROFILES = [
  {
    id: "farmer",
    label: "Farmer",
    badge: "Producer Workspace",
    serverRoles: ["farmer", "smallholder_farmer", "commercial_farmer", "employee", "manager", "cooperative"],
    summary: "Crop cycles, double-entry ledger, Digital Farm Passport readiness, harvest sales & AskJACS AI.",
    accent: "#103D30",
  },
  {
    id: "lender",
    label: "Lender",
    badge: "Credit & Portfolio",
    serverRoles: ["loan_officer", "committee", "lender_admin", "accountant"],
    summary: "Consent-gated borrower passports, stressed DSCR underwriting, 9-stage loan pipeline & PAR 30/90 monitoring.",
    accent: "#173B56",
  },
  {
    id: "buyer",
    label: "Buyer",
    badge: "Commercial Procurement",
    serverRoles: ["buyer"],
    summary: "Forward harvest commitments, supermarket supply-gap planning, Grade A delivery acceptance & settlement.",
    accent: "#5A8D4E",
  },
  {
    id: "extension",
    label: "Extension Officer",
    badge: "Field Verification & Advisory",
    serverRoles: ["extension_officer", "verifier"],
    summary: "Independent evidence verification (segregation of duties), parish field visits, Tele-Vet triage & Encyclopedia authoring.",
    accent: "#2D6A4F",
  },
  {
    id: "government",
    label: "Government Agency",
    badge: "Ministry & Food Security",
    serverRoles: ["country_admin", "ministry_admin", "platform_admin"],
    summary: "Saint Lucia 12-month Pilot KPIs, food-import substitution, parish climate alerts & Backyard/Greenhouse rollout.",
    accent: "#1B4332",
  },
  {
    id: "investor",
    label: "Investor",
    badge: "Capital & Growth Model",
    serverRoles: ["investor_aggregate", "platform_admin"],
    summary: "3-year USD SaaS & institutional revenue model ($70k→$460k), $250k pilot envelope & unit-economics scaling.",
    accent: "#7C5E10",
  },
];

const esc = (s) =>
  String(s ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

export function getActiveSidebarModule(pageIdx) {
  return (
    AGRIFORTE_SIDEBAR_MODULES.find((m) => m.matchPages.includes(pageIdx)) ||
    AGRIFORTE_SIDEBAR_MODULES[0]
  );
}

export function mapAuthRoleToDashboard(authRole) {
  const r = String(authRole || "farmer").toLowerCase();
  const match = ROLE_DASHBOARD_PROFILES.find((p) => p.serverRoles.includes(r));
  return match ? match.id : "farmer";
}

/**
 * Interactive Retina Vector Chart #1: 3-Year Revenue, Operating Cost & Surplus
 */
export function renderRevenueCostSvgChart(years) {
  const rows = Array.isArray(years) && years.length ? years : [
    { year: 1, revenueUsd: 70000, operatingCostsUsd: 165000, operatingSurplusUsd: -95000 },
    { year: 2, revenueUsd: 244000, operatingCostsUsd: 225000, operatingSurplusUsd: 19000 },
    { year: 3, revenueUsd: 460000, operatingCostsUsd: 320000, operatingSurplusUsd: 140000 },
  ];
  const maxVal = Math.max(500000, ...rows.map((r) => Math.max(r.revenueUsd, r.operatingCostsUsd)));
  const chartW = 540;
  const chartH = 210;
  const baseY = 175;
  const plotH = 140;
  const groupW = 145;
  const startX = 72;

  const gridLines = [0, 0.25, 0.5, 0.75, 1].map((frac) => {
    const y = Math.round(baseY - frac * plotH);
    const val = Math.round((maxVal * frac) / 1000);
    return `<line x1="56" y1="${y}" x2="${chartW - 14}" y2="${y}" stroke="#E3E8DF" stroke-dasharray="3 3"/>
            <text x="50" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#536B62">$${val}k</text>`;
  });

  const bars = rows.map((r, idx) => {
    const gx = startX + idx * groupW;
    const revH = Math.max(4, Math.round((r.revenueUsd / maxVal) * plotH));
    const costH = Math.max(4, Math.round((r.operatingCostsUsd / maxVal) * plotH));
    const revY = baseY - revH;
    const costY = baseY - costH;
    const surplus = r.operatingSurplusUsd ?? (r.revenueUsd - r.operatingCostsUsd);
    return `<g>
      <rect x="${gx}" y="${revY}" width="36" height="${revH}" rx="5" fill="#103D30">
        <title>Year ${r.year} Revenue: US$${r.revenueUsd.toLocaleString()}</title>
      </rect>
      <text x="${gx + 18}" y="${revY - 6}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#103D30">$${Math.round(r.revenueUsd / 1000)}k</text>
      <rect x="${gx + 44}" y="${costY}" width="36" height="${costH}" rx="5" fill="#D5B66B">
        <title>Year ${r.year} Operating Cost: US$${r.operatingCostsUsd.toLocaleString()}</title>
      </rect>
      <text x="${gx + 62}" y="${costY - 6}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#7C5E10">$${Math.round(r.operatingCostsUsd / 1000)}k</text>
      <text x="${gx + 40}" y="${baseY + 18}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#18382E">Year ${r.year}</text>
      <text x="${gx + 40}" y="${baseY + 31}" text-anchor="middle" font-size="10" fill="${surplus >= 0 ? "#2D6A4F" : "#9A3412"}">${surplus >= 0 ? "+" : "-"}$${Math.abs(Math.round(surplus / 1000))}k</text>
    </g>`;
  });

  return `<figure class="af-chart-box" aria-label="3-Year Revenue versus Operating Cost Chart">
    <div class="af-chart-head">
      <strong>3-Year Financial Trajectory (USD · Model Projection)</strong>
      <span class="af-legend">
        <span><i style="background:#103D30"></i>Revenue</span>
        <span><i style="background:#D5B66B"></i>Operating Costs</span>
      </span>
    </div>
    <svg viewBox="0 0 ${chartW} ${chartH}" role="img" aria-label="Grouped bar chart comparing 3-year projected revenue and operating costs" class="af-svg-chart">
      ${gridLines.join("")}
      <line x1="56" y1="${baseY}" x2="${chartW - 14}" y2="${baseY}" stroke="#103D30" stroke-opacity="0.25"/>
      ${bars.join("")}
    </svg>
  </figure>`;
}

/**
 * Interactive Retina Vector Chart #2: Lender Portfolio PAR Aging & Delinquency
 */
export function renderParAgingSvgChart(borrowers) {
  const raw = Array.isArray(borrowers) && borrowers.length ? borrowers : [
    { name: "Green Valley Farm (Demo)", loanPrincipalXcd: 50000, outstandingPrincipalMinor: 3900000, daysOverdue: 0 },
    { name: "Dennery Valley Plot #11", loanPrincipalXcd: 46500, outstandingPrincipalMinor: 3627000, daysOverdue: 42 },
    { name: "Soufrière Valley Plot #17", loanPrincipalXcd: 23500, outstandingPrincipalMinor: 1833000, daysOverdue: 95 },
    { name: "Vieux Fort Plot #22", loanPrincipalXcd: 41000, outstandingPrincipalMinor: 3198000, daysOverdue: 42 },
    { name: "Micoud Valley Plot #34", loanPrincipalXcd: 35000, outstandingPrincipalMinor: 2730000, daysOverdue: 95 },
  ];
  // Prioritize showing Green Valley + overdue/watch borrowers so aging risk is visible at a glance
  const sorted = [...raw].sort((a, b) => {
    const aGv = String(a.id || "").includes("01") ? 1 : 0;
    const bGv = String(b.id || "").includes("01") ? 1 : 0;
    if (aGv !== bGv) return bGv - aGv;
    return Number(b.daysOverdue ?? b.daysPastDue ?? 0) - Number(a.daysOverdue ?? a.daysPastDue ?? 0);
  });
  const top5 = sorted.slice(0, 5);
  const getPrincipalXcd = (b) =>
    Number(
      b.outstandingPrincipalMinor !== undefined
        ? Math.round(b.outstandingPrincipalMinor / 100)
        : b.outstandingPrincipalXcd ?? b.loanPrincipalXcd ?? 0
    );
  const maxPrincipal = Math.max(40000, ...top5.map(getPrincipalXcd));
  const rowsSvg = top5.map((b, i) => {
    const y = 24 + i * 36;
    const p = getPrincipalXcd(b);
    const barW = Math.max(14, Math.round((p / maxPrincipal) * 245));
    const dpd = Number(b.daysOverdue ?? b.daysPastDue ?? 0);
    const fill = dpd >= 90 ? "#B91C1C" : dpd >= 30 ? "#C2410C" : dpd > 0 ? "#D5B66B" : "#103D30";
    const status = dpd >= 90 ? `PAR 90 (${dpd}d)` : dpd >= 30 ? `PAR 30 (${dpd}d)` : dpd > 0 ? `Watch (${dpd}d)` : "Current";
    return `<g>
      <text x="8" y="${y + 13}" font-size="11.5" font-weight="600" fill="#102B23">${esc(String(b.farmName || b.name || "Farm").replace(" (Demo)", "").slice(0, 21))}</text>
      <rect x="165" y="${y}" width="245" height="18" rx="6" fill="#E9EFE6"/>
      <rect x="165" y="${y}" width="${barW}" height="18" rx="6" fill="${fill}">
        <title>${esc(b.farmName || b.name)}: EC$${p.toLocaleString()} · ${status}</title>
      </rect>
      <text x="418" y="${y + 13}" font-size="11" font-weight="700" fill="${fill}">EC$${(p / 1000).toFixed(1)}k · ${status}</text>
    </g>`;
  });

  return `<figure class="af-chart-box" aria-label="Lender Portfolio Principal and PAR Aging Chart">
    <div class="af-chart-head">
      <strong>Active Portfolio Principal &amp; Delinquency Aging (Demo)</strong>
      <span class="af-legend">
        <span><i style="background:#103D30"></i>Current</span>
        <span><i style="background:#D5B66B"></i>1–29d</span>
        <span><i style="background:#C2410C"></i>PAR 30</span>
        <span><i style="background:#B91C1C"></i>PAR 90</span>
      </span>
    </div>
    <svg viewBox="0 0 560 212" role="img" aria-label="Horizontal bar chart of borrower principal balances colored by delinquency bucket" class="af-svg-chart">
      ${rowsSvg.join("")}
    </svg>
  </figure>`;
}

/**
 * Interactive Retina Vector Chart #3: 6-Month Seasonal Cash Inflow vs. Outflow
 */
export function renderCashFlowSvgChart(monthlyPlan) {
  const rows = Array.isArray(monthlyPlan) && monthlyPlan.length ? monthlyPlan : [
    { month: 1, inflowXcd: 0, outflowXcd: 9643 },
    { month: 2, inflowXcd: 0, outflowXcd: 7577 },
    { month: 3, inflowXcd: 0, outflowXcd: 6199 },
    { month: 4, inflowXcd: 52920, outflowXcd: 4822 },
    { month: 5, inflowXcd: 70560, outflowXcd: 3444 },
    { month: 6, inflowXcd: 52920, outflowXcd: 2755 },
  ];
  const maxVal = Math.max(20000, ...rows.map((r) => Math.max(Number(r.inflowXcd || 0), Number(r.outflowXcd || 0))));
  const baseY = 166;
  const plotH = 128;

  const bars = rows.slice(0, 6).map((r, i) => {
    const x = 62 + i * 78;
    const inH = Number(r.inflowXcd || 0) > 0 ? Math.max(4, Math.round((Number(r.inflowXcd) / maxVal) * plotH)) : 2;
    const outH = Number(r.outflowXcd || 0) > 0 ? Math.max(4, Math.round((Number(r.outflowXcd) / maxVal) * plotH)) : 2;
    const mLbl = typeof r.month === "number" ? `M${r.month}` : String(r.month);
    return `<g>
      <rect x="${x}" y="${baseY - inH}" width="24" height="${inH}" rx="4" fill="#103D30">
        <title>${esc(mLbl)} Cash Inflow: EC$${Number(r.inflowXcd || 0).toLocaleString()}</title>
      </rect>
      <rect x="${x + 28}" y="${baseY - outH}" width="24" height="${outH}" rx="4" fill="#80AD77">
        <title>${esc(mLbl)} Cash Outflow: EC$${Number(r.outflowXcd || 0).toLocaleString()}</title>
      </rect>
      <text x="${x + 26}" y="${baseY + 18}" text-anchor="middle" font-size="11" font-weight="600" fill="#18382E">${esc(mLbl)}</text>
    </g>`;
  });

  const grid = [0, 0.5, 1].map((f) => {
    const y = Math.round(baseY - f * plotH);
    return `<line x1="50" y1="${y}" x2="532" y2="${y}" stroke="#E3E8DF" stroke-dasharray="3 3"/>
            <text x="44" y="${y + 4}" text-anchor="end" font-size="10" fill="#536B62">$${Math.round((maxVal * f) / 1000)}k</text>`;
  });

  return `<figure class="af-chart-box" aria-label="6-Month Cash Inflow versus Outflow Chart">
    <div class="af-chart-head">
      <strong>6-Month Seasonal Cash Flow Plan (XCD · Forecast)</strong>
      <span class="af-legend">
        <span><i style="background:#103D30"></i>Cash Inflow</span>
        <span><i style="background:#80AD77"></i>Cash Outflow</span>
      </span>
    </div>
    <svg viewBox="0 0 548 196" role="img" aria-label="Six-month bar chart of seasonal farm cash inflows and outflows" class="af-svg-chart">
      ${grid.join("")}
      ${bars.join("")}
    </svg>
  </figure>`;
}

/**
 * Interactive Retina Vector Chart #4: Buyer Demand vs. Contracted Farm Supply Gap
 */
export function renderSupplyGapSvgChart() {
  const items = [
    { crop: "Roma Tomatoes", demandLb: 800, contractedLb: 600 },
    { crop: "Sweet Peppers", demandLb: 520, contractedLb: 420 },
    { crop: "Dasheen / Taro", demandLb: 650, contractedLb: 480 },
    { crop: "Yellow Yam", demandLb: 440, contractedLb: 310 },
    { crop: "Scotch Bonnet", demandLb: 180, contractedLb: 165 },
  ];
  const maxLb = 850;
  const rows = items.map((it, i) => {
    const y = 20 + i * 36;
    const demW = Math.round((it.demandLb / maxLb) * 260);
    const supW = Math.round((it.contractedLb / maxLb) * 260);
    const gap = it.demandLb - it.contractedLb;
    return `<g>
      <text x="8" y="${y + 13}" font-size="11.5" font-weight="600" fill="#102B23">${esc(it.crop)}</text>
      <rect x="140" y="${y}" width="${demW}" height="18" rx="6" fill="#E8DFC5"/>
      <rect x="140" y="${y}" width="${supW}" height="18" rx="6" fill="#103D30">
        <title>${esc(it.crop)}: ${it.contractedLb} lb contracted / ${it.demandLb} lb weekly demand</title>
      </rect>
      <text x="412" y="${y + 13}" font-size="11" font-weight="700" fill="${gap > 100 ? "#9A3412" : "#2D6A4F"}">${it.contractedLb}/${it.demandLb} lb (−${gap})</text>
    </g>`;
  });

  return `<figure class="af-chart-box" aria-label="Weekly Commercial Demand versus Contracted Supply Chart">
    <div class="af-chart-head">
      <strong>Weekly Supermarket Demand vs. Contracted Supply (Fictional Demo)</strong>
      <span class="af-legend">
        <span><i style="background:#103D30"></i>Contracted</span>
        <span><i style="background:#E8DFC5"></i>Unfilled Gap</span>
      </span>
    </div>
    <svg viewBox="0 0 548 205" role="img" aria-label="Horizontal comparison of weekly produce demand versus contracted farm supply" class="af-svg-chart">
      ${rows.join("")}
    </svg>
  </figure>`;
}

/**
 * Interactive Retina Vector Chart #5: 6-Pillar Explainable Credit Readiness Breakdown
 */
export function renderCreditPillarSvgChart(readiness) {
  const getPillarVal = (key, fallback) => {
    if (Array.isArray(readiness?.breakdown)) {
      const hit = readiness.breakdown.find((d) => d.key === key);
      if (hit && hit.value !== null && hit.value !== undefined) return Number(hit.value);
    } else if (readiness?.breakdown && readiness.breakdown[key] !== undefined && readiness.breakdown[key] !== null) {
      return Number(readiness.breakdown[key]);
    }
    return fallback;
  };
  const pillars = [
    { label: "Financial History (25%)", score: getPillarVal("financial", 82) },
    { label: "Cash Flow & DSCR (25%)", score: getPillarVal("cashFlow", 88) },
    { label: "Production Capacity (15%)", score: getPillarVal("production", 80) },
    { label: "Verified Evidence (15%)", score: getPillarVal("evidence", 60) },
    { label: "Market Offtake (10%)", score: getPillarVal("market", 74) },
    { label: "Climate Resilience (10%)", score: getPillarVal("climate", 72) },
  ];
  const rows = pillars.map((p, i) => {
    const y = 16 + i * 31;
    const w = Math.max(8, Math.round((Math.min(100, Math.max(0, p.score)) / 100) * 240));
    const fill = p.score >= 80 ? "#103D30" : p.score >= 65 ? "#5A8D4E" : "#D5B66B";
    return `<g>
      <text x="6" y="${y + 13}" font-size="11" font-weight="600" fill="#18382E">${esc(p.label)}</text>
      <rect x="192" y="${y}" width="240" height="16" rx="5" fill="#E9EFE6"/>
      <rect x="192" y="${y}" width="${w}" height="16" rx="5" fill="${fill}"/>
      <text x="442" y="${y + 13}" font-size="11.5" font-weight="700" fill="#103D30">${p.score}/100</text>
    </g>`;
  });

  return `<figure class="af-chart-box" aria-label="Explainable Credit Readiness 6-Pillar Breakdown">
    <div class="af-chart-head">
      <strong>Explainable Credit Readiness Index (25/25/15/15/10/10)</strong>
      <span class="af-status-chip verified">Score: ${readiness?.score ?? 78.4}/100</span>
    </div>
    <svg viewBox="0 0 510 206" role="img" aria-label="Six weighted readiness pillars chart" class="af-svg-chart">
      ${rows.join("")}
    </svg>
    <small class="af-chart-footnote">Internal readiness index only — not a validated credit score or probability of default; human credit committee review required.</small>
  </figure>`;
}

/**
 * Interactive Retina Vector Chart #6: Government / National Pilot Target Attainment
 */
export function renderPilotProgressSvgChart(kpis) {
  const rowsData = (kpis?.metrics || []).slice(0, 5);
  const rows = rowsData.map((m, i) => {
    const y = 18 + i * 36;
    const pct = m.actualPct !== undefined ? Math.min(100, m.actualPct) : Math.min(100, (m.actualCount / Math.max(1, m.targetCount)) * 100);
    const barW = Math.max(10, Math.round((pct / 100) * 210));
    const fill = m.meetsTarget ? "#103D30" : "#C2410C";
    return `<g>
      <text x="6" y="${y + 13}" font-size="11" font-weight="600" fill="#102B23">${esc(String(m.label).slice(0, 30))}</text>
      <rect x="232" y="${y}" width="210" height="16" rx="5" fill="#E9EFE6"/>
      <rect x="232" y="${y}" width="${barW}" height="16" rx="5" fill="${fill}"/>
      <text x="452" y="${y + 13}" font-size="11" font-weight="700" fill="${fill}">${m.actualPct !== undefined ? `${m.actualPct}%` : `${m.actualCount}/${m.targetCount}`}</text>
    </g>`;
  });

  return `<figure class="af-chart-box" aria-label="Saint Lucia 12-Month Pilot KPI Progress">
    <div class="af-chart-head">
      <strong>Saint Lucia 12-Month Pilot Target Attainment (Simulated)</strong>
      <span class="af-status-chip pending">100 Farmers · EC$1M Target</span>
    </div>
    <svg viewBox="0 0 530 202" role="img" aria-label="Pilot target attainment horizontal bar chart" class="af-svg-chart">
      ${rows.join("")}
    </svg>
  </figure>`;
}

/**
 * Public-Facing GFP-Grow, Finance Prosper Landing Hero + 6 Distinct Role-Based Dashboards (Page 14)
 */
export function renderAgriForteLandingAndDashboard(ctx) {
  const {
    isAuthenticated,
    isDemoMode,
    activeDashboardRole,
    serverRoleLabel,
    territoryName,
    countryFlag,
    statements,
    passportSummary,
    readiness,
    portfolio,
    budget,
    climateEval,
    pilotKpis,
    investmentSummary,
    procurementSummary,
    fieldVisitsCount,
    marketplaceCount,
    encyclopediaCount,
  } = ctx;

  const activeProfile =
    ROLE_DASHBOARD_PROFILES.find((p) => p.id === activeDashboardRole) || ROLE_DASHBOARD_PROFILES[0];

  const peakCashNeed = Math.abs(Number(budget?.peakCashDeficitXcd ?? budget?.peakCashNeedXcd ?? 23419));
  const breakEvenPrice = Number(budget?.breakEvenPriceXcd ?? budget?.breakEvenPricePerLbXcd ?? 0.88);
  const climateDscr = Number(climateEval?.forecastStressedDscr ?? climateEval?.stressedDscr ?? 1.13);
  const climateScenarioName = climateEval?.scenario?.label || climateEval?.scenarioLabel || "El Niño Dry Spell";
  const totalPortfolioXcd = Number(
    portfolio?.totalOutstandingMinor !== undefined
      ? Math.round(portfolio.totalOutstandingMinor / 100)
      : portfolio?.totalOutstandingXcd ?? 100000
  );

  const modeBanner = isDemoMode || !isAuthenticated
    ? `<div class="af-demo-strip" role="status">
        <div class="af-demo-strip-text">
          <span class="af-demo-pill">ISOLATED DEMO MODE · FICTIONAL DATA</span>
          <span>Viewing <strong>Green Valley Farm (Saint Lucia)</strong> &amp; 50 fictional farms, 5 fictional lenders, and fictional buyer <em>Island Fresh Markets (Demo)</em>. Zero real customer records are exposed.</span>
        </div>
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="af-btn-gold" onclick="__AF.openAuth('login')">🔐 Sign In to Live Account</button>
          <button type="button" class="ghost" onclick="__AF.go(0)">✦ AskJACS AI</button>
        </div>
      </div>`
    : `<div class="af-live-strip" role="status">
        <div class="af-demo-strip-text">
          <span class="af-live-pill">LIVE CLOUD WORKSPACE</span>
          <span>Authenticated server role: <strong>${esc(serverRoleLabel)}</strong> · Territory: <strong>${esc(countryFlag)} ${esc(territoryName)}</strong> · Offline IndexedDB persistence active.</span>
        </div>
        <button type="button" class="ghost" onclick="__AF.toggleDemoWorkspace()">🏛️ Switch to Isolated Demo</button>
      </div>`;

  // Hero Landing Banner with bespoke Caribbean agricultural photography
  const heroLanding = `
    <section class="af-exec-hero" aria-label="GFP-Grow, Finance Prosper Executive Landing">
      <div class="af-exec-hero-media">
        <img src="/images/hero-caribbean-farm.jpg" alt="Lush Caribbean rows of trellised tomatoes and sweet peppers in Saint Lucia at golden hour with tropical peaks behind" loading="eager">
        <div class="af-exec-hero-scrim" aria-hidden="true"></div>
      </div>
      <div class="af-exec-hero-content">
        <div class="af-exec-eyebrow">
          <span>THE OECS AI INSTITUTE · OECS TRADING &amp; INVESTMENT COMPANY LLC</span>
          <span class="af-exec-pill">${isAuthenticated && !isDemoMode ? "● LIVE WORKSPACE" : "● ISOLATED STAGING DEMO"}</span>
        </div>
        <h1 class="af-exec-title">GFP-<span>Grow, Finance Prosper</span></h1>
        <p class="af-exec-tagline">Caribbean Green &amp; Blue Economy Digital Enterprise Platform</p>
        <p class="af-exec-sub">
          Caribbean agricultural ERP, immutable double-entry accounting, Digital Farm Passport, Credit Readiness, commercial offtake, climate intelligence, and <strong>AskJACS AI</strong> (Knowledge Lead: <strong>The OECS AI Institute</strong>).
        </p>
        <div class="af-exec-actions">
          <button type="button" class="af-btn-gold" onclick="__AF.setUiMode('user')">📱 Regular User App View (By Role)</button>
          <button type="button" class="af-btn-outline-light" onclick="__AF.launchIsolatedDemo()">🏛️ Explore Isolated Demo (50 Farms)</button>
          <button type="button" class="af-btn-outline-light" onclick="__AF.go(17)">🌊 GFP Blue &amp; Green Hub</button>
          <button type="button" class="af-btn-outline-light" onclick="__AF.go(20)">🪸 Sea Moss Traceability (SLU)</button>
          <button type="button" class="af-btn-outline-light" onclick="__AF.go(18)">🏢 Commercial V4 · 8 Workspaces</button>
          <button type="button" class="af-btn-outline-light" onclick="__AF.go(16)">🏦 Laborie Credit Union Pilot Demo</button>
          <button type="button" class="af-btn-outline-light" onclick="__AF.go(0)">✦ AskJACS AI (Public Q&amp;A)</button>
          <button type="button" class="af-btn-outline-light" onclick="__AF.openTeleConsult()">🩺 Live Field Consult</button>
          <a class="af-btn-outline-light" href="#afDocsQrHub" style="text-decoration:none;display:inline-flex;align-items:center;">📚 User Manual &amp; Deck (QR)</a>
          ${
            !isAuthenticated
              ? `<button type="button" class="af-btn-outline-light" onclick="__AF.openAuth('register')">✨ Create Free Account</button>`
              : `<button type="button" class="af-btn-outline-light" onclick="__AF.go(4)">📒 Open Double-Entry Ledger</button>`
          }
        </div>
      </div>
    </section>`;

  // Downloadable User Manual & 18-Slide Executive Presentation with Offline ISO/IEC 18004 QR Codes
  const docOrigin =
    typeof window !== "undefined" && window.location && window.location.origin && window.location.origin.startsWith("http")
      ? window.location.origin
      : "https://askfordy--agriforte-staging-lxnac1a5.web.app";
  const manualFullUrl = `${docOrigin}/docs/manual.html`;
  const deckFullUrl = `${docOrigin}/docs/deck.html`;
  const launchFullUrl = `${docOrigin}/launch/index.html`;
  const manualQrSvg = renderQrSvg(manualFullUrl, 128, "#103D30");
  const deckQrSvg = renderQrSvg(deckFullUrl, 128, "#0E4D64");
  const launchQrSvg = renderQrSvg(launchFullUrl, 128, "#7C5808");

  const docsDownloadHub = `
    <section id="afDocsQrHub" class="surface-card" aria-label="GFP-Grow, Finance Prosper User Manual, Brochure, Launch Kit and Platform Presentation Downloads and QR Codes" style="margin:14px 0;padding:18px;border:1px solid #D5E2DA;background:linear-gradient(180deg,#FFFFFF 0%,#F7FAF8 100%);">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:10px;margin-bottom:14px;">
        <div>
          <span class="tag" style="background:#EEF5F1;color:#103D30;">Official Launch, Brochure &amp; Training Kit · V4.0</span>
          <h2 style="margin:5px 0 2px;font-size:19px;color:#103D30;">📚 Brochure, User Manual, Launch Letters &amp; Executive Presentation</h2>
          <small style="color:var(--muted);">Open online, print/save PDFs, download offline copies, or scan the QR codes on any phone to share with farmers, fishers, credit unions, hotels &amp; ministries.</small>
        </div>
      </div>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:14px;">
        <article style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;border:1px solid #EAD7A1;border-radius:14px;padding:14px;background:#fff;">
          <div style="flex:0 0 auto;background:#fff;border:1px solid #EAD7A1;border-radius:12px;padding:6px;text-align:center;">
            ${launchQrSvg}
            <div style="font-size:10px;font-weight:800;color:#7C5808;margin-top:3px;letter-spacing:.03em;">SCAN LAUNCH KIT</div>
          </div>
          <div style="flex:1 1 175px;min-width:0;">
            <span style="display:inline-block;font-size:10.5px;font-weight:800;background:#FDF3D7;color:#7C5808;padding:2px 8px;border-radius:999px;margin-bottom:5px;">BROCHURE · LETTERS · PRESS · RADIO</span>
            <h3 style="margin:0 0 5px;font-size:16px;color:#103D30;">📣 Brochure &amp; Launch Center</h3>
            <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);line-height:1.45;">
              Magazine-grade GFP brochure, customizable Ministerial, Credit Union &amp; Corporate Buyer letters, press release, and English/Kwéyòl WhatsApp &amp; radio scripts.
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              <a class="go" href="/launch/brochure.html" target="_blank" rel="noopener" style="text-decoration:none;font-size:12.5px;padding:8px 12px;background:#103D30;color:#FFFFFF;border-radius:9px;font-weight:700;display:inline-flex;align-items:center;">📄 Open Brochure</a>
              <a class="ghost" href="/launch/launch-letters.html" target="_blank" rel="noopener" style="text-decoration:none;font-size:12.5px;padding:8px 12px;background:#FDF7E6;color:#7C5808;border:1px solid #E5CC86;border-radius:9px;font-weight:700;display:inline-flex;align-items:center;">✉️ Executive Letters</a>
              <a class="ghost" href="/launch/index.html" target="_blank" rel="noopener" style="text-decoration:none;font-size:12.5px;padding:8px 12px;background:#EEF5F1;color:#103D30;border:1px solid #BDD4C7;border-radius:9px;font-weight:700;display:inline-flex;align-items:center;">📣 Launch Center</a>
            </div>
          </div>
        </article>

        <article style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;border:1px solid #DCE5DF;border-radius:14px;padding:14px;background:#fff;">
          <div style="flex:0 0 auto;background:#fff;border:1px solid #DCE5DF;border-radius:12px;padding:6px;text-align:center;">
            ${manualQrSvg}
            <div style="font-size:10px;font-weight:800;color:#103D30;margin-top:3px;letter-spacing:.03em;">SCAN USER MANUAL</div>
          </div>
          <div style="flex:1 1 175px;min-width:0;">
            <span style="display:inline-block;font-size:10.5px;font-weight:800;background:#E8F4EE;color:#103D30;padding:2px 8px;border-radius:999px;margin-bottom:5px;">11 CHAPTERS · 7 ROLE UIS · PWA</span>
            <h3 style="margin:0 0 5px;font-size:16px;color:#103D30;">📖 GFP-Grow, Finance Prosper V4.0 User Manual</h3>
            <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);line-height:1.45;">
              Step-by-step operational guide covering PWA install, all 7 Mobile &amp; Laptop Role UIs, Autonomous Onboarding, AskJACS AI, Kwéyòl Voice OS, Fisheries/Seamoss ERP, Double-Entry GL &amp; Credit Unions.
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              <a class="go" href="/docs/manual.html" target="_blank" rel="noopener" style="text-decoration:none;font-size:12.5px;padding:8px 12px;background:#103D30;color:#FFFFFF;border-radius:9px;font-weight:700;display:inline-flex;align-items:center;">📖 Open Manual</a>
              <a class="ghost" href="/docs/manual.html" download="GFP-Grow-Finance-Prosper-V4-User-Manual.html" style="text-decoration:none;font-size:12.5px;padding:8px 12px;background:#EEF5F1;color:#103D30;border:1px solid #BDD4C7;border-radius:9px;font-weight:700;display:inline-flex;align-items:center;">⬇ Download (.html / PDF)</a>
            </div>
          </div>
        </article>

        <article style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;border:1px solid #D3E4EC;border-radius:14px;padding:14px;background:#fff;">
          <div style="flex:0 0 auto;background:#fff;border:1px solid #D3E4EC;border-radius:12px;padding:6px;text-align:center;">
            ${deckQrSvg}
            <div style="font-size:10px;font-weight:800;color:#0E4D64;margin-top:3px;letter-spacing:.03em;">SCAN PRESENTATION</div>
          </div>
          <div style="flex:1 1 175px;min-width:0;">
            <span style="display:inline-block;font-size:10.5px;font-weight:800;background:#E6F3F8;color:#0E4D64;padding:2px 8px;border-radius:999px;margin-bottom:5px;">18 INTERACTIVE SLIDES · BOARDROOM READY</span>
            <h3 style="margin:0 0 5px;font-size:16px;color:#0E4D64;">📽️ Executive Platform Presentation</h3>
            <p style="margin:0 0 10px;font-size:12.5px;color:var(--muted);line-height:1.45;">
              Complete institutional deck detailing all Green &amp; Blue Economy features, 7 Role UIs, real Caribbean use cases, 50-farm &amp; 1,537-tenant SaaS economics &amp; Saint Lucia pilot roadmap.
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:7px;">
              <a class="go" href="/docs/deck.html" target="_blank" rel="noopener" style="text-decoration:none;font-size:12.5px;padding:8px 12px;background:#0E4D64;color:#FFFFFF;border-radius:9px;font-weight:700;display:inline-flex;align-items:center;">📽️ Open Presentation</a>
              <a class="ghost" href="/docs/deck.html" download="GFP-Grow-Finance-Prosper-V4-Presentation.html" style="text-decoration:none;font-size:12.5px;padding:8px 12px;background:#EBF5F9;color:#0E4D64;border:1px solid #B6D4E0;border-radius:9px;font-weight:700;display:inline-flex;align-items:center;">⬇ Download (.html / PDF)</a>
            </div>
          </div>
        </article>
      </div>
    </section>`;

  // Role Switcher Bar
  const roleSwitcher = `
    <section class="af-role-switcher-card" aria-label="Role-Based Dashboard Switcher">
      <div class="af-role-switcher-head">
        <div>
          <span class="tag">Stakeholder Workspaces · Server-Enforced RBAC</span>
          <h2 style="margin:4px 0 2px;font-size:19px">Role-Based Executive Dashboards</h2>
          <small>${esc(activeProfile.summary)}</small>
        </div>
        <div class="af-rbac-badge" title="Server permissions are enforced in Firestore Security Rules and Cloud Functions, never solely by hiding menus">
          🔒 ${isAuthenticated && !isDemoMode ? `Server Role: ${esc(serverRoleLabel)}` : "Demo Preview · Server RBAC Enforced in Live Mode"}
        </div>
      </div>
      <div class="af-role-tabs" role="tablist" aria-label="Select stakeholder dashboard">
        ${ROLE_DASHBOARD_PROFILES.map(
          (p) => `<button type="button" role="tab" aria-selected="${p.id === activeDashboardRole ? "true" : "false"}" class="af-role-tab ${p.id === activeDashboardRole ? "on" : ""}" onclick="__AF.setDashboardRole('${p.id}')">
            <strong>${esc(p.label)}</strong>
            <span>${esc(p.badge)}</span>
          </button>`
        ).join("")}
      </div>
    </section>`;

  // Role-specific Dashboard Content
  let roleBody = "";
  if (activeDashboardRole === "farmer") {
    roleBody = `
      <div class="af-kpi-row">
        <article class="af-kpi-card dark">
          <small>Operating Surplus (Unaudited)</small>
          <div class="af-kpi-val">EC$${Number(statements.netIncomeXcd || 35000).toLocaleString()}</div>
          <span class="af-kpi-meta">Revenue EC$${Number(statements.revenueXcd || 120000).toLocaleString()} · Double-Entry GL</span>
        </article>
        <article class="af-kpi-card">
          <small>Cash &amp; Replanting Reserve</small>
          <div class="af-kpi-val">EC$${Number(statements.cashXcd || 60000).toLocaleString()}</div>
          <span class="af-kpi-meta">Peak cash need EC$${peakCashNeed.toLocaleString()}</span>
        </article>
        <article class="af-kpi-card">
          <small>Digital Farm Passport</small>
          <div class="af-kpi-val">${passportSummary.verifiedCount}/${passportSummary.totalChecks} Checks</div>
          <span class="af-kpi-meta">${passportSummary.pctComplete}% Evidence Reviewed · SHA-256</span>
        </article>
        <article class="af-kpi-card">
          <small>Credit Readiness Index</small>
          <div class="af-kpi-val">${readiness.score ?? "N/A"}/100</div>
          <span class="af-kpi-meta">Stressed DSCR ${climateDscr.toFixed(2)}× · Human Review Req.</span>
        </article>
      </div>

      <div class="af-dash-grid-2">
        ${renderCashFlowSvgChart(budget.monthlyCashPlan)}
        ${renderCreditPillarSvgChart(readiness)}
      </div>

      <div class="af-dash-grid-3">
        <section class="af-action-card">
          <div class="af-card-photo"><img src="/images/hero-greenhouse-agtech.jpg" alt="Protected agriculture shadehouse with drip irrigation in the Eastern Caribbean" loading="lazy"></div>
          <span class="tag">Operations &amp; Yield</span>
          <h3>Production &amp; Harvest Schedule</h3>
          <p>Green Valley Farm (Demo) · 5.0 acres (2.8 ac Roma Tomatoes, 2.2 ac Sweet Peppers). Break-even EC$${breakEvenPrice.toFixed(2)}/lb.</p>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="go" onclick="__AF.go(15)">Open Production &amp; Harvest</button>
            <button type="button" class="ghost" onclick="__AF.openScalePos()">⚖️ Weigh Harvest</button>
          </div>
        </section>

        <section class="af-action-card">
          <span class="tag">AskJACS AI · Bookkeeping &amp; Field Triage</span>
          <h3>AI Farm Co-Pilot</h3>
          <p>Speak or type sales (e.g., <em>"Sold 250 lb tomatoes at EC$5/lb"</em>) to stage balanced double-entry drafts, or launch Live Tele-Agronomy camera triage.</p>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:auto">
            <button type="button" class="go" onclick="__AF.go(4)">📒 AI Accounting Draft</button>
            <button type="button" class="ghost" onclick="__AF.go(0)">✦ AskJACS AI</button>
          </div>
        </section>

        <section class="af-action-card">
          <span class="tag">Commercial Offtake &amp; Financing</span>
          <h3>Next Priority Actions</h3>
          <ul class="af-checklist">
            <li><strong>Buyer PO:</strong> Deliver Grade A Roma Tomatoes (600 lb PO · Island Fresh Markets Demo)</li>
            <li><strong>Passport:</strong> Complete independent extension &amp; accountant verification</li>
            <li><strong>Climate Alert:</strong> ${esc(climateScenarioName)} — monitor drip irrigation</li>
          </ul>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:8px">
            <button type="button" class="ghost" onclick="__AF.go(11)">🪪 Farm Passport</button>
            <button type="button" class="ghost" onclick="__AF.go(2)">🛒 Marketplace (${marketplaceCount})</button>
          </div>
        </section>
      </div>`;
  } else if (activeDashboardRole === "lender") {
    const lenderBorrowers = (portfolio.borrowers || [])
      .slice()
      .sort((a, b) => Number(b.daysOverdue ?? 0) - Number(a.daysOverdue ?? 0))
      .slice(0, 5);
    roleBody = `
      <div class="af-kpi-row">
        <article class="af-kpi-card dark">
          <small>Active Portfolio Principal (Demo)</small>
          <div class="af-kpi-val">EC$${totalPortfolioXcd.toLocaleString()}</div>
          <span class="af-kpi-meta">${portfolio.borrowerCount || 50} Fictional Facilities · 5 Fictional Lenders</span>
        </article>
        <article class="af-kpi-card">
          <small>PAR 30 Exposure</small>
          <div class="af-kpi-val">${Number(portfolio.par30Pct || 14).toFixed(1)}%</div>
          <span class="af-kpi-meta">PAR 90: ${Number(portfolio.par90Pct || 6).toFixed(1)}% · Automated Covenant Watch</span>
        </article>
        <article class="af-kpi-card">
          <small>Median Stressed DSCR</small>
          <div class="af-kpi-val">2.88×</div>
          <span class="af-kpi-meta">Threshold ≥ 1.25× under −20% revenue shock</span>
        </article>
        <article class="af-kpi-card">
          <small>Consent-Gated Passports</small>
          <div class="af-kpi-val">${passportSummary.consentActive ? "1 Active" : "Revoked"}</div>
          <span class="af-kpi-meta">MFA + Farmer Consent Verified Server-Side</span>
        </article>
      </div>

      <div class="af-dash-grid-2">
        ${renderParAgingSvgChart(portfolio.borrowers)}
        ${renderCreditPillarSvgChart(readiness)}
      </div>

      <section class="af-table-card">
        <div class="af-card-header-row">
          <div>
            <span class="tag">Underwriting &amp; Servicing Queue</span>
            <h3 style="margin:3px 0 0">Borrower Readiness &amp; Covenant Monitoring (Fictional Portfolio)</h3>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="go" onclick="__AF.go(12)">🏛️ Open Loans &amp; Financing</button>
            <button type="button" class="ghost" onclick="__AF.go(11)">🪪 Inspect Consented Passport</button>
          </div>
        </div>
        <div style="overflow-x:auto">
          <table class="af-stmt-table">
            <thead><tr><th>Borrower (Fictional)</th><th>Principal (XCD)</th><th>Days Past Due</th><th>Risk Bucket</th><th>Action</th></tr></thead>
            <tbody>
              ${lenderBorrowers.map((b) => {
                const dpd = Number(b.daysOverdue ?? b.daysPastDue ?? 0);
                const principal = Math.round(Number(b.outstandingPrincipalMinor ?? 0) / 100) || Number(b.loanPrincipalXcd || 0);
                const chip = dpd >= 90 ? "alert" : dpd >= 30 ? "pending" : "verified";
                const lbl = dpd >= 90 ? "PAR 90" : dpd >= 30 ? "PAR 30" : dpd > 0 ? "Watch" : "Current";
                return `<tr>
                  <td><strong>${esc(b.farmName || b.name)}</strong></td>
                  <td>EC$${principal.toLocaleString()}</td>
                  <td>${dpd} days</td>
                  <td><span class="af-status-chip ${chip}">${lbl}</span></td>
                  <td><button type="button" class="ghost" style="padding:4px 10px;font-size:12px" onclick="__AF.go(12)">Review File →</button></td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </section>`;
  } else if (activeDashboardRole === "buyer") {
    roleBody = `
      <div class="af-kpi-row">
        <article class="af-kpi-card dark">
          <small>Weekly Produce Demand</small>
          <div class="af-kpi-val">2,590 lb/wk</div>
          <span class="af-kpi-meta">Island Fresh Markets (Fictional Demo Buyer)</span>
        </article>
        <article class="af-kpi-card">
          <small>Contracted Local Supply</small>
          <div class="af-kpi-val">1,975 lb/wk</div>
          <span class="af-kpi-meta">76.3% Local Fulfillment · 615 lb Gap</span>
        </article>
        <article class="af-kpi-card">
          <small>Active Forward PO</small>
          <div class="af-kpi-val">${Number(procurementSummary.orderedQtyLb || 600).toLocaleString()} lb</div>
          <span class="af-kpi-meta">Accepted: ${procurementSummary.acceptedQtyLb || 0} lb · Rejected: ${procurementSummary.rejectedQtyLb || 0} lb</span>
        </article>
        <article class="af-kpi-card">
          <small>Marketplace Listings</small>
          <div class="af-kpi-val">${marketplaceCount} Live</div>
          <span class="af-kpi-meta">Grade A Verified Produce &amp; Livestock</span>
        </article>
      </div>

      <div class="af-dash-grid-2">
        ${renderSupplyGapSvgChart()}
        <section class="af-action-card" style="justify-content:space-between">
          <div>
            <span class="tag">Commercial Procurement Desk</span>
            <h3>Verified Local Produce Sourcing</h3>
            <p>Reserve upcoming parish harvests before peak season, log delivery weight inspections, track Grade A/B rejections, and settle invoices cleanly — without implying unauthorized supermarket partnerships.</p>
            <div class="af-produce-strip">
              <img src="/images/produce/roma_tomatoes.jpg" alt="Roma Tomatoes" loading="lazy">
              <img src="/images/produce/sweet_peppers.jpg" alt="Sweet Peppers" loading="lazy">
              <img src="/images/produce/dasheen_taro.jpg" alt="Dasheen Taro" loading="lazy">
              <img src="/images/produce/yellow_yam.jpg" alt="Yellow Yam" loading="lazy">
            </div>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">
            <button type="button" class="go" onclick="__AF.go(2)">🛒 Open Marketplace &amp; POs</button>
            <button type="button" class="ghost" onclick="__AF.go(15)">🌱 View Harvest Projections</button>
          </div>
        </section>
      </div>`;
  } else if (activeDashboardRole === "extension") {
    roleBody = `
      <div class="af-kpi-row">
        <article class="af-kpi-card dark">
          <small>Encyclopedia Species Hub</small>
          <div class="af-kpi-val">${encyclopediaCount} Profiles</div>
          <span class="af-kpi-meta">14 Global &amp; Regional Agricultural Repositories</span>
        </article>
        <article class="af-kpi-card">
          <small>Scheduled Field Visits</small>
          <div class="af-kpi-val">${fieldVisitsCount} Active</div>
          <span class="af-kpi-meta">Dennery, Soufrière &amp; Vieux Fort Parishes</span>
        </article>
        <article class="af-kpi-card">
          <small>Independent Verifications</small>
          <div class="af-kpi-val">${passportSummary.totalChecks - passportSummary.verifiedCount} Pending</div>
          <span class="af-kpi-meta">Segregation of Duties Enforced Server-Side</span>
        </article>
        <article class="af-kpi-card">
          <small>Tele-Agronomy &amp; Vet</small>
          <div class="af-kpi-val">24/7 AI Assist</div>
          <span class="af-kpi-meta">Multimodal Photo &amp; Hands-Free Voice Triage</span>
        </article>
      </div>

      <div class="af-dash-grid-2">
        <section class="af-action-card">
          <div class="af-card-photo"><img src="/images/hero-greenhouse-agtech.jpg" alt="Caribbean greenhouse extension visit" loading="lazy"></div>
          <span class="tag">Independent Field Verification</span>
          <h3>Passport Evidence &amp; Extension Visits</h3>
          <p>Review farmer-submitted receipts, inspect crops in the field, record GPS-tagged site visits, and sign off independent verifications — with conflict-of-interest checks enforced on the server.</p>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="go" onclick="__AF.go(11)">🪪 Open Verification Queue</button>
            <button type="button" class="ghost" onclick="__AF.go(9)">🎓 Extension Visits &amp; Academy</button>
          </div>
        </section>

        <section class="af-action-card">
          <span class="tag">Diagnostics &amp; Knowledge Publishing</span>
          <h3>Field Advisory Workbench</h3>
          <ul class="af-checklist">
            <li><strong>Live Tele-Consult:</strong> Inspect multi-angle crop/livestock photos &amp; generate biosecurity prescriptions</li>
            <li><strong>Encyclopedia Studio:</strong> Publish peer-reviewed OECS field notes &amp; regional pest alerts</li>
            <li><strong>Field Calculators:</strong> Plant population, NPK dosing, feed &amp; veterinary withdrawal dates</li>
          </ul>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:auto">
            <button type="button" class="go" onclick="__AF.openTeleConsult()">🩺 Launch Live Field Consult</button>
            <button type="button" class="ghost" onclick="__AF.go(1)">📖 Open 36-Species Encyclopedia</button>
          </div>
        </section>
      </div>`;
  } else if (activeDashboardRole === "government") {
    roleBody = `
      <div class="af-kpi-row">
        <article class="af-kpi-card dark">
          <small>Saint Lucia 12m Pilot Target</small>
          <div class="af-kpi-val">100 Farmers</div>
          <span class="af-kpi-meta">3 Lenders · 5 Extension Officers · 10 Buyers</span>
        </article>
        <article class="af-kpi-card">
          <small>Pilot Financing Facilitated</small>
          <div class="af-kpi-val">EC$1.0M Target</div>
          <span class="af-kpi-meta">EC$185k Documented Sample Case</span>
        </article>
        <article class="af-kpi-card">
          <small>Monthly Active Recordkeepers</small>
          <div class="af-kpi-val">84.2%</div>
          <span class="af-kpi-meta">Exceeds ≥ 80% Pilot Benchmark</span>
        </article>
        <article class="af-kpi-card">
          <small>Critical Security Defects</small>
          <div class="af-kpi-val">0 Open</div>
          <span class="af-kpi-meta">Multi-Tenant RBAC &amp; Audit Logging</span>
        </article>
      </div>

      <div class="af-dash-grid-2">
        ${renderPilotProgressSvgChart(pilotKpis)}
        <section class="af-action-card" style="justify-content:space-between">
          <div>
            <span class="tag">Ministry of Agriculture · National Food Security</span>
            <h3>Import Substitution &amp; Climate Preparedness</h3>
            <p>Monitor territory crop supply, launch National Backyard Gardening &amp; Greenhouse programmes, issue Ministry sponsorship vouchers, and track Sentinel-2 drought/flood stress across parishes without accessing private bank credentials.</p>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">
            <button type="button" class="go" onclick="__AF.go(6)">🌦️ Climate Intelligence &amp; GIS</button>
            <button type="button" class="ghost" onclick="__AF.go(9)">🏡 National Greenhouse Programme</button>
            <button type="button" class="ghost" onclick="__AF.go(13)">🛡️ Pilot &amp; Governance</button>
          </div>
        </section>
      </div>`;
  } else {
    roleBody = `
      <div class="af-kpi-row">
        <article class="af-kpi-card dark">
          <small>Pilot Funding Envelope (Non-Loan)</small>
          <div class="af-kpi-val">US$${Number(investmentSummary.pilotEnvelopeUsd || 250000).toLocaleString()}</div>
          <span class="af-kpi-meta">Explicitly Separate from Lender Loan Capital</span>
        </article>
        <article class="af-kpi-card">
          <small>Year 3 Projected Revenue</small>
          <div class="af-kpi-val">US$${Number(investmentSummary.year3RevenueUsd || 460000).toLocaleString()}</div>
          <span class="af-kpi-meta">Y1 $70k → Y2 $244k → Y3 $460k (Model)</span>
        </article>
        <article class="af-kpi-card">
          <small>Year 3 Operating Surplus</small>
          <div class="af-kpi-val">US$${Number(investmentSummary.year3SurplusUsd || 140000).toLocaleString()}</div>
          <span class="af-kpi-meta">30.4% Projected Operating Margin</span>
        </article>
        <article class="af-kpi-card">
          <small>Unit Infra Cost @ 10k Farms</small>
          <div class="af-kpi-val">US$0.062/mo</div>
          <span class="af-kpi-meta">11 CARICOM Territories · 7 FX Currencies</span>
        </article>
      </div>

      <div class="af-dash-grid-2">
        ${renderRevenueCostSvgChart(investmentSummary.years)}
        <section class="af-action-card" style="justify-content:space-between">
          <div>
            <span class="tag">Institutional Investment Thesis</span>
            <h3>Scalable Caribbean Agri-Fintech Infrastructure</h3>
            <p>GFP-Grow, Finance Prosper pairs field-first AI agronomy (AskJACS AI) with verifiable double-entry farm accounting, unlocking institutional lending across OECS and CARICOM while keeping domain engines 100% cloud-portable.</p>
            <ul class="af-checklist">
              <li><strong>Revenue Diversification:</strong> 7 SaaS &amp; institutional tiers (Smallholder Free/Pro, Commercial ERP, Lender Seats, Buyer Portal, Ministry Licensing)</li>
              <li><strong>Zero Unauthorized Partner Claims:</strong> All 10 ecosystem institutions tracked transparently in the Governance Register</li>
            </ul>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">
            <button type="button" class="go" onclick="__AF.go(10)">📊 Open Interactive Financial Model</button>
            <button type="button" class="ghost" onclick="__AF.go(13)">🤝 Partner Governance Register</button>
          </div>
        </section>
      </div>`;
  }

  return `${modeBanner}${heroLanding}${docsDownloadHub}${roleSwitcher}${roleBody}`;
}

/**
 * Dedicated Production and Harvest Module (Page 15)
 */
export function renderProductionHarvestPage(ctx) {
  const { budget, erpState, shocks, cycles, activeFarmName } = ctx;
  const cycleRows = Array.isArray(cycles) && cycles.length ? cycles : [
    { id: "cyc-demo-1", cropName: "Roma Tomatoes", variety: "Heatmaster F1", plotSize: "2.8 ac", startDate: "2026-10-15", status: "active" },
    { id: "cyc-demo-2", cropName: "Sweet Peppers", variety: "California Wonder", plotSize: "2.2 ac", startDate: "2026-10-28", status: "active" },
  ];

  const expectedYieldLbs = Number(budget.shockedYieldLbs ?? budget.expectedYieldLb ?? 0);
  const directCostXcd = Number(budget.shockedTotalCostXcd ?? budget.totalDirectCostXcd ?? 0);
  const breakEvenPrice = Number(budget.breakEvenPriceXcd ?? budget.breakEvenPricePerLbXcd ?? 0);
  const effectivePrice = Number(budget.shockedPrice ?? budget.effectivePricePerLbXcd ?? 4.5);
  const peakCashNeed = Math.abs(Number(budget.peakCashDeficitXcd ?? budget.peakCashNeedXcd ?? 0));
  const alertMessages = (budget.alerts || [])
    .map((a) => (typeof a === "string" ? a : a?.message || ""))
    .filter(Boolean);

  return `
    <section class="af-module-banner">
      <div class="af-module-banner-photo">
        <img src="/images/hero-greenhouse-agtech.jpg" alt="Protected Caribbean crop production beds" loading="lazy">
        <div class="af-module-banner-scrim"></div>
      </div>
      <div class="af-module-banner-body">
        <span class="tag" style="background:rgba(213,182,107,0.2);color:#E1C77D;border-color:rgba(213,182,107,0.35)">Production &amp; Harvest Economics · Prompt 07</span>
        <h2 style="margin:6px 0 4px;color:#fff">Production, Crop Budgets &amp; Harvest Yield Center</h2>
        <p style="margin:0;color:rgba(255,255,255,0.88);max-width:660px">Plan seasonal crop budgets for <strong>${esc(activeFarmName || "Green Valley Farm (Demo)")}</strong>, stress-test yield/price/input shocks, monitor 6-month cash needs, and weigh &amp; log harvests straight to inventory and Marketplace.</p>
      </div>
    </section>

    <div class="af-kpi-row">
      <article class="af-kpi-card dark">
        <small>Forecast Seasonal Revenue</small>
        <div class="af-kpi-val">EC$${Number(budget.forecastRevenueXcd || 0).toLocaleString()}</div>
        <span class="af-kpi-meta">Expected Yield: ${expectedYieldLbs.toLocaleString()} lb</span>
      </article>
      <article class="af-kpi-card">
        <small>Gross Margin (${budget.grossMarginPct}%)</small>
        <div class="af-kpi-val">EC$${Number(budget.grossMarginXcd || 0).toLocaleString()}</div>
        <span class="af-kpi-meta">Direct Cost: EC$${directCostXcd.toLocaleString()}</span>
      </article>
      <article class="af-kpi-card">
        <small>Break-Even Price</small>
        <div class="af-kpi-val">EC$${breakEvenPrice.toFixed(2)}/lb</div>
        <span class="af-kpi-meta">Selling Price: EC$${effectivePrice.toFixed(2)}/lb</span>
      </article>
      <article class="af-kpi-card">
        <small>Peak Cash Financing Need</small>
        <div class="af-kpi-val">EC$${peakCashNeed.toLocaleString()}</div>
        <span class="af-kpi-meta">Budget Forecast (Never Mutates GL)</span>
      </article>
    </div>

    <div class="af-dash-grid-2">
      <section class="af-table-card">
        <span class="tag">Interactive Sensitivity Simulator</span>
        <h3 style="margin:4px 0 10px">Seasonal Crop Budget &amp; Stress Shocks</h3>
        <div class="af-shock-grid">
          <label>Acres<input type="number" step="0.2" min="0.2" value="${shocks.acres}" oninput="__AF.updateAfEcon('acres', Number(this.value || 1))"></label>
          <label>Yield Shock (%)<input type="number" step="5" min="-60" max="50" value="${shocks.yieldShockPct}" oninput="__AF.updateAfEcon('yieldShockPct', Number(this.value || 0))"></label>
          <label>Price Shock (%)<input type="number" step="5" min="-60" max="50" value="${shocks.priceShockPct}" oninput="__AF.updateAfEcon('priceShockPct', Number(this.value || 0))"></label>
          <label>Input Cost Shock (%)<input type="number" step="5" min="-30" max="80" value="${shocks.costShockPct}" oninput="__AF.updateAfEcon('costShockPct', Number(this.value || 0))"></label>
        </div>
        ${
          alertMessages.length
            ? `<div class="banner warn" style="margin-top:10px"><div><strong>⚠️ Economics Alert:</strong> ${esc(alertMessages.join(" · "))}</div></div>`
            : `<div class="banner info" style="margin-top:10px"><div>✓ Positive seasonal gross margin and manageable working-capital profile under current assumptions.</div></div>`
        }
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">
          <button type="button" class="go" onclick="__AF.openScalePos()">⚖️ Weigh &amp; Log Harvest Sale</button>
          <button type="button" class="ghost" onclick="__AF.go(3)">🚜 Open Farm ERP &amp; Inventory</button>
          <button type="button" class="ghost" onclick="__AF.go(2)">🛒 Post Harvest to Marketplace</button>
        </div>
      </section>

      ${renderCashFlowSvgChart(budget.monthlyCashPlan)}
    </div>

    <section class="af-table-card">
      <div class="af-card-header-row">
        <div>
          <span class="tag">Active Crop Cycles &amp; Ready Harvest Inventory</span>
          <h3 style="margin:3px 0 0">Field Plots &amp; Harvestable Stock</h3>
        </div>
        <button type="button" class="ghost" onclick="__AF.go(1)">🧮 Open Agronomy Field Calculators →</button>
      </div>
      <div style="overflow-x:auto">
        <table class="af-stmt-table">
          <thead><tr><th>Crop / SKU</th><th>Variety / Location</th><th>Plot / Quantity</th><th>Start / Unit Cost</th><th>Status</th></tr></thead>
          <tbody>
            ${cycleRows
              .map(
                (c) => `<tr>
                  <td><strong>${esc(c.cropName)}</strong></td>
                  <td>${esc(c.variety || "Caribbean Adapted")}</td>
                  <td>${esc(c.plotSize || "1.0 ac")}</td>
                  <td>${esc(c.startDate || "Active Cycle")}</td>
                  <td><span class="af-status-chip verified">${esc(String(c.status || "active").toUpperCase())}</span></td>
                </tr>`
              )
              .join("")}
            ${(erpState?.inventory || [])
              .map(
                (inv) => {
                  const unitCost = inv.unitCostMinor !== undefined ? inv.unitCostMinor / 100 : Number(inv.unitCostXcd || 0);
                  return `<tr>
                    <td><strong>${esc(inv.sku)} · ${esc(inv.name)}</strong></td>
                    <td>${esc(inv.warehouse)}</td>
                    <td>${inv.qtyOnHand} ${esc(inv.unit)}</td>
                    <td>EC$${unitCost.toFixed(2)}/${esc(inv.unit)}</td>
                    <td><span class="af-status-chip pending">IN STOCK</span></td>
                  </tr>`;
                }
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>`;
}
