from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import HRFlowable, KeepTogether, Paragraph, SimpleDocTemplate

OUTPUT = Path("public/cv/muhamad-irfan-afriyansyah-cv.pdf")


def p(text, style):
    return Paragraph("<br/>".join(escape(line) for line in text.split("\n")), style)


styles = getSampleStyleSheet()
name = ParagraphStyle(
    "Name", parent=styles["Title"], fontName="Helvetica-Bold", fontSize=20,
    leading=23, alignment=TA_LEFT, textColor=colors.HexColor("#111111"), spaceAfter=3,
)
headline = ParagraphStyle(
    "Headline", parent=styles["Normal"], fontName="Helvetica", fontSize=10,
    leading=13, alignment=TA_LEFT, textColor=colors.HexColor("#222222"), spaceAfter=3,
)
contact = ParagraphStyle(
    "Contact", parent=headline, fontSize=8.2, leading=11, textColor=colors.HexColor("#333333"),
    spaceAfter=8,
)
section = ParagraphStyle(
    "Section", parent=styles["Heading2"], fontName="Helvetica-Bold", fontSize=9.4,
    leading=11, textColor=colors.HexColor("#111111"), spaceBefore=6, spaceAfter=2,
    uppercase=True,
)
body = ParagraphStyle(
    "Body", parent=styles["BodyText"], fontName="Helvetica", fontSize=8.8,
    leading=11.0, textColor=colors.HexColor("#222222"), spaceAfter=2,
)
role = ParagraphStyle(
    "Role", parent=body, fontName="Helvetica-Bold", fontSize=9.2,
    leading=11.6, spaceAfter=1,
)
meta = ParagraphStyle(
    "Meta", parent=body, fontName="Helvetica-Oblique", fontSize=8.1,
    leading=10.6, textColor=colors.HexColor("#555555"), spaceAfter=2,
)
bullet = ParagraphStyle(
    "Bullet", parent=body, leftIndent=10, firstLineIndent=-7, spaceAfter=1.5,
)
small = ParagraphStyle(
    "Small", parent=body, fontSize=8.2, leading=10.6, textColor=colors.HexColor("#444444"),
)
rule = HRFlowable(width="100%", thickness=0.6, color=colors.HexColor("#b45b3c"), spaceBefore=2, spaceAfter=4)

story = [
    Paragraph("Muhamad Irfan Afriyansyah", name),
    Paragraph("AI Engineer | Retrieval, Evaluation, and Risk Systems", headline),
    p("Tangerang, Indonesia | mirfana141@gmail.com | linkedin.com/in/muhirfanaf | github.com/Irfandroid | irfandroid.vercel.app", contact),
    rule,
    Paragraph("Professional Summary", section),
    p(
        "AI Engineer focused on retrieval-augmented generation, calibrated risk scoring, and evaluation. Builds inspectable systems that connect data quality, vector retrieval, APIs, structured generation, guardrails, and failure handling. Open to AI Engineer, LLM Engineer, and GenAI Engineer roles.",
        body,
    ),
    Paragraph("Technical Skills", section),
    p(
        "AI / ML: Python, machine learning, RAG, embeddings and vector search, LLM applications, probability calibration, credit-risk scoring, evaluation\n"
        "Engineering: FastAPI, REST APIs, PostgreSQL, Supabase RPC, Supabase pgvector, Streamlit, Git, GitHub Actions, Server-Sent Events\n"
        "Reliability: provenance and citation validation, policy guardrails, append-only audit logs, fallback handling, model cards, Pytest\n"
        "Models and tools: scikit-learn, Jina embeddings, Gemini structured JSON, Plotly, Pandas",
        body,
    ),
    Paragraph("Selected Projects", section),
    KeepTogether([
        p("DecisionDesk - AI-Assisted Credit Decisioning | 2026", role),
        p("Project owner | Python, PostgreSQL / Supabase RPC, logistic regression, vanilla JS, GitHub Actions | github.com/Irfandroid/decisiondesk | irfandroid.github.io/decisiondesk", meta),
        p("- Built a decisioning service where a model proposes, deterministic SQL guardrails can override, and every outcome is written to an append-only audit log.", bullet),
        p("- Holdout AUC 0.6817 and accuracy 0.655 on a 200-row split. Verified with 9 Python unit tests, a SQL smoke test, and a live integration test.", bullet),
    ]),
    KeepTogether([
        p("Qalbu - Indonesian Qur'an Reflection Chat | 2026", role),
        p("Project owner / technical direction | Python, FastAPI, RAG, Jina embeddings, Gemini | github.com/Irfandroid/qalbu-rag", meta),
        p("- Implemented 768-dimensional Jina retrieval with a documented 0.32 cosine threshold, parent-level deduplication capped at four sources, citation and quality gates, and sources-only fallbacks.", bullet),
        p("- 52 Pytest test functions cover safety, retrieval, citations, response quality, API behavior, providers, and frontend history. FastAPI endpoints include a documented SSE mode.", bullet),
    ]),
    KeepTogether([
        p("SongketGAN - StyleGAN2-ADA for Songket Motifs | 2024", role),
        p("Thesis author | PyTorch, StyleGAN2-ADA, Flask | github.com/Irfandroid/songketgan", meta),
        p("- Fine-tuned StyleGAN2-ADA on 7,519 images; audited 5,954 unique files, fixed latent sampling; FID 38.50 / IS 4.32.", bullet),
    ]),
    KeepTogether([
        p("Credit Risk Scorecard | 2026", role),
        p("Project owner | Python, scikit-learn, Streamlit, Pandas, probability calibration | github.com/Irfandroid/credit-risk-portfolio", meta),
        p("- Built a calibrated probability-of-default scorecard with an 80% approval policy, additive reason codes, and a fairness screen; test AUC 0.8819 and KS 0.6263.", bullet),
        p("- Exported the fitted pipeline to a version-independent JSON scorer and documented limitations in a model card.", bullet),
    ]),
    Paragraph("Professional Experience", section),
    KeepTogether([
        p("Machine Learning Intern | FlyRank AI", role),
        p("June 2026 - Present | Remote", meta),
    ]),
    KeepTogether([
        p("Data Annotator | Thoth AI", role),
        p("June 2025 - Present | Jakarta, Indonesia | On-site", meta),
    ]),
    KeepTogether([
        p("Robotics Trainer | PT. Racer Robotics Indonesia", role),
        p("October 2022 - April 2023 | South Tangerang, Indonesia", meta),
    ]),
    Paragraph("Education", section),
    p("Bachelor of Computer Science (S.Kom), Informatics Engineering | Universitas Pamulang", role),
    p("January 2019 - May 2024 | GPA: 3.53", meta),
    Paragraph("Certifications", section),
    p(
        "AWS re/Start Batch 10 - Orbit Future Academy; Alibaba Cloud Platform for AI (PAI); Machine Learning Developer - Digital Talent Scholarship; IBM Data Analysis with Python.",
        small,
    ),
]

OUTPUT.parent.mkdir(parents=True, exist_ok=True)
doc = SimpleDocTemplate(
    str(OUTPUT), pagesize=A4, rightMargin=0.62 * inch, leftMargin=0.62 * inch,
    topMargin=0.42 * inch, bottomMargin=0.42 * inch,
    title="Muhamad Irfan Afriyansyah - AI Engineer - CV",
    author="Muhamad Irfan Afriyansyah",
    subject="ATS-friendly CV for AI Engineer, LLM Engineer, and GenAI Engineer roles",
    keywords="AI Engineer, LLM Engineer, RAG, retrieval, evaluation, credit risk, machine learning",
)
doc.build(story)
print(OUTPUT)
