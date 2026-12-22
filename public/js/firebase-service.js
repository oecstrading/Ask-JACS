import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  connectAuthEmulator,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  enableIndexedDbPersistence,
  connectFirestoreEmulator,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  runTransaction,
  writeBatch,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-storage.js";
import {
  resolveFirebaseRuntimeConfig,
  assertNonProductionCannotTargetProd,
} from "./firebase-config.js";
import { transformLegacyDataForFirestore } from "./migration.js";
import { DEMO_ENTRIES, LEGACY_STORAGE_KEY } from "./data.js";

const SELF_ASSIGNABLE_CLIENT_ROLES = new Set([
  "farmer",
  "smallholder_farmer",
  "commercial_farmer",
  "student",
  "buyer",
]);

let app = null;
let auth = null;
let db = null;
let storage = null;
let persistenceStatus = "pending"; // "enabled" | "multi-tab" | "unsupported" | "unconfigured" | "isolated_staging_sandbox"

export function getPersistenceStatus() {
  return persistenceStatus;
}

export async function initFirebase() {
  const runtime = resolveFirebaseRuntimeConfig();
  if (!runtime.configured || !runtime.firebaseConfig) {
    persistenceStatus = runtime.isolatedFromProduction
      ? "isolated_staging_sandbox"
      : "unconfigured";
    return {
      configured: false,
      isolated: runtime.isolatedFromProduction,
      environment: runtime.environment,
      auth: null,
      db: null,
    };
  }

  // AF-SEC-002 Hard Guard: refuses to initialize production `askfordy` on any non-production host
  assertNonProductionCannotTargetProd(runtime.environment, runtime.firebaseConfig);

  if (!app) {
    app = initializeApp(runtime.firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    try {
      storage = getStorage(app);
    } catch {
      storage = null;
    }

    if (runtime.useEmulators) {
      connectAuthEmulator(auth, "http://127.0.0.1:9099", { disableWarnings: true });
      connectFirestoreEmulator(db, "127.0.0.1", 8080);
    }

    try {
      await enableIndexedDbPersistence(db);
      persistenceStatus = "enabled";
    } catch (err) {
      if (err?.code === "failed-precondition") {
        persistenceStatus = "multi-tab";
      } else {
        persistenceStatus = "unsupported";
      }
      console.warn("Firestore offline persistence note:", err?.code || err);
    }
  }

  return {
    configured: true,
    isolated: runtime.isolatedFromProduction,
    environment: runtime.environment,
    auth,
    db,
  };
}

export function watchAuthState(callback) {
  if (!auth) {
    callback(null);
    return () => {};
  }
  return onAuthStateChanged(auth, callback);
}

export async function getIdToken(forceRefresh = false) {
  if (!auth?.currentUser) return null;
  return auth.currentUser.getIdToken(forceRefresh);
}

export async function ensureUserProfile(user, extra = {}) {
  const userRef = doc(db, "users", user.uid);
  const snap = await getDoc(userRef);
  if (snap.exists()) {
    return { id: snap.id, ...snap.data() };
  }

  // AF-SEC-001: Clients can only self-register with non-privileged public roles.
  // Any institutional role request is recorded purely as informational `requestedRole`
  // for out-of-band Admin SDK approval (never grants privileges).
  const rawRole = String(extra.role || "smallholder_farmer").trim();
  const safeRole = SELF_ASSIGNABLE_CLIENT_ROLES.has(rawRole)
    ? rawRole
    : "smallholder_farmer";

  const profile = {
    name: extra.name || user.displayName || "Caribbean Grower",
    email: user.email || extra.email || "",
    phone: extra.phone || "",
    country: extra.country || "Saint Lucia",
    parish: extra.parish || "",
    role: safeRole,
    ...(rawRole !== safeRole ? { requestedRole: rawRole } : {}),
    buyerType: extra.buyerType || null,
    farmSizeAcres: Number(extra.farmSizeAcres || 2),
    subscription: {
      plan: "free",
      status: "active",
      provider: null,
      expiresAt: null,
    },
    academyProgress: {},
    createdAt: serverTimestamp(),
  };

  await setDoc(userRef, profile);
  return { id: user.uid, ...profile };
}

export async function registerWithEmail(fields, password) {
  if (!auth || !db) throw new Error("Firebase is not configured yet.");
  const cred = await createUserWithEmailAndPassword(auth, fields.email.trim(), password);
  if (fields.name?.trim()) {
    await updateProfile(cred.user, { displayName: fields.name.trim() });
  }
  const profile = await ensureUserProfile(cred.user, fields);

  // Provision a clean starter farm + crop cycle so new growers can begin immediately
  await createFarmWithCycle(
    cred.user.uid,
    {
      name: fields.parish
        ? `${fields.parish} Home Farm`
        : `${fields.country || "Saint Lucia"} Starter Farm`,
      country: fields.country || "Saint Lucia",
      areaAcres: Number(fields.farmSizeAcres || 2),
      unit: "XCD",
    },
    {
      cropName: "Dasheen & Sweet Pepper",
      variety: "Demo · Dennery A-01",
      plotSize: Number(fields.farmSizeAcres || 2),
      startDate: "2026-01-12",
      status: "active",
      replantingReservePct: 25,
      unit: "XCD",
      tasks: [],
    },
    DEMO_ENTRIES
  );

  return { user: cred.user, profile };
}

export async function signInWithEmail(email, password) {
  if (!auth) throw new Error("Firebase is not configured yet.");
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  await ensureUserProfile(cred.user);
  return cred.user;
}

export async function signInWithGoogle() {
  if (!auth || !db) throw new Error("Firebase is not configured yet.");
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  const cred = await signInWithPopup(auth, provider);
  await ensureUserProfile(cred.user);
  return cred.user;
}

export async function signOutUser() {
  if (!auth) return;
  await signOut(auth);
}

export async function updateUserProfile(uid, updates) {
  if (!db) throw new Error("Firestore is not available.");
  const allowed = {};
  for (const key of [
    "name",
    "phone",
    "country",
    "parish",
    "role",
    "buyerType",
    "farmSizeAcres",
    "academyProgress",
    "language",
    "accessibility",
    "visionFirstEnabled",
  ]) {
    if (key in updates) {
      if (key === "role") {
        const candidate = String(updates.role || "").trim();
        if (SELF_ASSIGNABLE_CLIENT_ROLES.has(candidate)) {
          allowed.role = candidate;
        } else if (candidate) {
          allowed.requestedRole = candidate;
        }
      } else {
        allowed[key] = updates[key];
      }
    }
  }
  await updateDoc(doc(db, "users", uid), allowed);
}

export function subscribeUserProfile(uid, onData, onError) {
  return onSnapshot(
    doc(db, "users", uid),
    (snap) => {
      onData(snap.exists() ? { id: snap.id, ...snap.data() } : null);
    },
    onError
  );
}

export function subscribeEncyclopedia(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    collection(db, "encyclopedia"),
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    onError
  );
}

/**
 * Fetch all existing document IDs in `encyclopedia` collection so the Bulk Knowledge Seeder
 * accurately detects Created vs Updated vs Skipped entries and never duplicates records.
 */
export async function getExistingEncyclopediaIds() {
  if (!db) return new Set();
  const snap = await getDocs(collection(db, "encyclopedia"));
  return new Set(snap.docs.map((d) => d.id));
}

/**
 * Idempotently upsert a structured Caribbean agricultural profile at `encyclopedia/{entryId}`.
 * Uses deterministic document ID with `{ merge: true }` so repeated runs never create duplicates.
 */
export async function upsertEncyclopediaSeedRecord(entryId, record, seededBy = null) {
  if (!db) {
    throw new Error("Cloud Firestore is not initialized.");
  }
  const cleanId = String(entryId || record?.id || "").trim();
  if (!cleanId) {
    throw new Error("Missing deterministic entryId for encyclopedia record.");
  }
  const ref = doc(db, "encyclopedia", cleanId);
  const payload = {
    ...record,
    id: cleanId,
    commonName: String(record.commonName || record.name || cleanId),
    seededByUid: seededBy?.uid || null,
    seededByEmail: seededBy?.email || null,
    updatedAt: serverTimestamp(),
  };
  await setDoc(ref, payload, { merge: true });
  return cleanId;
}

/**
 * Upload a high-resolution field photo or PDF extension bulletin / research paper
 * to Firebase Storage under `encyclopediaMedia/{uid}/{folder}/`.
 */
export async function uploadContributionAsset(uid, file, folder = "photos") {
  if (!storage || !uid || !file) {
    throw new Error("Firebase Storage or file is unavailable.");
  }
  const safeFolder = folder === "bulletins" ? "bulletins" : "photos";
  const rawName = String(file.name || (safeFolder === "bulletins" ? "bulletin.pdf" : "field-photo.jpg"));
  const safeName = rawName.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 80);
  const path = `encyclopediaMedia/${uid}/${safeFolder}/${Date.now()}_${safeName}`;
  const fileRef = storageRef(storage, path);
  await uploadBytes(fileRef, file, {
    contentType: file.type || (safeFolder === "bulletins" ? "application/pdf" : "image/jpeg"),
  });
  const url = await getDownloadURL(fileRef);
  return {
    url,
    path,
    fileName: rawName,
    sizeBytes: file.size || 0,
  };
}

/**
 * Create a contributor submission in `encyclopediaSubmissions/{subId}`.
 * Extension officers, scientists & students enter `pending_review`; ministry_admin / Knowledge Lead
 * can publish directly as `approved` (also publishing to `encyclopedia/{entryId}`).
 */
export async function createEncyclopediaSubmission(uid, payload) {
  if (!db) throw new Error("Cloud Firestore is not initialized.");
  const colRef = collection(db, "encyclopediaSubmissions");
  const slugBase = String(payload.title || "contribution")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  const subId = `sub-${slugBase || "guide"}-${Date.now().toString(36)}`;
  const docRef = doc(colRef, subId);
  const todayIso = new Date().toISOString().slice(0, 10);
  const record = {
    ...payload,
    id: subId,
    authorId: uid,
    entryType: payload.status === "approved" ? "verified_contribution" : "encyclopedia_submission",
    submittedAt: todayIso,
    publishedDate: payload.status === "approved" ? todayIso : null,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  await setDoc(docRef, record, { merge: true });

  if (payload.status === "approved") {
    await upsertEncyclopediaSeedRecord(
      subId,
      {
        ...record,
        commonName: record.title,
        entryType: "verified_contribution",
      },
      { uid, email: payload.authorEmail || null }
    );
  }
  return { id: subId, ...record };
}

export function subscribeEncyclopediaSubmissions(onData, onError) {
  if (!db) return () => {};
  return onSnapshot(
    collection(db, "encyclopediaSubmissions"),
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    onError
  );
}

/**
 * One-click approval by Ministry Admin / Knowledge Lead ("Fordy"):
 * Marks `encyclopediaSubmissions/{subId}` as `approved` AND publishes to `encyclopedia/{subId}`.
 */
export async function approveAndPublishSubmission(subId, submission, reviewer) {
  if (!db) throw new Error("Cloud Firestore is not initialized.");
  const todayIso = new Date().toISOString().slice(0, 10);
  const verifierLabel =
    reviewer?.displayName || reviewer?.email || 'Leandre "Fordy" Rufus · OECS Extension Lead';
  const approvedPayload = {
    ...submission,
    id: subId,
    commonName: submission.title || submission.commonName || subId,
    entryType: "verified_contribution",
    status: "approved",
    verifiedBy: verifierLabel,
    verifiedByUid: reviewer?.uid || null,
    publishedDate: todayIso,
    updatedAt: serverTimestamp(),
  };
  await setDoc(doc(db, "encyclopediaSubmissions", subId), approvedPayload, { merge: true });
  await setDoc(doc(db, "encyclopedia", subId), approvedPayload, { merge: true });
  return approvedPayload;
}

export async function rejectEncyclopediaSubmission(subId, reviewNotes, reviewer) {
  if (!db) throw new Error("Cloud Firestore is not initialized.");
  await setDoc(
    doc(db, "encyclopediaSubmissions", subId),
    {
      status: "needs_revision",
      reviewNotes: String(reviewNotes || "Please revise and resubmit with additional field evidence."),
      reviewedByUid: reviewer?.uid || null,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export function subscribeFarms(uid, onData, onError) {
  const q = query(collection(db, "farms"), where("ownerId", "==", uid));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          const at = a.createdAt?.toMillis?.() || 0;
          const bt = b.createdAt?.toMillis?.() || 0;
          return at - bt;
        });
      onData(items);
    },
    onError
  );
}

export function subscribeCropCycles(farmId, onData, onError) {
  const q = query(
    collection(db, "farms", farmId, "cropCycles"),
    orderBy("startDate", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    onError
  );
}

export function subscribeLedgerEntries(farmId, cycleId, onData, onError) {
  const q = query(
    collection(db, "farms", farmId, "cropCycles", cycleId, "ledgerEntries"),
    orderBy("date", "asc")
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    onError
  );
}

export function subscribeConsultations(farmId, onData, onError) {
  const q = query(
    collection(db, "farms", farmId, "aiConsultations"),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    onError
  );
}

export function subscribeTeleConsultations(farmId, onData, onError) {
  const q = query(
    collection(db, "farms", farmId, "teleConsultations"),
    orderBy("updatedAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    onError
  );
}

export async function saveTeleConsultation(farmId, consultId, payload) {
  const ref = consultId
    ? doc(db, "farms", farmId, "teleConsultations", consultId)
    : doc(collection(db, "farms", farmId, "teleConsultations"));
  await setDoc(
    ref,
    {
      ...payload,
      status: payload.status || "monitoring",
      updatedAt: serverTimestamp(),
      ...(consultId ? {} : { createdAt: serverTimestamp() }),
    },
    { merge: true }
  );
  return ref.id;
}

export async function updateTeleConsultation(farmId, consultId, updates) {
  const ref = doc(db, "farms", farmId, "teleConsultations", consultId);
  await updateDoc(ref, {
    ...updates,
    updatedAt: serverTimestamp(),
  });
}

export function subscribeMonthlyTeleUsage(uid, monthKey, onData, onError) {
  const ref = doc(db, "users", uid, "usage", monthKey);
  return onSnapshot(
    ref,
    (snap) => {
      onData(snap.exists() ? { id: snap.id, ...snap.data() } : { month: monthKey, teleConsultCount: 0, activeCaseIds: [] });
    },
    onError
  );
}

export async function createFarmWithCycle(uid, farmData, cycleData, initialEntries = []) {
  const farmRef = await addDoc(collection(db, "farms"), {
    ownerId: uid,
    name: farmData.name,
    country: farmData.country,
    areaAcres: Number(farmData.areaAcres || cycleData.plotSize || 1),
    unit: farmData.unit || "XCD",
    createdAt: serverTimestamp(),
  });

  const cycleId = await createCropCycle(farmRef.id, cycleData, initialEntries);
  return { farmId: farmRef.id, cycleId };
}

export async function createCropCycle(farmId, cycleData, initialEntries = []) {
  const cycleRef = await addDoc(collection(db, "farms", farmId, "cropCycles"), {
    cropName: cycleData.cropName,
    variety: cycleData.variety || "",
    plotSize: Number(cycleData.plotSize || 1),
    startDate: cycleData.startDate || new Date().toISOString().slice(0, 10),
    status: cycleData.status || "active",
    replantingReservePct: Number(cycleData.replantingReservePct ?? 25),
    unit: cycleData.unit || "XCD",
    cycleName: cycleData.cycleName || cycleData.cropName,
    tasks: Array.isArray(cycleData.tasks) ? cycleData.tasks : [],
    createdAt: serverTimestamp(),
  });

  if (initialEntries.length > 0) {
    const batch = writeBatch(db);
    const entriesCol = collection(
      db,
      "farms",
      farmId,
      "cropCycles",
      cycleRef.id,
      "ledgerEntries"
    );
    for (const entry of initialEntries) {
      batch.set(doc(entriesCol), {
        ...entry,
        voidedAt: entry.voidedAt || null,
        createdAt: serverTimestamp(),
      });
    }
    await batch.commit();
  }

  return cycleRef.id;
}

export async function updateFarmLocation(farmId, location) {
  const ref = doc(db, "farms", farmId);
  await updateDoc(ref, {
    location: {
      lat: Number(location.lat),
      lng: Number(location.lng),
      label: String(location.label || ""),
      elevationM: location.elevationM ?? null,
      updatedAt: new Date().toISOString(),
    },
  });
}

export async function addLedgerEntry(farmId, cycleId, entry) {
  const ref = collection(
    db,
    "farms",
    farmId,
    "cropCycles",
    cycleId,
    "ledgerEntries"
  );
  const docRef = await addDoc(ref, {
    ...entry,
    voidedAt: null,
    createdAt: serverTimestamp(),
  });
  return docRef.id;
}

export async function voidLedgerEntry(farmId, cycleId, entryId) {
  const ref = doc(
    db,
    "farms",
    farmId,
    "cropCycles",
    cycleId,
    "ledgerEntries",
    entryId
  );
  await updateDoc(ref, {
    voidedAt: new Date().toISOString(),
  });
}

export async function updateCycleFields(farmId, cycleId, fields) {
  const ref = doc(db, "farms", farmId, "cropCycles", cycleId);
  await updateDoc(ref, fields);
}

export async function rolloverCropCycle(
  farmId,
  currentCycleId,
  newCycleData,
  openingEntries
) {
  const batch = writeBatch(db);
  const currentRef = doc(db, "farms", farmId, "cropCycles", currentCycleId);
  batch.update(currentRef, {
    status: "closed",
    closedAt: serverTimestamp(),
  });

  const newCycleRef = doc(collection(db, "farms", farmId, "cropCycles"));
  batch.set(newCycleRef, {
    ...newCycleData,
    status: "active",
    tasks: [],
    createdAt: serverTimestamp(),
  });

  const entriesCol = collection(
    db,
    "farms",
    farmId,
    "cropCycles",
    newCycleRef.id,
    "ledgerEntries"
  );
  for (const entry of openingEntries) {
    batch.set(doc(entriesCol), {
      ...entry,
      createdAt: serverTimestamp(),
    });
  }

  await batch.commit();
  return newCycleRef.id;
}

export async function clearFarmConsultations(farmId, consultationIds = []) {
  const batch = writeBatch(db);
  for (const chatId of consultationIds) {
    batch.delete(doc(db, "farms", farmId, "aiConsultations", chatId));
  }
  await batch.commit();
}

export async function migrateLegacyLocalData(uid, legacyDb) {
  if (!db) throw new Error("Firestore is not available.");
  const transformed = transformLegacyDataForFirestore(legacyDb, uid);
  let migratedFarms = 0;
  let migratedEntries = 0;

  for (const item of transformed.farms) {
    const { farmId } = await createFarmWithCycle(
      uid,
      item.farmDoc,
      item.cycleDoc,
      item.ledgerEntries
    );
    migratedFarms += 1;
    migratedEntries += item.ledgerEntries.length;

    for (const chat of item.consultations) {
      await addDoc(collection(db, "farms", farmId, "aiConsultations"), {
        ...chat,
        createdAt: serverTimestamp(),
      });
    }
  }

  if (Object.keys(transformed.academyProgress).length > 0) {
    await updateUserProfile(uid, {
      academyProgress: transformed.academyProgress,
    });
  }

  try {
    localStorage.setItem(`${LEGACY_STORAGE_KEY}:migrated`, new Date().toISOString());
  } catch {
    // ignore storage errors
  }

  return { migratedFarms, migratedEntries };
}

// ============================================================
// CARIBBEAN AGRI-MARKETPLACE · FIRESTORE & FIREBASE STORAGE
// ============================================================

export async function uploadMarketplacePhoto(uid, blob, filename = "produce.jpg") {
  if (!storage || !uid || !blob) {
    throw new Error("Firebase Storage is unavailable.");
  }
  const safeName = String(filename || "produce.jpg")
    .replace(/[^a-zA-Z0-9._-]/g, "_")
    .slice(0, 48);
  const path = `marketplace/${uid}/${Date.now()}-${safeName}`;
  const fileRef = storageRef(storage, path);
  await uploadBytes(fileRef, blob, {
    contentType: blob.type || "image/jpeg",
    cacheControl: "public,max-age=86400",
  });
  return getDownloadURL(fileRef);
}

export function subscribeMarketplaceListings(onData, onError) {
  if (!db) return () => {};
  const q = query(
    collection(db, "marketplaceListings"),
    orderBy("createdAt", "desc")
  );
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => {
        const data = d.data() || {};
        return {
          id: d.id,
          ...data,
          createdAt:
            typeof data.createdAt?.toDate === "function"
              ? data.createdAt.toDate().toISOString()
              : data.createdAt || new Date().toISOString(),
          source: "firestore",
        };
      });
      onData(items);
    },
    (err) => {
      if (typeof onError === "function") onError(err);
    }
  );
}

export async function createMarketplaceListing(uid, listingData) {
  if (!db || !uid) throw new Error("Sign in to publish to the live Agri-Marketplace.");
  const title = String(listingData.title || listingData.productName || "").trim();
  const sellerName = String(listingData.sellerName || listingData.farmName || "Caribbean Farm").trim();
  const readyDate = String(
    listingData.readyDate || listingData.expectedReadyDate || new Date().toISOString().slice(0, 10)
  );
  const qtyAvailable = Math.max(
    0,
    Number(listingData.qtyAvailable ?? listingData.quantityAvailable ?? 0)
  );
  const qtyUnit = String(listingData.qtyUnit || listingData.unit || "lbs");
  const priceXCD = Math.max(0, Number(listingData.priceXCD || 0));
  const priceUSD = Number((priceXCD / 2.7).toFixed(2));
  const deliveryOptions =
    Array.isArray(listingData.deliveryOptions) && listingData.deliveryOptions.length
      ? listingData.deliveryOptions
      : [String(listingData.deliveryOption || "Farm Gate Pickup")];
  const imageUrls = Array.isArray(listingData.imageUrls)
    ? listingData.imageUrls.filter(Boolean)
    : listingData.photoUrl
      ? [listingData.photoUrl]
      : [];

  const payload = {
    sellerId: uid,
    farmId: listingData.farmId || null,
    sellerName,
    sellerType: String(listingData.sellerType || "Smallholder"),
    territory: String(listingData.territory || "Saint Lucia"),
    parish: String(listingData.parish || "").trim(),
    title,
    category: String(listingData.category || "Vegetables & Herbs"),
    variety: String(listingData.variety || "").trim(),
    status: ["ready_now", "projected", "reserved", "sold_out"].includes(listingData.status)
      ? listingData.status
      : "projected",
    readyDate,
    harvestWindow: String(listingData.harvestWindow || "").trim(),
    qtyAvailable,
    qtyUnit,
    moq: Math.max(1, Number(listingData.moq || 1)),
    priceXCD,
    priceUSD,
    priceType: String(listingData.priceType || "Fixed"),
    grade: String(listingData.grade || "Grade A / Retail Ready"),
    organicGap: Boolean(listingData.organicGap),
    coldChain: Boolean(listingData.coldChain),
    deliveryOptions,
    imageUrls,
    sku: String(listingData.sku || ""),
    barcode: String(listingData.barcode || ""),
    verified: Boolean(listingData.verified ?? true),
    contactPhone: String(listingData.contactPhone || "").trim(),
    contactEmail: String(listingData.contactEmail || "").trim(),
    notes: String(listingData.notes || "").trim(),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const ref = await addDoc(collection(db, "marketplaceListings"), payload);
  const nowIso = new Date().toISOString();
  return { id: ref.id, ...payload, createdAt: nowIso, updatedAt: nowIso, source: "firestore" };
}

export async function updateMarketplaceListing(listingId, patch) {
  if (!db || !listingId) return;
  const allowed = {};
  for (const k of ["status", "qtyAvailable", "priceXCD", "priceUSD", "readyDate", "notes"]) {
    if (k in patch) allowed[k] = patch[k];
  }
  allowed.updatedAt = serverTimestamp();
  await updateDoc(doc(db, "marketplaceListings", listingId), allowed);
}

export async function createMarketplaceOrder(uid, orderData) {
  if (!db || !uid) throw new Error("Sign in to submit live orders.");
  const payload = {
    listingId: String(orderData.listingId || ""),
    sellerId: String(orderData.sellerId || ""),
    sellerName: String(orderData.sellerName || ""),
    sellerPhone: String(orderData.sellerPhone || ""),
    buyerId: uid,
    buyerName: String(orderData.buyerName || "Caribbean Buyer"),
    buyerType: String(orderData.buyerType || "Supermarket / Retail"),
    deliveryAddress: String(orderData.deliveryAddress || ""),
    preferredDate: String(orderData.preferredDate || ""),
    recurringWeekly: Boolean(orderData.recurringWeekly),
    items: Array.isArray(orderData.items) ? orderData.items : [],
    totalXCD: Number(orderData.totalXCD || 0),
    totalUSD: Number(orderData.totalUSD || 0),
    counterOfferPriceXCD: null,
    counterOfferNote: "",
    status: "inquiry",
    fulfillmentType: orderData.fulfillmentType === "pickup" ? "pickup" : "delivery",
    paymentStatus: "unpaid",
    paymentProvider: null,
    messages: Array.isArray(orderData.messages) ? orderData.messages : [],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  const ref = await addDoc(collection(db, "marketplaceOrders"), payload);
  const nowIso = new Date().toISOString();
  return { id: ref.id, ...payload, createdAt: nowIso, updatedAt: nowIso, source: "firestore" };
}

export function subscribeUserMarketplaceOrders(uid, onData, onError) {
  if (!db || !uid) return () => {};
  const map = new Map();
  const emit = () => {
    const arr = Array.from(map.values()).sort((a, b) =>
      String(b.updatedAt || b.createdAt || "").localeCompare(
        String(a.updatedAt || a.createdAt || "")
      )
    );
    onData(arr);
  };
  const parseSnap = (snap) => {
    snap.docs.forEach((d) => {
      const data = d.data() || {};
      map.set(d.id, {
        id: d.id,
        ...data,
        createdAt:
          typeof data.createdAt?.toDate === "function"
            ? data.createdAt.toDate().toISOString()
            : data.createdAt || new Date().toISOString(),
        updatedAt:
          typeof data.updatedAt?.toDate === "function"
            ? data.updatedAt.toDate().toISOString()
            : data.updatedAt || new Date().toISOString(),
        source: "firestore",
      });
    });
    emit();
  };

  const unsubBuyer = onSnapshot(
    query(collection(db, "marketplaceOrders"), where("buyerId", "==", uid)),
    parseSnap,
    (err) => {
      if (typeof onError === "function") onError(err);
    }
  );
  const unsubSeller = onSnapshot(
    query(collection(db, "marketplaceOrders"), where("sellerId", "==", uid)),
    parseSnap,
    (err) => {
      if (typeof onError === "function") onError(err);
    }
  );
  return () => {
    unsubBuyer();
    unsubSeller();
  };
}

export async function updateMarketplaceOrder(orderId, patch) {
  if (!db || !orderId) return;
  const allowed = {};
  for (const k of [
    "status",
    "counterOfferPriceXCD",
    "counterOfferNote",
    "messages",
    "totalXCD",
    "totalUSD",
  ]) {
    if (k in patch) allowed[k] = patch[k];
  }
  allowed.updatedAt = serverTimestamp();
  await updateDoc(doc(db, "marketplaceOrders", orderId), allowed);
}

export async function acceptOrderAndDecrementStock(orderId, listingId, qtyToDecrement, nextMessages) {
  if (!db || !orderId || !listingId) return null;
  const orderRef = doc(db, "marketplaceOrders", orderId);
  const listingRef = doc(db, "marketplaceListings", listingId);
  return runTransaction(db, async (tx) => {
    const listingSnap = await tx.get(listingRef);
    let nextQty = 0;
    let nextListingStatus = "ready_now";
    if (listingSnap.exists()) {
      const lData = listingSnap.data();
      const curQty = Number(lData.qtyAvailable ?? lData.quantityAvailable ?? 0);
      nextQty = Math.max(0, Number((curQty - Number(qtyToDecrement || 0)).toFixed(2)));
      nextListingStatus = nextQty <= 0 ? "sold_out" : lData.status || "ready_now";
      tx.update(listingRef, {
        qtyAvailable: nextQty,
        status: nextListingStatus,
        updatedAt: serverTimestamp(),
      });
    }
    const orderPatch = {
      status: "confirmed",
      updatedAt: serverTimestamp(),
    };
    if (Array.isArray(nextMessages)) orderPatch.messages = nextMessages;
    tx.update(orderRef, orderPatch);
    return { nextQty, nextListingStatus };
  });
}

// ============================================================
// SUPERMARKET AGRICULTURAL PRODUCT CATALOG (FIRESTORE)
// ============================================================

export function subscribeSupermarketCatalog(onData, onError) {
  if (!db) return () => {};
  const q = query(collection(db, "supermarketCatalog"), orderBy("name", "asc"));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs.map((d) => {
        const data = d.data() || {};
        return {
          id: d.id,
          ...data,
          updatedAt:
            typeof data.updatedAt?.toDate === "function"
              ? data.updatedAt.toDate().toISOString()
              : data.updatedAt || new Date().toISOString(),
          source: "firestore",
        };
      });
      onData(items);
    },
    (err) => {
      if (typeof onError === "function") onError(err);
    }
  );
}

export async function upsertSupermarketProduct(uid, productData) {
  if (!db || !uid || !productData?.id) return null;
  const ref = doc(db, "supermarketCatalog", String(productData.id));
  const payload = {
    name: String(productData.name || "").trim(),
    localNames: Array.isArray(productData.localNames) ? productData.localNames : [],
    variety: String(productData.variety || "").trim(),
    category: String(productData.category || "Vegetables & Herbs"),
    defaultUnit: String(productData.defaultUnit || "lbs"),
    wholesaleBenchmarkXCD: Number(productData.wholesaleBenchmarkXCD || 0),
    wholesaleBenchmarkUSD: Number(productData.wholesaleBenchmarkUSD || 0),
    retailBenchmarkXCD: Number(productData.retailBenchmarkXCD || 0),
    photoUrl: String(productData.photoUrl || ""),
    supermarketBuyers: Array.isArray(productData.supermarketBuyers)
      ? productData.supermarketBuyers
      : [],
    sourceUrls: Array.isArray(productData.sourceUrls) ? productData.sourceUrls : [],
    territories: Array.isArray(productData.territories) ? productData.territories : ["Saint Lucia"],
    buyerSpecs: String(productData.buyerSpecs || ""),
    seasonality: String(productData.seasonality || "Year-round"),
    importSubstitutionNote: String(productData.importSubstitutionNote || ""),
    aiDiscovered: Boolean(productData.aiDiscovered),
    discoveredByUid: uid,
    updatedAt: serverTimestamp(),
  };
  await setDoc(ref, payload, { merge: true });
  return { id: String(productData.id), ...payload, updatedAt: new Date().toISOString(), source: "firestore" };
}

