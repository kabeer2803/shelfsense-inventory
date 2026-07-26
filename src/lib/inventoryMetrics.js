/** Operational metrics used across inventory views. */

export function daysOfCover(product) {
  const daily = product.f.pred / 30;
  if (daily <= 0) return product.stock > 0 ? 999 : 0;
  return Math.round(product.stock / daily);
}

export function fillRate(products) {
  if (!products.length) return 100;
  const ok = products.filter((p) => p.st.k === "ok" || p.st.k === "over").length;
  return Math.round((ok / products.length) * 100);
}

export function stockHealthPct(product) {
  if (!product.reorder) return 100;
  return Math.min(100, Math.round((product.stock / product.reorder) * 100));
}
