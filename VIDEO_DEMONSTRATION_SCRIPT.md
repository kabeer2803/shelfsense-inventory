# Video Demonstration Script (3–5 minutes)

Record your screen at **http://localhost:5173** using Xbox Game Bar (Win+G) or OBS.

---

## Intro (0:00 – 0:20)

> "Hi, I'm Abdul Kabeer. This is ShelfSense — an AI-powered inventory forecasting dashboard I built in React. I'll walk through every feature, test forms with valid and invalid inputs, show error handling, and demonstrate accessibility."

---

## 1. Authentication (0:20 – 1:10)

1. Show login page — point out demo credentials
2. **Invalid login:** Enter `wrong@test.com` / `bad` → show validation + error banner
3. **Valid login:** Sign in with `admin@shelfsense.com` / `demo123`
4. Sign out → click **Create one**
5. **Register validation:** Submit empty form → show field errors
6. **Register valid:** Create account with your name → auto-login
7. Sign out and sign back in with new account

---

## 2. Dashboard & Navigation (1:10 – 1:50)

1. Dashboard — KPIs, AI insight, chart, alerts, table
2. Click **View all →** → Alerts page
3. Click through **every sidebar button:** Analytics → Inventory → Forecast → Alerts → Reorder → Scenarios
4. Click a **product row** → modal opens
5. Press **Escape** → modal closes

---

## 3. Inventory Filters & Search (1:50 – 2:20)

1. Go to **Inventory**
2. Click filter chips: Low/Critical, Overstocked, High Demand
3. Click a **category chip** (e.g., Beverages)
4. In search bar, type `cola` → filtered results
5. Type `zzzzz` → "No products match" empty state
6. Type `<script>test</script>` → show app doesn't crash (sanitized)

---

## 4. Scenarios & Reorder (2:20 – 2:50)

1. Go to **Scenarios**
2. Click **Holiday Spike** → loading overlay → updated KPIs
3. Go to **Reorder** → click **Create PO** on one item → toast
4. Click **Approve All** → success toast
5. Switch to **Slow Period** scenario → go Reorder → click **Approve All** when healthy → info toast

---

## 5. Error Handling & Offline (2:50 – 3:30)

1. Show a **toast notification** (any action)
2. Open DevTools → Application → Local Storage → show `shelfsense_` keys (no plaintext passwords for registered users)
3. **Offline test:** DevTools → Network → Offline checkbox → refresh → show offline banner; app still works
4. Turn offline off → banner disappears

---

## 6. Accessibility & Mobile (3:30 – 4:20)

1. Press **Tab** repeatedly — show focus moving through sidebar, search, buttons
2. Tab to top — show **Skip to main content** link appear on focus
3. Resize browser to **mobile width** (375px) or use DevTools device mode
4. Click **☰ hamburger** → sidebar opens
5. Click **🔍** → search appears
6. Open product modal → show close button has focus

---

## Outro (4:20 – 4:40)

> "That covers all features, form validation, error handling, security improvements, and accessibility. Thanks for watching."

---

**Tips:**
- Keep cursor movements slow and deliberate
- Zoom browser to 100–110% for readability
- Total target: **3–5 minutes**
