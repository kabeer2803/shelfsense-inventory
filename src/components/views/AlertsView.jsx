import AlertItem from "../ui/AlertItem";
import KpiCard from "../ui/KpiCard";
import { getAlerts } from "../../lib/buildProducts";
import { useApp } from "../../context/AppContext";

export default function AlertsView() {
  const { products, setSelectedProductId } = useApp();
  const alerts = getAlerts(products);

  return (
    <section className="view active">
      <div className="grid kpis" style={{ gridTemplateColumns: "repeat(3, 1fr)", marginBottom: 20 }}>
        <KpiCard
          label="Critical Stock"
          value={products.filter((p) => p.st.k === "crit").length}
          trend="down"
          note="Immediate reorder"
          icon="🚨"
          badgeClass="b-red"
        />
        <KpiCard
          label="Low Stock"
          value={products.filter((p) => p.st.k === "low").length}
          trend="flat"
          note="Monitor closely"
          icon="⚠️"
          badgeClass="b-warn"
        />
        <KpiCard
          label="Healthy"
          value={products.filter((p) => p.st.k === "ok").length}
          trend="up"
          note="Well stocked"
          icon="✅"
          badgeClass="b-green"
        />
      </div>
      <div className="card">
        {alerts.length === 0 ? (
          <div className="empty">
            <div className="ei">🎉</div>
            No alerts. Every product is above its reorder point.
          </div>
        ) : (
          alerts.map((p) => <AlertItem key={p.id} product={p} onClick={setSelectedProductId} />)
        )}
      </div>
    </section>
  );
}
