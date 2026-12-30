export default function Panier({ panier, supprimerDuPanier }) {
  const total = panier.reduce((somme, item) => somme + item.price, 0);

  return (
    <section id="panier" className="panel-section">
      <h2>Mon panier</h2>

      {panier.length === 0 ? (
        <p className="empty-msg">Votre panier est vide</p>
      ) : (
        <>
          <ul className="cart-list">
            {panier.map((item) => (
              <li key={item.id} className="cart-item">
                <span className="cart-item-info">
                  <strong>{item.name}</strong>
                  <span className="cart-item-price">
                    {item.price.toFixed(2)} €
                  </span>
                </span>
                <button
                  type="button"
                  className="btn-danger"
                  onClick={() => supprimerDuPanier(item.id)}
                >
                  Supprimer
                </button>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <strong>Total : {total.toFixed(2)} €</strong>
          </div>
        </>
      )}
    </section>
  );
}
