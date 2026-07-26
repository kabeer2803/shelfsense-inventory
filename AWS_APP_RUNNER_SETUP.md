# AWS App Runner deployment — ShelfSense

## App configuration (done in this repo)

| Setting | Value |
|--------|--------|
| **Build** | `npm install && npm run build` (via `apprunner.yaml`) |
| **Production start** | `npm run start:prod` → serves `dist/` on port **8080** |
| **Local development** | `npm start` or `npm run dev` → Vite on port **5173** |
| **Config file** | `apprunner.yaml` at repo root |

Test production locally:

```powershell
npm install
npm run build
npm run start:prod
# Open http://localhost:8080
```

---

## Blocker found on this machine

AWS CLI returns **SubscriptionRequiredException** for App Runner:

> The AWS Access Key Id needs a subscription for the service

**Fix (one-time, ~2 minutes):**

1. Sign in to [AWS Console](https://console.aws.amazon.com/)
2. Search **App Runner** → open the service (this activates it for the account)
3. Complete any account verification / billing prompt (free tier still applies; card may be required for identity)
4. Retry deployment below

---

## Step 1 — Push code to GitHub

`gh` CLI is not installed on this PC. Use the website or install [GitHub CLI](https://cli.github.com/).

### Option A — GitHub website

1. Create a new repository: `shelfsense-inventory` (public or private, **no** README if pushing existing code)
2. In your project folder:

```powershell
cd "C:\Users\ABDUL KABEER\shelfsense-inventory"
git init
git branch -M main
git add .
git commit -m "Prepare ShelfSense for AWS App Runner deployment"
git remote add origin https://github.com/YOUR_USERNAME/shelfsense-inventory.git
git push -u origin main
```

### Option B — GitHub CLI (after install)

```powershell
gh auth login
gh repo create shelfsense-inventory --public --source=. --remote=origin --push
```

---

## Step 2 — Connect GitHub to AWS App Runner (one-time)

1. AWS Console → **App Runner** → **Connections**
2. **Add connection** → **GitHub** → authorize AWS Connector
3. Wait until status is **Available** — copy the **Connection ARN**

---

## Step 3 — Create the App Runner service

1. **Create service** → **Source: Repository**
2. **Repository** → select `shelfsense-inventory`, branch **main**
3. **Deployment settings** → **Automatic**
4. **Configure build** → **Use a configuration file** (`apprunner.yaml` in repo)
5. **Service settings**
   - Service name: `shelfsense-inventory`
   - CPU/Memory: **0.25 vCPU, 0.5 GB** (lowest cost / student-friendly)
   - Port: **8080** (must match `apprunner.yaml`)
6. **Create & deploy** — wait 5–10 minutes

Your URL will look like: `https://xxxxxxxx.us-east-1.awsapprunner.com`

---

## Step 4 — Verify

- Open the App Runner **Default domain**
- Sign in: `admin@shelfsense.com` / `demo123`
- Test Dashboard, Insights, Inventory on mobile

---

## CLI deploy (after subscription is active)

```powershell
aws apprunner list-connections --region us-east-1
# Use ConnectionArn in create-service JSON or continue using Console
```

---

## Workshop deliverables checklist

- [ ] Screenshot: app on App Runner URL
- [ ] Screenshot: App Runner console — status **Running**
- [ ] Screenshot: GitHub repo with code
- [ ] Live URL in report
- [ ] 2–3 page deployment report (steps + challenges)

See `DEPLOYMENT_REPORT.md` for a report template.
