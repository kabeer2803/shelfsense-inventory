import AiCopilot from "../ai/AiCopilot";
import KpiCard from "../ui/KpiCard";
import { exportOperationsReport, fmt } from "../../lib/exportOperationsReport";
import {
  getCategoryOutlook,
  getDemandMovers,
  getInsightsSummary,
  getPriorityActions,
} from "../../lib/insights";
import { money } from "../../lib/format";
import { SCENARIOS } from "../../data/scenarios";
import { useApp } from "../../context/AppContext";

export default function InsightsView() {
  const { products, currentScenario, setCurrentView, setSelectedProductId, addToast } = useApp();
  const scenario = SCENARIOS[currentScenario];
  const summary = getInsightsSummary(products, scenario.label);
  const actions = getPriorityActions(products);
  const categories = getCategoryOutlook(products);
  const { rising, slowing } = getDemandMovers(products);
  const maxCatForecast = Math.max(...categories.map((c) => c.forecast), 1);

  const runAction = (action) => {
    if (action.action === "reorder") setCurrentView("reorder");
    else if (action.action === "inventory") setCurrentView("inventory");
    else if (action.action === "forecast") setCurrentView("forecast");
    if (action.productId) setSelectedProductId(action.productId);
  };

  const exportReport = () => {
    exportOperationsReport(products, scenario.label);
    addToast("ok", "Report exported", "Operations summary downloaded.");
  };

  return (
    <section className="view active">
      <div className="pro-banner">
        <div>
          <span className="pro-tag">Store intelligence</span>
          <h3>Insights — what needs your attention</h3>
          <p>
            Forecasts, stock risk, and recommended actions for <b>Metro Fresh Mart #1042</b> under the{" "}
            <b>{scenario.label}</b> plan. Updated from live inventory and sales history.
          </p>
        </div>
        <button type="button" className="btn sm" onClick={exportReport}>
          ↓ Export report
        </button>
      </div>

      <div className="grid kpis">
        <KpiCard
          label="30-Day Demand"
          value={`${fmt(summary.forecastUnits)} u`}
          trend="up"
          note="Store-wide forecast"
          icon="📈"
          badgeClass="b-teal"
        />
        <KpiCard
          label="SKUs at Risk"
          value={fmt(summary.atRisk)}
          trend={summary.atRisk > 0 ? "down" : "flat"}
          note="Low or critical stock"
          icon="⚠️"
          badgeClass="b-red"
        />
        <KpiCard
          label="Suggested POs"
          value={fmt(summary.reorderCount)}
          trend="flat"
          note={summary.reorderCount ? money(summary.reorderSpend) : "None pending"}
          icon="🛒"
          badgeClass="b-warn"
        />
        <KpiCard
          label="Categories"
          value={fmt(summary.categoryCount)}
          trend="flat"
          note="Active in catalog"
          icon="🏷️"
          badgeClass="b-blue"
        />
      </div>

      <div className="grid two-col" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 12px" }}>
            <h3>Priority actions</h3>
            <span className="hint">{actions.length} recommended</span>
          </div>
          {actions.length === 0 ? (
            <div className="empty" style={{ padding: 20 }}>
              <div className="ei">✓</div>
              No urgent actions — inventory looks healthy.
            </div>
          ) : (
            <ul className="action-list">
              {actions.map((a) => (
                <li key={a.id}>
                  <button type="button" className="action-row" onClick={() => runAction(a)}>
                    <span className="action-ico">{a.icon}</span>
                    <span className="action-body">
                      <strong>{a.title}</strong>
                      <span>{a.detail}</span>
                    </span>
                    <span className={`sev ${a.priority === "high" ? "high" : "medium"}`}>{a.priority}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card">
          <div className="section-head" style={{ margin: "0 0 14px" }}>
            <h3>Category outlook</h3>
            <span className="hint">Forecast units · next 30 days</span>
          </div>
          {categories.map((c) => (
            <div className="hbar-row" key={c.cat}>
              <span className="nm">{c.cat}</span>
              <div className="hbar">
                <i style={{ width: `${(c.forecast / maxCatForecast) * 100}%` }} />
              </div>
              <span className="v">{fmt(c.forecast)}</span>
            </div>
          ))}
          <p className="hint" style={{ marginTop: 12 }}>
            {categories.filter((c) => c.atRisk > 0).length
              ? `${categories.filter((c) => c.atRisk > 0).length} categor${categories.filter((c) => c.atRisk > 0).length > 1 ? "ies" : "y"} have SKUs below reorder.`
              : "All categories are above critical thresholds."}
          </p>
        </div>
      </div>

      <div className="grid two-col" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 10px" }}>
            <h3>Rising demand</h3>
            <span className="hint">Increase reorder review</span>
          </div>
          <ul className="mover-list">
            {rising.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => setSelectedProductId(p.id)}>
                  <span>{p.icon}</span>
                  <div>
                    <strong>{p.name}</strong>
                    <span>
                      Forecast {fmt(p.f.pred)} u · trend +{Math.round(p.f.slope)}/mo
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 10px" }}>
            <h3>Slowing demand</h3>
            <span className="hint">Watch overstock</span>
          </div>
          <ul className="mover-list">
            {slowing.map((p) => (
              <li key={p.id}>
                <button type="button" onClick={() => setSelectedProductId(p.id)}>
                  <span>{p.icon}</span>
                  <div>
                    <strong>{p.name}</strong>
                    <span>
                      Forecast {fmt(p.f.pred)} u · trend {Math.round(p.f.slope)}/mo
                    </span>
                  </div>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div style={{ marginTop: 18 }}>
        <AiCopilot />
      </div>
    </section>
  );
}
