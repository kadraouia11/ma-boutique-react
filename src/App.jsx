import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import { products } from "./data/products";

const App = () => {
  return (
    <div id="top" className="app-shell">
      <Header />
      <main className="main-content">
        <ProductList products={products} />
      </main>
      <Footer />
    </div>
  );
};

export default App;
