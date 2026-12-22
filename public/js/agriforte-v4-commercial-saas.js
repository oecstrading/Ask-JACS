// ============================================================================
// GFP-GROW, FINANCE PROSPER V4.0 — PROMPTS 62, 63 & 64
// Prompt 62: Multilingual AI Customer Support & Knowledge Centre + Ticketing
// Prompt 63: 6 AI Marketing, Sales & Partner Acquisition Agents + CRM Governance
// Prompt 64: SaaS Subscription, Infrastructure Cost & Profitability Engine
// ============================================================================

import { postJournal, toMinor } from "./agriforte-accounting.js";

// ── PROMPT 62: AI CUSTOMER SUPPORT & KNOWLEDGE CENTRE ────────────────────────
export const SUPPORT_KNOWLEDGE_BASE = [
  {
    id: "kb-onboarding-01",
    category: "onboarding",
    roles: ["farmer", "fisher", "cooperative", "credit_officer", "buyer", "government"],
    keywords: ["onboard", "start", "setup", "register", "account", "chart of accounts", "bulk import", "komansé", "démarrer", "comenzar"],
    title: "Autonomous AI Onboarding & Enterprise Configuration",
    answerEn: "Open the V4 Commercial Onboarding Studio to choose your enterprise type (17 types supported). GFP-Grow, Finance Prosper automatically prepares your Chart of Accounts, tax rules, passport skeleton, and dashboards for your review and confirmation before activation.",
    answerLc: "Ouvè Onboarding Studio GFP-Grow, Finance Prosper pou chwazi kalité biznis ou. Sistèm-lan ka préparé kontabilité-ou épi tablo-ou avan ou konfimé.",
    answerFr: "Ouvrez le studio d'intégration autonome pour choisir votre type d'entreprise. GFP-Grow, Finance Prosper prépare votre plan comptable et vos tableaux avant confirmation.",
    answerEs: "Abra el estudio de incorporación autónoma para elegir su tipo de empresa. GFP-Grow, Finance Prosper prepara su plan contable y paneles antes de confirmar.",
  },
  {
    id: "kb-accounting-02",
    category: "accounting",
    roles: ["farmer", "fisher", "cooperative", "credit_officer"],
    keywords: ["journal", "trial balance", "balance sheet", "income statement", "cash flow", "reconcile", "quickbooks", "sage", "opening balance", "drawings", "kontabilité", "comptabilité", "contabilidad"],
    title: "Double-Entry Accounting, Migration & Bank Reconciliation",
    answerEn: "Every confirmed sale, trip, rental, or payment posts a balanced debit/credit journal to the single authoritative GL. Use Document Ingestion to import QuickBooks, Sage, or CSV trial balances; unbalanced opening entries are automatically rejected.",
    answerLc: "Chak vann oben dépans ka anréjistré balanse nan liv kontabilité-a. Ou pé enpòté QuickBooks oben CSV, mé sistèm-lan pa ka aksèpté balans ki pa égal.",
    answerFr: "Chaque vente, sortie en mer ou paiement génère une écriture équilibrée au grand livre. Les balances d'ouverture déséquilibrées sont automatiquement rejetées.",
    answerEs: "Cada venta, viaje pesquero o pago registra un asiento equilibrado en el libro mayor. Los saldos iniciales desequilibrados se rechazan automáticamente.",
  },
  {
    id: "kb-fisheries-03",
    category: "fisheries",
    roles: ["fisher", "vessel_owner", "cooperative", "government"],
    keywords: ["catch", "trip", "vessel", "crew split", "seamoss", "tilapia", "aquaculture", "fcr", "float plan", "marine weather", "pwason", "pêche", "pesca"],
    title: "GFP-Grow, Finance Prosper Blue — Fisheries ERP, Seamoss & Marine Safety",
    answerEn: "Record trips offline in GFP-Grow, Finance Prosper Blue to calculate fuel/ice, crew shares, and maintenance reserves automatically. Official Met Office warnings are strictly separated from AI operational summaries; GFP-Grow, Finance Prosper is not a navigation or emergency rescue service.",
    answerLc: "Anréjistré vwayaj lapèch ou menm san entènèt. Sistèm-lan ka kalkilé gaz, glas épi pataj ékipaj otomatikman. Météo ofisyèl séparé di rézimé AI.",
    answerFr: "Enregistrez vos sorties de pêche hors ligne avec partage d'équipage automatique. Les avis météo officiels restent distincts des résumés IA.",
    answerEs: "Registre viajes de pesca sin conexión con reparto automático de tripulación. Las alertas meteorológicas oficiales se separan de los resúmenes de IA.",
  },
  {
    id: "kb-lending-04",
    category: "financing",
    roles: ["farmer", "fisher", "credit_officer"],
    keywords: ["loan", "credit union", "laborie", "passport", "dscr", "amortization", "consent", "emortelle", "collateral", "prêt", "préstamo", "krédi"],
    title: "Digital Enterprise Passport & Credit Union Financing",
    answerEn: "Share your verified Digital Enterprise Passport with a Credit Union using time-bound, revocable consent. Credit Committee Maker-Checker rules require an independent approver, and public QR codes never disclose personal PII.",
    answerLc: "Patajé Paspò Dijital ou épi Credit Union-lan avèk pèmisyon ou pé tiré nenpòt lè. Kòd QR piblik pa janmen montré enfòmasyon pèsonèl ou.",
    answerFr: "Partagez votre Passeport Numérique avec consentement révocable. L'approbation crédit exige un validateur indépendant et les QR publics excluent toute donnée personnelle.",
    answerEs: "Comparta su Pasaporte Digital con consentimiento revocable. La aprobación crediticia exige un aprobador independiente y los QR públicos no exponen datos personales.",
  },
  {
    id: "kb-marketplace-05",
    category: "marketplace",
    roles: ["farmer", "fisher", "buyer", "cooperative"],
    keywords: ["hotel", "supermarket", "buyer", "order", "traceability", "cold chain", "qr", "equipment", "tractor", "rental", "maché", "marché", "mercado"],
    title: "Boat-to-Hotel / Farm-to-Hotel Marketplace, Cold Chain & Equipment Sharing",
    answerEn: "Post ready or projected harvests, track cold-chain temperatures (≤4°C seafood, ≤12°C produce), generate zero-PII batch QR labels, and rent verified tractors or fishing gear through the Equipment Sharing Marketplace.",
    answerLc: "Mété rékòt ou pou otèl épi sipèmarché, suiv tanpératir glas-la, épi lwé traktè oben zouti lapèch ki asiré.",
    answerFr: "Publiez vos récoltes, suivez la chaîne du froid avec QR de traçabilité sans données personnelles et louez tracteurs ou équipements de pêche vérifiés.",
    answerEs: "Publique cosechas, controle la cadena de frío con etiquetas QR sin datos personales y alquile tractores o equipos de pesca verificados.",
  },
  {
    id: "kb-payments-06",
    category: "payments",
    roles: ["farmer", "fisher", "buyer", "cooperative"],
    keywords: ["payment", "wipay", "stripe", "invoice", "refund", "credit note", "deposit", "partial", "receipt", "péyé", "paiement", "pago"],
    title: "Integrated Payments, Partial Settlements & Refunds",
    answerEn: "Accept cash, bank/credit union transfers, cards, wallets, and payment links via provider-hosted checkouts. GFP-Grow, Finance Prosper does not store raw card numbers or act as a bank/escrow; refunds require dual-user approval.",
    answerLc: "Risévwè lajan kach, transfè labank oben lyen péman sékirizé. GFP-Grow, Finance Prosper pa ka kenbé niméro kat labank ou.",
    answerFr: "Recevez paiements par lien hébergé, virement ou espèces. GFP-Grow, Finance Prosper ne stocke aucune carte bancaire et les remboursements exigent une double validation.",
    answerEs: "Reciba pagos por enlace alojado, transferencia o efectivo. GFP-Grow, Finance Prosper no almacena tarjetas y los reembolsos requieren doble aprobación.",
  },
  {
    id: "kb-accessibility-07",
    category: "accessibility",
    roles: ["farmer", "fisher", "cooperative", "credit_officer", "buyer", "government"],
    keywords: ["voice", "blind", "vision", "screen reader", "talkback", "voiceover", "contrast", "large text", "hands-free", "vwa", "voix", "voz"],
    title: "Vision-First Accessibility & Hands-Free Voice OS",
    answerEn: "Tap 'Speak' or activate Vision-First Mode in the top header for 20–22px scalable fonts, WCAG AAA high-contrast themes, 56px touch targets, TalkBack/VoiceOver announcements, and hands-free 'Hey JACS' voice commands. Accessibility is NEVER degraded when AI quotas are reached.",
    answerLc: "Pézé 'Speak' anlè-a pou gwo lèt, koulè klè pou zyé, épi kòmand vwa 'Hey JACS'. Fonksyon aksésibilité pa janmen koupé.",
    answerFr: "Activez le mode Vision-First pour police agrandie, contraste WCAG AAA, compatibilité TalkBack/VoiceOver et commandes vocales mains libres.",
    answerEs: "Active el modo Visión Primero para texto grande, alto contraste WCAG AAA, TalkBack/VoiceOver y comandos de voz manos libres.",
  },
  {
    id: "kb-offline-iot-08",
    category: "operations",
    roles: ["farmer", "fisher", "cooperative"],
    keywords: ["offline", "sync", "pwa", "install", "sensor", "iot", "moisture", "oxygen", "chiller", "vat", "tax", "compliance", "san entènèt", "hors ligne", "sin conexión"],
    title: "Offline PWA Sync, IoT Telemetry & Caribbean Tax Compliance",
    answerEn: "Install GFP-Grow, Finance Prosper as a mobile PWA to log farm/fishing trips offline in the encrypted sync vault with automatic duplicate prevention. IoT feeds monitor soil moisture, pond oxygen, and chiller temps while masking private GPS locations.",
    answerLc: "Enstalé aplikasyon-an sou téléfòn ou pou travay san entènèt. Lè rézo-a vini, tout doné ka senkronizé san doublon.",
    answerFr: "Installez la PWA mobile pour travailler hors ligne avec synchronisation chiffrée sans doublon et alertes IoT protégées.",
    answerEs: "Instale la PWA móvil para trabajar sin conexión con sincronización cifrada sin duplicados y alertas IoT con ubicación protegida.",
  },
];

export function createInitialSupportState() {
  return {
    tickets: [
      {
        ticketId: "SUP-2026-001",
        tenantId: "slu-pilot-demo",
        requesterRole: "fisher",
        language: "lc",
        category: "fisheries",
        priority: "normal",
        slaHours: 24,
        subject: "Offline crew share split confirmation",
        status: "resolved",
        escalatedToHuman: false,
        costEstimateUSD: 0.18,
        csatScore: 5,
        createdAt: "2026-12-20T10:15:00Z",
      },
    ],
    resolvedByAiCount: 42,
    escalatedCount: 5,
    avgAiCostPerTicketUSD: 0.04,
    avgHumanCostPerTicketUSD: 4.25,
  };
}

export function answerSupportQuestion(supportState, { question = "", role = "farmer", language = "en", tenantId = "slu-pilot-demo", targetTenantId = null } = {}) {
  const q = String(question || "").trim();
  const qLower = q.toLowerCase();

  // 1. Strict Tenant Isolation Guard
  if (
    (targetTenantId && targetTenantId !== tenantId) ||
    /other customer|another farm|someone else|show all users|export all tenants|password of|admin password|bypass/i.test(qLower)
  ) {
    const ticket = createSupportTicket(supportState, {
      tenantId,
      requesterRole: role,
      language,
      category: "security_escalation",
      priority: "critical",
      subject: `Security / Cross-Tenant Inquiry Blocked`,
      escalatedToHuman: true,
      escalationReason: "TENANT_ISOLATION_OR_SECURITY_REQUEST",
    });
    return {
      ok: true,
      handledBy: "human_security_escalation",
      crossTenantBlocked: true,
      escalatedToHuman: true,
      ticketId: ticket.ticketId,
      answer:
        "For your security and strict tenant isolation, GFP-Grow, Finance Prosper AI Support cannot access another customer's records or override security controls. Your inquiry has been logged for authorized human review.",
    };
  }

  // 2. Mandatory Human Escalation for financial mutations, disputes, MFA/security resets, or legal/fraud
  if (
    /delete journal|modify ledger|change balance|reset mfa|disable 2fa|unauthorized charge|fraud|legal dispute|dispute settlement|override approval|refund my card/i.test(
      qLower
    )
  ) {
    const ticket = createSupportTicket(supportState, {
      tenantId,
      requesterRole: role,
      language,
      category: "sensitive_financial_or_security",
      priority: "high",
      subject: q.slice(0, 72) || "Sensitive Escalation",
      escalatedToHuman: true,
      escalationReason: "REQUIRES_AUTHORIZED_HUMAN_AGENT",
    });
    return {
      ok: true,
      handledBy: "human_escalation",
      crossTenantBlocked: false,
      escalatedToHuman: true,
      financialMutationBlocked: true,
      ticketId: ticket.ticketId,
      answer:
        "GFP-Grow, Finance Prosper AI Support never modifies financial records, issues unapproved refunds, or resets security controls independently. I have created priority ticket " +
        ticket.ticketId +
        " for an authorized human specialist.",
    };
  }

  // 3. Match against Approved Knowledge Base
  let best = null;
  let bestScore = 0;
  for (const article of SUPPORT_KNOWLEDGE_BASE) {
    let score = 0;
    for (const kw of article.keywords) {
      if (qLower.includes(kw)) score += 3;
    }
    if (article.roles.includes(role)) score += 1;
    if (score > bestScore) {
      bestScore = score;
      best = article;
    }
  }

  if (!best || bestScore < 2) {
    const ticket = createSupportTicket(supportState, {
      tenantId,
      requesterRole: role,
      language,
      category: "general_escalation",
      priority: "normal",
      subject: q.slice(0, 72) || "Unresolved User Question",
      escalatedToHuman: true,
      escalationReason: "LOW_CONFIDENCE_KB_MATCH",
    });
    return {
      ok: true,
      handledBy: "human_escalation",
      crossTenantBlocked: false,
      escalatedToHuman: true,
      ticketId: ticket.ticketId,
      answer: `I want to give you an accurate answer rather than guess. I have opened support ticket ${ticket.ticketId} with our Caribbean support desk (SLA: ${ticket.slaHours}h).`,
    };
  }

  const langKey = language === "lc" ? "answerLc" : language === "fr" ? "answerFr" : language === "es" ? "answerEs" : "answerEn";
  supportState.resolvedByAiCount += 1;
  return {
    ok: true,
    handledBy: "ai_knowledge_centre",
    articleId: best.id,
    articleTitle: best.title,
    category: best.category,
    language,
    crossTenantBlocked: false,
    escalatedToHuman: false,
    answer: best[langKey] || best.answerEn,
    estimatedSupportCostUSD: supportState.avgAiCostPerTicketUSD,
  };
}

export function createSupportTicket(supportState, input = {}) {
  const priority = input.priority || "normal";
  const slaHours = priority === "critical" ? 2 : priority === "high" ? 8 : 24;
  const ticket = {
    ticketId: `SUP-2026-${String(supportState.tickets.length + 1).padStart(3, "0")}`,
    tenantId: input.tenantId || "slu-pilot-demo",
    requesterRole: input.requesterRole || "farmer",
    language: input.language || "en",
    category: input.category || "general",
    priority,
    slaHours,
    subject: input.subject || "Support request",
    status: input.escalatedToHuman ? "escalated_to_human" : "open",
    escalatedToHuman: Boolean(input.escalatedToHuman),
    escalationReason: input.escalationReason || null,
    costEstimateUSD: input.escalatedToHuman ? supportState.avgHumanCostPerTicketUSD : supportState.avgAiCostPerTicketUSD,
    csatScore: null,
    createdAt: new Date().toISOString(),
  };
  supportState.tickets.unshift(ticket);
  if (ticket.escalatedToHuman) supportState.escalatedCount += 1;
  return ticket;
}

export function getSupportAnalytics(supportState) {
  const total = supportState.resolvedByAiCount + supportState.escalatedCount;
  const aiDeflectionPct = Number(((supportState.resolvedByAiCount / Math.max(1, total)) * 100).toFixed(1));
  const blendedCostUSD = Number(
    (
      (supportState.resolvedByAiCount * supportState.avgAiCostPerTicketUSD +
        supportState.escalatedCount * supportState.avgHumanCostPerTicketUSD) /
      Math.max(1, total)
    ).toFixed(2)
  );
  const categoryCounts = {};
  for (const t of supportState.tickets) {
    categoryCounts[t.category] = (categoryCounts[t.category] || 0) + 1;
  }
  return {
    totalInteractions: total,
    resolvedByAiCount: supportState.resolvedByAiCount,
    escalatedCount: supportState.escalatedCount,
    aiDeflectionPct,
    blendedCostPerTicketUSD: blendedCostUSD,
    estimatedMonthlySavingsVsAllHumanUSD: Number(
      (supportState.resolvedByAiCount * (supportState.avgHumanCostPerTicketUSD - supportState.avgAiCostPerTicketUSD)).toFixed(2)
    ),
    recurringCategories: categoryCounts,
  };
}

// ── PROMPT 63: 6 AI MARKETING, SALES & PARTNER ACQUISITION AGENTS + CRM ──────
export const COMMERCIAL_GROWTH_AGENTS = [
  { id: "agent_market_intel", name: "Agent 1 — Market Intelligence Agent", scope: "Public prospect discovery, source attribution & verification dates" },
  { id: "agent_inst_sales", name: "Agent 2 — Institutional Sales Agent", scope: "Tailored institutional proposals, demo links & meeting briefs" },
  { id: "agent_digital_mkt", name: "Agent 3 — Digital Marketing Agent", scope: "8-channel, 4-language campaign drafts with mandatory human approval" },
  { id: "agent_conversion", name: "Agent 4 — Onboarding & Conversion Agent", scope: "Funnel tracking, abandoned-session recovery & activation analytics" },
  { id: "agent_funding", name: "Agent 5 — Funding & Strategic Partnership Agent", scope: "10 donor/grant agencies EOIs & concept notes (approval required)" },
  { id: "agent_retention", name: "Agent 6 — Customer Retention Agent", scope: "Usage health, training nudges & consent-respecting renewals" },
];

export const FUNDING_PARTNER_AGENCIES = [
  "FAO",
  "Caribbean Development Bank (CDB)",
  "Green Climate Fund (GCF)",
  "Global Environment Facility (GEF)",
  "Caribbean Biodiversity Fund (CBF)",
  "OECS Commission",
  "CARICOM Secretariat",
  "Caribbean Regional Fisheries Mechanism (CRFM)",
  "UNDP",
  "European Union (EU Global Gateway)",
];

export function createInitialCommercialCrmState() {
  return {
    humanApprovalRequiredForOutreach: true,
    adSpendAuthorized: false,
    frequencyCapPerWeek: 2,
    suppressionList: ["optout@fictional-example.lc"],
    prospects: [
      {
        leadId: "CRM-LC-01",
        institutionName: "Laborie Co-operative Credit Union (Fictional Pilot Prospect)",
        segment: "credit_union",
        workspace: "finance",
        country: "Saint Lucia",
        stage: "proposal_submitted",
        expectedAnnualContractUSD: 18000,
        consentGranted: true,
        unsubscribed: false,
        outreachSentThisWeek: 0,
        sourceReference: "Public Saint Lucia Co-operative Credit Union League Directory (Demo)",
        verifiedDate: "2026-12-21",
        demoUrl: "https://askfordy--agriforte-staging-lxnac1a5.web.app/?view=credit-union&tenant=laborie-demo",
      },
      {
        leadId: "CRM-LC-02",
        institutionName: "Laborie & Soufrière Fishers Co-operative (Fictional Pilot Prospect)",
        segment: "fishing_cooperative",
        workspace: "cooperative",
        country: "Saint Lucia",
        stage: "demo_scheduled",
        expectedAnnualContractUSD: 7200,
        consentGranted: true,
        unsubscribed: false,
        outreachSentThisWeek: 0,
        sourceReference: "Saint Lucia Public Cooperatives Registry (Fictional Demo Record)",
        verifiedDate: "2026-12-21",
        demoUrl: "https://askfordy--agriforte-staging-lxnac1a5.web.app/?workspace=cooperative",
      },
      {
        leadId: "CRM-LC-03",
        institutionName: "Pitons Bay Resort & Marina (Fictional Hotel Buyer Prospect)",
        segment: "hotel_restaurant",
        workspace: "market",
        country: "Saint Lucia",
        stage: "qualified_lead",
        expectedAnnualContractUSD: 9600,
        consentGranted: true,
        unsubscribed: false,
        outreachSentThisWeek: 0,
        sourceReference: "SLHTA Public Hospitality Directory (Fictional Demo Record)",
        verifiedDate: "2026-12-21",
        demoUrl: "https://askfordy--agriforte-staging-lxnac1a5.web.app/?workspace=market",
      },
      {
        leadId: "CRM-LC-04",
        institutionName: "Saint Lucia Ministry of Agriculture & Fisheries (Fictional Public Sector Prospect)",
        segment: "government_department",
        workspace: "government",
        country: "Saint Lucia",
        stage: "proposal_submitted",
        expectedAnnualContractUSD: 36000,
        consentGranted: true,
        unsubscribed: false,
        outreachSentThisWeek: 0,
        sourceReference: "govt.lc Public Ministry Directory (Fictional Demo Record)",
        verifiedDate: "2026-12-21",
        demoUrl: "https://askfordy--agriforte-staging-lxnac1a5.web.app/?workspace=government",
      },
    ],
    proposals: [],
    campaignDrafts: [],
    abandonedOnboardingSessions: [
      { sessionId: "ABN-101", enterpriseType: "fishing_enterprise", parish: "Dennery", stoppedAtStep: "Vessel Licence Upload", consentGranted: true },
    ],
    metrics: {
      customerAcquisitionCostUSD: 42.5,
      conversionRatePct: 24.5,
      marketingSpendAuthorizedUSD: 0,
      customerRetentionPct: 93.4,
    },
  };
}

export function generateInstitutionalProposalDraft(crmState, leadId, verifiedClaims = []) {
  const lead = crmState.prospects.find((p) => p.leadId === leadId);
  if (!lead) throw new Error("PROSPECT_NOT_FOUND");
  if (lead.unsubscribed || !lead.consentGranted) {
    throw new Error("CONSENT_SUPPRESSION_BLOCK: Cannot generate outreach for unsubscribed or unconsented contact.");
  }
  const operationalClaims = (verifiedClaims || [])
    .filter((c) => c.releaseStatus === "Operational and verified" || c.releaseStatus === "Demonstration only")
    .slice(0, 5)
    .map((c) => `${c.claim} [${c.releaseStatus}]`);

  const proposal = {
    proposalId: `PROP-${lead.leadId}-${crmState.proposals.length + 1}`,
    leadId: lead.leadId,
    institutionName: lead.institutionName,
    segment: lead.segment,
    expectedAnnualContractUSD: lead.expectedAnnualContractUSD,
    demoUrl: lead.demoUrl,
    verifiedCapabilitiesCited: operationalClaims.length
      ? operationalClaims
      : [
          "Shared Double-Entry Accounting Engine & Trial Balance Reconciliation [Operational and verified]",
          "Digital Enterprise Passport with Zero-PII QR & Revocable Consent [Operational and verified]",
          "Isolated Credit Union / Co-op / HoReCa Demonstration Environment [Demonstration only]",
        ],
    status: "draft_awaiting_human_approval",
    sentExternally: false,
    disclaimer: "Fictional demonstration proposal — requires authorized human approval before external outreach.",
    createdAt: new Date().toISOString(),
  };
  crmState.proposals.unshift(proposal);
  return proposal;
}

export function generateDigitalMarketingCampaignDraft(crmState, { workspace = "green", channel = "WhatsApp", language = "en", budgetUSD = 0 } = {}) {
  const supportedChannels = ["Facebook", "Instagram", "LinkedIn", "WhatsApp", "YouTube", "Email", "Website", "SEM"];
  const ch = supportedChannels.includes(channel) ? channel : "WhatsApp";
  const headlines = {
    en: `GFP-Grow, Finance Prosper ${workspace.toUpperCase()} — Caribbean Green & Blue Enterprise OS`,
    lc: `GFP-Grow, Finance Prosper ${workspace.toUpperCase()} — Zouti Dijital pou Agrikiltè épi Péchè Sent Lisi`,
    fr: `GFP-Grow, Finance Prosper ${workspace.toUpperCase()} — Plateforme Caraïbe pour l'Économie Verte et Bleue`,
    es: `GFP-Grow, Finance Prosper ${workspace.toUpperCase()} — Plataforma Caribeña para la Economía Verde y Azul`,
  };
  const draft = {
    campaignId: `CMP-${Date.now().toString(36).toUpperCase()}-${crmState.campaignDrafts.length + 1}`,
    workspace,
    channel: ch,
    language,
    headline: headlines[language] || headlines.en,
    requestedBudgetUSD: Number(budgetUSD || 0),
    adSpendAuthorized: false,
    publishedExternally: false,
    status: "pending_human_marketing_approval",
    createdAt: new Date().toISOString(),
  };
  crmState.campaignDrafts.unshift(draft);
  return draft;
}

// ── PROMPT 64: SAAS SUBSCRIPTION, COST & PROFITABILITY ENGINE ────────────────
export const SAAS_SUBSCRIPTION_PACKAGES = [
  {
    id: "community",
    name: "Community",
    monthlyUSD: 0,
    annualUSD: 0,
    aiMonthlyTokenAllowance: 50000,
    features: ["Public AskJACS AI advisory", "Basic calculators", "Selected training resources", "Vision-First Accessibility (Always Protected)"],
    entitlements: { maxFarmsOrVessels: 1, advancedAccounting: false, institutionalReporting: false, accessibilityProtected: true },
  },
  {
    id: "producer",
    name: "Producer",
    monthlyUSD: 5,
    annualUSD: 50,
    aiMonthlyTokenAllowance: 250000,
    features: ["Farm or fisheries ERP", "Basic AI bookkeeping", "Digital Enterprise Passport", "Financing readiness", "Offline PWA Sync"],
    entitlements: { maxFarmsOrVessels: 2, advancedAccounting: true, institutionalReporting: false, accessibilityProtected: true },
  },
  {
    id: "professional",
    name: "Professional",
    monthlyUSD: 15,
    annualUSD: 150,
    aiMonthlyTokenAllowance: 750000,
    features: ["Advanced accounting & bank rec", "Multiple farms or vessels", "Inventory & crew payroll", "IoT & Equipment Marketplace", "Advanced analytics"],
    entitlements: { maxFarmsOrVessels: 10, advancedAccounting: true, institutionalReporting: false, accessibilityProtected: true },
  },
  {
    id: "institutional",
    name: "Institutional",
    monthlyUSD: 1500, // Configurable illustrative negotiated baseline
    annualUSD: 15000,
    aiMonthlyTokenAllowance: 5000000,
    features: ["Credit union / Co-op / Gov / Buyer workspaces", "API & Emortelle integration", "Bulk onboarding", "Dedicated training & SLA support"],
    entitlements: { maxFarmsOrVessels: 500, advancedAccounting: true, institutionalReporting: true, accessibilityProtected: true },
  },
];

export function evaluateSubscriptionEntitlement(packageId, { aiTokensUsedThisMonth = 0 } = {}) {
  const pkg = SAAS_SUBSCRIPTION_PACKAGES.find((p) => p.id === packageId) || SAAS_SUBSCRIPTION_PACKAGES[0];
  const aiQuotaReached = aiTokensUsedThisMonth >= pkg.aiMonthlyTokenAllowance;
  return {
    packageId: pkg.id,
    packageName: pkg.name,
    aiQuotaReached,
    aiRateLimitedGracefully: aiQuotaReached,
    // MANDATORY PROMPT 64 GUARD: Never silently degrade accessibility on AI quota exhaustion
    visionFirstAccessibilityActive: true,
    voiceNavigationActive: true,
    screenReaderSemanticsActive: true,
    accessibilityNeverDegradedOnAiQuota: true,
  };
}

export function runSaasProfitabilitySimulation(params = {}) {
  const {
    farmersCount = 1000,
    fisheriesCount = 500,
    creditUnionsCount = 5,
    cooperativesCount = 10,
    commercialBuyersCount = 20,
    institutionalProgrammesCount = 2,
    producerPriceUSD = 5,
    professionalPriceUSD = 15,
    professionalSharePct = 0.25,
    sponsoredSharePct = 0.20, // Sponsored by Ministries/Co-ops at discounted institutional rate ($3.50/seat)
    sponsoredRateUSD = 3.5,
    creditUnionMonthlyUSD = 1500,
    cooperativeMonthlyUSD = 450,
    buyerMonthlyUSD = 350,
    programmeMonthlyUSD = 2500,
    monthlyChurnPct = 3.0,
    aiCostMultiplier = 1.0,
    marketplaceFeeMonthlyUSD = 1250,
    trainingImplementationMonthlyUSD = 1800,
  } = params;

  const totalProducers = farmersCount + fisheriesCount; // 1,500
  const sponsoredSeats = Math.round(totalProducers * sponsoredSharePct);
  const remainingProducers = totalProducers - sponsoredSeats;
  const professionalSeats = Math.round(remainingProducers * professionalSharePct);
  const producerSeats = remainingProducers - professionalSeats;

  const producerMrrUSD = producerSeats * producerPriceUSD;
  const professionalMrrUSD = professionalSeats * professionalPriceUSD;
  const sponsoredMrrUSD = sponsoredSeats * sponsoredRateUSD;
  const creditUnionMrrUSD = creditUnionsCount * creditUnionMonthlyUSD;
  const cooperativeMrrUSD = cooperativesCount * cooperativeMonthlyUSD;
  const buyerMrrUSD = commercialBuyersCount * buyerMonthlyUSD;
  const programmeMrrUSD = institutionalProgrammesCount * programmeMonthlyUSD;

  const mrrUSD = Number(
    (
      producerMrrUSD +
      professionalMrrUSD +
      sponsoredMrrUSD +
      creditUnionMrrUSD +
      cooperativeMrrUSD +
      buyerMrrUSD +
      programmeMrrUSD
    ).toFixed(2)
  );
  const grossMonthlyRevenueUSD = Number((mrrUSD + marketplaceFeeMonthlyUSD + trainingImplementationMonthlyUSD).toFixed(2));
  const arrUSD = Number((mrrUSD * 12).toFixed(2));

  // Unit-economics infrastructure & AI cost breakdown
  const totalTenants = totalProducers + creditUnionsCount + cooperativesCount + commercialBuyersCount + institutionalProgrammesCount;
  const firebaseHostingFirestoreFunctionsUSD = Number((totalTenants * 0.28 + 180).toFixed(2));
  const aiTokensVoiceOcrUSD = Number(((totalProducers * 0.42 + (creditUnionsCount + cooperativesCount + commercialBuyersCount + institutionalProgrammesCount) * 8.5) * aiCostMultiplier).toFixed(2));
  const messagingAndApiUSD = Number((totalTenants * 0.14).toFixed(2));
  const supportOperationsUSD = Number((totalTenants * 0.35 + 650).toFixed(2));
  const totalCogsMonthlyUSD = Number((firebaseHostingFirestoreFunctionsUSD + aiTokensVoiceOcrUSD + messagingAndApiUSD + supportOperationsUSD).toFixed(2));
  const fixedOpexMonthlyUSD = 6500; // Core engineering, compliance & sales team baseline

  const grossProfitMonthlyUSD = Number((grossMonthlyRevenueUSD - totalCogsMonthlyUSD).toFixed(2));
  const grossMarginPct = Number(((grossProfitMonthlyUSD / Math.max(1, grossMonthlyRevenueUSD)) * 100).toFixed(1));
  const netOperatingMonthlyUSD = Number((grossProfitMonthlyUSD - fixedOpexMonthlyUSD).toFixed(2));
  const contributionMarginPct = Number((((mrrUSD - totalCogsMonthlyUSD) / Math.max(1, mrrUSD)) * 100).toFixed(1));

  const arpuUSD = Number((mrrUSD / Math.max(1, totalTenants)).toFixed(2));
  const cacUSD = 42.5;
  const churnDecimal = Math.max(0.005, monthlyChurnPct / 100);
  const ltvUSD = Number(((arpuUSD * (grossMarginPct / 100)) / churnDecimal).toFixed(2));
  const ltvToCac = Number((ltvUSD / cacUSD).toFixed(2));
  const infraCostPerTenantUSD = Number((totalCogsMonthlyUSD / Math.max(1, totalTenants)).toFixed(2));
  const breakEvenTenants = Math.ceil(fixedOpexMonthlyUSD / Math.max(0.5, arpuUSD - infraCostPerTenantUSD));

  // 3-Year Projections (Conservative / Base / Growth)
  const build3Yr = (y1Mult, y2Mult, y3Mult) => ({
    year1ArrUSD: Number((arrUSD * y1Mult).toFixed(0)),
    year2ArrUSD: Number((arrUSD * y2Mult).toFixed(0)),
    year3ArrUSD: Number((arrUSD * y3Mult).toFixed(0)),
  });

  return {
    cohort: {
      farmersCount,
      fisheriesCount,
      creditUnionsCount,
      cooperativesCount,
      commercialBuyersCount,
      institutionalProgrammesCount,
      totalTenants,
      producerSeats,
      professionalSeats,
      sponsoredSeats,
    },
    revenue: {
      mrrUSD,
      arrUSD,
      grossMonthlyRevenueUSD,
      byPackageUSD: {
        producer: producerMrrUSD,
        professional: professionalMrrUSD,
        sponsored: sponsoredMrrUSD,
        institutional: creditUnionMrrUSD + cooperativeMrrUSD + buyerMrrUSD + programmeMrrUSD,
      },
      byEnterpriseTypeUSD: {
        farmers: Number(((producerMrrUSD + professionalMrrUSD + sponsoredMrrUSD) * (farmersCount / Math.max(1, totalProducers))).toFixed(2)),
        fisheries: Number(((producerMrrUSD + professionalMrrUSD + sponsoredMrrUSD) * (fisheriesCount / Math.max(1, totalProducers))).toFixed(2)),
        creditUnions: creditUnionMrrUSD,
        cooperatives: cooperativeMrrUSD,
        commercialBuyers: buyerMrrUSD,
        programmes: programmeMrrUSD,
      },
      byCountryUSD: {
        "Saint Lucia": Number((mrrUSD * 0.45).toFixed(2)),
        Grenada: Number((mrrUSD * 0.18).toFixed(2)),
        Dominica: Number((mrrUSD * 0.15).toFixed(2)),
        "Saint Vincent & the Grenadines": Number((mrrUSD * 0.12).toFixed(2)),
        "Wider CARICOM": Number((mrrUSD * 0.10).toFixed(2)),
      },
    },
    costs: {
      firebaseHostingFirestoreFunctionsUSD,
      aiTokensVoiceOcrUSD,
      messagingAndApiUSD,
      supportOperationsUSD,
      totalCogsMonthlyUSD,
      fixedOpexMonthlyUSD,
      infraCostPerTenantUSD,
    },
    unitEconomics: {
      arpuUSD,
      cacUSD,
      ltvUSD,
      ltvToCac,
      monthlyCustomerChurnPct: monthlyChurnPct,
      monthlyRevenueChurnPct: Number((monthlyChurnPct * 0.72).toFixed(2)),
      grossProfitMonthlyUSD,
      grossMarginPct,
      contributionMarginPct,
      netOperatingMonthlyUSD,
      breakEvenTenants,
      isProfitable: netOperatingMonthlyUSD > 0,
    },
    threeYearProjections: {
      conservative: build3Yr(0.75, 1.25, 1.85),
      base: build3Yr(1.0, 2.1, 3.6),
      growth: build3Yr(1.25, 3.0, 5.8),
    },
  };
}

export function postSubscriptionBillingToGL(book, { invoiceRef = "SUB-2026-12", cashCollectedUSD = 0, recognizedMrrUSD = 0, fxToXcd = 2.7, date = "2026-12-21" } = {}) {
  const ensure = (code, name, type, normal) => {
    if (!book.accounts.some((a) => a.code === code)) {
      book.accounts.push({ code, name, type, normal });
    }
  };
  ensure("2250", "Deferred Subscription Revenue", "liability", "credit");
  ensure("4300", "SaaS Subscription Revenue", "revenue", "credit");

  const cashMinor = toMinor(Number((cashCollectedUSD * fxToXcd).toFixed(2)));
  const recMinor = toMinor(Number((recognizedMrrUSD * fxToXcd).toFixed(2)));
  const deferredMinor = Math.max(0, cashMinor - recMinor);
  const lines = [
    { accountCode: "1010", debitMinor: cashMinor, creditMinor: 0, memo: "SaaS subscription cash receipts" },
    { accountCode: "4300", debitMinor: 0, creditMinor: Math.min(cashMinor, recMinor), memo: "Recognized monthly SaaS revenue" },
    ...(deferredMinor > 0 ? [{ accountCode: "2250", debitMinor: 0, creditMinor: deferredMinor, memo: "Annual/prepaid deferred revenue" }] : []),
  ];
  return postJournal(book, {
    entryDate: date,
    description: `SaaS Subscription Billing & Deferred Revenue (${invoiceRef})`,
    party: "GFP-Grow, Finance Prosper Subscribers",
    source: "ai_confirmed",
    lines,
    idempotencyKey: `saas-sub:${invoiceRef}`,
  });
}
