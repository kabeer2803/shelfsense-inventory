/** Client-side security helpers (demo-grade; use a backend in production). */

export async function hashPassword(password) {
  const data = new TextEncoder().encode(String(password));
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function sanitizeText(value, maxLen = 200) {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .slice(0, maxLen)
    .replace(/[<>"'`]/g, "");
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254;
}

export function validateSession(session) {
  if (!session || typeof session !== "object") return null;
  const email = sanitizeText(session.email, 254);
  const name = sanitizeText(session.name, 80);
  if (!email || !name || !isValidEmail(email)) return null;
  return {
    email: email.toLowerCase(),
    name,
    initials: sanitizeText(session.initials, 4) || "?",
    role: sanitizeText(session.role, 40) || "Team Member",
  };
}

export const VALID_VIEWS = [
  "dashboard",
  "analytics",
  "inventory",
  "forecast",
  "ailab",
  "alerts",
  "reorder",
  "scenarios",
  "settings",
];

export function validatePrefs(saved, scenarioKeys) {
  const base = {
    currentScenario: "normal",
    currentView: "dashboard",
    searchQuery: "",
    activeCat: "All",
    activeStatus: "all",
  };
  if (!saved || typeof saved !== "object") return base;
  return {
    currentScenario: scenarioKeys.includes(saved.currentScenario) ? saved.currentScenario : base.currentScenario,
    currentView: VALID_VIEWS.includes(saved.currentView) ? saved.currentView : base.currentView,
    searchQuery: sanitizeText(saved.searchQuery || "", 100),
    activeCat: sanitizeText(saved.activeCat || "All", 40) || "All",
    activeStatus: ["all", "low", "over", "high"].includes(saved.activeStatus) ? saved.activeStatus : "all",
  };
}

export function validateOrders(orders) {
  if (!Array.isArray(orders)) return [];
  return orders
    .filter((o) => o && typeof o === "object" && o.productId && o.name)
    .slice(0, 500)
    .map((o) => ({
      id: sanitizeText(o.id || crypto.randomUUID(), 64),
      productId: sanitizeText(o.productId, 32),
      name: sanitizeText(o.name, 120),
      at: Number.isFinite(o.at) ? o.at : Date.now(),
      qty: Number.isFinite(o.qty) ? Math.max(0, Math.round(o.qty)) : 0,
      cost: Number.isFinite(o.cost) ? Math.max(0, o.cost) : 0,
    }));
}
