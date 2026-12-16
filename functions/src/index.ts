import * as admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp();
}

export { askFordy } from "./askFordy";
export {
  createCheckoutSession,
  paymentWebhook,
  redeemVoucher,
} from "./monetization";
export { discoverSupermarketProducts } from "./supermarketCatalog";

export { postFarmFinance, setFarmLenderConsent, readFarmFinance } from "./farmFinance";

export { saveFarmOperation, listFarmOperations } from "./farmOperations";

export { draftFarmAccounting, reviewFarmEvidence, listAssignedEvidence, readLenderPortfolio } from "./farmIntelligence";
