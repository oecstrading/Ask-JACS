// GFP-Grow, Finance Prosper — Full-Bleed End-User Mobile PWA Interface
// Powered by The OECS AI Institute · Full width (100vw) & full height (100dvh) smartphone experience

import { renderQrSvg } from "./qr-share.js";
import { USER_EXPERIENCE_ROLES, getRoleExperienceConfig } from "./gfp-role-experience.js";
import { renderMobileAutomationCard } from "./gfp-farm-automation.js";

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export const MOBILE_PWA_TABS = [
  { id: "home", icon: "🏠", label: "Home" },
  { id: "ask", icon: "✦", label: "AskJACS" },
  { id: "cash", icon: "⚖️", label: "Cash/POS", primary: true },
  { id: "bluegreen", icon: "🌊", label: "Blue/Green" },
  { id: "menu", icon: "☰", label: "All Apps" },
];

export const MOBILE_POS_ITEMS = [
  { id: "dasheen", icon: "🌿", name: "Dasheen / Taro", unit: "lb", priceXcd: 4.5 },
  { id: "sweet_potato", icon: "🍠", name: "Sweet Potato", unit: "lb", priceXcd: 4.0 },
  { id: "yellow_yam", icon: "🥔", name: "Yellow Yam", unit: "lb", priceXcd: 6.0 },
  { id: "tomatoes", icon: "🍅", name: "Roma Tomatoes", unit: "lb", priceXcd: 5.5 },
  { id: "seamoss_gel", icon: "🪸", name: "Sea Moss Gel (16oz)", unit: "jar", priceXcd: 35.0 },
  { id: "seamoss_dry", icon: "🌊", name: "Dried Sea Moss", unit: "lb", priceXcd: 55.0 },
  { id: "mahi_mahi", icon: "🐟", name: "Fresh Mahi-Mahi", unit: "lb", priceXcd: 12.0 },
  { id: "broiler", icon: "🍗", name: "Broiler Chicken", unit: "lb", priceXcd: 8.5 },
];

export const MOBILE_EXPENSE_CATS = [
  { id: "seeds", icon: "🌱", label: "Seeds & Plants" },
  { id: "fertilizer", icon: "🧪", label: "Fertilizer / Feed" },
  { id: "fuel", icon: "⛽", label: "Boat Fuel / Ice" },
  { id: "labor", icon: "👷", label: "Labor / Crew" },
  { id: "packaging", icon: "📦", label: "Jars / Labels / Crates" },
  { id: "transport", icon: "🚚", label: "Transport" },
];

export function createMobilePwaState() {
  return {
    tab: "home", // home | ask | cash | bluegreen | menu
    blueGreenSub: "seamoss", // seamoss | repo | fisheries | green
    cashSub: "sale", // sale | expense | summary
    selectedItemId: "dasheen",
    qty: 25,
    unitPriceXcd: 4.5,
    expenseCatId: "fertilizer",
    expenseAmountXcd: 120,
    expenseNote: "",
    desktopFrame: "full", // full | phone (desktop preview option; real phones always 100vw full-bleed)
    recentEntries: [
      { id: "TX-101", kind: "sale", title: "Dasheen / Taro (60 lb)", amountXcd: 270, time: "Today · 09:15" },
      { id: "TX-102", kind: "sale", title: "Sea Moss Gel (12 jars)", amountXcd: 420, time: "Yesterday" },
      { id: "TX-103", kind: "expense", title: "Fertilizer / Feed", amountXcd: 145, time: "Yesterday" },
    ],
    chatHistory: [
      {
        role: "assistant",
        text: "Welcome to AskJACS AI! Tap the microphone to speak in English, Saint Lucian Kwéyòl, French, or Spanish — or pick a quick field question below.",
      },
    ],
    chatBusy: false,
    statusToast: "",
  };
}

export function renderMobilePwaApp(mState, ctx = {}) {
  const ms = mState || createMobilePwaState();
  const roleId = ctx.experienceRole || "farmer";
  const cfg = getRoleExperienceConfig(roleId);
  const country = ctx.country || { id: "saint-lucia", name: "Saint Lucia", flag: "🇱🇨" };
  const lang = ctx.language || "en";
  const online = ctx.online !== false;
  const visionOn = Boolean(ctx.visionFirstMode);
  const updateAvailable = Boolean(ctx.updateAvailable);
  const canInstallPwa = Boolean(ctx.canInstallPwa);
  const pwaInstalled = Boolean(ctx.pwaInstalled);
  const completedSet = ctx.completedTasks || new Set();
  const statements = ctx.statements || { revenueXcd: 120000, netIncomeXcd: 35000, cashXcd: 60000 };
  const criScore = ctx.criScore ?? 78;

  // Dynamic cash & revenue including any instant mobile POS sales/expenses logged this session
  const sessionSales = ms.recentEntries
    .filter((e) => e.kind === "sale" && e.sessionAdded)
    .reduce((s, e) => s + Number(e.amountXcd || 0), 0);
  const sessionExp = ms.recentEntries
    .filter((e) => e.kind === "expense" && e.sessionAdded)
    .reduce((s, e) => s + Number(e.amountXcd || 0), 0);
  const liveCashXcd = Math.max(0, Math.round((statements.cashXcd || 60000) + sessionSales - sessionExp));
  const liveRevXcd = Math.round((statements.revenueXcd || 120000) + sessionSales);

  const smState = ctx.seaMossTrace;
  const seaMossRepos = ctx.seaMossRepos || [];
  const fisheries = ctx.fisheries;
  const origin =
    typeof window !== "undefined" && window.location?.origin?.startsWith("http")
      ? window.location.origin
      : "https://gfp-oecs.web.app";

  const activeItem = MOBILE_POS_ITEMS.find((i) => i.id === ms.selectedItemId) || MOBILE_POS_ITEMS[0];
  const calcTotalXcd = Number((Number(ms.qty || 0) * Number(ms.unitPriceXcd || activeItem.priceXcd)).toFixed(2));

  // Role pills bar (horizontal swipeable)
  const rolePillsHtml = USER_EXPERIENCE_ROLES.map((r) => {
    const on = r.id === roleId;
    return `<button type="button" class="mpwa-role-pill ${on ? "on" : ""}" onclick="__AF.setExperienceRole('${r.id}')">${r.icon} ${esc(r.label)}</button>`;
  }).join("");

  let screenHtml = "";

  if (ms.tab === "home") {
    const tasksHtml = cfg.tasks
      .map((t) => {
        const done = completedSet.has(t.id) ? !t.done : t.done;
        return `<div class="mpwa-task-row ${done ? "done" : ""}">
          <button type="button" class="mpwa-task-check" aria-label="Toggle ${esc(t.label)}" aria-pressed="${done}" onclick="__AF.toggleRoleTask('${t.id}')">${done ? "✓" : ""}</button>
          <div class="mpwa-task-body" onclick="__AF.toggleRoleTask('${t.id}')">
            <strong>${esc(t.label)}</strong>
            <small>${esc(t.meta)}</small>
          </div>
        </div>`;
      })
      .join("");

    screenHtml = `
      <!-- Edge-to-Edge Hero Banner -->
      <section class="mpwa-hero">
        <div class="mpwa-hero-meta">
          <span class="mpwa-chip-gold">${cfg.icon} ${esc(cfg.label)} · ${esc(country.flag)} ${esc(country.name)}</span>
          <span class="mpwa-chip-soft">${online ? "● Online Sync" : "● Offline Safe"}</span>
        </div>
        <h1 class="mpwa-hero-title">Good day, ${esc(ctx.userName || cfg.personaName)}</h1>
        <p class="mpwa-hero-sub">${esc(cfg.subtitle)}</p>

        <div class="mpwa-kpi-strip">
          <div class="mpwa-kpi-box">
            <small>CASH ON HAND</small>
            <strong>EC$${liveCashXcd.toLocaleString()}</strong>
          </div>
          <div class="mpwa-kpi-box">
            <small>SEASON SALES</small>
            <strong>EC$${liveRevXcd.toLocaleString()}</strong>
          </div>
          <div class="mpwa-kpi-box">
            <small>CREDIT SCORE</small>
            <strong>${criScore}/100</strong>
          </div>
        </div>
      </section>

      <!-- Swipeable Role Switcher -->
      <section class="mpwa-section">
        <div class="mpwa-sec-head">
          <h2>Your Role View</h2>
          <small>Swipe to preview</small>
        </div>
        <div class="mpwa-hscroll" role="tablist" aria-label="Switch user role">
          ${rolePillsHtml}
        </div>
      </section>

      <!-- 2x2 Giant Thumb Quick Actions -->
      <section class="mpwa-section">
        <div class="mpwa-sec-head">
          <h2>Quick Field Actions</h2>
          <small>1-tap workflows</small>
        </div>
        <div class="mpwa-action-grid">
          <button type="button" class="mpwa-action-tile tone-gold" onclick="__AF.mpwaSetTab('cash')">
            <span class="mpwa-tile-ico">⚖️</span>
            <strong>Weigh &amp; Sell</strong>
            <small>Instant receipt &amp; cash book</small>
          </button>
          <button type="button" class="mpwa-action-tile tone-teal" onclick="__AF.openTeleConsult()">
            <span class="mpwa-tile-ico">🩺</span>
            <strong>Camera Exam</strong>
            <small>Scan crop, livestock or moss</small>
          </button>
          <button type="button" class="mpwa-action-tile tone-ocean" onclick="__AF.mpwaSetTab('bluegreen')">
            <span class="mpwa-tile-ico">🌊</span>
            <strong>Blue &amp; Green</strong>
            <small>Sea Moss QR · Fisheries · Crops</small>
          </button>
          <button type="button" class="mpwa-action-tile tone-forest" onclick="__AF.zeOpen()">
            <span class="mpwa-tile-ico">🗣️</span>
            <strong>Easy Voice Mode</strong>
            <small>Zero typing · Kwéyòl &amp; EN</small>
          </button>
        </div>
      </section>

      <!-- Live Parish / Marine Advisory Card -->
      <section class="mpwa-section">
        <div class="mpwa-alert-card">
          <div class="mpwa-alert-head">
            <span>${cfg.alertBanner.icon}</span>
            <strong>${esc(cfg.alertBanner.title)}</strong>
          </div>
          <p>${esc(cfg.alertBanner.detail)}</p>
          <button type="button" class="mpwa-btn-link" onclick="__AF.exitMobileToPage(6)">Open Island GIS &amp; Weather Alerts →</button>
        </div>
      </section>

      <!-- Today's Interactive Field Checklist -->
      <section class="mpwa-section">
        <div class="mpwa-sec-head">
          <h2>Today's Field Checklist</h2>
          <small>Tap to complete</small>
        </div>
        <div class="mpwa-card-list">
          ${tasksHtml}
        </div>
      </section>

      <!-- Install PWA App Card -->
      <section class="mpwa-section">
        <div class="mpwa-install-card">
          <div>
            <strong>📲 Install GFP App on Your Phone</strong>
            <p>${
              pwaInstalled
                ? "Installed and running offline-ready on your mobile device."
                : canInstallPwa
                  ? "Add GFP-Grow, Finance Prosper directly to your home screen for instant full-screen offline access."
                  : "On iPhone Safari tap Share → Add to Home Screen. On Android Chrome tap ⋮ → Install App."
            }</p>
          </div>
          <div class="mpwa-btn-row">
            ${
              canInstallPwa && !pwaInstalled
                ? `<button type="button" class="mpwa-btn-primary" onclick="__AF.installPwa()">⬇ Install Now</button>`
                : ""
            }
            <button type="button" class="mpwa-btn-secondary" onclick="__AF.openShare()">📲 Share QR</button>
            <button type="button" class="mpwa-btn-secondary" onclick="__AF.openPublishCenter()">🔄 Check Updates</button>
          </div>
        </div>
      </section>
    `;
  } else if (ms.tab === "ask") {
    const quickQs = [
      "Yellow spots on dasheen leaves after heavy rain",
      "How to prevent Ice-Ice in Saint Lucia sea moss?",
      "Broiler heat stress management in dry spell",
      "Optimal sweet potato spacing and NPK schedule",
    ];
    screenHtml = `
      <section class="mpwa-chat-wrap">
        <div class="mpwa-chat-header">
          <div>
            <strong>✦ AskJACS AI · Mobile Field Advisor</strong>
            <small>Powered by The OECS AI Institute · Grounded in 15+ global &amp; Caribbean repos</small>
          </div>
          <button type="button" class="mpwa-pill-btn" onclick="__AF.openTeleConsult()">📷 Scan</button>
        </div>

        <div class="mpwa-hscroll" style="padding:8px 12px 4px;">
          ${quickQs
            .map(
              (q) => `<button type="button" class="mpwa-qchip" onclick="__AF.mpwaAskQuick('${esc(q).replaceAll("'", "\\'")}')">${esc(q)}</button>`
            )
            .join("")}
        </div>

        <div class="mpwa-chat-feed" id="mpwaChatFeed" aria-live="polite">
          ${ms.chatHistory
            .map(
              (msg) => `<div class="mpwa-bubble ${msg.role === "user" ? "user" : "ai"}">
                <div class="mpwa-bubble-who">${msg.role === "user" ? "You" : "✦ AskJACS AI"}</div>
                <div class="mpwa-bubble-body">${esc(msg.text).replaceAll("\n", "<br>")}</div>
              </div>`
            )
            .join("")}
          ${ms.chatBusy ? `<div class="mpwa-bubble ai"><div class="mpwa-bubble-body">Thinking with Caribbean extension guides…</div></div>` : ""}
        </div>

        <form class="mpwa-chat-bar" onsubmit="event.preventDefault();__AF.mpwaSubmitChat()">
          <button type="button" class="mpwa-mic-round" aria-label="Speak question to AskJACS" onclick="__AF.toggleVoiceCommand()">🎙️</button>
          <input id="mpwaChatInput" type="text" placeholder="Ask about crops, sea moss, livestock…" autocomplete="off" />
          <button type="submit" class="mpwa-send-round" aria-label="Send message">↑</button>
        </form>
      </section>
    `;
  } else if (ms.tab === "cash") {
    const subtotalRows = ms.recentEntries
      .slice(0, 6)
      .map(
        (tx) => `<div class="mpwa-tx-row">
          <div>
            <strong>${esc(tx.title)}</strong>
            <small>${esc(tx.time)} · Double-Entry GL</small>
          </div>
          <span class="mpwa-tx-amt ${tx.kind === "sale" ? "pos" : "neg"}">${tx.kind === "sale" ? "+" : "−"}EC$${Number(tx.amountXcd).toLocaleString()}</span>
        </div>`
      )
      .join("");

    screenHtml = `
      <section class="mpwa-section" style="padding-top:12px;">
        <div class="mpwa-seg-bar">
          <button type="button" class="${ms.cashSub === "sale" ? "on" : ""}" onclick="__AF.mpwaSetCashSub('sale')">⚖️ Weigh &amp; Sell</button>
          <button type="button" class="${ms.cashSub === "expense" ? "on" : ""}" onclick="__AF.mpwaSetCashSub('expense')">💸 Expense</button>
          <button type="button" class="${ms.cashSub === "summary" ? "on" : ""}" onclick="__AF.mpwaSetCashSub('summary')">📊 Cash Book</button>
        </div>

        ${
          ms.cashSub === "sale"
            ? `
          <div class="mpwa-pos-card">
            <div class="mpwa-sec-head" style="margin-bottom:8px;">
              <h2>1. Select Produce, Catch or Sea Moss</h2>
            </div>
            <div class="mpwa-item-grid">
              ${MOBILE_POS_ITEMS.map(
                (it) => `<button type="button" class="mpwa-item-chip ${it.id === ms.selectedItemId ? "on" : ""}" onclick="__AF.mpwaSelectPosItem('${it.id}')">
                  <span>${it.icon}</span>
                  <strong>${esc(it.name)}</strong>
                  <small>EC$${it.priceXcd.toFixed(2)}/${it.unit}</small>
                </button>`
              ).join("")}
            </div>

            <div class="mpwa-stepper-grid">
              <div class="mpwa-stepper-box">
                <small>QUANTITY (${esc(activeItem.unit).toUpperCase()})</small>
                <div class="mpwa-stepper-ctrl">
                  <button type="button" onclick="__AF.mpwaStepQty(-5)">−5</button>
                  <strong>${ms.qty}</strong>
                  <button type="button" onclick="__AF.mpwaStepQty(5)">+5</button>
                </div>
                <div class="mpwa-mini-chips">
                  <button type="button" onclick="__AF.mpwaSetQty(10)">10</button>
                  <button type="button" onclick="__AF.mpwaSetQty(25)">25</button>
                  <button type="button" onclick="__AF.mpwaSetQty(50)">50</button>
                  <button type="button" onclick="__AF.mpwaSetQty(100)">100</button>
                </div>
              </div>

              <div class="mpwa-stepper-box">
                <small>PRICE / ${esc(activeItem.unit).toUpperCase()} (EC$)</small>
                <div class="mpwa-stepper-ctrl">
                  <button type="button" onclick="__AF.mpwaStepPrice(-0.5)">−</button>
                  <strong>$${Number(ms.unitPriceXcd).toFixed(2)}</strong>
                  <button type="button" onclick="__AF.mpwaStepPrice(0.5)">+</button>
                </div>
                <div class="mpwa-total-pill">Total: <strong>EC$${calcTotalXcd.toLocaleString()}</strong></div>
              </div>
            </div>

            <button type="button" class="mpwa-btn-primary mpwa-btn-xl" onclick="__AF.mpwaRecordSale()">
              ✅ Record EC$${calcTotalXcd.toLocaleString()} Sale to Ledger
            </button>
          </div>
        `
            : ms.cashSub === "expense"
              ? `
          <div class="mpwa-pos-card">
            <div class="mpwa-sec-head" style="margin-bottom:8px;">
              <h2>Select Expense Category</h2>
            </div>
            <div class="mpwa-item-grid">
              ${MOBILE_EXPENSE_CATS.map(
                (cat) => `<button type="button" class="mpwa-item-chip ${cat.id === ms.expenseCatId ? "on" : ""}" onclick="__AF.mpwaSelectExpenseCat('${cat.id}')">
                  <span>${cat.icon}</span>
                  <strong>${esc(cat.label)}</strong>
                </button>`
              ).join("")}
            </div>

            <div class="mpwa-stepper-box" style="margin-top:10px;">
              <small>EXPENSE AMOUNT (EC$)</small>
              <div class="mpwa-stepper-ctrl">
                <button type="button" onclick="__AF.mpwaStepExpense(-25)">−$25</button>
                <strong>EC$${Number(ms.expenseAmountXcd).toLocaleString()}</strong>
                <button type="button" onclick="__AF.mpwaStepExpense(25)">+$25</button>
              </div>
              <div class="mpwa-mini-chips">
                <button type="button" onclick="__AF.mpwaSetExpense(50)">$50</button>
                <button type="button" onclick="__AF.mpwaSetExpense(100)">$100</button>
                <button type="button" onclick="__AF.mpwaSetExpense(250)">$250</button>
                <button type="button" onclick="__AF.mpwaSetExpense(500)">$500</button>
              </div>
            </div>

            <button type="button" class="mpwa-btn-primary mpwa-btn-xl" style="margin-top:12px;" onclick="__AF.mpwaRecordExpense()">
              💾 Save EC$${Number(ms.expenseAmountXcd).toLocaleString()} Expense to Ledger
            </button>
          </div>
        `
              : `
          <div class="mpwa-pos-card">
            <div class="mpwa-kpi-strip dark" style="margin-bottom:12px;">
              <div class="mpwa-kpi-box">
                <small>CASH BALANCE</small>
                <strong>EC$${liveCashXcd.toLocaleString()}</strong>
              </div>
              <div class="mpwa-kpi-box">
                <small>SEASON REVENUE</small>
                <strong>EC$${liveRevXcd.toLocaleString()}</strong>
              </div>
            </div>
            <button type="button" class="mpwa-btn-secondary" style="width:100%;margin-bottom:10px;" onclick="__AF.exitMobileToPage(4)">📒 Open Full Double-Entry Statements →</button>
          </div>
        `
        }

        <div class="mpwa-sec-head" style="margin-top:14px;">
          <h2>Recent Cash Entries</h2>
          <small>Synced offline</small>
        </div>
        <div class="mpwa-card-list">
          ${subtotalRows}
        </div>
      </section>
    `;
  } else if (ms.tab === "bluegreen") {
    const selBatch = smState?.batches?.find((b) => b.id === smState.selectedBatchId) || smState?.batches?.[0];
    const qrUrl = selBatch ? `${origin}/?view=seamoss&batch=${encodeURIComponent(selBatch.id)}` : `${origin}/?view=seamoss`;
    const qrSvg = renderQrSvg(qrUrl, 136, "#0E4D64");
    const lastRecall = smState?.lastMockRecall;

    screenHtml = `
      <section class="mpwa-section" style="padding-top:12px;">
        <div class="mpwa-bg-banner">
          <span class="mpwa-chip-gold">🌊 BLUE &amp; 🌿 GREEN ECONOMY</span>
          <h2>Saint Lucia Blue &amp; Green Mobile Hub</h2>
          <small>Sea Moss Traceability (BE-CLME+), 15-Org Repo, Fisheries &amp; Green Crops</small>
        </div>

        <div class="mpwa-seg-bar" style="margin-top:10px;">
          <button type="button" class="${ms.blueGreenSub === "seamoss" ? "on" : ""}" onclick="__AF.mpwaSetBgSub('seamoss')">🪸 Sea Moss</button>
          <button type="button" class="${ms.blueGreenSub === "automation" ? "on" : ""}" onclick="__AF.mpwaSetBgSub('automation')">🤖 Auto</button>
          <button type="button" class="${ms.blueGreenSub === "repo" ? "on" : ""}" onclick="__AF.mpwaSetBgSub('repo')">📚 15 Orgs</button>
          <button type="button" class="${ms.blueGreenSub === "fisheries" ? "on" : ""}" onclick="__AF.mpwaSetBgSub('fisheries')">⚓ Fish</button>
          <button type="button" class="${ms.blueGreenSub === "green" ? "on" : ""}" onclick="__AF.mpwaSetBgSub('green')">🌿 Green</button>
        </div>

        ${
          ms.blueGreenSub === "automation"
            ? renderMobileAutomationCard(ctx.farmAutomation)
            : ms.blueGreenSub === "seamoss" && selBatch
            ? `
          <div class="mpwa-pos-card">
            <div class="mpwa-sec-head" style="margin-bottom:8px;">
              <h2>Active Traceable Batches (Praslin → Export)</h2>
              <small>US$0/yr QR</small>
            </div>
            <div class="mpwa-hscroll" style="margin-bottom:10px;">
              ${(smState.batches || [])
                .map(
                  (b) => `<button type="button" class="mpwa-role-pill ${b.id === selBatch.id ? "on" : ""}" onclick="__AF.smSelectBatch('${esc(b.id)}')">${esc(b.productLabel)}</button>`
                )
                .join("")}
            </div>

            <div class="mpwa-qr-panel">
              <div class="mpwa-qr-box">${qrSvg}</div>
              <div style="flex:1;min-width:0;">
                <span class="mpwa-badge-ok">ZERO-PII PUBLIC QR · US$0/YR</span>
                <strong style="display:block;font-size:14px;color:#0E4D64;margin-top:4px;">${esc(selBatch.productLabel)}</strong>
                <code style="font-size:11px;color:#103D30;word-break:break-all;">${esc(selBatch.id)}</code>
                <small style="display:block;color:#355260;margin-top:4px;">${esc(selBatch.speciesLabel)} · ${esc(selBatch.siteLabel)} · ${selBatch.qtyValue} ${esc(selBatch.qtyUnit)}</small>
              </div>
            </div>

            <div class="mpwa-btn-row" style="margin-top:10px;">
              <button type="button" class="mpwa-btn-primary" style="flex:1;" onclick="__AF.smRunMockRecall()">🚨 Run Mock Recall Drill</button>
              <button type="button" class="mpwa-btn-secondary" onclick="__AF.exitMobileToPage(20)">Full 10-CTE View →</button>
            </div>

            ${
              lastRecall
                ? `<div class="mpwa-recall-box">
                    <strong>✅ ${esc(lastRecall.exerciseId)} · ${lastRecall.totalTraceTimeMs} ms</strong>
                    <small>KDE Completeness: <b>${lastRecall.kdeCompletenessPct}%</b> · Origin Bays: <b>${lastRecall.originSourcesCount}</b> · Downstream Markets: <b>${lastRecall.downstreamAffectedCount}</b></small>
                  </div>`
                : ""
            }
          </div>
        `
            : ms.blueGreenSub === "repo"
              ? `
          <div class="mpwa-card-list">
            ${seaMossRepos
              .map(
                (r) => `<a class="mpwa-repo-card" href="${esc(r.url)}" target="_blank" rel="noopener">
                  <small>${esc(r.org)}</small>
                  <strong>${esc(r.title)}</strong>
                  <span>Open Official Portal ↗</span>
                </a>`
              )
              .join("")}
          </div>
        `
              : ms.blueGreenSub === "fisheries"
                ? `
          <div class="mpwa-pos-card">
            <h2 style="margin:0 0 6px;font-size:15px;color:#0E4D64;">🚤 ${esc(fisheries?.vessels?.[0]?.name || "MV Soufrière Pride")}</h2>
            <p style="margin:0 0 10px;font-size:12.5px;color:#355260;">Crew Share: 40% Vessel · 20% Captain · 30% Crew · 10% Maintenance Reserve. Logged trips post atomically to the double-entry ledger.</p>
            <button type="button" class="mpwa-btn-primary mpwa-btn-xl" onclick="__AF.logDemoFisheriesTrip()">+ Log 150 lb Mahi-Mahi Trip → GL</button>
            <button type="button" class="mpwa-btn-secondary" style="width:100%;margin-top:8px;" onclick="__AF.exitMobileToPage(17)">Open Full Fisheries &amp; Aquaculture Hub →</button>
          </div>
        `
                : `
          <div class="mpwa-action-grid">
            <button type="button" class="mpwa-action-tile tone-forest" onclick="__AF.mpwaSetBgSub('automation')">
              <span class="mpwa-tile-ico">🤖</span>
              <strong>Farm Automation</strong>
              <small>Solar drip &amp; poultry</small>
            </button>
            <button type="button" class="mpwa-action-tile tone-sage" onclick="__AF.exitMobileToPage(15)">
              <span class="mpwa-tile-ico">🌱</span>
              <strong>Crop Budgets</strong>
              <small>Yields &amp; seasonal cash</small>
            </button>
            <button type="button" class="mpwa-action-tile tone-teal" onclick="__AF.exitMobileToPage(6)">
              <span class="mpwa-tile-ico">🌦️</span>
              <strong>Climate &amp; GIS</strong>
              <small>Island satellite plot map</small>
            </button>
            <button type="button" class="mpwa-action-tile tone-gold" onclick="__AF.openBlueGreenTab('mrv_portal');__AF.exitMobileToPage(17)">
              <span class="mpwa-tile-ico">🌍</span>
              <strong>Carbon &amp; MRV</strong>
              <small>9.81 t CO₂e/yr tracked</small>
            </button>
          </div>
        `
        }
      </section>
    `;
  } else {
    // Full Mobile App Launcher Menu (All Apps + Settings + Language + Desktop Switch)
    const langs = [
      ["en", "🇬🇧 EN"],
      ["kw", "🇱🇨 Kwéyòl"],
      ["fr", "🇫🇷 FR"],
      ["es", "🇪🇸 ES"],
    ];
    const apps = [
      { ico: "🤖", title: "Farm Automation", sub: "Solar drip, poultry & LoRa", page: 17, act: "__AF.openBlueGreenTab('automation');__AF.exitMobileToPage(17)" },
      { ico: "⚡", title: "Offline Vision Triage", sub: "Zero-signal 15 OECS pests", page: 17, act: "__AF.openBlueGreenTab('offline_triage');__AF.exitMobileToPage(17)" },
      { ico: "📊", title: "Market Price Feeds", sub: "SLUMPA, NAMIS & JAMIS", page: 17, act: "__AF.openBlueGreenTab('market_prices');__AF.exitMobileToPage(17)" },
      { ico: "🛡️", title: "Verifier Sign-Off", sub: "SHA-256 ID & Passport", page: 17, act: "__AF.openBlueGreenTab('verifier_hub');__AF.exitMobileToPage(17)" },
      { ico: "🛒", title: "Marketplace", sub: "Live harvest & orders", page: 2, act: "__AF.exitMobileToPage(2)" },
      { ico: "🪪", title: "Farm Passport", sub: "QR & consent sharing", page: 11, act: "__AF.exitMobileToPage(11)" },
      { ico: "🏦", title: "Laborie CU Pilot", sub: "EC$1.25M Credit Union", page: 16, act: "__AF.exitMobileToPage(16)" },
      { ico: "📖", title: "36-Species Hub", sub: "Diseases & calculators", page: 1, act: "__AF.exitMobileToPage(1)" },
      { ico: "🎓", title: "Academy", sub: "14+ Modules & Sea Moss", page: 9, act: "__AF.exitMobileToPage(9)" },
      { ico: "🏢", title: "Commercial V4", sub: "AI Onboard, OCR & IoT", page: 18, act: "__AF.exitMobileToPage(18)" },
      { ico: "🛡️", title: "OECS Standards", sub: "Biosecurity & SLBS", page: 8, act: "__AF.exitMobileToPage(8)" },
      { ico: "👥", title: "User Mgmt & RBAC", sub: "Roles & permissions", page: 13, act: "__AF.openUserManagement()" },
      { ico: "🗣️", title: "Easy Voice Mode", sub: "Zero-typing blind/water", page: 19, act: "__AF.zeOpen()" },
      { ico: "🚀", title: "Update / Publish", sub: "Check latest version", page: 14, act: "__AF.openPublishCenter()" },
    ];
    const checkAccess = typeof ctx.canAccessPage === "function" ? ctx.canAccessPage : () => true;

    screenHtml = `
      <section class="mpwa-section" style="padding-top:12px;">
        <div class="mpwa-sec-head">
          <h2>Language &amp; Accessibility</h2>
        </div>
        <div class="mpwa-lang-row">
          ${langs
            .map(
              ([id, lbl]) => `<button type="button" class="mpwa-role-pill ${lang === id ? "on" : ""}" onclick="__AF.setLanguage('${id}')">${lbl}</button>`
            )
            .join("")}
        </div>

        <div class="mpwa-sec-head" style="margin-top:14px;">
          <h2>All GFP Modules (Role: ${esc(cfg.label)})</h2>
          <small>🔒 = role-restricted</small>
        </div>
        <div class="mpwa-menu-grid">
          ${apps
            .map((a) => {
              const allowed = checkAccess(a.page);
              return `<button type="button" class="mpwa-menu-tile" style="${allowed ? "" : "opacity:0.68;border-style:dashed;"}" onclick="${a.act}">
                <span>${allowed ? a.ico : "🔒"}</span>
                <strong>${esc(a.title)}</strong>
                <small>${allowed ? esc(a.sub) : "Role access required"}</small>
              </button>`;
            })
            .join("")}
        </div>

        <div class="mpwa-sec-head" style="margin-top:14px;">
          <h2>Brochures, Manuals &amp; RFP</h2>
        </div>
        <div class="mpwa-card-list">
          <a class="mpwa-repo-card" href="/docs/seamoss-manual.html" target="_blank" rel="noopener"><strong>🪸 Illustrated Sea Moss Manual</strong><span>5 SVG Figures &amp; PDF ↗</span></a>
          <a class="mpwa-repo-card" href="/docs/seamoss-presentation.html" target="_blank" rel="noopener"><strong>📽️ 12-Slide Sea Moss Evaluation Deck</strong><span>Charts, Gantt &amp; Live QR ↗</span></a>
          <a class="mpwa-repo-card" href="/docs/manual.html" target="_blank" rel="noopener"><strong>📘 Platform User Manual (v4.3.2)</strong><span>Open Printable Guide ↗</span></a>
          <a class="mpwa-repo-card" href="/launch/index.html" target="_blank" rel="noopener"><strong>📣 Launch Kit &amp; Marketing Brochure</strong><span>Open Brochure &amp; QR ↗</span></a>
          <a class="mpwa-repo-card" href="/docs/seamoss-rfp-proposal.html" target="_blank" rel="noopener"><strong>📄 Saint Lucia Sea Moss RFP Proposal</strong><span>Open BE-CLME+ Bid ↗</span></a>
        </div>

        <div style="margin-top:14px;display:grid;gap:8px;">
          <button type="button" class="mpwa-btn-primary" onclick="__AF.openAuth('login')">👤 ${ctx.isAuthenticated ? "Manage Account & Profile" : "Sign In / Create Free Account"}</button>
          <button type="button" class="mpwa-btn-secondary" onclick="__AF.exitMobileToPage(14)">💻 Switch to Full Desktop / Executive Workspace</button>
        </div>
      </section>
    `;
  }

  return `
    <div class="mpwa-root ${ms.desktopFrame === "phone" ? "is-phone-frame" : "is-full-bleed"}" data-mpwa-tab="${esc(ms.tab)}">
      <!-- Desktop-Only Preview Toolbar (Automatically Hidden on Real Mobile Devices <= 768px) -->
      <div class="mpwa-desktop-bar" role="region" aria-label="Mobile PWA display switcher">
        <div style="display:flex;align-items:center;gap:8px;">
          <strong>📱 GFP Mobile Device PWA</strong>
          <small>End-user smartphone interface (auto full-bleed on phones)</small>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="${ms.desktopFrame === "full" ? "on" : ""}" onclick="__AF.mpwaSetDesktopFrame('full')">↔ Full Width &amp; Length</button>
          <button type="button" class="${ms.desktopFrame === "phone" ? "on" : ""}" onclick="__AF.mpwaSetDesktopFrame('phone')">📱 Phone Frame (390×844)</button>
          <button type="button" onclick="__AF.exitMobileToPage(14)">💻 Desktop View</button>
        </div>
      </div>

      <!-- Full-Length, Full-Width Mobile Device Shell -->
      <div class="mpwa-device">
        <!-- Sticky Native Top App Bar (54px) -->
        <header class="mpwa-topbar">
          <button type="button" class="mpwa-brand-btn" onclick="__AF.mpwaSetTab('home')">
            <span class="mpwa-gold-logo">GFP</span>
            <span class="mpwa-brand-copy">
              <strong>GFP-Grow, Finance Prosper</strong>
              <small>Powered by The OECS AI Institute</small>
            </span>
          </button>
          <div class="mpwa-top-actions">
            <button type="button" class="mpwa-ico-btn" aria-label="Voice Command" title="Speak command" onclick="__AF.toggleVoiceCommand()">🎙️</button>
            <button type="button" class="mpwa-ico-btn ${visionOn ? "on" : ""}" aria-label="High Contrast Vision Mode" title="Vision Mode" onclick="__AF.toggleVisionFirstMode()">👁️</button>
            <button type="button" class="mpwa-ico-btn ${updateAvailable ? "gold" : ""}" aria-label="Check for App Updates" title="Update App" onclick="__AF.openPublishCenter()">${updateAvailable ? "✨" : "🔄"}</button>
          </div>
        </header>

        <!-- Scrollable Edge-to-Edge Body -->
        <div class="mpwa-scroll-body">
          ${screenHtml}
        </div>

        <!-- Pinned Edge-to-Edge 5-Tab Bottom Navigation Bar -->
        <nav class="mpwa-bottom-bar" aria-label="Mobile app navigation">
          ${MOBILE_PWA_TABS.map(
            (t) => `<button type="button" class="mpwa-nav-btn ${t.primary ? "primary" : ""} ${ms.tab === t.id ? "on" : ""}" aria-current="${ms.tab === t.id ? "page" : "false"}" onclick="__AF.mpwaSetTab('${t.id}')">
              <span class="mpwa-nav-ico" aria-hidden="true">${t.icon}</span>
              <span class="mpwa-nav-lbl">${esc(t.label)}</span>
            </button>`
          ).join("")}
        </nav>
      </div>
    </div>
  `;
}
