#!/usr/bin/env python3
"""
Generates two boardroom-grade, editable Microsoft Word (.docx) deliverables for
CRFM BE-CLME+ Activity 1.1.2.3 (Saint Lucia Sea Moss Traceability Demonstration System),
faithfully retaining the exact visual & structural template of Fordy_CV.pdf across all
three Key Expert CVs (Annexes A1-A3):

  1. public/docs/GFP_CRFM_Sea_Moss_RFP_Proposal_and_Key_Expert_CVs.docx
     (Cover + Sections 1-6 + Standardized Key Expert CV Annexes A1, A2, A3)
  2. public/docs/GFP_CRFM_Key_Expert_CV_Annexes_A1_A3.docx
     (Standalone Standardized Key Expert CV Annexes A1, A2, A3 for separate CV upload)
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

# Exact Fordy_CV.pdf & CRFM Proposal Brand Palette
CV_DARK_HEX = "0D3B44"
CV_TEAL_HEX = "0E7490"
FOREST_HEX = "103D30"
GOLD_HEX = "C9A23F"
META_KEY_HEX = "EEF4F6"
SEC_HDR_HEX = "F1F6F8"
PROJ_BG_HEX = "FAFDFD"
CERT_BG_HEX = "F4F9FA"
NOTE_BG_HEX = "FEF9E7"
BORDER_HEX = "D0DCE0"

CV_DARK = RGBColor(0x0D, 0x3B, 0x44)
CV_TEAL = RGBColor(0x0E, 0x74, 0x90)
FOREST = RGBColor(0x10, 0x3D, 0x30)
TOR_GREEN = RGBColor(0x06, 0x5F, 0x46)
GOLD_SOFT = RGBColor(0xE1, 0xC7, 0x7D)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
SUB_PALE = RGBColor(0xD2, 0xEB, 0xEE)
INK = RGBColor(0x16, 0x26, 0x20)
MUTED = RGBColor(0x4C, 0x5F, 0x55)
AMBER_DARK = RGBColor(0x6E, 0x50, 0x0A)


def set_cell_shading(cell, fill_hex):
    shading = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    cell._tc.get_or_add_tcPr().append(shading)


def set_cell_margins(cell, top=65, bottom=65, left=105, right=105):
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
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:cantSplit"))


def repeat_header_row(row):
    trPr = row._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))


def create_doc(footer_text):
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
        r = fp.add_run(footer_text)
        r.font.name = "Calibri"
        r.font.size = Pt(8.2)
        r.font.color.rgb = MUTED
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(9.8)
    normal.font.color.rgb = INK
    return doc


def add_spacer(doc, pt=4):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(pt)


def add_prop_section_header(doc, eyebrow, title):
    pe = doc.add_paragraph()
    pe.paragraph_format.space_before = Pt(4)
    pe.paragraph_format.space_after = Pt(1)
    pe.paragraph_format.keep_with_next = True
    re = pe.add_run(eyebrow.upper())
    re.bold = True
    re.font.size = Pt(8.2)
    re.font.color.rgb = CV_TEAL

    pt = doc.add_paragraph()
    pt.paragraph_format.space_before = Pt(0)
    pt.paragraph_format.space_after = Pt(6)
    pt.paragraph_format.keep_with_next = True
    rt = pt.add_run(title)
    rt.bold = True
    rt.font.name = "Georgia"
    rt.font.size = Pt(13.5)
    rt.font.color.rgb = CV_DARK


def add_styled_table(doc, headers, rows, col_widths, header_hex=CV_DARK_HEX, right_cols=None, font_size=8.8):
    right_cols = set(right_cols or [])
    tbl = doc.add_table(rows=1 + len(rows), cols=len(headers))
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    set_table_borders(tbl, BORDER_HEX, "4")
    repeat_header_row(tbl.rows[0])
    prevent_row_split(tbl.rows[0])

    for j, h in enumerate(headers):
        cell = tbl.rows[0].cells[j]
        cell.width = Inches(col_widths[j])
        set_cell_shading(cell, header_hex)
        set_cell_margins(cell, 65, 65, 85, 85)
        p = cell.paragraphs[0]
        p.paragraph_format.space_after = Pt(0)
        if j in right_cols:
            p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        r = p.add_run(h)
        r.bold = True
        r.font.size = Pt(font_size)
        r.font.color.rgb = WHITE

    for i, row in enumerate(rows):
        prevent_row_split(tbl.rows[i + 1])
        row_style = None
        cells_data = row
        if isinstance(row, dict):
            row_style = row.get("style")
            cells_data = row["cells"]
        bg = "F8FBFB" if i % 2 == 1 else "FFFFFF"
        txt_color = INK
        is_bold_row = False
        if row_style == "subhead_a":
            bg = "EEF5F7"
            txt_color = CV_DARK
            is_bold_row = True
        elif row_style == "subhead_b":
            bg = "EEF7FB"
            txt_color = CV_TEAL
            is_bold_row = True
        elif row_style == "total":
            bg = CV_DARK_HEX
            txt_color = WHITE
            is_bold_row = True

        for j, val in enumerate(cells_data):
            cell = tbl.rows[i + 1].cells[j]
            cell.width = Inches(col_widths[j])
            set_cell_shading(cell, bg)
            set_cell_margins(cell, 55, 55, 85, 85)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.12
            if j in right_cols:
                p.alignment = WD_ALIGN_PARAGRAPH.RIGHT
            r = p.add_run(val)
            r.font.size = Pt(font_size)
            r.font.color.rgb = txt_color
            if is_bold_row or (j == 0 and row_style is None):
                r.bold = True
                if not is_bold_row:
                    r.font.color.rgb = CV_DARK
    add_spacer(doc, 4)


# =============================================================================
# FORDY_CV.PDF EXACT TEMPLATE HELPERS (USED FOR ALL 3 KEY EXPERT ANNEXES)
# =============================================================================

def add_cv_banner(doc, eyebrow, full_name, subtitle):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    cell = tbl.rows[0].cells[0]
    cell.width = Inches(7.3)
    set_cell_shading(cell, CV_DARK_HEX)
    set_cell_margins(cell, 140, 130, 180, 180)
    set_cell_borders(cell, CV_DARK_HEX, "6")

    p1 = cell.paragraphs[0]
    p1.paragraph_format.space_after = Pt(2)
    r1 = p1.add_run(eyebrow)
    r1.bold = True
    r1.font.size = Pt(8.2)
    r1.font.color.rgb = GOLD_SOFT

    p2 = cell.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(2)
    r2 = p2.add_run(full_name)
    r2.bold = True
    r2.font.size = Pt(18.5)
    r2.font.color.rgb = WHITE

    p3 = cell.add_paragraph()
    p3.paragraph_format.space_before = Pt(0)
    p3.paragraph_format.space_after = Pt(0)
    r3 = p3.add_run(subtitle)
    r3.font.size = Pt(9.5)
    r3.font.color.rgb = SUB_PALE

    add_spacer(doc, 5)


def add_cv_meta_table(doc, rows_4col):
    """Exact 4-column metadata grid from Fordy_CV.pdf: [Key1, Val1, Key2, Val2]."""
    tbl = doc.add_table(rows=len(rows_4col), cols=4)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    set_table_borders(tbl, BORDER_HEX, "4")
    widths = [1.35, 2.30, 1.35, 2.30]

    for i, rdata in enumerate(rows_4col):
        prevent_row_split(tbl.rows[i])
        for j, text in enumerate(rdata):
            cell = tbl.rows[i].cells[j]
            cell.width = Inches(widths[j])
            cell.vertical_alignment = WD_ALIGN_VERTICAL.TOP
            is_key = j in (0, 2)
            set_cell_shading(cell, META_KEY_HEX if is_key else "FFFFFF")
            set_cell_margins(cell, 50, 50, 80, 80)
            p = cell.paragraphs[0]
            p.paragraph_format.space_after = Pt(0)
            p.paragraph_format.line_spacing = 1.1
            r = p.add_run(text)
            r.font.size = Pt(8.8)
            r.bold = is_key
            r.font.color.rgb = CV_DARK if is_key else INK
    add_spacer(doc, 4)


def add_cv_section_bar(doc, title):
    """Exact teal left-bordered shaded numbered section bar from Fordy_CV.pdf."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    cell = tbl.rows[0].cells[0]
    cell.width = Inches(7.3)
    set_cell_shading(cell, SEC_HDR_HEX)
    set_cell_margins(cell, 55, 55, 110, 90)
    set_cell_borders(cell, SEC_HDR_HEX, "2", left_color=CV_TEAL_HEX, left_sz="24")
    p = cell.paragraphs[0]
    p.paragraph_format.space_after = Pt(0)
    p.paragraph_format.keep_with_next = True
    r = p.add_run(title)
    r.bold = True
    r.font.size = Pt(10.0)
    r.font.color.rgb = CV_DARK
    add_spacer(doc, 3)


def add_cv_bullets(doc, items):
    for lead, body in items:
        p = doc.add_paragraph()
        p.paragraph_format.left_indent = Inches(0.22)
        p.paragraph_format.first_line_indent = Inches(-0.14)
        p.paragraph_format.space_before = Pt(0)
        p.paragraph_format.space_after = Pt(3.2)
        p.paragraph_format.line_spacing = 1.13
        rb = p.add_run("• ")
        rb.bold = True
        rb.font.size = Pt(9.1)
        rb.font.color.rgb = CV_TEAL
        if lead:
            rl = p.add_run(lead)
            rl.bold = True
            rl.font.size = Pt(9.1)
            rl.font.color.rgb = CV_DARK
        rt = p.add_run(body)
        rt.font.size = Pt(9.1)
        rt.font.color.rgb = INK


def add_cv_project_card(doc, title, meta_line, body, tor_alignment):
    """Exact bordered project experience card from Fordy_CV.pdf Section 5."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    prevent_row_split(tbl.rows[0])
    cell = tbl.rows[0].cells[0]
    cell.width = Inches(7.3)
    set_cell_shading(cell, PROJ_BG_HEX)
    set_cell_margins(cell, 75, 75, 115, 115)
    set_cell_borders(cell, "CEDBE0", "6")

    p1 = cell.paragraphs[0]
    p1.paragraph_format.space_after = Pt(1.5)
    r1 = p1.add_run(title)
    r1.bold = True
    r1.font.size = Pt(9.5)
    r1.font.color.rgb = CV_DARK

    p2 = cell.add_paragraph()
    p2.paragraph_format.space_before = Pt(0)
    p2.paragraph_format.space_after = Pt(3)
    r2 = p2.add_run(meta_line)
    r2.bold = True
    r2.font.size = Pt(8.5)
    r2.font.color.rgb = MUTED

    p3 = cell.add_paragraph()
    p3.paragraph_format.space_before = Pt(0)
    p3.paragraph_format.space_after = Pt(3)
    p3.paragraph_format.line_spacing = 1.13
    r3 = p3.add_run(body)
    r3.font.size = Pt(8.9)
    r3.font.color.rgb = INK

    p4 = cell.add_paragraph()
    p4.paragraph_format.space_before = Pt(0)
    p4.paragraph_format.space_after = Pt(0)
    r4 = p4.add_run("→ " + tor_alignment)
    r4.bold = True
    r4.font.size = Pt(8.6)
    r4.font.color.rgb = TOR_GREEN

    add_spacer(doc, 4)


def add_cv_certification_box(doc, expert_sig_label, note_text=None):
    """Exact bordered Certification & Dual Signature Box from Fordy_CV.pdf Section 7."""
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    prevent_row_split(tbl.rows[0])
    cell = tbl.rows[0].cells[0]
    cell.width = Inches(7.3)
    set_cell_shading(cell, CERT_BG_HEX)
    set_cell_margins(cell, 95, 95, 130, 130)
    set_cell_borders(cell, CV_DARK_HEX, "10")

    p1 = cell.paragraphs[0]
    p1.paragraph_format.space_after = Pt(14)
    p1.paragraph_format.line_spacing = 1.15
    r1 = p1.add_run(
        "I, the undersigned, certify that to the best of my knowledge and belief, this CV correctly describes "
        "myself, my qualifications, and my experience. I understand that any misstatement or misrepresentation "
        "described herein may lead to my disqualification or dismissal by the Client, and/or sanctions by the "
        "Caribbean Regional Fisheries Mechanism (CRFM)."
    )
    r1.italic = True
    r1.font.size = Pt(8.9)
    r1.font.color.rgb = INK

    sig = cell.add_table(rows=1, cols=2)
    sig.alignment = WD_TABLE_ALIGNMENT.CENTER
    sig.autofit = False
    c0, c1 = sig.rows[0].cells
    c0.width = Inches(3.45)
    c1.width = Inches(3.45)
    for sc, title_txt, person_txt in (
        (c0, "Signature of Expert", expert_sig_label),
        (c1, "Authorized Representative of the Firm", "B. Cuthbert John, PMP — OECS Trading & Investment Co. LLC"),
    ):
        set_cell_margins(sc, 35, 15, 20, 80)
        sp = sc.paragraphs[0]
        sp.paragraph_format.space_after = Pt(0)
        sp.paragraph_format.line_spacing = 1.15
        rl = sp.add_run("________________________________________\n")
        rl.font.size = Pt(8.5)
        rl.font.color.rgb = MUTED
        rt = sp.add_run(title_txt + "\n")
        rt.bold = True
        rt.font.size = Pt(8.8)
        rt.font.color.rgb = CV_DARK
        rp = sp.add_run(person_txt + "\nDate: ____ / ____ / 2027")
        rp.font.size = Pt(8.6)
        rp.font.color.rgb = INK

    if note_text:
        add_spacer(doc, 3)
        nt = doc.add_table(rows=1, cols=1)
        nt.alignment = WD_TABLE_ALIGNMENT.CENTER
        nt.autofit = False
        nc = nt.rows[0].cells[0]
        nc.width = Inches(7.3)
        set_cell_shading(nc, NOTE_BG_HEX)
        set_cell_margins(nc, 60, 60, 100, 100)
        set_cell_borders(nc, "EBD382", "6")
        np = nc.paragraphs[0]
        np.paragraph_format.space_after = Pt(0)
        rnl = np.add_run("Pre-Submission Reminder (TOR §10.1): ")
        rnl.bold = True
        rnl.font.size = Pt(8.4)
        rnl.font.color.rgb = AMBER_DARK
        rnb = np.add_run(note_text)
        rnb.font.size = Pt(8.4)
        rnb.font.color.rgb = AMBER_DARK


# =============================================================================
# POPULATE ALL 3 KEY EXPERT CV ANNEXES (EXACT FORDY_CV.PDF STRUCTURE)
# =============================================================================

def append_annex_a1_boland(doc, page_break=True):
    if page_break:
        doc.add_page_break()
    add_cv_banner(
        doc,
        "ANNEX A1 • CURRICULUM VITAE (KEY EXPERT 1 — PROJECT LEAD / TEAM LEADER) • CRFM RFP SUBMISSION",
        "Tessa Marie Boland",
        "MSc International Marketing • BSc Chemistry • BRCGS Lead Auditor • Project Lead / Team Leader — Sea Moss Value Chain & Food Safety (TOR §9.2, §9.3 & §9.4)",
    )
    add_cv_meta_table(
        doc,
        [
            [
                "Proposed Position",
                "Project Lead / Team Leader — Sea Moss Value Chain, Food Safety (GMP/HACCP) & Traceability Operations",
                "Firm / Consortium",
                "OECS Trading & Investment Co. LLC / OECS AI Institute",
            ],
            [
                "Name of Expert",
                "Tessa Marie Boland",
                "Email Address",
                "bolandtm@hotmail.com",
            ],
            [
                "Years of Experience",
                "25+ Years (Saint Lucia, Windward Islands & UK)",
                "Telephone / WhatsApp",
                "+1 (758) 726-5252",
            ],
            [
                "Address / Base",
                "PO Box GM606, Gablewoods, Vigie, Castries, Saint Lucia",
                "Nationality",
                "Saint Lucian (Resident in Saint Lucia)",
            ],
        ],
    )
    add_cv_section_bar(doc, "1. Professional Profile, Standards Authority & Professional Affiliations")
    add_cv_bullets(
        doc,
        [
            (
                "Project Lead & Senior Value-Chain / Food Safety Consultant (25+ Years): ",
                "Extensive hands-on leadership across manufacturing and primary agricultural/marine value chains throughout Saint Lucia and the Windward Islands—from field production to demanding UK/EU supermarket retail compliance.",
            ),
            (
                "Direct Saint Lucia Sea Moss Leadership: ",
                "Served as Export Marketing Positioning Specialist on the FAO Sea Moss Value Chain project and directly coached a Saint Lucian sea moss enterprise on Voluntary Sustainability Standards under the ITC Geneva / Caribbean Export Green to Compete programme.",
            ),
            (
                "Accredited Food Safety Auditor & Pedagogical Coach: ",
                "BRCGS Lead Auditor – Food Safety Issue 9 (2023); ITC Trained Coach in Voluntary Sustainability Standards; COLEAD Sustainability Self-Assessment System (SAS) Coach & Moodle Online Trainer; GlobalG.A.P. Internal QMS Auditor (Saint Lucia National Fair Trade Organisation — 10+ years of annual audits); former GMP Internal Auditor (Sunfresh Ltd).",
            ),
        ],
    )
    add_cv_section_bar(doc, "2. Education")
    add_styled_table(
        doc,
        ["Period", "Institution", "Degree / Diploma Obtained"],
        [
            ["1995–1996", "London South Bank University, London, United Kingdom", "MSc, International Marketing"],
            ["1986–1989", "University of the West Indies (UWI), St. Augustine Campus, Trinidad & Tobago", "Bachelor of Science (BSc), Natural Sciences (Chemistry Major)"],
        ],
        [1.2, 3.0, 3.1],
    )
    add_cv_section_bar(doc, "3. Other Relevant Training & Certifications (Directly Mapped to TOR §9.2, §9.3 & §9.4)")
    add_cv_bullets(
        doc,
        [
            ("BRCGS Lead Auditor — Food Safety Issue 9 (February 2023): ", "International benchmark for traceability, lot coding, allergen/contaminant control, and formal mock-recall verification."),
            ("Quality Management Systems (ISO 9001) & HACCP Training — ", "Saint Lucia Bureau of Standards (SLBS); Internal Auditor Training — Trinidad & Tobago Bureau of Standards (TTBS)."),
            ("COLEAD Field Training & Pedagogical Training ", "(Trinidad, June 2025; Guyana, February 2026) & Training in Online Training using Moodle (COLEAD, November 2024)."),
            ("ITC Trained Coach in Voluntary Sustainability Standards (VSS) & ", "COLEAD Sustainability Self-Assessment System (SAS) Coach (present)."),
            ("Post-Harvest Fruit, Vegetable & Root Crop Technology Course ", "(Natural Resources Institute, UK); OSH in Manufacturing (SLEF); Resource Management (Caribbean Export); HR Management (SMA); Computer Applications (SALCC)."),
        ],
    )
    add_cv_section_bar(doc, "4. Employment Record (Reverse Chronological Order)")
    add_styled_table(
        doc,
        ["Period", "Employing Organization & Location", "Position Held"],
        [
            [
                "Oct 2020–Present",
                "Independent Lead Consultant (Castries, Saint Lucia & CARIFORUM — FAO, UNIDO/CROSQ, ITC, CDB/SLBS, GIZ, COLEAD)",
                "Lead Consultant — Quality Management, Voluntary Standards, Food Safety, Market Compliance & Supply Chain",
            ],
            [
                "Jul 2012–Aug 2020",
                "Sunfresh Ltd (Saint Lucia)",
                "General Manager (Directed Production, Quality/GMP Internal Audits, Maintenance, Supply Chain, Purchasing & Sales; 20 staff)",
            ],
            [
                "Apr 2004–Jul 2012",
                "Winfresh (formerly WIBDECO) (Saint Lucia & Windward Islands)",
                "Product Manager (Procurement, Supply Contracts, Technical Standards & Traceability Compliance for UK Supermarkets: Waitrose, Sainsbury's, M&S, Tesco)",
            ],
            [
                "Jan 2001–Dec 2003",
                "Windwards Bananas (Fareham, United Kingdom)",
                "Key Account & Product Planning Manager (Sainsbury's account, Caribbean supply forecasting, packaging specs & Fair Trade UK launch)",
            ],
            [
                "Oct 1996–Dec 2000",
                "WIBDECO (UK) (London, United Kingdom)",
                "Market & Product Development Officer (Pricing negotiations, market intelligence & product development)",
            ],
        ],
        [1.3, 2.7, 3.3],
    )
    add_cv_section_bar(doc, "5. Detailed Tasks Assigned & Work Undertaken Mapped to Activity 1.1.2.3")
    add_cv_project_card(
        doc,
        "Project 1: Export Marketing Positioning Specialist — FAO Sea Moss Value Chain",
        "Year / Location: 2020–2026 | Saint Lucia / Regional  •  Client: Food and Agriculture Organization of the United Nations (FAO)  •  Role: Export Marketing Positioning Specialist",
        "Conducted specialized value-chain, quality-positioning, and export market compliance advisory for the Caribbean/Saint Lucia sea moss sector, identifying buyer quality specifications, traceability requirements, and value-added product positioning gaps required to enter premium regional and international markets.",
        "TOR Alignment (§9.2 Team Leader, §9.3 & Products 1, 2, 3, 6): Direct institutional continuity with FAO (BE-CLME+ Co-Implementing Agency) and Saint Lucia's 2026 Sea Moss Value Chain Development Plan.",
    )
    add_cv_project_card(
        doc,
        "Project 2: Coaching Saint Lucian Sea Moss & CARIFORUM MSMEs on Voluntary Sustainability Standards (Green to Compete)",
        "Year / Location: 2021–2026 | Saint Lucia & CARIFORUM  •  Client: International Trade Centre (ITC Geneva), Caribbean Export, GIZ, CROSQ, CEDA & UNFSS  •  Role: Lead VSS Coach & Regional Expert",
        "Coached four CARIFORUM enterprises — specifically including a Saint Lucian sea moss company — on implementing Voluntary Sustainability Standards, chain-of-custody documentation, and export readiness; concurrently served as Regional Expert for CROSQ/UNIDO (2024–2026) developing two regional Voluntary Sustainability Standards (Cocoa & Coconuts) and assessed 24 CARIFORUM MSMEs for UK/EU food-safety & certification compliance (UKTP/ITC).",
        "TOR Alignment (§9.2, §9.3, §9.4 & Products 2, 3, 6, 7): Direct operational understanding of Saint Lucian sea moss processors, smallholder realities, and international buyer audit requirements.",
    )
    add_cv_project_card(
        doc,
        "Project 3: Saint Lucia MSME Packaging, Labelling, QMS & UK Supermarket Chain-of-Custody Compliance",
        "Year / Location: 2004–2024 | Saint Lucia & Windward Islands  •  Client: Saint Lucia Bureau of Standards (SLBS) & CDB; Tolyn Manufacturers Ltd (Vieux Fort); Winfresh/WIBDECO  •  Role: Lead Consultant / Product Manager / GlobalG.A.P. Auditor",
        "Enhanced packaging and labelling compliance for Saint Lucian MSMEs with SLBS and CDB; built and documented a complete QMS and staff training program in Vieux Fort (Southeast Coast pilot hub); managed multi-island farm-to-UK-supermarket chain-of-custody standards (GlobalG.A.P., M&S Field to Fork, Tesco Nurture, LEAF Marque, Waitrose, Fair Trade); and executed 10+ consecutive years of annual GlobalG.A.P. internal QMS audits in Saint Lucia.",
        "TOR Alignment (§9.2, §9.3 & Products 3, 5, 6, 8): Directly anchors SLBS sea moss standard alignment, Vieux Fort/Southeast Coast processor coaching, CTE/KDE lot labelling, and BRCGS-grade Mock Recall verification.",
    )
    add_cv_section_bar(doc, "6. Languages")
    add_styled_table(
        doc,
        ["Language", "Speaking", "Reading", "Writing"],
        [["English", "Fluent", "Fluent", "Fluent"]],
        [3.1, 1.4, 1.4, 1.4],
    )
    add_cv_section_bar(doc, "7. Certification & Signatures")
    add_cv_certification_box(doc, "Tessa Marie Boland, MSc, BSc (Chemistry) — Project Lead")


def append_annex_a2_rufus(doc, page_break=True):
    if page_break:
        doc.add_page_break()
    add_cv_banner(
        doc,
        "ANNEX A2 • CURRICULUM VITAE (KEY EXPERT 2 — DEPUTY TEAM LEADER) • CRFM RFP SUBMISSION",
        'Leandre "Fordy" Rufus',
        "Rufus Leandre, MBE • Deputy Team Leader • Institutional Liaison, Sector Mobilization & Participatory ToT Specialist (TOR §9.2 & §9.4)",
    )
    add_cv_meta_table(
        doc,
        [
            [
                "Proposed Position",
                "Deputy Team Leader — Institutional & Legal Liaison, Independent/Co-op Mobilization & Participatory ToT Specialist",
                "Firm / Consortium",
                "OECS Trading & Investment Co. LLC / OECS AI Institute",
            ],
            [
                "Name of Expert",
                'Leandre "Fordy" Rufus (Rufus Leandre, MBE)',
                "Email Address",
                "leandrerufus20@gmail.com",
            ],
            [
                "Years of Experience",
                "30+ Years (Saint Lucia & OECS)",
                "LinkedIn / Phone",
                "linkedin.com/in/rufus-leandre-b0b2b7b2/ · [Insert Tel]",
            ],
            [
                "Date of Birth",
                "[Insert DD/MM/YYYY]",
                "Nationality / Base",
                "Saint Lucian (Resident in Saint Lucia)",
            ],
        ],
    )
    add_cv_section_bar(doc, "1. Honours, Professional Profile & Membership in Professional Associations")
    add_cv_bullets(
        doc,
        [
            (
                "Member of the Most Excellent Order of the British Empire (MBE) — ",
                "2020 Queen's Birthday Honours List, awarded for distinguished public and technical services to agriculture in Saint Lucia.",
            ),
            (
                "Institute of Surveyors of Saint Lucia (MISSL) — ",
                "Agricultural Surveyor [Verify exact membership status & admission year].",
            ),
            (
                "RFP Alignment (Deputy Team Leader — TOR §9.2 & §9.4): ",
                "Over 30 years leading national Saint Lucia agricultural extension networks (120+ technical staff), rural value-chain modernization, Farmer Field Schools, and participatory community mobilization across Saint Lucia and the OECS — uniquely positioned to co-lead Department of Fisheries/interagency legal & policy alignment (DoF, SLBS, MoH, PSEPA), ground-truth independent and association-based sea moss workflows, and deliver Kwéyòl/inclusive ToT for national adoption.",
            ),
        ],
    )
    add_cv_section_bar(doc, "2. Education")
    add_styled_table(
        doc,
        ["Period", "Institution", "Degree / Diploma Obtained"],
        [
            ["[YYYY–YYYY]", "University of Reading, United Kingdom (confirm)", "MSc, Agricultural Science / Development [Verify exact title & year]"],
            ["[YYYY–YYYY]", "[Insert Undergraduate Institution]", "[Insert BSc / Diploma details & attach certificate]"],
        ],
        [1.3, 2.7, 3.3],
    )
    add_cv_section_bar(doc, "3. Other Relevant Training & Certifications")
    add_cv_bullets(
        doc,
        [
            ("", "Participatory Extension Methodologies, Farmer Field Schools (FFS), Integrated Pest Management (IPM), and Rural Livelihoods Assessment (FAO / Ministry of Agriculture, Saint Lucia)."),
            ("", "Environmental & Social Impact Assessment (ESIA / ESMP) and World Bank / Donor Safeguards Compliance for rural land-use and coastal livelihood communities."),
            ("", "[Confirm and insert any additional GMP / HACCP / Traceability certificates and dates prior to final submission]."),
        ],
    )
    add_cv_section_bar(doc, "4. Employment Record (Reverse Chronological Order)")
    add_styled_table(
        doc,
        ["Period", "Employing Organization & Location", "Position Held"],
        [
            [
                "2011–Present (verify)",
                "GFP-Grow, Finance Prosper (formerly AskFordy) / The OECS AI Institute & Independent Consultancy (Saint Lucia)",
                "Program Lead & Chief Knowledge Architect; CEO / Senior Agricultural Consultant (managing 120+ technical staff) & FAO Consultant",
            ],
            [
                "1996–2011 (verify)",
                "Government of Saint Lucia — Ministry of Agriculture (Castries, Saint Lucia)",
                "Chief Agricultural Extension Officer — National oversight of extension delivery, rural producer registries, cooperative training & ministry programmes",
            ],
            [
                "[YYYY–YYYY]",
                "Government of Saint Lucia — Ministry of Agriculture (Saint Lucia)",
                "Project Manager [Confirm exact project titles & dates]",
            ],
        ],
        [1.3, 2.8, 3.2],
    )
    add_cv_section_bar(doc, "5. Detailed Tasks Assigned & Work Undertaken Mapped to Activity 1.1.2.3")
    add_cv_project_card(
        doc,
        "Project 1: GFP-Grow, Finance Prosper — Caribbean Green & Blue Economy Knowledge & Inclusive Voice Platform",
        "Year / Location: 2024–Present | Saint Lucia & OECS  •  Client: OECS Trading & Investment Co. LLC / OECS AI Institute  •  Role: Program Lead & Chief Knowledge Architect",
        "Led agronomic and inclusive extension architecture for Saint Lucia and OECS farmers and coastal producers, championing WCAG AAA Vision-First accessibility, Saint Lucian Kwéyòl voice guidance, and practical smallholder field workflows adapted for low-literacy and low-connectivity coastal environments.",
        "TOR Alignment (§9.2, §9.4 & Products 1, 5, 7): Direct blueprint for accessible Southeast Coast sea moss producer onboarding, Kwéyòl field guides, and Zero-Effort Water Mode adoption.",
    )
    add_cv_project_card(
        doc,
        "Project 2: Venus–Anse La Raye Link Road Environmental & Social Impact Assessment (ESIA / ESMP)",
        "Year / Location: [Confirm Year] | Saint Lucia  •  Client: World Bank / Government of Saint Lucia  •  Role: Agricultural & Rural Development Specialist",
        "Conducted participatory field baseline assessments of rural producer livelihoods, land-use impacts, stakeholder consultations, and social safeguard mitigation plans across Saint Lucia farming communities.",
        "TOR Alignment (Products 1, 2 & 6): Proven mastery of baseline field assessments, gender/social inclusion safeguards, and multi-agency Saint Lucia consultation without consultation fatigue.",
    )
    add_cv_project_card(
        doc,
        "Project 3: FAO Agricultural Extension, Value-Chain Modernization & Ministry of Agriculture Leadership",
        "Year / Location: 1996–Present | Saint Lucia & OECS  •  Client: FAO / Government of Saint Lucia  •  Role: FAO Consultant / Former Chief Agricultural Extension Officer & Project Manager",
        "Directed national extension teams (120+ technical personnel), Farmer Field Schools, post-harvest handling adoption, cooperative capacity building, and donor project evaluations with FAO and national agencies across Saint Lucia.",
        "TOR Alignment (Products 1, 5, 6, 7 & 8): Direct institutional credibility with Saint Lucia public agencies (DoF, MoA, SLBS, Export SLU) to secure institutional ownership and national scale-up adoption.",
    )
    add_cv_section_bar(doc, "6. Languages")
    add_styled_table(
        doc,
        ["Language", "Speaking", "Reading", "Writing"],
        [
            ["English", "Fluent", "Fluent", "Fluent"],
            ["Saint Lucian Kwéyòl / French Creole (verify)", "[Verify: Fluent]", "[Verify]", "[Verify]"],
        ],
        [3.1, 1.4, 1.4, 1.4],
    )
    add_cv_section_bar(doc, "7. Certification & Signatures")
    add_cv_certification_box(
        doc,
        'Leandre "Fordy" Rufus (Rufus Leandre, MBE) — Deputy Team Leader',
        "Verify bracketed dates/DOB and exact MSc degree title from Mr. Leandre's official certificate, attach degree copy, and sign prior to CRFM submission.",
    )


def append_annex_a3_john(doc, page_break=True):
    if page_break:
        doc.add_page_break()
    add_cv_banner(
        doc,
        "ANNEX A3 • CURRICULUM VITAE (KEY EXPERT 3) • CRFM RFP SUBMISSION",
        "B. Cuthbert John, PMP",
        "Systems Analyst • AI Business Architect • Digital Traceability & Project Management Specialist (TOR §9.2 Role 2)",
    )
    add_cv_meta_table(
        doc,
        [
            [
                "Proposed Position",
                "Information Systems / Digital Traceability Architect & Project Director",
                "Firm / Consortium",
                "OECS Trading & Investment Co. LLC / OECS AI Institute",
            ],
            [
                "Name of Expert",
                "B. Cuthbert John, PMP",
                "Email Address",
                "cuthbert@oecstrading.com",
            ],
            [
                "Years of Experience",
                "35+ Years (Saint Lucia, Grenada, SVG, SKN & USA)",
                "Telephone / Portfolio",
                "+1 (954) 478-6113 · oecstrading.com",
            ],
            [
                "Date of Birth",
                "February 13, 1958",
                "Nationality / Status",
                "Grenadian (CARICOM Skills Certificate · US Resident)",
            ],
        ],
    )
    add_cv_section_bar(doc, "1. Professional Profile, Honours & Membership in Professional Associations")
    add_cv_bullets(
        doc,
        [
            ("Project Management Institute (PMI) — ", "Certified Project Management Professional (PMP) since 2010, continuously in Good Standing."),
            ("Association for the Advancement of Cost Engineers (AACE) — ", "Member; Intuit QuickBooks Advanced ProAdvisor (20 years practical ERP/POS/inventory systems experience)."),
            ("Halcyon Accelerator Finalist (2026) ", "(GCFT Global Climate Finance & Blue Economy Accountability Platform); IBM Eastern Caribbean Sales Leader Award (1997) (Computer Solutions — 300+ IT infrastructure & enterprise systems projects across the OECS)."),
            ("RFP Alignment (TOR §9.2 Role 2): ", "35+ years translating operational, regulatory, and value-chain workflows into low-cost, offline-capable digital information systems across Saint Lucia, Grenada, St. Vincent & the Grenadines, and St. Kitts & Nevis — having architected 34 full-stack applications in 14 months including the live GFP Saint Lucia Sea Moss 10-CTE Offline PWA & Zero-Fee ISO QR Traceability PoC, Blue Economy MRV MIS dashboards, and donor-compliant M&E systems."),
        ],
    )
    add_cv_section_bar(doc, "2. Education")
    add_styled_table(
        doc,
        ["Period", "Institution", "Degree / Diploma Obtained"],
        [
            ["2010–Present", "Project Management Institute (PMI)", "Project Management Professional (PMP) — Active / Good Standing"],
            ["1986", "Universidad de Camagüey, Cuba", "Licentiate (Bachelor's Degree) in Accountancy"],
            ["2006–Present", "Intuit", "QuickBooks Advanced ProAdvisor (ERP, POS, Inventory & Ledger Architecture)"],
        ],
        [1.2, 2.7, 3.4],
    )
    add_cv_section_bar(doc, "3. Technical Stack, Systems Architecture & Delivery Capabilities (TOR §9.2)")
    add_cv_bullets(
        doc,
        [
            ("Digital Traceability, Mobile PWA & Offline Architecture: ", "React, TypeScript, JavaScript, Node.js, tRPC, IndexedDB offline queuing & conflict-safe sync, internal pure-JS ISO/IEC 18004 QR/barcode generation (zero subscription fees), multi-tenant role-based access control (RBAC), Zero-PII public verification endpoints, and immutable audit trails."),
            ("Database, Cloud & Open Handover Engineering: ", "MySQL, PostgreSQL, Firebase/Firestore, AWS, REST/OpenAPI, XBRL, CSV/JSON open data exports, formal data dictionaries, system architecture blueprints, QA/UAT test suites, and non-proprietary CRFM/DoF technical handover manuals."),
            ("PMO, Procurement & Capacity Delivery: ", "PMP work plans, Gantt controls, Training Needs Assessments (TNA), 3-supplier equipment procurement specifications, EU/UNDP/Government ICT project governance, and public/private stakeholder facilitation across 5 OECS states (including Saint Lucia: 2008–2009, 2012–2014 & Present)."),
        ],
    )
    add_cv_section_bar(doc, "4. Employment Record (Reverse Chronological Order)")
    add_styled_table(
        doc,
        ["Period", "Employing Organization & Location", "Position Held"],
        [
            [
                "2024–Present",
                "OECS Trading & Investment Company LLC / The OECS AI Institute / GCFT Global Platform (Saint Lucia, OECS & USA)",
                "Chairman of the Board, Project Director & Chief Systems Architect (34 AI/FinTech/Blue-Economy/Traceability applications across 12+ sectors)",
            ],
            [
                "2020–Present",
                "CLICO International Life Insurance Ltd (St. Kitts & Nevis)",
                "Court-Appointed Judicial Manager (High-stakes fiduciary governance, asset restructuring & stakeholder reporting)",
            ],
            [
                "2011–2024",
                "Converge Solutions / PBM Caribbean (OECS & USA)",
                "CEO / Lead Project, Systems & Business Management Consultant (SME ERP/POS/QuickBooks deployments, UNDP MSME Capacity Building PM, Ministry of Agriculture & Trade training)",
            ],
            [
                "2009–2016",
                "Government of St. Kitts & Nevis (Ministry of Sustainable Development)",
                "ICT Strategies & E-Business Expert / Project Manager (National E-Readiness Assessment, IT Certification Training Project — 110 exams, Digital Media Training — 96 participants)",
            ],
            [
                "2004–2009",
                "Computer Solutions / EU-Funded OECS Programmes (Saint Lucia & St. Vincent & the Grenadines)",
                "ICT Business Development Consultant / Team Leader (EU ICT Skills Audit in Saint Lucia, SFA 2005 TNA in SVG, Steinbeis EU E-Business Incubators, Lean Management for SLU SBA)",
            ],
            [
                "1986–2004",
                "Computer Solutions (Grenada — IBM Eastern Caribbean Partner)",
                "Founder, Managing Director & Project Manager (300+ IT projects; US$2.1M Gov. of Grenada 18-School ICT rollout; Co-Author National ICT Strategic Plan)",
            ],
        ],
        [1.2, 2.7, 3.4],
    )
    add_cv_section_bar(doc, "5. Detailed Tasks Assigned & Work Undertaken Mapped to Activity 1.1.2.3")
    add_cv_project_card(
        doc,
        "Project 1: GFP-Grow, Finance Prosper — Saint Lucia Sea Moss 10-CTE Digital/Hybrid Traceability PoC",
        "Year / Location: 2025–2026 | Saint Lucia & OECS  •  Client: OECS Trading & Investment Co. LLC / OECS AI Institute  •  Role: Chief Systems Architect & Product Director",
        "Architected and deployed the live offline-first Saint Lucia Sea Moss Traceability Proof-of-Concept (https://gfp-oecs.web.app/?view=seamoss) using indicative demonstration clusters (Praslin, Savannes Bay/PSEPA, Eau Piquant, Vieux Fort) and an illustrative draft coding grammar ready for formal DoF co-design: 10-stage CTE/KDE capture, independent farm-gate lot splitting + voluntary many-to-one aggregation DAG, strict species & verified/unverified source segregation, internal zero-subscription ISO/IEC 18004 QR generator (US$0/yr), 0.2 ms mock recall, Zero-PII public buyer verification, open CSV/JSON export, and complete illustrated operations manual.",
        "TOR Alignment (§9.2 Role 2, ST-02, ST-03, ST-07 & Products 4, 5, 8): De-risks Product 4 completely with a working, audited prototype ready for immediate Department of Fisheries customization and open CRFM/DoF handover.",
    )
    add_cv_project_card(
        doc,
        "Project 2: Blue Economy MRV, Climate Finance & Regional M&E Information Systems (GCFT, Belize, Dominica, Grenada)",
        "Year / Location: 2024–2026 | OECS & CARICOM  •  Client: GCFT Global Platform / Public Sector Prototypes  •  Role: Project Director & Lead Systems Analyst",
        "Designed full-stack digital data-capture, audit-trail, and management-reporting platforms including Belize Blue Economy MRV MIS (sustainable ocean monitoring & evidence tracking), Dominica DOMCREP M&E MIS / Grenada UBEC M&E (results, safeguards, GIS evidence & gender tagging), and BetterBooks Caribbean (offline-queued POS, inventory & ERP ledger integration).",
        "TOR Alignment (§9.2 Role 2 & Products 3, 4, 6): Demonstrates proven multi-country Caribbean Blue Economy MIS, data dictionary, safeguards evidence, and dashboard engineering.",
    )
    add_cv_project_card(
        doc,
        "Project 3: EU ICT Skills Audit (Saint Lucia), National E-Readiness (SKN), UNDP MSME Training & US$2.1M Gov. IT Rollout",
        "Year / Location: 1997–2016 | Saint Lucia, Grenada, SVG, St. Kitts & Nevis  •  Client: European Union, UNDP, Gov. of Saint Lucia / SKN / Grenada / IBM  •  Role: Team Leader / Project Manager",
        "Led the EU-funded ICT Skills Audit of the ICT sector in Saint Lucia; managed the US$2.1M IBM/Gov. of Grenada hardware procurement & deployment (400+ systems across 18 schools & National College); directed the UNDP Capacity Building for MSMEs project (2015); delivered Strategic Management training for the Ministry of Agriculture (Grenada); and co-authored the St. Kitts & Nevis National E-Readiness Assessment and Grenada National ICT Strategic Plan.",
        "TOR Alignment (Products 1, 5, 7 & 8): Proves rock-solid PMP schedule governance, donor-compliant equipment procurement (3-supplier specs), Saint Lucia ICT familiarity, and large-scale technical training delivery.",
    )
    add_cv_section_bar(doc, "6. Languages")
    add_styled_table(
        doc,
        ["Language", "Speaking", "Reading", "Writing"],
        [
            ["English", "Fluent (1/5 EU — Excellent)", "Fluent (1/5 EU — Excellent)", "Fluent (1/5 EU — Excellent)"],
            ["Spanish", "Proficient (2/5 EU — Very Good)", "Proficient (2/5 EU — Very Good)", "Proficient (2/5 EU — Very Good)"],
        ],
        [2.2, 1.7, 1.7, 1.7],
    )
    add_cv_section_bar(doc, "7. Certification & Signatures")
    add_cv_certification_box(doc, "B. Cuthbert John, PMP")


# =============================================================================
# BUILD FULL PROPOSAL + KEY EXPERT CVs (.docx)
# =============================================================================

def build_full_proposal_docx():
    doc = create_doc(
        "CRFM BE-CLME+ Activity 1.1.2.3 (Saint Lucia Sea Moss Traceability)  |  OECS Trading & Investment Co. LLC & The OECS AI Institute  |  https://gfp-oecs.web.app/?view=seamoss"
    )

    # Cover Hero Banner
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    c = tbl.rows[0].cells[0]
    c.width = Inches(7.3)
    set_cell_shading(c, CV_DARK_HEX)
    set_cell_margins(c, 180, 180, 210, 210)
    set_cell_borders(c, GOLD_HEX, "12")

    p0 = c.paragraphs[0]
    p0.paragraph_format.space_after = Pt(4)
    r0 = p0.add_run("BE-CLME+ PROJECT (GEF PROJECT ID 10211)  •  ACTIVITY 1.1.2.3  •  QCBS (70% TECH / 30% PRICE)")
    r0.bold = True
    r0.font.size = Pt(8.5)
    r0.font.color.rgb = GOLD_SOFT

    p1 = c.add_paragraph()
    p1.paragraph_format.space_after = Pt(6)
    r1 = p1.add_run("Technical & Financial Proposal:\nConsultancy to Design, Pilot and Evaluate a Sea Moss Traceability Demonstration System in Saint Lucia")
    r1.bold = True
    r1.font.name = "Georgia"
    r1.font.size = Pt(17.5)
    r1.font.color.rgb = WHITE

    p2 = c.add_paragraph()
    p2.paragraph_format.space_after = Pt(8)
    p2.paragraph_format.line_spacing = 1.18
    r2 = p2.add_run(
        "Submitted to: Caribbean Regional Fisheries Mechanism (CRFM) Secretariat / BE-CLME+ PMU (Executing Agency), "
        "in partnership with CAF, FAO, and the Department of Fisheries of Saint Lucia.\n"
        "Submitted by: The OECS Trading & Investment Company LLC in Technical Partnership with The OECS AI Institute.\n"
        "Key Experts (Annexes A1–A3): Tessa Marie Boland, MSc [Team Leader]  •  Leandre \"Fordy\" Rufus, MBE [Deputy Team Leader]  •  B. Cuthbert John, PMP [Systems Architect]\n"
        "Live Illustrative Proof-of-Concept (ST-02 — Indicative Draft Sites & Coding Subject to DoF Co-Design): https://gfp-oecs.web.app/?view=seamoss"
    )
    r2.font.size = Pt(9.4)
    r2.font.color.rgb = SUB_PALE

    p3 = c.add_paragraph()
    p3.paragraph_format.space_after = Pt(0)
    r3 = p3.add_run(
        "8 Months (Products 1–8)   |   US$113,000.00 Tax-Inclusive   |   3 Senior Key Experts (90+ Combined Yrs)   |   US$0/yr Internal ISO QR"
    )
    r3.bold = True
    r3.font.size = Pt(9.0)
    r3.font.color.rgb = GOLD_SOFT
    add_spacer(doc, 8)

    # Section 1
    add_prop_section_header(
        doc,
        "Section 1 · Strategic Philosophy — Building a System vs. Making a Sector Traceable",
        "Beyond Software: Making Saint Lucia's Decentralized Sea Moss Sector Traceable",
    )
    p = doc.add_paragraph()
    p.paragraph_format.space_after = Pt(6)
    p.paragraph_format.line_spacing = 1.16
    r_lead = p.add_run("Building a traceability software tool and making an artisanal, decentralized sector genuinely traceable are two distinct challenges. ")
    r_lead.bold = True
    r_lead.font.color.rgb = CV_DARK
    p.add_run(
        "Technology alone fails if it assumes formal cooperatives or exclusive buyer contracts that do not exist on the ground. "
        "That is why our consultancy is led from the ground up by Saint Lucia value-chain, food-safety, and extension authorities — "
        "Team Leader Ms. Tessa Marie Boland, MSc, BSc (Chemistry) and Deputy Team Leader Mr. Leandre \"Fordy\" Rufus, MBE — "
        "with Mr. B. Cuthbert John, PMP delivering adaptable digital/paper systems that strictly serve field realities, legal mandates, and buyer incentives:"
    )
    add_cv_bullets(
        doc,
        [
            (
                "1. Team Leader — Value-Chain, Legal/Standards & Sea Moss Authority (Tessa Marie Boland, MSc, BSc Chemistry — Annex A1): ",
                "Served directly as Export Marketing Positioning Specialist on the FAO Sea Moss Value Chain, coached a Saint Lucian sea moss company under the ITC/Caribbean Export Green-to-Compete Voluntary Sustainability Standards programme, led SLBS/CDB packaging & labelling upgrades in Saint Lucia, and holds BRCGS Lead Auditor (Food Safety Issue 9), SLBS QMS ISO 9001 & HACCP, 10+ years GlobalG.A.P. Internal Auditing, and COLEAD Pedagogical ToT credentials.",
            ),
            (
                '2. Deputy Team Leader — Sector Mobilization & Public Institutional Trust (Leandre "Fordy" Rufus, MBE — Annex A2): ',
                "Former Chief Agricultural Extension Officer & Project Manager (MoA Saint Lucia), FAO Consultant, and 30+ yr veteran leading field verification across independent growers and farmer groups, interagency legal/regulatory alignment (DoF, SLBS, MoH, PSEPA), Saint Lucian Kwéyòl/inclusive ToT, and farmer adoption without imposing bureaucratic barriers.",
            ),
            (
                "3. Systems Architect — Adaptable Hybrid Prototype & Open Handover (B. Cuthbert John, PMP — Annex A3): ",
                "35+ yrs ICT/Systems & Blue Economy MRV architect delivering the configurable offline-first PWA & matched waterproof paper kit (https://gfp-oecs.web.app/?view=seamoss), internal pure-JS ISO/IEC 18004 QR generator (US$0/yr recurring fee), independent-farmer & co-op lineage engine, Zero-PII buyer verification, and 100% unencumbered open handover to CRFM & Department of Fisheries (ST-02, ST-03 & ST-07).",
            ),
        ],
    )

    # Callout on Indicative Assumptions & DoF Co-Design
    ct = doc.add_table(rows=1, cols=1)
    ct.alignment = WD_TABLE_ALIGNMENT.CENTER
    ct.autofit = False
    cc = ct.rows[0].cells[0]
    cc.width = Inches(7.3)
    set_cell_shading(cc, NOTE_BG_HEX)
    set_cell_margins(cc, 80, 80, 125, 115)
    set_cell_borders(cc, "EBD382", "4", left_color=GOLD_HEX, left_sz="24")
    cp = cc.paragraphs[0]
    cp.paragraph_format.space_after = Pt(0)
    cp.paragraph_format.line_spacing = 1.14
    cr1 = cp.add_run("Calibration on Indicative Assumptions & Department of Fisheries Co-Design (TOR §3.1–§3.3): ")
    cr1.bold = True
    cr1.font.size = Pt(8.9)
    cr1.font.color.rgb = AMBER_DARK
    cr2 = cp.add_run(
        "All illustrative pilot sites (e.g., Praslin, Savannes Bay/PSEPA, Eau Piquant, Vieux Fort), drying hubs, aggregation paths, "
        "and draft code patterns shown in our ST-02 demonstration prototype and manual are strictly indicative examples using fictional data. "
        "No identification standard or pilot location is pre-decided: final pilot sites, operating workflows, and operator/lot coding grammar "
        "will be verified on the ground and formally co-designed and approved with the Department of Fisheries of Saint Lucia during Products 1–3."
    )
    cr2.font.size = Pt(8.9)
    cr2.font.color.rgb = INK

    # Section 1B & 1C (Dedicated Governance & Legal Review Page)
    doc.add_page_break()
    add_prop_section_header(
        doc,
        "Section 1B · Making a Decentralized Sector Traceable (Six Core Operational Recommendations)",
        "Dual-Track Custody: Independent Growers, Spot Sales, Source Segregation & Species Integrity",
    )
    p1b = doc.add_paragraph()
    p1b.paragraph_format.space_after = Pt(5)
    p1b.paragraph_format.line_spacing = 1.14
    r1b = p1b.add_run(
        "Rather than forcing Saint Lucia's sea moss growers into a cooperative-only model, our baseline (Product 2) and protocol (Product 3) "
        "are engineered around how the sector actually operates today — operationalizing six practical design recommendations across "
        "Track 1 (Independent Self-Drying Farmers) and Track 2 (Voluntary Associations & Commercial Processors):"
    )
    r1b.font.size = Pt(9.0)
    r1b.font.color.rgb = MUTED
    add_styled_table(
        doc,
        ["Sector Challenge & Recommendation", "Operational Design Led by Team Leader (Boland) & Deputy (Rufus)"],
        [
            [
                "1. Position Farmer Associations as Voluntary Service Nodes",
                "Do not make cooperative membership a prerequisite for traceability. Assess existing Saint Lucia sea moss associations on the ground (Product 2) as optional shared-service nodes (calibrated IP65 scales, moisture meters, solar drying tables, thermal QR printers) while giving independent growers equal direct access to DoF registration and lot coding.",
            ],
            [
                "2. Replace Rigid Supply Contracts with Market-Driven Vouchers",
                "Avoid rigid exclusive supply contracts that alienate artisanal producers. Instead, pilot lightweight, non-exclusive Traceability Participation Agreements & pre-numbered waterproof Lot-Transfer Vouchers (digital or carbon-copy slips) anchored by tangible buyer incentives (faster settlement, hospitality/export market access, and verified moisture/origin price premiums).",
            ],
            [
                "3. Producer-Owned Portable Lots for 1-to-Many Spot Sales",
                "Allow independent farmers who harvest and dry their own moss to generate one DoF-compliant Farmer Harvest/Dry Lot ID per harvest and sell portions spot-market to multiple processors, local buyers, or exporters at different times. Each partial sale issues a linked sub-lot transfer voucher deducting kilograms from the farmer's verified dry-lot mass balance — zero exclusivity required.",
            ],
            [
                "4. DoF-Governed Zero-PII Buyer Origin Verification Lookup",
                "Enable supermarkets, hotels, processors, and exporters to scan any lot QR or enter the Lot Code against a DoF-governed Zero-PII Verification Registry returning: (a) active operator status, (b) cultivation zone, (c) declared species, (d) harvest/dry window & moisture pass, and (e) remaining verified weight — preventing counterfeit substitution while protecting farmer PII.",
            ],
            [
                "5. Enforce Hard Verified vs. Unverified Source Segregation",
                "Apply BRCGS Issue 9 / GlobalG.A.P. chain-of-custody controls: (a) physical segregation (colour-coded Green = DoF-Verified vs. Grey/Yellow = Unverified racks/sacks/zones), (b) non-overridable digital no-commingling rule (mixing any unverified moss automatically downgrades the entire resulting lot to UNVERIFIED / MIXED ORIGIN and blocks Verified Origin QR issuance), and (c) mass-balance reconciliation (verified output <= verified input).",
            ],
            [
                "6. Default Single-Species Lots & Explicit Blend Labelling",
                "Mandate default species-level lot separation between farmed Eucheuma cottonii (Kappaphycus — carrageenan) and native Gracilaria spp. (agar) at harvest, drying, and aggregation to protect drying ratios, gel functionality, pricing integrity, and SLBS/HS customs accuracy. Undisclosed cross-species bulking is prohibited; intentional blended value-added SKUs must explicitly declare each parent species and % composition digitally and on SLBS-compliant labels.",
            ],
        ],
        [2.05, 5.25],
        font_size=8.2,
    )

    add_prop_section_header(
        doc,
        "Section 1C · Legal, Regulatory & Institutional Dimension (Embedded in Products 2, 3, 6 & 8)",
        "Targeted 8-Domain Legislative, Regulatory & Policy Assessment Framework",
    )
    p1c = doc.add_paragraph()
    p1c.paragraph_format.space_after = Pt(5)
    p1c.paragraph_format.line_spacing = 1.14
    r1c = p1c.add_run(
        "Led by Ms. Boland & Mr. Rufus with DoF, Legal Liaison, SLBS, Ministry of Health, PSEPA/NEMA, and Export Saint Lucia, "
        "Product 2 classifies each domain as (A) Adequately Supported by Existing Law, (B) Addressable via Administrative SOP / Interagency MOU, "
        "or (C) Requiring Policy Instrument / Subsidiary Regulation:"
    )
    r1c.font.size = Pt(8.9)
    r1c.font.color.rgb = MUTED
    add_styled_table(
        doc,
        ["Statutory / Regulatory Domain", "Core Legal Scope & Target Output", "Statutory / Regulatory Domain", "Core Legal Scope & Target Output"],
        [
            [
                "1. Fisheries Legislation & Regulations",
                "Audit Saint Lucia Fisheries Act authority for mariculture lot records & recalls → Gap memo + draft directive/regulation clause.",
                "5. Food Safety & Public Health",
                "Assess Public Health Act / MoH rules for home solar drying vs. commercial processing → Proportionate GMP hygiene SOP tiers.",
            ],
            [
                "2. Aquaculture Registration & Authorisation",
                "Examine DoF registration/licensing for independent growers, driers & processors → Streamlined DoF registration SOP linked to IDs.",
                "6. Product Labelling & Standards (SLBS)",
                "Align KDEs with SLBS food & sea moss standards (species, moisture, batch/expiry) → SLBS label & species-blend template.",
            ],
            [
                "3. Access to & Use of Marine Space",
                "Review seabed/raft allocation, mooring permits & spatial zoning vs. capture fishers → Plot-authorisation criteria for Site IDs.",
                "7. Export Certification Requirements",
                "Map DoF/Quarantine/Health permits & UK/EU/US FDA FSMA 204 lineage rules → Export Traceability Dossier checklist.",
            ],
            [
                "4. Environmental & Protected Areas",
                "Confirm PSEPA / marine reserve permits, carrying capacity & NEMA safeguards → Protected-area CTE-01 onboarding checklist.",
                "8. Data Protection & Info Sharing",
                "Verify Saint Lucia Data Protection Act, consent & Zero-PII scans → Farmer consent form + draft DoF–SLBS–MoH–Export SLU MOU.",
            ],
        ],
        [1.55, 2.10, 1.55, 2.10],
        font_size=8.0,
    )

    # Section 2
    doc.add_page_break()
    add_prop_section_header(
        doc,
        "Section 2 · Technical Methodology, Expert Ownership & TOR Compliance Matrix",
        "End-to-End Delivery Plan Mapped to Products 1–8 & Named Key Experts",
    )
    add_styled_table(
        doc,
        ["TOR Product", "Technical Approach, Legal/Sector Governance & Live PoC Evidence", "Lead / Co-Lead", "Due", "Pay"],
        [
            [
                "Product 1\nInception Report & Work Plan",
                "Convene joint inception meeting with CRFM/PMU & Saint Lucia Department of Fisheries under Team Leader Ms. Boland & Deputy Mr. Rufus; align with NOP-IPFA (2025), 2026 Value Chain Roadmap, FISHAdapt & GCAF; establish joint criteria to verify indicative pilot sites on the ground (no sites or ID structures pre-assumed), finalize legal-review scope, stakeholder consultation protocol, and PMP risk matrix.",
                "Lead: T. M. Boland\nDeputy: L. Rufus, MBE\nCo: B. C. John, PMP",
                "M 0.5",
                "15%",
            ],
            [
                "Product 2\nBaseline, Sector Governance & 8-Domain Legal Review",
                "Field Mission #1 across Saint Lucia sea moss zones: map real-world practices of independent self-drying farmers, spot buyers, associations, processors & exporters across Eucheuma cottonii & native Gracilaria. Deliver (a) Dual-Track Operating Model (6 recommendations in §1B), (b) 8-Domain Legislative & Regulatory Review (§1C) with A/B/C policy classification, and (c) GMP/HACCP, SLBS & UK/EU/US export gap audit.",
                "Lead: T. M. Boland\nDeputy: L. Rufus, MBE\nCo: B. C. John, PMP",
                "M 2.5",
                "20% (P2+P3)",
            ],
            [
                "Product 3\nTraceability Protocol & SOPs",
                "Co-design and submit for formal Department of Fisheries approval: the official Operator/Site/Lot Identification Grammar (replacing preliminary illustrative codes), standardized CTE/KDE Matrix, Data Dictionary, Dual-Track SOPs (Independent Farmer 1-to-Many Spot Sales + Voluntary Co-op Hub Aggregation), Verified vs. Unverified Segregation & Species-Separation Rules, BRCGS/GMP/HACCP moisture/sanitation gates, SLBS labelling specs, Data Protection/Zero-PII rules, and matched waterproof paper vouchers.",
                "Lead: T. M. Boland\nDeputy: L. Rufus, MBE\nCo: B. C. John, PMP",
                "M 2.5",
                "(incl. above)",
            ],
            [
                "Product 4\nLow-Cost Digital/Hybrid Prototype",
                "Configure our live offline-first mobile PWA prototype (https://gfp-oecs.web.app/?view=seamoss) strictly to the DoF-approved Product 3 coding & Dual-Track SOPs: independent-farmer lot splitting, multi-buyer voucher transfers, automated Verified/Unverified auto-downgrade & mass-balance checks, species-separation alerts, internal pure-JS ISO/IEC 18004 QR generator (US$0/yr), Zero-PII buyer origin verification, open CSV/JSON export, user manual, and full unencumbered handover to CRFM & DoF (ST-03).",
                "Lead: B. C. John, PMP\nCo: T. M. Boland & L. Rufus",
                "M 3.5",
                "15%",
            ],
            [
                "Product 5\nEquipment Specs (3+ Suppliers) & Field Pilot",
                "Submit finalized minor-equipment specs + 3-supplier quotes (thermal QR printers, waterproof synthetic labels, IP65 scales, rugged tablets, moisture/pH kits, waterproof Lot-Transfer Voucher pads) for CRFM/PMU RFQ procurement. Pilot across ground-verified Saint Lucia sites covering both independent direct-drying farmers selling to multiple buyers and association/processor pathways; hand over inventoried equipment to DoF.",
                "Lead: T. M. Boland & B. C. John\nDeputy: L. Rufus, MBE",
                "M 6.5",
                "15% (P5+P7)",
            ],
            [
                "Product 7\nCapacity Building & Training-of-Trainers (ToT)",
                "Deliver hands-on practical ToT workshops for DoF officers, SLBS/MoH/Export SLU staff, independent farmers, association leaders, buyers, women & youth using pilot kits and Kwéyòl/visual SOP guides. Deputy Team Leader Mr. Rufus leads Farmer Field School mobilization & inclusive rural outreach alongside Ms. Boland's certified COLEAD Pedagogical Field Training & Moodle design — covering origin verification, segregation, and species labelling.",
                "Lead: L. Rufus & T. M. Boland\nCo: B. C. John, PMP",
                "M 6.5",
                "(incl. above)",
            ],
            [
                "Product 6\nFinal Evaluation, Mock Recall & Policy/Scale-Up Roadmap",
                "Coordinate formal Mock Recall Drill (TOR §3.6) across both independent multi-buyer lots and aggregated lots — led and audited by Ms. Boland (BRCGS Issue 9 Lead Auditor) to verify trace-back/trace-forward speed, mass balance, segregation integrity, and CAPA actions. Convene participatory evaluation (Field Mission #2) with Mr. Rufus and deliver a Costed National Scale-Up & Regulatory/Policy Action Roadmap (recommended regulations, administrative SOPs, interagency MOUs, DoF registration & market incentives).",
                "Lead: T. M. Boland\nDeputy: L. Rufus, MBE\nCo: B. C. John, PMP",
                "M 7.5",
                "25%",
            ],
            [
                "Product 8\nComms Products & Final Handover Report",
                "Deliver CRFM-formatted Final Technical Report (editable Word), Executive Legal/Policy Brief, PowerPoint deck, producer visual/Kwéyòl quick-reference guides (independent & co-op tracks), and complete unencumbered open-format handover package (datasets, CSV/JSON schemas, source/config files, DoF-approved coding specs & manuals) to CRFM & Department of Fisheries.",
                "Lead: T. M. Boland & B. C. John\nDeputy: L. Rufus, MBE",
                "M 8.0",
                "10%",
            ],
        ],
        [1.25, 3.65, 1.25, 0.55, 0.60],
        font_size=8.2,
    )

    # Product 1 Joint Co-Design Charter Callout
    cd = doc.add_table(rows=1, cols=1)
    cd.alignment = WD_TABLE_ALIGNMENT.CENTER
    cd.autofit = False
    prevent_row_split(cd.rows[0])
    cdc = cd.rows[0].cells[0]
    cdc.width = Inches(7.3)
    set_cell_shading(cdc, SEC_HDR_HEX)
    set_cell_margins(cdc, 70, 70, 115, 110)
    set_cell_borders(cdc, BORDER_HEX, "4", left_color=CV_TEAL_HEX, left_sz="24")
    cdp = cdc.paragraphs[0]
    cdp.paragraph_format.space_after = Pt(0)
    cdp.paragraph_format.line_spacing = 1.13
    cdr1 = cdp.add_run("Product 1 (Inception) Joint Co-Design Charter with the Department of Fisheries: ")
    cdr1.bold = True
    cdr1.font.size = Pt(8.6)
    cdr1.font.color.rgb = CV_DARK
    cdr2 = cdp.add_run(
        "Immediately upon mobilization, Ms. Boland, Mr. Rufus, and Mr. John will convene a structured co-design session with DoF leadership "
        "to finalize four foundational decisions prior to field piloting: (1) Site Verification & Selection (objective field criteria to ground-truth "
        "coastal sites, independent self-drying growers, voluntary associations, and processors); (2) Official Identification Structure (joint review "
        "and formal adoption of DoF's Operator, Site, and Lot ID grammar); (3) Interagency Legal Review Kick-Off (coordinated DoF, SLBS, MoH, "
        "PSEPA/NEMA & Export SLU consultations with zero consultation fatigue); and (4) Commercial Buyer & Incentive Alignment (enrolling local "
        "processors, hotels & exporters to pilot Zero-PII origin verification and reward verified, single-species, properly dried lots)."
    )
    cdr2.font.size = Pt(8.6)
    cdr2.font.color.rgb = INK

    # Section 3 & Section 4
    doc.add_page_break()
    add_prop_section_header(
        doc,
        "Section 3 · 8-Month Phased Work Plan (M1–M8)",
        "Indicative Implementation Schedule & Saint Lucia Field Missions",
    )
    add_styled_table(
        doc,
        ["Workstream & Key Deliverables", "M1", "M2", "M3", "M4", "M5", "M6", "M7", "M8"],
        [
            ["P1: Inception, Site Verification Criteria & DoF Co-Design Charter", "●", "", "", "", "", "", "", ""],
            ["P2: Field Mission #1 (Independent/Co-op Baseline & 8-Domain Legal Review)", "●", "●", "◐", "", "", "", "", ""],
            ["P3: DoF-Approved Coding Standard, Dual-Track SOPs & Segregation Rules", "", "●", "◐", "", "", "", "", ""],
            ["P4: Offline PWA Prototype (Dual-Track, Zero-PII QR & Species Guards)", "", "", "●", "◐", "", "", "", ""],
            ["P5: 3-Supplier Equipment Specs & Ground-Verified Field Pilot", "", "", "◐", "●", "●", "●", "◐", ""],
            ["P7: Practical ToT Workshops (FFS/COLEAD), Kwéyòl Guides & Assessments", "", "", "", "●", "●", "●", "", ""],
            ["P6: Dual-Track Mock Recall (BRCGS), Mission #2 & Policy/Scale-Up Roadmap", "", "", "", "", "", "◐", "●", "◐"],
            ["P8: Final Technical/Policy Report, Comms Products & CRFM/DoF Handover", "", "", "", "", "", "", "◐", "●"],
        ],
        [4.1, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4, 0.4],
        font_size=8.4,
    )

    add_prop_section_header(
        doc,
        "Section 4 · Key Personnel & 1-to-1 RFP Qualification Mapping (TOR §9.2, §9.3 & §9.4)",
        "Key Experts Skills-to-TOR Compliance Matrix (Signed CVs Attached in Annexes A1–A3)",
    )
    add_styled_table(
        doc,
        ["TOR §9 Requirement", "Assigned Key Expert(s)", "Verified Qualifications & Direct Saint Lucia / Sea Moss Evidence", "TOR Match"],
        [
            [
                "§9.2 Team Leader & Deputy — Value Chain, Governance & Legal Alignment\nMSc+, 7+ yrs Caribbean agri-food/aquaculture value chains, CTE/KDE & SOPs",
                'Tessa Marie Boland, MSc, BSc (Chem) (Team Leader — Annex A1)\nLeandre "Fordy" Rufus, MBE (Deputy Team Leader — Annex A2)',
                "Boland: MSc International Marketing (UK) + BSc Chemistry (UWI); 25+ yrs Windward Islands field-to-UK retail value chains; FAO Sea Moss Value Chain Export Marketing Positioning Specialist; coached a Saint Lucian sea moss company (ITC/Caribbean Export); BRCGS Issue 9 Lead Auditor; 10+ yrs GlobalG.A.P. Internal Auditor.\nRufus: MSc (University of Reading), 30+ yrs experience; MBE (2020); Former Chief Agricultural Extension Officer & Project Manager (MoA Saint Lucia); FAO Consultant; ESIA/ESMP & institutional policy specialist.",
                "EXCEEDS\n(25+/30+ yrs)",
            ],
            [
                "§9.2 Information Systems / Digital Traceability Specialist\nIS/CS or equivalent, 5+ yrs offline mobile, QR/batch DB & handover",
                "B. Cuthbert John, PMP\n(Digital Traceability Architect & Project Director — Annex A3)",
                "Licentiate/BSc Accountancy (1986), PMP (in good standing since 2010), 35+ yrs senior IT/systems analysis & digital transformation (IBM Eastern Caribbean Sales Leader; US$2.1M Gov. of Grenada IT rollout; EU Saint Lucia ICT Skills Audit Team Leader); architected 34 full-stack apps including live GFP Saint Lucia Sea Moss 10-CTE Offline PWA & Internal ISO QR Engine (US$0/yr), Belize Blue Economy MRV MIS, and Dominica/Grenada M&E systems; fluent English & Spanish.",
                "EXCEEDS\n(35+ yrs)",
            ],
            [
                "§9.3 Food Safety, Quality Assurance & Regulatory Standards (GMP/HACCP/SLBS)\nGMP/HACCP, standards, segregation, species labelling & export certification",
                "Tessa Marie Boland, MSc, BSc (Chem)\n(Team Leader & Food Safety / Regulatory Standards Lead — Annex A1)",
                "BRCGS Lead Auditor – Food Safety Issue 9 (Feb 2023); QMS ISO 9001 (SLBS); HACCP Training (SLBS); Internal Auditor (TTBS); former GMP Internal Auditor (Sunfresh Ltd, GM 2012–2020); 10+ yrs Annual GlobalG.A.P. Internal QMS Auditor (St. Lucia National Fair Trade Org.); CROSQ/UNIDO Regional Expert on Voluntary Sustainability Standards (2024–2026); SLBS/CDB Saint Lucia MSME Packaging & Labelling trainer; UK/EU market compliance auditor (24 CARIFORUM MSMEs for ITC/UKTP).",
                "100% EXACT\nMATCH",
            ],
            [
                "§9.4 Participatory Stakeholder Engagement, ToT & Gender/Youth Inclusion\nIndependent growers, women, youth, associations & smallholders",
                'Leandre "Fordy" Rufus, MBE (Deputy Team Leader — Annex A2) & Tessa Marie Boland, MSc (Annex A1)\n(+ Local SLU Field Support)',
                "Rufus: 30+ yrs leading national Saint Lucia agricultural extension networks (120+ staff), Farmer Field Schools, ESIA/ESMP rural consultations, and Kwéyòl/inclusive rural outreach (including Vision-First accessibility design).\nBoland: Certified COLEAD Pedagogical Field Trainer (Trinidad Jun 2025, Guyana Feb 2026), COLEAD Sustainability Self-Assessment System (SAS) Coach, COLEAD Moodle Online Training Specialist (Nov 2024), and ITC Voluntary Sustainability Standards Coach working directly with Saint Lucian women- and youth-led sea moss MSMEs.",
                "100%\nCERTIFIED",
            ],
        ],
        [1.55, 1.55, 3.35, 0.85],
        font_size=8.3,
    )

    # Section 5 & Section 6
    doc.add_page_break()
    add_prop_section_header(
        doc,
        "Section 5 · Tax-Inclusive Financial Proposal (TOR §10.1 & Budget Breakdown)",
        "Detailed Budget Aligned to BE-CLME+ Ceiling (US$113,000.00)",
    )
    add_styled_table(
        doc,
        ["Cost Category & Named Expert / Line Item", "Basis / Effort Allocation (8 Months)", "Amount (USD)"],
        [
            {"style": "subhead_a", "cells": ["A. Professional Fees (Tax-Inclusive — Exact TOR Allocation)", "", "US$90,400.00"]},
            [
                "Key Expert 1 (Team Leader / Project Lead): Tessa Marie Boland, MSc — Value Chain, Food Safety (GMP/HACCP), Legal/Standards & BRCGS Lead (Annex A1)",
                "52 person-days @ US$550/day (Inception, Baseline/Legal Review, Dual-Track SOPs, BRCGS Mock Recall, Roadmap)",
                "28,600.00",
            ],
            [
                'Key Expert 2 (Deputy Team Leader): Leandre "Fordy" Rufus, MBE — Institutional/Regulatory Liaison, Community Mobilization, FFS/ToT & Gender/Youth Lead (Annex A2)',
                "52 person-days @ US$550/day (Mission #1/#2, DoF/Agency Alignment, Independent & Co-op Outreach, ToT, Evaluation)",
                "28,600.00",
            ],
            [
                "Key Expert 3: B. Cuthbert John, PMP — Information Systems, Digital Traceability Architect & Project Director (Annex A3)",
                "48 person-days @ US$550/day (Dual-Track PWA/QR Prototype, Data Dict., Equip Specs, PMO & Open Handover)",
                "26,400.00",
            ],
            [
                "Local Field & Gender/Youth Enumeration Support (Ground-Verified Saint Lucia Sea Moss Pilot Zones)",
                "34 person-days @ US$200/day (Kwéyòl independent-grower registration, paper voucher logistics & workshop support)",
                "6,800.00",
            ],
            {"style": "subhead_b", "cells": ["B. Travel, 2+ Saint Lucia Field Missions, Workshops & Traceability Equipment (Exact TOR Allocation)", "", "US$22,600.00"]},
            [
                "Field Mission #1 (Baseline, Site Verification & Legal Consultations) & Field Mission #2 (Validation, ToT & Mock Recall Drill)",
                "Airfare (Regional/International Expert), Saint Lucia accommodation, coastal field transport & meals",
                "7,800.00",
            ],
            [
                "Stakeholder Validation Workshops, ToT Venues, Printing & Kwéyòl Visual SOP Guides",
                "Coastal & Castries venues, catering, waterproof Lot-Transfer Voucher binders & dual-track visual charts",
                "6,360.00",
            ],
            [
                "Traceability Demonstration Equipment & Waterproof Consumables (TOR §3.5 — Handed Over to DoF)",
                "6 thermal QR printers, 30k waterproof labels, 8 IP65 scales, 10 rugged tablets, 6 moisture/pH kits, 40 waterproof CTE/voucher pads",
                "8,440.00",
            ],
            {"style": "total", "cells": ["TOTAL TAX-INCLUSIVE FINANCIAL PROPOSAL (100% WITHIN BE-CLME+ CEILING)", "", "US$113,000.00"]},
        ],
        [3.35, 2.80, 1.15],
        right_cols=[2],
        font_size=8.6,
    )
    pn = doc.add_paragraph()
    pn.paragraph_format.space_after = Pt(8)
    rn = pn.add_run(
        "Procurement Coordination Note (TOR §3.5): Where CRFM/PMU directly executes RFQ procurement for minor field "
        "equipment using the consultant's 3-supplier specifications, the corresponding equipment allocation (US$8,440.00) "
        "will be coordinated cleanly under CRFM procurement rules with zero vendor markup. Payment tranches follow TOR §5.1 "
        "strictly: 15% (P1) / 20% (P2+P3) / 15% (P4) / 15% (P5+P7) / 25% (P6) / 10% (P8)."
    )
    rn.italic = True
    rn.font.size = Pt(8.6)
    rn.font.color.rgb = MUTED

    add_prop_section_header(
        doc,
        "Section 6 · Mandatory Declarations & Unencumbered Handover (TOR §7.0, §10.1 & ST-03)",
        "Availability, No Conflict of Interest & Open CRFM / Department of Fisheries Handover",
    )
    add_cv_bullets(
        doc,
        [
            (
                "Declaration of Availability & No Conflict of Interest: ",
                'OECS Trading & Investment Company LLC and The OECS AI Institute formally declare that all three named Key Experts (Team Leader Tessa Marie Boland, MSc; Deputy Team Leader Leandre "Fordy" Rufus, MBE; and B. Cuthbert John, PMP) are fully available for the 8-month consultancy window, hold no conflict of interest with CRFM, CAF, FAO, GEF, or Saint Lucia sea moss commercial buyers/equipment vendors, and accept CRFM\'s 3-week review and 2-week revision acceptance schedule (TOR §8.1).',
            ),
            (
                "Open Handover & CRFM / DoF Ownership Commitment (ST-03): ",
                "All reports (editable Microsoft Word), presentations (PowerPoint), datasets (Excel/CSV/JSON), internal zero-fee ISO QR code generators, source/configuration files developed under the assignment, training manuals, and inventoried field equipment will be handed over unencumbered in full to CRFM and the Saint Lucia Department of Fisheries.",
            ),
        ],
    )
    psig = doc.add_paragraph()
    psig.paragraph_format.space_before = Pt(12)
    rs1 = psig.add_run("Authorized Representative: ___________________________________   ")
    rs1.bold = True
    rs1.font.size = Pt(9.2)
    rs1.font.color.rgb = CV_DARK
    rs2 = psig.add_run("B. Cuthbert John, PMP (Chairman & Project Director)   |   Date: ____ / ____ / 2027")
    rs2.font.size = Pt(9.2)
    rs2.font.color.rgb = INK

    # Append All 3 Standardized Key Expert CV Annexes (Exact Fordy_CV.pdf Format)
    append_annex_a1_boland(doc, page_break=True)
    append_annex_a2_rufus(doc, page_break=True)
    append_annex_a3_john(doc, page_break=True)

    out_path = os.path.join(PUBLIC_DOCS, "GFP_CRFM_Sea_Moss_RFP_Proposal_and_Key_Expert_CVs.docx")
    doc.save(out_path)
    if os.path.exists(ARTIFACT_DIR):
        shutil.copy2(out_path, os.path.join(ARTIFACT_DIR, os.path.basename(out_path)))
    print(f"WORD GENERATED: {os.path.basename(out_path)} ({os.path.getsize(out_path)/1024:.1f} KB)")


def build_cvs_only_docx():
    doc = create_doc(
        "CRFM BE-CLME+ Activity 1.1.2.3 (Saint Lucia Sea Moss Traceability)  |  Key Expert CV Annexes A1–A3  |  OECS Trading & Investment Co. LLC"
    )
    append_annex_a1_boland(doc, page_break=False)
    append_annex_a2_rufus(doc, page_break=True)
    append_annex_a3_john(doc, page_break=True)

    out_path = os.path.join(PUBLIC_DOCS, "GFP_CRFM_Key_Expert_CV_Annexes_A1_A3.docx")
    doc.save(out_path)
    if os.path.exists(ARTIFACT_DIR):
        shutil.copy2(out_path, os.path.join(ARTIFACT_DIR, os.path.basename(out_path)))
    print(f"WORD GENERATED: {os.path.basename(out_path)} ({os.path.getsize(out_path)/1024:.1f} KB)")


if __name__ == "__main__":
    os.makedirs(PUBLIC_DOCS, exist_ok=True)
    build_full_proposal_docx()
    build_cvs_only_docx()
