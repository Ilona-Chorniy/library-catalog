
import BookCard from "./BookCard";

function BookList({
  books,
  favorites,
  onToggleFavorite,
  onDeleteBook,
  onEditBook
}) {
  return (
    <section>
      <h2>Колекція старовинної бібліотеки</h2>

      {books.length === 0 ? (
        <div className="empty-results">
          <span className="empty-icon">⌕</span>
          <h3>Книг не знайдено</h3>
          <p>
            Спробуйте змінити пошуковий запит
            або вибрати іншу категорію.
          </p>
        </div>
      ) : (
        <div className="book-list">
          {books.map((book, index) => (
            <div
              className="book-item"
              key={book.id}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <BookCard
                id={book.id}
                title={book.title}
                author={book.author}
                category={book.category}
                year={book.year}
                cover={book.cover}
                description={book.description}
                isFavorite={favorites.includes(book.id)}
                onToggleFavorite={() => onToggleFavorite(book.id)}
                onDeleteBook={() => onDeleteBook(book.id)}
                onEditBook={onEditBook}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default BookList;
