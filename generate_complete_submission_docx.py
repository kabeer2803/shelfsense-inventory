"""Generate one combined Word document: Report + Checklists + Reflection."""
from pathlib import Path
from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.shared import Pt

ROOT = Path(__file__).resolve().parent
OUT = ROOT / "SHELFENSE_COMPLETE_SUBMISSION.docx"


def add_table(doc, headers, rows):
    if not rows:
        return
    t = doc.add_table(rows=1 + len(rows), cols=len(headers))
    t.style = "Table Grid"
    for i, h in enumerate(headers):
        t.rows[0].cells[i].text = h
    for ri, row in enumerate(rows):
        for ci, val in enumerate(row):
            t.rows[ri + 1].cells[ci].text = str(val)


def p(doc, text, bold=False):
    para = doc.add_paragraph()
    run = para.add_run(text)
    run.bold = bold
    return para


def bullets(doc, items):
    for item in items:
        doc.add_paragraph(item, style="List Bullet")


def page_break(doc):
    doc.add_page_break()


def part1_report(doc):
    doc.add_heading("Part 1 — Testing & Security Report", level=0)

    p(doc, "Author: Abdul Kabeer  |  Date: July 19, 2026")
    p(doc, "Application: ShelfSense — AI-Powered Inventory Forecasting")
    p(doc, "Tech stack: React 19, Vite 8  |  Environment: Windows 11, localhost:5173")

    doc.add_heading("About This Report", level=1)
    p(
        doc,
        "This document describes the quality assurance and security hardening performed on ShelfSense "
        "after migrating it from a single-file Vercel/v0 artifact into a full local React project. "
        "The goal was to confirm every button and form works, deliberately break the app with invalid "
        "inputs and corrupted storage, fix all issues, and document security improvements."
    )
    p(
        doc,
        "ShelfSense is an inventory forecasting dashboard displaying KPIs, AI demand forecasts, stock alerts, "
        "reorder recommendations, and scenario simulation. Testing focused on UI behavior, state persistence, "
        "input validation, and client-side security. AI assistance (Cursor Agent) helped generate checklists, "
        "audit security, implement fixes, and record a demo video (videos/shelfsense-demo-walkthrough.mp4)."
    )

    doc.add_heading("Executive Summary", level=1)
    p(
        doc,
        "ShelfSense underwent 88 systematic test cases, a security audit, and 8 bug fixes. Twelve security "
        "enhancements were implemented including SHA-256 password hashing, input sanitization, localStorage "
        "validation, offline detection, and accessibility improvements. All features pass on desktop and mobile. "
        "npm run build completes without errors."
    )

    doc.add_heading("Purpose and Scope", level=1)
    add_table(doc, ["Area", "Description"], [
        ["Functional", "Every button, nav link, filter, scenario card, and form"],
        ["Validation", "Login/register with valid, empty, and malformed inputs"],
        ["Persistence", "Session, prefs, and orders survive refresh"],
        ["Resilience", "Corrupted localStorage and offline usage"],
        ["Responsive", "Desktop, tablet, and mobile layouts"],
        ["Accessibility", "Keyboard nav, ARIA, skip link, modal focus"],
    ])
    p(doc, "Out of scope: server-side auth, API testing, cross-browser matrix, load testing.")

    doc.add_heading("Features Tested — Summary", level=1)
    p(doc, "Authentication (11): Demo login, invalid login, registration, validation, session persistence.")
    p(doc, "Navigation (16): All 7 sidebar views, mobile menu, search, scenario badge.")
    p(doc, "Core views (38): Dashboard, Analytics, Inventory, Forecast, Alerts, Reorder, Scenarios.")
    p(doc, "Error handling (7): ErrorBoundary, toasts, loaders, offline banner.")
    p(doc, "Accessibility (8): Keyboard navigation, skip link, ARIA attributes.")

    doc.add_heading("Bugs Found and Fixed", level=1)
    add_table(doc, ["#", "Bug", "Severity", "Fix"], [
        ["1", "Plaintext passwords in localStorage", "High", "SHA-256 password hashing"],
        ["2", "Corrupted localStorage prefs", "Medium", "validatePrefs() safe defaults"],
        ["3", "Malformed session object", "Medium", "validateSession() clears bad data"],
        ["4", "Unlimited/special search input", "Low", "sanitizeText() + 100 char max"],
        ["5", "Silent Approve All when empty", "Low", "Info toast added"],
        ["6", "Invalid scenario fails silently", "Low", "Error toast added"],
        ["7", "Modal accessibility gaps", "Medium", "Focus + aria-labelledby"],
        ["8", "No offline indicator", "Low", "OfflineBanner component"],
    ])

    doc.add_heading("Security Vulnerabilities Resolved", level=1)
    add_table(doc, ["Vulnerability", "Risk", "Resolution"], [
        ["Plaintext passwords", "High", "SHA-256 hashing"],
        ["Unvalidated localStorage", "Medium", "Schema validation on load"],
        ["No input length limits", "Medium", "Max lengths enforced"],
        ["HTML in stored text", "Low", "Special chars stripped"],
        ["Oversized storage writes", "Low", "500 KB per-key limit"],
        ["API keys in codebase", "N/A", "None found"],
        ["SQL injection", "N/A", "No database"],
    ])

    doc.add_heading("Accessibility Features Added", level=1)
    add_table(doc, ["Feature", "Implementation"], [
        ["Skip to main content", "Keyboard-visible skip link"],
        ["Active page indicator", "aria-current on nav"],
        ["Dialog labeling", "aria-labelledby on modal"],
        ["Keyboard dismiss", "Escape closes modal"],
        ["Offline status", "aria-live polite banner"],
    ])

    doc.add_heading("Offline Behavior", level=1)
    p(
        doc,
        "After initial load, ShelfSense works without internet. An amber banner appears when offline; "
        "all cached data remains available. No external API calls are made."
    )

    doc.add_heading("Testing Methodology", level=1)
    bullets(doc, [
        "AI-generated 88-item checklist",
        "Manual and automated browser testing at localhost:5173",
        "Adversarial inputs: empty forms, wrong passwords, script tags, long strings",
        "Storage tampering via DevTools localStorage",
        "Build verification after each fix batch",
        "Playwright video recording of full walkthrough",
    ])

    doc.add_heading("Video Demonstration", level=1)
    p(doc, "File: videos/shelfsense-demo-walkthrough.mp4 (~51 seconds)")
    p(doc, "Shows: invalid login, demo login, all 7 views, filters, search, modal, scenarios, reorder, mobile menu, sign-out.")

    doc.add_heading("Production Recommendations", level=1)
    bullets(doc, [
        "Replace client-side auth with backend API + JWT/httpOnly cookies",
        "Add unit tests (Vitest) for forecast logic",
        "Add Playwright E2E tests in CI",
        "Deploy over HTTPS with CSP headers",
        "Move product data to secure API",
    ])


def part2_testing_checklist(doc):
    page_break(doc)
    doc.add_heading("Part 2 — Complete Testing Checklist", level=0)
    p(doc, "88 features tested — all passed. Items marked Fixed were bugs discovered and corrected during testing.")

    sections = [
        ("Authentication", ["#", "Feature", "Test", "Status"], [
            ["1", "Sign in (demo)", "admin@shelfsense.com / demo123", "Pass"],
            ["2", "Sign in (invalid)", "wrong@email.com / badpass", "Pass — error banner"],
            ["3", "Sign in (empty)", "Submit blanks", "Pass — validation errors"],
            ["4", "Register new user", "Valid credentials", "Pass"],
            ["5", "Duplicate email", "Existing email", "Pass — rejected"],
            ["6", "Password mismatch", "Different confirm", "Pass — error"],
            ["7", "Short password", "5 characters", "Pass — min 6 error"],
            ["8", "Invalid email", "not-an-email", "Pass — format error"],
            ["9", "Switch Login/Register", "Create one / Sign in", "Pass"],
            ["10", "Sign out", "Sidebar button", "Pass"],
            ["11", "Session persistence", "Refresh page", "Pass"],
        ]),
        ("Navigation (Sidebar)", ["#", "Button", "Expected", "Status"], [
            ["12", "Dashboard", "View loads", "Pass"],
            ["13", "Analytics", "Charts render", "Pass"],
            ["14", "Inventory", "Table + filters", "Pass"],
            ["15", "AI Forecast", "Forecast table", "Pass"],
            ["16", "Alerts", "Alert list + badge", "Pass"],
            ["17", "Reorder", "Recommendations", "Pass"],
            ["18", "Scenarios", "Scenario cards", "Pass"],
            ["19", "Hamburger (mobile)", "Sidebar toggle", "Pass"],
            ["20", "Overlay click", "Sidebar closes", "Pass"],
        ]),
        ("Topbar", ["#", "Feature", "Test", "Status"], [
            ["21", "Search", "Type cola", "Pass"],
            ["22", "No results", "zzzzzzz", "Pass — empty state"],
            ["23", "Special chars", "<script>", "Pass — sanitized (Fixed)"],
            ["24", "Long string", "200+ chars", "Pass — truncated (Fixed)"],
            ["25", "Scenario badge", "Shows scenario", "Pass"],
            ["26", "Avatar", "User initials", "Pass"],
            ["27", "Mobile search", "Toggle search", "Pass"],
        ]),
        ("Dashboard", ["#", "Feature", "Test", "Status"], [
            ["28", "KPI cards", "4 metrics", "Pass"],
            ["29", "AI Insight", "Banner text", "Pass"],
            ["30", "Sales chart", "6 months + forecast", "Pass"],
            ["31", "Priority alerts", "Up to 5 items", "Pass"],
            ["32", "View all", "Navigates to Alerts", "Pass"],
            ["33", "Top products", "6 rows", "Pass"],
            ["34", "Click row", "Opens modal", "Pass"],
        ]),
        ("Analytics", ["#", "Feature", "Test", "Status"], [
            ["35", "KPI cards", "4 metrics", "Pass"],
            ["36", "Donut chart", "Health distribution", "Pass"],
            ["37", "Accuracy gauge", "Percentage bar", "Pass"],
            ["38", "Category value", "Horizontal bars", "Pass"],
            ["39", "Category demand", "Horizontal bars", "Pass"],
        ]),
        ("Inventory", ["#", "Feature", "Test", "Status"], [
            ["40", "Filter: All", "All products", "Pass"],
            ["41", "Filter: Low/Critical", "Filtered list", "Pass"],
            ["42", "Filter: Overstocked", "Filtered list", "Pass"],
            ["43", "Filter: High Demand", "Filtered list", "Pass"],
            ["44", "Category chips", "Each category", "Pass"],
            ["45", "Combined filters", "Category + status + search", "Pass"],
            ["46", "Click row", "Opens modal", "Pass"],
        ]),
        ("AI Forecast", ["#", "Feature", "Test", "Status"], [
            ["47", "Forecast table", "20 products", "Pass"],
            ["48", "Sparklines", "Mini charts", "Pass"],
            ["49", "Confidence bars", "Color-coded", "Pass"],
            ["50", "Click row", "Opens modal", "Pass"],
        ]),
        ("Alerts", ["#", "Feature", "Test", "Status"], [
            ["51", "Alert KPIs", "Critical/Low/Healthy", "Pass"],
            ["52", "Full list", "All alerts", "Pass"],
            ["53", "Click alert", "Opens modal", "Pass"],
        ]),
        ("Reorder", ["#", "Feature", "Test", "Status"], [
            ["54", "Summary", "Count + cost", "Pass"],
            ["55", "Create PO", "Toast confirmation", "Pass"],
            ["56", "Approve All", "Bulk toast", "Pass"],
            ["57", "Approve All empty", "Info toast", "Pass (Fixed)"],
            ["58", "Disabled button", "When healthy", "Pass"],
        ]),
        ("Scenarios", ["#", "Feature", "Test", "Status"], [
            ["59", "Normal Period", "Forecasts update", "Pass"],
            ["60", "Holiday Spike", "Demand up", "Pass"],
            ["61", "Slow Period", "Demand down", "Pass"],
            ["62", "Stock Shortage", "Alerts rise", "Pass"],
            ["63", "Loading overlay", "During switch", "Pass"],
            ["64", "Impact cards", "vs normal", "Pass"],
            ["65", "Category bars", "Per category", "Pass"],
        ]),
        ("Product Modal", ["#", "Feature", "Test", "Status"], [
            ["66", "Open modal", "From table row", "Pass"],
            ["67", "Close button", "Modal closes", "Pass"],
            ["68", "Escape key", "Modal closes", "Pass"],
            ["69", "Backdrop click", "Modal closes", "Pass"],
            ["70", "Create PO", "Toast + close", "Pass"],
            ["71", "Disabled PO", "No reorder needed", "Pass"],
            ["72", "Focus trap", "Close focused", "Pass (Fixed)"],
            ["73", "aria-labelledby", "Screen reader", "Pass (Fixed)"],
        ]),
        ("Error Handling", ["#", "Test", "Expected", "Status"], [
            ["74", "Corrupted prefs", "Safe defaults", "Pass (Fixed)"],
            ["75", "Invalid session", "Show login", "Pass (Fixed)"],
            ["76", "ErrorBoundary", "Catch crashes", "Pass"],
            ["77", "View spinner", "On navigation", "Pass"],
            ["78", "Bootstrap loader", "On first load", "Pass"],
            ["79", "Toasts", "Success/error/info", "Pass"],
            ["80", "Offline mode", "Banner shown", "Pass (Fixed)"],
        ]),
        ("Responsive / Accessibility", ["#", "Test", "Status"], [
            ["81", "Desktop 1280px+", "Pass"],
            ["82", "Tablet 820px", "Pass"],
            ["83", "Mobile 560px", "Pass"],
            ["84", "Tab navigation", "Pass"],
            ["85", "Skip link", "Pass (Fixed)"],
            ["86", "aria-current", "Pass (Fixed)"],
            ["87", "Form labels", "Pass"],
            ["88", "role=alert", "Pass"],
        ]),
    ]

    for title, headers, rows in sections:
        doc.add_heading(title, level=2)
        add_table(doc, headers, rows)

    p(doc, "TOTAL: 88 features tested | 88 passed | 8 fixed during testing", bold=True)


def part3_security_checklist(doc):
    page_break(doc)
    doc.add_heading("Part 3 — Security Checklist", level=0)

    groups = [
        ("Authentication & Sessions", [
            "Session validation — malformed localStorage sessions rejected (validateSession)",
            "No password in session — only email, name, initials, role stored",
            "Password hashing — SHA-256 hash stored as passwordHash",
            "Demo account isolation — demo credentials not written to user storage",
            "Generic login errors — no user enumeration",
            "Auth loading states — buttons disabled during async auth",
        ]),
        ("Input Validation", [
            "Email format — regex + max 254 characters",
            "Password length — min 6, max 128 characters",
            "Name length — min 2, max 80; HTML chars stripped",
            "Search query — sanitized, max 100 characters",
            "Confirm password must match on register",
            "Duplicate email check on registration",
        ]),
        ("Data Storage", [
            "Prefixed keys — shelfsense_ prefix on all keys",
            "JSON parse safety — try/catch with fallbacks",
            "Size limit — refuses saves over 500 KB per key",
            "Prefs validation — invalid view/scenario reset to defaults",
            "Orders validation — array shape checked, max 500 entries",
            "Users validation — email + passwordHash + name required",
        ]),
        ("Application Security", [
            "No API keys in codebase — confirmed",
            "No SQL — client-only app",
            "XSS mitigation — React escaping + sanitizeText",
            "No eval or innerHTML",
            "ErrorBoundary prevents white-screen crashes",
            "safeRun wrapper with user-facing toasts",
        ]),
        ("Error Handling Coverage", [
            "Login/register failures show banner",
            "Product not found shows error toast",
            "Invalid navigation view shows error toast",
            "Invalid scenario shows error toast",
            "Storage write failure shows message",
            "Bootstrap failure shows retry option",
            "Component crash shows ErrorBoundary reload",
            "Offline shows status banner",
        ]),
        ("Accessibility", [
            "Skip-to-content link for keyboard users",
            "aria-current on active nav item",
            "aria-labelledby on product modal",
            "aria-label on icon-only buttons",
            "role=alert on form error banners",
            "Escape key closes modal",
            "Focus on close button when modal opens",
            "Body scroll locked while modal open",
        ]),
        ("Known Demo Limitations", [
            "NOT production auth — no server-side verification",
            "Client-side hashes readable via DevTools",
            "No rate limiting on login attempts",
            "No CSRF protection (no server forms)",
        ]),
    ]

    for title, items in groups:
        doc.add_heading(title, level=2)
        for item in items:
            checked = "☑" if "NOT" not in item and "No rate" not in item and "No CSRF" not in item and "readable via" not in item else "☐"
            if title == "Known Demo Limitations":
                checked = "☐"
            else:
                checked = "☑"
            doc.add_paragraph(f"{checked}  {item}")


def part4_reflection(doc):
    page_break(doc)
    doc.add_heading("Part 4 — Reflection (300 words)", level=0)
    p(doc, "Abdul Kabeer | ShelfSense Inventory Forecasting")

    paragraphs = [
        "The most critical bug I found during testing was plaintext password storage in localStorage. "
        "When I registered a new user and inspected browser DevTools, the password was saved as readable text "
        "alongside the email. This is unacceptable even for a demo app because it teaches bad security habits "
        "and exposes credentials to anyone with physical access to the machine. With AI assistance, I implemented "
        "SHA-256 password hashing using the Web Crypto API so registered accounts now store only a passwordHash. "
        "The fix required making authentication async and updating both AuthContext and users.js, but the build still "
        "passes and existing demo login continues to work.",
        "The most important security issue resolved was unvalidated data loaded from localStorage. A user (or attacker "
        "with DevTools) could inject malformed JSON into shelfsense_prefs and set currentView to an invalid value, "
        "potentially causing blank screens or crashes. I added validatePrefs(), validateSession(), and validateOrders() "
        "in a new security.js module so every persisted object is checked before use. Combined with input sanitization "
        "and length limits on search and form fields, the app now fails gracefully instead of crashing.",
        "AI helped enormously with testing and security. I asked it to list every testable feature, which produced an "
        "88-item checklist I worked through systematically. For each bug, I described the broken behavior and expected "
        "outcome, and the AI patched the code immediately — for example adding an offline banner, focus management in "
        "the product modal, and error toasts when Approve All had nothing to approve. The security audit prompt led to "
        "a structured review covering secrets exposure, injection risks, and storage safety.",
        "The most challenging part of this assignment was distinguishing demo-appropriate security from production-grade "
        "security. The app will never be truly secure without a backend, but I still needed meaningful improvements "
        "that demonstrate real security thinking. Balancing that with the assignment time limit — and producing "
        "documentation, checklists, and a video on top of fixes — required prioritizing high-impact issues (password "
        "hashing, storage validation, accessibility) over nice-to-haves like rate limiting. Overall, the process showed "
        "me that AI accelerates testing and remediation, but human judgment is still needed to decide what secure "
        "enough means for a given context.",
    ]
    for text in paragraphs:
        p(doc, text)


def build():
    doc = Document()
    title = doc.add_heading("ShelfSense — Complete Submission Document", 0)
    title.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p(doc, "Testing & Security Report  •  Testing Checklist  •  Security Checklist  •  Reflection")
    p(doc, "Abdul Kabeer  |  July 19, 2026")
    page_break(doc)

    part1_report(doc)
    part2_testing_checklist(doc)
    part3_security_checklist(doc)
    part4_reflection(doc)

    doc.save(OUT)
    print(f"Created: {OUT}")


if __name__ == "__main__":
    build()
