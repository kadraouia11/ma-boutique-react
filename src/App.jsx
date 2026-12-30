import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import produits from "./data/products";

export default function App() {
  const [panier, setPanier] = useState([]);

  const ajouterAuPanier = (produit) => {
    setPanier((prev) => {
      if (prev.some((item) => item.id === produit.id)) {
        return prev;
      }
      return [...prev, produit];
    });
  };

  return (
    <div id="accueil" className="app-container">
      <Header nbArticles={panier.length} />

      <main className="main-content">
        <ProductList
          products={produits}
          panier={panier}
          ajouterAuPanier={ajouterAuPanier}
        />
      </main>

      <Footer />
    </div>
  );
}
