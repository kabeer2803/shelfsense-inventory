import { getAlerts, getReorderList } from "../../lib/buildProducts";
import { useApp } from "../../context/AppContext";

export default function QuickActions() {
  const { products, setCurrentView, setActiveStatus, setSearchQuery } = useApp();
  const alerts = getAlerts(products).length;
  const reorders = getReorderList(products).length;

  const goInventoryCritical = () => {
    setActiveStatus("low");
    setSearchQuery("");
    setCurrentView("inventory");
  };

  return (
    <div className="quick-actions" role="toolbar" aria-label="Quick actions">
      <button type="button" className="qa-btn" onClick={() => setCurrentView("reorder")}>
        <span className="qa-ico">🛒</span>
        <span>
          <strong>{reorders}</strong> reorder{reorders !== 1 ? "s" : ""} pending
        </span>
      </button>
      <button type="button" className="qa-btn" onClick={() => setCurrentView("alerts")}>
        <span className="qa-ico">🔔</span>
        <span>
          <strong>{alerts}</strong> stock alert{alerts !== 1 ? "s" : ""}
        </span>
      </button>
      <button type="button" className="qa-btn" onClick={goInventoryCritical}>
        <span className="qa-ico">📦</span>
        <span>View low stock</span>
      </button>
      <button type="button" className="qa-btn" onClick={() => setCurrentView("ailab")}>
        <span className="qa-ico">💡</span>
        <span>Insights &amp; assistant</span>
      </button>
      <button type="button" className="qa-btn" onClick={() => setCurrentView("forecast")}>
        <span className="qa-ico">🔮</span>
        <span>Demand forecast</span>
      </button>
    </div>
  );
}
