export default function Header({ nbArticles, nbFavoris }) {
  return (
    <header className="header">
      <div className="brand">Ma Boutique</div>
      <nav className="nav">
        <a href="#accueil">Accueil</a>
        <a href="#produits">Produits</a>
        <a href="#favoris">Favoris ({nbFavoris})</a>
        <a href="#panier">Panier ({nbArticles})</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
