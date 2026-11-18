
import { useState } from "react";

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
  const [isEditing, setIsEditing] = useState(false);

  const [editedBook, setEditedBook] = useState({
    title,
    author,
    category,
    year,
    description
  });

  const handleChange = (event) => {
    const { name, value } = event.target;

    setEditedBook((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (
      !editedBook.title.trim() ||
      !editedBook.author.trim() ||
      !editedBook.year
    ) {
      alert("Заповніть усі обов'язкові поля!");
      return;
    }

    onEditBook({
      id,
      ...editedBook,
      title: editedBook.title.trim(),
      author: editedBook.author.trim(),
      year: Number(editedBook.year)
    });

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
              value={editedBook.title}
              onChange={handleChange}
              placeholder="Назва книги"
              required
            />

            <input
              name="author"
              value={editedBook.author}
              onChange={handleChange}
              placeholder="Автор"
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
              required
            />

            <textarea
              name="description"
              value={editedBook.description}
              onChange={handleChange}
              placeholder="Опис книги"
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
              onClick={() =>
                alert(
                  `Книга: ${title}\nАвтор: ${author}\nРік: ${year}\nОпис: ${description}`
                )
              }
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
              onClick={onDeleteBook}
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
