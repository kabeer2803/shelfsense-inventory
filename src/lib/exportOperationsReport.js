import { fmt, money } from "./format";
import { getCategoryOutlook, getInsightsSummary, getPriorityActions } from "./insights";

export function exportOperationsReport(products, scenarioLabel) {
  const summary = getInsightsSummary(products, scenarioLabel);
  const payload = {
    generatedAt: new Date().toISOString(),
    store: "Metro Fresh Mart #1042",
    scenario: scenarioLabel,
    summary: {
      forecastUnits30d: summary.forecastUnits,
      skusAtRisk: summary.atRisk,
      suggestedPos: summary.reorderCount,
      estimatedPoSpend: summary.reorderSpend,
    },
    categories: getCategoryOutlook(products),
    priorityActions: getPriorityActions(products).map((a) => ({
      title: a.title,
      detail: a.detail,
      priority: a.priority,
    })),
    topForecasts: [...products]
      .sort((a, b) => b.f.pred - a.f.pred)
      .slice(0, 10)
      .map((p) => ({ sku: p.id, name: p.name, forecast: p.f.pred, stock: p.stock, status: p.st.label })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "shelfsense-operations-report.json";
  a.click();
  URL.revokeObjectURL(url);
}

export function formatInsightSpend(n) {
  return money(n);
}

export { fmt };
