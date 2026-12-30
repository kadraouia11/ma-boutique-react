import ProductCard from "./ProductCard";

const ProductList = ({ products }) => {
  return (
    <section id="products" className="products-section">
      <div className="container">
        <h1 className="page-title">Ma Boutique</h1>
        <div className="products-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductList;
