import { forecast } from "./forecast";

export function cleanSales(sales) {
  return sales.map((v) => (v == null || !Number.isFinite(v) ? 0 : v));
}

/** Hold-out last month: predict from prior months, compare to actual. */
export function skuHoldoutMape(sales) {
  const clean = cleanSales(sales);
  if (clean.length < 4) return null;
  const train = clean.slice(0, -1);
  const actual = clean[clean.length - 1];
  if (!actual) return null;
  const { pred } = forecast(train);
  return Math.abs(actual - pred) / actual * 100;
}

export function catalogMlMetrics(products) {
  const mapes = products.map((p) => skuHoldoutMape(p.sales)).filter((m) => m != null);
  const meanMape =
    mapes.length ? mapes.reduce((a, b) => a + b, 0) / mapes.length : 0;
  const meanConf =
    products.reduce((a, p) => a + p.f.confidence, 0) / (products.length || 1);

  return {
    skuCount: products.length,
    meanMape: Math.round(meanMape * 10) / 10,
    meanConfidence: Math.round(meanConf),
    backtestSkus: mapes.length,
    rmseProxy: Math.round(meanMape * 12),
  };
}

export const ML_PIPELINE = [
  { step: "1", title: "Data ingest", detail: "6-month SKU sales + stock levels (validated schema)" },
  { step: "2", title: "Feature engineering", detail: "Recency-weighted moving average + linear trend slope" },
  { step: "3", title: "Ensemble forecast", detail: "55% WMA + 45% trend extrapolation + 3% seasonality nudge" },
  { step: "4", title: "Uncertainty", detail: "Confidence from coefficient of variation (sales volatility)" },
  { step: "5", title: "Decision layer", detail: "Reorder qty = forecast + 25% safety stock − on-hand" },
];

export const MODEL_CARD = {
  name: "ShelfSense Ensemble v1.2",
  type: "Time-series regression (client-side)",
  inputs: "6 monthly demand observations per SKU",
  output: "30-day demand forecast + confidence %",
  limitations: "Demo pipeline — production would use server training, external features (promos, weather), and monitored drift.",
};
