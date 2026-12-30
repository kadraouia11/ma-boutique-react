export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}) {
  return (
    <div
      className="category-filter"
      role="group"
      aria-label="Filtrer par catégorie"
    >
      <button
        type="button"
        className={`filter-btn ${selectedCategory === "Toutes" ? "active" : ""}`}
        onClick={() => onSelectCategory("Toutes")}
      >
        Toutes
      </button>

      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`filter-btn ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => onSelectCategory(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
