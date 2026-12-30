#!/usr/bin/env node
// Generates public/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf from public/docs/comparative-analysis.html
// using async headless Chrome and copies it into the conversation artifact directory.

import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";

const PUBLIC_DIR = path.resolve("public");
const ARTIFACT_DIR =
  "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/087f133a-1501-45d4-8041-d513936199e2";
const OUT_PDF = path.join(PUBLIC_DIR, "docs", "GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf");
const ARTIFACT_PDF = path.join(ARTIFACT_DIR, "GFP_Caribbean_Platform_Comparative_Analysis_and_Gap_Report.pdf");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

const server = http.createServer((req, res) => {
  const clean = (req.url || "/").split("?")[0];
  const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
  const fp = path.join(PUBLIC_DIR, rel);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    res.writeHead(200, { "Content-Type": MIME[path.extname(fp)] || "application/octet-stream" });
    fs.createReadStream(fp).pipe(res);
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

try {
  const url = `http://127.0.0.1:${port}/docs/comparative-analysis.html`;
  await new Promise((resolve, reject) => {
    const proc = spawn(
      "google-chrome",
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--no-pdf-header-footer",
        "--virtual-time-budget=2500",
        `--print-to-pdf=${OUT_PDF}`,
        url,
      ],
      { stdio: "ignore" }
    );
    proc.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`Chrome failed (${code})`))));
    proc.on("error", reject);
  });

  if (fs.existsSync(ARTIFACT_DIR)) {
    fs.copyFileSync(OUT_PDF, ARTIFACT_PDF);
    fs.copyFileSync(OUT_PDF, path.join(ARTIFACT_DIR, path.basename(OUT_PDF)));
  }
  const kb = (fs.statSync(OUT_PDF).size / 1024).toFixed(1);
  console.log(`COMPARATIVE GAP ANALYSIS PDF GENERATED: ${OUT_PDF} (${kb} KB)`);
} finally {
  server.close();
}
