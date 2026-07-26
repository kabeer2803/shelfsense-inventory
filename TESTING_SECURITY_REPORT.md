# ShelfSense — Testing & Security Report

**Author:** Abdul Kabeer  
**Date:** July 19, 2026  
**Application:** ShelfSense — AI-Powered Inventory Forecasting  
**Tech stack:** React 19, Vite 8, client-side demo with localStorage persistence  
**Test environment:** Windows 11, Chromium (Playwright), localhost:5173

---

## About This Report

This document describes the **quality assurance and security hardening** performed on ShelfSense after migrating it from a single-file Vercel/v0 artifact into a full local React project. The goal of this testing phase was not only to confirm that every button and form works, but also to deliberately try to break the application — using empty inputs, invalid data, corrupted browser storage, and offline conditions — and then fix whatever failed.

ShelfSense is an inventory forecasting dashboard for a fictional retail store. It displays KPIs, AI-generated demand forecasts, stock alerts, reorder recommendations, and a scenario simulation engine (Normal, Holiday, Slow, Shortage). Because the app runs entirely in the browser with simulated data, testing focused on **UI behavior**, **state persistence**, **input validation**, and **client-side security** rather than API or database testing.

Testing was assisted by **Cursor IDE with AI Agent (Composer)**, which helped generate the 88-item checklist, perform a security audit, implement fixes, and automate a full walkthrough video. A recorded demonstration is included at `videos/shelfsense-demo-walkthrough.webm` (see Section 8).

---

## Executive Summary

ShelfSense underwent **systematic feature testing (88 test cases)**, a **security audit**, and **targeted code fixes**. During testing, **8 bugs/issues were discovered and resolved**. **12 security enhancements** were implemented, including SHA-256 password hashing, input sanitization, localStorage validation, offline detection, and accessibility improvements. All core features pass on desktop and mobile viewports. The production build (`npm run build`) completes without errors after all changes.

**Overall result:** The application is stable, user-friendly, and significantly more secure than the original single-file artifact — while remaining appropriate to label as a **demo/prototype** until a real backend is added.

---

## 1. Purpose and Scope of Testing

### What we tested

| Area | Description |
|------|-------------|
| **Functional** | Every clickable button, navigation link, filter chip, scenario card, and form submit action |
| **Validation** | Login and registration with valid, empty, and malformed inputs |
| **Persistence** | Session, user preferences, and purchase orders surviving page refresh |
| **Resilience** | Corrupted localStorage, missing data, and offline usage |
| **Responsive** | Layout at desktop (1280px), tablet (820px), and mobile (375px) widths |
| **Accessibility** | Keyboard navigation, ARIA labels, skip link, modal focus |

### What we did not test (out of scope)

- Server-side authentication (app has no backend)
- Real network API latency or failure recovery
- Cross-browser matrix beyond Chromium/Chrome
- Load testing with thousands of concurrent users

---

## 2. Features Tested — Detailed Explanation

### Authentication (11 tests)

The login and registration flow is the gateway to the entire application. We tested the demo account (`admin@shelfsense.com` / `demo123`), invalid credentials, empty submissions, and full registration with name, email, password, and confirm-password fields. We verified that switching between "Sign in" and "Create account" clears previous error messages, that duplicate emails are rejected, and that a successful login persists across browser refresh via `localStorage`.

**Why this matters:** Without reliable auth, users could not access the dashboard, and insecure credential storage could expose passwords on shared computers.

### Navigation & Layout (16 tests)

All seven sidebar destinations were clicked in sequence: Dashboard, Analytics, Inventory, AI Forecast, Alerts, Reorder, and Scenarios. The alert badge count (e.g., "8") updates based on low/critical stock. On mobile widths, the hamburger menu opens and closes the sidebar; clicking the dark overlay also dismisses it. The topbar search field filters products globally, and the scenario badge reflects the active simulation mode.

**Why this matters:** Navigation is the skeleton of the UX — a broken route or stuck sidebar makes the entire app unusable.

### Dashboard, Analytics, Inventory, Forecast, Alerts, Reorder, Scenarios (38 tests)

Each view was opened and inspected for rendered content:

- **Dashboard** — KPI cards, AI insight banner, sales bar chart, priority alerts, top-products table
- **Analytics** — Donut chart, accuracy gauge, category value/demand charts
- **Inventory** — Status filters (All, Low, Overstocked, High Demand), category chips, searchable table
- **AI Forecast** — Per-product forecast table with sparklines and confidence bars
- **Alerts** — Critical/low/healthy KPIs and full alert list
- **Reorder** — Purchase order recommendations with Create PO and Approve All
- **Scenarios** — Four scenario cards with loading overlay and impact comparison

Product rows and alert items open a **detail modal** showing 6-month sales, forecast stats, and a Create PO button. The modal closes via ✕, Escape key, or backdrop click.

### Error Handling & Resilience (7 tests)

We simulated failure conditions: invalid data in localStorage, malformed session objects, and offline mode (DevTools → Network → Offline). The app shows toasts for errors, an ErrorBoundary for render crashes, loading spinners during bootstrap and view transitions, and an offline banner when `navigator.onLine` is false.

### Responsive & Accessibility (8 tests)

CSS breakpoints were verified at 1050px, 820px, and 560px. Keyboard Tab navigation moves focus through interactive elements. A "Skip to main content" link appears on focus for screen-reader users. Active sidebar items use `aria-current="page"`.

**Full checklist:** See `TESTING_CHECKLIST.md` — **88 items, all passed**.

---

## 3. Bugs Found and Fixed

During testing we intentionally tried to break the app. The following issues were found and corrected in code:

| # | Bug | Severity | What happened | Fix applied |
|---|-----|----------|---------------|-------------|
| 1 | Plaintext passwords in localStorage | **High** | Registered user passwords visible in DevTools | SHA-256 hash stored as `passwordHash` |
| 2 | Corrupted localStorage prefs | **Medium** | Invalid `currentView` could blank the screen | `validatePrefs()` resets to safe defaults |
| 3 | Malformed session object | **Medium** | Junk JSON could appear "logged in" | `validateSession()` clears invalid sessions |
| 4 | Unlimited search input | **Low** | Very long or `<script>` strings accepted | `sanitizeText()` + 100-character max |
| 5 | Silent Approve All | **Low** | No feedback when nothing to reorder | Info toast: "Nothing to approve" |
| 6 | Silent invalid scenario | **Low** | Bad scenario key did nothing | Error toast displayed |
| 7 | Modal accessibility gaps | **Medium** | No focus trap or dialog label | Focus on close btn; `aria-labelledby` |
| 8 | No offline indicator | **Low** | Users confused when offline | Amber `OfflineBanner` component |

Each fix was verified by re-running the affected test case and confirming `npm run build` still succeeds.

---

## 4. Security Vulnerabilities Identified and Resolved

A complete security audit was performed covering secrets exposure, injection risks, and insecure data handling:

| Vulnerability | Risk | Explanation | Resolution |
|---------------|------|-------------|------------|
| Plaintext passwords in storage | High (demo) | Anyone with DevTools could read passwords | SHA-256 hashing for new registrations |
| Unvalidated localStorage JSON | Medium | Tampered prefs could crash the app | Schema validation on load |
| No input length limits | Medium | DoS via huge strings in forms/search | Max lengths enforced |
| HTML in stored text | Low | Potential XSS if rendering changed | Characters `<>"'` stripped |
| Oversized storage writes | Low | Could exceed browser quota silently | 500 KB per-key limit |
| Weak session restore | Medium | Partial session objects accepted | Email + name validation required |
| API keys in source | N/A | Checked entire codebase | None found |
| SQL injection | N/A | No database | Not applicable |

**Demo limitations (documented):** Client-side auth is not production-safe. A real deployment would need HTTPS, server-side sessions, rate limiting, and httpOnly cookies. See `SECURITY_CHECKLIST.md`.

---

## 5. Accessibility Features Added

Accessibility ensures the app is usable by keyboard-only users and assistive technologies:

| Feature | Why it was added | Implementation |
|---------|------------------|----------------|
| Skip to main content | Keyboard users skip repetitive nav | Focus-visible skip link |
| Active page indicator | Screen readers know current page | `aria-current="page"` |
| Dialog labeling | Modal purpose announced | `aria-labelledby` on product modal |
| Icon button labels | Hamburger/close/search identifiable | `aria-label` attributes |
| Error announcements | Form errors read aloud | `role="alert"` on banners |
| Escape to close | Standard modal convention | Keydown listener |
| Focus on open | Keyboard users know where they are | Auto-focus close button |
| Offline announcement | Status change communicated | `aria-live="polite"` banner |

---

## 6. Offline Behavior

ShelfSense is a **client-side demo** — after the first load, it does not require internet. When the browser reports offline:

1. An amber banner appears at the top
2. All inventory data from memory/localStorage remains available
3. Navigation, search, filters, and scenarios continue to work
4. No external API calls fail because none are made

This was tested using browser DevTools offline mode and verified in the automated demo video.

---

## 7. Testing Methodology

Our testing followed a structured five-step process:

1. **AI-generated checklist** — Prompt: *"List every feature and button that needs testing"* → 88-item checklist
2. **Manual + automated browser testing** — Every item clicked at localhost:5173
3. **Adversarial inputs** — Empty forms, wrong passwords, `<script>` tags, 200+ character strings
4. **Storage tampering** — Invalid JSON injected into localStorage keys
5. **Build verification** — `npm run build` after every fix batch

When a bug was found, we used the prompt: *"This feature is broken: [problem]. Expected: [behavior]. Please fix."* — and re-tested immediately.

---

## 8. Video Demonstration

A **full walkthrough video** was recorded automatically using Playwright. It clicks through every major feature in order:

| Segment | Actions shown |
|---------|---------------|
| Login | Invalid attempt → valid demo login |
| Navigation | All 7 sidebar views |
| Dashboard | View all alerts link, product modal |
| Inventory | Filters, category chips, search |
| Scenarios | Holiday Spike switch with loader |
| Reorder | Create PO, Approve All |
| Logout | Sign out returns to login |

**Video files:**
- `videos/shelfsense-demo-walkthrough.mp4` — **MP4 for submission** (~51 seconds)
- `videos/shelfsense-demo-walkthrough.webm` — WebM source

**To regenerate:** `npm run record-demo` (dev server must be running on port 5173)

---

## 9. Reflection Summary

The most critical bug was **plaintext password storage** — fixed with SHA-256 hashing. The most important security improvement was **validating all localStorage data** before use. AI accelerated testing by generating checklists, auditing code, and patching bugs in minutes. The hardest part was knowing which security measures matter for a demo vs. production app.

Full 300-word reflection: see `REFLECTION.md`.

---

## 10. Recommendations for Production

1. Replace client-side auth with a backend API + JWT or session cookies  
2. Add unit tests (Vitest) for `forecast.js` and validators  
3. Add Playwright E2E tests in CI  
4. Deploy over HTTPS with Content-Security-Policy headers  
5. Move product data to a secure REST or GraphQL API  

---

## Appendix A: Files Modified During Testing

| File | Change |
|------|--------|
| `src/lib/security.js` | **New** — hashing, sanitization, validation |
| `src/lib/users.js` | Async auth with password hashes |
| `src/lib/storage.js` | Save size limits |
| `src/context/AuthContext.jsx` | Session validation |
| `src/context/AppContext.jsx` | Prefs/orders validation, toasts |
| `src/components/ui/ProductModal.jsx` | Accessibility improvements |
| `src/components/ui/OfflineBanner.jsx` | **New** — offline indicator |
| `src/hooks/useOnlineStatus.js` | **New** — online/offline hook |
| `src/App.jsx` | Skip link, offline banner |
| `scripts/record-demo-video.mjs` | **New** — automated demo recorder |

## Appendix B: Related Documents

- `TESTING_CHECKLIST.md` — All 88 test cases  
- `SECURITY_CHECKLIST.md` — Security ✓ list  
- `REFLECTION.md` — 300-word reflection  
- `VIDEO_DEMONSTRATION_SCRIPT.md` — Manual recording script  
