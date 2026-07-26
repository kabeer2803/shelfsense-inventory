import InsightBanner from "../ui/InsightBanner";
import ProductCell from "../ui/ProductCell";
import Sparkline from "../ui/Sparkline";
import TrendArrow from "../ui/TrendArrow";
import { fmt } from "../../lib/format";
import { useApp } from "../../context/AppContext";

export default function ForecastView() {
  const { products, setSelectedProductId } = useApp();

  return (
    <section className="view active">
      <InsightBanner icon="🔮" title="Demand forecast">
        Projected unit sales for the next 30 days, based on recent store performance. Click a product for details
        or adjust assumptions under <b>Scenarios</b>.
      </InsightBanner>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Last 6 Months</th>
              <th>Avg</th>
              <th>Trend</th>
              <th>Forecast (Next Mo.)</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const confColor =
                p.f.confidence >= 85 ? "var(--success)" : p.f.confidence >= 72 ? "var(--warn)" : "var(--danger)";
              return (
                <tr key={p.id} onClick={() => setSelectedProductId(p.id)}>
                  <td>
                    <ProductCell product={p} />
                  </td>
                  <td>
                    <Sparkline sales={p.sales} />
                  </td>
                  <td className="num">{fmt(p.f.avg)}</td>
                  <td>
                    <TrendArrow slope={p.f.slope} />
                  </td>
                  <td className="num" style={{ color: "var(--warn)", fontSize: 15 }}>
                    {fmt(p.f.pred)}
                  </td>
                  <td>
                    <div className="num">{p.f.confidence}%</div>
                    <div className="progress">
                      <i style={{ width: `${p.f.confidence}%`, background: confColor }} />
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
