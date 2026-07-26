import { MONTHS } from "../../data/products";

export default function StoreChart({ products }) {
  const monthly = MONTHS.map((_, i) => products.reduce((a, p) => a + (p.sales[i] || 0), 0));
  const forecastTotal = products.reduce((a, p) => a + p.f.pred, 0);
  const max = Math.max(...monthly, forecastTotal, 1);

  return (
    <>
      <div className="bars">
        {monthly.map((v, i) => (
          <div className="bar-wrap" key={MONTHS[i]}>
            <b>{(v / 1000).toFixed(1)}k</b>
            <div className="bar" style={{ height: `${(v / max) * 100}%` }} />
            <span>{MONTHS[i]}</span>
          </div>
        ))}
        <div className="bar-wrap">
          <b>{(forecastTotal / 1000).toFixed(1)}k</b>
          <div className="bar forecast" style={{ height: `${(forecastTotal / max) * 100}%` }} />
          <span>Jan*</span>
        </div>
      </div>
      <div className="legend">
        <span>
          <span className="dot" style={{ background: "var(--brand)" }} /> Actual sales
        </span>
        <span>
          <span className="dot" style={{ background: "var(--warn)" }} /> AI forecast
        </span>
      </div>
    </>
  );
}
