import { SCENARIOS } from "../data/scenarios";
import { forecast, statusOf } from "./forecast";

export function buildProducts(cleanProducts, scenarioKey) {
  const s = SCENARIOS[scenarioKey] || SCENARIOS.normal;

  return cleanProducts.map((base) => {
    const p = { ...base };
    p.sales = base.sales.map((v, i) => {
      const recency = 0.4 + 0.6 * (i / (base.sales.length - 1 || 1));
      const factor = 1 + (s.salesMult - 1) * recency;
      return Math.max(0, Math.round(v * factor));
    });
    p.stock = Math.max(0, Math.round(base.stock * s.stockMult));
    p.f = forecast(p.sales);
    p.st = statusOf(p);
    return p;
  });
}

export function getReorderList(products) {
  return products
    .filter((p) => p.st.k === "low" || p.st.k === "crit")
    .map((p) => {
      const safety = Math.round(p.f.pred * 0.25);
      const qty = Math.max(0, p.f.pred + safety - p.stock);
      return { ...p, qty, cost: qty * p.price, safety };
    })
    .filter((p) => p.qty > 0)
    .sort((a, b) => b.cost - a.cost);
}

export function getAlerts(products) {
  const rank = { crit: 0, low: 1 };
  return products
    .filter((p) => p.st.k === "crit" || p.st.k === "low")
    .sort((a, b) => rank[a.st.k] - rank[b.st.k]);
}
