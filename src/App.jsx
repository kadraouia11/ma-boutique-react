import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

const App = () => {
  return (
    <main>
      <h1>Ma Boutique</h1>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </main>
  );
};

export default App;
