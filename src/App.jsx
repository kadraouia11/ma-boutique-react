import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import produits, { categories } from "./data/products";

export default function App() {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("Toutes");

  const ajouterAuPanier = (produit) => {
    setPanier((prev) => {
      if (prev.some((item) => item.id === produit.id)) {
        return prev;
      }
      return [...prev, produit];
    });
  };

  const supprimerDuPanier = (id) => {
    setPanier((prev) => prev.filter((item) => item.id !== id));
  };

  const basculerFavori = (id) => {
    setFavoris((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const produitsFiltres =
    selectedCategory === "Toutes"
      ? produits
      : produits.filter((product) => product.category === selectedCategory);

  return (
    <div id="accueil" className="app-container">
      <Header nbArticles={panier.length} />

      <main className="main-content">
        <ProductList
          products={produitsFiltres}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          panier={panier}
          favoris={favoris}
          ajouterAuPanier={ajouterAuPanier}
          basculerFavori={basculerFavori}
        />

        <Panier panier={panier} supprimerDuPanier={supprimerDuPanier} />
      </main>

      <Footer />
    </div>
  );
}
