import {
  resolveFirebaseRuntimeConfig,
  assertNonProductionCannotTargetProd,
} from "./firebase-config.js";

async function postAuthed(path, idToken, body) {
  const runtime = resolveFirebaseRuntimeConfig();
  if (runtime.firebaseConfig) {
    assertNonProductionCannotTargetProd(runtime.environment, runtime.firebaseConfig);
  }

  // AF-SEC-002: Never call production Cloud Functions from an unconfigured staging preview sandbox
  if (!runtime.allowCloudFunctions) {
    const err = new Error(
      `Isolated staging sandbox mode (${runtime.environment}): cloud endpoint ${path} is blocked to prevent any mutation of production project askfordy.`
    );
    err.status = 403;
    err.code = "staging_backend_isolated";
    throw err;
  }

  const headers = {
    "Content-Type": "application/json",
    "X-AgriForte-Env": runtime.environment,
  };
  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
  }

  const res = await fetch(`${runtime.functionsBaseUrl}${path}`, {
    method: "POST",
    headers,
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(
      data?.error?.message || `Request failed (${res.status}).`
    );
    err.status = res.status;
    err.code = data?.error?.code || "request_failed";
    err.details = data?.error?.details || null;
    throw err;
  }

  return data;
}

export function callAskFordy(idToken, payload) {
  return postAuthed("/askFordy", idToken, payload);
}

export function callCreateCheckoutSession(idToken, payload) {
  return postAuthed("/createCheckoutSession", idToken, payload);
}

export function callRedeemVoucher(idToken, code) {
  return postAuthed("/redeemVoucher", idToken, { code });
}

export function callDiscoverSupermarketProducts(idToken, payload) {
  return postAuthed("/discoverSupermarketProducts", idToken, payload);
}
