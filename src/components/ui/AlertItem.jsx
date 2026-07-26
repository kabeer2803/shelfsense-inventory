import StatusBadge from "./StatusBadge";

export default function AlertItem({ product, onClick }) {
  const ico = product.st.k === "crit" ? "🚨" : "⚠️";
  const bg = product.st.k === "crit" ? "b-red" : "b-warn";
  const daily = product.f.pred / 30;
  const daysLeft = daily > 0 ? Math.max(0, Math.round(product.stock / daily)) : 99;

  return (
    <div className="alert-item" onClick={() => onClick(product.id)}>
      <div className={`alert-ico ${bg}`}>{ico}</div>
      <div>
        <div className="nm">{product.name}</div>
        <div className="mt">
          {product.cat} • {product.stock} in stock • reorder at {product.reorder}
        </div>
      </div>
      <div className="right">
        <StatusBadge status={product.st} />
        <div className="mt">~{daysLeft} days left</div>
      </div>
    </div>
  );
}
