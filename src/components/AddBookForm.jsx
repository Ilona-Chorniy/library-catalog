
import { useState } from "react";

function AddBookForm({ onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Поезія");
  const [year, setYear] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim() || !author.trim() || !year) {
      alert("Заповніть усі обов'язкові поля!");
      return;
    }

    const newBook = {
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      category,
      year: Number(year),
      cover: "cover-burgundy",
      description: description.trim() || "Опис книги відсутній."
    };

    onAddBook(newBook);

    setTitle("");
    setAuthor("");
    setCategory("Поезія");
    setYear("");
    setDescription("");
  };

  return (
    <section className="add-book-section">
      <h2>Додати нову книгу</h2>

      <form className="add-book-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Назва книги"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Автор книги"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          required
        />

        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option value="Поезія">Поезія</option>
          <option value="Готика">Готика</option>
          <option value="Жахи">Жахи</option>
          <option value="Романтика">Романтика</option>
        </select>

        <input
          type="number"
          placeholder="Рік видання"
          value={year}
          onChange={(event) => setYear(event.target.value)}
          required
        />

        <textarea
          placeholder="Короткий опис книги"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
        />

        <button type="submit">
          + Додати книгу
        </button>
      </form>
    </section>
  );
}

export default AddBookForm;
