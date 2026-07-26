import { useMemo, useState } from "react";
import ProductCell from "../ui/ProductCell";
import Sparkline from "../ui/Sparkline";
import StatusBadge from "../ui/StatusBadge";
import { exportInventoryCsv } from "../../lib/exportInventoryCsv";
import { daysOfCover, stockHealthPct } from "../../lib/inventoryMetrics";
import { fmt, money } from "../../lib/format";
import { useApp } from "../../context/AppContext";

const STATUS_FILTERS = [
  { key: "all", label: "All Products" },
  { key: "low", label: "Low / Critical" },
  { key: "over", label: "Overstocked" },
  { key: "high", label: "High Demand" },
];

const SORT_OPTIONS = [
  { key: "status", label: "Urgency" },
  { key: "stock-asc", label: "Stock (low first)" },
  { key: "cover-asc", label: "Days cover (low first)" },
  { key: "name", label: "Name A–Z" },
  { key: "value", label: "Stock value" },
];

const STATUS_RANK = { crit: 0, low: 1, ok: 2, over: 3 };

function passStatus(product, activeStatus, products) {
  if (activeStatus === "all") return true;
  if (activeStatus === "low") return product.st.k === "low" || product.st.k === "crit";
  if (activeStatus === "over") return product.st.k === "over";
  if (activeStatus === "high") {
    const avgPred = products.reduce((a, x) => a + x.f.pred, 0) / (products.length || 1);
    return product.f.pred >= avgPred * 1.2;
  }
  return true;
}

function sortRows(rows, sortKey) {
  const list = [...rows];
  switch (sortKey) {
    case "stock-asc":
      return list.sort((a, b) => a.stock - b.stock);
    case "cover-asc":
      return list.sort((a, b) => daysOfCover(a) - daysOfCover(b));
    case "name":
      return list.sort((a, b) => a.name.localeCompare(b.name));
    case "value":
      return list.sort((a, b) => b.stock * b.price - a.stock * a.price);
    case "status":
    default:
      return list.sort((a, b) => (STATUS_RANK[a.st.k] ?? 9) - (STATUS_RANK[b.st.k] ?? 9));
  }
}

export default function InventoryView() {
  const {
    products,
    searchQuery,
    activeCat,
    activeStatus,
    setActiveCat,
    setActiveStatus,
    setSelectedProductId,
    addToast,
  } = useApp();

  const [sortKey, setSortKey] = useState("status");

  const categories = ["All", ...new Set(products.map((p) => p.cat))];
  const q = searchQuery.trim().toLowerCase();
  const rows = useMemo(() => {
    const filtered = products.filter(
      (p) =>
        (activeCat === "All" || p.cat === activeCat) &&
        passStatus(p, activeStatus, products) &&
        (p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q)),
    );
    return sortRows(filtered, sortKey);
  }, [products, activeCat, activeStatus, q, sortKey]);

  const handleExport = () => {
    exportInventoryCsv(rows);
    addToast("ok", "Export ready", `${rows.length} products downloaded as CSV.`);
  };

  return (
    <section className="view active">
      <div className="inventory-toolbar">
        <div className="filters" style={{ marginBottom: 0, flex: 1 }}>
          <span className="fl-label">Show</span>
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              className={`chip${activeStatus === f.key ? " active" : ""}`}
              onClick={() => setActiveStatus(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="toolbar-actions">
          <label className="sort-label">
            Sort
            <select className="sort-select" value={sortKey} onChange={(e) => setSortKey(e.target.value)} aria-label="Sort inventory">
              {SORT_OPTIONS.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          <button type="button" className="btn ghost sm" onClick={handleExport}>
            ↓ Export CSV
          </button>
        </div>
      </div>
      <div className="filters">
        <span className="fl-label">Category</span>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip${activeCat === c ? " active" : ""}`}
            onClick={() => setActiveCat(c)}
          >
            {c}
          </button>
        ))}
        <span className="result-count">{rows.length} SKU{rows.length !== 1 ? "s" : ""}</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Level</th>
              <th>Days cover</th>
              <th>Reorder Pt</th>
              <th>Price</th>
              <th>6-Mo Trend</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={9}>
                  <div className="empty">
                    <div className="ei">🔍</div>
                    No products match your filters.
                  </div>
                </td>
              </tr>
            ) : (
              rows.map((p) => {
                const cover = daysOfCover(p);
                const health = stockHealthPct(p);
                const barColor =
                  p.st.k === "crit" ? "var(--danger)" : p.st.k === "low" ? "var(--warn)" : "var(--brand)";
                return (
                  <tr key={p.id} onClick={() => setSelectedProductId(p.id)}>
                    <td>
                      <ProductCell product={p} />
                    </td>
                    <td>
                      <span className="tag t-cat">{p.cat}</span>
                    </td>
                    <td className="num">{fmt(p.stock)}</td>
                    <td className="stock-level-cell">
                      <div className="stock-level-bar" title={`${health}% of reorder point`}>
                        <i style={{ width: `${health}%`, background: barColor }} />
                      </div>
                    </td>
                    <td className={`num cover-${cover <= 7 ? "urgent" : cover <= 14 ? "warn" : "ok"}`}>{cover}d</td>
                    <td className="num">{fmt(p.reorder)}</td>
                    <td className="num">{money(p.price)}</td>
                    <td>
                      <Sparkline sales={p.sales} />
                    </td>
                    <td>
                      <StatusBadge status={p.st} />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
