export default function SearchSortBar({
  searchQuery,
  onSearchChange,
  sortOrder,
  onSortChange,
}) {
  return (
    <div className="search-sort-bar" aria-label="Recherche et tri">
      <input
        type="search"
        className="search-input"
        placeholder="Rechercher un produit..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <select
        className="sort-select"
        value={sortOrder}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Trier par prix"
      >
        <option value="default">Tri : Par défaut</option>
        <option value="price-asc">Prix : croissant</option>
        <option value="price-desc">Prix : décroissant</option>
      </select>
    </div>
  );
}
