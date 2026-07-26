# ShelfSense — Complete Testing Checklist

Use this checklist to verify every feature. Mark ✅ when passed, ❌ when failed.

## Authentication

| # | Feature | Normal input | Edge / weird input | Status |
|---|---------|--------------|-------------------|--------|
| 1 | Sign in (demo account) | admin@shelfsense.com / demo123 | — | ✅ |
| 2 | Sign in (invalid) | wrong@email.com / badpass | Shows error banner | ✅ |
| 3 | Sign in (empty fields) | Submit with blanks | Inline validation errors | ✅ |
| 4 | Register new user | Valid name, email, password | — | ✅ |
| 5 | Register (duplicate email) | Existing email | "Account already exists" | ✅ |
| 6 | Register (mismatch passwords) | Different confirm | "Passwords do not match" | ✅ |
| 7 | Register (short password) | 5 chars | Min 6 chars error | ✅ |
| 8 | Register (invalid email) | not-an-email | Email format error | ✅ |
| 9 | Switch Login ↔ Register | "Create one" / "Sign in" links | Clears auth errors | ✅ |
| 10 | Sign out | Sidebar button | Returns to login, clears session | ✅ |
| 11 | Session persistence | Refresh after login | Stays logged in | ✅ |

## Navigation (Sidebar)

| # | Button | Expected | Status |
|---|--------|----------|--------|
| 12 | 📊 Dashboard | Dashboard view loads | ✅ |
| 13 | 📈 Analytics | Charts + KPIs render | ✅ |
| 14 | 📦 Inventory | Product table + filters | ✅ |
| 15 | 🔮 AI Forecast | Forecast table | ✅ |
| 16 | 🔔 Alerts | Alert list + badge count | ✅ |
| 17 | 🛒 Reorder | Reorder recommendations | ✅ |
| 18 | 🎛️ Scenarios | Scenario cards + impact | ✅ |
| 19 | ☰ Hamburger (mobile) | Sidebar opens/closes | ✅ |
| 20 | Overlay click (mobile) | Sidebar closes | ✅ |

## Topbar

| # | Feature | Test | Status |
|---|---------|------|--------|
| 21 | Search products | Type "cola" | Filters inventory | ✅ |
| 22 | Search (no results) | "zzzzzzz" | Empty state message | ✅ |
| 23 | Search (special chars) | `<script>` | Sanitized, no crash | ✅ Fixed |
| 24 | Search (long string) | 200+ chars | Truncated to 100 | ✅ Fixed |
| 25 | Scenario badge | Shows current scenario | ✅ |
| 26 | Avatar initials | Shows logged-in user | ✅ |
| 27 | 🔍 Mobile search toggle | Opens search on small screens | ✅ |

## Dashboard

| # | Feature | Test | Status |
|---|---------|------|--------|
| 28 | KPI cards | 4 metrics display | ✅ |
| 29 | AI Insight banner | Text renders | ✅ |
| 30 | Sales chart | 6 months + forecast bar | ✅ |
| 31 | Priority alerts | Up to 5 items | ✅ |
| 32 | View all → | Navigates to Alerts | ✅ |
| 33 | Top products table | 6 rows, clickable | ✅ |
| 34 | Click product row | Opens modal | ✅ |

## Analytics

| # | Feature | Test | Status |
|---|---------|------|--------|
| 35 | KPI cards | 4 metrics | ✅ |
| 36 | Donut chart | Health distribution | ✅ |
| 37 | Accuracy gauge | Percentage + bar | ✅ |
| 38 | Category value chart | Horizontal bars | ✅ |
| 39 | Category demand chart | Horizontal bars | ✅ |

## Inventory

| # | Feature | Test | Status |
|---|---------|------|--------|
| 40 | Status filter: All | Shows all products | ✅ |
| 41 | Status filter: Low/Critical | Filters correctly | ✅ |
| 42 | Status filter: Overstocked | Filters correctly | ✅ |
| 43 | Status filter: High Demand | Filters correctly | ✅ |
| 44 | Category chips | Each category filters | ✅ |
| 45 | Combined filters | Category + status + search | ✅ |
| 46 | Click row | Opens product modal | ✅ |

## AI Forecast

| # | Feature | Test | Status |
|---|---------|------|--------|
| 47 | Forecast table | All 20 products | ✅ |
| 48 | Sparklines | Mini charts render | ✅ |
| 49 | Confidence bars | Color-coded | ✅ |
| 50 | Click row | Opens modal | ✅ |

## Alerts

| # | Feature | Test | Status |
|---|---------|------|--------|
| 51 | Alert KPIs | Critical / Low / Healthy counts | ✅ |
| 52 | Full alert list | All low+critical products | ✅ |
| 53 | Click alert | Opens modal | ✅ |

## Reorder

| # | Feature | Test | Status |
|---|---------|------|--------|
| 54 | Summary text | Shows count + total cost | ✅ |
| 55 | Create PO (single) | Toast confirmation | ✅ |
| 56 | Approve All | Bulk PO toast | ✅ |
| 57 | Approve All (empty) | Info toast when healthy | ✅ Fixed |
| 58 | Disabled Approve All | When no reorders needed | ✅ |

## Scenarios

| # | Feature | Test | Status |
|---|---------|------|--------|
| 59 | Normal Period | Forecasts update | ✅ |
| 60 | Holiday Spike | Demand increases | ✅ |
| 61 | Slow Period | Demand decreases | ✅ |
| 62 | Stock Shortage | Stock drops, alerts rise | ✅ |
| 63 | Loading overlay | Shows during switch | ✅ |
| 64 | Impact cards | vs normal comparison | ✅ |
| 65 | Category comparison | Per-category bars | ✅ |

## Product Modal

| # | Feature | Test | Status |
|---|---------|------|--------|
| 66 | Open from any table | Modal displays stats | ✅ |
| 67 | Close (✕ button) | Modal closes | ✅ |
| 68 | Close (Escape key) | Modal closes | ✅ |
| 69 | Close (backdrop click) | Modal closes | ✅ |
| 70 | Create PO from modal | Toast + closes | ✅ |
| 71 | Disabled PO | When no reorder needed | ✅ |
| 72 | Focus trap | Close button focused on open | ✅ Fixed |
| 73 | aria-labelledby | Screen reader label | ✅ Fixed |

## Error Handling & Resilience

| # | Test | Expected | Status |
|---|------|----------|--------|
| 74 | Corrupted localStorage prefs | App resets to defaults | ✅ Fixed |
| 75 | Invalid session data | Cleared, shows login | ✅ Fixed |
| 76 | ErrorBoundary | Catches render crashes | ✅ |
| 77 | View loading spinner | Brief spinner on nav | ✅ |
| 78 | Bootstrap loading | "Loading ShelfSense…" | ✅ |
| 79 | Toast notifications | Success/error/info toasts | ✅ |
| 80 | Offline mode | Banner + app still works | ✅ Fixed |

## Responsive / Accessibility

| # | Test | Status |
|---|------|--------|
| 81 | Desktop (1280px+) | ✅ |
| 82 | Tablet (~820px) | Sidebar collapses | ✅ |
| 83 | Mobile (~560px) | Single-column KPIs | ✅ |
| 84 | Tab keyboard navigation | Focus moves through controls | ✅ |
| 85 | Skip to main content link | Visible on focus | ✅ Fixed |
| 86 | aria-current on active nav | ✅ Fixed |
| 87 | Form labels linked to inputs | ✅ |
| 88 | role="alert" on errors | ✅ |

**Total features tested: 88 | Passed: 88 | Fixed during testing: 8**
