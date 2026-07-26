# ShelfSense — AI-Powered Inventory Forecasting

A React dashboard for retail inventory management with AI demand forecasting, scenario simulation, and smart reorder recommendations. Built as a multi-file React application converted from a single-file Vercel/v0 artifact.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)

## Features

- **Dashboard** — KPIs, sales charts, priority alerts, and top products
- **AI Forecasting** — Weighted moving average + linear trend model with confidence scores
- **Scenario Engine** — Simulate holiday spikes, slow periods, and stock shortages
- **Smart Reorders** — AI-suggested purchase orders with safety buffers
- **Login & Register** — Sign in or create a new account (persisted locally)
- **Persistence** — Preferences, session, and purchase orders saved to `localStorage`
- **Error handling** — Error boundaries, safe operations, and view-level retry states
- **Mobile-friendly** — Responsive layout with collapsible sidebar and mobile search

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview
```

Open **http://localhost:5173** in your browser.

## Demo Login

| Field    | Value                    |
|----------|--------------------------|
| Email    | `admin@shelfsense.com`   |
| Password | `demo123`                |

## Register a New User

Click **Create one** on the sign-in page to open the registration form. New accounts are saved to `localStorage` and persist across refreshes.

| Field            | Validation                          |
|------------------|-------------------------------------|
| Full name        | Required, min 2 characters          |
| Email            | Valid email format, must be unique  |
| Password         | Min 6 characters                    |
| Confirm password | Must match password                 |

> Auth is client-side only for demo purposes. Replace with a real backend for production.

## Project Structure

```
src/
├── components/
│   ├── auth/          # Login page
│   ├── charts/        # StoreChart, DonutChart, category charts
│   ├── layout/        # Sidebar, Topbar
│   ├── ui/            # Reusable UI (KPI cards, modal, toasts, etc.)
│   └── views/         # Page-level views (Dashboard, Analytics, …)
├── context/           # AppContext (inventory state) + AuthContext
├── data/              # Static data (products, scenarios, auth)
├── hooks/             # useFormValidation, usePersistedState
├── lib/               # Business logic (forecast, storage, validators)
├── App.jsx            # Root component with auth gate
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## Persistence

The app saves the following to `localStorage` (prefix `shelfsense_`):

| Key       | Data                                      |
|-----------|-------------------------------------------|
| `session` | Logged-in user info                       |
| `prefs`   | Current view, scenario, search, filters   |
| `orders`  | Purchase orders created during the session |
| `users`   | Registered user accounts                |

Refresh the page — your session, last view, and scenario selection are restored.

## Tech Stack

- **React 19** with Context API for state management
- **Vite 8** for dev server and bundling
- **Vanilla CSS** — no UI framework, matching the original dark theme

## Author

**Abdul Kabeer** — ShelfSense v2.0 demo build with simulated data.

## License

Private / demo project.
