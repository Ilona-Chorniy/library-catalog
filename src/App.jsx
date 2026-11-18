
import { useState } from "react";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CategoryFilter from "./components/CategoryFilter";
import BookList from "./components/BookList";
import Footer from "./components/Footer";
import AddBookForm from "./components/AddBookForm";

function App() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Кобзар",
      author: "Тарас Шевченко",
      category: "Поезія",
      year: 2020,
      cover: "cover-burgundy",
      description: "Безсмертна збірка української поезії."
    },
    {
      id: 2,
      title: "Франкенштейн",
      author: "Мері Шеллі",
      category: "Готика",
      year: 2022,
      cover: "cover-green",
      description: "Таємнича історія про науку та людську природу."
    },
    {
      id: 3,
      title: "Дракула",
      author: "Брем Стокер",
      category: "Жахи",
      year: 2021,
      cover: "cover-black",
      description: "Класичний готичний роман про легендарного вампіра."
    },
    {
      id: 4,
      title: "Гордість і упередження",
      author: "Джейн Остін",
      category: "Романтика",
      year: 2023,
      cover: "cover-brown",
      description: "Історія кохання, характерів і суспільних умовностей."
    }
  ]);

  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Усі");

  const toggleFavorite = (bookId) => {
    setFavorites((prevFavorites) =>
      prevFavorites.includes(bookId)
        ? prevFavorites.filter((id) => id !== bookId)
        : [...prevFavorites, bookId]
    );
  };

  const addBook = (newBook) => {
    setBooks((prevBooks) => [...prevBooks, newBook]);
  };

  const editBook = (updatedBook) => {
  setBooks((prevBooks) =>
    prevBooks.map((book) =>
      book.id === updatedBook.id
        ? { ...book, ...updatedBook }
        : book
    )
  );
};
  const deleteBook = (bookId) => {
  const confirmed = window.confirm(
    "Ви дійсно хочете видалити цю книгу?"
  );

  if (!confirmed) return;

  setBooks((prevBooks) =>
    prevBooks.filter((book) => book.id !== bookId)
  );

  setFavorites((prevFavorites) =>
    prevFavorites.filter((id) => id !== bookId)
  );
};

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      `${book.title} ${book.author}`
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

    const matchesCategory =
      selectedCategory === "Усі" ||
      book.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <>
      <Header />
      <Navbar />

      <div className="favorites-counter">
        ♥ Обрані книги: {favorites.length}
      </div>
      <div className="stats-container">
  <div className="stat-card">
    <span className="stat-icon">📚</span>
    <div>
      <h3>{books.length}</h3>
      <p>Усього книг</p>
    </div>
  </div>

  <div className="stat-card">
    <span className="stat-icon">♥</span>
    <div>
      <h3>{favorites.length}</h3>
      <p>Обрані книги</p>
    </div>
  </div>

  <div className="stat-card">
    <span className="stat-icon">✦</span>
    <div>
      <h3>{new Set(books.map((book) => book.category)).size}</h3>
      <p>Категорії</p>
    </div>
  </div>
</div>

      <main>
        <AddBookForm onAddBook={addBook} />

        <SearchBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <BookList
          books={filteredBooks}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onDeleteBook={deleteBook}
          onEditBook={editBook}
        />
      </main>

      <Footer />
    </>
  );
}

export default App;
