# ShelfSense — Security Checklist

## Authentication & Sessions

- [x] **Session validation** — Malformed `localStorage` session objects are rejected and cleared (`validateSession`)
- [x] **No password in session** — Only email, name, initials, role stored in active session
- [x] **Password hashing** — New registrations store SHA-256 hash, not plaintext (`passwordHash`)
- [x] **Demo account isolation** — Demo credentials in code only; not written to user storage on login
- [x] **Login error messages** — Generic "Invalid email or password" (no user enumeration)
- [x] **Auth loading states** — Buttons disabled during async auth to prevent double-submit

## Input Validation

- [x] **Email format** — Regex + max 254 characters
- [x] **Password length** — Min 6, max 128 characters
- [x] **Name length** — Min 2, max 80 characters; HTML special chars stripped
- [x] **Search query** — Sanitized and capped at 100 characters
- [x] **Confirm password** — Must match password on register
- [x] **Duplicate email check** — On registration

## Data Storage

- [x] **Prefixed keys** — All keys use `shelfsense_` prefix to avoid collisions
- [x] **JSON parse safety** — try/catch on all reads; fallback to defaults
- [x] **Size limit** — Refuses saves > 500 KB per key
- [x] **Prefs validation** — Invalid view/scenario/filter values reset to safe defaults
- [x] **Orders validation** — Array shape validated; max 500 entries
- [x] **Users validation** — Only records with email + passwordHash + name loaded

## Application Security

- [x] **No API keys in codebase** — Confirmed: no secrets, tokens, or `.env` files committed
- [x] **No SQL** — Client-only app; no SQL injection surface
- [x] **XSS mitigation** — React auto-escapes output; user text sanitized before storage
- [x] **No eval / innerHTML** — No dynamic code execution in React app
- [x] **ErrorBoundary** — Prevents full-app white screen on component crash
- [x] **safeRun wrapper** — Operations wrapped in try/catch with user-facing toasts

## Error Handling Coverage

- [x] Login / register failures → banner message
- [x] Product not found → error toast
- [x] Invalid navigation view → error toast
- [x] Invalid scenario → error toast
- [x] Storage write failure → error message
- [x] Bootstrap failure → view error + retry
- [x] Component crash → ErrorBoundary reload option
- [x] Offline → status banner (app uses cached data)

## Accessibility (Security-adjacent UX)

- [x] Skip-to-content link for keyboard users
- [x] `aria-current="page"` on active nav item
- [x] `aria-labelledby` on product modal dialog
- [x] `aria-label` on icon-only buttons (close, hamburger, search)
- [x] `role="alert"` on form error banners
- [x] Escape key closes modal
- [x] Focus moves to close button when modal opens
- [x] Body scroll locked while modal open

## Known Demo Limitations (Documented)

- [ ] **Not production auth** — No server-side verification, HTTPS-only cookies, or JWT
- [ ] **Client-side passwords** — Hashed in localStorage but readable via DevTools
- [ ] **No rate limiting** — Login attempts not throttled
- [ ] **No CSRF protection** — Not applicable (no server forms)

> Replace demo auth with a backend API before any real deployment.
