export default function DonutChart({ products }) {
  const groups = [
    { k: "ok", label: "Healthy", color: "var(--success)" },
    { k: "low", label: "Low", color: "var(--warn)" },
    { k: "crit", label: "Critical", color: "var(--danger)" },
    { k: "over", label: "Overstocked", color: "var(--info)" },
  ];

  const counts = groups.map((g) => ({ ...g, n: products.filter((p) => p.st.k === g.k).length }));
  const total = counts.reduce((a, c) => a + c.n, 0) || 1;

  let acc = 0;
  const segments = [];
  counts.forEach((c) => {
    const pct = (c.n / total) * 100;
    if (c.n > 0) segments.push(`${c.color} ${acc}% ${acc + pct}%`);
    acc += pct;
  });

  return (
    <div className="donut-wrap">
      <div
        className="donut"
        style={{ background: `conic-gradient(${segments.join(",") || "var(--surface-2) 0 100%"})` }}
      >
        <div className="dc">
          <b>{total}</b>
          <span>SKUs</span>
        </div>
      </div>
      <div className="donut-legend" style={{ flex: 1 }}>
        {counts.map((c) => (
          <div className="li" key={c.k}>
            <span className="sw" style={{ background: c.color }} />
            {c.label}
            <span className="v">{c.n}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
