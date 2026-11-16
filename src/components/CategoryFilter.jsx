
function CategoryFilter() {
  return (
    <div className="category-filter">
      <label htmlFor="category">Оберіть категорію:</label>

      <select id="category">
        <option value="">Усі категорії</option>
        <option value="fiction">Художня література</option>
        <option value="poetry">Поезія</option>
        <option value="science">Наукова література</option>
        <option value="history">Історія</option>
      </select>
    </div>
  );
}

export default CategoryFilter;
