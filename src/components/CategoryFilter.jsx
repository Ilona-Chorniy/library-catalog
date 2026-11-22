
const categories = [
  "Усі",
  "Поезія",
  "Готика",
  "Жахи",
  "Романтика"
];

function CategoryFilter({
  selectedCategory,
  onCategoryChange,
  books = []
}) {
  const getCategoryCount = (category) => {
    if (category === "Усі") {
      return books.length;
    }

    return books.filter(
      (book) => book.category === category
    ).length;
  };

  return (
    <div className="category-filter">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className={`category-button ${
            selectedCategory === category ? "active" : ""
          }`}
          onClick={() => onCategoryChange(category)}
        >
          <span>{category}</span>
          <span className="category-count">
            {getCategoryCount(category)}
          </span>
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
