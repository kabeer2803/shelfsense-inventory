import StoreChart from "../charts/StoreChart";
import AlertItem from "../ui/AlertItem";
import InsightBanner from "../ui/InsightBanner";
import KpiCard from "../ui/KpiCard";
import ProductCell from "../ui/ProductCell";
import QuickActions from "../ui/QuickActions";
import StatusBadge from "../ui/StatusBadge";
import { getAlerts } from "../../lib/buildProducts";
import { fillRate } from "../../lib/inventoryMetrics";
import { fmt, money } from "../../lib/format";
import { useApp } from "../../context/AppContext";

function getAiInsight(products) {
  const rising = [...products].sort((a, b) => b.f.slope - a.f.slope)[0];
  const crit = products.filter((p) => p.st.k === "crit").length;
  if (!rising) return "No data available.";
  const critMsg =
    crit > 0
      ? `Meanwhile, ${crit} product${crit > 1 ? "s are" : " is"} at critical stock and need${crit > 1 ? "" : "s"} immediate reordering.`
      : "No critical shortages right now.";
  return (
    <>
      Demand for <b>{rising.name}</b> is trending up (~{Math.round(rising.f.slope)} units/mo) — consider
      raising its reorder point. {critMsg}
    </>
  );
}

export default function DashboardView() {
  const { products, setCurrentView, setSelectedProductId } = useApp();

  const totalSkus = products.length;
  const invValue = products.reduce((a, p) => a + p.stock * p.price, 0);
  const atRisk = products.filter((p) => p.st.k === "low" || p.st.k === "crit").length;
  const forecastUnits = products.reduce((a, p) => a + p.f.pred, 0);
  const inStockRate = fillRate(products);
  const alerts = getAlerts(products);
  const topProducts = [...products].sort((a, b) => b.f.pred - a.f.pred).slice(0, 6);

  return (
    <section className="view active">
      <InsightBanner icon="🤖" title="AI Insight of the Day">
        {getAiInsight(products)}
      </InsightBanner>

      <QuickActions />

      <div className="grid kpis">
        <KpiCard label="Active SKUs" value={fmt(totalSkus)} trend="up" note="4 categories · store #1042" icon="📦" badgeClass="b-teal" />
        <KpiCard label="Inventory Value" value={money(invValue)} trend="up" note="On-hand retail value" icon="💰" badgeClass="b-green" />
        <KpiCard label="In-Stock Rate" value={`${inStockRate}%`} trend={inStockRate >= 85 ? "up" : "down"} note="Healthy shelf availability" icon="✓" badgeClass="b-blue" />
        <KpiCard
          label="Action Required"
          value={fmt(atRisk)}
          trend={atRisk > 4 ? "down" : "flat"}
          note={`${atRisk} SKUs below reorder · ${fmt(forecastUnits)} u forecast`}
          icon="⚠️"
          badgeClass="b-red"
        />
      </div>

      <div className="grid two-col" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 6px" }}>
            <h3>Sales History &amp; Next-Month Forecast</h3>
            <span className="hint">Store-wide units</span>
          </div>
          <StoreChart products={products} />
        </div>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 10px" }}>
            <h3>Priority Alerts</h3>
            <button type="button" className="hint" style={{ background: "none", border: "none", cursor: "pointer", color: "inherit" }} onClick={() => setCurrentView("alerts")}>
              View all →
            </button>
          </div>
          {alerts.slice(0, 5).map((p) => (
            <AlertItem key={p.id} product={p} onClick={setSelectedProductId} />
          ))}
          {alerts.length === 0 && (
            <div className="empty">
              <div className="ei">🎉</div>
              All products healthy — no alerts.
            </div>
          )}
        </div>
      </div>

      <div className="section-head">
        <h3>Top Products by Forecasted Demand</h3>
        <span className="hint">Next 30 days · click a row for details</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>In Stock</th>
              <th>Avg Monthly</th>
              <th>Forecast</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {topProducts.map((p) => (
              <tr key={p.id} onClick={() => setSelectedProductId(p.id)}>
                <td>
                  <ProductCell product={p} />
                </td>
                <td>
                  <span className="tag t-cat">{p.cat}</span>
                </td>
                <td className="num">{fmt(p.stock)}</td>
                <td className="num">{fmt(p.f.avg)}</td>
                <td className="num" style={{ color: "var(--warn)" }}>
                  {fmt(p.f.pred)}
                </td>
                <td>
                  <StatusBadge status={p.st} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
