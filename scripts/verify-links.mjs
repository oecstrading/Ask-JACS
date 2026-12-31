#!/usr/bin/env node
// GFP-Grow, Finance Prosper — Static Internal Link & Live Endpoint Integrity Verifier
// Checks every href/src inside public/**/*.html resolves to a real file, and optionally tests live HTTPS endpoints.

import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";

const PUBLIC_DIR = path.resolve("public");

function walkHtml(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkHtml(full));
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const htmlFiles = walkHtml(PUBLIC_DIR);
let checkedLinks = 0;
const broken = [];

for (const filePath of htmlFiles) {
  const relFile = path.relative(PUBLIC_DIR, filePath);
  const content = fs.readFileSync(filePath, "utf8");
  const attrRe = /\b(?:href|src)=["']([^"'#]+)["']/gi;
  let m;
  while ((m = attrRe.exec(content))) {
    const raw = m[1].trim();
    if (
      !raw ||
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("mailto:") ||
      raw.startsWith("tel:") ||
      raw.startsWith("data:") ||
      raw.startsWith("javascript:") ||
      raw.includes("${")
    ) {
      continue;
    }
    const cleanPath = raw.split("?")[0].split("#")[0];
    if (!cleanPath || cleanPath === "/" || cleanPath === "../" || cleanPath === "./") {
      checkedLinks++;
      continue;
    }
    const resolved = cleanPath.startsWith("/")
      ? path.join(PUBLIC_DIR, cleanPath.slice(1))
      : path.resolve(path.dirname(filePath), cleanPath);

    const exists = fs.existsSync(resolved) || fs.existsSync(path.join(resolved, "index.html"));
    checkedLinks++;
    if (!exists) {
      broken.push({ file: relFile, link: raw, resolved: path.relative(PUBLIC_DIR, resolved) });
    }
  }
}

assert.equal(broken.length, 0, `Broken internal links found:\n${JSON.stringify(broken, null, 2)}`);
console.log(`STATIC LINK CHECK PASSED: ${checkedLinks} internal href/src references across ${htmlFiles.length} HTML files verified (0 broken).`);

// Also assert zero stale askfordy--agriforte-staging URLs remain in public/
function walkAll(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkAll(full));
    else if (/\.(html|js|json|css|webmanifest)$/i.test(entry.name)) out.push(full);
  }
  return out;
}
const staleHits = [];
for (const fp of walkAll(PUBLIC_DIR)) {
  const txt = fs.readFileSync(fp, "utf8");
  if (txt.includes("askfordy--agriforte-staging")) {
    staleHits.push(path.relative(PUBLIC_DIR, fp));
  }
}
assert.equal(staleHits.length, 0, `Stale askfordy--agriforte-staging URLs remain in: ${staleHits.join(", ")}`);
console.log("GFP URL MIGRATION CHECK PASSED: 0 stale askfordy--agriforte-staging URLs remain in public/.");

// Permanent Single Default URL Guard (https://gfp-oecs.web.app/)
const fbJson = JSON.parse(fs.readFileSync(path.resolve("firebase.json"), "utf8"));
assert.equal(fbJson.hosting.length, 1, "firebase.json must define EXACTLY 1 hosting target (gfp -> gfp-oecs)");
assert.equal(fbJson.hosting[0].target, "gfp", "Single hosting target in firebase.json must be 'gfp'");
const fbRc = JSON.parse(fs.readFileSync(path.resolve(".firebaserc"), "utf8"));
assert.deepEqual(Object.keys(fbRc.targets.askfordy.hosting), ["gfp"], ".firebaserc must only map hosting target 'gfp'");
assert.deepEqual(fbRc.targets.askfordy.hosting.gfp, ["gfp-oecs"], ".firebaserc gfp target must map strictly to ['gfp-oecs']");
const idxHtml = fs.readFileSync(path.join(PUBLIC_DIR, "index.html"), "utf8");
assert.ok(idxHtml.includes('<link rel="canonical" href="https://gfp-oecs.web.app/">'), "index.html must declare canonical https://gfp-oecs.web.app/");
const verJson = JSON.parse(fs.readFileSync(path.join(PUBLIC_DIR, "version.json"), "utf8"));
assert.equal(verJson.defaultUrl, "https://gfp-oecs.web.app/", "version.json defaultUrl must be https://gfp-oecs.web.app/");
assert.equal(verJson.canonicalUrl, "https://gfp-oecs.web.app/", "version.json canonicalUrl must be https://gfp-oecs.web.app/");
const wfYaml = fs.readFileSync(path.resolve(".github/workflows/publish-platform.yml"), "utf8");
assert.ok(!wfYaml.includes("legacy-prod"), "publish-platform.yml must not reference legacy-prod");
console.log("SINGLE DEFAULT URL GUARD PASSED: firebase.json, .firebaserc, CI workflow, index.html & version.json locked exclusively to https://gfp-oecs.web.app/.");

// Optional live HTTP verification when passed --live=https://gfp-oecs.web.app
const liveArg = process.argv.find((a) => a.startsWith("--live="));
if (liveArg) {
  const base = liveArg.slice("--live=".length).replace(/\/$/, "");
  const endpoints = [
    ["/", "https://gfp-oecs.web.app/"],
    ["/?view=mobile", "GFP-Grow, Finance Prosper"],
    ["/?view=automation", "GFP-Grow, Finance Prosper"],
    ["/?view=offline-triage", "GFP-Grow, Finance Prosper"],
    ["/?view=prices", "GFP-Grow, Finance Prosper"],
    ["/?view=verifier", "GFP-Grow, Finance Prosper"],
    ["/?view=loan-pack", "GFP-Grow, Finance Prosper"],
    ["/?view=ecpcgc", "GFP-Grow, Finance Prosper"],
    ["/?view=laborie", "GFP-Grow, Finance Prosper"],
    ["/?view=ledger", "GFP-Grow, Finance Prosper"],
    ["/?view=passport", "GFP-Grow, Finance Prosper"],
    ["/?view=commercial", "GFP-Grow, Finance Prosper"],
    ["/?view=seamoss", "GFP-Grow, Finance Prosper"],
    ["/?view=blue", "GFP-Grow, Finance Prosper"],
    ["/?view=users", "GFP-Grow, Finance Prosper"],
    ["/?view=academy&tab=seamoss", "GFP-Grow, Finance Prosper"],
    ["/version.json", "4.6.6"],
    ["/manifest.webmanifest", "https://gfp-oecs.web.app/"],
    ["/sw.js", "gfp-shell-v60"],
    ["/styles.css", "data-mobile-pwa"],
    ["/js/app.js", "lpAutoOptimizeBankable"],
    ["/js/academy-data.js", "ECPCGC Loan Packaging"],
    ["/js/gfp-loan-pack-generator.js", "computeAutoBankableFix"],
    ["/js/gfp-farm-automation.js", "AUTOMATION_PRESETS"],
    ["/js/gfp-offline-vision-triage.js", "OFFLINE_OECS_CONDITIONS"],
    ["/js/gfp-market-prices.js", "SEED_CARIBBEAN_MARKET_PRICES"],
    ["/js/gfp-verifier-workbench.js", "signVerifierAttestation"],
    ["/firmware/gfp-esp32-solar-controller.ino", "HARD_MAX_RUN_MS"],
    ["/firmware/gfp-lorawan-ttn-decoder.js", "decodeUplink"],
    ["/firmware/gfp-shelly-gen2-script.js", "Shelly.call"],
    ["/firmware/gfp-tuya-webhook-adapter.json", "gfp-tuya-webhook-adapter"],
    ["/docs/saint-lucia-pilot-kit.html", "90-Day Saint Lucia Field IoT"],
    ["/docs/comparative-analysis.html", "v4.6.6"],
    ["/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf", "%PDF-"],
    ["/docs/multilateral-partnership-proposal.html", "US$1,850,000"],
    ["/docs/GFP_Multilateral_Partnership_and_Funding_Proposal.pdf", "%PDF-"],
    ["/launch/multilateral-outreach-emails.html", "v4.6.6"],
    ["/docs/crfm-rfp-submission-kit.html", "Tessa Marie Boland"],
    ["/docs/GFP_CRFM_Sea_Moss_RFP_Submission_Kit.pdf", "%PDF-"],
    ["/docs/GFP_CRFM_Sea_Moss_RFP_Proposal_and_Key_Expert_CVs.pdf", "%PDF-"],
    ["/docs/GFP_CRFM_Sea_Moss_RFP_Proposal_and_Key_Expert_CVs.docx", "PK"],
    ["/docs/GFP_CRFM_Key_Expert_CV_Annexes_A1_A3.pdf", "%PDF-"],
    ["/docs/GFP_CRFM_Key_Expert_CV_Annexes_A1_A3.docx", "PK"],
    ["/launch/commercial-sales-kit.html", "mgp.unit@oecs.int"],
    ["/docs/GFP_2027_Commercial_Rate_Cards_and_Outreach_Kit.pdf", "%PDF-"],
    ["/docs/eccb-big-push-concept-note.html", "v4.6.6"],
    ["/docs/GFP_ECCB_Big_Push_Concept_Note_and_Letters.pdf", "%PDF-"],
    ["/docs/GFP_ECCB_Big_Push_Concept_Note_and_Letters.docx", "PK"],
    ["/docs/GFP_Multilateral_Outreach_Letters_v4.6.pdf", "%PDF-"],
    ["/docs/GFP_Multilateral_Outreach_Letters_v4.6.docx", "PK"],
    ["/docs/GFP_Ministerial_CreditUnion_and_Corporate_Letters_v4.6.pdf", "%PDF-"],
    ["/docs/GFP_Ministerial_CreditUnion_and_Corporate_Letters_v4.6.docx", "PK"],
    ["/docs/sample-loan-ecpcgc-pack.html", "ECPCGC Annex 1"],
    ["/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf", "%PDF-"],
    ["/docs/GFP_Official_Marketing_Brochure_v4.6.pdf", "%PDF-"],
    ["/docs/GFP_Complete_User_Manual_v4.6.pdf", "%PDF-"],
    ["/docs/GFP_Platform_Presentation_Deck_v4.6.pdf", "%PDF-"],
    ["/docs/manual.html", "Chapter 13"],
    ["/docs/deck.html", "20 Slides"],
    ["/docs/seamoss-manual.html", "BE-CLME+ Activity 1.1.2.3"],
    ["/docs/seamoss-presentation.html", "Slide 12 of 12"],
    ["/docs/seamoss-rfp-proposal.html", "Tessa Marie Boland"],
    ["/launch/index.html", "v4.6.3"],
    ["/launch/mobile-blueprint.html", "Interactive 16-Screen Mobile Phone Blueprint"],
    ["/launch/fullscreen-blueprint.html", "Full-Screen Desktop Platform Blueprint"],
    ["/launch/brochure.html", "v4.6.3"],
    ["/launch/user-manual.html", "Chapter 13"],
    ["/launch/launch-letters.html", "v4.6.6"],
  ];

  for (const [route, expected] of endpoints) {
    const url = `${base}${route}`;
    const res = await fetch(url);
    assert.equal(res.status, 200, `Live URL failed (${res.status}): ${url}`);
    const body = await res.text();
    assert.ok(body.includes(expected), `Live URL ${url} missing expected marker: ${expected}`);
  }
  console.log(`LIVE ENDPOINT VERIFICATION PASSED: ${endpoints.length}/${endpoints.length} URLs on ${base} returned HTTP 200 with verified content!`);
}
