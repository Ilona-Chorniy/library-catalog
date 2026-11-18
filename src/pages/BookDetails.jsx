
import { useParams, Link } from "react-router-dom";

function BookDetails({ books }) {
  const { id } = useParams();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  if (!book) {
    return (
      <main className="info-page">
        <h2>Книгу не знайдено</h2>
        <Link to="/catalog">Повернутися до каталогу</Link>
      </main>
    );
  }

  return (
    <main className="book-details-page">
      <Link to="/catalog" className="back-link">
        ← Назад до каталогу
      </Link>

      <section className="book-details">
        <div className={`book-details-cover ${book.cover}`}>
          <span>✦</span>
          <h2>{book.title}</h2>
          <p>{book.author}</p>
        </div>

        <div className="book-details-info">
          <span className="hero-label">✦ ДЕТАЛЬНА ІНФОРМАЦІЯ ✦</span>

          <h1>{book.title}</h1>

          <p><strong>Автор:</strong> {book.author}</p>
          <p><strong>Категорія:</strong> {book.category}</p>
          <p><strong>Рік видання:</strong> {book.year}</p>

          <h3>Про книгу</h3>
          <p>{book.description}</p>
        </div>
      </section>
    </main>
  );
}

export default BookDetails;
