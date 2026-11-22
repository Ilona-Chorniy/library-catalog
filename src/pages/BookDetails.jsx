
import { useParams, Link } from "react-router-dom";

function BookDetails({ books }) {
  const { id } = useParams();

  const book = books.find(
    (item) => item.id === Number(id)
  );

  if (!book) {
    return (
      <main className="info-page">
        <div className="not-found-content">
          <span className="cover-decoration">✦</span>
          <h2>Книгу не знайдено</h2>
          <p>
            На жаль, запитувана книга відсутня в каталозі.
          </p>
          <Link to="/catalog" className="back-link">
            ← Повернутися до каталогу
          </Link>
        </div>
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
          <p className="cover-label">CLASSIC EDITION</p>
          <h2>{book.title}</h2>
          <div className="cover-divider">❦</div>
          <p>{book.author}</p>
          <span>✦</span>
        </div>

        <div className="book-details-info">
          <span className="hero-label">
            ✦ ДЕТАЛЬНА ІНФОРМАЦІЯ ✦
          </span>

          <h1>{book.title}</h1>

          <p className="book-description">
            {book.description || "Опис книги відсутній."}
          </p>

          <div className="book-metadata">
            <div className="metadata-item">
              <span>Автор</span>
              <strong>{book.author}</strong>
            </div>

            <div className="metadata-item">
              <span>Категорія</span>
              <strong>{book.category}</strong>
            </div>

            <div className="metadata-item">
              <span>Рік видання</span>
              <strong>{book.year}</strong>
            </div>

            <div className="metadata-item">
              <span>Ідентифікатор книги</span>
              <strong>#{book.id}</strong>
            </div>
          </div>

          <div className="book-details-actions">
            <Link to="/catalog" className="details-button">
              Переглянути каталог
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default BookDetails;
