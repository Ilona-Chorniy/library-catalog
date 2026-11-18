
function SearchBar({ searchQuery, onSearchChange }) {
  return (
    <div className="search-container">
      <input
        type="text"
        className="search-input"
        placeholder="Пошук книги або автора..."
        value={searchQuery}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      {searchQuery && (
        <button
          className="search-clear"
          onClick={() => onSearchChange("")}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
