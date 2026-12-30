// Auto-extracted & deduplicated from AI-Powered Agricultural Extension Capacity Development Platform
export const ACADEMY_PLATFORM = {
  "scope": "Saint Lucia pilot edition for Ministries of Agriculture in the OECS and wider Caribbean",
  "intro": "Use field observation, farmer experience and approved technical guidance to make decisions. Use AI to prepare records, referral briefs, farmer messages and district reports. An accountable officer verifies drafts and authorises release.",
  "notice": "Original training curriculum informed by the resources listed. External providers issue their own credentials. This programme is prepared for Ministry adaptation and local approval.",
  "status": "Updated December 2026 (v4.6.3) — includes Module 15 on Automated Bank, Credit Union & ECPCGC Loan Packaging. Check external providers for latest certificate terms.",
  "totalHours": 53,
  "pathways": [
    {
      "id": "Core",
      "title": "Core practice",
      "desc": "Start here if you are new to extension or support field and district teams."
    },
    {
      "id": "Technical",
      "title": "Technical fieldwork",
      "desc": "Choose modules for crops, livestock, resilience or farm enterprise after the core."
    },
    {
      "id": "Supervisor",
      "title": "District supervision",
      "desc": "Audit records, track adoption and coach field teams after the core."
    },
    {
      "id": "Leadership",
      "title": "Ministry leadership",
      "desc": "Set AI controls and plan a pilot that another island can adapt."
    }
  ],
  "modules": [
    {
      "id": "01",
      "track": "Core",
      "hours": 2,
      "title": "AI and professional judgment",
      "roles": "All staff",
      "source": "FAO digital extension guide; GFRAS NELK",
      "objective": "Frame a useful prompt, redact inputs and review a draft before filing or sending it.",
      "lesson": "Begin with your field notebook. Mark each item as observed, reported by the farmer, or still to be verified. Give AI one task, the audience, the verified inputs and a clear output format. Ask it to show missing information. Read the draft against the notebook and record your approval and source date.",
      "case": "A farmer calls about wilting and offers to send a photo showing the farm entrance, vehicle plate and a child. The network drops repeatedly.",
      "practice": "Record the report offline under a case ID. Practise with synthetic details and ask for a follow-up checklist. Add data to an approved system when connectivity returns, following Ministry rules on consent and photo handling.",
      "prompt": "Use only these de-identified notes. Separate observations, farmer reports and gaps. Draft a six-question callback checklist in plain English. Mark any assumption and leave technical recommendations to the reviewing officer.",
      "evidence": "Redacted note, prompt, draft and three corrections with reasons.",
      "question": "The farmer's image contains identifiers. What goes to the practice AI?",
      "options": [
        "The full image if cropped later",
        "A synthetic, de-identified description",
        "The farm gate with number plate visible"
      ],
      "answer": 1,
      "explanation": "A synthetic description allows practice without disclosing the farmer's identity."
    },
    {
      "id": "02",
      "track": "Core",
      "hours": 3,
      "title": "Farm visits, records and follow-up",
      "roles": "Field officers, assistants and district clerks",
      "source": "GFRAS NELK; FAO digital extension guide",
      "objective": "Turn rough visit notes into a case record and a reliable follow-up queue.",
      "lesson": "Capture case ID, broad area, enterprise, observed issue, action agreed, owner and due date. Keep identifiers in the authorised case system. During a follow-up, record what changed and who confirmed closure. When syncing paper and digital notes, check for a duplicate case ID before creating a new record.",
      "case": "On a Choiseul field day, three calls and two visits arrive on paper. One call duplicates an open case and another case has no return date.",
      "practice": "Prepare a de-identified visit summary and a short list of cases due this week. Cross-check case IDs, assign owners and call back about the missing date.",
      "prompt": "Convert this anonymised visit log into a table with case ID, facts, open action, owner and due date. Flag potential duplicates and blanks. Preserve the original case IDs and use “unknown” for missing values.",
      "evidence": "Reconciled case table and a two-sentence handover.",
      "question": "When a note has no due date, what should the draft show?",
      "options": [
        "Closed today",
        "The AI's estimated date",
        "Unknown, awaiting confirmation"
      ],
      "answer": 2,
      "explanation": "A visible gap triggers follow-up and preserves the evidence trail."
    },
    {
      "id": "03",
      "track": "Core",
      "hours": 3,
      "title": "Farmer communication and inclusive outreach",
      "roles": "Field, front-desk and communications officers",
      "source": "FAO digital extension guide; GFRAS NELK",
      "objective": "Prepare a clear message and reach farmers who rely on audio, phone or in-person contact.",
      "lesson": "Ask the farmer which channel and language they prefer. Lead with the action, time and callback channel. Use short sentences and teach-back. For Saint Lucian Kwéyòl, have a fluent local speaker check meaning, terms and numbers before recording or sharing. Offer phone, radio or a printed version where needed.",
      "case": "A demonstration is moved from Tuesday to Thursday. Ten growers use the group chat and five rely on calls. One grower requests Kwéyòl audio.",
      "practice": "Draft a 60-word WhatsApp message and a 30-second voice script from the same approved logistics. Record who will call the five growers and ask a peer to repeat the date, place and action.",
      "prompt": "From these approved event details, draft a plain-English WhatsApp notice and a short voice script. Keep the date and place verbatim. Flag terms a Kwéyòl reviewer should check. Leave missing contact details blank.",
      "evidence": "Approved message, voice script and channel coverage list.",
      "question": "How should an AI-assisted Kwéyòl draft be released?",
      "options": [
        "After a fluent local reviewer checks it",
        "As soon as the tool translates it",
        "Only to farmers with smartphones"
      ],
      "answer": 0,
      "explanation": "Local review protects meaning and numbers, and alternative channels preserve access."
    },
    {
      "id": "04",
      "track": "Core",
      "hours": 4,
      "title": "Crop scouting, triage and plant health referral",
      "roles": "Field officers and crop specialists",
      "source": "CABI Crop Pest Diagnosis Fundamentals; PlantwisePlus",
      "objective": "Collect useful evidence and route uncertain cases to Plant Protection.",
      "lesson": "Record crop, growth stage, timing, distribution, recent farm activities and symptom progression. Compare affected with unaffected plants. Separate possible causes from observations and follow local sample-handling procedures. Use Plant Protection for unusual spread, suspected regulated pests or uncertain serious cases. Consult the authorised source for public advice.",
      "case": "An east-coast pepper plot has scattered leaf curling after unusually wet weather. A farmer forwards an AI answer naming a pest and a product.",
      "practice": "Prepare a case file with evidence, information gaps and referral urgency under your local procedure. Discuss possible non-pest stress and the observations a specialist would need. Use a synthetic photo description for the AI exercise.",
      "prompt": "Summarise these field observations in a referral note. List missing evidence and questions for Plant Protection. Keep cause unconfirmed and omit products, rates and treatment instructions.",
      "evidence": "Scouting card and evidence-based referral note.",
      "question": "A photo tool identifies a pest with high confidence. What is the next step?",
      "options": [
        "Release a treatment message",
        "Treat the identification as a hypothesis and verify the evidence",
        "Enter the diagnosis as confirmed"
      ],
      "answer": 1,
      "explanation": "Confidence from a tool cannot confirm the cause. Field evidence and specialist verification guide the decision."
    },
    {
      "id": "05",
      "track": "Technical",
      "hours": 4,
      "title": "Soils, water and climate-smart farm planning",
      "roles": "Crop, irrigation and district officers",
      "source": "FAO climate-smart soil and land management; FAO water management",
      "objective": "Compare interventions using farm constraints, measurements and farmer priorities.",
      "lesson": "Walk the plot with the farmer and map slope, access, drainage and water points. Record data units and source dates. Review lab results with the competent adviser. Compare options against upkeep, cost and access to materials. Choose a small trial and define a repeatable measurement.",
      "case": "A hillside vegetable farmer reports runoff in one block and low water availability in another. Budget and labour are limited.",
      "practice": "Use a sketch and mock field measurements to compare two options. Check any unit conversions by hand. Select a trial indicator such as days with irrigation interruptions or the count of runoff marks after a comparable rain event.",
      "prompt": "Using only this sketch summary and verified measurements, compare two locally approved options by labour, upkeep, water and cost. Show missing values. Draft a four-week observation sheet. Leave application rates and engineering decisions to the technical adviser.",
      "evidence": "Option comparison, trial plan and one manually verified calculation.",
      "question": "What makes a four-week trial useful?",
      "options": [
        "The AI predicts success",
        "There is a baseline, repeatable measure and review date",
        "The farmer receives a permanent prescription on day one"
      ],
      "answer": 1,
      "explanation": "A baseline and consistent measurement give the officer and farmer something to compare."
    },
    {
      "id": "06",
      "track": "Technical",
      "hours": 4,
      "title": "Weather advisories and hurricane recovery",
      "roles": "District teams, specialists and communications officers",
      "source": "CIMH CariSAM; NEMO; FAO climate-smart agriculture",
      "objective": "Convert verified bulletins into approved messages and produce an auditable rapid assessment.",
      "lesson": "Use local meteorological and disaster management notices for current warnings. Use CariSAM for seasonal agricultural context. Preserve bulletin issue time, coverage, validity and uncertainty. After clearance to enter, label damage as observed or reported. Mark unreachable farms as unassessed and refer hazards through emergency channels.",
      "case": "After a synthetic tropical-storm exercise, the team receives 12 reports. Two refer to the same farm, four farms cannot be reached and a local bulletin has been superseded.",
      "practice": "Prepare a short briefing using the latest mock bulletin and reconcile records by case ID. Report assessed, pending and duplicate entries separately. Keep replacement-cost estimates and verified physical losses distinct.",
      "prompt": "Draft an advisory from this approved fictitious bulletin. Preserve timing, area, uncertainty and source. Use only the approved actions I supply. Summarise the anonymised assessment log separately and flag stale entries and possible duplicates.",
      "evidence": "Approved draft, damage summary with denominators and an updated assessment queue.",
      "question": "What status applies to an unreachable farm?",
      "options": [
        "Zero losses",
        "Unassessed",
        "Total loss"
      ],
      "answer": 1,
      "explanation": "Missing observations need a distinct status so totals stay defensible."
    },
    {
      "id": "07",
      "track": "Technical",
      "hours": 3,
      "title": "Livestock extension and referral",
      "roles": "Livestock officers, generalists and veterinary paraprofessionals",
      "source": "FAO Virtual Learning Centers animal health training; CAHFSA",
      "objective": "Record herd or flock observations and arrange a referral through Veterinary Services.",
      "lesson": "Capture species, number at risk, affected count, onset, movement history and information source. If illness is serious, unusual or spreading, escalate promptly under the local reporting procedure. Follow Veterinary Services instructions on visits, samples and biosecurity. Record the handover time and keep the officer's assignment open until acknowledgement.",
      "case": "A small poultry keeper phones about multiple sudden bird deaths. An audio note includes a surname and an exact address.",
      "practice": "Practise a phone handover with an instructor acting as the duty veterinary officer. Build a de-identified internal triage summary. Log the callback owner and time in the exercise record.",
      "prompt": "Organise these anonymised reports by species, counts, onset and gaps. Generate questions for a veterinary referral and a draft acknowledgement to the farmer. Keep cause unconfirmed and omit treatment, dosage and sampling instructions.",
      "evidence": "Handover brief and acknowledgement or escalation entry.",
      "question": "What should the field officer do first in this case?",
      "options": [
        "Wait for an AI assessment",
        "Send a group message with a diagnosis",
        "Follow the Veterinary Services escalation procedure"
      ],
      "answer": 2,
      "explanation": "Prompt referral gives the competent service the information and time to make decisions."
    },
    {
      "id": "08",
      "track": "Technical",
      "hours": 3,
      "title": "Food safety, records and market readiness",
      "roles": "Extension officers, producer-group advisers and farm enterprise staff",
      "source": "FAO Academy Food Safety catalogue; CAHFSA",
      "objective": "Help farmers gather records buyers and authorised inspectors can review.",
      "lesson": "Walk through lot identification, input records, hygiene observations and transport handover with the producer. Keep facts, missing records and corrective actions distinct. Check requirements with the actual buyer and competent authority, using current local guidance. Assign owners and verification dates for corrective actions.",
      "case": "A vegetable group preparing to supply hotels has two mixed harvest lots and an incomplete input log. A buyer requests traceability details.",
      "practice": "Work backwards from two mock delivery slips to the corresponding field and harvest record. Flag where the trail breaks. Draft a buyer update with only confirmed information and assign actions for unresolved records.",
      "prompt": "Compare this de-identified pack against the supplied buyer checklist. For each requirement show evidence, gap, responsible person and verification date. Keep missing records visible and leave approval to the relevant authority.",
      "evidence": "One-page traceability exercise and corrective action tracker.",
      "question": "A lot code cannot be traced to a field record. What belongs in the report?",
      "options": [
        "“Traceability confirmed” based on the farmer's usual practice",
        "“Missing linkage”, with an owner and follow-up date",
        "A guessed field code to complete the spreadsheet"
      ],
      "answer": 1,
      "explanation": "Making the gap explicit supports corrective action and credible buyer communication."
    },
    {
      "id": "09",
      "track": "Technical",
      "hours": 3,
      "title": "Farm business and market advice",
      "roles": "Farm enterprise, marketing and extension officers",
      "source": "CABI Entrepreneurship in Agribusiness; GFRAS NELK",
      "objective": "Use farm records to compare sales channels and explain margins.",
      "lesson": "Start with marketable volume and the likely accepted price. Separate receipts, variable costs, fixed costs and payment terms. Compare estimates on the same period and unit. Use gross margin as revenue less variable costs. Verify figures in a spreadsheet before discussing risk with the farmer.",
      "case": "A grower expects to sell 80 kg at EC$6 per kg with EC$300 variable cost. A downside case uses 60 kg at EC$5 per kg with the same variable cost.",
      "practice": "Compute receipts and gross margin for both cases. Ask AI to explain why transport, grade rejection and delayed payment matter. Check that the output gives EC$180 base gross margin and EC$0 downside gross margin.",
      "prompt": "Use these verified assumptions to compare the base and downside cases. Show formulas and units. Draft a plain-language explanation and list three buyer questions. Leave tax and credit eligibility outside the analysis.",
      "evidence": "Spreadsheet with reconciled figures and a short farmer briefing.",
      "question": "What is the base gross margin?",
      "options": [
        "EC$180",
        "EC$480",
        "EC$300"
      ],
      "answer": 0,
      "explanation": "80 × EC$6 yields EC$480 revenue. Deduct EC$300 variable costs to obtain EC$180."
    },
    {
      "id": "10",
      "track": "Technical",
      "hours": 4,
      "title": "Farmer Field Schools and demonstration plots",
      "roles": "Lead officers, facilitators and partner trainers",
      "source": "FAO Farmer Field School introduction and implementation; GFRAS NELK",
      "objective": "Run an observation-led learning session and assess what farmers learned.",
      "lesson": "Agree on a farmer-defined question and an observable comparison. Establish the baseline and record conditions in each plot. Use group observation, discussion and reflection. Let participants explain what worked and what remains uncertain before deciding on a follow-up. Check that participation includes farmers with different schedules and access needs.",
      "case": "A producer group asks whether mulch reduces weeding effort in raised beds. Two beds are available and only one has morning shade.",
      "practice": "Plan a fairer comparison or document the shade difference as a limitation. Co-design a field sheet that records weed counts and time spent. Practise asking farmers to interpret the results before sharing your own view.",
      "prompt": "Build a 60-minute session around the verified plot layout and the farmer's question. Include observation, group interpretation, a teach-back question and a repeat visit. Label plot differences and omit claims about results.",
      "evidence": "Session plan, observation sheet and facilitator feedback.",
      "question": "Two beds differ in shade. How should the comparison be handled?",
      "options": [
        "Treat the results as conclusive",
        "Record the difference and adapt the design or limit the conclusion",
        "Ask AI to remove the difference from the report"
      ],
      "answer": 1,
      "explanation": "A visible limitation helps the group judge what the demonstration can establish."
    },
    {
      "id": "11",
      "track": "Supervisor",
      "hours": 4,
      "title": "District workload, case audit and coaching",
      "roles": "District heads, senior officers and M&E staff",
      "source": "GFRAS NELK; FAO Academy M&E catalogue",
      "objective": "Review service coverage and coaching needs using traceable records.",
      "lesson": "Define unique cases, assessed farms, overdue referrals and closed cases before aggregation. Calculate closure against the same cohort and dates. Sample cases from each officer and verify sources, follow-up and approval. Use anonymised summaries for team discussion and route personnel details through authorised channels.",
      "case": "A training district records 20 cases and 12 documented closures from that cohort. Three cases appear twice in a second extract and some dates are blank.",
      "practice": "Join records by case ID, inspect possible duplicates and verify 12 ÷ 20 = 60% using the original cohort. Choose one coaching topic based on a sample and record an owner and review date. Report missing dates separately.",
      "prompt": "Review these anonymised rows against the supplied indicator definitions. List inconsistent dates, potential duplicates and denominator questions. Draft a district brief that cites source rows and labels unresolved items.",
      "evidence": "Reconciled dashboard, audit sample and a two-week coaching action.",
      "question": "What closure rate is supported by 12 verified closures out of 20 cohort cases?",
      "options": [
        "60%",
        "20%",
        "12%"
      ],
      "answer": 0,
      "explanation": "Use closures from the same cohort divided by the number of cases in that cohort."
    },
    {
      "id": "12",
      "track": "Supervisor",
      "hours": 4,
      "title": "Monitoring adoption and service improvement",
      "roles": "Supervisors, programme coordinators and M&E staff",
      "source": "FAO Academy M&E catalogue; GFRAS NELK",
      "objective": "Measure adoption and compare time savings alongside the quality of advice.",
      "lesson": "Define each indicator before the pilot. Track farmer reach by unique ID in the authorised register, repeat visits separately and confirmed practice adoption against the eligible follow-up group. Log time from preparation through review and rework. Compare similar task types across baseline and pilot and report the median with sample sizes.",
      "case": "In a mock cohort of 15 follow-up-eligible growers, nine confirm use of an agreed practice, two report non-use and four cannot be contacted.",
      "practice": "Report nine confirmed adopters of 15 eligible growers and four unknowns. Describe any respondent-only rate separately. Compare matched examples of manual and AI-assisted reports for missing evidence and elapsed time.",
      "prompt": "Make an indicator table from these de-identified totals. Show numerator, denominator, time window and missing follow-up. Draft an improvement action for supervisor approval. Avoid attributing changes to AI without an evaluation design.",
      "evidence": "Indicator register, matched time comparison and improvement proposal.",
      "question": "How should the adoption result be presented?",
      "options": [
        "100% because nine farmers used it",
        "60% confirmed adoption among eligible growers, with four unknowns",
        "All unreachable growers counted as confirmed non-users"
      ],
      "answer": 1,
      "explanation": "Nine out of 15 is 60%. The four unknown records are shown separately."
    },
    {
      "id": "13",
      "track": "Leadership",
      "hours": 4,
      "title": "AI governance and procurement",
      "roles": "Chief Extension Officer, directors, policy, data and ICT leads",
      "source": "FAO digital extension guide; World Bank digital agriculture course and WSU AI course",
      "objective": "Establish what an AI tool may process and how accountable officers approve external advice.",
      "lesson": "Map each use case by information sensitivity and impact. Assign an owner, approved tool, access role, retention, approval step and fallback. Ask vendors about model use of submitted data, audit export, hosting, access controls and exit rights. Test overconfident responses, local source accuracy and operation when connectivity fails.",
      "case": "A vendor offers an AI assistant that accepts farmer photos and proposes responses directly to the public. Review and retention controls have not been demonstrated.",
      "practice": "Write acceptance tests using synthetic cases. Require evidence of restricted access, an approval log, draft routing and usable export. Practise stopping publication and routing a simulated data incident to the designated Ministry lead.",
      "prompt": "Draft a procurement scoring matrix from these approved criteria. Convert each control into an observable acceptance test. Mark missing vendor evidence and recommend questions for the procurement panel.",
      "evidence": "Signed-out use-case matrix, acceptance tests and an incident drill record.",
      "question": "Which procurement evidence tests human oversight?",
      "options": [
        "A vendor slide saying “responsible AI”",
        "A demonstration that an unreviewed draft cannot be released through the workflow",
        "A high model accuracy claim alone"
      ],
      "answer": 1,
      "explanation": "A workflow demonstration tests the actual control a Ministry must rely on."
    },
    {
      "id": "14",
      "track": "Leadership",
      "hours": 4,
      "title": "Ministry rollout and regional transfer",
      "roles": "Chief Extension Officer, directors, district leads and training coordinators",
      "source": "FAO FFS implementation; GFRAS NELK; regional CariSAM",
      "objective": "Plan a measurable pilot, compare results and prepare an island-specific version.",
      "lesson": "Choose pilot districts that differ in connectivity and enterprises. Assign a field champion, technical reviewer, training owner and accountable sponsor. Protect time for coaching and refresher practice. Register island sources, language preferences, referral roles and approval routes before opening a cohort.",
      "case": "A neighbouring island requests the curriculum. Its referral contacts, secondary language and livestock priorities differ. The pilot budget covers two districts and one trainer.",
      "practice": "Complete the localisation checklist. Select two high-volume AI tasks and one paper fallback. Set a 30-day checkpoint, agree pass thresholds in advance and report any safety or quality failure before expanding use.",
      "prompt": "Draft a 90-day rollout from the supplied roles, budget and targets. Define owners, checkpoint evidence and pause criteria. Flag unresolved approvals. Keep all dates relative to the approved pilot start.",
      "evidence": "90-day plan, adapted source register and documented decision criteria.",
      "question": "What must the receiving Ministry confirm before running a cohort?",
      "options": [
        "Only the logo and colours",
        "The exact same enterprises as Saint Lucia",
        "Its source register, referral responsibilities and approvals"
      ],
      "answer": 2,
      "explanation": "Local ownership and official sources make the shared curriculum operational."
    },
    {
      "id": "15",
      "track": "Technical",
      "hours": 4,
      "title": "Automated Bank, Credit Union & ECPCGC Loan Packaging",
      "roles": "Extension officers, credit liaison officers, cooperative managers and farmers",
      "source": "ECPCGC Guarantee Guidelines & ESMF (Revised 2023); SLDB Agriculture & Fishing; ECCB Big Push (2026–2031)",
      "objective": "Guide a smallholder farmer, fisher or women-led cooperative to produce a complete, lender-ready Bank, Credit Union (Emortelle) and ECPCGC Partial Credit Guarantee loan dossier in under 10 minutes with zero manual spreadsheet drafting.",
      "lesson": "Open GFP's AI Loan & ECPCGC Studio (/?view=loan-pack). Select the target Participating Lender (any of the 21 official ECPCGC lenders across 6 ECCU states, SLDB, AID Bank, GDB, or Laborie Credit Union), choose the enterprise preset (Crop Expansion, Solar IoT Greenhouse, Poultry/Livestock, Fisheries Vessel, Sea Moss Export, or Women-Led Micro-Growth), and confirm the loan amount or use 3-Question Voice-Fill for non-typing producers. Review how GFP auto-matches the optimal ECPCGC Guarantee product—including zero-upfront-collateral MSME Growth (80% up to EC$50,000) and TaiwanICDF Women's Guarantee (85% up to EC$40,000)—completes the 5 C's underwriting matrix, calculates Base and 20% Climate-Stressed DSCR, populates official ECPCGC Annex 1 (Tier 1) and Annex 2 (Tier 2 Pest Management / Coastal-Marine) E&S screening forms, and highlights only physical KYC placeholders (National ID, NIC, IRD Tax, DoF/MoH/DCA permits). Always remind borrowers that applications are submitted to their Participating Lender—never directly to ECPCGC—and that human Credit Committees make final lending decisions.",
      "case": "A women-led sea moss and herb cooperative in Praslin, Saint Lucia needs EC$38,000 for a hurricane-resilient solar drying house and irrigation upgrade. They have strong GFP double-entry sales (EC$120,000/yr) but no titled land for collateral and feel intimidated by bank paperwork.",
      "practice": "Open /?view=loan-pack, select Saint Lucia Development Bank (SLDB), choose 'Solar IoT Greenhouse' or 'Women-Led Micro-Growth', tick 'Women-Owned / Led Enterprise', verify automatic matching to the ECPCGC TaiwanICDF Women's Guarantee (85% cover = EC$32,300, 0% upfront collateral, 20% sinking fund), review the Tier 2 E&S checklist, and export both the printable PDF Pack and WhatsApp Loan Officer summary.",
      "prompt": "Review this de-identified GFP loan pre-qualification draft for SLDB and ECPCGC TaiwanICDF Women's Guarantee. Verify DSCR against the 1.10:1 minimum, list remaining physical KYC placeholders the farmer must bring to branch signing, and confirm Tier 2 coastal/IPM E&S readiness without promising loan approval.",
      "evidence": "Generated Loan & ECPCGC PDF pack, verified KYC placeholder checklist, and signed Extension Officer SHA-256 Passport attestation.",
      "question": "How must a farmer submit a completed GFP ECPCGC Partial Credit Guarantee loan package?",
      "options": [
        "Email it directly to ECPCGC without a bank or credit union",
        "Submit it to an authorized Participating Lender (Bank, Development Bank, or Credit Union) for ECPCGC Portal adjudication",
        "Approve the loan automatically inside the mobile app"
      ],
      "answer": 1,
      "explanation": "Borrowers never apply directly to ECPCGC; completed packs are submitted through Participating Lenders, and human Credit Committees retain 100% of lending authority."
    }
  ],
  "labs": [
    {
      "title": "Farm visit",
      "brief": "Case CL-012. Choiseul. Pepper plot. Officer observed curling on three plants near the edge. Farmer reports two days of rain. Onset and affected share unknown. Next callback Tuesday.",
      "modelDraft": "Case CL-012, Choiseul. Observed: leaf curling on three edge plants. Farmer report: two days of rain. Gaps: onset, total plants inspected, distribution elsewhere and recent field activities. Callback: Tuesday. Confirm date and owner before filing. Cause unconfirmed.",
      "verify": "Verify the number of affected plants, preserve the two evidence categories and confirm who owns the callback."
    },
    {
      "title": "Weather message",
      "brief": "Training bulletin B-07. Issued Monday 09:00, valid until Tuesday 12:00. Heavy showers possible in the exercise area. Approved action: postpone scheduled training visits until the district office confirms safe access.",
      "modelDraft": "Training exercise only. Heavy showers are possible in the exercise area until Tuesday at noon. Scheduled training visits are postponed until the district office confirms safe access. Source: exercise bulletin B-07, Monday 09:00.",
      "verify": "Check timing, uncertainty, location and safe-access approval. Use official local notices for live warnings."
    },
    {
      "title": "Farm margin",
      "brief": "80 kg at EC$6 per kg. Variable cost EC$300. Downside 60 kg at EC$5 per kg and the same variable cost.",
      "modelDraft": "Base revenue EC$480 and gross margin EC$180. Downside revenue EC$300 and gross margin EC$0. Ask the buyer about grade rejection, collection costs and payment timing.",
      "verify": "Recompute both scenarios in a spreadsheet. Confirm which costs are included and distinguish gross margin from profit."
    },
    {
      "title": "District report",
      "brief": "Cases A01–A20 opened in one period. Twelve of those cases closed. The extra extract repeats A04, A07 and A19. Two completion dates are blank.",
      "modelDraft": "The case cohort contains 20 unique IDs. The supplied closure count implies 60%, subject to checking the original cohort and reconciling two blank completion dates. The repeated records should be reviewed before aggregation.",
      "verify": "Verify whether the missing dates belong to the 12 closures. A closure figure remains provisional until the evidence is reconciled."
    },
    {
      "title": "ECPCGC loan dossier",
      "brief": "Women-led farm in Laborie requesting EC$35,000 for solar drip irrigation (4 yrs @ 6.5%). Annual NOI EC$42,000. Existing monthly debt EC$450. Missing: National ID, IRD Tax #, and signed agricultural lease.",
      "modelDraft": "Recommended Guarantee: ECPCGC TaiwanICDF Women's Guarantee (85% cover = EC$29,750; 0% upfront collateral; 20% sinking fund). Base & Stressed DSCR exceed the 1.10:1 minimum. Status: Unaudited pre-qualification draft ready for Participating Lender (SLDB / BOSL / 1st National) review once 3 KYC placeholders (National ID, IRD Tax #, Notarized Lease) are attached.",
      "verify": "Confirm ECPCGC cap (≤EC$40,000 for TaiwanICDF), verify 1.5% reducing guarantee fee estimate, and confirm Participating Lender submission rule."
    }
  ],
  "guideSections": [
    {
      "heading": "How to run the programme",
      "items": [
        "Use Saint Lucia as the starting point. Plan eight weeks around field schedules, with one facilitated clinic each week and time for workplace practice. Hours include study, practice and review. Printed cards and paper case forms cover low-connectivity sessions. Use synthetic cases for all AI practice.",
        "Weeks 1–2: Modules 01–04 for all staff. Run a paper intake and a field observation exercise before using the AI prompts.",
        "Weeks 3–5: Select modules 05–10 by enterprise and assignment. A generalist can take all six. A crop officer should prioritise 05, 06 and 10. Livestock officers should prioritise 06, 07 and 08. Enterprise advisers should prioritise 08, 09 and 10.",
        "Weeks 6–7: Supervisors take 11–12 after the core. Ministry and ICT leaders take 13–14 after the core, with a supervisor joining for audit and pilot design.",
        "Week 8: Run a role-specific capstone and a peer review. The capstone takes approximately three additional hours.",
        "Clinic format: Brief the case for 10 minutes, demonstrate manual handling for 15, practise with AI for 20, review the draft and its sources for 20, then repeat the task on paper for 10.",
        "Course sign-off: Complete assigned knowledge checks and submit the evidence listed in each module. A facilitator verifies workplace evidence and records the decision. Browser progress records self-study only."
      ]
    },
    {
      "heading": "Capstone and scoring",
      "items": [
        "Field officer: Take a synthetic case from first contact through visit, referral, farmer messaging and scheduled follow-up. Compare time and corrections against a manual version.",
        "Technical specialist: Review two contrasting synthetic cases. Attach the technical source, explain uncertainty, route the case correctly and approve a message for the training exercise.",
        "Supervisor: Reconcile a district case file, audit five sample entries and coach one simulated officer. Provide an indicator table, verification trail and two-week review date.",
        "Leadership: Present a 90-day pilot with assigned owners, an island source register, vendor acceptance tests, an incident drill and a documented decision on expansion.",
        "Score out of 100: evidence and source checks 25, technical and referral judgment 25, farmer communication and accessibility 20, follow-up and audit trail 20, and measured efficiency 10.",
        "Pass at 75 or higher, subject to all critical checks. Any disclosure of identifiable data in practice, invented verification, unauthorised advice or missed urgent referral requires remediation and reassessment. Ask a second reviewer to sample borderline decisions."
      ]
    },
    {
      "heading": "Reusable field forms",
      "items": [
        "Copy these fields into Word, an authorised case system or a paper notebook. Use synthetic values in class. Keep farmer identifiers in the Ministry’s authorised register.",
        "Visit and follow-up record: Case ID ______ / Date and broad area ______ / Enterprise and stage ______ / Direct observations ______ / Farmer-reported information ______ / Source of evidence ______ / Agreed action ______ / Owner ______ / Due date ______ / Closure evidence ______",
        "Technical referral: Case ID ______ / Competent service ______ / Trigger and urgency ______ / Unconfirmed observations ______ / Missing evidence ______ / Time sent ______ / Acknowledged by and when ______ / Follow-up ______",
        "Advisory approval: Title ______ / Audience, language and channel ______ / Source, issue time and expiry ______ / Draft version ______ / Reviewer ______ / Changes requested ______ / Approval time ______ / Release owner ______",
        "Rapid damage assessment: Case ID ______ / Enterprise ______ / Status: reported, assessed or unassessed ______ / Observed physical loss and unit ______ / Estimated cost and basis ______ / Duplicate reference ______ / Follow-up owner ______",
        "Field school observation: Farmer question ______ / Plot comparison and baseline ______ / Observation dates and measures ______ / Confounders ______ / Farmer interpretation ______ / Agreed repeat visit ______",
        "Workload and quality log: Task type ______ / Manual minutes ______ / AI-assisted minutes including review ______ / Corrections and severity ______ / Source gaps ______ / Reviewer ______ / Outcome ______",
        "Island localisation register: Island and version ______ / Official source and review date ______ / Referral role and backup ______ / Approved AI tools and data classes ______ / Local language reviewer ______ / Crop calendar and units ______ / Emergency channels ______ / Offline fallback ______ / Curriculum owner ______"
      ]
    },
    {
      "heading": "90-day Ministry pilot",
      "items": [
        "Days 1–30: Chief Extension Officer appoints the district, technical, training and ICT leads. Validate the source register and offline workflow. Time a representative set of manual visit notes and advisory drafts, record errors and agree thresholds before using AI.",
        "Days 31–60: Run two contrasting districts with approved tools. Pair comparable manual and AI-assisted tasks. Conduct weekly coaching and record source errors, review times, missed referrals and outreach coverage by channel.",
        "Days 61–90: Compare median minutes by task with sample sizes. Review completeness, referral acknowledgements and farmer understanding. Consider expansion where quality holds and time falls. A privacy incident, invented source or unapproved advisory triggers a pause of the affected workflow and review.",
        "Example thresholds for approval before the pilot: 100% review of external practice advisories, at least 90% completeness on sampled records, and a 20% reduction in median documentation time with no increase in serious errors. These are proposed targets.",
        "Define the indicators: advisory review rate = approved advisories divided by advisories released. Case completeness = sampled files with every required field divided by files sampled. Confirmed adoption = verified adopters divided by eligible follow-up growers. Show missing follow-ups separately."
      ]
    }
  ],
  "externalCourses": [
    {
      "title": "New Extensionist Learning Kit",
      "provider": "GFRAS · Open learning framework",
      "url": "https://nelk.g-fras.org/en/",
      "desc": "Use the extension roles and facilitation material for Core and Supervisor tracks."
    },
    {
      "title": "Introduction to the Farmer Field School Approach",
      "provider": "FAO elearning Academy · Listed self-paced certified course",
      "url": "https://elearning.fao.org/course/view.php?id=724",
      "desc": "Use before facilitating a demonstration plot or farmer learning group."
    },
    {
      "title": "Implementation of Farmer Field School Programmes",
      "provider": "FAO elearning Academy · Listed self-paced certified course",
      "url": "https://elearning.fao.org/course/view.php?id=776",
      "desc": "Use for trainer preparation, programme management and rollout."
    },
    {
      "title": "Formulation of Farmer Field School Programmes",
      "provider": "FAO elearning Academy · Listed online course",
      "url": "https://elearning.fao.org/course/view.php?id=1111",
      "desc": "Use for senior staff planning programme objectives and implementation."
    },
    {
      "title": "Introduction to Climate-Smart Agriculture",
      "provider": "FAO elearning Academy · Listed self-paced course",
      "url": "https://elearning.fao.org/course/view.php?id=439",
      "desc": "Use as background for resilience and seasonal advisory work."
    },
    {
      "title": "Climate-smart Soil and Land Management",
      "provider": "FAO elearning Academy · Listed self-paced certified course",
      "url": "https://elearning.fao.org/course/view.php?id=435",
      "desc": "Use for soil, erosion and hillside scenarios."
    },
    {
      "title": "Water Management for Climate-Smart Agriculture",
      "provider": "FAO elearning Academy · Listed online course",
      "url": "https://elearning.fao.org/course/view.php?id=438",
      "desc": "Use before the water management comparison exercise."
    },
    {
      "title": "Crop Pest Diagnosis Fundamentals",
      "provider": "CABI Academy · Listed self-led course, account required",
      "url": "https://www.cabi.org/products-and-services/academy/crop-pest-diagnosis-fundamentals-course/",
      "desc": "Use before crop scouting and referral practice. Confirm access and any charges with CABI."
    },
    {
      "title": "IPM Fundamentals and Entrepreneurship in Agribusiness",
      "provider": "CABI Academy · Listed in course catalogue, access varies",
      "url": "https://www.cabi.org/products-and-services/academy/courses/",
      "desc": "Use for crop health and farm enterprise electives. Confirm island or institutional access."
    },
    {
      "title": "Understanding and Communicating Artificial Intelligence in Sustainable Agriculture",
      "provider": "WSU CSANR on Extension Campus · Listed asynchronous course, free learning and optional paid CEUs",
      "url": "https://campus.extension.org/course/info.php?id=2612&lang=en",
      "desc": "Use alongside the local AI and communication exercises."
    },
    {
      "title": "e-Learning on Digital Agriculture",
      "provider": "World Bank Group on edX · Listed on edX, check track and certificate terms",
      "url": "https://www.edx.org/learn/agriculture/world-bank-group-e-learning-on-digital-agriculture",
      "desc": "Use with supervisors and leadership to compare AI and other digital advisory tools."
    },
    {
      "title": "Farm Biosecurity and One Health for Veterinary Paraprofessionals",
      "provider": "FAO Virtual Learning Centers · Selection-based listing, contact provider for future sessions",
      "url": "https://virtual-learning-center.fao.org/admin/tool/custompage/view.php?id=85&lang=en",
      "desc": "Use as a professional development lead for designated livestock staff."
    },
    {
      "title": "Guide on Digital Agricultural Extension and Advisory Services",
      "provider": "FAO · Reference guide",
      "url": "https://www.fao.org/family-farming/detail/en/c/1641998/",
      "desc": "Use to plan mobile, low-bandwidth and inclusive outreach."
    },
    {
      "title": "Knowledge Bank via PlantwisePlus Toolkit",
      "provider": "CABI PlantwisePlus · Reference toolkit",
      "url": "https://plantwiseplustoolkit.org/browse-tools/plantwise-knowledge-bank/",
      "desc": "Use with local Plant Protection procedures for evidence review."
    },
    {
      "title": "Food Safety and Monitoring, Evaluation and Impact Assessment",
      "provider": "FAO elearning Academy · Course catalogue",
      "url": "https://elearning.fao.org/course/index.php?lang=en",
      "desc": "Use the two categories for locally selected supplementary study."
    },
    {
      "title": "National Emergency Management Organisation",
      "provider": "Saint Lucia NEMO · Official Saint Lucia reference",
      "url": "https://www.nemo.gov.lc/",
      "desc": "Enter the current warning channel and designated local emergency contact in the island register."
    },
    {
      "title": "IICA Learning",
      "provider": "IICA · Regional provider portal, intake varies",
      "url": "https://elearning.iica.int/",
      "desc": "Check for new Caribbean offerings and dates. A live extension-officer intake was not confirmed."
    },
    {
      "title": "Risk Assessment in Animal Health: Integrating Artificial Intelligence",
      "provider": "WOAH (World Organisation for Animal Health) · Technical brief",
      "url": "https://theanimalecho.woah.org/en/risk-assessment-in-animal-health-integrating-artificial-intelligence/",
      "desc": "Guidance on responsible AI integration for livestock disease surveillance, early warning, and veterinary risk assessment."
    },
    {
      "title": "FAO One Health & GLEWS+ Intelligence",
      "provider": "FAO / WOAH / WHO · Quadripartite reference",
      "url": "https://www.fao.org/one-health/en",
      "desc": "Integrated One Health animal, plant, food safety, and AMR surveillance frameworks supporting Caribbean livestock extension."
    }
  ],
  "workshopPacks": [
    {
      "title": "Participant registration",
      "desc": "Fill in Word or PDF and return to your cohort coordinator.",
      "files": [
        {
          "label": "Editable Word (.docx)",
          "path": "/resources/academy/Registration_Form.docx"
        },
        {
          "label": "PDF Form",
          "path": "/resources/academy/Registration_Form.pdf"
        }
      ]
    },
    {
      "title": "Workshop operations kit",
      "desc": "Planning checklist, delivery roles, timed agenda and follow-up.",
      "files": [
        {
          "label": "Editable Word (.docx)",
          "path": "/resources/academy/Workshop_Operations_Kit.docx"
        },
        {
          "label": "PDF Guide",
          "path": "/resources/academy/Workshop_Operations_Kit.pdf"
        }
      ]
    },
    {
      "title": "Email templates",
      "desc": "Invitation, confirmation, reminders, updates and post-cohort follow-up.",
      "files": [
        {
          "label": "Editable Word (.docx)",
          "path": "/resources/academy/Email_Templates.docx"
        },
        {
          "label": "PDF Templates",
          "path": "/resources/academy/Email_Templates.pdf"
        }
      ]
    },
    {
      "title": "Participant workbook",
      "desc": "AI practice sheets, pre/post knowledge check, evaluation and 30-day action plan.",
      "files": [
        {
          "label": "Editable Word (.docx)",
          "path": "/resources/academy/Participant_Workbook.docx"
        },
        {
          "label": "PDF Workbook",
          "path": "/resources/academy/Participant_Workbook.pdf"
        }
      ]
    },
    {
      "title": "Assessment & certificates",
      "desc": "Scoring guide, answer key, completion certificate and attendance acknowledgment.",
      "files": [
        {
          "label": "Editable Word (.docx)",
          "path": "/resources/academy/Assessment_and_Certificate.docx"
        },
        {
          "label": "PDF Pack",
          "path": "/resources/academy/Assessment_and_Certificate.pdf"
        }
      ]
    },
    {
      "title": "Administration workbook",
      "desc": "Roster, attendance, assessment scores, feedback, action tracking and workshop costs.",
      "files": [
        {
          "label": "Excel Workbook (.xlsx)",
          "path": "/resources/academy/Workshop_Admin_Workbook.xlsx"
        }
      ]
    }
  ],
  "fullZipPath": "/resources/academy/Workshop_Materials.zip"
};
