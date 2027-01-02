#!/usr/bin/env python3
"""
Generates an executive, editable Microsoft Word (.docx) memorandum documenting
the Recommendations and Point-by-Point Disposition of every Saint Lucia Department
of Fisheries review comment for CRFM BE-CLME+ Activity 1.1.2.3 (Sea Moss Traceability):

  public/docs/GFP_CRFM_DoF_Review_Response_and_Recommendations.docx
"""

import os
import shutil
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

PUBLIC_DOCS = os.path.abspath("public/docs")
ARTIFACT_DIR = (
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/"
    "087f133a-1501-45d4-8041-d513936199e2"
)

CV_DARK_HEX = "0D3B44"
CV_TEAL_HEX = "0E7490"
FOREST_HEX = "103D30"
GOLD_HEX = "C9A23F"
META_KEY_HEX = "EEF4F6"
SEC_HDR_HEX = "F1F6F8"
NOTE_BG_HEX = "FEF9E7"
BORDER_HEX = "D0DCE0"

CV_DARK = RGBColor(0x0D, 0x3B, 0x44)
CV_TEAL = RGBColor(0x0E, 0x74, 0x90)
TOR_GREEN = RGBColor(0x06, 0x5F, 0x46)
GOLD_SOFT = RGBColor(0xE1, 0xC7, 0x7D)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
SUB_PALE = RGBColor(0xD2, 0xEB, 0xEE)
INK = RGBColor(0x16, 0x26, 0x20)
MUTED = RGBColor(0x4C, 0x5F, 0x55)
AMBER_DARK = RGBColor(0x54, 0x3D, 0x06)


def set_cell_shading(cell, fill_hex):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=60, bottom=60, left=100, right=100):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def set_cell_borders(cell, color=BORDER_HEX, sz="4", left_color=None, left_sz=None):
    lc = left_color or color
    ls = left_sz or sz
    tcBorders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="single" w:sz="{ls}" w:space="0" w:color="{lc}"/>'
        f'<w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:right w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'</w:tcBorders>'
    )
    cell._tc.get_or_add_tcPr().append(tcBorders)


def set_table_borders(table, color=BORDER_HEX, sz="4"):
    tblBorders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        f'<w:top w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:left w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:bottom w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:right w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideH w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'<w:insideV w:val="single" w:sz="{sz}" w:space="0" w:color="{color}"/>'
        f'</w:tblBorders>'
    )
    table._tbl.tblPr.append(tblBorders)


def prevent_row_split(row):
    row._tr.get_or_add_trPr().append(OxmlElement("w:cantSplit"))


def repeat_header_row(row):
    row._tr.get_or_add_trPr().append(OxmlElement("w:tblHeader"))


def add_spacer(doc, pt=4):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(pt)


def add_section_header(doc, eyebrow, title):
    pe = doc.add_paragraph()
    pe.paragraph_format.space_before = Pt(5)
    pe.paragraph_format.space_after = Pt(1)
    pe.paragraph_format.keep_with_next = True
    re = pe.add_run(eyebrow.upper())
    re.bold = True
    re.font.size = Pt(8.2)
    re.font.color.rgb = CV_TEAL

    pt = doc.add_paragraph()
    pt.paragraph_format.space_before = Pt(0)
    pt.paragraph_format.space_after = Pt(5)
    pt.paragraph_format.keep_with_next = True
    rt = pt.add_run(title)
    rt.bold = True
    rt.font.name = "Georgia"
    rt.font.size = Pt(13.2)
    rt.font.color.rgb = CV_DARK


def add_styled_table(doc, headers, rows, col_widths, font_size=8.6):
    tbl = doc.add_table(rows=1 + len(rows), cols=len(headers))
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    set_table_borders(tbl, BORDER_HEX, "4")
    repeat_header_row(tbl.rows[0])
    prevent_row_split(tbl.rows[0])

    for j, h in enumerate(headers):
        cell = tbl.rows[0].cells[j]
        cell.width = Inches(col_widths[j])
        set_cell_shading(cell, CV_DARK_HEX)
        set_cell_margins(cell, 60, 60, 85, 85)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h)
        r.bold = True
        r.font.size = Pt(font_size)
        r.font.color.rgb = WHITE

    for i, row in enumerate(rows):
        prevent_row_split(tbl.rows[i + 1])
        bg = "F8FBFB" if i % 2 == 1 else "FFFFFF"
        for j, val in enumerate(row):
            cell = tbl.rows[i + 1].cells[j]
            cell.width = Inches(col_widths[j])
            cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
            set_cell_shading(cell, bg)
            set_cell_margins(cell, 55, 55, 85, 85)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.13
            r = p.add_run(val)
            r.font.size = Pt(font_size)
            if j == 0:
                r.bold = True
                r.font.color.rgb = CV_DARK
            else:
                r.font.color.rgb = INK
    add_spacer(doc, 4)


def add_callout(doc, lead, body, fill_hex=NOTE_BG_HEX, border_hex="EBD382", left_hex=GOLD_HEX, lead_color=AMBER_DARK):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    prevent_row_split(tbl.rows[0])
    c = tbl.rows[0].cells[0]
    c.width = Inches(7.3)
    set_cell_shading(c, fill_hex)
    set_cell_margins(c, 80, 80, 120, 110)
    set_cell_borders(c, border_hex, "4", left_color=left_hex, left_sz="24")
    p = c.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.line_spacing = 1.15
    r1 = p.add_run(lead)
    r1.bold = True
    r1.font.size = Pt(8.9)
    r1.font.color.rgb = lead_color
    r2 = p.add_run(body)
    r2.font.size = Pt(8.9)
    r2.font.color.rgb = INK
    add_spacer(doc, 4)


def add_bullets(doc, items, numbered=False):
    for idx, (lead, body) in enumerate(items, 1):
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.24)
        p.paragraph_format.first_line_indent = Inches(-0.16)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(3.5)
        p.paragraph_format.line_spacing = 1.14
        rb = p.add_run(f"{idx}. " if numbered else "• ")
        rb.bold = True
        rb.font.size = Pt(9.0)
        rb.font.color.rgb = CV_TEAL
        if lead:
            rl = p.add_run(lead)
            rl.bold = True
            rl.font.size = Pt(9.0)
            rl.font.color.rgb = CV_DARK
        rt = p.add_run(body)
        rt.font.size = Pt(9.0)
        rt.font.color.rgb = INK


def build_dof_response_docx():
    doc = Document()
    for s in doc.sections:
        s.page_width = Inches(8.5)
        s.page_height = Inches(11.0)
        s.top_margin = Inches(0.55)
        s.bottom_margin = Inches(0.55)
        s.left_margin = Inches(0.6)
        s.right_margin = Inches(0.6)
        fp = s.footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        rf = fp.add_run(
            "CRFM BE-CLME+ Activity 1.1.2.3 (Saint Lucia Sea Moss Traceability)  |  Department of Fisheries Review Response & Recommendations  |  OECS Trading & Investment Co. LLC"
        )
        rf.font.name = "Calibri"
        rf.font.size = Pt(8.1)
        rf.font.color.rgb = MUTED

    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(9.6)
    normal.font.color.rgb = INK

    # Cover Hero Banner
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    c = tbl.rows[0].cells[0]
    c.width = Inches(7.3)
    set_cell_shading(c, CV_DARK_HEX)
    set_cell_margins(c, 150, 150, 190, 190)
    set_cell_borders(c, GOLD_HEX, "12")

    p0 = c.paragraphs[0]
    p0.paragraph_format.space_after = Pt(3)
    r0 = p0.add_run("DEPARTMENT OF FISHERIES REVIEW RESPONSE  •  BE-CLME+ ACTIVITY 1.1.2.3 (SAINT LUCIA)")
    r0.bold = True
    r0.font.size = Pt(8.4)
    r0.font.color.rgb = GOLD_SOFT

    p1 = c.add_paragraph()
    p1.paragraph_format.space_after = Pt(5)
    r1 = p1.add_run("Technical Response, Recommendations & Amendment Disposition:\nMaking Saint Lucia's Sea Moss Sector Traceable")
    r1.bold = True
    r1.font.name = "Georgia"
    r1.font.size = Pt(16.5)
    r1.font.color.rgb = WHITE

    p2 = c.add_paragraph()
    p2.paragraph_format.space_after = Pt(0)
    p2.paragraph_format.line_spacing = 1.16
    r2 = p2.add_run(
        "Prepared for the Manager / Chief Fisheries Officer, Department of Fisheries (Saint Lucia) and the Consultancy Key Experts Team — "
        "documenting every technical, operational, commercial, and legislative amendment incorporated into our CRFM Proposal, Illustrated Operations Manual, and Submission Kit."
    )
    r2.font.size = Pt(9.2)
    r2.font.color.rgb = SUB_PALE
    add_spacer(doc, 6)

    # Memo Header Grid
    add_section_header(doc, "Formal Technical Memorandum · Executive Summary", "1. Acknowledgment & Core Strategic Principle")
    meta = doc.add_table(rows=3, cols=4)
    meta.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta.autofit = False
    set_table_borders(meta, BORDER_HEX, "4")
    mw = [1.15, 2.75, 1.05, 2.35]
    meta_rows = [
        [
            "To",
            "Manager / Chief Fisheries Officer, Department of Fisheries, Ministry of Agriculture, Fisheries, Food Security & Rural Development (Saint Lucia)",
            "Date",
            "January 2, 2027",
        ],
        [
            "Copy / Team",
            'Ms. Tessa Marie Boland, MSc (Team Leader)\nMr. Leandre "Fordy" Rufus, MBE (Deputy Team Leader)\nMr. B. Cuthbert John, PMP (Systems Architect)',
            "Project Ref",
            "CRFM BE-CLME+ Activity 1.1.2.3 (GEF ID 10211)\nSaint Lucia Sea Moss Traceability Demo System",
        ],
        [
            "From",
            "The OECS Trading & Investment Company LLC & The OECS AI Institute",
            "Status",
            "ALL AMENDMENTS LIVE & VERIFIED\nhttps://gfp-oecs.web.app/",
        ],
    ]
    for i, rdata in enumerate(meta_rows):
        prevent_row_split(meta.rows[i])
        for j, txt in enumerate(rdata):
            cell = meta.rows[i].cells[j]
            cell.width = Inches(mw[j])
            cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
            is_k = j in (0, 2)
            set_cell_shading(cell, META_KEY_HEX if is_k else "FFFFFF")
            set_cell_margins(cell, 50, 50, 80, 80)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.12
            r = p.add_run(txt)
            r.font.size = Pt(8.6)
            r.bold = is_k
            r.font.color.rgb = CV_DARK if is_k else INK
    add_spacer(doc, 5)

    p_ack = doc.add_paragraph()
    p_ack.paragraph_format.space_after = Pt(5)
    p_ack.paragraph_format.line_spacing = 1.15
    p_ack.add_run("We sincerely thank the Chief Fisheries Officer and Department of Fisheries team for their incisive, candid, and constructive review of our preliminary demonstration materials. Your central observation — that ")
    rb = p_ack.add_run("building a traceability software system and making a decentralized artisanal sector traceable are two distinct challenges")
    rb.bold = True
    rb.font.color.rgb = CV_DARK
    p_ack.add_run(" — has directly reshaped and strengthened our final CRFM proposal, operations manual, and delivery governance.")

    add_bullets(
        doc,
        [
            (
                "Team Leader — Value Chain, Food Safety & Legal/Standards (Ms. Tessa Marie Boland, MSc, BSc Chemistry — Annex A1): ",
                "Former FAO Sea Moss Value Chain Export Positioning Specialist, ITC Saint Lucia Sea Moss Coach, and BRCGS Issue 9 Lead Auditor — leading sector governance, verified/unverified source segregation, species labelling, SLBS/export alignment, and the 8-domain regulatory review.",
            ),
            (
                'Deputy Team Leader — DoF Liaison & Sector Mobilization (Mr. Leandre "Fordy" Rufus, MBE — Annex A2): ',
                "Former Chief Agricultural Extension Officer (MoA Saint Lucia) and FAO Consultant — co-leading Department of Fisheries & interagency alignment, ground-truthing with independent farmers and associations, and Kwéyòl/inclusive Training-of-Trainers.",
            ),
            (
                "Systems Architect — Adaptable Hybrid Tools & Open Handover (Mr. B. Cuthbert John, PMP — Annex A3): ",
                "35+ yrs ICT/Systems Architect — ensuring the offline-first PWA, waterproof paper Lot-Transfer Vouchers, internal zero-fee ISO QR engine, and open CSV/JSON handover strictly serve DoF-approved rules rather than dictating sector structure.",
            ),
        ],
    )

    add_callout(
        doc,
        "Explicit Calibration on Preliminary Assumptions: ",
        "All pilot sites (e.g., Praslin, Savannes Bay/PSEPA, Eau Piquant, Vieux Fort), drying hubs, trading routes, and draft identification codes (SLU-OP-*, SLU-RAW-*, etc.) shown in our ST-02 Proof-of-Concept and Illustrated Manual are now explicitly designated as strictly indicative demonstration examples using fictional data. The premature reference in Manual Chapter 2 claiming the coding taxonomy was 'agreed with the Department of Fisheries' has been removed. Final pilot sites, operating workflows, and official coding grammar will be verified on the ground and formally co-designed and approved with the Department of Fisheries during Products 1–3.",
    )

    # Page 2: Complete Disposition Matrix
    doc.add_page_break()
    add_section_header(doc, "Section 2 · Complete Audit Trail of Amendments", "2. How Every Department of Fisheries Review Comment Was Addressed")
    p2_intro = doc.add_paragraph()
    p2_intro.paragraph_format.space_after = Pt(5)
    r2i = p2_intro.add_run(
        "Every observation from the Department of Fisheries review has been mapped 1-to-1 to concrete changes across the Proposal (Web, PDF & Word .docx), Illustrated Operations Manual (including SVG diagrams), and CRFM Submission Kit:"
    )
    r2i.font.size = Pt(8.9)
    r2i.font.color.rgb = MUTED

    add_styled_table(
        doc,
        ["Department of Fisheries Review Comment", "Concrete Technical, Operational & Legal Amendment Implemented", "Updated Sections & Status"],
        [
            [
                "1. System vs. Sector Challenge\nDemonstrate understanding not only of how to build a traceability system, but how to make a sector traceable.",
                "Reframed the entire technical approach around sector governance first, software second. Elevated Saint Lucia value-chain, food-safety, and extension leaders (Boland — Team Leader & Rufus — Deputy Team Leader) to drive baseline reality mapping, legal/institutional alignment, and commercial adoption incentives, with IT strictly serving approved sector rules.",
                "Proposal §1, Cover Letter, Annexes A1 & A2\n[COMPLETED]",
            ],
            [
                "2. Beyond Cooperative-Only Aggregation\nManual Ch. 4 over-emphasized cooperatives; farmers operate independently, dry their own moss, sell to multiple spot buyers/exporters without formal supply contracts.",
                "Added Section 1B (6-Point Operational Governance Matrix) and rebuilt Manual Chapter 4 & Chapter 7 around a Dual-Track Custody Architecture: (a) Track 1 — Independent Self-Drying Farmers owning portable Harvest/Dry Lot IDs with 1-to-Many Farm-Gate Lot Splitting via offline transfers or waterproof Lot-Transfer Vouchers (zero co-op membership or exclusivity required); (b) Track 2 — Voluntary Farmer Associations evaluated strictly as opt-in shared-service nodes (scales, moisture meters, drying tables, printers).",
                "Proposal §1B (#1–#4), Products 2–5, Manual Ch. 4 & Ch. 7\n[COMPLETED]",
            ],
            [
                "3. Buyer Origin Verification & Verified vs. Unverified Segregation\nHow buyers verify origin, and how verified vs. unverified sources remain strictly separated.",
                "Implemented a DoF-governed Zero-PII Origin Verification Registry (buyers scan QR or enter Lot Code to verify active operator status, zone, species, dry date & remaining unallocated mass-balance weight). Established BRCGS Issue 9 / GlobalG.A.P. Verified vs. Unverified Segregation: physical colour-coding (Green = Verified vs. Grey/Yellow = Unverified racks/sacks) + strict digital no-commingling auto-downgrade (mixing any unverified moss automatically downgrades the entire lot to UNVERIFIED / MIXED ORIGIN and blocks Verified Origin QR issuance) + mass-balance reconciliation.",
                "Proposal §1B (#4–#5), Products 3–6, Manual Ch. 4 & Ch. 7\n[COMPLETED]",
            ],
            [
                "4. Multi-Species Aggregation & Labelling Implications\nImplications of combining different sea moss species (Eucheuma vs. Gracilaria) in bulk lots.",
                "Mandated default single-species lot separation between farmed Eucheuma cottonii (carrageenan-rich) and native Gracilaria spp. (agar-rich) due to distinct drying ratios, hydrocolloid functionality, market pricing, and SLBS/customs labelling. Prohibited undisclosed cross-species bulking; intentional multi-species value-added SKUs must explicitly declare each species and % composition. Fixed Manual Figure 3 SVG, which had previously combined an Eucheuma lot and a Gracilaria lot into one bulk lot — now strictly same-species (Eucheuma cottonii) with explicit segregation rules.",
                "Proposal §1B (#6), Manual Ch. 4 & Figure 3 SVG\n[FIXED & VERIFIED]",
            ],
            [
                "5. Stronger Legal & Institutional Dimension\nTargeted review across 8 statutory/regulatory domains to determine whether existing laws suffice or new instruments are needed.",
                "Added Section 1C — Targeted 8-Domain Legislative, Regulatory & Policy Framework Review embedded directly into Product 2 (Baseline/Legal Review), Product 3 (Protocol/SOPs), Product 6 (Policy & Scale-Up Roadmap), and Product 8 (Executive Legal/Policy Brief) covering: (1) Fisheries legislation, (2) Aquaculture registration/authorisation, (3) Marine space access, (4) Environmental/PSEPA rules, (5) Food safety/MoH, (6) SLBS labelling/standards, (7) Export certification, and (8) Data protection & interagency MOUs.",
                "Proposal §1C, Products 2, 3, 6 & 8, Submission Kit\n[COMPLETED]",
            ],
            [
                "6. Indicative Technical Assumptions & Unagreed ID Structure\nPilot sites, hubs, and relationships are indicative only; ID structure has not yet been discussed or agreed with DoF.",
                "Removed the premature claim in Manual Line 400 that codes were 'agreed with the Department of Fisheries.' Added prominent Governance Calibration notices across Proposal §1, Products 1–3, Manual Cover/Ch. 1/Fig. 1/Ch. 2, Annex A3, and Submission Kit confirming that all sites, hubs, and draft codes are illustrative fictional examples subject to on-the-ground baseline verification and formal DoF co-design & approval.",
                "Proposal §1, P1–P3, Manual Notice, Ch. 1, Fig. 1, Ch. 2, Kit\n[CORRECTED]",
            ],
        ],
        [1.75, 4.10, 1.45],
        font_size=8.4,
    )

    # Page 3: 6 Recommendations + 8-Domain Legal Review
    doc.add_page_break()
    add_section_header(doc, "Section 3 · Chief Architect & Extension Recommendations (For DoF & Team Execution)", "3. Six Practical Recommendations to Make Saint Lucia's Sea Moss Sector Traceable")
    add_bullets(
        doc,
        [
            (
                "Recommendation 1 — Position Farmer Associations as Voluntary Service Nodes: ",
                "Do not make cooperative membership a prerequisite for traceability. During Product 2, assess existing associations as optional community service hubs (providing access to calibrated IP65 scales, moisture meters, solar drying racks, and thermal QR printers) while giving independent growers equal direct access to DoF registration and lot coding.",
            ),
            (
                "Recommendation 2 — Replace Rigid Supply Contracts with Market-Driven Vouchers: ",
                "Artisanal growers legitimately resist exclusive contracts that limit spot-market flexibility. Instead, pilot lightweight, non-exclusive Traceability Participation Agreements paired with pre-numbered waterproof Lot-Transfer Vouchers — backed by tangible commercial incentives (faster settlement, hospitality/export buyer preference, and moisture/origin price premiums).",
            ),
            (
                "Recommendation 3 — Issue Producer-Owned Portable Lots for 1-to-Many Spot Sales: ",
                "Allow independent self-drying farmers to generate one DoF-compliant Harvest/Dry Lot ID per harvest and split dry weight across multiple spot buyers, processors, or exporters at different times. Each partial sale deducts kilograms from the lot's verified mass-balance ledger via a 1-tap offline entry or waterproof carbon-copy slip.",
            ),
            (
                "Recommendation 4 — Operate a DoF-Governed Zero-PII Buyer Origin Verification Lookup: ",
                "Enable supermarkets, hotels, local processors, and exporters to verify any Lot Code or QR label instantly against a public Zero-PII verification endpoint returning: (a) active DoF operator status, (b) cultivation zone, (c) species, (d) harvest/dry date & moisture pass, and (e) remaining verified weight — stopping counterfeit substitution while safeguarding farmer PII.",
            ),
            (
                "Recommendation 5 — Enforce Hard Verified vs. Unverified Source Segregation: ",
                "Apply BRCGS Issue 9 / GlobalG.A.P. chain-of-custody controls at every drying and processing node: colour-coded physical segregation (Green = Verified; Grey/Yellow = Unverified) plus a non-overridable software rule that automatically downgrades any commingled lot to UNVERIFIED / MIXED ORIGIN and enforces strict verified input >= output mass balance.",
            ),
            (
                "Recommendation 6 — Mandate Default Single-Species Lots & Explicit Blend Labelling: ",
                "Separate Eucheuma cottonii (Kappaphycus) from native Gracilaria spp. at harvest, drying, and aggregation to protect carrageenan vs. agar functional specifications, pricing integrity, and SLBS/export accuracy. Allow multi-species value-added SKUs only when parent species and % composition are explicitly declared digitally and on SLBS-compliant labels.",
            ),
        ],
    )

    add_section_header(doc, "Section 4 · Targeted Legislative, Regulatory & Institutional Review Matrix (Products 2, 3 & 6)", "4. Eight-Domain Legal & Policy Assessment Framework")
    p4_intro = doc.add_paragraph()
    p4_intro.paragraph_format.space_after = Pt(4)
    r4i = p4_intro.add_run(
        "In Product 2, Team Leader Ms. Boland and Deputy Team Leader Mr. Rufus will conduct a focused legal/institutional review with DoF, Legal Liaison, SLBS, Ministry of Health, PSEPA/NEMA, and Export Saint Lucia to classify each domain as (A) Adequately Supported by Existing Law, (B) Addressable via Administrative SOP / Interagency MOU, or (C) Requiring Policy Instrument / Subsidiary Regulation:"
    )
    r4i.font.size = Pt(8.8)
    r4i.font.color.rgb = MUTED

    add_styled_table(
        doc,
        ["Statutory / Regulatory Domain", "Core Legal & Institutional Questions to Verify", "Target Output for DoF & CRFM"],
        [
            [
                "1. Fisheries Legislation & Regulations",
                "Does the Saint Lucia Fisheries Act & Regulations grant sufficient authority for mariculture lot record-keeping, inspections, and recall directives?",
                "Gap memo + draft administrative directive or subsidiary regulation clause if needed.",
            ],
            [
                "2. Aquaculture Registration & Authorisation",
                "How are independent growers, driers, traders, and processors legally registered/renewed by DoF to anchor Operator IDs without heavy red tape?",
                "Streamlined DoF operator registration & annual renewal SOP linked to ID grammar.",
            ],
            [
                "3. Access to & Use of Marine Space",
                "How are seabed/longline plots allocated, moored, and zoned to prevent user conflict with capture fishers and link plots legally to Site IDs?",
                "Spatial zoning & plot-authorisation alignment criteria for Site ID issuance.",
            ],
            [
                "4. Environmental & Protected Areas",
                "What PSEPA / marine reserve permits, carrying-capacity rules, and NEMA environmental safeguards govern cultivation in protected bays?",
                "PSEPA/protected-area compliance checklist integrated into CTE-01 site onboarding.",
            ],
            [
                "5. Food Safety & Public Health",
                "How do Public Health Act & MoH Environmental Health rules apply proportionally to home-based solar drying versus commercial gel/powder processing?",
                "Proportionate GMP/hygiene SOP tiering (home drier vs. commercial processor).",
            ],
            [
                "6. Product Labelling & Standards (SLBS)",
                "How do mandatory/voluntary SLBS food & sea moss standards regulate species naming, moisture limits, net weight, batch codes, and expiry dates?",
                "SLBS-aligned label template & mandatory species/blend declaration rules.",
            ],
            [
                "7. Export Certification Requirements",
                "What DoF, Quarantine, Health, and destination-market rules (UK, EU, US FDA Prior Notice / FSMA 204) require verified lot lineage for export?",
                "Export Traceability Dossier checklist harmonized with Export Saint Lucia & Customs.",
            ],
            [
                "8. Data Protection & Information Sharing",
                "How does Saint Lucia's Data Protection Act govern farmer consent, Zero-PII public buyer verification, and data exchange across DoF, SLBS, MoH & Export SLU?",
                "Farmer consent template, Zero-PII firewall spec & draft Interagency Data-Sharing MOU.",
            ],
        ],
        [1.70, 3.30, 2.30],
        font_size=8.2,
    )

    # Page 4: Action Plan & Live Links
    doc.add_page_break()
    add_section_header(doc, "Section 5 · Coordinated Action Plan for Team & Department of Fisheries", "5. Pre-Submission Team Checklist & Product 1 DoF Co-Design Agenda")
    p5a = doc.add_paragraph()
    p5a.paragraph_format.space_after = Pt(3)
    r5a = p5a.add_run("A. Immediate Pre-Submission Team Sign-Off Checklist (Boland, Rufus, John):")
    r5a.bold = True
    r5a.font.size = Pt(9.4)
    r5a.font.color.rgb = CV_DARK
    add_bullets(
        doc,
        [
            ("Ms. Tessa Marie Boland (Team Leader): ", "Review Proposal §§1–6, Section 1B/1C legal & operational matrices, and Manual Ch. 4 segregation/species rules; sign Annex A1 CV."),
            ('Mr. Leandre "Fordy" Rufus, MBE (Deputy Team Leader): ', "Review institutional liaison & independent/association mobilization plan; confirm the 4 bracketed personal fields on Annex A2 CV (DOB, MSc degree title/dates, MISSL admission year, Kwéyòl verification) and sign Annex A2 CV."),
            ("Mr. B. Cuthbert John, PMP (Systems Architect): ", "Confirm final Technical (Envelope A) & separate Financial (Envelope B — US$113,000.00) PDF packaging per CRFM Amendment No. 1 and sign Annex A3 CV + Cover Letter."),
            ("Courtesy Alignment with Department of Fisheries: ", "Share this Response Brief and updated Proposal/Manual links with the Chief Fisheries Officer ahead of mobilization to confirm full responsiveness to the Department's guidance."),
        ],
        numbered=True,
    )

    p5b = doc.add_paragraph()
    p5b.paragraph_format.space_before = Pt(6)
    p5b.paragraph_format.space_after = Pt(3)
    r5b = p5b.add_run("B. Proposed Product 1 (Inception) Joint Co-Design Agenda with Department of Fisheries:")
    r5b.bold = True
    r5b.font.size = Pt(9.4)
    r5b.font.color.rgb = CV_DARK
    add_bullets(
        doc,
        [
            ("Site Verification & Selection: ", "Agree objective field criteria to ground-truth coastal cultivation sites, independent self-drying growers, voluntary associations, and processors before locking pilot locations."),
            ("Formal Identification Structure Co-Design: ", "Review our illustrative draft coding grammar with DoF technical officers and formally adopt DoF's preferred official Operator, Site, and Lot ID standard (Products 1–3)."),
            ("Interagency Legal Review Kick-Off: ", "Confirm DoF focal points and coordinate joint consultations with SLBS, MoH Environmental Health, PSEPA/NEMA, and Export Saint Lucia (zero consultation fatigue)."),
            ("Commercial Buyer & Incentive Alignment: ", "Identify participating local processors, hotels, and exporters willing to pilot Zero-PII origin verification and reward verified, single-species, properly dried lots."),
        ],
        numbered=True,
    )

    add_section_header(doc, "Section 6 · Verified Live Package Links (All Updated & Deployed)", "6. Direct Access to Amended Proposal, Manual, CVs & Live Prototype")
    add_styled_table(
        doc,
        ["Document / Deliverable", "Direct Verified URL (https://gfp-oecs.web.app/)"],
        [
            ["Full Amended Proposal + Key Expert CVs (PDF)", "https://gfp-oecs.web.app/docs/GFP_CRFM_Sea_Moss_RFP_Proposal_and_Key_Expert_CVs.pdf"],
            ["Full Amended Proposal + Key Expert CVs (Editable Word .docx)", "https://gfp-oecs.web.app/docs/GFP_CRFM_Sea_Moss_RFP_Proposal_and_Key_Expert_CVs.docx"],
            ["Standalone Key Expert CV Annexes A1–A3 (PDF)", "https://gfp-oecs.web.app/docs/GFP_CRFM_Key_Expert_CV_Annexes_A1_A3.pdf"],
            ["Standalone Key Expert CV Annexes A1–A3 (Editable Word .docx)", "https://gfp-oecs.web.app/docs/GFP_CRFM_Key_Expert_CV_Annexes_A1_A3.docx"],
            ["Amended Illustrated Operations Manual (Ch. 2, Ch. 4 & Fixed Fig. 3)", "https://gfp-oecs.web.app/docs/seamoss-manual.html"],
            ["Amended CRFM Submission Kit (Cover Letter, ST-01–ST-07 & Email)", "https://gfp-oecs.web.app/docs/crfm-rfp-submission-kit.html"],
            ["Live Indicative Sea Moss Traceability Proof-of-Concept (ST-02)", "https://gfp-oecs.web.app/?view=seamoss"],
        ],
        [3.15, 4.15],
        font_size=8.4,
    )

    add_callout(
        doc,
        "Prepared & Verified By: ",
        'The OECS Trading & Investment Company LLC (in technical partnership with The OECS AI Institute)  •  Team Leader: Ms. Tessa Marie Boland, MSc, BSc Chemistry  •  Deputy Team Leader: Mr. Leandre "Fordy" Rufus, MBE  •  Systems Architect & Project Director: Mr. B. Cuthbert John, PMP  •  Email: cuthbert@oecstrading.com  •  Tel/WhatsApp: +1 (954) 478-6113.',
        fill_hex=SEC_HDR_HEX,
        border_hex=BORDER_HEX,
        left_hex=CV_TEAL_HEX,
        lead_color=CV_DARK,
    )

    out_path = os.path.join(PUBLIC_DOCS, "GFP_CRFM_DoF_Review_Response_and_Recommendations.docx")
    doc.save(out_path)
    if os.path.exists(ARTIFACT_DIR):
        shutil.copy2(out_path, os.path.join(ARTIFACT_DIR, os.path.basename(out_path)))
    print(f"WORD GENERATED: {os.path.basename(out_path)} ({os.path.getsize(out_path)/1024:.1f} KB)")


if __name__ == "__main__":
    os.makedirs(PUBLIC_DOCS, exist_ok=True)
    build_dof_response_docx()
