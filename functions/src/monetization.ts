import * as crypto from "node:crypto";
import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import { requireAuth, sendError, HttpError } from "./auth";
import { enforceBackendEnvironmentIsolation } from "./environmentIsolation";
import type { CreateCheckoutRequestBody, VoucherDoc } from "./types";

const PRICING = {
  XCD: { monthly: 40.0, annual: 400.0 },
  USD: { monthly: 15.0, annual: 150.0 },
} as const;

/**
 * Normalizes a sponsorship voucher code (uppercase, trimmed, alphanumeric/dash).
 */
export function normalizeVoucherCode(raw: string): string {
  return raw.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
}

/**
 * Verifies a Stripe webhook signature header (t=...,v1=...) using HMAC-SHA256.
 */
export function verifyStripeSignature(
  rawBody: Buffer,
  signatureHeader: string,
  webhookSecret: string
): boolean {
  if (!signatureHeader || !webhookSecret) return false;
  const parts = Object.fromEntries(
    signatureHeader.split(",").map((kv) => {
      const idx = kv.indexOf("=");
      return idx > 0 ? [kv.slice(0, idx).trim(), kv.slice(idx + 1).trim()] : ["", ""];
    })
  );
  const timestamp = parts.t;
  const signature = parts.v1;
  if (!timestamp || !signature) return false;

  const signedPayload = `${timestamp}.${rawBody.toString("utf8")}`;
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(signedPayload, "utf8")
    .digest("hex");

  const sigBuf = Buffer.from(signature, "hex");
  const expBuf = Buffer.from(expected, "hex");
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}

/**
 * Verifies a WiPay Caribbean webhook hash: md5(transaction_id + total + api_key).
 */
export function verifyWiPayHash(
  transactionId: string,
  total: string | number,
  providedHash: string,
  apiKey: string
): boolean {
  if (!transactionId || !providedHash || !apiKey) return false;
  const expected = crypto
    .createHash("md5")
    .update(`${transactionId}${total}${apiKey}`)
    .digest("hex");
  return expected.toLowerCase() === providedHash.trim().toLowerCase();
}

/**
 * POST /createCheckoutSession
 * Creates a pending checkout session in Firestore and prepares a structured
 * WiPay Caribbean (XCD/USD) or Stripe Checkout integration payload.
 */
export const createCheckoutSession = onRequest(
  {
    region: "us-central1",
    cors: true,
    timeoutSeconds: 30,
    memory: "256MiB",
  },
  async (req, res) => {
    try {
      if (!enforceBackendEnvironmentIsolation(req, res)) {
        return;
      }
      if (req.method !== "POST") {
        throw new HttpError(
          405,
          "method_not_allowed",
          "Use POST for /createCheckoutSession."
        );
      }

      const authUser = await requireAuth(req);
      const body = (req.body || {}) as CreateCheckoutRequestBody;
      const provider = body.provider;
      if (provider !== "wipay" && provider !== "stripe") {
        throw new HttpError(
          400,
          "invalid_provider",
          'Provider must be "wipay" (Caribbean XCD/USD) or "stripe" (USD).'
        );
      }

      const billingCycle = body.billingCycle === "annual" ? "annual" : "monthly";
      const currency: "XCD" | "USD" =
        provider === "stripe"
          ? "USD"
          : body.currency === "USD"
            ? "USD"
            : "XCD";
      const amount = PRICING[currency][billingCycle];
      const baseUrl =
        process.env.APP_BASE_URL ||
        (req.headers.origin as string) ||
        "https://askfordy.web.app";
      const successUrl =
        body.successUrl || `${baseUrl}/?checkout=success&provider=${provider}`;
      const cancelUrl =
        body.cancelUrl || `${baseUrl}/?checkout=cancelled&provider=${provider}`;

      const db = admin.firestore();
      const sessionRef = db.collection("checkoutSessions").doc();
      const orderId = `AF-${sessionRef.id.slice(0, 10).toUpperCase()}`;

      await sessionRef.set({
        sessionId: sessionRef.id,
        orderId,
        userId: authUser.uid,
        email: authUser.email || "",
        provider,
        plan: "pro",
        billingCycle,
        currency,
        amount,
        status: "pending",
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      if (provider === "wipay") {
        const accountNumber = process.env.WIPAY_ACCOUNT_NUMBER || "";
        const apiKey = process.env.WIPAY_API_KEY || "";
        const environment =
          process.env.WIPAY_ENVIRONMENT === "live" ? "live" : "sandbox";
        const countryCode = process.env.WIPAY_COUNTRY_CODE || "LC";
        const webhookUrl = `${baseUrl}/paymentWebhook?provider=wipay`;

        // When WIPAY_ACCOUNT_NUMBER and WIPAY_API_KEY are configured, invoke
        // WiPay's /payments/v1/checkout endpoint to obtain a hosted payment URL.
        if (accountNumber && apiKey) {
          const form = new URLSearchParams({
            account_number: accountNumber,
            avs: "0",
            country_code: countryCode,
            currency,
            data: JSON.stringify({
              userId: authUser.uid,
              sessionId: sessionRef.id,
              billingCycle,
            }),
            environment,
            fee_structure: "customer_pay",
            method: "credit_card",
            order_id: orderId,
            origin: "AskFordy",
            response_url: webhookUrl,
            total: amount.toFixed(2),
          });

          const wipayEndpoint =
            countryCode === "TT"
              ? "https://tt.wipayfinancial.com/payments/v1/checkout"
              : "https://jm.wipayfinancial.com/payments/v1/checkout";

          const wipayRes = await fetch(wipayEndpoint, {
            method: "POST",
            headers: {
              Accept: "application/json",
              "Content-Type": "application/x-www-form-urlencoded",
            },
            body: form.toString(),
          });

          const wipayData = (await wipayRes.json()) as {
            url?: string;
            message?: string;
          };

          if (wipayRes.ok && wipayData.url) {
            await sessionRef.update({ checkoutUrl: wipayData.url });
            res.status(200).json({
              sessionId: sessionRef.id,
              orderId,
              provider: "wipay",
              mode: environment,
              currency,
              amount,
              billingCycle,
              checkoutUrl: wipayData.url,
            });
            return;
          }
        }

        // Structured placeholder response until WiPay merchant credentials are configured
        res.status(200).json({
          sessionId: sessionRef.id,
          orderId,
          provider: "wipay",
          mode: "placeholder",
          configured: false,
          currency,
          amount,
          billingCycle,
          checkoutUrl: null,
          nextStep:
            "Configure WIPAY_ACCOUNT_NUMBER and WIPAY_API_KEY in Firebase Functions secrets to activate live WiPay Caribbean (XCD/USD) checkout.",
          returnUrls: { successUrl, cancelUrl },
        });
        return;
      }

      // Stripe Checkout flow
      const stripeKey = process.env.STRIPE_SECRET_KEY || "";
      const stripePriceId =
        billingCycle === "annual"
          ? process.env.STRIPE_PRO_ANNUAL_PRICE_ID
          : process.env.STRIPE_PRO_MONTHLY_PRICE_ID;

      if (stripeKey) {
        const params = new URLSearchParams({
          mode: "subscription",
          success_url: successUrl,
          cancel_url: cancelUrl,
          client_reference_id: authUser.uid,
          "metadata[userId]": authUser.uid,
          "metadata[sessionId]": sessionRef.id,
          "metadata[billingCycle]": billingCycle,
          "metadata[plan]": "pro",
        });

        if (authUser.email) {
          params.set("customer_email", authUser.email);
        }

        if (stripePriceId) {
          params.set("line_items[0][price]", stripePriceId);
          params.set("line_items[0][quantity]", "1");
        } else {
          params.set("line_items[0][price_data][currency]", "usd");
          params.set(
            "line_items[0][price_data][product_data][name]",
            `AskFordy Pro Farmer (${billingCycle})`
          );
          params.set(
            "line_items[0][price_data][unit_amount]",
            String(Math.round(amount * 100))
          );
          params.set(
            "line_items[0][price_data][recurring][interval]",
            billingCycle === "annual" ? "year" : "month"
          );
          params.set("line_items[0][quantity]", "1");
        }

        const stripeRes = await fetch("https://api.stripe.com/v1/checkout/sessions", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${stripeKey}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: params.toString(),
        });

        const stripeData = (await stripeRes.json()) as {
          id?: string;
          url?: string;
          error?: { message?: string };
        };

        if (stripeRes.ok && stripeData.url) {
          await sessionRef.update({
            externalSessionId: stripeData.id || null,
            checkoutUrl: stripeData.url,
          });
          res.status(200).json({
            sessionId: sessionRef.id,
            externalSessionId: stripeData.id,
            orderId,
            provider: "stripe",
            mode: "live",
            currency: "USD",
            amount,
            billingCycle,
            checkoutUrl: stripeData.url,
          });
          return;
        }
      }

      // Structured placeholder response until Stripe credentials are configured
      res.status(200).json({
        sessionId: sessionRef.id,
        orderId,
        provider: "stripe",
        mode: "placeholder",
        configured: false,
        currency: "USD",
        amount,
        billingCycle,
        checkoutUrl: null,
        nextStep:
          "Configure STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET in Firebase Functions secrets to activate live Stripe Checkout.",
        returnUrls: { successUrl, cancelUrl },
      });
    } catch (err) {
      sendError(res, err);
    }
  }
);

/**
 * POST /paymentWebhook
 * Handles WiPay Caribbean and Stripe payment confirmation webhooks and updates
 * users/{userId}.subscription atomically with idempotency tracking.
 */
export const paymentWebhook = onRequest(
  {
    region: "us-central1",
    cors: false,
    timeoutSeconds: 30,
    memory: "256MiB",
  },
  async (req, res) => {
    try {
      if (!enforceBackendEnvironmentIsolation(req, res)) {
        return;
      }
      if (req.method !== "POST") {
        throw new HttpError(405, "method_not_allowed", "Use POST for /paymentWebhook.");
      }

      const db = admin.firestore();
      const stripeSig = req.headers["stripe-signature"] as string | undefined;
      const providerParam = String(req.query.provider || "").toLowerCase();

      // 1) Stripe Webhook Branch
      if (stripeSig || providerParam === "stripe") {
        const secret = process.env.STRIPE_WEBHOOK_SECRET || "";
        if (!secret) {
          throw new HttpError(
            503,
            "webhook_unconfigured",
            "STRIPE_WEBHOOK_SECRET is not configured."
          );
        }

        const rawBody = req.rawBody || Buffer.from(JSON.stringify(req.body || {}));
        if (!verifyStripeSignature(rawBody, stripeSig || "", secret)) {
          throw new HttpError(400, "invalid_signature", "Invalid Stripe webhook signature.");
        }

        const event = req.body as {
          id?: string;
          type?: string;
          data?: {
            object?: {
              client_reference_id?: string;
              metadata?: { userId?: string; sessionId?: string; billingCycle?: string };
            };
          };
        };

        const eventId = `stripe_${event.id || crypto.randomUUID()}`;
        const eventRef = db.collection("paymentEvents").doc(eventId);
        if ((await eventRef.get()).exists) {
          res.status(200).json({ received: true, duplicate: true });
          return;
        }

        const obj = event.data?.object;
        const userId = obj?.metadata?.userId || obj?.client_reference_id;
        const billingCycle = obj?.metadata?.billingCycle === "annual" ? "annual" : "monthly";

        if (
          userId &&
          (event.type === "checkout.session.completed" || event.type === "invoice.paid")
        ) {
          const durationDays = billingCycle === "annual" ? 366 : 31;
          const expiresAt = admin.firestore.Timestamp.fromDate(
            new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000)
          );

          await db.collection("users").doc(userId).set(
            {
              subscription: {
                plan: "pro",
                status: "active",
                provider: "stripe",
                expiresAt,
                updatedAt: admin.firestore.FieldValue.serverTimestamp(),
              },
            },
            { merge: true }
          );

          if (obj?.metadata?.sessionId) {
            await db
              .collection("checkoutSessions")
              .doc(obj.metadata.sessionId)
              .set({ status: "completed" }, { merge: true });
          }
        } else if (userId && event.type === "invoice.payment_failed") {
          await db.collection("users").doc(userId).set(
            {
              subscription: {
                plan: "pro",
                status: "past_due",
                provider: "stripe",
                updatedAt: admin.firestore.FieldValue.serverTimestamp(),
              },
            },
            { merge: true }
          );
        }

        await eventRef.set({
          provider: "stripe",
          eventType: event.type || "unknown",
          userId: userId || null,
          processedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        res.status(200).json({ received: true, provider: "stripe" });
        return;
      }

      // 2) WiPay Caribbean Webhook Branch
      const wipayKey = process.env.WIPAY_API_KEY || "";
      if (!wipayKey) {
        throw new HttpError(
          503,
          "webhook_unconfigured",
          "WIPAY_API_KEY is not configured."
        );
      }

      const payload = (req.body || {}) as {
        status?: string;
        transaction_id?: string;
        total?: string | number;
        hash?: string;
        order_id?: string;
        data?: string | { userId?: string; sessionId?: string; billingCycle?: string };
      };

      if (
        !verifyWiPayHash(
          payload.transaction_id || "",
          payload.total || "",
          payload.hash || "",
          wipayKey
        )
      ) {
        throw new HttpError(400, "invalid_hash", "Invalid WiPay callback hash.");
      }

      const eventId = `wipay_${payload.transaction_id}`;
      const eventRef = db.collection("paymentEvents").doc(eventId);
      if ((await eventRef.get()).exists) {
        res.status(200).json({ received: true, duplicate: true });
        return;
      }

      let meta: { userId?: string; sessionId?: string; billingCycle?: string } = {};
      if (typeof payload.data === "string") {
        try {
          meta = JSON.parse(payload.data);
        } catch {
          meta = {};
        }
      } else if (payload.data && typeof payload.data === "object") {
        meta = payload.data;
      }

      if (payload.status === "success" && meta.userId) {
        const durationDays = meta.billingCycle === "annual" ? 366 : 31;
        const expiresAt = admin.firestore.Timestamp.fromDate(
          new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000)
        );

        await db.collection("users").doc(meta.userId).set(
          {
            subscription: {
              plan: "pro",
              status: "active",
              provider: "wipay",
              expiresAt,
              updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            },
          },
          { merge: true }
        );

        if (meta.sessionId) {
          await db
            .collection("checkoutSessions")
            .doc(meta.sessionId)
            .set(
              { status: "completed", transactionId: payload.transaction_id },
              { merge: true }
            );
        }
      }

      await eventRef.set({
        provider: "wipay",
        status: payload.status || "unknown",
        userId: meta.userId || null,
        orderId: payload.order_id || null,
        processedAt: admin.firestore.FieldValue.serverTimestamp(),
      });

      res.status(200).json({ received: true, provider: "wipay" });
    } catch (err) {
      sendError(res, err);
    }
  }
);

/**
 * POST /redeemVoucher
 * Validates a Ministry / Cooperative sponsorship code stored in `vouchers/{code}`
 * and atomically upgrades the authenticated user's `subscription.plan` to "sponsored".
 */
export const redeemVoucher = onRequest(
  {
    region: "us-central1",
    cors: true,
    timeoutSeconds: 30,
    memory: "256MiB",
  },
  async (req, res) => {
    try {
      if (!enforceBackendEnvironmentIsolation(req, res)) {
        return;
      }
      if (req.method !== "POST") {
        throw new HttpError(405, "method_not_allowed", "Use POST for /redeemVoucher.");
      }

      const authUser = await requireAuth(req);
      const rawCode = typeof req.body?.code === "string" ? req.body.code : "";
      const code = normalizeVoucherCode(rawCode);

      if (!code || code.length < 4 || code.length > 48) {
        throw new HttpError(
          400,
          "invalid_voucher_format",
          "Enter a valid Ministry or Cooperative voucher code."
        );
      }

      const db = admin.firestore();
      const voucherRef = db.collection("vouchers").doc(code);
      const redemptionRef = voucherRef.collection("redemptions").doc(authUser.uid);
      const userRef = db.collection("users").doc(authUser.uid);

      const result = await db.runTransaction(async (tx) => {
        const [voucherSnap, redemptionSnap] = await Promise.all([
          tx.get(voucherRef),
          tx.get(redemptionRef),
        ]);

        if (!voucherSnap.exists) {
          throw new HttpError(
            404,
            "voucher_not_found",
            "Voucher code not recognized. Please verify the code with your Ministry of Agriculture or Cooperative."
          );
        }

        const voucher = voucherSnap.data() as VoucherDoc;

        if (!voucher.active) {
          throw new HttpError(
            400,
            "voucher_inactive",
            "This sponsorship voucher is no longer active."
          );
        }

        if (voucher.expiresAt && voucher.expiresAt.toMillis() <= Date.now()) {
          throw new HttpError(
            400,
            "voucher_expired",
            "This sponsorship voucher has expired."
          );
        }

        if (redemptionSnap.exists) {
          throw new HttpError(
            409,
            "voucher_already_redeemed",
            "You have already redeemed this sponsorship voucher."
          );
        }

        const usedCount = Number(voucher.usedCount || 0);
        const maxUses = Number(voucher.maxUses || 0);
        if (maxUses > 0 && usedCount >= maxUses) {
          throw new HttpError(
            409,
            "voucher_exhausted",
            "All seats for this sponsorship voucher have been claimed."
          );
        }

        const durationDays = Number(voucher.durationDays || 365);
        const computedExpiry = admin.firestore.Timestamp.fromDate(
          new Date(Date.now() + durationDays * 24 * 60 * 60 * 1000)
        );
        const expiresAt = voucher.expiresAt || computedExpiry;

        const subscription = {
          plan: "sponsored" as const,
          status: "active" as const,
          provider: "voucher" as const,
          voucherCode: code,
          sponsorName: voucher.sponsorName || "Ministry / Cooperative Sponsor",
          expiresAt,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        };

        tx.update(voucherRef, {
          usedCount: usedCount + 1,
        });

        tx.set(redemptionRef, {
          userId: authUser.uid,
          email: authUser.email || "",
          redeemedAt: admin.firestore.FieldValue.serverTimestamp(),
        });

        tx.set(userRef, { subscription }, { merge: true });

        return {
          code,
          sponsorName: subscription.sponsorName,
          territory: voucher.territory || null,
          expiresAt: expiresAt.toDate().toISOString(),
        };
      });

      res.status(200).json({
        success: true,
        plan: "sponsored",
        provider: "voucher",
        ...result,
      });
    } catch (err) {
      sendError(res, err);
    }
  }
);
