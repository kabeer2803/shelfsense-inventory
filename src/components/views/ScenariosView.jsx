import InsightBanner from "../ui/InsightBanner";
import KpiCard from "../ui/KpiCard";
import { SCENARIOS } from "../../data/scenarios";
import { buildProducts } from "../../lib/buildProducts";
import { fmt, money } from "../../lib/format";
import { useApp } from "../../context/AppContext";

export default function ScenariosView() {
  const { validation, products, currentScenario, applyScenario } = useApp();

  const base = buildProducts(validation.clean, "normal");
  const baseDemand = base.reduce((a, p) => a + p.f.pred, 0);
  const baseRisk = base.filter((p) => p.st.k === "low" || p.st.k === "crit").length;
  const baseValue = base.reduce((a, p) => a + p.stock * p.price, 0);

  const curDemand = products.reduce((a, p) => a + p.f.pred, 0);
  const curRisk = products.filter((p) => p.st.k === "low" || p.st.k === "crit").length;
  const curValue = products.reduce((a, p) => a + p.stock * p.price, 0);

  const pctD = baseDemand ? Math.round(((curDemand - baseDemand) / baseDemand) * 100) : 0;
  const pctV = baseValue ? Math.round(((curValue - baseValue) / baseValue) * 100) : 0;
  const diffR = curRisk - baseRisk;

  const cats = [...new Set(base.map((p) => p.cat))];
  const compareRows = cats.map((c) => {
    const b = base.filter((p) => p.cat === c).reduce((a, p) => a + p.f.pred, 0);
    const cur = products.filter((p) => p.cat === c).reduce((a, p) => a + p.f.pred, 0);
    const d = b ? Math.round(((cur - b) / b) * 100) : 0;
    return { c, b, cur, d };
  });
  const maxCur = Math.max(...compareRows.map((r) => r.cur), 1);

  const impactCard = (label, val, delta, unit, icon, badgeClass) => {
    const trend = delta > 0 ? "up" : delta < 0 ? "down" : "flat";
    const sign = delta > 0 ? "+" : "";
    return (
      <KpiCard
        label={label}
        value={val}
        trend={trend}
        note={`${sign}${delta}${unit} vs normal`}
        icon={icon}
        badgeClass={badgeClass}
      />
    );
  };

  return (
    <section className="view active">
      <InsightBanner icon="🎛️" title="Scenario Simulation Engine">
        Model how different market conditions affect demand, stock health, alerts, and reorder needs. Selecting
        a scenario instantly re-runs the AI forecast across all products and updates every view.
      </InsightBanner>

      <div className="scenario-bar">
        {Object.entries(SCENARIOS).map(([key, s]) => (
          <button
            key={key}
            type="button"
            className={`scn${key === currentScenario ? " active" : ""}`}
            onClick={() => applyScenario(key)}
          >
            <div className="si2">{s.icon}</div>
            <div className="st">{s.label}</div>
            <div className="sd">{s.desc}</div>
          </button>
        ))}
      </div>

      <div className="grid three-col">
        {impactCard("Forecasted Demand", `${fmt(curDemand)} u`, pctD, "%", "🔮", "b-warn")}
        {impactCard("Items at Risk", fmt(curRisk), diffR, "", "🚨", "b-red")}
        {impactCard("Inventory Value", money(curValue), pctV, "%", "💰", "b-green")}
      </div>

      <div className="section-head">
        <h3>Projected Impact vs. Normal Period</h3>
        <span className="hint">Store-wide</span>
      </div>
      <div className="card">
        {compareRows.map((r) => (
          <div className="hbar-row" key={r.c}>
            <span className="nm">{r.c}</span>
            <div className="hbar">
              <i
                style={{
                  width: `${(r.cur / maxCur) * 100}%`,
                  background:
                    r.d >= 0
                      ? "linear-gradient(90deg,var(--success),#7ee2a8)"
                      : "linear-gradient(90deg,var(--danger),#f79393)",
                }}
              />
            </div>
            <span className="v">
              {fmt(r.cur)} u{" "}
              <small style={{ color: r.d >= 0 ? "var(--success)" : "var(--danger)" }}>
                ({r.d > 0 ? "+" : ""}
                {r.d}%)
              </small>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
