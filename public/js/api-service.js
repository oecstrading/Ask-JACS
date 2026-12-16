import { FUNCTIONS_BASE_URL } from "./firebase-config.js";

async function postAuthed(path, idToken, body) {
  const headers = {
    "Content-Type": "application/json",
  };
  if (idToken) {
    headers.Authorization = `Bearer ${idToken}`;
  }

  const res = await fetch(`${FUNCTIONS_BASE_URL}${path}`, {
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
