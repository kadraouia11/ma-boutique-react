import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProductList from "./components/ProductList";
import Favoris from "./components/Favoris";
import Panier from "./components/Panier";
import produits, { categories } from "./data/products";

const chargerDepuisStorage = (cle, valeurParDefaut) => {
  try {
    const data = localStorage.getItem(cle);
    return data ? JSON.parse(data) : valeurParDefaut;
  } catch {
    return valeurParDefaut;
  }
};

export default function App() {
  const [panier, setPanier] = useState(() =>
    chargerDepuisStorage("ma-boutique-panier", [])
  );
  const [favoris, setFavoris] = useState(() =>
    chargerDepuisStorage("ma-boutique-favoris", [])
  );
  const [selectedCategory, setSelectedCategory] = useState("Toutes");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  useEffect(() => {
    localStorage.setItem("ma-boutique-panier", JSON.stringify(panier));
  }, [panier]);

  useEffect(() => {
    localStorage.setItem("ma-boutique-favoris", JSON.stringify(favoris));
  }, [favoris]);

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

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const produitsAffiches = produits
    .filter((product) => {
      const matchesCategory =
        selectedCategory === "Toutes" || product.category === selectedCategory;
      const matchesQuery =
        normalizedQuery === "" ||
        product.name.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    })
    .slice()
    .sort((a, b) => {
      if (sortOrder === "price-asc") return a.price - b.price;
      if (sortOrder === "price-desc") return b.price - a.price;
      return 0;
    });

  const produitsFavoris = produits.filter((product) =>
    favoris.includes(product.id)
  );

  return (
    <div id="accueil" className="app-container">
      <Header nbArticles={panier.length} nbFavoris={favoris.length} />

      <main className="main-content">
        <ProductList
          products={produitsAffiches}
          totalCount={produits.length}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortOrder={sortOrder}
          onSortChange={setSortOrder}
          panier={panier}
          favoris={favoris}
          ajouterAuPanier={ajouterAuPanier}
          basculerFavori={basculerFavori}
        />

        <Favoris
          produitsFavoris={produitsFavoris}
          panier={panier}
          ajouterAuPanier={ajouterAuPanier}
          basculerFavori={basculerFavori}
        />

        <Panier panier={panier} supprimerDuPanier={supprimerDuPanier} />
      </main>

      <Footer />
    </div>
  );
}
