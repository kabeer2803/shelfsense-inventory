import { useEffect, useId, useRef } from "react";
import { MONTHS } from "../../data/products";
import { fmt, money } from "../../lib/format";
import TrendArrow from "./TrendArrow";

export default function ProductModal({ product, onClose, onCreatePO }) {
  const titleId = useId();
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  if (!product) return null;

  const daily = product.f.pred / 30;
  const daysLeft = daily > 0 ? Math.round(product.stock / daily) : "—";
  const monthsSupply = product.f.pred > 0 ? (product.stock / product.f.pred).toFixed(1) : "—";
  const safety = Math.round(product.f.pred * 0.25);
  const reco = Math.max(0, product.f.pred + safety - product.stock);
  const maxSale = Math.max(...product.sales, 1);

  return (
    <div className="modal-back show" onClick={onClose} role="presentation">
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-head">
          <div className="thumb b-blue">{product.icon}</div>
          <div>
            <h3 id={titleId}>{product.name}</h3>
            <div className="sku">
              {product.id} · {product.cat}
            </div>
          </div>
          <button type="button" className="modal-x" ref={closeRef} onClick={onClose} aria-label="Close dialog">
            ✕
          </button>
        </div>
        <div className="modal-body">
          <div style={{ marginBottom: 16 }}>
            <span className={`status ${product.st.cls}`}>{product.st.label}</span>
          </div>
          <div className="mstat">
            <div className="b">
              <div className="l">In Stock</div>
              <div className="v">{fmt(product.stock)}</div>
            </div>
            <div className="b">
              <div className="l">Reorder Pt</div>
              <div className="v">{fmt(product.reorder)}</div>
            </div>
            <div className="b">
              <div className="l">Unit Price</div>
              <div className="v">{money(product.price)}</div>
            </div>
          </div>
          <div className="section-head" style={{ margin: "4px 0 8px" }}>
            <h3 style={{ fontSize: 14 }}>6-Month Sales History</h3>
          </div>
          <div className="bars" style={{ height: 120 }}>
            {product.sales.map((v, i) => (
              <div className="bar-wrap" key={i}>
                <b>{v}</b>
                <div className="bar" style={{ height: `${(v / maxSale) * 100}%` }} />
                <span>{MONTHS[i] || ""}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16 }}>
            <div className="m-row">
              <span className="l">Avg monthly sales</span>
              <span className="r">{fmt(product.f.avg)} u</span>
            </div>
            <div className="m-row">
              <span className="l">Trend</span>
              <span className="r">
                <TrendArrow slope={product.f.slope} />
              </span>
            </div>
            <div className="m-row">
              <span className="l">AI forecast (next month)</span>
              <span className="r" style={{ color: "var(--warn)" }}>
                {fmt(product.f.pred)} u
              </span>
            </div>
            <div className="m-row">
              <span className="l">Forecast reliability</span>
              <span className="r">{product.f.confidence}%</span>
            </div>
            <div className="m-row">
              <span className="l">Estimated days of cover</span>
              <span className="r">{daysLeft} days</span>
            </div>
            <div className="m-row">
              <span className="l">Months of supply</span>
              <span className="r">{monthsSupply}</span>
            </div>
            <div className="m-row">
              <span className="l">Recommended reorder qty</span>
              <span className="r" style={{ color: "var(--brand-2)" }}>
                {reco > 0 ? `+${fmt(reco)} u` : "None"}
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            <button type="button" className="btn" disabled={reco <= 0} onClick={() => onCreatePO(product.id)}>
              🛒 Create Purchase Order
            </button>
            <button type="button" className="btn ghost" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
