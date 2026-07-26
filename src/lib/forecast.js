export function forecast(sales) {
  const n = sales.length;
  if (!n) return { pred: 0, slope: 0, avg: 0, confidence: 60, wma: 0, trendNext: 0, wmaWeight: 0.55, trendWeight: 0.45, volatility: 0 };

  const weights = [1, 1.5, 2, 2.5, 3, 3.5].slice(-n);
  let wSum = 0;
  let wTot = 0;
  for (let i = 0; i < n; i++) {
    wSum += sales[i] * weights[i];
    wTot += weights[i];
  }
  const wma = wTot ? wSum / wTot : 0;

  const xs = [...Array(n).keys()];
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = sales.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (sales[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  const slope = den ? num / den : 0;
  const trendNext = sales[n - 1] + slope;
  let pred = Math.round(0.55 * wma + 0.45 * trendNext);
  pred = Math.round(pred * 1.03);

  const variance = sales.reduce((a, b) => a + (b - my) ** 2, 0) / n;
  const cv = my ? Math.sqrt(variance) / my : 1;
  const confidence = Math.max(62, Math.min(97, Math.round(97 - cv * 140)));

  return {
    pred: Math.max(0, pred),
    slope,
    avg: Math.round(my),
    confidence,
    wma: Math.round(wma),
    trendNext: Math.round(trendNext),
    wmaWeight: 0.55,
    trendWeight: 0.45,
    volatility: Math.round(cv * 100),
  };
}

export function statusOf(p) {
  const monthsSupply = p.f.pred > 0 ? p.stock / p.f.pred : p.stock > 0 ? 99 : 0;
  if (p.stock <= p.reorder * 0.5) return { k: "crit", label: "Critical", cls: "s-crit" };
  if (p.stock <= p.reorder) return { k: "low", label: "Low", cls: "s-low" };
  if (monthsSupply > 3) return { k: "over", label: "Overstocked", cls: "s-over" };
  return { k: "ok", label: "Healthy", cls: "s-ok" };
}

export function simulatedAccuracy(products, scenarioKey) {
  const confs = products.map((p) => p.f.confidence);
  const mean = confs.reduce((a, b) => a + b, 0) / (confs.length || 1);
  const scnAdj =
    scenarioKey === "shortage" ? -6 : scenarioKey === "holiday" ? -3 : scenarioKey === "slow" ? -2 : 0;
  return Math.max(70, Math.min(96, Math.round(mean * 0.96 + scnAdj)));
}
