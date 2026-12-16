import type {
  DailyAiUsage,
  MonthlyTeleConsultUsageDoc,
  SubscriptionPlan,
  UserSubscription,
} from "./types";

export const FREE_DAILY_LIMIT = 3;
export const FREE_MONTHLY_TELE_CONSULT_LIMIT = 2;

/**
 * Returns YYYY-MM-DD in Eastern Caribbean time (America/St_Lucia, UTC-4)
 * so daily limits reset cleanly at local midnight for OECS growers.
 */
export function getCaribbeanDateKey(now: Date = new Date()): string {
  const formatter = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/St_Lucia",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return formatter.format(now);
}

/**
 * Returns YYYY-MM in Eastern Caribbean time (America/St_Lucia, UTC-4)
 * for monthly visual diagnostic usage tracking under users/{userId}/usage/{YYYY-MM}.
 */
export function getCaribbeanMonthKey(now: Date = new Date()): string {
  return getCaribbeanDateKey(now).slice(0, 7);
}

/**
 * Resolves the user's effective subscription plan, taking into account status
 * and expiration timestamp. Expired or past_due plans revert to "free".
 */
export function resolveEffectivePlan(
  subscription?: UserSubscription | null,
  nowMs: number = Date.now()
): SubscriptionPlan {
  if (!subscription) return "free";
  if (subscription.status !== "active") return "free";
  if (subscription.plan !== "pro" && subscription.plan !== "sponsored") {
    return "free";
  }

  if (subscription.expiresAt) {
    const expiresMs =
      typeof subscription.expiresAt.toMillis === "function"
        ? subscription.expiresAt.toMillis()
        : new Date(subscription.expiresAt as unknown as string).getTime();
    if (Number.isFinite(expiresMs) && expiresMs <= nowMs) {
      return "free";
    }
  }

  return subscription.plan;
}

export interface QuotaCheckResult {
  allowed: boolean;
  effectivePlan: SubscriptionPlan;
  usedToday: number;
  remainingToday: number | null; // null indicates unlimited
  dailyLimit: number | null; // null indicates unlimited
  nextUsage: DailyAiUsage;
}

/**
 * Pure daily quota evaluator.
 * - "pro" and "sponsored" (active, non-expired): unlimited consultations.
 * - "free": up to FREE_DAILY_LIMIT (3) questions per Caribbean calendar day.
 */
export function evaluateDailyQuota(
  subscription: UserSubscription | null | undefined,
  currentUsage: DailyAiUsage | null | undefined,
  now: Date = new Date()
): QuotaCheckResult {
  const dateKey = getCaribbeanDateKey(now);
  const effectivePlan = resolveEffectivePlan(subscription, now.getTime());
  const usedBefore =
    currentUsage && currentUsage.date === dateKey
      ? Math.max(0, Math.floor(currentUsage.count || 0))
      : 0;

  if (effectivePlan === "pro" || effectivePlan === "sponsored") {
    const nextCount = usedBefore + 1;
    return {
      allowed: true,
      effectivePlan,
      usedToday: nextCount,
      remainingToday: null,
      dailyLimit: null,
      nextUsage: { date: dateKey, count: nextCount },
    };
  }

  if (usedBefore >= FREE_DAILY_LIMIT) {
    return {
      allowed: false,
      effectivePlan: "free",
      usedToday: usedBefore,
      remainingToday: 0,
      dailyLimit: FREE_DAILY_LIMIT,
      nextUsage: { date: dateKey, count: usedBefore },
    };
  }

  const nextCount = usedBefore + 1;
  return {
    allowed: true,
    effectivePlan: "free",
    usedToday: nextCount,
    remainingToday: Math.max(0, FREE_DAILY_LIMIT - nextCount),
    dailyLimit: FREE_DAILY_LIMIT,
    nextUsage: { date: dateKey, count: nextCount },
  };
}

export interface MonthlyTeleConsultQuotaResult {
  allowed: boolean;
  code?: "QUOTA_EXCEEDED";
  effectivePlan: SubscriptionPlan;
  monthKey: string;
  usedThisMonth: number;
  remainingThisMonth: number | null; // null indicates unlimited
  monthlyLimit: number | null; // null indicates unlimited
  isFollowUp: boolean;
  nextCount: number;
  nextActiveCaseIds: string[];
}

/**
 * Monthly Tele-Consult visual exam quota evaluator (users/{userId}/usage/{YYYY-MM}):
 * - "pro" and "sponsored" (active): unlimited AI visual exams & follow-ups.
 * - "free": up to 2 complete AI photo/camera Tele-Consultations per calendar month,
 *   PLUS unlimited follow-up clarifications / checks within those 2 active cases.
 *   On the 3rd new visual exam attempt, returns { allowed: false, code: "QUOTA_EXCEEDED" }.
 */
export function evaluateMonthlyTeleConsultQuota(
  subscription: UserSubscription | null | undefined,
  currentMonthlyUsage: Partial<MonthlyTeleConsultUsageDoc> | null | undefined,
  caseId: string | null | undefined = null,
  now: Date = new Date()
): MonthlyTeleConsultQuotaResult {
  const monthKey = getCaribbeanMonthKey(now);
  const effectivePlan = resolveEffectivePlan(subscription, now.getTime());
  const sameMonth = !currentMonthlyUsage?.month || currentMonthlyUsage.month === monthKey;
  const usedBefore = sameMonth
    ? Math.max(0, Math.floor(Number(currentMonthlyUsage?.teleConsultCount || 0)))
    : 0;
  const prevCases = sameMonth && Array.isArray(currentMonthlyUsage?.activeCaseIds)
    ? currentMonthlyUsage.activeCaseIds.filter((id): id is string => typeof id === "string" && id.trim().length > 0)
    : [];
  const normalizedCaseId = typeof caseId === "string" && caseId.trim() ? caseId.trim() : null;
  const isActiveFollowUp = Boolean(normalizedCaseId && prevCases.includes(normalizedCaseId));

  if (effectivePlan === "pro" || effectivePlan === "sponsored") {
    const nextCount = isActiveFollowUp ? usedBefore : usedBefore + 1;
    const nextActiveCaseIds =
      normalizedCaseId && !prevCases.includes(normalizedCaseId)
        ? [...prevCases, normalizedCaseId].slice(-50)
        : prevCases;
    return {
      allowed: true,
      effectivePlan,
      monthKey,
      usedThisMonth: nextCount,
      remainingThisMonth: null,
      monthlyLimit: null,
      isFollowUp: isActiveFollowUp,
      nextCount,
      nextActiveCaseIds,
    };
  }

  // Free user follow-up inside one of their active cases this month: unlimited!
  if (isActiveFollowUp) {
    return {
      allowed: true,
      effectivePlan: "free",
      monthKey,
      usedThisMonth: usedBefore,
      remainingThisMonth: Math.max(0, FREE_MONTHLY_TELE_CONSULT_LIMIT - usedBefore),
      monthlyLimit: FREE_MONTHLY_TELE_CONSULT_LIMIT,
      isFollowUp: true,
      nextCount: usedBefore,
      nextActiveCaseIds: prevCases,
    };
  }

  // Free user attempting a 3rd new visual exam this month
  if (usedBefore >= FREE_MONTHLY_TELE_CONSULT_LIMIT) {
    return {
      allowed: false,
      code: "QUOTA_EXCEEDED",
      effectivePlan: "free",
      monthKey,
      usedThisMonth: usedBefore,
      remainingThisMonth: 0,
      monthlyLimit: FREE_MONTHLY_TELE_CONSULT_LIMIT,
      isFollowUp: false,
      nextCount: usedBefore,
      nextActiveCaseIds: prevCases,
    };
  }

  const nextCount = usedBefore + 1;
  const nextActiveCaseIds =
    normalizedCaseId && !prevCases.includes(normalizedCaseId)
      ? [...prevCases, normalizedCaseId]
      : prevCases;

  return {
    allowed: true,
    effectivePlan: "free",
    monthKey,
    usedThisMonth: nextCount,
    remainingThisMonth: Math.max(0, FREE_MONTHLY_TELE_CONSULT_LIMIT - nextCount),
    monthlyLimit: FREE_MONTHLY_TELE_CONSULT_LIMIT,
    isFollowUp: false,
    nextCount,
    nextActiveCaseIds,
  };
}
