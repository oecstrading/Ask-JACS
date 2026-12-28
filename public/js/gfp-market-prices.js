// GFP-Grow, Finance Prosper — Caribbean Market Price Intelligence & Enumerator Sync Hub (v4.5.0 · OG4)
// Powered by The OECS AI Institute
// Bridges Saint Lucia (SLUMPA / Castries / Vieux Fort), T&T (NAMDEVCO NAMIS), Jamaica (RADA JAMIS), & OECS
// with offline Extension Enumerator Quick-Log, CSV/JSON Feed Importer, Arbitrage Spreads & Fair-Price Badges.

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

const MARKET_FEED_STORAGE_KEY = "gfp_market_price_feed_v1";

export const SEED_CARIBBEAN_MARKET_PRICES = [
  { id: "MP-SLU-01", commodity: "Dasheen (Taro)", category: "Root Crops", territory: "Saint Lucia", marketName: "Castries Central / SLUMPA", sourceFeed: "SLUMPA Reference + Enumerator", unit: "lb", farmgateXcd: 2.8, wholesaleXcd: 3.6, retailXcd: 5.0, updatedAt: "2026-12-27" },
  { id: "MP-SLU-02", commodity: "Yellow Yam", category: "Root Crops", territory: "Saint Lucia", marketName: "Vieux Fort / Massy Retail", sourceFeed: "SLUMPA Reference + Retail Check", unit: "lb", farmgateXcd: 3.4, wholesaleXcd: 4.3, retailXcd: 6.2, updatedAt: "2026-12-27" },
  { id: "MP-SLU-03", commodity: "Sweet Potato", category: "Root Crops", territory: "Saint Lucia", marketName: "Castries Wholesale", sourceFeed: "SLUMPA Reference + Enumerator", unit: "lb", farmgateXcd: 2.6, wholesaleXcd: 3.5, retailXcd: 4.9, updatedAt: "2026-12-27" },
  { id: "MP-SLU-04", commodity: "Roma Tomatoes", category: "Vegetables", territory: "Saint Lucia", marketName: "Rodney Bay HoReCa / Massy", sourceFeed: "Supermarket & Hotel Benchmark", unit: "lb", farmgateXcd: 4.2, wholesaleXcd: 5.2, retailXcd: 7.4, updatedAt: "2026-12-28" },
  { id: "MP-SLU-05", commodity: "Scotch Bonnet Pepper", category: "Vegetables", territory: "Saint Lucia", marketName: "Castries & Export Aggregator", sourceFeed: "SLUMPA Reference + Enumerator", unit: "lb", farmgateXcd: 5.8, wholesaleXcd: 7.4, retailXcd: 10.5, updatedAt: "2026-12-27" },
  { id: "MP-SLU-06", commodity: "Green Cabbage", category: "Vegetables", territory: "Saint Lucia", marketName: "Dennery / Castries Market", sourceFeed: "SLUMPA Reference", unit: "lb", farmgateXcd: 2.2, wholesaleXcd: 3.0, retailXcd: 4.4, updatedAt: "2026-12-27" },
  { id: "MP-SLU-07", commodity: "Green Plantains", category: "Fruits & Tree", territory: "Saint Lucia", marketName: "Soufrière / Castries", sourceFeed: "SLUMPA Reference", unit: "lb", farmgateXcd: 2.1, wholesaleXcd: 2.9, retailXcd: 4.1, updatedAt: "2026-12-27" },
  { id: "MP-SLU-08", commodity: "Broiler Chicken (Whole Dressed)", category: "Poultry & Meat", territory: "Saint Lucia", marketName: "Vieux Fort / Retail", sourceFeed: "Local Poultry Co-op Benchmark", unit: "lb", farmgateXcd: 6.4, wholesaleXcd: 7.5, retailXcd: 9.2, updatedAt: "2026-12-28" },
  { id: "MP-SLU-09", commodity: "Grade A Local Eggs", category: "Poultry & Meat", territory: "Saint Lucia", marketName: "Massy / Supermarket Retail", sourceFeed: "Supermarket Retail Check", unit: "dozen", farmgateXcd: 9.5, wholesaleXcd: 11.0, retailXcd: 13.5, updatedAt: "2026-12-28" },
  { id: "MP-SLU-10", commodity: "Mahi-Mahi (Fresh Fillet)", category: "Blue / Seafood", territory: "Saint Lucia", marketName: "Vieux Fort Fisheries Complex", sourceFeed: "Dept. of Fisheries Landing Log", unit: "lb", farmgateXcd: 14.0, wholesaleXcd: 17.5, retailXcd: 22.0, updatedAt: "2026-12-28" },
  { id: "MP-SLU-11", commodity: "Solar-Dried Sea Moss (Eucheuma)", category: "Blue / Sea Moss", territory: "Saint Lucia", marketName: "Praslin / Export Saint Lucia", sourceFeed: "BE-CLME+ Co-op Benchmark", unit: "kg", farmgateXcd: 45.0, wholesaleXcd: 55.0, retailXcd: 78.0, updatedAt: "2026-12-28" },
  { id: "MP-TT-01", commodity: "Sweet Potato", category: "Root Crops", territory: "Trinidad & Tobago", marketName: "Macoya / Norris Deonarine (NAMIS)", sourceFeed: "NAMDEVCO NAMIS Schema", unit: "lb", farmgateXcd: 2.5, wholesaleXcd: 3.3, retailXcd: 4.7, updatedAt: "2026-12-26" },
  { id: "MP-JM-01", commodity: "Yellow Yam", category: "Root Crops", territory: "Jamaica", marketName: "Coronation / RADA JAMIS", sourceFeed: "RADA JAMIS Schema", unit: "lb", farmgateXcd: 3.1, wholesaleXcd: 4.1, retailXcd: 5.8, updatedAt: "2026-12-26" },
  { id: "MP-DM-01", commodity: "Dasheen (Taro)", category: "Root Crops", territory: "Dominica", marketName: "Roseau Market / DEXIA", sourceFeed: "OECS Regional Benchmark", unit: "lb", farmgateXcd: 2.4, wholesaleXcd: 3.2, retailXcd: 4.6, updatedAt: "2026-12-26" },
];

export const SAMPLE_MARKET_CSV = `commodity,territory,market_name,source_feed,unit,farmgate_xcd,wholesale_xcd,retail_xcd,date
Roma Tomatoes,Saint Lucia,Castries Wholesale (SLUMPA),SLUMPA Official CSV,lb,4.40,5.50,7.80,2026-12-28
Dasheen (Taro),Dominica,Roseau Market (DEXIA),DEXIA Weekly CSV,lb,2.55,3.40,4.85,2026-12-28
Sweet Pepper,Trinidad & Tobago,Macoya Wholesale (NAMIS),NAMDEVCO NAMIS CSV,lb,4.90,6.20,8.50,2026-12-28
Scotch Bonnet Pepper,Jamaica,Mandeville Market (JAMIS),RADA JAMIS CSV,lb,5.40,6.90,9.80,2026-12-28`;

export function createMarketPriceState() {
  let saved = null;
  try {
    if (typeof localStorage !== "undefined") {
      const raw = localStorage.getItem(MARKET_FEED_STORAGE_KEY);
      if (raw) saved = JSON.parse(raw);
    }
  } catch {
    saved = null;
  }
  return {
    records: Array.isArray(saved) && saved.length ? saved : SEED_CARIBBEAN_MARKET_PRICES.map((r) => ({ ...r })),
    territoryFilter: "all",
    searchQuery: "",
    activeTab: "benchmarks", // benchmarks | enumerator | import
    csvDraft: SAMPLE_MARKET_CSV,
    statusBanner: "",
    importLog: [],
  };
}

function persistRecords(records) {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.setItem(MARKET_FEED_STORAGE_KEY, JSON.stringify(records));
    }
  } catch {
    // non-fatal
  }
}

/**
 * Parses official NAMIS / JAMIS / SLUMPA / Supermarket CSV feeds into validated GFP price records.
 */
export function parseMarketPriceCsv(csvText) {
  const lines = String(csvText || "")
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length < 2) {
    return { ok: false, imported: [], errors: ["CSV must contain a header row and at least one data row."] };
  }
  const headers = lines[0].split(",").map((h) => h.trim().toLowerCase());
  const idx = (name) => headers.indexOf(name);

  const imported = [];
  const errors = [];
  for (let i = 1; i < lines.length; i += 1) {
    const cols = lines[i].split(",").map((c) => c.trim());
    const commodity = cols[idx("commodity")] || "";
    const territory = cols[idx("territory")] || "Saint Lucia";
    const marketName = cols[idx("market_name")] || "Local Market";
    const sourceFeed = cols[idx("source_feed")] || "CSV Price Feed Import";
    const unit = cols[idx("unit")] || "lb";
    const farmgateXcd = Number(cols[idx("farmgate_xcd")]);
    const wholesaleXcd = Number(cols[idx("wholesale_xcd")]);
    const retailXcd = Number(cols[idx("retail_xcd")]);
    const updatedAt = cols[idx("date")] || new Date().toISOString().slice(0, 10);

    if (!commodity || !Number.isFinite(wholesaleXcd) || wholesaleXcd <= 0) {
      errors.push(`Row ${i + 1}: invalid commodity or wholesale_xcd value.`);
      continue;
    }
    imported.push({
      id: `MP-IMP-${Date.now().toString().slice(-4)}-${i}`,
      commodity,
      category: /fish|mahi|snapper|sea moss|seamoss/i.test(commodity) ? "Blue / Seafood" : "Imported Feed",
      territory,
      marketName,
      sourceFeed,
      unit,
      farmgateXcd: Number.isFinite(farmgateXcd) && farmgateXcd > 0 ? Number(farmgateXcd.toFixed(2)) : Number((wholesaleXcd * 0.78).toFixed(2)),
      wholesaleXcd: Number(wholesaleXcd.toFixed(2)),
      retailXcd: Number.isFinite(retailXcd) && retailXcd > 0 ? Number(retailXcd.toFixed(2)) : Number((wholesaleXcd * 1.35).toFixed(2)),
      updatedAt,
    });
  }

  return { ok: imported.length > 0, imported, errors };
}

export function importMarketPriceCsvIntoState(state, csvText) {
  const parsed = parseMarketPriceCsv(csvText);
  if (!parsed.ok) return parsed;
  let updatedCount = 0;
  let addedCount = 0;

  for (const row of parsed.imported) {
    const existing = state.records.find(
      (r) => r.commodity.toLowerCase() === row.commodity.toLowerCase() && r.territory.toLowerCase() === row.territory.toLowerCase()
    );
    if (existing) {
      Object.assign(existing, {
        marketName: row.marketName,
        sourceFeed: row.sourceFeed,
        farmgateXcd: row.farmgateXcd,
        wholesaleXcd: row.wholesaleXcd,
        retailXcd: row.retailXcd,
        updatedAt: row.updatedAt,
      });
      updatedCount += 1;
    } else {
      state.records.unshift(row);
      addedCount += 1;
    }
  }
  persistRecords(state.records);
  state.importLog.unshift({
    at: new Date().toISOString(),
    addedCount,
    updatedCount,
    errorCount: parsed.errors.length,
  });
  return { ok: true, addedCount, updatedCount, errors: parsed.errors };
}

/**
 * Allows an Extension Officer or Co-op Enumerator to submit a verified local price observation (works offline).
 */
export function submitEnumeratorPriceObservation(state, obs = {}) {
  const commodity = String(obs.commodity || "").trim();
  const wholesaleXcd = Number(obs.wholesaleXcd);
  const farmgateXcd = Number(obs.farmgateXcd);
  const retailXcd = Number(obs.retailXcd);
  if (!commodity || !Number.isFinite(wholesaleXcd) || wholesaleXcd <= 0) {
    return { ok: false, error: "Commodity name and valid Wholesale Price (EC$) are required." };
  }
  const rec = {
    id: `MP-ENUM-${Date.now().toString().slice(-5)}`,
    commodity,
    category: obs.category || "Field Enumerator",
    territory: obs.territory || "Saint Lucia",
    marketName: obs.marketName || "Castries / Parish Enumerator",
    sourceFeed: `Verified Enumerator (${obs.enumeratorName || "Extension Officer"})`,
    unit: obs.unit || "lb",
    farmgateXcd: Number.isFinite(farmgateXcd) && farmgateXcd > 0 ? Number(farmgateXcd.toFixed(2)) : Number((wholesaleXcd * 0.8).toFixed(2)),
    wholesaleXcd: Number(wholesaleXcd.toFixed(2)),
    retailXcd: Number.isFinite(retailXcd) && retailXcd > 0 ? Number(retailXcd.toFixed(2)) : Number((wholesaleXcd * 1.35).toFixed(2)),
    updatedAt: new Date().toISOString().slice(0, 10),
    offlineSynced: false,
  };
  state.records.unshift(rec);
  persistRecords(state.records);
  return { ok: true, record: rec };
}

/**
 * Evaluates a farmer's Marketplace asking price against regional Caribbean benchmarks.
 */
export function evaluateListingPriceFairness(records, commodityName, askingPriceXcd, territory = "Saint Lucia") {
  const list = Array.isArray(records) && records.length ? records : SEED_CARIBBEAN_MARKET_PRICES;
  const q = String(commodityName || "").toLowerCase();
  const asking = Number(askingPriceXcd);
  if (!q || !Number.isFinite(asking) || asking <= 0) return null;

  const match =
    list.find((r) => r.territory.toLowerCase() === territory.toLowerCase() && (q.includes(r.commodity.toLowerCase().split(" ")[0]) || r.commodity.toLowerCase().includes(q))) ||
    list.find((r) => q.includes(r.commodity.toLowerCase().split(" ")[0]) || r.commodity.toLowerCase().includes(q));

  if (!match) return null;
  const variancePct = Number((((asking - match.wholesaleXcd) / match.wholesaleXcd) * 100).toFixed(1));
  let rating = "At Market";
  let tone = "ok";
  if (variancePct <= -10) {
    rating = "Below Wholesale (Fast Sale)";
    tone = "low";
  } else if (variancePct >= 15) {
    rating = "Premium / Direct Retail";
    tone = "high";
  }
  return {
    benchmark: match,
    askingPriceXcd: asking,
    variancePct,
    rating,
    tone,
  };
}

export function renderMarketPriceIntelligenceHub(mpState) {
  const st = mpState || createMarketPriceState();
  const tab = st.activeTab || "benchmarks";
  const territories = ["all", ...new Set(st.records.map((r) => r.territory))];
  const filtered = st.records.filter((r) => {
    const tOk = st.territoryFilter === "all" || r.territory === st.territoryFilter;
    const q = (st.searchQuery || "").toLowerCase().trim();
    const qOk = !q || r.commodity.toLowerCase().includes(q) || r.marketName.toLowerCase().includes(q) || r.sourceFeed.toLowerCase().includes(q);
    return tOk && qOk;
  });

  const avgRetailSpreadPct = filtered.length
    ? Math.round(
        filtered.reduce((acc, r) => acc + ((r.retailXcd - r.farmgateXcd) / Math.max(0.1, r.farmgateXcd)) * 100, 0) / filtered.length
      )
    : 0;

  let bodyHtml = "";
  if (tab === "benchmarks") {
    bodyHtml = `
      <section class="surface-card" style="padding:14px 16px;display:grid;gap:10px;">
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between;">
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            ${territories
              .map(
                (t) =>
                  `<button type="button" class="${st.territoryFilter === t ? "go" : "ghost"}" style="padding:5px 10px;font-size:12px;" onclick="__AF.mpSetTerritory('${esc(t)}')">${t === "all" ? "🌎 All Territories" : esc(t)}</button>`
              )
              .join("")}
          </div>
          <input type="search" value="${esc(st.searchQuery)}" placeholder="Search commodity or NAMIS/JAMIS/SLUMPA..." oninput="__AF.mpSetSearch(this.value)" style="padding:7px 10px;border:1px solid #C6D8CE;border-radius:8px;min-width:230px;font-size:12.5px;" />
        </div>

        <div style="overflow-x:auto;">
          <table class="af-table" style="width:100%;border-collapse:collapse;font-size:12.5px;">
            <thead>
              <tr style="background:#103D30;color:#fff;text-align:left;">
                <th style="padding:8px;">Commodity</th>
                <th style="padding:8px;">Territory &amp; Market</th>
                <th style="padding:8px;">Feed Source</th>
                <th style="padding:8px;">Farmgate</th>
                <th style="padding:8px;">Wholesale</th>
                <th style="padding:8px;">Retail</th>
                <th style="padding:8px;">Direct-to-Buyer Uplift</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map((r) => {
                  const upliftPct = Math.round(((r.retailXcd - r.farmgateXcd) / Math.max(0.1, r.farmgateXcd)) * 100);
                  return `
                    <tr style="border-bottom:1px solid #E3ECE7;">
                      <td style="padding:8px;"><strong>${esc(r.commodity)}</strong><div style="font-size:11px;color:#546B61;">per ${esc(r.unit)} · ${esc(r.updatedAt)}</div></td>
                      <td style="padding:8px;"><strong>${esc(r.territory)}</strong><div style="font-size:11px;color:#546B61;">${esc(r.marketName)}</div></td>
                      <td style="padding:8px;"><span style="padding:2px 7px;border-radius:999px;background:#EFF7FA;color:#0E4D64;font-size:11px;font-weight:700;">${esc(r.sourceFeed)}</span></td>
                      <td style="padding:8px;font-weight:700;">EC$${r.farmgateXcd.toFixed(2)}</td>
                      <td style="padding:8px;font-weight:800;color:#103D30;">EC$${r.wholesaleXcd.toFixed(2)}</td>
                      <td style="padding:8px;font-weight:800;color:#0E4D64;">EC$${r.retailXcd.toFixed(2)}</td>
                      <td style="padding:8px;"><span style="padding:2px 8px;border-radius:999px;background:#D1FAE5;color:#065F46;font-weight:800;font-size:11px;">+${upliftPct}% Direct Margin</span></td>
                    </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  } else if (tab === "enumerator") {
    bodyHtml = `
      <section class="surface-card" style="padding:16px 18px;display:grid;gap:10px;max-width:720px;">
        <h3 style="margin:0;color:#103D30;">📱 Extension Enumerator Quick-Log (Offline-Ready)</h3>
        <p style="margin:0;font-size:12.5px;color:#475D53;">Submit verified weekly farmgate, wholesale, and supermarket retail observations from Castries, Vieux Fort, Soufrière, or any OECS parish. Saved locally offline and ready to sync to <code>/ingestMarketPriceFeed</code>.</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
          <label style="font-size:12px;font-weight:700;">Commodity<input id="mpEnumCommodity" type="text" placeholder="e.g., Sweet Pepper" style="width:100%;margin-top:4px;padding:8px;border:1px solid #C6D8CE;border-radius:8px;" /></label>
          <label style="font-size:12px;font-weight:700;">Territory<select id="mpEnumTerritory" style="width:100%;margin-top:4px;padding:8px;border:1px solid #C6D8CE;border-radius:8px;"><option>Saint Lucia</option><option>Dominica</option><option>Grenada</option><option>St. Vincent &amp; the Grenadines</option><option>Trinidad &amp; Tobago</option><option>Jamaica</option></select></label>
          <label style="font-size:12px;font-weight:700;">Market / Supermarket<input id="mpEnumMarket" type="text" placeholder="e.g., Castries Central / Massy" style="width:100%;margin-top:4px;padding:8px;border:1px solid #C6D8CE;border-radius:8px;" /></label>
          <label style="font-size:12px;font-weight:700;">Unit<select id="mpEnumUnit" style="width:100%;margin-top:4px;padding:8px;border:1px solid #C6D8CE;border-radius:8px;"><option value="lb">lb</option><option value="kg">kg</option><option value="dozen">dozen</option><option value="bunch">bunch</option></select></label>
          <label style="font-size:12px;font-weight:700;">Farmgate (EC$)<input id="mpEnumFarmgate" type="number" step="0.1" placeholder="3.50" style="width:100%;margin-top:4px;padding:8px;border:1px solid #C6D8CE;border-radius:8px;" /></label>
          <label style="font-size:12px;font-weight:700;">Wholesale (EC$)<input id="mpEnumWholesale" type="number" step="0.1" placeholder="4.60" style="width:100%;margin-top:4px;padding:8px;border:1px solid #C6D8CE;border-radius:8px;" /></label>
          <label style="font-size:12px;font-weight:700;">Retail (EC$)<input id="mpEnumRetail" type="number" step="0.1" placeholder="6.25" style="width:100%;margin-top:4px;padding:8px;border:1px solid #C6D8CE;border-radius:8px;" /></label>
        </div>
        <div><button type="button" class="go" onclick="__AF.mpSubmitEnumerator()">✅ Log Verified Market Price Observation</button></div>
      </section>
    `;
  } else {
    bodyHtml = `
      <section class="surface-card" style="padding:16px 18px;display:grid;gap:10px;">
        <h3 style="margin:0;color:#103D30;">📥 Bulk CSV Feed Importer (SLUMPA · NAMDEVCO NAMIS · RADA JAMIS · Supermarkets)</h3>
        <p style="margin:0;font-size:12.5px;color:#475D53;">Paste or upload official CSV exports from national marketing boards or supermarket buyers. Automatically validates, deduplicates by commodity+territory, and updates Marketplace Fair-Price benchmarks.</p>
        <textarea id="mpCsvInput" rows="7" style="width:100%;font-family:monospace;font-size:12px;padding:10px;border:1px solid #C6D8CE;border-radius:8px;background:#F8FBFA;">${esc(st.csvDraft)}</textarea>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="go" onclick="__AF.mpImportCsv()">📥 Validate &amp; Import Market Price CSV</button>
          <button type="button" class="ghost" onclick="__AF.mpExportCsv()">⬇️ Export Current Benchmarks (.csv)</button>
        </div>
      </section>
    `;
  }

  return `
    <div id="gfpMarketPricesHub" style="display:grid;gap:14px;">
      <section class="surface-card" style="padding:16px 18px;background:linear-gradient(130deg,#0E4D64 0%,#103D30 100%);color:#fff;border:none;">
        <div class="row between" style="align-items:flex-start;gap:12px;flex-wrap:wrap;">
          <div>
            <span style="display:inline-block;padding:3px 10px;border-radius:999px;font-size:11px;font-weight:800;background:rgba(225,199,125,0.22);border:1px solid rgba(225,199,125,0.5);color:#F4DFA2;">
              GAP OG4 CLOSED · CARIBBEAN MARKET PRICE INTELLIGENCE &amp; ENUMERATOR FEED
            </span>
            <h2 style="margin:8px 0 4px;font-family:var(--font-serif);font-size:22px;color:#fff;">
              📊 Caribbean Wholesale, Retail &amp; Farmgate Price Feed Hub
            </h2>
            <p style="margin:0;font-size:13px;color:rgba(255,255,255,0.9);max-width:72ch;">
              Unifies Saint Lucia (SLUMPA), Trinidad &amp; Tobago (NAMDEVCO NAMIS), Jamaica (RADA JAMIS), and OECS supermarket benchmarks with offline extension enumerator capture and automatic Marketplace Fair-Price badges.
            </p>
          </div>
          <div style="display:grid;grid-template-columns:repeat(2,minmax(115px,1fr));gap:8px;">
            <div style="padding:9px;border-radius:10px;background:rgba(255,255,255,0.12);text-align:center;">
              <div style="font-size:19px;font-weight:900;color:#E1C77D;">${st.records.length}</div>
              <div style="font-size:11px;">Tracked Quotes</div>
            </div>
            <div style="padding:9px;border-radius:10px;background:rgba(255,255,255,0.12);text-align:center;">
              <div style="font-size:19px;font-weight:900;color:#E1C77D;">+${avgRetailSpreadPct}%</div>
              <div style="font-size:11px;">Avg Direct Uplift</div>
            </div>
          </div>
        </div>
      </section>

      ${st.statusBanner ? `<div class="surface-card" role="status" style="padding:10px 14px;background:#ECFDF5;border:1px solid #A7F3D0;color:#065F46;font-weight:700;font-size:12.5px;">✅ ${esc(st.statusBanner)}</div>` : ""}

      <div class="stage-pills" role="tablist">
        <button type="button" class="${tab === "benchmarks" ? "on" : ""}" onclick="__AF.mpSetTab('benchmarks')">📈 Regional Benchmarks &amp; Spreads</button>
        <button type="button" class="${tab === "enumerator" ? "on" : ""}" onclick="__AF.mpSetTab('enumerator')">📱 Extension Enumerator Quick-Log</button>
        <button type="button" class="${tab === "import" ? "on" : ""}" onclick="__AF.mpSetTab('import')">📥 NAMIS / JAMIS / SLUMPA CSV Importer</button>
      </div>

      ${bodyHtml}
    </div>
  `;
}
