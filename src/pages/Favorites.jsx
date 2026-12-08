import { useState } from "react";
import BookList from "../components/BookList";

function Favorites({
  books,
  favorites,
  toggleFavorite,
  deleteBook,
  editBook
}) {
  const [sortOption, setSortOption] = useState("title-asc");

  const favoriteBooks = books.filter((book) =>
    favorites.includes(book.id)
  );

  const sortedBooks = [...favoriteBooks].sort((a, b) => {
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

  const categoriesCount = new Set(
    favoriteBooks.map((book) => book.category)
  ).size;

  return (
    <main className="favorites-page">
      <h2>Обрані книги</h2>

      <p className="page-description">
        Ваша особиста колекція улюблених видань.
      </p>

      <div className="stats-container">
        <div className="stat-card">
          <span className="stat-icon">♥</span>
          <div>
            <h3>{favoriteBooks.length}</h3>
            <p>Обрані книги</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-icon">✦</span>
          <div>
            <h3>{categoriesCount}</h3>
            <p>Категорії</p>
          </div>
        </div>
      </div>

      {favoriteBooks.length > 0 ? (
        <>
          <div className="sort-container">
            <label htmlFor="favorites-sort">
              Сортувати обрані книги:
            </label>

            <select
              id="favorites-sort"
              value={sortOption}
              onChange={(event) =>
                setSortOption(event.target.value)
              }
            >
              <option value="title-asc">За назвою: А — Я</option>
              <option value="title-desc">За назвою: Я — А</option>
              <option value="year-desc">Спочатку новіші</option>
              <option value="year-asc">Спочатку старіші</option>
            </select>
          </div>

          <BookList
            books={sortedBooks}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
            onDeleteBook={deleteBook}
            onEditBook={editBook}
          />
        </>
      ) : (
        <div className="empty-results">
          <span>♡</span>
          <h3>Тут поки немає книг</h3>
          <p>
            Додайте книги до обраного, щоб побачити їх тут.
          </p>
        </div>
      )}
    </main>
  );
}

export default Favorites;












