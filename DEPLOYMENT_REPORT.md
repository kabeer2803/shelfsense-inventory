# Deployment Report — ShelfSense on AWS App Runner

**Author:** Abdul Kabeer  
**App:** ShelfSense — AI-Powered Inventory Forecasting  
**Stack:** React 19, Vite 8, static production server (`serve`)

---

## Live application URL

| Item | Value |
|------|--------|
| **App Runner URL** | _Add after deploy:_ `https://________.us-east-1.awsapprunner.com` |
| **GitHub repository** | _Add:_ `https://github.com/________/shelfsense-inventory` |

---

## Deployment steps (summary)

1. **Prepared the app for production**
   - Build: `npm run build` → output in `dist/`
   - Production server: `npm run start:prod` (serves SPA on port 8080)
   - Local dev unchanged: `npm start` / `npm run dev` on port 5173
   - Added `apprunner.yaml` for AWS build/run commands
   - Added `serve` dependency for production hosting

2. **Source control**
   - Initialized Git repository
   - Committed application source and deployment config
   - Pushed to GitHub (see `AWS_APP_RUNNER_SETUP.md`)

3. **AWS App Runner**
   - Connected GitHub via App Runner **Connections** (one-time OAuth)
   - Created service from repository, branch `main`
   - Enabled automatic deployments on push
   - Used configuration file `apprunner.yaml` (Node.js 22, port 8080)

4. **Verification**
   - Confirmed service status **Running** in AWS Console
   - Tested login, navigation, and Insights on the public URL
   - Shared URL for cross-device testing

---

## Screenshots (attach to submission)

1. Browser — ShelfSense loaded on App Runner URL (Dashboard)
2. AWS Console — App Runner service details, status **Running**
3. GitHub — repository file view showing `apprunner.yaml` and `src/`

---

## Challenges and how they were resolved

| Challenge | Resolution |
|-----------|------------|
| Vite apps need a static file server in production, not `vite` dev server | Added `serve` and `start:prod`; App Runner uses `apprunner.yaml` run command |
| App Runner API returned `SubscriptionRequiredException` | Open App Runner once in AWS Console to activate the service for the account |
| GitHub CLI not installed locally | Documented manual `git push` and optional `gh` install |
| Large demo videos | Excluded from Git via `.gitignore`; app deploys without them |

---

## AI IDE assistance

- Validated `package.json`, dependencies, `npm run build`, and `npm start`
- Added Vercel/Netlify config and App Runner-specific production scripts
- Generated `apprunner.yaml` and step-by-step AWS/GitHub guide
- Tested production build locally on port 8080 (HTTP 200)

---

## Free tier note

AWS App Runner includes generous request allowances for student projects; monitor **Billing** → **Cost Explorer** and set a billing alarm if desired.
