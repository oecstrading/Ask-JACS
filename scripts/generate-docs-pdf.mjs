#!/usr/bin/env node
// Renders the updated v4.6.3 Official Marketing Brochure, 13-Chapter User Manual,
// and 20-Slide Executive Presentation Deck to clean PDFs via async headless Chrome.

import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { spawn } from "node:child_process";

const PUBLIC_DIR = path.resolve("public");
const ARTIFACT_DIR =
  "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/087f133a-1501-45d4-8041-d513936199e2";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".json": "application/json",
};

const TARGETS = [
  {
    route: "/launch/brochure.html",
    outPdf: path.join(PUBLIC_DIR, "docs", "GFP_Official_Marketing_Brochure_v4.6.pdf"),
  },
  {
    route: "/docs/manual.html",
    outPdf: path.join(PUBLIC_DIR, "docs", "GFP_Complete_User_Manual_v4.6.pdf"),
  },
  {
    route: "/docs/deck.html",
    outPdf: path.join(PUBLIC_DIR, "docs", "GFP_Platform_Presentation_Deck_v4.6.pdf"),
  },
];

const server = http.createServer((req, res) => {
  const clean = (req.url || "/").split("?")[0];
  const rel = clean === "/" ? "index.html" : clean.replace(/^\/+/, "");
  const fp = path.join(PUBLIC_DIR, rel);
  if (fs.existsSync(fp) && fs.statSync(fp).isFile()) {
    res.writeHead(200, { "Content-Type": MIME[path.extname(fp).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(fp).pipe(res);
  } else {
    res.writeHead(404);
    res.end("Not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const port = server.address().port;

for (const t of TARGETS) {
  const url = `http://127.0.0.1:${port}${t.route}`;
  await new Promise((resolve, reject) => {
    const proc = spawn(
      "google-chrome",
      [
        "--headless=new",
        "--disable-gpu",
        "--no-sandbox",
        "--disable-dev-shm-usage",
        "--no-pdf-header-footer",
        "--virtual-time-budget=3000",
        `--print-to-pdf=${t.outPdf}`,
        url,
      ],
      { stdio: "ignore" }
    );
    proc.on("exit", (code) => (code === 0 ? resolve() : reject(new Error(`Chrome failed (${code}) on ${t.route}`))));
    proc.on("error", reject);
  });
  if (fs.existsSync(ARTIFACT_DIR)) {
    fs.copyFileSync(t.outPdf, path.join(ARTIFACT_DIR, path.basename(t.outPdf)));
  }
  const kb = (fs.statSync(t.outPdf).size / 1024).toFixed(1);
  console.log(`PDF GENERATED: ${path.basename(t.outPdf)} (${kb} KB)`);
}

server.close();
