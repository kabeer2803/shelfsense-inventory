export default function InsightBanner({ icon, title, children }) {
  return (
    <div className="insight">
      <div className="ai">{icon}</div>
      <div>
        <h4>{title}</h4>
        <p>{children}</p>
      </div>
    </div>
  );
}
