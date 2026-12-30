import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";

export default function ProductList({
  products,
  categories,
  selectedCategory,
  onSelectCategory,
  panier,
  favoris,
  ajouterAuPanier,
  basculerFavori,
}) {
  return (
    <section id="produits" className="products-section">
      <div className="products-header">
        <h2>Nos produits</h2>
        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />
      </div>

      {products.length === 0 ? (
        <p className="empty-msg">Aucun produit dans cette catégorie.</p>
      ) : (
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
      )}
    </section>
  );
}
