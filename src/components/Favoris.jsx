export default function Favoris({
  produitsFavoris,
  panier,
  ajouterAuPanier,
  basculerFavori,
}) {
  return (
    <section id="favoris" className="panel-section">
      <h2>Mes favoris ({produitsFavoris.length})</h2>

      {produitsFavoris.length === 0 ? (
        <p className="empty-msg">Aucun produit dans vos favoris.</p>
      ) : (
        <ul className="cart-list">
          {produitsFavoris.map((item) => {
            const estDansPanier = panier.some((p) => p.id === item.id);
            return (
              <li key={item.id} className="cart-item">
                <span className="cart-item-info">
                  <strong>{item.name}</strong>
                  <span className="cart-item-price">
                    {item.price.toFixed(2)} €
                  </span>
                </span>

                <div className="fav-actions">
                  <button
                    type="button"
                    className="btn-primary"
                    disabled={estDansPanier}
                    onClick={() => ajouterAuPanier(item)}
                  >
                    {estDansPanier ? "Ajouté" : "Ajouter au panier"}
                  </button>
                  <button
                    type="button"
                    className="btn-danger"
                    onClick={() => basculerFavori(item.id)}
                  >
                    Retirer
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
