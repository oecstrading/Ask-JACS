import * as admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp();
}

export { askFordy, askFordy as askJacs } from "./askFordy";
export {
  createCheckoutSession,
  paymentWebhook,
  redeemVoucher,
} from "./monetization";
export { discoverSupermarketProducts } from "./supermarketCatalog";
export { verifyWorkspaceAccess, manageUserRoleAccess } from "./workspaceAuth";
export { iotIngestTelemetry, iotPollCommands } from "./iotAutomation";
export { ingestMarketPriceFeed } from "./marketPriceFeed";


