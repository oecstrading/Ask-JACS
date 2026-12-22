import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import { defineSecret } from "firebase-functions/params";
import { GoogleGenAI } from "@google/genai";
import { requireAuth, sendError, HttpError } from "./auth";
import { enforceBackendEnvironmentIsolation } from "./environmentIsolation";
import {
  evaluateDailyQuota,
  evaluateMonthlyTeleConsultQuota,
  FREE_DAILY_LIMIT,
  FREE_MONTHLY_TELE_CONSULT_LIMIT,
  getCaribbeanMonthKey,
} from "./quota";
import { findTerritory } from "./territories";
import {
  buildFordySystemPrompt,
  buildDiagnosticResources,
  buildVisionDiagnosticPrompt,
  extractFieldPrescriptionPlan,
  extractVisionDiagnosisSummary,
} from "./fordyPrompt";
import type {
  AskFordyRequestBody,
  ChatTurn,
  FieldPrescriptionPlan,
  MonthlyTeleConsultUsageDoc,
  UserProfileDoc,
  VisionDiagnosisResult,
} from "./types";

export const geminiApiKey = defineSecret("GEMINI_API_KEY");

const DEFAULT_MODEL = "gemini-2.5-flash";
const ALLOWED_IMAGE_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_IMAGE_BASE64_CHARS = 6_000_000;
const ALLOWED_STORAGE_HOSTS = new Set([
  "firebasestorage.googleapis.com",
  "storage.googleapis.com",
]);

async function fetchStorageImageAsBase64(
  urlStr: string
): Promise<{ data: string; mimeType: string } | null> {
  try {
    const parsed = new URL(urlStr);
    if (parsed.protocol !== "https:" || !ALLOWED_STORAGE_HOSTS.has(parsed.hostname)) {
      return null;
    }
    const resp = await fetch(parsed.toString());
    if (!resp.ok) return null;
    const ct = (resp.headers.get("content-type") || "image/jpeg").split(";")[0].trim();
    const mimeType = ALLOWED_IMAGE_MIMES.has(ct) ? ct : "image/jpeg";
    const buf = Buffer.from(await resp.arrayBuffer());
    const data = buf.toString("base64");
    if (data.length > MAX_IMAGE_BASE64_CHARS) return null;
    return { data, mimeType };
  } catch {
    return null;
  }
}

export const askFordy = onRequest(
  {
    region: "us-central1",
    cors: true,
    secrets: [geminiApiKey],
    timeoutSeconds: 60,
    memory: "512MiB",
  },
  async (req, res) => {
    try {
      if (!enforceBackendEnvironmentIsolation(req, res)) {
        return;
      }
      if (req.method !== "POST") {
        throw new HttpError(405, "method_not_allowed", "Use POST for /askFordy.");
      }

      const authUser = await requireAuth(req);
      const body = (req.body || {}) as AskFordyRequestBody;
      const normalizedImages: Array<{
        data: string;
        mimeType: string;
        angleLabel: string;
        storageUrl?: string;
      }> = [];

      if (Array.isArray(body.images) && body.images.length > 0) {
        for (let i = 0; i < Math.min(4, body.images.length); i += 1) {
          const item = body.images[i];
          const b64 = typeof item?.base64 === "string" ? item.base64.trim() : "";
          const storageUrl =
            typeof item?.storageUrl === "string" ? item.storageUrl.trim() : "";
          const angleLabel = String(item?.angleLabel || `Angle ${i + 1}`).slice(0, 60);

          if (b64) {
            if (b64.length > MAX_IMAGE_BASE64_CHARS) {
              throw new HttpError(
                400,
                "image_too_large",
                `Exam photo #${i + 1} is too large. Please capture a compressed photo under 4 MB.`
              );
            }
            const mime =
              typeof item?.mimeType === "string" && ALLOWED_IMAGE_MIMES.has(item.mimeType)
                ? item.mimeType
                : "image/jpeg";
            normalizedImages.push({
              data: b64.replace(/^data:[^;]+;base64,/, ""),
              mimeType: mime,
              angleLabel,
              ...(storageUrl ? { storageUrl } : {}),
            });
          } else if (storageUrl) {
            const fetched = await fetchStorageImageAsBase64(storageUrl);
            if (fetched) {
              normalizedImages.push({
                data: fetched.data,
                mimeType: fetched.mimeType,
                angleLabel,
                storageUrl,
              });
            }
          }
        }
      } else {
        const rawImageBase64 = typeof body.imageBase64 === "string" ? body.imageBase64.trim() : "";
        if (rawImageBase64.length > 0) {
          if (rawImageBase64.length > MAX_IMAGE_BASE64_CHARS) {
            throw new HttpError(
              400,
              "image_too_large",
              "Field photo is too large. Please upload a compressed photo under 4 MB."
            );
          }
          const imageMimeType =
            typeof body.imageMimeType === "string" && ALLOWED_IMAGE_MIMES.has(body.imageMimeType)
              ? body.imageMimeType
              : "image/jpeg";
          normalizedImages.push({
            data: rawImageBase64.replace(/^data:[^;]+;base64,/, ""),
            mimeType: imageMimeType,
            angleLabel: String(body.imageContext || "Field Photo").slice(0, 60),
          });
        }
      }

      const hasImage = normalizedImages.length > 0;
      const isTeleConsult = Boolean(body.teleConsult);

      const rawQuestion = typeof body.question === "string" ? body.question.trim() : "";
      const question =
        rawQuestion ||
        (hasImage || isTeleConsult
          ? "Analyze the attached field exam views and triage vitals, and give the top 3 differential diagnoses, confidence notes, immediate biosecurity steps, and treatment options."
          : "");

      if (!question) {
        throw new HttpError(400, "invalid_question", "Please enter a question or attach a field photo for Fordy.");
      }
      if (question.length > 1800) {
        throw new HttpError(
          400,
          "question_too_long",
          "Questions must be 1,800 characters or fewer."
        );
      }

      const db = admin.firestore();
      const userRef = db.collection("users").doc(authUser.uid);
      const isVisualExam = hasImage || isTeleConsult;
      const monthKey = getCaribbeanMonthKey();
      const monthlyUsageRef = userRef.collection("usage").doc(monthKey);
      const incomingConsultId = (
        body.teleConsultId ||
        body.teleConsult?.teleConsultId ||
        ""
      ).trim();
      const targetTeleConsultId =
        incomingConsultId || (isVisualExam ? db.collection("_ids").doc().id : "");

      // Atomically verify & increment daily chat quota AND monthly visual Tele-Consult quota
      const quotaResult = await db.runTransaction(async (tx) => {
        const userSnap = await tx.get(userRef);
        const profile = (userSnap.exists ? userSnap.data() : null) as UserProfileDoc | null;
        const monthlySnap = isVisualExam ? await tx.get(monthlyUsageRef) : null;
        const monthlyDoc = (
          monthlySnap?.exists ? monthlySnap.data() : null
        ) as Partial<MonthlyTeleConsultUsageDoc> | null;

        const teleEval = isVisualExam
          ? evaluateMonthlyTeleConsultQuota(
              profile?.subscription,
              monthlyDoc,
              targetTeleConsultId
            )
          : null;

        if (teleEval && !teleEval.allowed) {
          return {
            evaluation: evaluateDailyQuota(profile?.subscription, profile?.aiUsage),
            teleEval,
            profile,
            dailyDeducted: false,
            monthlyDeducted: false,
          };
        }

        // Free users get unlimited follow-up turns within their 2 active visual exam cases
        const skipDailyDeduction = Boolean(teleEval?.isFollowUp);
        const evaluation = evaluateDailyQuota(profile?.subscription, profile?.aiUsage);
        if (!skipDailyDeduction && !evaluation.allowed) {
          return {
            evaluation,
            teleEval,
            profile,
            dailyDeducted: false,
            monthlyDeducted: false,
          };
        }

        if (!skipDailyDeduction) {
          if (userSnap.exists) {
            tx.update(userRef, {
              aiUsage: evaluation.nextUsage,
            });
          } else {
            tx.set(userRef, {
              name: authUser.name || "Caribbean Grower",
              email: authUser.email || "",
              role: "smallholder_farmer",
              country: body.territoryName || "Saint Lucia",
              subscription: {
                plan: "free",
                status: "active",
                provider: null,
                expiresAt: null,
              },
              aiUsage: evaluation.nextUsage,
              createdAt: admin.firestore.FieldValue.serverTimestamp(),
            });
          }
        }

        if (teleEval) {
          tx.set(
            monthlyUsageRef,
            {
              month: teleEval.monthKey,
              teleConsultCount: teleEval.nextCount,
              activeCaseIds: teleEval.nextActiveCaseIds,
              lastConsultAt: admin.firestore.FieldValue.serverTimestamp(),
              updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            },
            { merge: true }
          );
        }

        return {
          evaluation,
          teleEval,
          profile,
          dailyDeducted: !skipDailyDeduction,
          monthlyDeducted: Boolean(teleEval && !teleEval.isFollowUp),
        };
      });

      if (quotaResult.teleEval && !quotaResult.teleEval.allowed) {
        throw new HttpError(
          429,
          "QUOTA_EXCEEDED",
          `You have used all ${FREE_MONTHLY_TELE_CONSULT_LIMIT} free AI visual Tele-Consultations for ${quotaResult.teleEval.monthKey}. Upgrade to AskFordy Pro or redeem a Ministry/Co-op voucher for unlimited AI crop & livestock camera diagnostics and specialist escalation.`,
          {
            code: "QUOTA_EXCEEDED",
            monthlyLimit: FREE_MONTHLY_TELE_CONSULT_LIMIT,
            usedThisMonth: quotaResult.teleEval.usedThisMonth,
            remainingThisMonth: 0,
            month: quotaResult.teleEval.monthKey,
            plan: quotaResult.teleEval.effectivePlan,
          }
        );
      }

      if (!quotaResult.teleEval?.isFollowUp && !quotaResult.evaluation.allowed) {
        throw new HttpError(
          429,
          "daily_quota_exceeded",
          `You have used all ${FREE_DAILY_LIMIT} free AskFordy consultations for today. Upgrade to AskFordy Pro or redeem a Ministry/Co-op voucher for unlimited daily consultations.`,
          {
            dailyLimit: FREE_DAILY_LIMIT,
            usedToday: quotaResult.evaluation.usedToday,
            remainingToday: 0,
            plan: quotaResult.evaluation.effectivePlan,
          }
        );
      }

      const apiKey = geminiApiKey.value() || process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new HttpError(
          503,
          "ai_unconfigured",
          "GEMINI_API_KEY is not configured on the server. Set it using `firebase functions:secrets:set GEMINI_API_KEY`."
        );
      }

      const territory = findTerritory(
        body.territoryId || body.territoryName || quotaResult.profile?.country
      );
      const farmerType =
        body.farmerType || quotaResult.profile?.role || "smallholder_farmer";

      const language = body.language || quotaResult.profile?.language || "en";
      const systemInstruction = buildFordySystemPrompt(
        territory,
        farmerType,
        quotaResult.profile?.parish,
        body.cropContext,
        language
      );

      const historyTurns: ChatTurn[] = Array.isArray(body.history)
        ? body.history
            .filter(
              (m): m is ChatTurn =>
                Boolean(m) &&
                (m.role === "user" || m.role === "assistant") &&
                typeof m.content === "string" &&
                m.content.trim().length > 0
            )
            .slice(-8)
        : [];

      const userParts: Array<
        { text: string } | { inlineData: { mimeType: string; data: string } }
      > =
        hasImage || isTeleConsult
          ? [
              {
                text: buildVisionDiagnosticPrompt(
                  question,
                  territory.name,
                  body.imageContext || body.teleConsult?.contextLabel,
                  body.teleConsult,
                  normalizedImages.map((img) => img.angleLabel)
                ),
              },
              ...normalizedImages.map((img) => ({
                inlineData: {
                  mimeType: img.mimeType,
                  data: img.data,
                },
              })),
            ]
          : [{ text: question }];

      const contents = [
        ...historyTurns.map((turn) => ({
          role: turn.role === "assistant" ? "model" : "user",
          parts: [{ text: turn.content.slice(0, 2000) }],
        })),
        {
          role: "user",
          parts: userParts,
        },
      ];

      const ai = new GoogleGenAI({ apiKey });
      const modelName = process.env.GEMINI_MODEL || DEFAULT_MODEL;

      let replyText = "";
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents,
          config: {
            systemInstruction,
            temperature: 0.35,
            maxOutputTokens: 1800,
          },
        });
        replyText = (response.text || "").trim();
      } catch (aiErr) {
        await db.runTransaction(async (tx) => {
          if (quotaResult.dailyDeducted) {
            const snap = await tx.get(userRef);
            const data = snap.data() as UserProfileDoc | undefined;
            if (
              data?.aiUsage?.date === quotaResult.evaluation.nextUsage.date &&
              data.aiUsage.count > 0
            ) {
              tx.update(userRef, {
                "aiUsage.count": data.aiUsage.count - 1,
              });
            }
          }
          if (quotaResult.monthlyDeducted && quotaResult.teleEval) {
            const mSnap = await tx.get(monthlyUsageRef);
            const mData = mSnap.data() as Partial<MonthlyTeleConsultUsageDoc> | undefined;
            if (mData && (mData.teleConsultCount || 0) > 0) {
              tx.update(monthlyUsageRef, {
                teleConsultCount: Math.max(0, (mData.teleConsultCount || 1) - 1),
                activeCaseIds: Array.isArray(mData.activeCaseIds)
                  ? mData.activeCaseIds.filter((id) => id !== targetTeleConsultId)
                  : [],
              });
            }
          }
        });
        console.error("Gemini API error:", aiErr);
        throw new HttpError(
          502,
          "ai_provider_error",
          "AskFordy could not reach the Gemini extension engine right now. Your consultation credit was not deducted—please try again shortly."
        );
      }

      if (!replyText) {
        replyText = `I couldn't generate a complete recommendation right now. Please record your crop, plot location, and symptoms and consult ${territory.ministry} (${territory.systems}).`;
      }

      const contextTail = body.imageContext || body.teleConsult?.contextLabel || "";
      const diagnostic = buildDiagnosticResources(
        `${question} ${contextTail}`,
        replyText,
        territory.name
      );
      const recommendedLinks = diagnostic.recommendedLinks || [];
      const visionDiagnosis: VisionDiagnosisResult | null =
        hasImage || isTeleConsult
          ? extractVisionDiagnosisSummary(
              `${question} ${contextTail}`,
              replyText,
              territory.name
            )
          : null;
      const fieldPrescription: FieldPrescriptionPlan | null =
        hasImage || isTeleConsult
          ? extractFieldPrescriptionPlan(
              `${question} ${contextTail}`,
              replyText,
              territory.name,
              body.teleConsult?.subjectMode || "crop",
              body.teleConsult?.triageAnswers || {},
              normalizedImages.length
            )
          : null;

      // Persist consultation to farms/{farmId}/aiConsultations/{chatId}
      // AND persist Tele-Consult cases to farms/{farmId}/teleConsultations/{consultId}
      let savedChatId: string | null = null;
      let savedTeleConsultId: string | null = targetTeleConsultId || null;
      if (typeof body.farmId === "string" && body.farmId.trim()) {
        const farmRef = db.collection("farms").doc(body.farmId.trim());
        const farmSnap = await farmRef.get();
        if (farmSnap.exists && farmSnap.data()?.ownerId === authUser.uid) {
          const consultationsRef = farmRef.collection("aiConsultations");
          const chatDocRef =
            typeof body.chatId === "string" && body.chatId.trim()
              ? consultationsRef.doc(body.chatId.trim())
              : consultationsRef.doc();

          const nowIso = new Date().toISOString();
          const assistantTurn: ChatTurn = {
            role: "assistant",
            content: replyText,
            createdAt: nowIso,
            diagnostic,
            recommendedLinks,
            ...(visionDiagnosis ? { visionDiagnosis } : {}),
            ...(fieldPrescription ? { fieldPrescription } : {}),
          };
          const newTurns: ChatTurn[] = [
            { role: "user", content: hasImage ? `📷 [Field Photo] ${question}` : question, createdAt: nowIso },
            assistantTurn,
          ];

          await db.runTransaction(async (tx) => {
            const existing = await tx.get(chatDocRef);
            if (existing.exists) {
              const prevMessages = Array.isArray(existing.data()?.messages)
                ? (existing.data()?.messages as ChatTurn[])
                : [];
              tx.update(chatDocRef, {
                territory: territory.name,
                farmerType,
                messages: [...prevMessages, ...newTurns],
                updatedAt: admin.firestore.FieldValue.serverTimestamp(),
              });
            } else {
              tx.set(chatDocRef, {
                territory: territory.name,
                farmerType,
                messages: newTurns,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
                updatedAt: admin.firestore.FieldValue.serverTimestamp(),
              });
            }
          });
          savedChatId = chatDocRef.id;

          if (isTeleConsult || hasImage) {
            const teleRef = farmRef.collection("teleConsultations");
            const consultDocRef = targetTeleConsultId
              ? teleRef.doc(targetTeleConsultId)
              : teleRef.doc();

            const photoMeta = normalizedImages.map((img) => ({
              angleLabel: img.angleLabel,
              mimeType: img.mimeType,
              storageUrl: img.storageUrl || null,
            }));

            const consultSnap = await consultDocRef.get();
            const basePayload = {
              ownerId: authUser.uid,
              farmId: farmRef.id,
              territory: territory.name,
              farmerType,
              subjectMode: body.teleConsult?.subjectMode || "crop",
              contextLabel: contextTail,
              triageAnswers: body.teleConsult?.triageAnswers || {},
              transcript: question,
              photos: photoMeta,
              reply: replyText,
              visionDiagnosis,
              fieldPrescription,
              diagnostic,
              recommendedLinks,
              status: consultSnap.exists
                ? consultSnap.data()?.status || "monitoring"
                : "monitoring",
              updatedAt: admin.firestore.FieldValue.serverTimestamp(),
            };
            if (consultSnap.exists) {
              await consultDocRef.set(basePayload, { merge: true });
            } else {
              await consultDocRef.set({
                ...basePayload,
                followUpDueAt: null,
                createdAt: admin.firestore.FieldValue.serverTimestamp(),
              });
            }
            savedTeleConsultId = consultDocRef.id;
          }
        }
      }

      res.status(200).json({
        reply: replyText,
        diagnostic,
        recommendedLinks,
        visionDiagnosis,
        fieldPrescription,
        model: modelName,
        territory: territory.name,
        farmerType,
        plan: quotaResult.evaluation.effectivePlan,
        usedToday: quotaResult.evaluation.usedToday,
        remainingToday: quotaResult.evaluation.remainingToday,
        dailyLimit: quotaResult.evaluation.dailyLimit,
        monthlyTeleConsult: quotaResult.teleEval
          ? {
              month: quotaResult.teleEval.monthKey,
              usedThisMonth: quotaResult.teleEval.usedThisMonth,
              remainingThisMonth: quotaResult.teleEval.remainingThisMonth,
              monthlyLimit: quotaResult.teleEval.monthlyLimit,
              isFollowUp: quotaResult.teleEval.isFollowUp,
              activeCaseIds: quotaResult.teleEval.nextActiveCaseIds,
            }
          : null,
        chatId: savedChatId,
        teleConsultId: savedTeleConsultId,
      });
    } catch (err) {
      sendError(res, err);
    }
  }
);
