/**
 * Firebase Web App configuration for AskFordy (project: askfordy).
 *
 * Note: Firebase Web API keys are public client identifiers (not secrets).
 * Your GEMINI_API_KEY and payment gateway keys stay strictly on the server
 * inside Firebase Cloud Functions Secrets.
 */
export const firebaseConfig = {
  apiKey: "AIzaSyA5SPKRoNvqC1F8O51oPL6eeXDROhjN-Hc",
  authDomain: "askfordy.firebaseapp.com",
  projectId: "askfordy",
  storageBucket: "askfordy.firebasestorage.app",
  messagingSenderId: "511100188350",
  appId: "1:511100188350:web:5384af4c79161271e650ef",
};

/**
 * Base URL for Cloud Functions endpoints.
 * Leave as "" (same-origin) when deployed to Firebase Hosting or using Hosting Emulator,
 * because firebase.json rewrites /askFordy, /createCheckoutSession, /paymentWebhook,
 * and /redeemVoucher directly to Cloud Functions.
 */
export const FUNCTIONS_BASE_URL = "";

export function isFirebaseConfigured(cfg = firebaseConfig) {
  return Boolean(
    cfg &&
      cfg.apiKey &&
      !String(cfg.apiKey).startsWith("REPLACE_WITH_") &&
      cfg.projectId &&
      !String(cfg.projectId).startsWith("your-askfordy-")
  );
}

/**
 * Enable local Firebase Emulator Suite automatically when `?emulator=1` is in the URL
 * on localhost / 127.0.0.1.
 */
export function shouldUseEmulators() {
  if (typeof window === "undefined") return false;
  const isLocal =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1";
  const params = new URLSearchParams(window.location.search);
  return isLocal && params.get("emulator") === "1";
}
