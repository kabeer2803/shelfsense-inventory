export default function Loader({ show, text }) {
  if (!show) return null;
  return (
    <div className="loader show">
      <div className="spinner" />
      <div className="lt">{text || "Loading…"}</div>
    </div>
  );
}
