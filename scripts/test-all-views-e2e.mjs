#!/usr/bin/env node
// GFP-Grow, Finance Prosper — Comprehensive Automated Headless Chrome E2E Sweep
// Verifies ALL 22 primary views, ALL Blue & Green Economy subtabs, ALL 7 user roles,
// and key interactive modals/actions render with ZERO uncaught exceptions, ZERO Render Guard errors,
// and ZERO stuck "Loading GFP-Grow, Finance Prosper..." screens.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const PUBLIC_DIR = path.resolve("public");
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".json": "application/json",
  ".webmanifest": "application/manifest+json",
  ".pdf": "application/pdf",
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const clean = (req.url || "/").split("?")[0];
      const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
      const filePath = path.join(PUBLIC_DIR, rel);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
        res.writeHead(200, { "Content-Type": MIME[path.extname(filePath)] || "application/octet-stream" });
        fs.createReadStream(filePath).pipe(res);
      } else {
        res.writeHead(404);
        res.end("Not found");
      }
    });
    server.listen(0, "127.0.0.1", () => resolve({ server, port: server.address().port }));
  });
}

async function run() {
  const liveArg = process.argv.find((a) => a.startsWith("--live="));
  const local = liveArg ? null : await startServer();
  const baseUrl = liveArg ? liveArg.slice("--live=".length).replace(/\/$/, "") : `http://127.0.0.1:${local.port}`;
  const debugPort = 9344;
  const chrome = spawn(
    "google-chrome",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      `--remote-debugging-port=${debugPort}`,
      "about:blank",
    ],
    { stdio: "ignore" }
  );

  let targets;
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      targets = await r.json();
      if (targets.length) break;
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  const pageTarget = targets.find((t) => t.type === "page");
  const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
  await new Promise((r) => ws.addEventListener("open", r));

  let nextId = 1;
  const pending = new Map();
  const errors = [];
  ws.addEventListener("message", (ev) => {
    const msg = JSON.parse(ev.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    } else if (msg.method === "Runtime.exceptionThrown") {
      const ex = msg.params.exceptionDetails;
      errors.push({
        type: "EXCEPTION",
        detail: `${ex.text} ${ex.exception?.description || ""} (${ex.url || ""}:${ex.lineNumber})`,
      });
    } else if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      const txt = msg.params.args.map((a) => a.value || a.description || "").join(" ");
      // Ignore expected offline/mock network warnings; flag any GFP Render Guard or JS TypeError/ReferenceError
      if (/Render Guard|Boot Guard|ReferenceError|TypeError|SyntaxError|Uncaught/i.test(txt)) {
        errors.push({ type: "CONSOLE_ERROR", detail: txt });
      }
    }
  });

  const send = (method, params = {}) =>
    new Promise((resolve) => {
      const id = nextId++;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });

  const evalJs = async (expression) => {
    const res = await send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (res?.result?.exceptionDetails) {
      errors.push({
        type: "EVAL_EXCEPTION",
        detail: res.result.exceptionDetails.exception?.description || res.result.exceptionDetails.text,
      });
    }
    return res?.result?.result?.value;
  };

  await send("Runtime.enable");
  await send("Page.enable");

  const failures = [];

  // 1. Direct URL entry points (exact deep-links users click from emails, brochures & PDFs)
  const directUrls = [
    "/",
    "/?mode=executive",
    "/?view=blue",
    "/?view=seamoss",
    "/?view=automation",
    "/?view=offline-triage",
    "/?view=prices",
    "/?view=verifier",
    "/?view=loan-pack",
    "/?view=ecpcgc",
    "/?view=laborie",
    "/?view=ledger",
    "/?view=passport",
    "/?view=commercial",
    "/?view=mobile",
    "/?view=users",
    "/?view=academy&tab=seamoss",
    "/?role=farmer",
    "/?role=scientist",
    "/?role=extension",
    "/?role=fisher",
    "/?role=lender",
    "/?role=buyer",
    "/?role=student",
  ];

  for (const rel of directUrls) {
    errors.length = 0;
    await send("Page.navigate", { url: baseUrl + rel });
    let snap = null;
    for (let attempt = 0; attempt < 15; attempt++) {
      await new Promise((r) => setTimeout(r, 200));
      snap = await evalJs(`(() => {
        const main = document.getElementById("appMain");
        const txt = (main?.innerText || "").trim();
        return {
          hasAF: Boolean(window.__AF),
          htmlLen: (main?.innerHTML || "").length,
          stuckLoading: txt.includes("Loading GFP-Grow, Finance Prosper"),
          renderGuardHit: txt.includes("Section temporarily unavailable") || txt.includes("encountered a startup issue"),
          accessRestricted: txt.includes("Access Restricted for Current Role"),
          hasLoanStudio: Boolean(document.getElementById("gfpLoanPackStudio")),
        };
      })()`);
      if (snap?.hasAF && !snap.stuckLoading && snap.htmlLen >= 200) break;
    }
    const needsLoanStudio = rel === "/?view=loan-pack" || rel === "/?view=ecpcgc";
    if (
      !snap?.hasAF ||
      snap.stuckLoading ||
      snap.renderGuardHit ||
      snap.accessRestricted ||
      (needsLoanStudio && !snap.hasLoanStudio) ||
      snap.htmlLen < 200 ||
      errors.length
    ) {
      failures.push({ test: `URL ${rel}`, snap, errors: [...errors] });
    }
  }

  // 2. Sweep ALL 22 primary views (state.page = 0..21) via __AF.go(i)
  await send("Page.navigate", { url: `${baseUrl}/?mode=executive` });
  await new Promise((r) => setTimeout(r, 900));

  for (let p = 0; p <= 21; p++) {
    errors.length = 0;
    await evalJs(`window.__AF.go(${p})`);
    await new Promise((r) => setTimeout(r, 140));
    const snap = await evalJs(`(() => {
      const main = document.getElementById("appMain");
      const txt = (main?.innerText || "").trim();
      return {
        page: ${p},
        htmlLen: (main?.innerHTML || "").length,
        stuckLoading: txt.includes("Loading GFP-Grow, Finance Prosper"),
        renderGuardHit: txt.includes("Section temporarily unavailable"),
        accessRestricted: txt.includes("Access Restricted for Current Role"),
      };
    })()`);
    if (snap.stuckLoading || snap.renderGuardHit || snap.accessRestricted || snap.htmlLen < 200 || errors.length) {
      failures.push({ test: `Page #${p}`, snap, errors: [...errors] });
    }
  }

  // 3. Sweep ALL Blue & Green Economy subtabs inside Page 17 + test interactive Offline Vision / Market Prices / Verifier actions
  await evalJs(`window.__AF.go(17)`);
  await new Promise((r) => setTimeout(r, 150));
  const gbTabs = [
    "overview",
    "seamoss",
    "automation",
    "offline-triage",
    "prices",
    "verifier",
    "fisheries",
    "aquaculture",
    "passport",
    "safety",
    "insurance",
    "coop",
    "marketplace",
    "traceability",
    "disaster",
    "offline",
    "ai-ops",
    "grants",
  ];
  for (const tab of gbTabs) {
    errors.length = 0;
    await evalJs(`window.__AF.gbSetSubTab && window.__AF.gbSetSubTab(${JSON.stringify(tab)})`);
    await new Promise((r) => setTimeout(r, 100));
    const snap = await evalJs(`(() => {
      const main = document.getElementById("appMain");
      const txt = (main?.innerText || "").trim();
      return {
        tab: ${JSON.stringify(tab)},
        htmlLen: (main?.innerHTML || "").length,
        renderGuardHit: txt.includes("Section temporarily unavailable"),
      };
    })()`);
    if (snap.renderGuardHit || snap.htmlLen < 200 || errors.length) {
      failures.push({ test: `Blue/Green SubTab ${tab}`, snap, errors: [...errors] });
    }
  }

  // 4. Test critical interactive actions & modals
  const actionTests = [
    ["openLoanPack(sldb)", `window.__AF.openLoanPack("sldb")`],
    ["lpSelectPurpose(women_micro_growth)", `window.__AF.lpSelectPurpose("women_micro_growth")`],
    ["lpSetTab(ecpcgc)", `window.__AF.lpSetTab("ecpcgc")`],
    ["lpSetTab(annexes)", `window.__AF.lpSetTab("annexes")`],
    ["lpSetTab(checklist)", `window.__AF.lpSetTab("checklist")`],
    ["lpToggleKycEditor", `window.__AF.lpToggleKycEditor()`],
    ["ovRunTriage", `window.__AF.ovRunTriage()`],
    ["ovQueueForCloud", `window.__AF.ovQueueForCloud()`],
    ["mpSetTab(enumerator)", `window.__AF.mpSetTab("enumerator")`],
    ["openTeleConsult", `window.__AF.openTeleConsult()`],
    ["closeModal", `window.__AF.closeModal()`],
    ["openPricing", `window.__AF.openPricing()`],
    ["closeModal2", `window.__AF.closeModal()`],
    ["openPublishCenter", `window.__AF.openPublishCenter()`],
    ["closeModal3", `window.__AF.closeModal()`],
    ["openA11y", `window.__AF.openA11y()`],
    ["closeModal4", `window.__AF.closeModal()`],
    ["openShare", `window.__AF.openShare()`],
    ["closeModal5", `window.__AF.closeModal()`],
    ["openUserManagement", `window.__AF.openUserManagement()`],
    ["zeOpen", `window.__AF.zeOpen()`],
    ["openMobilePwa", `window.__AF.openMobilePwa()`],
  ];
  for (const [label, expr] of actionTests) {
    errors.length = 0;
    await evalJs(expr);
    await new Promise((r) => setTimeout(r, 120));
    const renderGuardHit = await evalJs(
      `(document.getElementById("appMain")?.innerText || "").includes("Section temporarily unavailable")`
    );
    if (renderGuardHit || errors.length) {
      failures.push({ test: `Action ${label}`, renderGuardHit, errors: [...errors] });
    }
  }

  ws.close();
  chrome.kill();
  local?.server?.close();

  const totalChecks = directUrls.length + 22 + gbTabs.length + actionTests.length;
  if (failures.length) {
    console.error(`E2E SWEEP FAILED: ${failures.length} / ${totalChecks} checks failed:`);
    console.error(JSON.stringify(failures, null, 2));
    process.exit(1);
  }
  console.log(
    `E2E SWEEP PASSED: ${totalChecks}/${totalChecks} checks passed (` +
      `${directUrls.length} deep-link URLs + 22 primary views + ${gbTabs.length} Blue/Green subtabs + ${actionTests.length} interactive actions/modals) with 0 exceptions and 0 hangs!`
  );
  process.exit(0);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
