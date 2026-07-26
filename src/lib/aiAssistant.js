import { getAlerts, getReorderList } from "./buildProducts";
import { getCategoryOutlook, getDemandMovers, getInsightsSummary } from "./insights";
import { fmt, money } from "./format";
import { SCENARIOS } from "../data/scenarios";

const SUGGESTED = [
  "Which products need reorder?",
  "Top products by forecast",
  "How many stock alerts?",
  "Category breakdown",
  "Summarize store status",
];

export { SUGGESTED as COPILOT_SUGGESTIONS };

export function answerInventoryQuery(rawQuery, { products, currentScenario, orders }) {
  const q = (rawQuery || "").trim().toLowerCase();
  const scenario = SCENARIOS[currentScenario]?.label || "Normal Period";
  const summary = getInsightsSummary(products, scenario);
  const reorders = getReorderList(products);
  const alerts = getAlerts(products);
  const categories = getCategoryOutlook(products);

  if (!q) {
    return {
      title: "ShelfSense Assistant",
      body: "Ask about stock levels, reorders, forecasts, or category performance.",
    };
  }

  if (/summar|status|overview|store/.test(q)) {
    return {
      title: "Store snapshot",
      body: `${scenario} · ${fmt(summary.forecastUnits)} units forecast (30d) · ${summary.atRisk} SKUs at risk · ${summary.reorderCount} POs suggested (${money(summary.reorderSpend)}).`,
    };
  }

  if (/categor|breakdown|department/.test(q)) {
    return {
      title: "Category breakdown",
      body: "Forecast demand by category for the next 30 days.",
      bullets: categories.map((c) => `${c.cat}: ${fmt(c.forecast)} units · ${c.skus} SKUs · ${c.atRisk} at risk`),
    };
  }

  if (/reorder|restock|purchase|po/.test(q)) {
    if (!reorders.length) {
      return { title: "Reorders", body: "All products are above reorder points for the current scenario." };
    }
    const total = reorders.reduce((a, p) => a + p.cost, 0);
    return {
      title: `${reorders.length} reorder suggestion${reorders.length > 1 ? "s" : ""}`,
      body: `Estimated order value ${money(total)}.`,
      bullets: reorders.slice(0, 6).map((p) => `${p.name}: +${fmt(p.qty)} units (~${money(p.cost)})`),
    };
  }

  if (/alert|critical|low stock|stockout|at risk/.test(q)) {
    return {
      title: `${alerts.length} stock alert${alerts.length !== 1 ? "s" : ""}`,
      body: alerts.length ? "Sorted by severity." : "No low or critical items right now.",
      bullets: alerts.slice(0, 6).map((p) => `${p.name} — ${p.st.label} (${fmt(p.stock)} in stock)`),
    };
  }

  if (/top|highest|forecast|seller|demand|rising/.test(q)) {
    const top = [...products].sort((a, b) => b.f.pred - a.f.pred).slice(0, 5);
    return {
      title: "Top forecasted products",
      body: `Next 30 days under ${scenario}.`,
      bullets: top.map((p, i) => `${i + 1}. ${p.name} — ${fmt(p.f.pred)} units`),
    };
  }

  if (/slow|falling|declin/.test(q)) {
    const { slowing } = getDemandMovers(products);
    return {
      title: "Slowing products",
      body: "Consider reducing reorder quantities or promotions.",
      bullets: slowing.slice(0, 5).map((p) => `${p.name} — forecast ${fmt(p.f.pred)} u`),
    };
  }

  if (/order history|purchase order/.test(q)) {
    return {
      title: "Purchase orders",
      body: orders?.length ? `${orders.length} PO(s) on this device.` : "No purchase orders created yet.",
      bullets: (orders || []).slice(0, 5).map((o) => `${o.name} — ${new Date(o.at).toLocaleString()}`),
    };
  }

  if (/forecast|how.*work|predict/.test(q)) {
    return {
      title: "How forecasts work",
      body: "ShelfSense projects next-month demand from your last 6 months of sales, weighting recent months more heavily and adjusting for trend. Use Scenarios to plan for holidays or slow periods.",
    };
  }

  return {
    title: "Try asking",
    body: "I can help with reorders, alerts, forecasts, and categories.",
    bullets: SUGGESTED,
  };
}
