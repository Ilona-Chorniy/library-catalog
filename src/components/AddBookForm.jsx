
import { useState } from "react";

function AddBookForm({ onAddBook }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Поезія");
  const [year, setYear] = useState("");
  const [description, setDescription] = useState("");

  const currentYear = new Date().getFullYear();

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanAuthor = author.trim();
    const cleanDescription = description.trim();
    const publicationYear = Number(year);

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
      !year ||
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

    const newBook = {
      id: Date.now(),
      title: cleanTitle,
      author: cleanAuthor,
      category,
      year: publicationYear,
      cover: "cover-burgundy",
      description: cleanDescription || "Опис книги відсутній."
    };

    onAddBook(newBook);

    alert("Книгу успішно додано!");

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
          minLength={2}
          maxLength={100}
          required
        />

        <input
          type="text"
          placeholder="Автор книги"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          minLength={2}
          maxLength={60}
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
          placeholder={`Рік видання (1000–${currentYear})`}
          value={year}
          onChange={(event) => setYear(event.target.value)}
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
          placeholder="Короткий опис книги (до 500 символів)"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={500}
        />

        <button type="submit">
          + Додати книгу
        </button>
      </form>
    </section>
  );
}

export default AddBookForm;



