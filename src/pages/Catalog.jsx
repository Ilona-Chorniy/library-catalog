
import { useState } from "react";

import AddBookForm from "../components/AddBookForm";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import BookList from "../components/BookList";
import { searchBooks } from "../services/bookService";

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
  const [sortOption, setSortOption] = useState("title-asc");

  // Стани пошуку у зовнішньому джерелі
  const [externalQuery, setExternalQuery] = useState("");
  const [externalBooks, setExternalBooks] = useState([]);
  const [hasSearched, setHasSearched] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Асинхронний пошук книг через Open Library
  const handleExternalSearch = async (e) => {
    e.preventDefault();

    if (externalQuery.trim().length < 2) {
      setError("Введіть щонайменше 2 символи для пошуку.");
      setExternalBooks([]);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setError("");
    setHasSearched(false);
    setExternalBooks([]);

    try {
      const results = await searchBooks(externalQuery);

      setExternalBooks(results);
      setHasSearched(true);

      if (results.length === 0) {
        setError("Не вдалося знайти книги за вашим запитом.");
      }
    } catch (error) {
      console.error("Помилка пошуку:", error);

      setError(
        "Не вдалося завантажити книги. Перевірте підключення до інтернету та спробуйте ще раз."
      );
    } finally {
      setLoading(false);
    }
  };

  // Пошук і фільтрація локальних книг
  const normalizedQuery = String(searchQuery || "")
    .trim()
    .toLocaleLowerCase("uk");

  const filteredBooks = books.filter((book) => {
    const searchableText = [
      book.title,
      book.author,
      book.category,
      book.description
    ]
      .filter(Boolean)
      .join(" ")
      .toLocaleLowerCase("uk");

    const matchesSearch = searchableText.includes(normalizedQuery);

    const matchesCategory =
      selectedCategory === "Усі" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Сортування локальних книг
  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortOption) {
      case "title-asc":
        return (a.title || "").localeCompare(b.title || "", "uk");

      case "title-desc":
        return (b.title || "").localeCompare(a.title || "", "uk");

      case "year-desc":
        return Number(b.year) - Number(a.year);

      case "year-asc":
        return Number(a.year) - Number(b.year);

      default:
        return 0;
    }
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
          books={books}
        />

        <div className="sort-container">
          <label htmlFor="book-sort">
            Сортувати книги:
          </label>

          <select
            id="book-sort"
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value)}
          >
            <option value="title-asc">За назвою: А — Я</option>
            <option value="title-desc">За назвою: Я — А</option>
            <option value="year-desc">Спочатку новіші</option>
            <option value="year-asc">Спочатку старіші</option>
          </select>
        </div>

        <div className="search-results-info">
          <p>
            Знайдено книг: <strong>{sortedBooks.length}</strong>
            {" "}із {books.length}
          </p>
        </div>

        <BookList
          books={sortedBooks}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onDeleteBook={deleteBook}
          onEditBook={editBook}
        />

        {/* Пошук книг у зовнішньому джерелі */}
        <section className="external-search">
          <h2>Пошук книг у світовій бібліотеці</h2>

          <p>
            Знайдіть додаткові видання за допомогою Open Library API.
          </p>

          <form onSubmit={handleExternalSearch}>
            <input
              type="text"
              value={externalQuery}
              onChange={(e) => setExternalQuery(e.target.value)}
              placeholder="Введіть назву книги або автора..."
            />

            <button type="submit" disabled={loading}>
              {loading ? "Завантаження..." : "Знайти книги"}
            </button>
          </form>

          {loading && (
            <p className="loading-message">
              Завантаження книг...
            </p>
          )}

          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {hasSearched && !loading && externalBooks.length > 0 && (
            <div className="external-results">
              <h3>Результати пошуку: {externalBooks.length}</h3>

              <div className="external-books-list">
                {externalBooks.map((book) => (
                  <article
                    className="external-book-card"
                    key={book.id}
                  >
                    {book.coverUrl && (
                      <img
                        src={book.coverUrl}
                        alt={`Обкладинка книги ${book.title}`}
                      />
                    )}

                    <div>
                      <h4>{book.title}</h4>
                      <p>Автор: {book.author}</p>
                      <p>Рік видання: {book.year}</p>

                      <a
                        href={`https://openlibrary.org${book.id}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Переглянути в Open Library
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Catalog;











