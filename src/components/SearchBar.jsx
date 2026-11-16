
function SearchBar() {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Введіть назву книги або автора..."
      />
      <button>Пошук</button>
    </div>
  );
}

export default SearchBar;
