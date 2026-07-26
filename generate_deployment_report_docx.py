"""Generate DEPLOYMENT_REPORT.docx from DEPLOYMENT_REPORT.md sections."""
from pathlib import Path
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "DEPLOYMENT_REPORT.docx"


def add_heading(doc, text, level=1):
    doc.add_heading(text, level=level)


def add_para(doc, text):
    doc.add_paragraph(text)


def add_bullets(doc, items):
    for item in items:
        doc.add_paragraph(item, style="List Bullet")


def build():
    doc = Document()
    title = doc.add_heading("Deployment Report — ShelfSense", 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_para(doc, "Author: Abdul Kabeer  |  July 26, 2026")
    add_para(doc, "Alternate deployment: GitHub Pages (AWS App Runner blocked)")

    add_heading(doc, "Live URLs", 1)
    add_bullets(doc, [
        "Live app: https://kabeer2803.github.io/shelfsense-inventory/",
        "GitHub: https://github.com/kabeer2803/shelfsense-inventory",
        "Demo login: admin@shelfsense.com / demo123",
    ])

    add_heading(doc, "Why AWS App Runner did not work", 1)
    add_para(
        doc,
        "The workshop required AWS App Runner. Deployment was blocked by AWS account status, not by the application."
    )
    add_bullets(doc, [
        "AWS Console showed “Complete your account setup” and would not allow App Runner or GitHub connection.",
        "AWS CLI returned SubscriptionRequiredException: the account needs App Runner enabled/subscribed.",
        "Required before App Runner: verified email/phone, payment method on file, Basic support plan, account activation.",
    ])
    add_para(
        doc,
        "The repo includes apprunner.yaml (npm install, npm run build, npm run start:prod on port 8080) for future use when the account is active."
    )

    add_heading(doc, "Alternate deployment: GitHub Pages", 1)
    add_bullets(doc, [
        "GitHub Actions workflow deploys on every push to main.",
        "Build: npm ci && npm run build; publishes dist/ to GitHub Pages.",
        "Enable once: Repo Settings → Pages → Source: GitHub Actions.",
        "npm start remains for local development (Vite on port 5173).",
    ])

    add_heading(doc, "Steps completed", 1)
    add_bullets(doc, [
        "Prepared production build and App Runner config.",
        "Created GitHub repository and pushed code to main.",
        "Added GitHub Pages workflow and Vite base path.",
        "Documented AWS blocker and alternate in this report.",
    ])

    add_heading(doc, "Screenshots to submit", 1)
    add_bullets(doc, [
        "App running at GitHub Pages URL.",
        "GitHub repository with source code.",
        "GitHub Actions workflow success (green check).",
        "Optional: AWS “Complete account setup” screen.",
    ])

    add_heading(doc, "Conclusion", 1)
    add_para(
        doc,
        "ShelfSense is publicly hosted on GitHub Pages with automatic deployments. AWS App Runner will be used when account setup is complete; the same GitHub repo is ready."
    )

    doc.save(OUT)
    print(f"Created: {OUT}")


if __name__ == "__main__":
    build()
