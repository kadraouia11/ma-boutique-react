import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import produits from "./data/products";

export default function App() {
  return (
    <div id="accueil" className="app-container">
      <Header />

      <main className="main-content">
        <ProductList products={produits} />
      </main>

      <Footer />
    </div>
  );
}
