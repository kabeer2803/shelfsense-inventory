export default function KpiCard({ label, value, trend, note, icon, badgeClass }) {
  const trendClass = trend === "up" ? "up" : trend === "down" ? "down" : "flat";
  const trendIcon = trend === "up" ? "▲" : trend === "down" ? "▼" : "—";

  return (
    <div className="card kpi hoverable">
      <div className={`badge ${badgeClass}`}>{icon}</div>
      <div className="label">{label}</div>
      <div className="value">{value}</div>
      <div className={`trend ${trendClass}`}>
        {trendIcon} {note}
      </div>
    </div>
  );
}
