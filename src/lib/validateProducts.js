import { toNum } from "./format";

export function validateProducts(raw) {
  const clean = [];
  let fixed = 0;
  let dropped = 0;

  raw.forEach((r) => {
    try {
      if (!r || !r.id || !r.name) {
        dropped++;
        return;
      }

      let sales = Array.isArray(r.sales) ? r.sales.slice() : [];
      let repaired = false;
      sales = sales.map((v, i) => {
        if (Number.isFinite(Number(v))) return Number(v);
        repaired = true;
        const prev = Number(sales[i - 1]);
        const next = Number(sales[i + 1]);
        if (Number.isFinite(prev) && Number.isFinite(next)) return Math.round((prev + next) / 2);
        if (Number.isFinite(prev)) return prev;
        if (Number.isFinite(next)) return next;
        return 0;
      });

      if (sales.length === 0) {
        sales = [0, 0, 0, 0, 0, 0];
        repaired = true;
      }
      if (repaired) fixed++;

      clean.push({
        id: String(r.id),
        name: String(r.name),
        cat: r.cat || "Uncategorized",
        icon: r.icon || "📦",
        price: Math.max(0, toNum(r.price, 0)),
        stock: Math.max(0, Math.round(toNum(r.stock, 0))),
        reorder: Math.max(1, Math.round(toNum(r.reorder, 10))),
        sales,
      });
    } catch {
      dropped++;
    }
  });

  return { clean, fixed, dropped };
}
