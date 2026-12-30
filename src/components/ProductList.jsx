import ProductCard from "./ProductCard";

export default function ProductList({ products }) {
  return (
    <section id="produits" className="products-section">
      <h2>Nos produits</h2>
      <div className="products-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
