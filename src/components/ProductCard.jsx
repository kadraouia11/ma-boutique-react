export default function ProductCard({
  product,
  estDansPanier,
  estFavori,
  ajouterAuPanier,
  basculerFavori,
}) {
  return (
    <article className="product-card">
      <div className="product-image-wrapper">
        <div className="badges">
          {product.promo && <span className="badge badge-promo">Promo</span>}
          {product.stockLimited && (
            <span className="badge badge-stock">Stock limité</span>
          )}
        </div>
        <img
          src={product.image}
          alt={product.name}
          onError={(e) => {
            if (
              product.fallbackImage &&
              e.currentTarget.src !== product.fallbackImage
            ) {
              e.currentTarget.src = product.fallbackImage;
            }
          }}
        />
      </div>

      <h3>{product.name}</h3>
      <p className="product-price">{product.price.toFixed(2)} €</p>

      <div className="card-actions">
        <button
          type="button"
          className={`heart-btn ${estFavori ? "is-favorite" : ""}`}
          onClick={() => basculerFavori(product.id)}
          aria-label="Basculer favori"
        >
          {estFavori ? "♥" : "♡"}
        </button>

        <button
          type="button"
          className="btn-primary"
          disabled={estDansPanier}
          onClick={() => ajouterAuPanier(product)}
        >
          {estDansPanier ? "Ajouté" : "Ajouter au panier"}
        </button>
      </div>
    </article>
  );
}
