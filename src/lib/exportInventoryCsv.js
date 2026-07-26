import { daysOfCover } from "./inventoryMetrics";

function escapeCell(value) {
  const s = String(value ?? "");
  if (/[",\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

export function exportInventoryCsv(products, filename = "shelfsense-inventory.csv") {
  const headers = ["SKU", "Product", "Category", "Stock", "Reorder Point", "Days Cover", "Status", "Forecast 30d", "Unit Price"];
  const rows = products.map((p) => [
    p.id,
    p.name,
    p.cat,
    p.stock,
    p.reorder,
    daysOfCover(p),
    p.st.label,
    p.f.pred,
    p.price,
  ]);

  const csv = [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
