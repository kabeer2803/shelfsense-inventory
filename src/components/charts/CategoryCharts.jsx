import { fmt, money } from "../../lib/format";

export function CategoryValueChart({ products }) {
  const cats = [...new Set(products.map((p) => p.cat))];
  const valByCat = cats.map((c) => ({
    c,
    v: products.filter((p) => p.cat === c).reduce((a, p) => a + p.stock * p.price, 0),
  }));
  const maxV = Math.max(...valByCat.map((x) => x.v), 1);

  return valByCat.map((x) => (
    <div className="hbar-row" key={x.c}>
      <span className="nm">{x.c}</span>
      <div className="hbar">
        <i style={{ width: `${(x.v / maxV) * 100}%` }} />
      </div>
      <span className="v">{money(x.v)}</span>
    </div>
  ));
}

export function CategoryDemandChart({ products }) {
  const cats = [...new Set(products.map((p) => p.cat))];
  const demByCat = cats.map((c) => ({
    c,
    v: products.filter((p) => p.cat === c).reduce((a, p) => a + p.f.pred, 0),
  }));
  const maxD = Math.max(...demByCat.map((x) => x.v), 1);

  return demByCat.map((x) => (
    <div className="hbar-row" key={x.c}>
      <span className="nm">{x.c}</span>
      <div className="hbar">
        <i
          style={{
            width: `${(x.v / maxD) * 100}%`,
            background: "linear-gradient(90deg,var(--warn),#fbd38d)",
          }}
        />
      </div>
      <span className="v">{fmt(x.v)} u</span>
    </div>
  ));
}
