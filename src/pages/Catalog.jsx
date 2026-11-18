
import AddBookForm from "../components/AddBookForm";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import BookList from "../components/BookList";

function Catalog({
  books,
  favorites,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  addBook,
  toggleFavorite,
  deleteBook,
  editBook
}) {
  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      `${book.title} ${book.author}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "Усі" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <div className="favorites-counter">
        ♥ Обрані книги: {favorites.length}
      </div>

      <div className="stats-container">
        <div className="stat-card">
          <span className="stat-icon">📚</span>
          <div>
            <h3>{books.length}</h3>
            <p>Усього книг</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">♥</span>
          <div>
            <h3>{favorites.length}</h3>
            <p>Обрані книги</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">✦</span>
          <div>
            <h3>
              {new Set(books.map((book) => book.category)).size}
            </h3>
            <p>Категорії</p>
          </div>
        </div>
      </div>

      <main>
        <AddBookForm onAddBook={addBook} />

        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <BookList
          books={filteredBooks}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onDeleteBook={deleteBook}
          onEditBook={editBook}
        />
      </main>
    </>
  );
}

export default Catalog;
