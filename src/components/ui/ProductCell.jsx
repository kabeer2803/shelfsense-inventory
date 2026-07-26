export default function ProductCell({ product }) {
  return (
    <div className="prod">
      <div className="thumb b-blue">{product.icon}</div>
      <div>
        <div className="pn">{product.name}</div>
        <div className="sku">{product.id}</div>
      </div>
    </div>
  );
}
