
import { useState } from "react";

function BookCard({ title, author, category, year, cover, description }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <article className="book-card">
      <div className={`book-cover ${cover}`}>
        <div className="cover-frame">
          <span className="cover-decoration">✦</span>
          <p className="cover-label">CLASSIC EDITION</p>
          <h3>{title}</h3>
          <div className="cover-divider">❦</div>
          <p className="cover-author">{author}</p>
          <span className="cover-decoration">✦</span>
        </div>
      </div>

      <div className="book-info">
        <span className="book-category">{category}</span>
        <h3>{title}</h3>
        <p>Автор: {author}</p>
        <p>Рік видання: {year}</p>
        <p className="book-description">{description}</p>

        <button
          className={`favorite-button ${isFavorite ? "active" : ""}`}
          onClick={() => setIsFavorite(!isFavorite)}
        >
          {isFavorite ? "♥ У обраному" : "♡ До обраного"}
        </button>
                <button
          className="details-button"
          onClick={() => alert(`Книга: ${title}\nАвтор: ${author}\nРік: ${year}\nОпис: ${description}`)}
        >
          Детальніше
        </button>
      </div>
    </article>
  );
}

export default BookCard;
