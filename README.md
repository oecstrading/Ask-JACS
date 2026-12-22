# AskJACS · GFP-Grow, Finance Prosper Caribbean Farm Companion (SaaS)

Agricultural extension AI and seasonal farm accounting for OECS and CARICOM growers, built by **The OECS AI Institute · OECS Trading & Investment Company LLC**.  
Knowledge lead: **The OECS AI Institute**.

## Architecture

- **Frontend (`public/`)**: Responsive modular ES web app hosted on **Firebase Hosting**, preserving GFP-Grow, Finance Prosper & AskJACS's Caribbean botanical design aesthetic while adding:
  - **Firebase Authentication** (Email/Password, Google Sign-In, and Guest Preview mode) with full grower profiles (`users/{userId}`).
  - **Cloud Firestore** real-time sync (`onSnapshot`) with **IndexedDB offline persistence** (`enableIndexedDbPersistence`) for low-connectivity rural plots.
  - **One-click Legacy Migration** (`Migrate Local Data`) to move existing `askfordy-v1` `localStorage` records into Cloud Firestore without data loss.
  - **Monetization & Sponsorship UI**: *Upgrade to AskJACS Pro* modal with Free, Pro Farmer (WiPay Caribbean XCD/USD & Stripe USD), and Ministry/Co-op Sponsored voucher redemption.
- **Cloud Functions (`functions/src/`)**: TypeScript Firebase Functions v2:
  - `POST /askJacs` (with backwards-compatible `/askFordy` alias) — Server-side Gemini API extension agent grounded in The OECS AI Institute's OECS/CARICOM agronomy expertise, reading `GEMINI_API_KEY` from Firebase Secrets and enforcing daily quotas (3 free questions/day for `free` tier; unlimited for `pro` and `sponsored`).
  - `POST /createCheckoutSession` — Structured WiPay Caribbean (XCD/USD) and Stripe (USD) checkout session creator.
  - `POST /paymentWebhook` — Verified WiPay MD5 & Stripe HMAC-SHA256 webhook handler with idempotency tracking.
  - `POST /redeemVoucher` — Transactional Ministry/Cooperative sponsorship voucher validator (`vouchers/{code}`).
- **Security Rules (`firestore.rules`)**: Strict per-user isolation for profiles, farms, crop cycles, ledger entries, and consultations, with server-protected `subscription`, `aiUsage`, and `vouchers`.

## Quick Start & Deployment

See [`SETUP_GUIDE.md`](SETUP_GUIDE.md) for the complete Firebase CLI setup, `GEMINI_API_KEY` secret configuration, Firestore rules deployment, and Hosting/Functions rollout instructions.

## Running Tests

```bash
npm --prefix functions install
npm test
```
