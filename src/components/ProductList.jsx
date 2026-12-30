import CategoryFilter from "./CategoryFilter";
import ProductCard from "./ProductCard";
import SearchSortBar from "./SearchSortBar";

export default function ProductList({
  products,
  totalCount,
  categories,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  sortOrder,
  onSortChange,
  panier,
  favoris,
  ajouterAuPanier,
  basculerFavori,
}) {
  return (
    <section id="produits" className="products-section">
      <div className="products-header">
        <div>
          <h2>Nos produits</h2>
          <p className="results-count">
            {products.length} / {totalCount} produit(s) affiché(s)
          </p>
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
        />
      </div>

      <SearchSortBar
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        sortOrder={sortOrder}
        onSortChange={onSortChange}
      />

      {products.length === 0 ? (
        <p className="empty-msg">Aucun produit ne correspond à votre recherche.</p>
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
