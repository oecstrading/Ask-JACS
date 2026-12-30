#!/usr/bin/env python3
"""
Generates 3 professionally styled, editable Microsoft Word (.docx) executive letter suites
for GFP-Grow, Finance Prosper (v4.6.0) featuring the AI Automated OECS Bank, Credit Union
& ECPCGC Loan Application Dossier Engine:
  1. GFP_ECCB_Big_Push_Concept_Note_and_Letters.docx
  2. GFP_Multilateral_Outreach_Letters_v4.6.docx
  3. GFP_Ministerial_CreditUnion_and_Corporate_Letters_v4.6.docx
"""

import os
import shutil
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

PUBLIC_DOCS = os.path.abspath("public/docs")
ARTIFACT_DIR = (
    "/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/"
    "087f133a-1501-45d4-8041-d513936199e2"
)

NAVY = RGBColor(0x13, 0x29, 0x4B)
EMERALD = RGBColor(0x10, 0x3D, 0x30)
GOLD_DARK = RGBColor(0x9C, 0x76, 0x1A)
INK = RGBColor(0x18, 0x2A, 0x23)
MUTED = RGBColor(0x4C, 0x5F, 0x55)


def set_cell_shading(cell, fill_hex):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=80, bottom=80, left=120, right=120):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = OxmlElement("w:tcMar")
    for side, val in (("top", top), ("bottom", bottom), ("left", left), ("right", right)):
        node = OxmlElement(f"w:{side}")
        node.set(qn("w:w"), str(val))
        node.set(qn("w:type"), "dxa")
        tcMar.append(node)
    tcPr.append(tcMar)


def add_bottom_border(paragraph, color_hex="13294B", sz="12"):
    pPr = paragraph._p.get_or_add_pPr()
    pBdr = parse_xml(
        f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="{sz}" w:space="4" w:color="{color_hex}"/></w:pBdr>'
    )
    pPr.append(pBdr)


def create_base_doc(footer_text):
    doc = Document()
    for section in doc.sections:
        section.top_margin = Inches(0.7)
        section.bottom_margin = Inches(0.65)
        section.left_margin = Inches(0.8)
        section.right_margin = Inches(0.8)
        footer = section.footer
        fp = footer.paragraphs[0]
        fp.alignment = WD_ALIGN_PARAGRAPH.CENTER
        r = fp.add_run(footer_text)
        r.font.name = "Calibri"
        r.font.size = Pt(8.5)
        r.font.color.rgb = MUTED
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(10.5)
    normal.font.color.rgb = INK
    return doc


def add_letterhead(doc, accent_hex="13294B", accent_rgb=NAVY, right_url="https://gfp-oecs.web.app/?view=loan-pack"):
    tbl = doc.add_table(rows=1, cols=2)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Inches(4.4)
    tbl.columns[1].width = Inches(2.5)
    c0, c1 = tbl.rows[0].cells
    set_cell_margins(c0, 40, 80, 0, 60)
    set_cell_margins(c1, 40, 80, 60, 0)

    p0 = c0.paragraphs[0]
    p0.paragraph_format.space_after = Pt(2)
    r0 = p0.add_run("THE OECS TRADING & INVESTMENT COMPANY LLC")
    r0.bold = True
    r0.font.name = "Georgia"
    r0.font.size = Pt(13)
    r0.font.color.rgb = accent_rgb
    p0b = c0.add_paragraph()
    p0b.paragraph_format.space_after = Pt(0)
    r0b = p0b.add_run("In Partnership with The OECS AI Institute  |  GFP-Grow, Finance Prosper (v4.6.6)")
    r0b.bold = True
    r0b.font.size = Pt(9.2)
    r0b.font.color.rgb = EMERALD

    p1 = c1.paragraphs[0]
    p1.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    p1.paragraph_format.space_after = Pt(0)
    for idx, line in enumerate(["Castries, Saint Lucia", f"Live: {right_url}", "Date: January 2027"]):
        run = p1.add_run(("\n" if idx else "") + line)
        run.font.size = Pt(8.8)
        run.font.color.rgb = MUTED

    divider = doc.add_paragraph()
    divider.paragraph_format.space_before = Pt(0)
    divider.paragraph_format.space_after = Pt(10)
    add_bottom_border(divider, color_hex=accent_hex, sz="14")


def add_callout(doc, title, body, fill_hex="F2F7FA", border_hex="13294B"):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = tbl.rows[0].cells[0]
    set_cell_shading(cell, fill_hex)
    set_cell_margins(cell, 110, 110, 150, 150)
    tcPr = cell._tc.get_or_add_tcPr()
    tcBorders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:left w:val="single" w:sz="24" w:space="0" w:color="{border_hex}"/>'
        f'<w:top w:val="single" w:sz="4" w:space="0" w:color="CFE0D7"/>'
        f'<w:right w:val="single" w:sz="4" w:space="0" w:color="CFE0D7"/>'
        f'<w:bottom w:val="single" w:sz="4" w:space="0" w:color="CFE0D7"/>'
        f'</w:tcBorders>'
    )
    tcPr.append(tcBorders)
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    rt = p.add_run(title + "\n")
    rt.bold = True
    rt.font.size = Pt(10)
    rt.font.color.rgb = NAVY
    rb = p.add_run(body)
    rb.font.size = Pt(9.6)
    rb.font.color.rgb = INK
    sp = doc.add_paragraph()
    sp.paragraph_format.space_after = Pt(4)


def add_styled_table(doc, headers, rows, header_hex="13294B", col_widths=None):
    tbl = doc.add_table(rows=1 + len(rows), cols=len(headers))
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    for j, h in enumerate(headers):
        cell = tbl.rows[0].cells[j]
        if col_widths:
            cell.width = Inches(col_widths[j])
        set_cell_shading(cell, header_hex)
        set_cell_margins(cell, 80, 80, 100, 100)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        r = p.add_run(h)
        r.bold = True
        r.font.size = Pt(9.3)
        r.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    for i, row in enumerate(rows):
        bg = "FAFDFB" if i % 2 == 1 else "FFFFFF"
        for j, val in enumerate(row):
            cell = tbl.rows[i + 1].cells[j]
            if col_widths:
                cell.width = Inches(col_widths[j])
            set_cell_shading(cell, bg)
            set_cell_margins(cell, 70, 70, 100, 100)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            r = p.add_run(val)
            r.font.size = Pt(9.2)
            if j == 0:
                r.bold = True
                r.font.color.rgb = NAVY
    sp = doc.add_paragraph()
    sp.paragraph_format.space_after = Pt(4)


def add_para(doc, text, bold_prefix=None, space_after=6, italic=False, color=INK, size=10.3):
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(space_after)
    p.paragraph_format.line_spacing = 1.18
    if bold_prefix:
        rp = p.add_run(bold_prefix)
        rp.bold = True
        rp.font.size = Pt(size)
        rp.font.color.rgb = NAVY
    r = p.add_run(text)
    r.italic = italic
    r.font.size = Pt(size)
    r.font.color.rgb = color
    return p


def add_bullet(doc, lead, text, numbered_idx=None):
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.28)
    p.paragraph_format.first_line_indent = Inches(-0.18)
    p.paragraph_format.space_after = Pt(4.5)
    p.paragraph_format.line_spacing = 1.15
    marker = f"{numbered_idx}. " if numbered_idx is not None else "• "
    rm = p.add_run(marker)
    rm.bold = True
    rm.font.size = Pt(10)
    rm.font.color.rgb = EMERALD
    rl = p.add_run(lead + " ")
    rl.bold = True
    rl.font.size = Pt(10)
    rl.font.color.rgb = NAVY
    rt = p.add_run(text)
    rt.font.size = Pt(10)
    rt.font.color.rgb = INK


def add_section_heading(doc, eyebrow, title, color=NAVY):
    pe = doc.add_paragraph()
    pe.paragraph_format.space_before = Pt(4)
    pe.paragraph_format.space_after = Pt(1)
    re = pe.add_run(eyebrow.upper())
    re.bold = True
    re.font.size = Pt(8.5)
    re.font.color.rgb = GOLD_DARK
    ph = doc.add_paragraph()
    ph.paragraph_format.space_after = Pt(6)
    rh = ph.add_run(title)
    rh.bold = True
    rh.font.name = "Georgia"
    rh.font.size = Pt(14.5)
    rh.font.color.rgb = color


def add_signature(doc, closing="Respectfully submitted,", signatory="[Your Full Name]", title="Managing Director"):
    add_para(doc, closing, space_after=14)
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(2)
    r1 = p.add_run(signatory + "\n")
    r1.bold = True
    r1.font.size = Pt(10.5)
    r1.font.color.rgb = NAVY
    r2 = p.add_run(
        f"{title}, The OECS Trading & Investment Company LLC  |  Powered by The OECS AI Institute\n"
        "Castries, Saint Lucia  |  Tel / WhatsApp: +1 (758) [XXX-XXXX]  |  Email: [director@oecstrading.com]\n"
        "Live Platform: https://gfp-oecs.web.app/  |  AI Loan & ECPCGC Studio: https://gfp-oecs.web.app/?view=loan-pack"
    )
    r2.font.size = Pt(9.2)
    r2.font.color.rgb = MUTED


def save_both(doc, filename):
    out_path = os.path.join(PUBLIC_DOCS, filename)
    doc.save(out_path)
    if os.path.exists(ARTIFACT_DIR):
        shutil.copy2(out_path, os.path.join(ARTIFACT_DIR, filename))
    kb = os.path.getsize(out_path) / 1024
    print(f"DOCX GENERATED: {filename} ({kb:.1f} KB)")


# ==============================================================================
# 1. ECCB "THE BIG PUSH" EXECUTIVE CONCEPT NOTE & 3 FORMAL LETTERS (v4.6.6)
# ==============================================================================
def build_eccb_docx():
    doc = create_base_doc(
        "GFP-Grow, Finance Prosper (v4.6.6)  ·  ECCB 'The Big Push' Executive Concept Note & Letters  ·  https://gfp-oecs.web.app/?view=loan-pack"
    )

    # Cover Header Banner Table
    banner = doc.add_table(rows=1, cols=1)
    banner.alignment = WD_TABLE_ALIGNMENT.CENTER
    cell = banner.rows[0].cells[0]
    set_cell_shading(cell, "13294B")
    set_cell_margins(cell, 160, 160, 200, 200)
    pb = cell.paragraphs[0]
    pb.paragraph_format.space_after = Pt(4)
    r_ey = pb.add_run("EXECUTIVE CONCEPT NOTE & FORMAL OUTREACH SUITE  ·  ECCB STRATEGIC PLAN 2026–2031  ·  v4.6.6\n")
    r_ey.bold = True
    r_ey.font.size = Pt(8.8)
    r_ey.font.color.rgb = RGBColor(0xF4, 0xDF, 0xA2)
    r_t = pb.add_run("Operationalizing “The Big Push” in Agriculture, Fisheries & Bankable AI-Automated ECPCGC Rural Credit Across the ECCU\n")
    r_t.bold = True
    r_t.font.name = "Georgia"
    r_t.font.size = Pt(16)
    r_t.font.color.rgb = RGBColor(0xFF, 0xFF, 0xFF)
    r_s = pb.add_run(
        "Submitted by The OECS Trading & Investment Company LLC in partnership with The OECS AI Institute  —  "
        "Featuring GFP-Grow, Finance Prosper (v4.6.6): AI Loan & ECPCGC Engine, Auto-Attached Bank Financial Annexes (B1–C2), "
        "What-If 8-Point Bankability + 1-Click Auto-Optimize, and SHA-256 Digital Signing / Bank Email Dispatch."
    )
    r_s.font.size = Pt(9.8)
    r_s.font.color.rgb = RGBColor(0xE2, 0xEE, 0xF5)
    doc.add_paragraph().paragraph_format.space_after = Pt(2)

    add_section_heading(doc, "Section 1 · Executive Context & The Big Push Execution Gap", "Bridging ECCB Policy Firepower and Farm-Level Credit & Output")
    add_para(
        doc,
        "On March 31, 2026, the Eastern Caribbean Central Bank (ECCB) launched its 2026–2031 Strategic Plan, "
        "“The Big Push: Collective Action for Shared Prosperity in the ECCU,” challenging the eight member territories "
        "to double regional GDP and per-capita wealth over a decade (~7% annual growth). Governor Timothy N. J. Antoine "
        "named Food & Nutrition Security and Unlocking Credit for Farmers, Fishers, and MSMEs among the Monetary Council's "
        "highest priorities—emphasizing that “plans do not change outcomes; execution, partnerships, and collective action do.”"
    )
    add_callout(
        doc,
        "Two Verified ECCB Structural Bottlenecks GFP v4.6.6 Now Directly Eliminates:",
        "1. Diverging Food Import Bill: Over 80% of ECCU food is imported (14% of GDP in 2023–2024 vs. 12% in 2019). "
        "GFP pairs ECCB's Food Import Bill Tracker with a real-time Local Production & SLUMPA/NAMIS Farmgate Price Feed.\n"
        "2. The Agri-Credit Bankability, Paperwork & Collateral Wall: ECCU institutions hold EC$1.41B in excess liquidity and ECPCGC "
        "has surpassed 300 guarantees (EC$30M), yet rural farmers/fishers get rejected for lacking reconciled 3-year P&Ls, balanced Balance Sheets, "
        "12-month seasonal cash flows, climate-stressed DSCRs, and E&S forms. GFP v4.6.6 eliminates that barrier in 3 taps or 3 spoken questions—"
        "auto-attaching Financial Annexes B1–C2 (EC$0.00 Balance Sheet identity Y0–Y3), running an 8-Point ECCB/Bank/ECPCGC Bankability & What-If Stress Test "
        "with 1-Click Auto-Optimize to Bankable, and enabling SHA-256 Digital Signing, Wet-Ink Branch Print, or direct Bank Email (.eml) dispatch."
    )

    add_styled_table(
        doc,
        ["Big Push Theatre", "ECCB Priority / Constraint", "Live GFP-Grow, Finance Prosper (v4.6.6) Capability"],
        [
            ["1. Food & Nutrition Security", "Reach EC$1.4B (2030) food import target across poultry, livestock, vegetables & fisheries.", "36-species Agronomy/Livestock Hub, SLUMPA/NAMIS Price Feed (/?view=prices) & 30–60 day Forward-Harvest Marketplace."],
            ["2. Financial Deepening (v4.6.6 Breakthrough)", "Unlock ECPCGC guarantees (all 5 products), ECCU Credit Bureau onboarding & bankable agri-underwriting.", "AI Loan, Financial Annex & Bankability Engine (/?view=loan-pack): Auto-fills all 21 ECPCGC Participating Lenders & 5 Guarantees (up to 85% / 0% collateral), Tier 1/2 E&S Forms, Auto-Attached Annexes B1–C2 (3-Yr P&L, EC$0.00 Balance Sheet Y0–Y3, 12-Mo Seasonal Cash Flow, Amortization), Interactive What-If 8-Point Bankability & 1-Click Auto-Optimize, 8-Point AML/FATCA/Credit Bureau Gate, SHA-256 Digital Signing & direct Bank Email (.eml)."],
            ["3. Energy & Climate Resilience", "Cut fossil dependence, deploy RREIIF renewable facility inside ECPCGC & mitigate climate shocks.", "SIDS Solar Farm & Livestock IoT Kits (US$165–$1,950) with 1-tap auto-handoff into a bankable Equipment Loan & ECPCGC Pack (/?view=automation) stress-tested at −20% storm shock."],
            ["4. Digital & Accountable AI", "Digital, data-driven ECCU with accountable AI & Fast Payment modernization.", "AskJACS AI (CARDI/FAO/CABI/WOAH grounded), 100% Offline On-Device Vision Pest Triage (/?view=offline-triage) & 3-Question Voice-Fill Loan Automation."],
            ["5. Human Capital & Productivity", "Grow output per worker across an aging rural farming population.", "Vision-First WCAG AAA & Saint Lucian Kwéyòl Voice OS (/?view=mobile) + OECS AI Institute & SALCC Academy."],
            ["6. Tourism 2.0 & Blue Economy", "Increase local hotel sourcing & formalize fisheries/sea moss value chains.", "Farm/Boat-to-Hotel Procurement + Saint Lucia Sea Moss 10-CTE Zero-PII QR Traceability (/?view=seamoss, US$0/yr QR cost, 0.2 ms recall) + Tier 2 Coastal E&S automation."],
        ],
        col_widths=[1.45, 2.25, 3.2],
    )

    add_section_heading(doc, "Section 2 · Three-Track ECCU Partnership & Flagship Pilot Budget", "Blended 12-Month Saint Lucia Flagship Pilot (US$385,000) → 8-Territory ECCU Scale-Up (US$1.85M)")
    add_styled_table(
        doc,
        ["Workstream", "Pilot Deliverable & Big Push KPI", "Budget (USD)"],
        [
            ["1. Automated Loan, Bankability, CU & ECPCGC Bridge", "2 Credit Unions + SLDB/Participating Banks onboarded, OpenAPI 3.1 Emortelle sandbox, 100 signed 8/8 BANKABLE ECPCGC & Financial Annex Dossiers", "$95,000"],
            ["2. Local Production & HoReCa Linkage", "SLUMPA/NAMIS enumerator feed, 500 farmers/fishers & 15 supermarket/resort buyers", "$85,000"],
            ["3. 20-Farm SIDS Solar IoT & Sea Moss Trial", "20 solar drip/greenhouse/poultry/sea moss drying kits + 90-day yield & payback telemetry", "$90,000"],
            ["4. OECS AI Institute Training & Kwéyòl Inclusion", "Training-of-Trainers for 25 Extension/Fisheries Officers, Credit Officers & women/youth co-ops", "$75,000"],
            ["5. Independent Audit & ECCU Scale Blueprint", "Independent financial/security audit + 8-territory ECCU rollout blueprint for Monetary Council", "$40,000"],
            ["TOTAL 12-MONTH FLAGSHIP PILOT", "Blended Co-Financing: CDB / IDB Lab / FAO / CRFM / Private Co-Share (Zero ECCB balance-sheet risk)", "US$385,000"],
        ],
        col_widths=[2.1, 3.7, 1.1],
    )
    add_callout(
        doc,
        "Governance, Regulatory & ECPCGC Compliance Safeguards:",
        "Generated loan packs and financial annexes (B1–C2) are strictly labeled unaudited management drafts and Participating Lender transmittal aids. "
        "Borrowers submit completed packs to authorized Participating Lenders for ECPCGC Portal adjudication; 100% of credit decisions remain under human Credit Committees."
    )

    # LETTER 1: GOVERNOR ANTOINE
    doc.add_page_break()
    add_letterhead(doc, "13294B", NAVY, "https://gfp-oecs.web.app/?view=loan-pack")
    add_para(
        doc,
        "Mr. Timothy N. J. Antoine\nGovernor, Eastern Caribbean Central Bank (ECCB)\nBird Rock Road, P.O. Box 89, Basseterre\nSaint Christopher (St. Kitts) and Nevis",
        space_after=8,
    )
    add_para(
        doc,
        "Operationalizing “The Big Push” in Food Security, Rural Productivity & Bankable AI-Automated ECPCGC Agricultural Credit — Executive Concept Note, Gap Report & Request for Briefing (GFP v4.6.6)",
        bold_prefix="Subject: ",
        space_after=8,
    )
    add_para(doc, "Dear Governor Antoine,")
    add_para(
        doc,
        "Warm greetings from Saint Lucia, and our sincere congratulations on your re-appointment and the landmark launch of the ECCB Strategic Plan 2026–2031, “The Big Push: Collective Action for Shared Prosperity in the ECCU.”"
    )
    add_para(
        doc,
        "Your clear call at the March 31, 2026 launch resonated deeply across our region: while the ECCB safeguards monetary and financial stability, actual transformation requires private-sector execution, accountable artificial intelligence, and practical partnerships that enable a Caribbean farmer or fisher to produce competitively, access credit from our EC$1.41 billion in domestic liquidity, and cut our food import bill toward the EC$1.4 billion (2030) target."
    )
    add_para(
        doc,
        "Over the past year, The OECS Trading & Investment Company LLC and our training partner, The OECS AI Institute, engineered and live-tested GFP-Grow, Finance Prosper (v4.6.6) (https://gfp-oecs.web.app/) specifically to close the last-mile execution gap inside six of the seven Big Push Theatres of Transformation:"
    )
    add_bullet(
        doc,
        "Breakthrough AI Loan, Financial Annex & 8-Point Bankability Engine (/?view=loan-pack):",
        "Eliminates the #1 barrier keeping smallholders and fishers out of formal credit. In 3 taps—or a 3-question Voice-Fill for non-typing and visually impaired producers—GFP pulls from the farmer's double-entry ledger to auto-fill completed Bank, Credit Union (Emortelle), and Development Bank (SLDB/AID Bank/GDB) loan applications across all 21 official ECPCGC Participating Lenders and all 5 ECPCGC Guarantee products (including 0%-collateral MSME Growth 80% and TaiwanICDF Women's 85%), complete with Tier 1 & Tier 2 E&S Screening Forms. Crucially, v4.6.6 now auto-attaches 5 Bank-Compliant Financial Annexes—3-Year Projected P&L (B1), Opening + 3-Year Double-Entry Balance Sheet reconciled to EC$0.00 (B2), 8-Point ECCB/Bank/ECPCGC Bankability & −20% Climate Stress-Test Scorecard (B3), 12-Month Seasonal Cash Flow (C1), and Full Amortization Schedule (C2)—paired with an Interactive What-If Modeler that diagnoses exact EC$ shortfalls and offers 1-Click Auto-Optimize to Bankable, plus 8-Point AML/PEP/FATCA/ECCU Credit Bureau Compliance, SHA-256 Digital E-Signing, Wet-Ink Branch Print, and direct Bank Email (.eml) dispatch.",
        numbered_idx=1,
    )
    add_bullet(
        doc,
        "Local Production Companion to the ECCB Food Import Bill Tracker:",
        "Combines live SLUMPA/NAMIS market price feeds (/?view=prices) and 30–60 day forward-harvest calendars (poultry, eggs, vegetables, root crops, seafood & sea moss) so hotels, supermarkets, and policymakers can actively substitute food imports.",
        numbered_idx=2,
    )
    add_bullet(
        doc,
        "Productivity & Solar Climate Resilience for an Aging Workforce:",
        "Integrates Vision-First WCAG AAA & Saint Lucian Kwéyòl hands-free voice operation (/?view=mobile), 100% offline pest/disease vision triage (/?view=offline-triage), and low-cost Solar Farm & Livestock IoT Automation Kits (/?view=automation) with 1-tap automated equipment loan generation aligned with RREIIF.",
        numbered_idx=3,
    )
    add_para(
        doc,
        "We have enclosed our formal ECCB “Big Push” Executive Concept Note, our newly updated 8-Page Caribbean Agricultural & Rural Finance Comparative Benchmark & Gap Analysis (v4.6.6) (https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf), and a Sample Completed SLDB + ECPCGC TaiwanICDF (85%) Loan Dossier PDF with Full Financial Annexes B1–C2 (https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf) so your office can inspect the exact underwriting and bankability quality GFP produces for ECCU lenders, the ECPCGC, and the ECCU Credit Bureau."
    )
    add_para(
        doc,
        "We respectfully request a 30-minute Executive Zoom Briefing with your office and relevant ECCB technical leads (Research/Statistics, Financial Sector Supervision, and Payments/Financial Inclusion) during mid-January 2027 to demonstrate the live platform and explore how GFP can support the ECCU's Big Push execution agenda and the 11th Annual Growth & Resilience Dialogue."
    )
    add_signature(doc, "With highest esteem and commitment to regional transformation,")

    # LETTER 2: ECPCGC CEO CARMEN GOMEZ-TRIGG
    doc.add_page_break()
    add_letterhead(doc, "103D30", EMERALD, "https://gfp-oecs.web.app/?view=ecpcgc")
    add_para(
        doc,
        "Ms. Carmen Gomez-Trigg\nChief Executive Officer, Eastern Caribbean Partial Credit Guarantee Corporation (ECPCGC)\nBird Rock Road, P.O. Box 188, Basseterre, Saint Christopher (St. Kitts) and Nevis\ncc: Dr. Stephen Louis, Director (Government of Saint Lucia), ECPCGC Board of Directors",
        space_after=8,
    )
    add_para(
        doc,
        "Turning Farmers, Fishers & Women Agri-Entrepreneurs into 8/8 Bankable ECPCGC-Ready Borrowers — Live Automated Dossier, What-If Financials & E&S Engine (GFP v4.6.6)",
        bold_prefix="Subject: ",
        space_after=8,
    )
    add_para(doc, "Dear Ms. Gomez-Trigg,")
    add_para(
        doc,
        "Congratulations to you and the entire ECPCGC team on surpassing 300 guaranteed loans exceeding EC$30 million across Antigua & Barbuda, Dominica, Grenada, St. Kitts & Nevis, Saint Lucia, and St. Vincent and the Grenadines—and on pioneering zero-upfront-collateral access through the MSME Growth Guarantee (80% up to EC$50K), the TaiwanICDF Women's Guarantee (85% up to EC$40K), and the emerging Caribbean Resilient Renewable Energy Infrastructure Investment Facility (RREIIF)."
    )
    add_para(
        doc,
        "As Governor Antoine highlighted in the ECCB's 2026–2031 Big Push Strategic Plan, expanding ECPCGC guarantees into agriculture, fisheries, and blue/green MSMEs is vital to reducing our regional food import bill. Yet participating banks, development banks, and credit unions still receive incomplete, unbankable files from rural producers—slowing origination before applications ever reach the ECPCGC Portal."
    )
    add_para(
        doc,
        "We have now engineered and launched live inside GFP-Grow, Finance Prosper (v4.6.6) a complete AI Loan, Financial Annex & ECPCGC Pre-Submission Dossier Engine (https://gfp-oecs.web.app/?view=loan-pack) modeled faithfully on ECPCGC's published guidelines:"
    )
    add_bullet(
        doc,
        "All 5 Official ECPCGC Guarantee Products & 21 Participating Lenders Encoded:",
        "Automatically matches each applicant to the optimal product—Classic (75% ≤EC$750K, 1.25× DSCR), Working Capital (80% ≤EC$200K), Start-Up (80% ≤EC$100K), MSME Growth (80% ≤EC$50K, 0% upfront collateral / 20% sinking fund), or TaiwanICDF Women's (85% ≤EC$40K, 0% upfront collateral)—calculates the 1.5% reducing-balance guarantee fee, and formats the full application for any of ECPCGC's 21 Participating Lenders across all 6 states."
    )
    add_bullet(
        doc,
        "NEW — Auto-Attached Bank Financial Annexes (B1–C2) & What-If 8-Point Bankability Engine:",
        "Automatically generates and attaches a 3-Year P&L (B1), Opening + 3-Year Double-Entry Balance Sheet verified EC$0.00 (B2), 8-Point ECCB/ECPCGC Bankability & −20% Climate Stress Scorecard (B3), 12-Month Seasonal Cash Flow (C1), and Full Amortization Schedule (C2). If projections fail DSCR, liquidity, leverage, or collateral rules, GFP pinpoints the exact EC$ gap and offers 1-Click Auto-Optimize to 8/8 Bankable before the file ever reaches the lender."
    )
    add_bullet(
        doc,
        "Official ECPCGC Tier 1/2 E&S Screening + SHA-256 Digital Signing & Bank Email:",
        "Pre-screens the World Bank / ECPCGC Exclusion List and Tier 2 Pest/Coastal checks, enforces an 8-Point AML/PEP/FATCA/Credit Bureau Gate, captures OECS Electronic Transactions Act SHA-256 Digital Signatures (or Wet-Ink Branch Print), and dispatches directly to the Participating Lender's credit desk."
    )
    add_bullet(
        doc,
        "Strict Respect for ECPCGC Governance & RREIIF Synergy:",
        "Every generated pack explicitly routes borrowers through their Participating Lender for ECPCGC Portal adjudication (2–5 day target), while our Solar Farm IoT Hub (/?view=automation) feeds RREIIF-aligned climate equipment dossiers directly into the engine."
    )
    add_para(
        doc,
        "You can inspect our live Sample Completed SLDB + ECPCGC TaiwanICDF (85%) Loan Dossier PDF (with Full Annexes B1–C2) at https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf alongside our updated Caribbean Comparative Benchmark & Gap Report (v4.6.6) (https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf). We would be honored to host a 30-minute live Zoom demonstration for you, Senior Credit Officer Chaz Nisbett, and your ESHS/underwriting team during the week of January 12, 2027."
    )
    add_signature(doc, "Warmest Caribbean regards,")

    # LETTER 3: MONETARY COUNCIL
    doc.add_page_break()
    add_letterhead(doc, "13294B", NAVY, "https://gfp-oecs.web.app/")
    add_para(
        doc,
        "The Honourable Dr. Irving McIntyre\nChairman, Monetary Council of the Eastern Caribbean Central Bank & Minister for Finance, Commonwealth of Dominica\nAnd Honourable Members of the ECCB Monetary Council (Anguilla · Antigua & Barbuda · Dominica · Grenada · Montserrat · St. Kitts & Nevis · Saint Lucia · St. Vincent & the Grenadines)\nThrough the Office of the Governor, Eastern Caribbean Central Bank, Basseterre, St. Kitts & Nevis",
        space_after=8,
    )
    add_para(
        doc,
        "Advancing Monetary Council “Big Push” Priorities — Live Bankable AI Loan/ECPCGC Automation, What-If Financial Annexes & Regional Green/Blue OS (GFP-Grow, Finance Prosper v4.6.6)",
        bold_prefix="Subject: ",
        space_after=8,
    )
    add_para(doc, "Honourable Chairman and Honourable Members of the Monetary Council,")
    add_para(
        doc,
        "We commend the Monetary Council's decisive leadership across its 112th, 113th, and 114th Meetings in endorsing “The Big Push”—committing the Eastern Caribbean Currency Union to double regional output over the next decade through urgent collective action in Food & Nutrition Security, Energy Security, Financial Deepening, Digital Transformation, and Climate Resilience."
    )
    add_para(
        doc,
        "As the Council noted in October 2026, the cost of delay rises over time. With ECCU food imports standing at 14% of GDP and widening trade deficits drawing on the foreign reserves that underpin our 50-year EC$2.70 currency peg, every member territory urgently needs a sovereign, low-cost execution platform that turns policy into measurable farm output, bankable rural credit, and import substitution."
    )
    add_para(
        doc,
        "Built right here in the OECS by The OECS Trading & Investment Company LLC and The OECS AI Institute, GFP-Grow, Finance Prosper (v4.6.6) is live today (https://gfp-oecs.web.app/) and already configured for all eight ECCU member states:"
    )
    add_bullet(
        doc,
        "Zero-Effort AI Loan, What-If Financial Annex & ECPCGC Engine (/?view=loan-pack):",
        "Empowers any farmer, fisher, or women-led agri-MSME—including non-typing and low-vision producers via 3-question Voice-Fill—to generate a digitally signed (SHA-256) or wet-ink-printable Bank, Development Bank (SLDB, AID Bank, GDB), Credit Union (Emortelle), and ECPCGC Guarantee dossier across all 21 Participating Lenders and 5 ECPCGC products—complete with auto-attached 3-Year P&L, EC$0.00 Reconciled Balance Sheet, 12-Month Seasonal Cash Flow, 8-Point Bankability & −20% Climate Stress Test (with 1-Click Auto-Optimize to Bankable), Tier 1/2 E&S forms, and 8-Point AML/FATCA/Credit Bureau compliance."
    )
    add_bullet(
        doc,
        "Mobilizing Domestic Liquidity Without Fiscal Strain:",
        "Equips credit unions and banks to deploy part of the ECCU's EC$1.41B excess liquidity safely into climate-smart agriculture and Solar IoT equipment (RREIIF aligned)—while our Saint Lucia Flagship Pilot (US$385K) and 8-territory rollout (US$1.85M) are structured for blended CDB, IDB Lab, FAO, CARDI, and CRFM co-funding."
    )
    add_bullet(
        doc,
        "Country-Isolated Sovereign Architecture & Inclusive Reach:",
        "Each Ministry retains sovereign control of accredited Extension Officer verifiers (/?view=verifier), national market price feeds (/?view=prices), and Sea Moss Traceability (/?view=seamoss), supporting English, Saint Lucian/Dominican Kwéyòl, French, and Spanish with 100% offline pest triage."
    )
    add_para(
        doc,
        "We respectfully request the opportunity to present a concise 15-minute live technical demonstration of GFP-Grow, Finance Prosper—including our automated Bankability & ECPCGC Dossier Studio (Sample PDF: https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf; Updated Institutional Gap Report: https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf)—to the Council's technical working group or as a featured regional innovation showcase at the upcoming 11th Annual ECCB Growth & Resilience Dialogue (GRD)."
    )
    add_signature(doc, "We remain at the full service of the Monetary Council and the people of the ECCU.\n\nRespectfully submitted,")

    save_both(doc, "GFP_ECCB_Big_Push_Concept_Note_and_Letters.docx")


# ==============================================================================
# 2. MULTILATERAL PARTNERS OUTREACH LETTERS (CDB, IDB, FAO, CARDI, IICA/CRFM)
# ==============================================================================
def build_multilateral_docx():
    doc = create_base_doc(
        "GFP-Grow, Finance Prosper (v4.6.6)  ·  Multilateral Partnership & Zoom Briefing Letters (CDB · IDB · FAO · CARDI · IICA · CRFM)  ·  https://gfp-oecs.web.app/"
    )

    letters = [
        (
            "Joint Executive Leadership — CDB, IDB / IDB Lab, FAO Caribbean, CARDI, IICA, CRFM & OECS Commission",
            "Strategic Partnership, Saint Lucia Pilot & Joint Executive Zoom Briefing: GFP-Grow, Finance Prosper v4.6.6 (Bankable AI Loan/ECPCGC & What-If Financial Annex Engine)",
            "Dear Executive Leaders and Regional Partners at CDB, IDB / IDB Lab, FAO, CARDI, IICA, CRFM, and the OECS Commission,",
            [
                "Across CARICOM and the OECS, our institutions share an urgent commitment under CARICOM Vision 25×2025+5 and the ECCB's “Big Push” (EC$1.4B 2030 food import target): lowering the Caribbean's food import bill, strengthening climate resilience after consecutive shocks like Hurricanes Beryl and Melissa, and unlocking bankable financing for smallholder farmers, livestock producers, fisherfolk, and coastal sea moss cooperatives.",
                "Over the past year, The OECS Trading & Investment Company LLC — powered by our training and capacity-development partner, The OECS AI Institute — has engineered and live-tested GFP-Grow, Finance Prosper (v4.6.6), a unified, offline-first Green & Blue Economy Digital Enterprise Operating System built specifically for Small Island Developing States.",
                "We are writing to formally propose a collaborative regional partnership — anchored by a 12-month Saint Lucia Flagship Pilot (US$385,000) and a 36-month blended Full-Funding Regional Rollout (US$1,850,000 total) — and to respectfully request a 45-minute Joint Executive Leaders Zoom Briefing (suggested dates: January 12, 14, or 19, 2027).",
            ],
            [
                ("NEW — AI Loan, Auto-Attached Financial Annex & 8-Point Bankability Engine (/?view=loan-pack):", "Auto-prefills official SLDB, OECS Credit Union (Emortelle), and all 21 official ECPCGC Participating Lender loan forms matching all 5 ECPCGC Guarantees (up to 85% / 0% upfront collateral) and Tier 1/2 E&S Screening Forms. Crucially, v4.6.6 auto-attaches 5 bank-compliant financial annexes—3-Year Projected P&L (B1), Opening + 3-Year Double-Entry Balance Sheet verified EC$0.00 (B2), 8-Point ECCB/Bank/ECPCGC Bankability & −20% Climate Stress Scorecard (B3), 12-Month Seasonal Cash Flow (C1), and Full Amortization (C2)—with an Interactive What-If Modeler that diagnoses exact EC$ shortfalls, offers 1-Click Auto-Optimize to 8/8 Bankable, enforces an 8-Point AML/FATCA/Credit Bureau Gate, and supports SHA-256 Digital E-Signing, Wet-Ink Branch Print, and direct Bank Email (.eml) dispatch."),
                ("Chartered Double-Entry Accounting & Credit Union Edition:", "Automated General Ledger, Income Statement, Balance Sheet, Cash Flow, Credit Readiness Index (CRI), Maker-Checker credit committee controls, and OpenAPI 3.1 Emortelle adapter."),
                ("AskJACS AI + 100% On-Device Offline Vision Triage:", "36-species multimodal Tele-Agronomy & Tele-Vet diagnostics PLUS zero-signal browser Canvas triage for the Top 15 OECS crop, livestock, and sea moss conditions."),
                ("Closed-Loop Solar Farm & Livestock IoT Automation Hub:", "6 SIDS presets with E-STOP, dry-run & Rain-Skip interlocks, flash-ready ESP32/LoRaWAN/Shelly/Tuya firmware, and 1-tap auto-handoff directly into the AI Loan & ECPCGC Dossier Engine."),
                ("Sea Moss Traceability, Price Intelligence & WCAG AAA Kwéyòl Voice OS:", "10-CTE BE-CLME+ traceability (0.2 ms recall, US$0/yr QR), SLUMPA/NAMIS/JAMIS market prices, SHA-256 Verifier Workbench, and full-screen Mobile PWA."),
            ],
            "Supporting Dossier: Live AI Loan & What-If Studio (https://gfp-oecs.web.app/?view=loan-pack) · Sample Completed SLDB + ECPCGC PDF with Annexes B1–C2 (https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf) · UPDATED v4.6.6 Comparative Benchmark & Gap Report PDF (https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf) · 7-Page Funding Proposal PDF (https://gfp-oecs.web.app/docs/GFP_Multilateral_Partnership_and_Funding_Proposal.pdf).",
        ),
        (
            "Office of the President & Director of Projects / Agriculture Division — Caribbean Development Bank (CDB), Barbados",
            "CDB Partnership, Saint Lucia Pilot & Zoom Briefing: Bankable AI Loan/ECPCGC Dossiers, What-If Financial Annexes & CSAKIP Last-Mile Execution (GFP v4.6.6)",
            "Dear Executive Leadership and Agriculture & Food Security Team at the Caribbean Development Bank,",
            [
                "We deeply admire CDB's leadership in modernizing Caribbean agriculture across Borrowing Member Countries through CSAKIP, gender- and youth-inclusive food security investments, the CDB–ECCB Digital Finance partnership, and concessional lending through national DFIs (SLDB, AID Bank, GDB).",
                "We are writing to propose a formal CDB–GFP partnership, co-funding of our Saint Lucia Flagship Pilot (US$385,000) and 36-month OECS/CARICOM regional scale-up (US$1.85M blended facility), and to request a 45-minute Executive Zoom Briefing with your key leaders.",
            ],
            [
                ("NEW Bankable AI Loan, What-If Financial Annex & ECPCGC Engine (/?view=loan-pack):", "Compiles complete SLDB, AID Bank, GDB, Credit Union (Emortelle), and Commercial Bank dossiers across all 21 official ECPCGC Participating Lenders and 5 ECPCGC Guarantees (up to 85% / 0% collateral) with Tier 1/2 E&S Forms—auto-attaching 3-Year P&L (B1), Opening + 3-Year Double-Entry Balance Sheet verified EC$0.00 (B2), 8-Point Bankability & −20% Climate Stress Scorecard (B3), 12-Month Seasonal Cash Flow (C1), and Full Amortization (C2), plus Interactive What-If Gap Diagnosis, 1-Click Auto-Optimize to 8/8 Bankable, SHA-256 Digital Signing, Wet-Ink Print & Bank Email (.eml)."),
                ("Climate-Smart Solar Equipment Financing:", "1-tap 'Apply for Climate-Smart Equipment Loan' inside the Farm & Livestock Automation Hub pre-fills exact US$165–$1,950 solar drip, poultry cooling, and LoRaWAN kit costs straight into the Loan & ECPCGC Dossier Engine (3.0–4.7 month projected payback)."),
                ("Inclusive by Design:", "Vision-First WCAG AAA blind/low-vision UX, Zero-Effort Water Mode, and Saint Lucian Kwéyòl voice support so women, youth, and older producers are never excluded."),
            ],
            "Live AI Loan & What-If Studio: https://gfp-oecs.web.app/?view=loan-pack · Sample Completed Loan PDF (Annexes B1–C2): https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf · UPDATED v4.6.6 Gap Report PDF: https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf.",
        ),
        (
            "Caribbean Country Department & Innovation / Agri-FinTech Leads — IDB & IDB Lab",
            "IDB / IDB Lab Partnership & Zoom Briefing: Bankable AI Loan/What-If Financial Annex Engine, ECPCGC Automation & Blue-Green FinTech OS (GFP v4.6.6)",
            "Dear IDB and IDB Lab Caribbean Leadership,",
            [
                "Inspired by the IDB/OECD/CDB Caribbean Development Dynamics 2026 findings on closing the region's resilience, data, and MSME credit gap, we are writing to propose an IDB / IDB Lab partnership and blended funding collaboration for GFP-Grow, Finance Prosper (v4.6.6) — and to invite your key leaders to a 45-minute Executive Zoom Demonstration.",
            ],
            [
                ("Breakthrough Bankable Agri-FinTech Origination & What-If Underwriting Engine (/?view=loan-pack):", "Auto-prefills standardized Bank, Credit Union (Emortelle), and DFI loan applications across all 21 official ECPCGC Participating Lenders and 5 ECPCGC Guarantees (up to 85% / 0% collateral) with World Bank/ECPCGC Tier 1 & Tier 2 E&S Forms. Newly launched in v4.6.6: auto-attached 3-Year P&L (B1), Opening + 3-Year Double-Entry Balance Sheet verified EC$0.00 (B2), 8-Point Bankability & −20% Climate Stress Scorecard (B3), 12-Month Seasonal Cash Flow (C1), and Full Amortization (C2) — paired with Interactive What-If Gap Diagnosis, 1-Click Auto-Optimize to 8/8 Bankable, 8-Point AML/FATCA/Credit Bureau Gate, SHA-256 Digital Signing & direct Bank Email (.eml)."),
                ("End-to-End MSME Digitization & Open Solar IoT:", "Unites Chartered double-entry accounting, SHA-256 Digital Enterprise Passports, 100% offline vision pest triage, forward-harvest B2B supermarket/hotel offtake, and flash-ready ESP32/LoRaWAN/Shelly/Tuya solar automation in one offline-first Mobile PWA."),
                ("Verified Engineering & Commercial Sustainability:", "42/42 automated Cloud Functions security/accounting tests, 86/86 live headless Chrome E2E checks passing (0px layout overflow across all financial annexes), server MFA/RBAC (AF-SEC-001), staging isolation (AF-SEC-002), transitioning by Month 36 to self-sustaining SaaS + Institutional Licensing."),
            ],
            "Live AI Loan & What-If Studio: https://gfp-oecs.web.app/?view=loan-pack · Sample Completed Loan PDF: https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf · UPDATED v4.6.6 Gap Report PDF: https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf.",
        ),
        (
            "Sub-Regional Coordinator for the Caribbean (SLC) & Digital Agriculture Team — FAO, Barbados",
            "FAO Caribbean Partnership & Executive Zoom Briefing: Sustaining Caribbean Digital Sensors, Hand-in-Hand & Bankable Climate-Smart Credit via GFP v4.6.6",
            "Dear Sub-Regional Coordinator and FAO Caribbean Digital Agriculture Team,",
            [
                "FAO's recent digital sensor, drone, Hand-in-Hand Geospatial, and TECA initiatives across Saint Lucia, Barbados, Antigua & Barbuda, and Grenada have built vital technical momentum for Caribbean climate-smart agriculture.",
                "We are reaching out to propose a formal FAO–GFP partnership — co-funding our Saint Lucia Flagship Pilot (US$385,000) and regional OECS/CARICOM scale-up — and to request a 45-minute Executive Zoom Briefing with your regional leaders.",
            ],
            [
                ("NEW Bankable AI Loan, What-If Financial Annex & ECPCGC Financing Bridge (/?view=loan-pack):", "Converts FAO-aligned climate-smart practices and sensor investments into completed, SHA-256 digitally signed Development Bank, Credit Union, and ECPCGC Guarantee loan dossiers — automatically attaching 3-Year P&L (B1), EC$0.00 Reconciled Balance Sheet (B2), 8-Point Bankability & −20% Climate Stress Scorecard (B3), 12-Month Seasonal Cash Flow (C1), and Tier 1/2 E&S Screening Forms with 1-Click Auto-Optimize to Bankable."),
                ("Permanent Operational Home for FAO Sensors & Knowledge:", "Flash-ready ESP32/LoRaWAN/Shelly/Tuya automation hub + native integration of FAO TECA, FAO Crop Information, FAO Animal Production, and FAO Hand-in-Hand GIS inside GFP's 20-source Knowledge Hub."),
                ("Zero-Signal Offline Vision Triage & Nutrition Security:", "100% offline browser Canvas pest triage for Top 15 OECS crop/livestock/sea-moss conditions with Kwéyòl/English spoken containment guidance."),
            ],
            "Live AI Loan & What-If Studio: https://gfp-oecs.web.app/?view=loan-pack · Sample Loan PDF: https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf · UPDATED v4.6.6 Gap Report PDF: https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf.",
        ),
        (
            "Executive Director & Technology / Information Systems Lead — CARDI, Trinidad & Tobago",
            "CARDI–GFP Strategic Partnership & Zoom Briefing: Connecting Dr. Agro® & AlimenTro® to Bankable AI Loan/What-If Financials & Offline OECS Triage (v4.6.6)",
            "Dear Executive Director and Leadership Team at CARDI,",
            [
                "Congratulations to CARDI and AGROSAVIA on the June 2026 Caribbean rollout of Dr. Agro® and AlimenTro® — a landmark step in bringing scientific pest diagnostics and local forage nutrition directly to regional producers.",
                "We have already integrated direct links to CARDI, Dr. Agro®, and AlimenTro® inside GFP-Grow, Finance Prosper (v4.6.6) and propose a formal CARDI–GFP partnership within our co-funded Saint Lucia Pilot (US$385,000) and regional rollout (US$1.85M), plus a 45-minute Executive Zoom Briefing.",
            ],
            [
                ("Wrapping CARDI Science in Bankable Credit & What-If Financial Modeling:", "Pairs agronomy and double-entry crop budgets with our AI Loan, What-If Financial Annex & ECPCGC Engine (/?view=loan-pack) — turning CARDI's virus-free sweet potato, yam, and hot pepper varieties into digitally signed, 8/8 Bankable SLDB/Credit Union/ECPCGC (up to 85% cover, 0% collateral) loan dossiers complete with 3-Year P&L, EC$0.00 Balance Sheet, 12-Month Seasonal Cash Flow, and verified supermarket/hotel offtake."),
                ("Joint Scientific Validation of Offline On-Device Vision Triage:", "Zero-signal browser Canvas triage engine covering Top 15 OECS crop, poultry, small-ruminant, and sea moss conditions (with Kwéyòl/English audio) ready for CARDI scientific co-validation across all 14 CARICOM states."),
                ("Livestock & Small Ruminant Integration:", "Pairing AlimenTro® tropical forage nutrition with GFP's livestock feed/water/withdrawal-date calculators, Tele-Vet Exam Room, and automated livestock expansion loan packs."),
            ],
            "Live AI Loan & What-If Studio: https://gfp-oecs.web.app/?view=loan-pack · Sample Loan PDF: https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf · UPDATED v4.6.6 Gap Report PDF: https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf.",
        ),
        (
            "Regional Directors & Programme Leads — IICA (Caribbean / Fab Lab) & CRFM (BE-CLME+ / FEWER)",
            "IICA / CRFM Partnership & Zoom Briefing: Bankable Fisheries & Agri-MSME Loan/What-If Financial Engine, Open IoT Fab Labs & Sea Moss Traceability (GFP v4.6.6)",
            "Dear Regional Leadership at IICA and the Caribbean Regional Fisheries Mechanism (CRFM),",
            [
                "Following IICA's pioneering Jamaica Agricultural IoT Fab Lab launch, the July 2026 IICA–CDB 'Moving Products to Markets, Literally!' Agri-MSME Forum, and CRFM's BE-CLME+ Sea Moss Traceability & Digital Fisheries initiatives, we propose an integrated partnership around GFP-Grow, Finance Prosper (v4.6.6) and request a 45-minute Executive Zoom Briefing.",
            ],
            [
                ("NEW Bankable Fisheries, Sea Moss & Agri-MSME Loan + What-If Financial Annex Engine (/?view=loan-pack):", "Auto-generates digitally signed (SHA-256) or wet-ink-printable SLDB Agriculture/Fishing, Credit Union (Emortelle), and all 21 official ECPCGC Participating Lender loan dossiers — complete with Department of Fisheries Status Report checklists, Tier 2 Coastal/Marine E&S Screening Forms, auto-attached 3-Year P&L, EC$0.00 Balance Sheet, 12-Month Seasonal Cash Flow, 8-Point Bankability & −20% Climate Stress Test (with 1-Click Auto-Optimize to Bankable), and 0%-collateral MSME Growth (80%) & TaiwanICDF Women's (85%) guarantee matching."),
                ("For IICA (Open Hardware & Market Access):", "Flash-ready ESP32, LoRaWAN, Shelly, and Tuya firmware designed for Caribbean Fab Lab prototyping — with 1-tap automated equipment loan handoff and Forward-Harvest Marketplace + SLUMPA/NAMIS/JAMIS Price Feed."),
                ("For CRFM (Blue Economy & Sea Moss Traceability):", "Turnkey Saint Lucia Sea Moss Traceability System (BE-CLME+ Activity 1.1.2.3) with all 10 CTEs, 0.2 ms mock recall, Zero-PII public buyer verification, US$0/yr thermal ISO QR printing, 15-org Sea Moss Academy, and Zero-Effort Water Mode."),
            ],
            "Live AI Loan & What-If Studio: https://gfp-oecs.web.app/?view=loan-pack · Sample Loan PDF: https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf · UPDATED v4.6.6 Gap Report PDF: https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf.",
        ),
    ]

    for idx, (to_line, subj, salutation, paras, bullets, links_line) in enumerate(letters):
        if idx > 0:
            doc.add_page_break()
        add_letterhead(doc, "103D30", EMERALD, "https://gfp-oecs.web.app/?view=loan-pack")
        add_para(doc, to_line, bold_prefix="To: ", space_after=4)
        add_para(doc, subj, bold_prefix="Subject: ", space_after=8)
        add_para(doc, salutation)
        for p in paras:
            add_para(doc, p)
        for lead, txt in bullets:
            add_bullet(doc, lead, txt)
        add_callout(doc, "Verified Live Links & Supporting Documentation:", links_line, fill_hex="F4FAF7", border_hex="103D30")
        add_signature(doc, "With warm Caribbean regards,")

    save_both(doc, "GFP_Multilateral_Outreach_Letters_v4.6.docx")


# ==============================================================================
# 3. MINISTERIAL, COMMERCIAL BANK, CREDIT UNION & CORPORATE LAUNCH LETTERS (v4.6.6)
# ==============================================================================
def build_launch_letters_docx():
    doc = create_base_doc(
        "GFP-Grow, Finance Prosper (v4.6.6)  ·  Ministerial, Bank, Credit Union & Corporate Launch Letters  ·  https://gfp-oecs.web.app/?view=loan-pack"
    )

    # Letter 1: Ministers of Agriculture & Fisheries
    add_letterhead(doc, "103D30", EMERALD, "https://gfp-oecs.web.app/?view=loan-pack")
    add_para(
        doc,
        "Honourable Minister of Agriculture, Fisheries & Food Security\nMinistry of Agriculture, Fisheries, Food Security & Rural Development\n[Territory / Saint Lucia]",
        space_after=6,
    )
    add_para(
        doc,
        "Formal Introduction & Executive Demonstration — GFP-Grow, Finance Prosper (v4.6.6) (Bankable AI Loan/ECPCGC & What-If Financial Engine, Solar Farm IoT & Sea Moss Traceability)",
        bold_prefix="Subject: ",
        space_after=8,
    )
    add_para(doc, "Dear Honourable Minister,")
    add_para(
        doc,
        "On behalf of The OECS AI Institute and OECS Trading & Investment Company LLC, I have the honour to formally introduce GFP-Grow, Finance Prosper (v4.6.6) — powered by The OECS AI Institute and featuring AskJACS AI — a sovereign, offline-capable Green & Blue Economy digital enterprise platform designed to advance food security, cut the regional food import bill toward the ECCB “Big Push” EC$1.4B (2030) target, and turn smallholders into bankable borrowers across your territory and the wider OECS/CARICOM."
    )
    add_bullet(
        doc,
        "NEW — Zero-Effort AI Loan, What-If Financial Annex & ECPCGC Engine (/?view=loan-pack):",
        "Allows any farmer, fisher, or women-led cooperative—in 3 taps or 3 spoken questions—to auto-fill completed Development Bank (SLDB / AID Bank / GDB), Credit Union (Emortelle), and Commercial Bank loan applications across all 21 official ECPCGC Participating Lenders and all 5 ECPCGC Guarantees (including 0%-collateral MSME Growth 80% & TaiwanICDF Women's 85%), complete with official Tier 1 & Tier 2 E&S Screening Forms, 5 Auto-Attached Financial Annexes (3-Yr P&L, EC$0.00 Reconciled Balance Sheet, 8-Point Bankability & −20% Climate Stress Scorecard with 1-Click Auto-Optimize, 12-Mo Seasonal Cash Flow, Amortization), SHA-256 Digital Signing / Wet-Ink Print / Bank Email, and Ministry permit checklists."
    )
    add_bullet(
        doc,
        "Saint Lucia Sea Moss Traceability & Blue Economy Hub (BE-CLME+ Activity 1.1.2.3):",
        "Complete 10-stage CTE/KDE traceability from marine plots to export cartons, internal US$0/yr ISO QR labels, Zero-PII public buyer verification, 0.2 ms mock recall, and a 6-module Sea Moss Academy linked to 15 global organizations."
    )
    add_bullet(
        doc,
        "24/7 AI Extension, Offline Vision Pest Triage & Solar Farm IoT:",
        "Multilingual voice/text support (English, Saint Lucian Kwéyòl, French, Spanish), 100% zero-signal on-device pest triage, and low-cost solar drip/greenhouse/poultry automation kits."
    )
    add_bullet(
        doc,
        "Accredited Verifier Workbench, Mobile Phone PWA & Ministry Sponsorship:",
        "Ministry Extension & Fisheries Officers issue SHA-256 Digital Enterprise Passports (/?view=verifier), log live SLUMPA/NAMIS market prices, and distribute Ministry voucher sponsorship codes—backed by WCAG AAA Vision-First & Kwéyòl Voice accessibility."
    )
    add_para(
        doc,
        "We have enclosed our Sample Completed SLDB + ECPCGC Loan Dossier PDF with Full Financial Annexes B1–C2 (https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf) and our updated 8-Page Caribbean Comparative Benchmark & Gap Report (https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf), and would be honoured to schedule a concise 20-minute Executive Demonstration during Q1 2027."
    )
    add_signature(doc, "Respectfully yours,")

    # Letter 2: Commercial Banks, Development Banks & Credit Unions
    doc.add_page_break()
    add_letterhead(doc, "13294B", NAVY, "https://gfp-oecs.web.app/?view=loan-pack")
    add_para(
        doc,
        "General Manager / Chief Risk Officer / Head of Credit — Agricultural, Fisheries & MSME Lending\n[Commercial Bank / Development Bank (SLDB/AID/GDB) / Credit Union Name]\n[Territory / Saint Lucia]",
        space_after=6,
    )
    add_para(
        doc,
        "Receiving Digitally Signed, 8/8 Bankable Agricultural & Fisheries Loan Dossiers — Auto-Attached 3-Yr P&L, EC$0.00 Balance Sheet, 12-Mo Cash Flow & ECPCGC Forms (GFP v4.6.6)",
        bold_prefix="Subject: ",
        space_after=8,
    )
    add_para(doc, "Dear General Manager, Chief Risk Officer, and Credit Committee Leadership,")
    add_para(
        doc,
        "Deploying domestic liquidity profitably into smallholder farmers, livestock producers, and fisherfolk in the OECS has historically been stalled by one front-office bottleneck: borrowers arrive without reconciled financial statements, 12-month seasonal cash flows, E&S forms, or bankable repayment ratios—forcing weeks of manual officer work or outright rejection."
    )
    add_para(
        doc,
        "GFP-Grow, Finance Prosper (v4.6.6) eliminates that underwriting bottleneck through our live AI Loan, What-If Financial Annex & Bankability Studio (/?view=loan-pack) paired with our institutional Lender & Credit Union Workspace:"
    )
    add_bullet(
        doc,
        "Auto-Attached Bank-Compliant Financial Annexes (B1–C2):",
        "Every completed loan pack automatically attaches a 3-Year Projected Profit & Loss Statement (Annex B1), an Opening + 3-Year Double-Entry Balance Sheet verified to EC$0.00 imbalance across Years 0–3 (Annex B2), a 12-Month Seasonal Cash-Flow Projection with deficit-month detection (Annex C1), and a Full Annual Amortization & ECPCGC 1.5% Fee Schedule (Annex C2)."
    )
    add_bullet(
        doc,
        "Interactive What-If Modeler & 8-Point Bankability Pre-Screening (Annex B3):",
        "Tests Net DSCR after Owner Drawings, ECCB −20% Climate/Hurricane Stress DSCR, 12-Month Cash Liquidity, Debt-to-Equity Leverage, Current Ratio, Net Profit Margin, Collateral + ECPCGC Cover, and Credit Union Share/Cap rules—diagnosing exact EC$ gaps and providing 1-Click Auto-Optimize to 8/8 Bankable before the borrower ever walks into your branch."
    )
    add_bullet(
        doc,
        "All 21 ECPCGC Participating Lenders, 5 Guarantee Products & Statutory Bank Signing:",
        "Auto-matches 0%-collateral MSME Growth (80%) & TaiwanICDF Women's (85%) guarantees + Tier 1/2 E&S Forms, enforces an 8-Point Bank Statutory Compliance Gate (AML/PEP/FATCA/Beneficial Ownership + ECCU Credit Bureau consent), captures OECS Electronic Transactions Act 64-char SHA-256 Digital Signatures (or Wet-Ink Branch Print with Official Bank Use Only stamp box), and dispatches directly via Email/.eml or OpenAPI 3.1 Emortelle JSON—keeping 100% of credit decisions strictly under your human Credit Committee."
    )
    add_para(
        doc,
        "We invite your leadership team to test our live AI Loan & What-If Studio (https://gfp-oecs.web.app/?view=loan-pack), inspect our Sample Completed Loan Dossier PDF (https://gfp-oecs.web.app/docs/GFP_Sample_Completed_Loan_and_ECPCGC_Pack.pdf), and review our updated 8-Page Caribbean Comparative Benchmark & Gap Report (v4.6.6) (https://gfp-oecs.web.app/docs/GFP_Caribbean_Comparative_Analysis_and_Gaps.pdf) during a 20-minute Executive Briefing."
    )
    add_signature(doc, "Respectfully yours,")

    # Letter 3: Supermarkets, Hotels & Corporate Buyers
    doc.add_page_break()
    add_letterhead(doc, "103D30", EMERALD, "https://gfp-oecs.web.app/?role=buyer")
    add_para(
        doc,
        "Managing Director / Fresh Produce & Culinary Procurement Manager\n[Supermarket Chain / Resort / Hotel / Aggregator]\n[Territory / Saint Lucia]",
        space_after=6,
    )
    add_para(
        doc,
        "Forward Harvest Visibility, Boat-to-Hotel Seafood & Financed Reliable Local Supply via GFP-Grow, Finance Prosper (v4.6.6)",
        bold_prefix="Subject: ",
        space_after=8,
    )
    add_para(doc, "Dear Procurement & Operations Leadership,")
    add_para(
        doc,
        "Consistent local sourcing is one of the highest-impact opportunities for Caribbean supermarkets, resorts, restaurants, and exporters — yet buyers rarely have advance visibility into what island farms and fishing vessels will harvest next month, and reliable farmers often lack working capital to fulfill standing purchase orders."
    )
    add_para(
        doc,
        "GFP-Grow, Finance Prosper (v4.6.6) solves both supply visibility and farmer working-capital reliability:"
    )
    add_bullet(
        doc,
        "“Ready Now” & 30–60 Day “Upcoming Harvest” Directory:",
        "Reserve verified local root crops, greenhouse vegetables, eggs, poultry, sea moss, and fresh seafood before harvest day — paired with live SLUMPA/NAMIS/JAMIS price benchmarks to reduce emergency import freight."
    )
    add_bullet(
        doc,
        "Financed, Contract-Reliable Growers (NEW AI Loan & ECPCGC Engine):",
        "Your approved local suppliers can now turn recurring supermarket/hotel purchase commitments into completed Bank, Credit Union, and ECPCGC working-capital & greenhouse solar-irrigation loan packages in 3 taps—eliminating dry-spell supply gaps."
    )
    add_bullet(
        doc,
        "Zero-PII Farm-to-Shelf & Boat-to-Kitchen Traceability QR Labels:",
        "Scan batch QR labels confirming harvest/landing origin, ≤18% sea moss GMP moisture compliance, and cold-chain temperature logs without exposing confidential producer personal data."
    )
    add_para(
        doc,
        "We would welcome 15 minutes to demonstrate the live Commercial Buyer Workspace (https://gfp-oecs.web.app/?role=buyer) and explore publishing your weekly produce and seafood demand forecasts directly to verified growers."
    )
    add_signature(doc, "Warm Caribbean regards,")

    save_both(doc, "GFP_Ministerial_CreditUnion_and_Corporate_Letters_v4.6.docx")


if __name__ == "__main__":
    build_eccb_docx()
    build_multilateral_docx()
    build_launch_letters_docx()
