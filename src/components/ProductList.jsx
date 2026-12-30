import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  panier,
  favoris,
  ajouterAuPanier,
  basculerFavori,
}) {
  return (
    <section id="produits" className="products-section">
      <h2>Nos produits</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            estDansPanier={panier.some((item) => item.id === product.id)}
            estFavori={favoris.includes(product.id)}
            ajouterAuPanier={ajouterAuPanier}
            basculerFavori={basculerFavori}
          />
        ))}
      </div>
    </section>
  );
}
