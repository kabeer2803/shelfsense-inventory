export default function Sparkline({ sales }) {
  const max = Math.max(...sales, 1);
  return (
    <div className="spark">
      {sales.map((v, i) => (
        <i key={i} style={{ height: `${Math.max(2, (v / max) * 30)}px` }} />
      ))}
    </div>
  );
}
