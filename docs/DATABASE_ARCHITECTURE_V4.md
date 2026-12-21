# AgriForté V4.0 — Database Architecture & Data Dictionary

**Platform:** AgriForté Green & Blue Economy Commercial Edition (Prompts 01–65)  
**Database Engine:** Google Cloud Firestore (Multi-Tenant Isolated Collections) + Client IndexedDB Encrypted Offline Vault  
**Authoritative Ledger Rule:** Every financial transaction across Green Farms, Blue Fisheries, Aquaculture, Equipment Sharing, Cooperatives, Marketplace, Credit Unions, and SaaS Subscriptions posts balanced double-entry journals (`DR === CR` in integer minor units) to the single authoritative GL schema.

---

## 1. Multi-Tenant & Security Architecture

- **Tenant Boundary:** Every institutional and enterprise document carries `tenantId` (e.g., `laborie-demo`, `slu-pilot-demo`) and `ownerId`. Firestore Security Rules and Cloud Functions (`workspaceAuth.ts`, `creditUnionCore.ts`, `greenBlueCore.ts`, `commercialV4Core.ts`) enforce server-side RBAC, Maker-Checker segregation of duties, and strict cross-tenant read/write denial.
- **Privacy by Design:** Public QR verification payloads (`Digital Enterprise Passport`, `Cold-Chain Batch Traceability`) and IoT / Disaster evidence packages strip personal PII (`phone`, `email`, `nationalId`, exact `lat/lng` farm/fishing-ground coordinates).
- **Offline-First Sync:** Mobile PWA caches core assets in Service Worker (`agriforte-shell-v30`) and queues offline farm, catch, expense, and telemetry records with deterministic `idempotencyKey` hashes to guarantee zero duplicate GL postings on reconnection.

---

## 2. Core Firestore Collection & Subcollection Dictionary

| Collection Path | Primary Purpose | Key Fields & Data Types | Prompt Scope |
|---|---|---|---|
| `users/{userId}` | Identity, profile, roles, language, Vision-First preferences, subscription | `name`, `email`, `phone`, `country`, `parish`, `role`, `tenantId`, `language` (`en\|lc\|fr\|es`), `visionFirstEnabled` (bool), `subscription{plan,status,provider,expiresAt}`, `createdAt` | P01, P14, P15, P32, P64 |
| `users/{userId}/usage/{YYYY-MM}` | AI & visual tele-consult quota tracking (never degrades accessibility) | `teleConsultCount`, `aiTokensUsed`, `lastConsultAt`, `accessibilityProtected: true` | P31, P64 |
| `tenants/{tenantId}` | Multi-tenant institutional configuration (Credit Unions, Co-ops, Ministries) | `name`, `sector`, `jurisdiction`, `isFictionalDemo`, `enabledModules[]`, `complianceProfile`, `createdAt` | P35, P56, P60 |
| `tenants/{tenantId}/onboardingPlans/{planId}` | Autonomous AI onboarding proposals & reversible activation snapshots | `enterpriseProfile{}`, `chartOfAccounts[]`, `taxSettings{}`, `status`, `duplicateDetected`, `rollbackSnapshot{}`, `auditTrail[]` | P56 |
| `tenants/{tenantId}/documentIngestions/{ingestionId}` | OCR/CSV/QuickBooks/Sage migrations & source-document lineage | `sourceDocId`, `sourceHash`, `documentType`, `proposedJournal{}`, `validationReport{}`, `approvedBy`, `postedJournalId`, `status` | P57 |
| `farms/{farmId}` | Agricultural & livestock enterprises (Green) | `ownerId`, `tenantId`, `name`, `parish`, `country`, `acreage`, `primaryCrops[]`, `creditReadinessScore`, `dscrDrought` | P02, P36 |
| `farms/{farmId}/cropCycles/{cycleId}` | Crop production cycles & budgets | `cropName`, `variety`, `plotSize`, `startDate`, `expectedHarvestDate`, `status` | P02, P28 |
| `farms/{farmId}/glJournals/{journalId}` | **Single Authoritative Double-Entry General Ledger** | `date`, `memo`, `reference`, `idempotencyKey`, `lines[{accountCode,debitMinor,creditMinor}]`, `periodKey`, `locked`, `reversedBy`, `metadata{}` | P03–P06, P36–P65 |
| `farms/{farmId}/teleConsultations/{consultId}` | Multimodal Live Tele-Agronomy & Tele-Vet exam records | `subjectMode`, `photoRefs[]`, `triageAnswers{}`, `severity`, `prescriptionCard{}`, `status`, `followUpDate` | P29–P31 |
| `blueEnterprises/{enterpriseId}` | Fisheries, vessel owners, aquaculture & seamoss enterprises (Blue) | `ownerId`, `tenantId`, `enterpriseType`, `parish`, `landingSite`, `vessels[]`, `licences[]`, `maintenanceReserveXCD` | P37–P40 |
| `blueEnterprises/{enterpriseId}/fishingTrips/{tripId}` | Catch landings, fuel/ice expenses, crew shares & trip profitability | `vesselId`, `departureAt`, `returnAt`, `species`, `catchLb`, `spoilageLb`, `grossSalesXCD`, `crewSplitRule{}`, `postedJournalId`, `idempotencyKey` | P37, P48 |
| `blueEnterprises/{enterpriseId}/aquacultureCycles/{cycleId}` | Seamoss & fish pond cycles, stocking, FCR & water quality | `species`, `stockingUnits`, `feedKg`, `dryOrHarvestKg`, `fcr`, `costPerKgXCD`, `mortalityPct`, `waterQualityLogs[]` | P38 |
| `passports/{passportId}` | Digital Farm & Blue Enterprise Passports + consent grants | `enterpriseId`, `tenantId`, `verificationBadges[]`, `publicQrHash`, `publicQrContainsPii: false`, `consents[{granteeId,expiresAt,revokedAt}]` | P08, P35, P39 |
| `creditUnionPortfolios/{tenantId}/loans/{loanId}` | Institutional loans, Maker-Checker decisions & Mock Emortelle links | `memberId`, `productCode`, `principalXCD`, `ratePct`, `termMonths`, `createdBy`, `approvedBy`, `emortelleRef`, `parBucket`, `schedule[]` | P35, P43 |
| `cooperatives/{coopId}/settlements/{settlementId}` | Cooperative aggregation, 6% common-cost allocations & member payouts | `coopId`, `period`, `commonCostPct`, `memberLines[{memberId,grossXCD,deductionXCD,netXCD}]`, `approvedBy`, `postedJournalId` | P44 |
| `marketplaceListings/{listingId}` | Farm-to-Hotel, Boat-to-Hotel & retail produce/seafood inventory | `sellerId`, `territory`, `parish`, `title`, `category`, `status`, `readyDate`, `qtyAvailable`, `priceXCD`, `grade`, `sku` | P18, P19, P45 |
| `marketplaceOrders/{orderId}` | Commercial POs, reservations, deliveries & disputes | `listingId`, `buyerId`, `sellerId`, `items[]`, `totalXCD`, `status`, `paymentStatus`, `batchLotId` | P19, P45 |
| `traceabilityLots/{lotId}` | Cold-chain batch traceability & zero-PII QR verification | `enterpriseId`, `originParish`, `yieldPct`, `tempReadingsC[]`, `thresholdMaxC`, `complianceStatus`, `recallFlag`, `publicQrHash` | P46 |
| `equipmentListings/{listingId}` | Shared tractors, fishing vessels, gear & solar cold storage | `ownerId`, `category`, `rateModel`, `rateXCD`, `depositXCD`, `insuranceActive`, `inspectionPassed`, `requiredLicenceType`, `roiMetrics{}` | P58 |
| `equipmentReservations/{reservationId}` | Equipment rental lifecycle (reserve → handover → return → GL) | `listingId`, `renterId`, `operatorLicenceVerified`, `handoverChecklist{}`, `returnInspection{}`, `damageFeeXCD`, `postedJournalId` | P58 |
| `payments/{tenantId}/transactions/{txId}` | Vendor-neutral payment webhooks, partial settlements & refunds | `invoiceId`, `channel`, `amountXCD`, `providerFeeXCD`, `idempotencyKey`, `hmacVerified`, `reconciledToGl`, `postedJournalId`, `storesRawCardPan: false` | P59 |
| `regulatoryRules/{ruleId}` | 12-jurisdiction effective-dated tax, payroll & fisheries statutory rules | `jurisdiction`, `category`, `effectiveDate`, `expiryDate`, `ratePct`, `authoritativeSource`, `verificationStatus`, `version`, `approvalHistory[]` | P60 |
| `iotDevices/{deviceId}` | Registered precision Ag, marine & cold-chain sensors | `tenantId`, `deviceType`, `protocol` (`MQTT\|HTTPS`), `tokenHash`, `maskedLocation`, `thresholds{}`, `lastSeenAt`, `autonomousMarineControlAllowed: false` | P61 |
| `iotTelemetry/{packetId}` | Deduplicated telemetry readings & threshold anomaly alerts | `deviceId`, `timestamp`, `metrics{}` (raw GPS stripped), `alertsTriggered`, `simulated` | P61 |
| `insuranceReferrals/{referralId}` | Mock insurer quote referrals & co-op group applications (no live bind) | `enterpriseId`, `lineOfBusiness`, `coopGroupDiscountPct`, `estimatedPremiumXCD`, `boundLive: false` | P42 |
| `disasterAssessments/{incidentId}` | Pre-disaster inventories & masked-GPS post-disaster loss packages | `enterpriseId`, `eventType`, `maskedLocation`, `assetDamageXCD`, `yieldLossXCD`, `totalLossXCD`, `evidenceHash` | P51 |
| `grantOpportunities/{grantId}` | Verified vs. closed funding catalog & draft concept notes | `agency`, `status` (`open\|closed`), `deadline`, `isApprovedGrant: false` | P52, P63 |
| `mrvReports/{reportId}` | Pre-audit sustainability & emissions estimates (`0` carbon credits issued) | `enterpriseId`, `methodology`, `estimatedAvoidedCo2eTonnes`, `bycatchCompliancePct`, `carbonCreditsIssued: 0` | P53 |
| `supportTickets/{ticketId}` | Multilingual AI support interactions, escalations, SLA & CSAT | `tenantId`, `requesterRole`, `language`, `category`, `priority`, `slaHours`, `escalatedToHuman`, `costEstimateUSD`, `csatScore` | P62 |
| `commercialCrm/{leadId}` | Institutional pipeline, proposals, campaign drafts & consent suppression | `institutionName`, `segment`, `stage`, `expectedAnnualContractUSD`, `consentGranted`, `unsubscribed`, `humanApprovalRequired: true` | P63 |
| `saasBilling/{periodId}` | Subscription tiers, unit economics, AI/infra cost telemetry & deferred rev | `cohortCounts{}`, `mrrUSD`, `arrUSD`, `grossMarginPct`, `infraCostPerTenantUSD`, `ltvToCac`, `postedJournalId` | P64 |
| `marketingClaimsRegistry/{claimId}` | Permanent Marketing Claims Traceability Matrix (anti-unverified gate) | `claim`, `prompt`, `sourceRef`, `testCase`, `acceptanceResult`, `demoUrl`, `releaseStatus` | P65E |
| `encyclopedia/{entryId}` | Public read-only 36-profile Caribbean Crop & Livestock Knowledge Hub | `commonName`, `scientificName`, `domain`, `varieties[]`, `husbandry{}`, `pestsDiseases[]`, `repositoryLinks[]` | P16, P25–P27 |
