import InsightBanner from "../ui/InsightBanner";
import PoHistory from "../ui/PoHistory";
import { getReorderList } from "../../lib/buildProducts";
import { fmt, money } from "../../lib/format";
import { useApp } from "../../context/AppContext";

export default function ReorderView() {
  const { products, orders, createPurchaseOrder, approveAllOrders } = useApp();
  const list = getReorderList(products);
  const totalCost = list.reduce((a, p) => a + p.cost, 0);

  return (
    <section className="view active">
      <InsightBanner icon="🛒" title="Smart Reorder Recommendations">
        {list.length ? (
          <>
            <b>{list.length}</b> products need restocking. Recommended purchase order total:{" "}
            <b>{money(totalCost)}</b>, calculated from AI-forecasted demand plus a 25% safety buffer.
          </>
        ) : (
          "Inventory is healthy under the current scenario — no reorders recommended right now."
        )}
      </InsightBanner>

      <div className="section-head" style={{ marginTop: 0 }}>
        <h3>Suggested Purchase Orders</h3>
        <button type="button" className="btn sm" disabled={!list.length} onClick={approveAllOrders}>
          ✓ Approve All
        </button>
      </div>

      {list.length === 0 ? (
        <div className="card empty">
          <div className="ei">🎉</div>
          No reorders needed — inventory is healthy.
        </div>
      ) : (
        list.map((p) => {
          const barColor = p.st.k === "crit" ? "var(--danger)" : "var(--warn)";
          const pct = Math.min(100, Math.round((p.stock / p.reorder) * 100));
          return (
            <div className="reco" key={p.id}>
              <div className={`alert-ico ${p.st.k === "crit" ? "b-red" : "b-warn"}`} style={{ fontSize: 18 }}>
                {p.icon}
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="pn" style={{ fontWeight: 700 }}>
                  {p.name}
                </div>
                <div className="mt" style={{ color: "var(--muted)", fontSize: 12.5 }}>
                  {p.id} • Stock {p.stock}/{p.reorder} • Forecast {p.f.pred} u
                </div>
                <div className="progress">
                  <i style={{ width: `${pct}%`, background: barColor }} />
                </div>
              </div>
              <div className="qty">
                <b style={{ color: "var(--brand-2)" }}>+{fmt(p.qty)}</b>
                <span>order ≈ {money(p.cost)}</span>
              </div>
              <button type="button" className="btn sm" onClick={() => createPurchaseOrder(p.id)}>
                Create PO
              </button>
            </div>
          );
        })
      )}

      <PoHistory orders={orders} />
    </section>
  );
}
