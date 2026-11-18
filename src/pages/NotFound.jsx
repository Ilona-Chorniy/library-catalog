
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-content">
        <span className="hero-label">✦ СТОРІНКУ НЕ ЗНАЙДЕНО ✦</span>

        <h1>404</h1>

        <h2>Схоже, ця сторінка загубилася серед книг...</h2>

        <p>
          Можливо, адресу введено неправильно або сторінка
          більше не існує.
        </p>

        <Link to="/" className="hero-button">
          Повернутися на головну →
        </Link>
      </div>
    </main>
  );
}

export default NotFound;
