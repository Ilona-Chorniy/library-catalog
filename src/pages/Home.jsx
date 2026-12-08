
import { Link } from "react-router-dom";

function Home({ books }) {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="hero-content">
          <span className="hero-label">
            ✦ ЕЛЕКТРОННА БІБЛІОТЕКА ✦
          </span>

          <h1>
            Історії, які
            <br />
            <span>живуть вічно</span>
          </h1>

          <p>
            Відкрийте світ літератури, досліджуйте класичні
            твори та знаходьте книги, до яких хочеться
            повертатися знову.
          </p>

          <Link to="/catalog" className="hero-button">
            Переглянути каталог →
          </Link>
        </div>

        <div className="hero-decoration">
          <div className="hero-book">
            <span>✦</span>
            <h2>LIBRARY</h2>
            <p>THE ART OF READING</p>
          </div>
        </div>
      </section>

      <section className="home-info">
        <div>
          <span>📚</span>
          <h3>{books.length}</h3>
          <p>Книг у каталозі</p>
        </div>

        <div>
          <span>✦</span>
          <h3>Безмежно</h3>
          <p>Історій для відкриття</p>
        </div>

        <div>
          <span>♡</span>
          <h3>Особиста</h3>
          <p>Колекція улюблених книг</p>
        </div>
      </section>
    </main>
  );
}

export default Home;



