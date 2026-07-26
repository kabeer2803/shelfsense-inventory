import { CategoryDemandChart, CategoryValueChart } from "../charts/CategoryCharts";
import DonutChart from "../charts/DonutChart";
import InsightBanner from "../ui/InsightBanner";
import KpiCard from "../ui/KpiCard";
import { SCENARIOS } from "../../data/scenarios";
import { simulatedAccuracy } from "../../lib/forecast";
import { fmt, money } from "../../lib/format";
import { useApp } from "../../context/AppContext";

export default function AnalyticsView() {
  const { products, currentScenario, setCurrentView } = useApp();

  const totalSkus = products.length;
  const invValue = products.reduce((a, p) => a + p.stock * p.price, 0);
  const atRisk = products.filter((p) => p.st.k === "low" || p.st.k === "crit").length;
  const over = products.filter((p) => p.st.k === "over").length;
  const accuracy = simulatedAccuracy(products, currentScenario);

  return (
    <section className="view active">
      <InsightBanner icon="📈" title="Analytics">
        Explore charts here, or open <b>Insights</b> for priority actions, category outlook, and the store assistant.
      </InsightBanner>
      <div style={{ marginBottom: 14 }}>
        <button type="button" className="btn sm ghost" onClick={() => setCurrentView("ailab")}>
          Open Insights →
        </button>
      </div>
      <div className="grid kpis">
        <KpiCard label="Total Products" value={fmt(totalSkus)} trend="flat" note="Active SKUs" icon="📦" badgeClass="b-blue" />
        <KpiCard label="Inventory Value" value={money(invValue)} trend="up" note="Total on-hand" icon="💰" badgeClass="b-green" />
        <KpiCard
          label="At Risk of Stockout"
          value={fmt(atRisk)}
          trend={atRisk ? "down" : "flat"}
          note="Low or critical"
          icon="🚨"
          badgeClass="b-red"
        />
        <KpiCard label="Overstocked" value={fmt(over)} trend="flat" note="> 3 months supply" icon="📉" badgeClass="b-info" />
      </div>

      <div className="grid two-col" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 14px" }}>
            <h3>Stock Health Distribution</h3>
            <span className="hint">All SKUs</span>
          </div>
          <DonutChart products={products} />
        </div>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 4px" }}>
            <h3>Forecast Accuracy</h3>
            <span className="hint">Rolling accuracy</span>
          </div>
          <div className="gauge">
            <div className="big">{accuracy}%</div>
            <div className="track">
              <i style={{ width: `${accuracy}%` }} />
            </div>
            <p className="hint" style={{ textAlign: "left" }}>
              Forecast performance across {totalSkus} SKUs under the “{SCENARIOS[currentScenario].label}” scenario.
            </p>
          </div>
        </div>
      </div>

      <div className="grid two-col" style={{ marginTop: 18 }}>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 16px" }}>
            <h3>Inventory Value by Category</h3>
            <span className="hint">USD</span>
          </div>
          <CategoryValueChart products={products} />
        </div>
        <div className="card">
          <div className="section-head" style={{ margin: "0 0 16px" }}>
            <h3>Demand by Category</h3>
            <span className="hint">Forecast units</span>
          </div>
          <CategoryDemandChart products={products} />
        </div>
      </div>
    </section>
  );
}
