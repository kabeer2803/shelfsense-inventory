import { getReorderList } from "./buildProducts";
import { money } from "./format";

export function getCategoryOutlook(products) {
  const map = {};
  for (const p of products) {
    if (!map[p.cat]) {
      map[p.cat] = { cat: p.cat, forecast: 0, value: 0, skus: 0, atRisk: 0 };
    }
    map[p.cat].forecast += p.f.pred;
    map[p.cat].value += p.stock * p.price;
    map[p.cat].skus += 1;
    if (p.st.k === "low" || p.st.k === "crit") map[p.cat].atRisk += 1;
  }
  return Object.values(map).sort((a, b) => b.forecast - a.forecast);
}

export function getPriorityActions(products) {
  const actions = [];
  const reorders = getReorderList(products);

  for (const p of products.filter((x) => x.st.k === "crit")) {
    actions.push({
      id: `crit-${p.id}`,
      priority: "high",
      icon: "🚨",
      title: `Restock ${p.name}`,
      detail: `${p.stock} units on hand · reorder point ${p.reorder}`,
      action: "reorder",
      productId: p.id,
    });
  }

  for (const p of products.filter((x) => x.st.k === "over").slice(0, 3)) {
    actions.push({
      id: `over-${p.id}`,
      priority: "medium",
      icon: "📉",
      title: `Review overstock — ${p.name}`,
      detail: "More than 3 months of supply at current demand",
      action: "inventory",
    });
  }

  const rising = [...products].sort((a, b) => b.f.slope - a.f.slope)[0];
  if (rising && rising.f.slope > 5) {
    actions.push({
      id: `rise-${rising.id}`,
      priority: "medium",
      icon: "📈",
      title: `Demand rising — ${rising.name}`,
      detail: `Forecast ${rising.f.pred} units next 30 days`,
      action: "forecast",
      productId: rising.id,
    });
  }

  if (reorders.length && actions.length < 6) {
    actions.push({
      id: "bulk-reorder",
      priority: "high",
      icon: "🛒",
      title: `Approve ${reorders.length} suggested purchase orders`,
      detail: `Estimated spend ${money(reorders.reduce((a, r) => a + r.cost, 0))}`,
      action: "reorder",
    });
  }

  return actions.slice(0, 8);
}

export function getDemandMovers(products) {
  const rising = [...products].sort((a, b) => b.f.slope - a.f.slope).slice(0, 5);
  const slowing = [...products].sort((a, b) => a.f.slope - b.f.slope).slice(0, 5);
  return { rising, slowing };
}

export function getInsightsSummary(products, scenarioLabel) {
  const reorders = getReorderList(products);
  const atRisk = products.filter((p) => p.st.k === "low" || p.st.k === "crit").length;
  const forecastUnits = products.reduce((a, p) => a + p.f.pred, 0);
  const reorderSpend = reorders.reduce((a, p) => a + p.cost, 0);

  return {
    scenarioLabel,
    forecastUnits,
    atRisk,
    reorderCount: reorders.length,
    reorderSpend,
    categoryCount: new Set(products.map((p) => p.cat)).size,
  };
}
