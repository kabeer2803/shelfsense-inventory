import { cleanSales } from "./mlMetrics";

export function detectSalesAnomaly(sales) {
  const clean = cleanSales(sales);
  if (clean.length < 4) return null;

  const last = clean[clean.length - 1];
  const history = clean.slice(0, -1);
  const mean = history.reduce((a, b) => a + b, 0) / history.length;
  const variance = history.reduce((a, b) => a + (b - mean) ** 2, 0) / history.length;
  const std = Math.sqrt(variance) || 1;
  const z = (last - mean) / std;

  if (Math.abs(z) < 1.85) return null;

  return {
    type: z > 0 ? "spike" : "drop",
    zScore: Math.round(z * 100) / 100,
    last,
    baseline: Math.round(mean),
    severity: Math.abs(z) >= 2.5 ? "high" : "medium",
  };
}

export function getAnomalyProducts(products) {
  return products
    .map((p) => {
      const anomaly = detectSalesAnomaly(p.sales);
      if (!anomaly) return null;
      return { product: p, anomaly };
    })
    .filter(Boolean)
    .sort((a, b) => Math.abs(b.anomaly.zScore) - Math.abs(a.anomaly.zScore));
}
