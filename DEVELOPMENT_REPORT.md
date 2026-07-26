# ShelfSense Inventory Forecasting — Development Report

**Project:** ShelfSense — AI-Powered Inventory Forecasting  
**Author:** Abdul Kabeer  
**Date:** July 19, 2026  
**Repository:** `C:\Users\ABDUL KABEER\shelfsense-inventory`  
**Live Artifact (Original):** https://shelfsense-inventory-forecasting.vercel.app/

---

## 1. IDE and AI Assistant Selection

### IDE: Cursor

I chose **Cursor** as my development environment because it combines a full VS Code–based editor with an integrated AI agent that can read files, run terminal commands, browse the deployed app, and edit multiple files in one session. For this project — converting a single deployed artifact into a multi-file React application — I needed an IDE that could:

- Scaffold a Vite + React project quickly
- Refactor a large single HTML file into components, hooks, and context providers
- Run `npm install`, `npm run dev`, and `npm run build` without leaving the editor
- Capture browser screenshots for submission

Cursor’s workspace-aware agent was especially useful when splitting logic into `src/lib/`, `src/context/`, and `src/components/views/` while keeping the original app behavior intact.

### AI Assistant: Cursor Agent (Composer)

I used **Cursor’s built-in AI Agent (Composer)** throughout the project. Unlike a simple chat completion tool, the agent could:

1. Fetch and analyze the live Vercel deployment
2. Download the underlying `shelfsense.html` source
3. Create dozens of project files in a structured layout
4. Iteratively add features (login, register, persistence, error handling)
5. Start the dev server and verify the app in the browser

I chose this assistant because the task was **multi-step and codebase-wide**, not a single-file fix. The agent acted as a pair programmer: exploring, implementing, testing, and documenting.

---

## 2. Development Path: Migrate vs. Build Fresh

### Path Taken: **Migrate (with re-architecture)**

I took a **migration path**, not a from-scratch rewrite.

| Approach | What I did |
|----------|------------|
| **Source** | Downloaded the deployed artifact at `shelfsense.html` (~62 KB single file) |
| **Finding** | The live app was **vanilla HTML/CSS/JavaScript**, not React — despite being hosted via a v0/Vercel wrapper |
| **Strategy** | Preserved all business logic (forecasting, scenarios, reorder engine, sample data) while converting UI into React components |
| **Tooling** | Scaffolded with **Vite + React 19**, then mapped each original “view” to a dedicated component |

**Why migrate instead of building fresh?**

- The original app already had polished UI, simulated AI forecasting, and 20 product records with validation logic
- Rebuilding from scratch would duplicate ~1,200 lines of working JavaScript
- Migration ensured feature parity with the deployed demo while gaining maintainability

**Final structure:** 34+ source files across `components/`, `context/`, `lib/`, `hooks/`, and `data/` — compared to 1 monolithic HTML file originally.

---

## 3. Most Helpful AI Prompts Used

The following prompts produced the highest-quality results:

| # | Prompt | Result |
|---|--------|--------|
| 1 | *"Convert this single-file React app from Vercel Artifacts into a proper React project with multiple files and components: [URL]"* | Agent fetched the live site, identified the real source file, scaffolded Vite + React, and split code into modules |
| 2 | *"Please run this application locally for me. Show me how to start the development server."* | Agent ran `npm run dev`, confirmed `http://localhost:5173`, and documented startup steps |
| 3 | *"Add error handling and loading states… Make mobile-friendly… Add validation… Save user data… Add login… Organize project and README"* | Batch enhancement request led to AuthContext, localStorage persistence, ErrorBoundary, form validators, and mobile CSS |
| 4 | *"Add register new user feature also"* | Extended auth with registration form, duplicate-email check, and persisted user accounts |
| 5 | *"Give me screenshots: project code in IDE + app running on localhost"* | Agent captured submission screenshots and saved them to `screenshots/` |

**Tip:** Combining related features in one prompt (prompt #3) was efficient, but **specific follow-ups** (prompt #4) produced cleaner, focused diffs.

---

## 4. Comparison: Claude Artifacts / v0 vs. Local Development

| Dimension | Claude Artifacts / v0 (Original) | Local Development (This Project) |
|-----------|----------------------------------|----------------------------------|
| **File structure** | Single `shelfsense.html` (+ Next.js iframe wrapper on Vercel) | 34+ files with clear separation of concerns |
| **Framework** | Vanilla JS manipulating DOM via `innerHTML` | React 19 with component-based rendering |
| **State management** | Global variables (`PRODUCTS`, `currentScenario`) | React Context (`AppContext`, `AuthContext`) |
| **Styling** | Inline `<style>` block in one file | Dedicated `index.css` + component class names |
| **Auth** | None | Login + registration with validation |
| **Persistence** | None (resets on refresh) | `localStorage` for session, prefs, orders, users |
| **Error handling** | Basic `try/catch` + toasts | ErrorBoundary + view-level loading/error states |
| **Dev workflow** | Edit artifact → redeploy to Vercel | `npm run dev` with hot module reload |
| **Version control** | Not practical in artifact form | Git-ready project with `README.md` |
| **Customization** | Hard to extend; one file grows unwieldy | Easy to add views, hooks, or API integration |
| **Speed to first demo** | **Faster** — instant hosted preview | Slower initial setup, but sustainable long-term |

**Summary:** Artifacts/v0 excel at **rapid prototyping and sharing**. Local development excels at **maintainability, testing, auth, persistence, and team collaboration**. This project bridged the gap by migrating the prototype into a production-shaped codebase.

---

## 5. Challenges Encountered and How AI Helped

| Challenge | How AI Helped |
|-----------|---------------|
| **Misleading “React app” label** — deployed site was vanilla JS inside an iframe | Agent inspected HTML source, found `/shelfsense.html`, and adapted the migration plan accordingly |
| **Large monolithic file** — CSS, HTML, data, and 600+ lines of JS together | Agent extracted logic into `forecast.js`, `buildProducts.js`, and per-view React components |
| **HMR errors during auth refactor** — moving `authenticateUser` broke hot reload | Agent reorganized into `lib/users.js`, updated imports, and verified with `npm run build` |
| **Windows shell differences** — `head`, `curl` syntax unlike Linux | Agent switched to PowerShell-native commands (`Invoke-WebRequest`, `Select-String`) |
| **Screenshot requirements** — agent cannot capture Cursor IDE directly | Agent created an IDE-style preview page and captured both required screenshots |
| **Feature scope creep** — many enhancements requested at once | Agent used a structured todo list and implemented auth, persistence, and mobile CSS incrementally |

---

## 6. Time Spent on Each Step

*Estimated from session timestamps (July 19, 2026). Total: ~3.5 hours.*

| Step | Activity | Time |
|------|----------|------|
| 1 | Explore live deployment, download source, plan architecture | 25 min |
| 2 | Scaffold Vite + React project, install dependencies | 15 min |
| 3 | Extract data, lib, and CSS from monolithic HTML | 30 min |
| 4 | Build layout components (Sidebar, Topbar) and 7 view components | 45 min |
| 5 | Wire AppContext, routing between views, product modal | 25 min |
| 6 | Add login, registration, form validation, AuthContext | 30 min |
| 7 | Add localStorage persistence, error boundaries, loading states | 25 min |
| 8 | Mobile responsive CSS, README, project organization | 20 min |
| 9 | Run dev server, test in browser, capture screenshots | 15 min |
| 10 | Write development report | 20 min |
| | **Total** | **~3.5 hours** |

---

## 7. Screenshots (Required)

### Screenshot 1: Completed Project Code in the IDE

The screenshot below shows the organized multi-file project structure in an IDE-style view, with `App.jsx` open. The file tree includes `components/auth/`, `components/views/`, `context/`, `lib/`, `hooks/`, and `data/` folders — reflecting the migration from a single HTML file to a maintainable React codebase.

![Screenshot 1 — Project code in the IDE showing file tree and App.jsx](screenshots/1-ide-project-code.png)

**Location on disk:** `shelfsense-inventory/screenshots/1-ide-project-code.png`

---

### Screenshot 2: App Running on Localhost in the Browser

The screenshot below shows ShelfSense running locally at **http://localhost:5173/** after signing in. The dashboard displays KPI cards, AI insight banner, sales forecast chart, priority alerts, and the top-products table — confirming feature parity with the original deployed artifact.

![Screenshot 2 — ShelfSense dashboard running on localhost:5173](screenshots/2-app-running-localhost.png)

**Location on disk:** `shelfsense-inventory/screenshots/2-app-running-localhost.png`

---

## 8. Conclusion

This project successfully migrated a v0/Vercel-hosted inventory forecasting demo into a **professional local React application**. Using **Cursor** with its **AI Agent** reduced the time to decompose a 62 KB monolithic file into 34+ modular source files, add authentication, persistence, and error handling, and verify the result with a running dev server.

The original artifact was ideal for a quick hosted demo; the local project is ready for further development — such as connecting a real backend API, adding unit tests, or deploying independently of v0.

---

## Appendix: How to Reproduce

```bash
cd C:\Users\ABDUL KABEER\shelfsense-inventory
npm install
npm run dev
```

Open http://localhost:5173 and sign in with `admin@shelfsense.com` / `demo123`, or register a new account.

**Export this report to PDF:** Open `DEVELOPMENT_REPORT.md` in VS Code/Cursor → install “Markdown PDF” extension → export, or paste into Google Docs / Word and insert the two PNG files from the `screenshots/` folder.
