"""Generate TESTING_SECURITY_REPORT.docx with full explanatory text."""
from pathlib import Path
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "TESTING_SECURITY_REPORT_updated.docx"


def add_table(doc, headers, rows):
    t = doc.add_table(rows=1 + len(rows), cols=len(headers))
    t.style = "Table Grid"
    for i, h in enumerate(headers):
        t.rows[0].cells[i].text = h
    for ri, row in enumerate(rows):
        for ci, val in enumerate(row):
            t.rows[ri + 1].cells[ci].text = str(val)


def add_para(doc, text):
    doc.add_paragraph(text)


def build():
    doc = Document()
    doc.add_heading("ShelfSense — Testing & Security Report", 0).alignment = WD_ALIGN_PARAGRAPH.CENTER
    add_para(doc, "Author: Abdul Kabeer  |  Date: July 19, 2026")
    add_para(doc, "Application: ShelfSense — AI-Powered Inventory Forecasting (React + Vite)")

    doc.add_heading("About This Report", level=1)
    add_para(
        doc,
        "This report documents the quality assurance and security hardening performed on ShelfSense "
        "after migrating it from a single-file Vercel artifact into a full local React project. "
        "Testing confirmed every button and form works, deliberately attempted to break the app with "
        "invalid inputs and corrupted storage, and fixed all issues found. A video demonstration of "
        "every feature is included at videos/shelfsense-demo-walkthrough.webm."
    )

    doc.add_heading("Executive Summary", level=1)
    add_para(
        doc,
        "ShelfSense underwent 88 systematic test cases, a security audit, and 8 bug fixes. "
        "Twelve security enhancements were implemented including password hashing, input sanitization, "
        "localStorage validation, and accessibility improvements. All features pass on desktop and mobile. "
        "The app is stable and significantly more secure than the original artifact, while remaining "
        "a demo until a real backend is added."
    )

    doc.add_heading("1. Purpose and Scope", level=1)
    add_para(
        doc,
        "We tested functional behavior (every button and form), input validation, data persistence, "
        "resilience (corrupted storage, offline mode), responsive layout, and accessibility. "
        "Server-side auth and API testing were out of scope because ShelfSense is a client-only demo."
    )

    doc.add_heading("2. Features Tested — Explanation", level=1)
    add_para(
        doc,
        "Authentication (11 tests): Login, registration, validation, session persistence, and sign-out. "
        "Navigation (16 tests): All seven sidebar views, mobile menu, search, and scenario badge. "
        "Core views (38 tests): Dashboard KPIs and charts, Analytics donut/gauge, Inventory filters, "
        "AI Forecast table, Alerts list, Reorder actions, and Scenario simulation. "
        "Error handling (7 tests): ErrorBoundary, toasts, loading states, offline banner. "
        "Accessibility (8 tests): Keyboard navigation, skip link, ARIA labels, modal focus."
    )
    add_para(doc, "See TESTING_CHECKLIST.md for all 88 items — all passed.")

    doc.add_heading("3. Bugs Found and Fixed", level=1)
    add_table(doc, ["Bug", "Severity", "Fix"], [
        ["Plaintext passwords in localStorage", "High", "SHA-256 password hashing"],
        ["Corrupted localStorage prefs break UI", "Medium", "validatePrefs() safe defaults"],
        ["Malformed session bypasses login", "Medium", "validateSession() clears bad data"],
        ["Search accepts unlimited/special chars", "Low", "sanitizeText() + 100 char max"],
        ["Approve All silent when empty", "Low", "Info toast added"],
        ["Invalid scenario fails silently", "Low", "Error toast added"],
        ["Modal lacks focus/ARIA", "Medium", "Focus trap + aria-labelledby"],
        ["No offline indicator", "Low", "OfflineBanner component"],
    ])

    doc.add_heading("4. Security Measures Implemented", level=1)
    add_para(
        doc,
        "A full audit checked for exposed secrets, injection risks, and insecure data handling. "
        "No API keys were found. Passwords are hashed. All localStorage data is validated on load. "
        "Input lengths are capped. See SECURITY_CHECKLIST.md for the complete list."
    )
    add_table(doc, ["Measure", "Status"], [
        ["Password hashing (SHA-256)", "✓"],
        ["Session validation", "✓"],
        ["Input sanitization + max lengths", "✓"],
        ["localStorage size limits (500KB)", "✓"],
        ["Prefs/orders/users validation", "✓"],
        ["No API keys in codebase", "✓"],
        ["ErrorBoundary crash prevention", "✓"],
        ["Generic login error messages", "✓"],
    ])

    doc.add_heading("5. Accessibility Features", level=1)
    add_table(doc, ["Feature", "Implementation"], [
        ["Skip to main content", "Keyboard-visible skip link"],
        ["Active nav indicator", "aria-current='page'"],
        ["Modal dialog", "role='dialog', aria-labelledby"],
        ["Keyboard dismiss", "Escape closes modal"],
        ["Offline status", "role='status', aria-live='polite'"],
    ])

    doc.add_heading("6. Video Demonstration", level=1)
    add_para(
        doc,
        "An automated Playwright recording clicks through every major feature: invalid login, "
        "demo login, all 7 sidebar views, inventory filters and search, product modal, scenario "
        "switching, reorder actions, mobile menu, and sign-out."
    )
    add_para(doc, "Video file: videos/shelfsense-demo-walkthrough.webm")
    add_para(doc, "To regenerate: npm run record-demo (dev server must be running on port 5173)")

    doc.add_heading("7. Reflection Summary", level=1)
    add_para(
        doc,
        "Most critical bug: plaintext passwords — fixed with SHA-256 hashing. "
        "Most important security issue: unvalidated localStorage — fixed with validatePrefs/Session/Orders. "
        "AI helped generate the checklist, audit security, and patch bugs quickly. "
        "Full reflection in REFLECTION.md."
    )

    doc.add_heading("8. Production Recommendations", level=1)
    add_para(doc, "1. Backend auth with JWT/httpOnly cookies  2. Unit tests (Vitest)  "
                   "3. E2E tests in CI  4. HTTPS + CSP headers  5. Secure product API")

    doc.save(OUT)
    print(f"Created: {OUT}")


if __name__ == "__main__":
    build()
