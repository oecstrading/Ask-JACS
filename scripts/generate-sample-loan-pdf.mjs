#!/usr/bin/env node
// Generates a verified Sample Completed SLDB + ECPCGC Loan Application Dossier (HTML + PDF)
// using the exact same buildCompletedLoanPackage + buildPrintableLoanDossierHtml engine live in GFP v4.6.0.

import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";
import {
  createLoanPackState,
  buildCompletedLoanPackage,
  computeExecutionSealHash,
  buildPrintableLoanDossierHtml,
} from "../public/js/gfp-loan-pack-generator.js";

const ARTIFACT_DIR =
  "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/087f133a-1501-45d4-8041-d513936199e2";
const OUT_HTML = path.resolve("public/docs/sample-loan-ecpcgc-pack.html");
const OUT_PDF = path.resolve("public/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf");
const ARTIFACT_PDF = path.join(ARTIFACT_DIR, "GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf");

const lpState = createLoanPackState();
lpState.lenderId = "sldb";
lpState.purposeId = "solar_iot_greenhouse";
lpState.principalXcd = 38000;
lpState.termYears = 4;
lpState.graceMonths = 3;
lpState.annualRatePct = 6.5;
lpState.womenOwned = true;
lpState.ecpcgcProductId = "auto";
lpState.applicationRef = "GFP-LN-2027-SLU-SAMPLE-01";
lpState.kyc.coopName = "Laborie & Southeast Saint Lucia Climate-Smart Producers Co-operative";
lpState.kyc.landTenureType = "Notarized Agricultural Lease Agreement (10 Years)";
lpState.execution.mode = "digital";
lpState.execution.applicantSignMethod = "type";
lpState.execution.applicantSignerName = "Marie-Claire Auguste";
lpState.execution.applicantTypedSignature = "Marie-Claire Auguste";
lpState.execution.applicantSigned = true;
lpState.execution.applicantSignedAt = "2026-12-30 03:10:00 UTC";
lpState.execution.auditEvents = [
  { at: "2026-12-30 03:10:00 UTC", action: "Digitally signed by Marie-Claire Auguste (Demo) under OECS Electronic Transactions Act" },
  { at: "2026-12-30 03:10:01 UTC", action: "8/8 Bank Compliance Gate verified (AML/PEP/FATCA, ECCU Credit Bureau, ECPCGC ESMF)" },
];

const demoCtx = {
  userName: "Marie-Claire Auguste (Fictional Demo Farmer)",
  farmName: "Green Valley Climate-Smart Farm (Saint Lucia Demo)",
  territoryName: "Saint Lucia",
  parishName: "Laborie / Vieux Fort",
  farmSizeAcres: 3.5,
  annualRevenueXcd: 120000,
  annualExpensesXcd: 78000,
  annualNoiXcd: 42000,
  cashOnHandXcd: 18500,
  totalAssetsXcd: 145000,
  totalLiabilitiesXcd: 22000,
  passportId: "DFP-SLU-2026-GVF01",
  verifierHash: "SHA256-9F86D081884C7D659A2FEAA0C55AD015-VERIFIED",
  criScore: 78,
  primaryCommodities: "Sweet Potato, Dasheen (Taro), Roma Tomatoes, Sweet Peppers, Sea Moss",
  marketOutlets: "Massy Stores Saint Lucia, Rodney Bay Resorts (HoReCa), SLUMPA & Castries Wholesale",
};

const pkgTemp = buildCompletedLoanPackage(lpState, demoCtx);
lpState.execution.sealHash = await computeExecutionSealHash(pkgTemp);
const pkg = buildCompletedLoanPackage(lpState, demoCtx);

const html = buildPrintableLoanDossierHtml(pkg);
fs.writeFileSync(OUT_HTML, html, "utf8");

// Render clean PDF via async headless Chrome (avoids Node event-loop deadlock!)
const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const url = `http://127.0.0.1:${server.address().port}/`;

await new Promise((resolve, reject) => {
  const proc = spawn(
    "google-chrome",
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      "--no-pdf-header-footer",
      `--print-to-pdf=${OUT_PDF}`,
      url,
    ],
    { stdio: "inherit" }
  );
  proc.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`Chrome PDF exited ${code}`))));
  proc.on("error", reject);
});

server.close();

if (fs.existsSync(ARTIFACT_DIR)) {
  fs.copyFileSync(OUT_PDF, ARTIFACT_PDF);
}
const sizeKb = (fs.statSync(OUT_PDF).size / 1024).toFixed(1);
console.log(`SAMPLE LOAN & ECPCGC DOSSIER GENERATED: ${OUT_HTML} + ${OUT_PDF} (${sizeKb} KB)`);
