# AskFordy · Firebase & Gemini Production Setup Guide

**The OECS AI Institute · OECS Trading & Investment Company LLC**  
Knowledge lead: Leandre “Fordy” Rufus, former Chief Agricultural Extension Officer, Saint Lucia

This guide provides the exact commands and configuration steps to deploy **AskFordy** as a production Firebase SaaS application with Firebase Authentication, Cloud Firestore (offline persistence + strict security rules), Cloud Functions v2 (Gemini API, rate limiting, WiPay/Stripe hooks, and Ministry sponsorship vouchers), and Firebase Hosting.

---

## 1. Prerequisites

- **Node.js 22+** and **npm 10+** (`node -v`)
- **Firebase CLI** (`npm install -g firebase-tools`)
- A **Firebase project** on the **Blaze (Pay-as-you-go)** plan (required for Cloud Functions v2 + Secret Manager + outbound Gemini API calls)
- A **Google AI Studio / Gemini API key** ([aistudio.google.com/apikey](https://aistudio.google.com/apikey))

---

## 2. Connect Your Firebase Project

Sign in to Firebase and bind this repository to your Firebase project:

```bash
firebase login
firebase use --add
```

Or edit `.firebaserc` directly and replace `your-askfordy-firebase-project-id` with your actual Firebase Project ID:

```json
{
  "projects": {
    "default": "your-actual-project-id"
  }
}
```

---

## 3. Enable Firebase Authentication & Firestore

In the **Firebase Console**:

1. **Authentication → Sign-in method**:
   - Enable **Email/Password**.
   - Enable **Google** (set your support email and authorized domains, including your `.web.app` / custom domain).
2. **Firestore Database → Create database**:
   - Select **Production mode** and choose a nearby region (e.g., `nam5` / `us-east1`).
3. **Project Settings → General → Your apps → Add Web App (`</>`)**:
   - Copy the `firebaseConfig` object and paste it into [`public/js/firebase-config.js`](public/js/firebase-config.js):

```js
export const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_WEB_API_KEY",
  authDomain: "your-actual-project-id.firebaseapp.com",
  projectId: "your-actual-project-id",
  storageBucket: "your-actual-project-id.firebasestorage.app",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_FIREBASE_APP_ID",
};
```

> **Security note:** Never put `GEMINI_API_KEY`, `STRIPE_SECRET_KEY`, or `WIPAY_API_KEY` in `public/js/firebase-config.js`. All API secrets live strictly in Firebase Secret Manager on the server.

---

## 4. Deploy Firestore Security Rules & Indexes

Deploy the strict per-user `firestore.rules` and composite indexes in `firestore.indexes.json`:

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

What these rules enforce:
- `users/{userId}`: Only the signed-in owner can read/edit their profile. Clients **cannot** modify `subscription` or `aiUsage` (managed strictly by Cloud Functions via Admin SDK).
- `farms/{farmId}` and subcollections (`cropCycles`, `ledgerEntries`, `aiConsultations`): Only the farm owner (`ownerId == request.auth.uid`) can read and write.
- `vouchers/{code}` and `paymentEvents/{eventId}`: Completely blocked from client access; managed strictly by Cloud Functions.

---

## 5. Set the `GEMINI_API_KEY` Secret (Required)

Store your Gemini API key securely in Google Cloud Secret Manager via the Firebase CLI:

```bash
firebase functions:secrets:set GEMINI_API_KEY
```

Paste your Gemini API key when prompted. The `askFordy` Cloud Function reads it automatically via `defineSecret("GEMINI_API_KEY")`.

### Optional: Payment Gateway Environment Variables (WiPay Caribbean & Stripe)

When you are ready to move `/createCheckoutSession` and `/paymentWebhook` from placeholder mode to live payments, configure your gateway keys in `functions/.env.<your-project-id>` (or Firebase Secret Manager) before deploying functions:

```bash
# Example: functions/.env.<your-project-id> (gitignored)
APP_BASE_URL=https://your-actual-project-id.web.app
GEMINI_MODEL=gemini-2.5-flash

# WiPay Caribbean (XCD / USD)
WIPAY_ACCOUNT_NUMBER=your-wipay-account-number
WIPAY_API_KEY=your-wipay-api-key
WIPAY_ENVIRONMENT=live
WIPAY_COUNTRY_CODE=LC

# Stripe (USD)
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_MONTHLY_PRICE_ID=price_...
STRIPE_PRO_ANNUAL_PRICE_ID=price_...
```

Configure your payment provider webhook URLs to point to:
- **WiPay Caribbean callback**: `https://<your-domain>/paymentWebhook?provider=wipay`
- **Stripe webhook**: `https://<your-domain>/paymentWebhook?provider=stripe` (subscribe to `checkout.session.completed`, `invoice.paid`, and `invoice.payment_failed`)

---

## 6. Install Dependencies, Test, and Deploy Cloud Functions

Install Cloud Functions dependencies, run the TypeScript build and unit tests, and deploy all 4 Cloud Functions (`askFordy`, `createCheckoutSession`, `paymentWebhook`, `redeemVoucher`):

```bash
npm --prefix functions install
npm test
firebase deploy --only functions
```

---

## 7. Deploy Firebase Hosting

Deploy the frontend (`public/`) and Hosting rewrites (`/askFordy`, `/createCheckoutSession`, `/paymentWebhook`, `/redeemVoucher`):

```bash
firebase deploy --only hosting
```

Or deploy everything together in a single command:

```bash
firebase deploy
```

---

## 8. Create Ministry / Cooperative Sponsorship Vouchers

To sponsor growers at zero cost under the **Ministry / Co-op Sponsored** tier, create documents in the `vouchers` collection in Firestore Console (the document ID is the uppercase voucher code):

- **Collection**: `vouchers`
- **Document ID**: `SLU-MOA-2026`
- **Fields**:
  ```json
  {
    "active": true,
    "sponsorName": "Ministry of Agriculture, Saint Lucia",
    "territory": "Saint Lucia",
    "maxUses": 250,
    "usedCount": 0,
    "durationDays": 365,
    "expiresAt": null
  }
  ```

When a signed-in grower enters `SLU-MOA-2026` in the **Upgrade to AskFordy Pro** modal, `/redeemVoucher` atomically validates the voucher, prevents duplicate redemptions, increments `usedCount`, and upgrades `users/{userId}.subscription.plan` to `"sponsored"`.

---

## 9. Local Development with Firebase Emulators

To test Authentication, Firestore, Cloud Functions, and Hosting locally:

1. Copy `functions/.env.example` to `functions/.env` and add a development `GEMINI_API_KEY`.
2. Build functions and launch the Emulator Suite:

```bash
npm run build
firebase emulators:start
```

3. Open `http://localhost:5000/?emulator=1` in your browser (the `?emulator=1` query parameter automatically connects the web app to the local Auth and Firestore emulators).

---

## 10. Migrating Existing Browser-Only Users

Farmers who previously used the static browser pilot (`localStorage` key `askfordy-v1`) will automatically see a **Migrate Local Data** banner after signing in (also accessible from **Account Profile** and the **Farm Ledger**). Clicking **Migrate Local Data** imports all farms, crop cycles, ledger entries, field tasks, chat threads, and Field Academy progress directly into Cloud Firestore.
