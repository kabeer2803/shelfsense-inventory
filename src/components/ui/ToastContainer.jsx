const ICONS = { ok: "✅", err: "⛔", info: "ℹ️" };

export default function ToastContainer({ toasts }) {
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type === "ok" ? "ok" : t.type === "err" ? "err" : "info"}`}>
          <div className="ti">{ICONS[t.type] || "ℹ️"}</div>
          <div>
            <div className="tt">{t.title}</div>
            {t.msg && <div className="tm">{t.msg}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
