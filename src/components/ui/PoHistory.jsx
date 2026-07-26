import { money } from "../../lib/format";

function formatWhen(ts) {
  return new Date(ts).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PoHistory({ orders }) {
  if (!orders.length) {
    return (
      <div className="card po-history empty" style={{ marginTop: 18 }}>
        <div className="ei">📋</div>
        <p>No purchase orders yet. Create POs from Reorder or product details.</p>
      </div>
    );
  }

  const total = orders.reduce((a, o) => a + (Number(o.cost) || 0), 0);

  return (
    <div className="card po-history" style={{ marginTop: 18 }}>
      <div className="section-head" style={{ margin: "0 0 12px" }}>
        <h3>Recent purchase orders</h3>
        <span className="hint">
          {orders.length} on file · est. {money(total)}
        </span>
      </div>
      <ul className="po-list">
        {orders.slice(0, 12).map((o) => (
          <li key={o.id}>
            <div>
              <span className="po-name">{o.name}</span>
              <span className="po-meta">{o.productId}</span>
            </div>
            <div className="po-right">
              {o.qty > 0 && <span className="po-qty">+{o.qty} units</span>}
              {o.cost > 0 && <span className="po-cost">{money(o.cost)}</span>}
              <span className="po-time">{formatWhen(o.at)}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
