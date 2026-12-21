import type { Timestamp } from "firebase-admin/firestore";

export type UserRole =
  | "farmer"
  | "smallholder_farmer"
  | "commercial_farmer"
  | "student"
  | "extension_officer"
  | "scientist"
  | "ministry_admin";

export type SubscriptionPlan = "free" | "pro" | "sponsored";
export type SubscriptionStatus = "active" | "past_due";
export type PaymentProvider = "wipay" | "stripe" | "voucher" | null;

export interface UserSubscription {
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  provider: PaymentProvider;
  expiresAt: Timestamp | null;
  voucherCode?: string | null;
  sponsorName?: string | null;
  updatedAt?: Timestamp;
}

export interface DailyAiUsage {
  date: string; // YYYY-MM-DD in America/St_Lucia (UTC-4)
  count: number;
}

export interface MonthlyTeleConsultUsageDoc {
  month: string; // YYYY-MM in America/St_Lucia (UTC-4)
  teleConsultCount: number;
  activeCaseIds?: string[];
  lastConsultAt?: Timestamp;
  updatedAt?: Timestamp;
}

export type SupportedLanguage = "en" | "fr" | "es" | "acf";

export interface UserProfileDoc {
  name: string;
  email: string;
  phone?: string;
  country?: string;
  parish?: string;
  language?: SupportedLanguage;
  role: UserRole;
  farmSizeAcres?: number;
  subscription: UserSubscription;
  aiUsage?: DailyAiUsage;
  createdAt?: Timestamp;
}

export interface DiagnosticSourceLink {
  authority: string;
  title: string;
  url: string;
  scope: "crops" | "livestock" | "both";
}

export interface DiagnosticVideoLink {
  source: string;
  title: string;
  url: string;
}

import type { RecommendedKnowledgeLink } from "./knowledgeRepositories";
export type { RecommendedKnowledgeLink };

export interface DiagnosticResources {
  isDiagnostic: boolean;
  domain: "crops" | "livestock" | "mixed";
  topicTitle: string;
  searchQuery: string;
  sources: DiagnosticSourceLink[];
  videos: DiagnosticVideoLink[];
  recommendedLinks?: RecommendedKnowledgeLink[];
}

export interface VisionDiagnosisCandidate {
  rank: number;
  condition: string;
  scientificName?: string;
  confidence: string;
  keyVisualSigns?: string;
  matchedEntryId?: string | null;
  biosecurityAction?: string;
}

export interface VisionDiagnosisResult {
  topDiagnoses: VisionDiagnosisCandidate[];
  immediateBiosecurity: string[];
  matchedEncyclopediaId: string | null;
  confidenceSummary: string;
}

export type SeverityTriageLevel = "routine" | "urgent" | "critical";
export type TeleConsultationStatus = "monitoring" | "resolved" | "escalated";

export interface FieldPrescriptionPlan {
  severityLevel: SeverityTriageLevel;
  severityBadge: string;
  isReportable: boolean;
  visualObservation: string;
  retakeSuggested: boolean;
  clarifyingQuestions: string[];
  primaryDiagnosis: {
    condition: string;
    scientificName?: string;
    likelihood: string;
    matchedEntryId?: string | null;
  };
  differentialDiagnoses: VisionDiagnosisCandidate[];
  biosecurityProtocol: string[];
  treatmentProtocol: {
    cultural: string[];
    biological: string[];
    chemicalOrVet: string[];
    dosageAndPpeSafety: string;
    withdrawalWarning: string;
  };
}

export interface ChatTurn {
  role: "user" | "assistant";
  content: string;
  createdAt?: string;
  diagnostic?: DiagnosticResources;
  recommendedLinks?: RecommendedKnowledgeLink[];
  visionDiagnosis?: VisionDiagnosisResult;
  fieldPrescription?: FieldPrescriptionPlan;
}

export interface TeleConsultImageInput {
  base64?: string;
  storageUrl?: string;
  mimeType?: string;
  angleLabel?: string;
}

export interface TeleConsultPayload {
  subjectMode?: "crop" | "livestock" | "soil" | "pest" | string;
  triageAnswers?: Record<string, string>;
  contextLabel?: string;
  teleConsultId?: string;
  clarifyingResponse?: string;
  isSevenDayFollowUp?: boolean;
}

export interface AskFordyRequestBody {
  question: string;
  territoryId?: string;
  territoryName?: string;
  farmerType?: UserRole | string;
  language?: SupportedLanguage | string;
  farmId?: string;
  chatId?: string;
  teleConsultId?: string;
  imageBase64?: string;
  imageMimeType?: string;
  imageContext?: string;
  images?: TeleConsultImageInput[];
  teleConsult?: TeleConsultPayload;
  cropContext?: {
    farmName?: string;
    cropName?: string;
    variety?: string;
    plotSize?: number;
    unit?: string;
    netIncome?: number;
    sales?: number;
    costs?: number;
    replantingReserve?: number;
  };
  history?: ChatTurn[];
}

export interface VoucherDoc {
  active: boolean;
  sponsorName: string;
  territory?: string;
  maxUses: number;
  usedCount: number;
  durationDays?: number;
  expiresAt?: Timestamp | null;
  createdAt?: Timestamp;
}

export interface CreateCheckoutRequestBody {
  provider: "wipay" | "stripe";
  plan?: "pro";
  currency?: "XCD" | "USD";
  billingCycle?: "monthly" | "annual";
  successUrl?: string;
  cancelUrl?: string;
}
