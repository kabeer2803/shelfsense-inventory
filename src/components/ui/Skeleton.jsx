export default function Skeleton({ rows = 4 }) {
  return (
    <div className="skeleton-grid">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="card skel" style={{ height: 88 }} />
      ))}
    </div>
  );
}
