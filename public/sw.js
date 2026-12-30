const CACHE_NAME = "gfp-shell-v54";
const APP_SHELL = [
  "/",
  "/index.html",
  "/docs/manual.html",
  "/docs/deck.html",
  "/docs/seamoss-manual.html",
  "/docs/seamoss-presentation.html",
  "/docs/seamoss-rfp-proposal.html",
  "/docs/crfm-rfp-submission-kit.html",
  "/docs/eccb-big-push-concept-note.html",
  "/docs/saint-lucia-pilot-kit.html",
  "/launch/index.html",
  "/launch/user-manual.html",
  "/launch/brochure.html",
  "/launch/launch-letters.html",
  "/launch/commercial-sales-kit.html",
  "/styles.css",
  "/manifest.webmanifest",
  "/icons/icon.svg",
  "/images/hero-caribbean-farm.jpg",
  "/images/hero-greenhouse-agtech.jpg",
  "/js/app.js",
  "/js/gfp-role-experience.js",
  "/js/gfp-zero-effort-field.js",
  "/js/gfp-seamoss-traceability.js",
  "/js/gfp-farm-automation.js",
  "/js/gfp-offline-vision-triage.js",
  "/js/gfp-market-prices.js",
  "/js/gfp-verifier-workbench.js",
  "/js/gfp-loan-pack-generator.js",
  "/js/gfp-release-updater.js",
  "/js/gfp-all-modules-hub.js",
  "/js/gfp-mobile-pwa.js",
  "/js/gfp-user-management.js",
  "/js/seamoss-academy-data.js",
  "/js/agriforte-dashboards.js",
  "/js/agriforte-credit-union.js",
  "/js/agriforte-blue-core.js",
  "/js/agriforte-greenblue-finance.js",
  "/js/agriforte-greenblue-ecosystem.js",
  "/js/agriforte-v4-onboarding-ingest.js",
  "/js/agriforte-v4-commerce-compliance-iot.js",
  "/js/agriforte-v4-commercial-saas.js",
  "/js/agriforte-v4-workspaces-ui.js",
  "/js/agriforte-accounting.js",
  "/js/agriforte-finance-passport.js",
  "/js/agriforte-demo.js",
  "/js/agriforte-erp-economics.js",
  "/js/agriforte-ops-governance.js",
  "/js/agriforte-pilot-interop.js",
  "/js/i18n.js",
  "/js/encyclopedia-data.js",
  "/js/knowledgeRepositories.js",
  "/js/knowledge-hub-data.js",
  "/js/knowledge-seeder-data.js",
  "/js/contributor-portal.js",
  "/js/precision-ag.js",
  "/js/tele-consult.js",
  "/js/voiceCommandRouter.js",
  "/js/marketplace-data.js",
  "/js/data.js",
  "/js/ledger.js",
  "/js/migration.js",
  "/js/gis.js",
  "/js/workflow.js",
  "/js/accessibility-voice.js",
  "/js/qr-share.js",
  "/js/academy-data.js",
  "/js/livestock-salcc-data.js",
  "/js/national-garden-data.js",
  "/js/firebase-config.js",
  "/js/firebase-service.js",
  "/js/api-service.js",
  "/images/produce/breadfruit.jpg",
  "/images/produce/broiler_chicken.jpg",
  "/images/produce/brown_eggs.jpg",
  "/images/produce/carrots_onions.jpg",
  "/images/produce/cocoa_nutmeg_seamoss.jpg",
  "/images/produce/cucumbers_avocado.jpg",
  "/images/produce/dasheen_taro.jpg",
  "/images/produce/ginger_herbs.jpg",
  "/images/produce/green_cabbage.jpg",
  "/images/produce/irish_potato.jpg",
  "/images/produce/lamb_goat_meat.jpg",
  "/images/produce/lettuce_greens.jpg",
  "/images/produce/pineapple_melon.jpg",
  "/images/produce/plantains_bananas.jpg",
  "/images/produce/pumpkin_christophene.jpg",
  "/images/produce/red_onions.jpg",
  "/images/produce/roma_tomatoes.jpg",
  "/images/produce/scotch_bonnet.jpg",
  "/images/produce/sweet_peppers.jpg",
  "/images/produce/sweet_potato.jpg",
  "/images/produce/yellow_yam.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.allSettled(APP_SHELL.map((url) => cache.add(url))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  const type = event?.data?.type;
  if (type === "SKIP_WAITING") {
    self.skipWaiting();
  } else if (type === "CLEAR_SHELL_CACHE") {
    event.waitUntil(
      caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
    );
  }
});

// Network-first with ETag revalidation for same-origin shell assets so deployed
// updates appear immediately, falling back seamlessly to offline cache in rural areas.
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (
    url.pathname === "/version.json" ||
    url.pathname.startsWith("/askJacs") || url.pathname.startsWith("/askFordy") ||
    url.pathname.startsWith("/createCheckout") ||
    url.pathname.startsWith("/redeemVoucher") ||
    url.pathname.startsWith("/discoverSupermarketProducts")
  ) {
    return;
  }

  event.respondWith(
    fetch(req, { cache: "no-cache" })
      .then((res) => {
        if (res && res.status === 200 && res.type === "basic") {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req).then((hit) => hit || caches.match("/index.html")))
  );
});
