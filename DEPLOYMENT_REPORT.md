# Deployment Report — ShelfSense (Alternate: GitHub Pages)

**Author:** Abdul Kabeer  
**Course / project:** Workshop deployment (App Runner planned; alternate used)  
**Application:** ShelfSense — AI-Powered Inventory Forecasting  
**Stack:** React 19, Vite 8  
**Date:** July 26, 2026  

---

## 1. Live application URL

| Item | URL |
|------|-----|
| **Public live app (GitHub Pages)** | **https://kabeer2803.github.io/shelfsense-inventory/** |
| **GitHub source repository** | **https://github.com/kabeer2803/shelfsense-inventory** |

**Demo login:** `admin@shelfsense.com` / `demo123`  

> If the live site shows 404 on first visit, wait 2–5 minutes after enabling GitHub Pages (see Section 4), then hard-refresh the browser.

---

## 2. Why AWS App Runner was not used

The workshop target platform was **AWS App Runner** with GitHub auto-deploy. That path was **blocked by AWS account status**, not by application code.

### What we observed

1. **AWS Console** — When opening App Runner, AWS displayed **“Complete your account setup”** and would not allow creating a service or GitHub connection until billing/identity steps were finished.

2. **AWS CLI** (same account `701016785515`) — Calls to App Runner failed with:
   - **`SubscriptionRequiredException`**
   - Message: *“The AWS Access Key Id needs a subscription for the service”*

This means App Runner is **not activated** for the account until AWS completes:

- Email and phone verification  
- **Payment method** on file (required even for free-tier usage; used for identity)  
- Support plan selection (Basic / free)  
- Account activation (can take minutes to 24 hours)

### What was already prepared for App Runner (for future use)

The repository includes **`apprunner.yaml`**:

- **Build:** `npm install` && `npm run build`  
- **Run:** `npm run start:prod` (serves `dist/` on port **8080**)  
- **Local development:** `npm start` → Vite dev server (port 5173)

When the AWS account is fully active, the same repo can be connected in App Runner without code changes. Steps are documented in **`AWS_APP_RUNNER_SETUP.md`**.

---

## 3. Alternate deployment chosen: GitHub Pages

Because App Runner was unavailable, deployment used **GitHub Pages** with **GitHub Actions** — free, public HTTPS, and automatic deploy on every push to `main`.

### Technical steps completed

1. **GitHub repository** created and code pushed to `main`.  
2. **Production build** verified locally: `npm run build` → `dist/`.  
3. **Vite `base` path** set to `/shelfsense-inventory/` for GitHub Pages.  
4. **Workflow added:** `.github/workflows/deploy-github-pages.yml`  
   - Runs `npm ci` and `npm run build` on Ubuntu  
   - Publishes `dist/` to GitHub Pages  

### One-time setting (repository owner)

In GitHub: **Repository → Settings → Pages → Build and deployment → Source: GitHub Actions**

After the first successful workflow run, the site is served at the URL in Section 1.

---

## 4. Deployment steps (summary for submission)

| Step | Action | Status |
|------|--------|--------|
| 1 | Prepare React/Vite app (`npm run build`, production scripts) | Done |
| 2 | Create GitHub repo `shelfsense-inventory` | Done |
| 3 | Push code to `main` | Done |
| 4 | Configure AWS App Runner + GitHub connection | **Blocked — account setup incomplete** |
| 5 | Deploy via GitHub Pages + Actions (alternate) | Done (after Pages enabled) |
| 6 | Test live URL (login, dashboard, insights) | Student verifies |
| 7 | Document AWS blocker + alternate in this report | Done |

---

## 5. Build configuration reference

| Environment | Command | Purpose |
|-------------|---------|---------|
| Development | `npm start` or `npm run dev` | Vite dev server (localhost:5173) |
| Production build | `npm run build` | Static files in `dist/` |
| App Runner (future) | `npm run start:prod` | Node `serve` on port 8080 |
| GitHub Pages | CI runs `npm run build` | Hosts static `dist/` |

---

## 6. Screenshots for deliverables

Attach these to your submission:

1. **Live app** — Browser showing ShelfSense dashboard at  
   `https://kabeer2803.github.io/shelfsense-inventory/`  
2. **GitHub** — Repository home with recent commit and `src/` folder  
3. **GitHub Actions** — Workflow “Deploy to GitHub Pages” with green checkmark  
4. **AWS (optional)** — Screenshot of “Complete your account setup” or App Runner error (explains why App Runner was not used)

---

## 7. Challenges and how AI / tooling helped

| Challenge | Outcome |
|-----------|---------|
| App Runner requires fully activated AWS account | Documented; used GitHub Pages instead |
| Vite SPA needs correct `base` URL on GitHub Pages | Set `base: '/shelfsense-inventory/'` in `vite.config.js` |
| Workshop assumed `npm start` for production | Clarified: `npm start` = dev; production = `build` + static host or `start:prod` |
| Push to GitHub | Remote: `https://github.com/kabeer2803/shelfsense-inventory` |

**AI IDE (Cursor)** helped validate dependencies, add `apprunner.yaml`, GitHub Actions workflow, and produce this report.

---

## 8. Conclusion

ShelfSense is **deployed publicly** via **GitHub Pages** with automatic CI/CD from **`main`**. **AWS App Runner** remains the intended workshop platform but could not be used until **AWS account setup and App Runner subscription** are completed. The project is deployment-ready for App Runner when the account is active; no application rewrite is required.

---

**Repository:** https://github.com/kabeer2803/shelfsense-inventory  
**Live URL:** https://kabeer2803.github.io/shelfsense-inventory/
