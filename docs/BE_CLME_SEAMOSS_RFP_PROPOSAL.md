# BE-CLME+ Activity 1.1.2.3 — Technical & Financial Proposal

**Consultancy Title:** Design, Pilot and Evaluate a Sea Moss Traceability Demonstration System in Saint Lucia  
**Project:** Promoting National Blue Economy Priorities Through Marine Spatial Planning in the Caribbean Large Marine Ecosystem Plus (BE-CLME+ / GEF Project ID 10211)  
**Executing Agency:** Caribbean Regional Fisheries Mechanism (CRFM) Secretariat  
**GEF Co-Implementing Agencies:** Development Bank of Latin America and the Caribbean (CAF) & Food and Agriculture Organization of the United Nations (FAO)  
**Beneficiary Jurisdiction:** Saint Lucia — Department of Fisheries (Ministry of Agriculture, Fisheries, Food Security and Rural Development)  
**Proposing Consortium:** **The OECS Trading & Investment Company LLC** (Developer of *GFP-Grow, Finance Prosper*) with **The OECS AI Institute** (Capacity Development & Digital Extension Partner)  
**Submission Target:** `jobs@crfm.int` and `secretariat@crfm.int` *(Note: Verify acceptance/extension of the 18 December 2026 TOR date with CRFM Secretariat prior to transmission.)*  

---

## Live Interactive Proof-of-Concept (Already Built & Deployed on Staging)

Unlike a purely conceptual bid, our consortium has engineered a live, working Saint Lucia Sea Moss Traceability Proof-of-Concept inside **GFP-Grow, Finance Prosper** (Powered by The OECS AI Institute), hosted on an isolated staging environment using clearly labeled fictional Saint Lucia pilot data:

- **Live Sea Moss Traceability Module:** https://askfordy--agriforte-staging-lxnac1a5.web.app/?view=seamoss
- **Direct Public QR Scan Verification Demo (Zero PII):** https://askfordy--agriforte-staging-lxnac1a5.web.app/?view=seamoss&batch=SLU-VA-VF01-20261218-GEL-01
- **Print/PDF-Ready Formatted Proposal:** https://askfordy--agriforte-staging-lxnac1a5.web.app/docs/seamoss-rfp-proposal.html

> **Demo Integrity Notice:** All pre-populated pilot farmers, Praslin Bay / Savannes Bay / Eau Piquant / Vieux Fort records, and buyer records in the staging demonstration are fictional demonstration data created strictly to illustrate system capability. No endorsement by CRFM, CAF, FAO, or the Government of Saint Lucia is implied prior to contract award.

---

## 1. Executive Summary & Strategic Alignment (TOR Section 1 & 3.1)

Saint Lucia is a regional leader in cultivated sea moss (*Eucheuma cottonii* and native *Gracilaria* spp.) across coastal clusters including **Praslin Bay, Savannes Bay (PSEPA), Eau Piquant, Laborie, Vieux Fort, and Micoud**. Sustaining premium access to domestic hospitality, CARICOM retail, and international nutraceutical/cosmetic export markets requires verifiable **farm-to-market traceability**, food safety compliance, and low-cost sustainability beyond the life of donor funding.

Our proposed solution directly operationalizes Saint Lucia's national blue-economy policy framework:
- **National Ocean Policy & Indicative Policy Framework for Action (NOP-IPFA, 2025)**
- **2026 Saint Lucia Sea Moss Value Chain Development Plan**
- **FISHAdapt** & **GCAF (Global Climate Change Alliance / Climate Adaptation)** initiatives
- **Saint Lucia Bureau of Standards (SLBS)** food-safety/GMP requirements, **Export Saint Lucia**, and **Pointe Sable Environmental Protection Area (PSEPA)** co-management rules.

### Key Architectural Differentiators

1. **Zero-Subscription Internally Managed QR Engine (TOR 3.4 & Footnote 2):** Pure internal ISO/IEC 18004 QR SVG generation embedded directly into the platform (`US$0/year` ongoing QR vendor fees, zero third-party SaaS lock-in, offline-printable thermal/sheet labels).
2. **Full 10-Stage CTE & KDE Matrix (TOR 3.2b & 3.3):** Tracks every Critical Tracking Event from Production Site → Cultivation → Harvest → Collection/Aggregation → Washing → Drying → Storage → Processing/Value Addition (Dried, Gel, Powder, Drinks, Capsules, Cosmetics) → Packaging & Internal QR → Distribution/Market.
3. **Multi-Plot Aggregation & Value-Addition Lineage DAG:** Supports many-to-one aggregation (e.g., Praslin Bay + Savannes Bay harvests combined at a Vieux Fort drying/processing hub) and one-to-many transformation into distinct retail and export product SKUs.
4. **Offline-First Rural Field & Water Accessibility:** Full IndexedDB offline queue, waterproof paper CTE backup sheet generator for zero-signal coastal plots, Saint Lucian Kwéyòl / English / French / Spanish support, and WCAG AAA Voice-First accessibility for visually impaired or hands-wet coastal operators.
5. **Zero-PII Public Buyer Verification:** Scanning any batch QR displays verified species, bay/origin cluster, harvest/processing dates, GMP moisture & drying checks, and certification status—without exposing farmer phone numbers, personal addresses, or financial records.
6. **Sub-Second Mock Recall & Open Handover (TOR 3.6 & 7.0):** Documented recursive trace-back & trace-forward engine with KDE completeness audit and one-click open-format CSV/JSON handover to CRFM and the Department of Fisheries.

---

## 2. Technical Methodology & 1-to-1 Deliverables Matrix (TOR Sections 3, 4 & 5)

| Product | Deliverable Description | Due | Payment % | Fee + Direct (US$) |
| :--- | :--- | :---: | :---: | :---: |
| **Product 1** | Inception Report, Stakeholder Engagement Plan & Gender/Youth Inclusion Protocol | Month 0.5 | 15% | US$16,950 |
| **Product 2** | Value Chain & Baseline Assessment + Functional/Technical Architecture (10-Stage CTE/KDE Matrix & Data Governance Framework) | Month 2.5 | 20% | US$22,600 |
| **Product 3** | Configured Digital Traceability System (Offline PWA + Zero-Fee Internal QR Engine) & Equipment Specifications (≥3 Suppliers per Item) | Month 3.5 | 15% | US$16,950 |
| **Product 4** | Field Deployment, Capacity Building Workshops (Women, Youth, Co-ops, DoF/SLBS) & Training Manuals (English & Kwéyòl Quick Guides) | Month 6.5 | 15% | US$16,950 |
| **Product 5** | Pilot Operations Report, Mock Recall & Trace-Back/Trace-Forward Audit Report & KPI Performance Evaluation | Month 7.5 | 25% | US$28,250 |
| **Product 6** | Final Evaluation, National Scale-Up & Regional CRFM Replication Blueprint + Cost-Recovery Sustainability Plan | Month 8.0 | 10% | US$11,300 |
| **Product 7** | Full Technical & Open-Data Handover Package (Source Code, Schemas, QR Structures, Open CSV/JSON Datasets, Editable Office Files) | Month 8.0 | *Incl. in P6* | — |
| **Product 8** | Knowledge Products (Executive Policy Brief, Case Study & Field Video/Visual Demonstration Pack) | Month 8.0 | *Incl. in P6* | — |
| **TOTAL** | **Complete 8-Month Turnkey Consultancy (Tax-Inclusive)** | **8 Months** | **100%** | **US$113,000** |

---

## 3. Eight-Month Implementation Schedule (Gantt Summary)

- **Month 1 (M0.1–M1.0):** Kickoff with CRFM PMU, Department of Fisheries, PSEPA & Sea Moss Farmers' Associations; baseline site visits (Praslin Bay, Savannes Bay, Eau Piquant, Vieux Fort); submit **Product 1 (M0.5)**.
- **Months 2–2.5:** Value-chain mapping across farmers, aggregators, processors, SLBS & Export Saint Lucia; finalize 10-stage CTE/KDE matrix, role-based governance & privacy controls; submit **Product 2 (M2.5)**.
- **Months 2.5–3.5:** Configure Saint Lucia production instance, internally managed QR ID generator, waterproof paper CTE fallback forms, and 3-supplier equipment procurement dossier (thermal QR printers, waterproof tablets, moisture meters, stainless digital scales, refractometers, waterproof labels) for CRFM RFQ execution; submit **Product 3 (M3.5)**.
- **Months 4–6.5:** Live 3-month field pilot across 2–3 coastal clusters (target ≥40% women and youth operators); deliver hands-on training in English and Saint Lucian Kwéyòl; onboard processors, hospitality buyers, and exporters; submit **Product 4 (M6.5)**.
- **Months 6.5–7.5:** Execute formal independent trace-back, trace-forward, and simulated recall drills; evaluate KDE capture completeness, processing yield accuracy, and buyer scan engagement; submit **Product 5 (M7.5)**.
- **Months 7.5–8.0:** National validation workshop in Saint Lucia; finalize CRFM regional replication roadmap, sustainability plan, open source/data handover to Department of Fisheries, and policy brief; submit **Products 6, 7 & 8 (M8.0)**.

---

## 4. Proposed Equipment Specification Summary (TOR 3.5 — CRFM Procurement Support)

*Note: In compliance with TOR 3.5, CRFM/PMU executes formal RFQ procurement using our neutral technical specifications (≥3 qualified regional/international suppliers per item), and all equipment is formally inventoried and handed over to the Department of Fisheries.*

1. **Rugged Waterproof Field Tablets (IP68, Android, 4G/GPS)** — Qty: 4 — Est. US$1,600 (Suppliers: Samsung Galaxy Tab Active5, Ulefone Armor Pad, Panasonic Toughbook / Regional Caribbean IT distributors)
2. **Portable Direct-Thermal Bluetooth QR Label Printers** — Qty: 3 — Est. US$1,050 (Suppliers: Zebra ZQ310+, Brother RJ-3230B, Bixolon SPP-R310)
3. **Waterproof Synthetic Thermal QR Roll Labels (Salt/Moisture Resistant)** — Qty: 20 rolls — Est. US$450 (Suppliers: Zebra Z-Ultimate 3000T, Brady B-427/B-430, ULINE Weatherproof Polypropylene)
4. **Digital Moisture Meters for Dried Sea Moss (GMP Target ≤15–18% MC)** — Qty: 4 — Est. US$720 (Suppliers: Extech MO290, Delmhorst J-2000, Wagner Orion)
5. **Stainless-Steel Washdown Digital Weighing Scales (IP67, 30–60 kg)** — Qty: 4 — Est. US$1,120 (Suppliers: Ohaus Defender 3000 Washdown, Adam Equipment Aqua/GBK-W, CAS SW-1W)
6. **Optical Salinity Refractometers (0–100 ppt, ATC) & Waterproof Field Pouches** — Qty: 4 kits — Est. US$360 (Suppliers: Hanna Instruments HI96822, Vee Gee STX-3, Atago MASTER-S/MillM)

---

## 5. Multidisciplinary Consultancy Team (TOR 9.2–9.4)

| Role | Core Qualification & Responsibilities | Gender / Regional Lens |
| :--- | :--- | :--- |
| **1. Team Leader / Fisheries & Aquaculture Value-Chain Specialist** | Lead institutional liaison with CRFM, Department of Fisheries, PSEPA, SLBS & Export Saint Lucia; value-chain baseline, NOP-IPFA alignment, mock recall evaluation, and regional replication roadmap. | Caribbean / OECS fisheries & sea moss value-chain leadership |
| **2. Traceability & Digital Systems Architect** | Lead software architecture, 10-stage CTE/KDE database design, offline PWA sync, internally managed zero-subscription QR engine, cybersecurity/privacy controls, and open handover to DoF. | Enterprise agricultural & blue-economy software engineering |
| **3. Food Safety, Quality & SLBS/GMP Compliance Specialist** | Define washing, solar-drying moisture checks, sanitation, packaging hygiene, batch-lot recall SOPs, and alignment with SLBS and export buyer requirements. | HACCP/GMP & Caribbean agro-processing food safety |
| **4. Field Extension, Training & Gender/Youth Inclusion Lead** | Conduct Saint Lucia coastal field missions, co-design English & Saint Lucian Kwéyòl field guides, ensure ≥40% women & youth participation, and verify farmer/processor usability. | Saint Lucia community extension & inclusive capacity building |

*(Attach signed CVs in Annex A before PDF submission.)*

---

## 6. Financial Proposal Summary (Tax-Inclusive — TOR Section 8 & 10.2)

| Budget Category | Basis of Estimate | Total (US$) |
| :--- | :--- | :---: |
| **A. Professional Fees (80% Ceiling)** | | |
| Team Leader / Value-Chain Specialist | 48 person-days @ US$650/day | US$31,200 |
| Traceability & Digital Systems Architect | 44 person-days @ US$600/day | US$26,400 |
| Food Safety & SLBS/GMP Specialist | 28 person-days @ US$550/day | US$15,400 |
| Field Extension, Training & Gender/Youth Lead | 34.8 person-days @ US$511.49/day (35 days rounded) | US$17,400 |
| **Subtotal A — Professional Fees** | **155 person-days** | **US$90,400** |
| **B. Travel, Field Missions, Workshops & Pilot Support (20% Ceiling)** | | |
| 2+ Saint Lucia In-Country Field Missions (Airfare, Per Diem, Local Coastal Transport) | Praslin, Savannes Bay, Eau Piquant, Vieux Fort, Castries | US$9,800 |
| Stakeholder Co-Design, Training & National Validation Workshops (3 Workshops) | Venue, catering, bilingual English/Kwéyòl print kits, waterproof paper forms | US$5,600 |
| Pilot Technical Support, Demo Consumables & Contingency / Applicable Taxes | Test labels, data SIMs for pilot farmers, hardware testing & taxes | US$7,200 |
| **Subtotal B — Direct Expenses & Missions** | | **US$22,600** |
| **GRAND TOTAL (TAX-INCLUSIVE)** | **Strictly Within TOR US$113,000 Ceiling** | **US$113,000** |

*Note: Dedicated pilot hardware procured by CRFM via RFQ under TOR 3.5 is specified by the consultancy team with ≥3 suppliers per item; where pilot consumables or demo hardware kits are authorized under the reimbursable allocation, full original receipts and a Department of Fisheries handover inventory will be provided.*

---

## 7. Mandatory Declarations & Pre-Submission Checklist (TOR Section 10)

### Formal Declarations
- **Availability:** The OECS Trading & Investment Company LLC and all proposed key experts confirm full availability for the 8-month implementation schedule, including at least two in-country missions to Saint Lucia.
- **No Conflict of Interest:** Neither the firm nor any proposed team member has any conflict of interest with CRFM, CAF, FAO, the Government of Saint Lucia, or competing suppliers of traceability equipment.
- **Intellectual Property & Open Handover (TOR 7.0):** All project deliverables, datasets, source code customizations, QR code structures, and editable Office/CSV files produced under this consultancy shall be transferred cleanly to CRFM and the Government of Saint Lucia (Department of Fisheries) with zero recurring QR licensing fees.

### Pre-Submission Action Checklist (Complete Before Sending PDF to CRFM)
- [ ] **Confirm Deadline Status:** Confirm with `jobs@crfm.int` and `secretariat@crfm.int` whether the 18 December 2026 deadline in the TOR has been extended or remains open for late/revised receipt.
- [ ] **Insert Team Member Names & Signed CVs:** Populate actual expert names and attach 2–4 page CVs + signed availability letters in Annex A.
- [ ] **Insert Legal Registration & Tax Details:** Add OECS Trading & Investment Company LLC registration number, authorized signatory name, title, date, and company stamp/signature.
- [ ] **Export Final PDF:** Open `https://askfordy--agriforte-staging-lxnac1a5.web.app/docs/seamoss-rfp-proposal.html`, click **Print / Save PDF**, and merge with Annex A (CVs) into a single submission PDF.
