
import BookList from "../components/BookList";

function Favorites({ books, favorites, toggleFavorite, deleteBook, editBook }) {
  const favoriteBooks = books.filter((book) =>
    favorites.includes(book.id)
  );

  return (
    <main className="favorites-page">
      <h2>Обрані книги</h2>
      <p className="page-description">
        Ваша особиста колекція улюблених видань.
      </p>

      {favoriteBooks.length > 0 ? (
        <BookList
          books={favoriteBooks}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onDeleteBook={deleteBook}
          onEditBook={editBook}
        />
      ) : (
        <div className="empty-results">
          <span>♡</span>
          <h3>Тут поки немає книг</h3>
          <p>Додайте книги до обраного, щоб побачити їх тут.</p>
        </div>
      )}
    </main>
  );
}

export default Favorites;
