import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import { GoogleGenAI } from "@google/genai";
import { geminiApiKey } from "./askFordy";
import { requireAuth, sendError, HttpError } from "./auth";
import { enforceBackendEnvironmentIsolation } from "./environmentIsolation";

const DEFAULT_MODEL = "gemini-2.5-flash";

export const VALID_CATEGORIES = [
  "Root Crops & Ground Provisions",
  "Fruits & Tree Crops",
  "Vegetables & Herbs",
  "Poultry & Eggs",
  "Meat & Livestock",
  "Agro-Processed",
] as const;

export interface SupermarketProductRecord {
  id: string;
  name: string;
  localNames: string[];
  variety: string;
  category: string;
  defaultUnit: string;
  wholesaleBenchmarkXCD: number;
  wholesaleBenchmarkUSD: number;
  retailBenchmarkXCD: number;
  photoUrl: string;
  supermarketBuyers: string[];
  sourceUrls: string[];
  territories: string[];
  buyerSpecs: string;
  seasonality: string;
  importSubstitutionNote: string;
  aiDiscovered: boolean;
}

export function slugifyProductId(name: string): string {
  const slug = String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return slug || `produce-${Date.now()}`;
}

/**
 * Maps any Caribbean agricultural product name & category to an authentic local
 * high-clarity produce photograph in /images/produce/*.jpg.
 */
export function matchProducePhotoPath(productName: string, category = ""): string {
  const t = `${productName || ""} ${category || ""}`.toLowerCase();

  if (/(irish|white\s*potato|red\s*potato|baking\s*potato|russet|yukon|table\s*potato)/.test(t)) {
    return "/images/produce/irish_potato.jpg";
  }
  if (/(sweet\s*potato|patate|beauregard|purple\s*sweet)/.test(t)) {
    return "/images/produce/sweet_potato.jpg";
  }
  if (/(dasheen|taro|eddoe|tannia|cocoyam|malanga)/.test(t)) {
    return "/images/produce/dasheen_taro.jpg";
  }
  if (/(yam|cassava|manioc|ground\s*provision|root\s*crop)/.test(t) && !/carrot|ginger|onion/.test(t)) {
    return "/images/produce/yellow_yam.jpg";
  }
  if (/(tomato|cherry\s*tomato|roma|plum\s*tomato)/.test(t)) {
    return "/images/produce/roma_tomatoes.jpg";
  }
  if (/(scotch\s*bonnet|hot\s*pepper|seasoning\s*pepper|pimento|chili|chilli|habanero)/.test(t)) {
    return "/images/produce/scotch_bonnet.jpg";
  }
  if (/(bell\s*pepper|sweet\s*pepper|capsicum|paprika\s*pepper)/.test(t)) {
    return "/images/produce/sweet_peppers.jpg";
  }
  if (/(cabbage|cole|brassica|cauliflower|broccoli)/.test(t)) {
    return "/images/produce/green_cabbage.jpg";
  }
  if (/(lettuce|pak\s*choi|bok\s*choy|callaloo|spinach|amaranth|arugula|kale|greens|watercress)/.test(t)) {
    return "/images/produce/lettuce_greens.jpg";
  }
  if (/(cucumber|zucchini|okra|ochro|string\s*bean|bodi|avocado|pear)/.test(t)) {
    return "/images/produce/cucumbers_avocado.jpg";
  }
  if (/(red\s*onion|yellow\s*onion|onion|shallot|garlic|scallion)/.test(t)) {
    return "/images/produce/red_onions.jpg";
  }
  if (/(carrot|beet|turnip|radish)/.test(t)) {
    return "/images/produce/carrots_onions.jpg";
  }
  if (/(pumpkin|squash|christophene|chayote|chocho|calabash|melon\s*squash)/.test(t)) {
    return "/images/produce/pumpkin_christophene.jpg";
  }
  if (/(ginger|turmeric|thyme|culantro|shadow\s*beni|chive|cilantro|parsley|basil|herb|celery|seasoning)/.test(t)) {
    return "/images/produce/ginger_herbs.jpg";
  }
  if (/(plantain|banana|green\s*fig|figue)/.test(t)) {
    return "/images/produce/plantains_bananas.jpg";
  }
  if (/(breadfruit|bois\s*pain|soursop|jackfruit|coconut|citrus|lime|orange|grapefruit)/.test(t)) {
    return "/images/produce/breadfruit.jpg";
  }
  if (/(pineapple|watermelon|cantaloupe|melon|papaya|pawpaw|mango|passion\s*fruit|guava)/.test(t)) {
    return "/images/produce/pineapple_melon.jpg";
  }
  if (/(egg|dozen|tray\s*of\s*eggs|layer)/.test(t)) {
    return "/images/produce/brown_eggs.jpg";
  }
  if (/(broiler|chicken|poultry|duck|turkey|bird)/.test(t)) {
    return "/images/produce/broiler_chicken.jpg";
  }
  if (/(lamb|sheep|goat|mutton|pork|beef|rabbit|meat|livestock|blackbelly)/.test(t)) {
    return "/images/produce/lamb_goat_meat.jpg";
  }
  if (/(cocoa|cacao|nutmeg|mace|sea\s*moss|seamoss|honey|spice|pepper\s*sauce|cassava\s*flour|agro-processed)/.test(t)) {
    return "/images/produce/cocoa_nutmeg_seamoss.jpg";
  }

  // Category fallbacks
  const cat = String(category || "").toLowerCase();
  if (cat.includes("root")) return "/images/produce/dasheen_taro.jpg";
  if (cat.includes("fruit")) return "/images/produce/pineapple_melon.jpg";
  if (cat.includes("poultry")) return "/images/produce/broiler_chicken.jpg";
  if (cat.includes("meat") || cat.includes("livestock")) return "/images/produce/lamb_goat_meat.jpg";
  if (cat.includes("agro")) return "/images/produce/cocoa_nutmeg_seamoss.jpg";
  return "/images/produce/roma_tomatoes.jpg";
}

function normalizeCategory(raw: string): string {
  const s = String(raw || "").trim().toLowerCase();
  for (const c of VALID_CATEGORIES) {
    if (c.toLowerCase() === s) return c;
  }
  if (/root|ground|yam|potato|dasheen|cassava/.test(s)) return "Root Crops & Ground Provisions";
  if (/fruit|tree|banana|plantain|citrus|melon|pineapple/.test(s)) return "Fruits & Tree Crops";
  if (/poultry|egg|chicken/.test(s)) return "Poultry & Eggs";
  if (/meat|livestock|lamb|goat|pork|beef/.test(s)) return "Meat & Livestock";
  if (/agro|processed|cocoa|spice|honey|moss/.test(s)) return "Agro-Processed";
  return "Vegetables & Herbs";
}

function isSafePublicHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "::1" ||
      host.endsWith(".local") ||
      host.endsWith(".internal") ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[01])\./.test(host) ||
      /^169\.254\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

async function fetchSupermarketSnippet(url: string): Promise<string> {
  if (!url || !isSafePublicHttpUrl(url)) return "";
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 6000);
  try {
    const resp = await fetch(url, {
      method: "GET",
      signal: controller.signal,
      headers: {
        "User-Agent": "AskFordyCaribbeanFarmOS/1.0 (+https://askfordy.web.app)",
        Accept: "text/html,application/xhtml+xml,text/plain",
      },
    });
    if (!resp.ok) return "";
    const html = await resp.text();
    const cleaned = html
      .replace(/<script[\s\S]*?<\/script>/gi, " ")
      .replace(/<style[\s\S]*?<\/style>/gi, " ")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/\s+/g, " ")
      .trim();
    return cleaned.slice(0, 4800);
  } catch {
    return "";
  } finally {
    clearTimeout(timer);
  }
}

export function sanitizeDiscoveredProducts(
  rawItems: unknown[],
  supermarketName: string,
  supermarketUrl: string,
  territoryName: string
): SupermarketProductRecord[] {
  const seen = new Set<string>();
  const results: SupermarketProductRecord[] = [];

  for (const item of rawItems) {
    if (!item || typeof item !== "object") continue;
    const obj = item as Record<string, unknown>;
    const name = String(obj.name || "").trim().slice(0, 90);
    if (!name || name.length < 2) continue;

    const id = slugifyProductId(name);
    if (seen.has(id)) continue;
    seen.add(id);

    const category = normalizeCategory(String(obj.category || ""));
    const wholesaleXCD = Math.max(
      1,
      Math.min(250, Number(Number(obj.wholesaleBenchmarkXCD || 5).toFixed(2)) || 5)
    );
    const retailXCD = Math.max(
      wholesaleXCD,
      Math.min(350, Number(Number(obj.retailBenchmarkXCD || wholesaleXCD * 1.38).toFixed(2)) || wholesaleXCD * 1.38)
    );
    const localNames = Array.isArray(obj.localNames)
      ? obj.localNames.map((n) => String(n || "").trim()).filter(Boolean).slice(0, 4)
      : [];

    results.push({
      id,
      name,
      localNames,
      variety: String(obj.variety || "Retail Grade A").trim().slice(0, 90),
      category,
      defaultUnit: String(obj.defaultUnit || "lbs").trim().slice(0, 32),
      wholesaleBenchmarkXCD: wholesaleXCD,
      wholesaleBenchmarkUSD: Number((wholesaleXCD / 2.7).toFixed(2)),
      retailBenchmarkXCD: retailXCD,
      photoUrl: matchProducePhotoPath(name, category),
      supermarketBuyers: supermarketName ? [supermarketName] : [],
      sourceUrls: supermarketUrl && isSafePublicHttpUrl(supermarketUrl) ? [supermarketUrl] : [],
      territories: territoryName ? [territoryName] : ["Saint Lucia"],
      buyerSpecs: String(
        obj.buyerSpecs || "Clean, sorted, retail-ready produce meeting supermarket receiving specs."
      )
        .trim()
        .slice(0, 220),
      seasonality: String(obj.seasonality || "Year-round Caribbean demand").trim().slice(0, 90),
      importSubstitutionNote: String(
        obj.importSubstitutionNote || "High-velocity supermarket staple supporting OECS food security."
      )
        .trim()
        .slice(0, 180),
      aiDiscovered: true,
    });
  }

  return results;
}

export const discoverSupermarketProducts = onRequest(
  {
    region: "us-central1",
    cors: true,
    secrets: [geminiApiKey],
    timeoutSeconds: 60,
    memory: "256MiB",
  },
  async (req, res) => {
    try {
      if (!enforceBackendEnvironmentIsolation(req, res)) {
        return;
      }
      if (req.method !== "POST") {
        throw new HttpError(405, "method_not_allowed", "Use POST for /discoverSupermarketProducts.");
      }

      const authUser = await requireAuth(req);
      const allowedCatalogRoles = new Set([
        "ministry_admin",
        "country_admin",
        "platform_admin",
        "extension_officer",
      ]);
      if (!authUser.claimRole || !allowedCatalogRoles.has(authUser.claimRole)) {
        throw new HttpError(
          403,
          "forbidden_catalog_mutation",
          "Updating the shared supermarket catalog requires a server-verified admin or extension officer claim."
        );
      }
      const body = (req.body || {}) as Record<string, unknown>;
      const supermarketName = String(body.supermarketName || "Massy Stores Saint Lucia")
        .trim()
        .slice(0, 100);
      const supermarketUrl = String(body.supermarketUrl || "").trim().slice(0, 300);
      const territoryName = String(body.territoryName || "Saint Lucia").trim().slice(0, 80);
      const focusCategory = String(body.focusCategory || "All Agricultural Produce")
        .trim()
        .slice(0, 80);

      const apiKey = geminiApiKey.value() || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new HttpError(
          503,
          "ai_unconfigured",
          "GEMINI_API_KEY is not configured on the server yet."
        );
      }

      const websiteSnippet = supermarketUrl ? await fetchSupermarketSnippet(supermarketUrl) : "";

      const prompt = [
        `You are an OECS/CARICOM Agricultural Market Intelligence Analyst for AskFordy · Caribbean Farm OS.`,
        `Task: Build an authentic, accurate list of 8 commonly grown, harvested, sold, consumed, and supermarket-purchased agricultural products stocked by "${supermarketName}" in ${territoryName} (focus: ${focusCategory}).`,
        supermarketUrl ? `Reference Supermarket Website: ${supermarketUrl}` : "",
        websiteSnippet
          ? `Extracted live website text from ${supermarketUrl}:\n"""${websiteSnippet}"""`
          : `No live page scrape available; rely on authentic OECS/CARICOM supermarket fresh-produce procurement knowledge for ${supermarketName} (including Seven Crops, ground provisions, fresh vegetables, tropical fruits, local eggs/poultry, meat, and agro-processed staples).`,
        `Return ONLY a valid JSON array of 8 objects with exact keys:`,
        `- "name": string (clear product name, e.g. "Irish / White Potatoes", "Yellow Yam", "Roma Tomatoes", "Fresh Carrots", "Red Onions", "Broiler Chicken (Whole Chilled)")`,
        `- "localNames": string[] (Caribbean/Kwéyòl names if applicable)`,
        `- "variety": string (common commercial variety or grade)`,
        `- "category": one of ${JSON.stringify(VALID_CATEGORIES)}`,
        `- "defaultUnit": string (e.g. "lbs", "kg", "dozen", "crates (40 lbs)", "bunches", "heads", "whole birds")`,
        `- "wholesaleBenchmarkXCD": number (realistic farm-gate / supermarket receiving price in XCD)`,
        `- "retailBenchmarkXCD": number (realistic supermarket shelf price in XCD)`,
        `- "buyerSpecs": string (concise supermarket receiving quality spec: sizing, washing, cold-chain, packaging)`,
        `- "seasonality": string (e.g. "Year-round", "Peak Nov–May")`,
        `- "importSubstitutionNote": string (brief note on how local farmers reduce the OECS food import bill)`,
      ]
        .filter(Boolean)
        .join("\n");

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: DEFAULT_MODEL,
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
          temperature: 0.35,
          maxOutputTokens: 2048,
        },
      });

      const rawText = (response.text || "").trim();
      let parsed: unknown[] = [];
      try {
        const json = JSON.parse(rawText);
        parsed = Array.isArray(json) ? json : Array.isArray(json?.products) ? json.products : [];
      } catch {
        const match = rawText.match(/\[[\s\S]*\]/);
        if (match) {
          parsed = JSON.parse(match[0]);
        }
      }

      const products = sanitizeDiscoveredProducts(
        parsed,
        supermarketName,
        supermarketUrl,
        territoryName
      );

      if (!products.length) {
        throw new HttpError(
          502,
          "empty_discovery",
          "Could not extract structured supermarket products. Please try again."
        );
      }

      // Persist discovered products into Firestore `supermarketCatalog/{productId}`
      const db = admin.firestore();
      const batch = db.batch();
      for (const product of products) {
        const ref = db.collection("supermarketCatalog").doc(product.id);
        batch.set(
          ref,
          {
            name: product.name,
            localNames: product.localNames,
            variety: product.variety,
            category: product.category,
            defaultUnit: product.defaultUnit,
            wholesaleBenchmarkXCD: product.wholesaleBenchmarkXCD,
            wholesaleBenchmarkUSD: product.wholesaleBenchmarkUSD,
            retailBenchmarkXCD: product.retailBenchmarkXCD,
            photoUrl: product.photoUrl,
            supermarketBuyers: admin.firestore.FieldValue.arrayUnion(...product.supermarketBuyers),
            sourceUrls: product.sourceUrls.length
              ? admin.firestore.FieldValue.arrayUnion(...product.sourceUrls)
              : [],
            territories: admin.firestore.FieldValue.arrayUnion(...product.territories),
            buyerSpecs: product.buyerSpecs,
            seasonality: product.seasonality,
            importSubstitutionNote: product.importSubstitutionNote,
            aiDiscovered: true,
            discoveredByUid: authUser.uid,
            updatedAt: admin.firestore.FieldValue.serverTimestamp(),
          },
          { merge: true }
        );
      }
      await batch.commit();

      res.status(200).json({
        ok: true,
        supermarket: {
          name: supermarketName,
          url: supermarketUrl,
          territory: territoryName,
        },
        fetchedWebsiteText: Boolean(websiteSnippet),
        savedCount: products.length,
        products,
      });
    } catch (err) {
      sendError(res, err);
    }
  }
);
