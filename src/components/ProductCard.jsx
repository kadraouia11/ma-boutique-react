export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <div className="badges">
          {product.promo && <span className="badge badge-promo">Promo</span>}
          {product.stockLimited && (
            <span className="badge badge-stock">Stock limité</span>
          )}
        </div>
        <img src={product.image} alt={product.name} />
      </div>

      <h3>{product.name}</h3>
      <p className="product-price">{product.price.toFixed(2)} €</p>
    </article>
  );
}
