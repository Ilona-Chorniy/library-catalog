
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BookCard({
  id,
  title,
  author,
  category,
  year,
  cover,
  description,
  isFavorite,
  onToggleFavorite,
  onDeleteBook,
  onEditBook
}) {
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);

  const [editedBook, setEditedBook] = useState({
    title,
    author,
    category,
    year,
    description
  });

  const currentYear = new Date().getFullYear();

  const handleChange = (event) => {
    const { name, value } = event.target;

    setEditedBook((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    const cleanTitle = editedBook.title.trim();
    const cleanAuthor = editedBook.author.trim();
    const cleanDescription = editedBook.description.trim();
    const publicationYear = Number(editedBook.year);

    // Перевірка назви
    if (cleanTitle.length < 2 || cleanTitle.length > 100) {
      alert("Назва книги повинна містити від 2 до 100 символів!");
      return;
    }

    // Перевірка автора
    if (cleanAuthor.length < 2 || cleanAuthor.length > 60) {
      alert("Ім'я автора повинно містити від 2 до 60 символів!");
      return;
    }

    // Перевірка року
    if (
      !editedBook.year ||
      !Number.isInteger(publicationYear) ||
      publicationYear < 1000 ||
      publicationYear > currentYear
    ) {
      alert(`Введіть цілий рік від 1000 до ${currentYear}!`);
      return;
    }

    // Перевірка опису
    if (cleanDescription.length > 500) {
      alert("Опис книги не повинен перевищувати 500 символів!");
      return;
    }

    onEditBook({
      id,
      title: cleanTitle,
      author: cleanAuthor,
      category: editedBook.category,
      year: publicationYear,
      description: cleanDescription || "Опис книги відсутній."
    });

    alert("Інформацію про книгу успішно оновлено!");
    setIsEditing(false);
  };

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

        {isEditing ? (
          <form className="edit-book-form" onSubmit={handleSave}>
            <input
              name="title"
              type="text"
              value={editedBook.title}
              onChange={handleChange}
              placeholder="Назва книги"
              minLength={2}
              maxLength={100}
              required
            />

            <input
              name="author"
              type="text"
              value={editedBook.author}
              onChange={handleChange}
              placeholder="Автор"
              minLength={2}
              maxLength={60}
              required
            />

            <select
              name="category"
              value={editedBook.category}
              onChange={handleChange}
            >
              <option value="Поезія">Поезія</option>
              <option value="Готика">Готика</option>
              <option value="Жахи">Жахи</option>
              <option value="Романтика">Романтика</option>
            </select>

            <input
              name="year"
              type="number"
              value={editedBook.year}
              onChange={handleChange}
              placeholder="Рік видання"
              min="1000"
              max={currentYear}
              step="1"
              onKeyDown={(event) => {
                if (["e", "E", "+", "-", "."].includes(event.key)) {
                  event.preventDefault();
                }
              }}
              required
            />

            <textarea
              name="description"
              value={editedBook.description}
              onChange={handleChange}
              placeholder="Опис книги"
              maxLength={500}
            />

            <button type="submit" className="save-button">
              ✓ Зберегти зміни
            </button>

            <button
              type="button"
              className="cancel-button"
              onClick={() => setIsEditing(false)}
            >
              Скасувати
            </button>
          </form>
        ) : (
          <>
            <button
              className={`favorite-button ${isFavorite ? "active" : ""}`}
              onClick={onToggleFavorite}
            >
              {isFavorite ? "♥ У обраному" : "♡ До обраного"}
            </button>

            <button
              className="details-button"
              onClick={() => navigate(`/book/${id}`)}
            >
              Детальніше
            </button>

            <button
              className="edit-button"
              onClick={() => {
                setEditedBook({
                  title,
                  author,
                  category,
                  year,
                  description
                });

                setIsEditing(true);
              }}
            >
              ✎ Редагувати
            </button>

            <button
              className="delete-button"
             onClick={() => {
  const confirmed = window.confirm(
    `Ви дійсно хочете видалити книгу «${title}»?`
  );

  if (confirmed) {
    onDeleteBook();
  }
}}
            >
              ✕ Видалити книгу
            </button>
          </>
        )}
      </div>
    </article>
  );
}

export default BookCard;












