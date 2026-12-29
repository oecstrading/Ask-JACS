// GFP-Grow, Finance Prosper — Live PWA Update Checker & Authorized Publish / Release Center
// Powered by The OECS AI Institute · Zero secrets in browser; safe offline-preserving cache refresh

export const CLIENT_RELEASE = {
  app: "GFP-Grow, Finance Prosper",
  poweredBy: "The OECS AI Institute",
  version: "4.5.1",
  buildId: "20261229-gfp451",
  cacheName: "gfp-shell-v53",
  releasedAt: "2026-12-29T16:00:00Z",
  branch: "agriforte-dev",
  stagingUrl: "https://gfp-oecs.web.app/",
  productionUrl: "https://askfordy.web.app/",
  repoUrl: "https://github.com/oecstrading/Ask-JACS",
  publishWorkflowUrl: "https://github.com/oecstrading/Ask-JACS/actions/workflows/publish-platform.yml",
  highlights: [
    "🛡️ Stability & Render Guard Hotfix (v4.5.1) — Fixed ReferenceError on Blue & Green Economy / Automation / Offline Vision / Market Prices / Verifier views, hardened render() and boot() error boundaries so no page can ever hang on Loading, bumped SW cache to gfp-shell-v53, and verified 74/74 E2E view & action checks.",
    "⚡ Regional Gap-Closure Release (v4.5.0) — 100% On-Device Offline Field Vision Triage (Top 15 OECS pests/diseases), Caribbean Market Price Feed & Enumerator Hub (SLUMPA/NAMIS/JAMIS + CSV importer + /ingestMarketPriceFeed), Accredited Verifier SHA-256 Sign-Off Workbench, 20-Source Regional Partner Integrations (CARDI Dr. Agro & AlimenTro, FAO Hand-in-Hand, CDB CSAKIP, CRFM FEWER, IICA Fab Lab), downloadable ESP32/LoRaWAN/Shelly/Tuya firmware bundle, one-command Blaze provisioning scripts & Saint Lucia Pilot MOU Kit.",
    "🤖 Smallholder Farm & Livestock Automation Hub (v4.4.0) — 6 SIDS presets, fail-safe E-STOP/Rain-Skip/Max-Run interlocks, LoRaWAN + ESP32 + Shelly + Tuya webhooks & Credit Union Climate Loan ROI.",
    "📊 Caribbean Comparative Benchmark & Gap Report PDF — 8-page executive analysis comparing GFP against CDB, FAO, CARDI, IICA, CRFM & National MIS.",
    "🪸 BE-CLME+ Saint Lucia Sea Moss Traceability & Full-Screen Mobile Phone PWA — 10-CTE lineage, US$0/yr ISO QR & Zero-Effort Kwéyòl Water Mode.",
  ],
};

function esc(val) {
  return String(val ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function createReleaseUpdateState() {
  return {
    tab: "update", // update | publish
    checking: false,
    applying: false,
    updateAvailable: false,
    swWaiting: false,
    autoCheckEnabled: true,
    checkedAt: null,
    error: "",
    statusMsg: "",
    serverManifest: null,
    environment:
      typeof window !== "undefined" && /--agriforte-staging|localhost|127\.0\.0\.1/i.test(window.location.hostname)
        ? "Isolated Staging Preview"
        : "Production Hosting",
  };
}

export function isNewerManifest(serverManifest, clientRelease = CLIENT_RELEASE) {
  if (!serverManifest || typeof serverManifest !== "object") return false;
  if (serverManifest.buildId && serverManifest.buildId !== clientRelease.buildId) return true;
  if (serverManifest.version && serverManifest.version !== clientRelease.version) return true;
  if (serverManifest.cacheName && serverManifest.cacheName !== clientRelease.cacheName) return true;
  return false;
}

export async function fetchLatestReleaseManifest(fetchImpl = typeof fetch === "function" ? fetch : null) {
  if (!fetchImpl) {
    return { ok: false, error: "Fetch API unavailable in this environment." };
  }
  const url = `/version.json?t=${Date.now()}`;
  const res = await fetchImpl(url, { cache: "no-store", headers: { Accept: "application/json" } });
  if (!res.ok) {
    return { ok: false, error: `Version manifest returned HTTP ${res.status}` };
  }
  const data = await res.json();
  return { ok: true, manifest: data };
}

export async function checkForPlatformUpdates(swRegistration = null, fetchImpl = typeof fetch === "function" ? fetch : null) {
  const checkedAt = new Date().toISOString();
  let swWaiting = false;
  try {
    if (swRegistration && typeof swRegistration.update === "function") {
      await swRegistration.update();
      swWaiting = Boolean(swRegistration.waiting);
    }
  } catch {
    // Offline or SW update check throttled — still verify version.json
  }

  try {
    const result = await fetchLatestReleaseManifest(fetchImpl);
    if (!result.ok) {
      return {
        checkedAt,
        swWaiting,
        updateAvailable: swWaiting,
        serverManifest: null,
        error: result.error,
      };
    }
    const updateAvailable = swWaiting || isNewerManifest(result.manifest, CLIENT_RELEASE);
    return {
      checkedAt,
      swWaiting,
      updateAvailable,
      serverManifest: result.manifest,
      error: "",
    };
  } catch (err) {
    return {
      checkedAt,
      swWaiting,
      updateAvailable: swWaiting,
      serverManifest: null,
      error: err?.message || "Offline — unable to reach release server right now.",
    };
  }
}

/**
 * Safely activates any waiting Service Worker and refreshes static shell caches
 * WITHOUT deleting IndexedDB farm/catch records or localStorage preferences.
 */
export async function applyPlatformUpdateNow(swRegistration = null) {
  try {
    if (swRegistration?.waiting) {
      swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
    } else if (typeof navigator !== "undefined" && navigator.serviceWorker?.controller) {
      navigator.serviceWorker.controller.postMessage({ type: "CLEAR_SHELL_CACHE" });
    }
  } catch {
    // Ignore messaging errors
  }

  try {
    if (typeof caches !== "undefined" && typeof caches.keys === "function") {
      const keys = await caches.keys();
      await Promise.all(keys.filter((k) => k.startsWith("gfp-shell-") || k.startsWith("askfordy-")).map((k) => caches.delete(k)));
    }
  } catch {
    // Ignore cache API failures in private browsing
  }

  if (typeof window !== "undefined" && window.location) {
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.set("updated", String(Date.now()).slice(-6));
    window.location.replace(nextUrl.toString());
  }
  return { reloaded: true };
}

export function renderLiveUpdateBanner(uState) {
  if (!uState || !uState.updateAvailable) return "";
  const nextVer = uState.serverManifest?.version || CLIENT_RELEASE.version;
  const nextBuild = uState.serverManifest?.buildId || "latest";
  return `
    <div id="gfpUpdateBanner" role="status" aria-live="polite" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 16px;margin-bottom:12px;border-radius:14px;background:linear-gradient(135deg,#103D30,#0E4D64);color:#fff;box-shadow:0 8px 20px rgba(16,61,48,0.2);">
      <div style="font-size:13px;">
        <strong style="color:#F4DFA2;">✨ New Platform Update Available (v${esc(nextVer)} · ${esc(nextBuild)})</strong>
        <span style="margin-left:6px;opacity:0.92;">Refresh safely to load the newest features. Your offline records stay intact.</span>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" style="padding:7px 14px;border-radius:10px;border:none;font-weight:800;font-size:12.5px;background:linear-gradient(135deg,#E1C77D,#C8A248);color:#0D3429;cursor:pointer;" onclick="__AF.applyPlatformUpdate()">🔄 Update Now</button>
        <button type="button" style="padding:7px 12px;border-radius:10px;border:1px solid rgba(255,255,255,0.35);background:transparent;color:#fff;font-size:12px;cursor:pointer;" onclick="__AF.openPublishCenter()">What's New</button>
      </div>
    </div>
  `;
}

export function renderPublishUpdateModal(uState, ctx = {}) {
  const st = uState || createReleaseUpdateState();
  const srv = st.serverManifest;
  const highlights = (srv?.highlights && srv.highlights.length ? srv.highlights : CLIENT_RELEASE.highlights);
  const tab = st.tab || "update";
  const isStaging = /staging/i.test(st.environment || "");
  const checkedLabel = st.checkedAt ? new Date(st.checkedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" }) : "Not checked yet";

  const stagingCmd = `npx firebase-tools deploy --only hosting:gfp --project askfordy`;
  const prodCmd = `git checkout main && git merge --no-ff agriforte-dev && npx firebase-tools deploy --only hosting:legacy-prod,firestore:rules,functions --project askfordy`;
  const rollbackCmd = `git checkout pre-agriforte-cutover && npx firebase-tools deploy --only hosting:legacy-prod --project askfordy`;

  return `
    <div class="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="gfpPublishTitle" onclick="if(event.target===this)__AF.closeModal()">
      <div class="modal-card" style="max-width:780px;width:95vw;max-height:90vh;overflow-y:auto;">
        <div class="row between" style="align-items:flex-start;gap:12px;margin-bottom:12px;">
          <div>
            <b class="tag" style="margin-bottom:4px">GFP-Grow, Finance Prosper · Release &amp; Continuity Engine</b>
            <h2 id="gfpPublishTitle" style="margin:0;color:#103D30;">🚀 Platform Update &amp; Publish Center</h2>
            <small style="color:var(--muted);">Keep every smartphone &amp; desktop on the latest features safely, and publish new releases through verified CI/CD.</small>
          </div>
          <button type="button" class="icon-btn" aria-label="Close Update and Publish Center" onclick="__AF.closeModal()">✕</button>
        </div>

        <div class="stage-pills" role="tablist" aria-label="Update and Publish tabs" style="margin-bottom:14px;">
          <button type="button" class="${tab === "update" ? "on" : ""}" onclick="__AF.setPublishTab('update')">🔄 Live App Update &amp; What's New</button>
          <button type="button" class="${tab === "publish" ? "on" : ""}" onclick="__AF.setPublishTab('publish')">🚀 Publish &amp; Release Pipeline (Admin)</button>
        </div>

        ${
          st.statusMsg
            ? `<div class="banner info" role="status" style="margin-bottom:12px;"><div>${esc(st.statusMsg)}</div></div>`
            : ""
        }
        ${
          st.error
            ? `<div class="banner warn" role="alert" style="margin-bottom:12px;"><div>⚠️ ${esc(st.error)}</div></div>`
            : ""
        }

        ${
          tab === "update"
            ? `
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:14px;">
            <article style="margin:0;padding:12px;border:1px solid #D7E5EC;border-radius:12px;background:#F8FBFD;">
              <small style="font-weight:800;color:var(--muted);">RUNNING VERSION</small>
              <div style="font-size:18px;font-weight:900;color:#103D30;margin-top:3px;">v${esc(CLIENT_RELEASE.version)}</div>
              <small style="color:var(--muted);">Build ${esc(CLIENT_RELEASE.buildId)}</small>
            </article>
            <article style="margin:0;padding:12px;border:1px solid #D7E5EC;border-radius:12px;background:#F8FBFD;">
              <small style="font-weight:800;color:var(--muted);">SERVER STATUS</small>
              <div style="font-size:15px;font-weight:900;color:${st.updateAvailable ? "#9A5B00" : "#0A6E38"};margin-top:4px;">
                ${st.updateAvailable ? "✨ Update Available" : "✅ Up to Date"}
              </div>
              <small style="color:var(--muted);">Checked: ${esc(checkedLabel)}</small>
            </article>
            <article style="margin:0;padding:12px;border:1px solid #D7E5EC;border-radius:12px;background:#F8FBFD;">
              <small style="font-weight:800;color:var(--muted);">ENVIRONMENT</small>
              <div style="font-size:14px;font-weight:800;color:#0E4D64;margin-top:4px;">${esc(st.environment)}</div>
              <small style="color:var(--muted);">${isStaging ? "Isolated QA / Demo" : "Live Public App"}</small>
            </article>
            <article style="margin:0;padding:12px;border:1px solid #D7E5EC;border-radius:12px;background:#F8FBFD;">
              <small style="font-weight:800;color:var(--muted);">OFFLINE CACHE</small>
              <div style="font-size:14px;font-weight:800;color:#103D30;margin-top:4px;">${esc(CLIENT_RELEASE.cacheName)}</div>
              <small style="color:var(--muted);">Offline records protected</small>
            </article>
          </div>

          <div class="row" style="gap:10px;flex-wrap:wrap;margin-bottom:16px;">
            <button type="button" class="go" ${st.checking ? "disabled" : ""} onclick="__AF.checkPlatformUpdate(true)">
              ${st.checking ? "⏳ Checking Server…" : "🔍 Check for Latest Updates Now"}
            </button>
            <button type="button" style="padding:10px 16px;border-radius:12px;border:1px solid #C89F3D;background:linear-gradient(135deg,#E1C77D,#C8A248);color:#0D3429;font-weight:800;cursor:pointer;" ${st.applying ? "disabled" : ""} onclick="__AF.applyPlatformUpdate()">
              ${st.applying ? "⏳ Refreshing App…" : "⚡ Apply Latest Update & Reload App"}
            </button>
          </div>

          <section style="padding:14px;border:1px solid var(--border);border-radius:14px;background:var(--bg-subtle);">
            <b class="tag" style="margin-bottom:6px">What's New in v${esc(srv?.version || CLIENT_RELEASE.version)}</b>
            <ul style="margin:6px 0 0;padding-left:18px;font-size:13px;line-height:1.55;">
              ${highlights.map((item) => `<li style="margin-bottom:6px;">${esc(item)}</li>`).join("")}
            </ul>
            <p style="margin:10px 0 0;font-size:12px;color:var(--muted);">
              <strong>Safe Update Guarantee:</strong> Clicking <em>Apply Latest Update</em> refreshes only static app code and UI bundles. Your saved farms, catches, Sea Moss CTE entries, and offline IndexedDB queue are never erased.
            </p>
          </section>
        `
            : `
          <div class="banner info" style="margin-bottom:14px;">
            <div>
              <strong>Zero-Secret Browser Security:</strong> Deployment credentials never live in the browser. Use our verified <strong>GitHub Actions Publish Pipeline</strong> (or authorized Firebase CLI) to run automated tests, stamp <code>/version.json</code>, and publish to GFP Staging or Legacy Production. Every connected smartphone &amp; desktop automatically sees the new build via the <strong>🔄 Update</strong> button.
            </div>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin-bottom:14px;">
            <article style="margin:0;padding:14px;border:1px solid #BCD7DF;border-radius:14px;background:#F3FAFC;">
              <b class="tag">1. One-Click Cloud Publish (Recommended)</b>
              <h3 style="margin:6px 0 6px;color:#0E4D64;">GitHub Actions Automated Release</h3>
              <p style="margin:0 0 10px;font-size:12.5px;color:#355260;">
                Runs all automated smoke, isolation &amp; Cloud Functions tests, updates <code>public/version.json</code>, and deploys cleanly to <strong>GFP Hosting (gfp-oecs.web.app)</strong> or (with owner confirmation) legacy production.
              </p>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                <a class="go" style="text-decoration:none;display:inline-block;" href="${esc(CLIENT_RELEASE.publishWorkflowUrl)}" target="_blank" rel="noopener">🚀 Open Publish Workflow ↗</a>
                <a class="btn-link" href="${esc(CLIENT_RELEASE.repoUrl)}/tree/agriforte-dev" target="_blank" rel="noopener">View agriforte-dev Branch ↗</a>
              </div>
            </article>

            <article style="margin:0;padding:14px;border:1px solid #C5DFDA;border-radius:14px;background:#F2FAF8;">
              <b class="tag">2. Live Channels &amp; Rollback Safety</b>
              <h3 style="margin:6px 0 6px;color:#103D30;">GFP Platform vs. Legacy Production</h3>
              <ul style="margin:0 0 10px;padding-left:18px;font-size:12.5px;color:#355260;">
                <li><strong>GFP Platform URL:</strong> <a href="${esc(CLIENT_RELEASE.stagingUrl)}" target="_blank" rel="noopener">gfp-oecs.web.app ↗</a></li>
                <li><strong>Legacy Production (Protected):</strong> <a href="${esc(CLIENT_RELEASE.productionUrl)}" target="_blank" rel="noopener">askfordy.web.app ↗</a></li>
                <li><strong>Rollback Tag:</strong> <code>pre-agriforte-cutover</code> preserved</li>
                <li><strong>Release Branch:</strong> <code>${esc(CLIENT_RELEASE.branch)}</code></li>
              </ul>
            </article>
          </div>

          <section style="padding:14px;border:1px solid var(--border);border-radius:14px;background:#fff;">
            <b class="tag" style="margin-bottom:6px">3. Authorized CLI Publish &amp; Rollback Commands</b>
            <div style="display:grid;gap:10px;margin-top:8px;">
              <div>
                <div class="row between" style="margin-bottom:4px;">
                  <strong style="font-size:12.5px;color:#0E4D64;">Publish to GFP Platform Site (https://gfp-oecs.web.app)</strong>
                  <button type="button" class="ghost" style="padding:4px 9px;font-size:11.5px;" onclick="__AF.copyPublishCmd('staging')">📋 Copy</button>
                </div>
                <pre style="margin:0;padding:9px 11px;border-radius:9px;background:#0F241D;color:#E7F5EE;font-size:11.5px;overflow-x:auto;">${esc(stagingCmd)}</pre>
              </div>
              <div>
                <div class="row between" style="margin-bottom:4px;">
                  <strong style="font-size:12.5px;color:#103D30;">Authorized Production Cutover (After Owner Sign-Off)</strong>
                  <button type="button" class="ghost" style="padding:4px 9px;font-size:11.5px;" onclick="__AF.copyPublishCmd('production')">📋 Copy</button>
                </div>
                <pre style="margin:0;padding:9px 11px;border-radius:9px;background:#0F241D;color:#E7F5EE;font-size:11.5px;overflow-x:auto;">${esc(prodCmd)}</pre>
              </div>
              <div>
                <div class="row between" style="margin-bottom:4px;">
                  <strong style="font-size:12.5px;color:#8A3B12;">Emergency Instant Rollback</strong>
                  <button type="button" class="ghost" style="padding:4px 9px;font-size:11.5px;" onclick="__AF.copyPublishCmd('rollback')">📋 Copy</button>
                </div>
                <pre style="margin:0;padding:9px 11px;border-radius:9px;background:#2A1810;color:#FCEBE4;font-size:11.5px;overflow-x:auto;">${esc(rollbackCmd)}</pre>
              </div>
            </div>
          </section>
        `
        }
      </div>
    </div>
  `;
}
